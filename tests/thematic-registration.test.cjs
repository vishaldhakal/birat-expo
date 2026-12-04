const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const ts = require("typescript");
// Load the actual TypeScript helpers without adding a test runner dependency.
require.extensions[".ts"] = (module, filename) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    }).outputText,
    filename,
  );
const {
  BAZAARS,
  emptyWall,
  newEntry,
  visibleFields,
  validateWall,
  wallRegistrationNotes,
} = require("../src/components/thematic/bazaar-data.ts");
const {
  buildRegistrationPayload,
} = require("../src/components/thematic/registration-payload.ts");
const { PDFDocument } = require("pdf-lib");
const { File } = require("node:buffer");
const values = {
  name: "Test Participant",
  organization: "Test Organization",
  designation: "",
  address: "Biratnagar",
  email: "test@example.com",
  contact: "+9779800000000",
  sessions: [5, 7],
  additional_info: "Vegetarian meal, please.",
};
function completedWall(bazaar, role) {
  const entry = {
    ...newEntry(),
    role,
    headline: "Test opportunity",
    description: "Details for potential partners.",
  };
  for (const field of visibleFields(bazaar, role)) {
    if (field.required)
      entry.fields[field.name] =
        field.type === "multi"
          ? [field.options[0]]
          : field.type === "select"
            ? field.options[0]
            : "Test products";
  }
  return {
    selected: [bazaar.key],
    entries: { [bazaar.key]: entry },
    consent: true,
  };
}
test("optional wall is valid; selected bazaars require details and consent", () => {
  assert.deepEqual(validateWall(emptyWall()), {});
  const wall = {
    selected: ["production"],
    entries: { production: newEntry() },
    consent: false,
  };
  for (const key of [
    "production.role",
    "production.headline",
    "production.description",
    "consent",
  ])
    assert.ok(validateWall(wall)[key]);
});
test("every role validates its own required fields", () => {
  for (const bazaar of BAZAARS)
    for (const role of bazaar.roles) {
      const wall = completedWall(bazaar, role.value);
      assert.deepEqual(validateWall(wall), {}, `${bazaar.key}/${role.value}`);
      for (const field of visibleFields(bazaar, role.value).filter(
        (f) => f.required,
      )) {
        const incomplete = structuredClone(wall);
        incomplete.entries[bazaar.key].fields[field.name] =
          field.type === "multi" ? [] : " ";
        assert.ok(validateWall(incomplete)[`${bazaar.key}.${field.name}`]);
      }
    }
});
test("hidden role fields and removed bazaars are excluded from saved notes", () => {
  const b = BAZAARS.find((b) => b.key === "investment");
  const wall = completedWall(b, "investor");
  wall.entries.investment.fields.amount = "STALE AMOUNT";
  wall.entries.trade = { ...newEntry(), headline: "REMOVED BAZAAR" };
  wall.entries.investment.meeting = false;
  const notes = wallRegistrationNotes(wall);
  assert.ok(!notes.includes("STALE AMOUNT"));
  assert.ok(!notes.includes("REMOVED BAZAAR"));
  assert.ok(notes.includes("Matchmaking meeting requested: No"));
  assert.ok(notes.includes("Consent to publication and contact sharing: Yes"));
});
test("existing submission fields, sessions and presentation remain intact", async () => {
  const file = new File(["presentation"], "slides.pptx");
  const form = await buildRegistrationPayload(values, emptyWall(), file, null);
  assert.deepEqual(form.getAll("session_ids"), ["5", "7"]);
  assert.equal(form.get("additional_info"), values.additional_info);
  assert.equal(form.get("presentation_slide").name, file.name);
  assert.equal(form.has("opportunity_wall"), false);
  assert.equal(form.get("designation"), "");
});
test("every Bazaar role uses flat API fields and excludes hidden answers", async () => {
  for (const bazaar of BAZAARS) {
    for (const role of bazaar.roles) {
      const wall = completedWall(bazaar, role.value);
      const entry = wall.entries[bazaar.key];
      entry.headline = "नेपाली उत्पादन";
      entry.meeting = false;
      for (const field of bazaar.fields) {
        entry.fields[field.name] = field.type === "multi" ? ["First", "Second"] : "Answer";
      }
      const form = await buildRegistrationPayload(values, wall, null, null);
      assert.equal(form.get("additional_info"), values.additional_info);
      assert.equal(form.get("bazaar"), bazaar.key);
      assert.equal(form.get("bazaar_name"), bazaar.name);
      assert.equal(form.get("role"), role.value);
      assert.equal(form.get("role_label"), role.label);
      assert.equal(form.get("headline"), "नेपाली उत्पादन");
      assert.equal(form.get("wants_meeting"), "false");
      assert.equal(form.get("consent_publish"), "true");
      assert.equal(form.has("status"), false);
      for (const field of bazaar.fields) {
        const visible = visibleFields(bazaar, role.value).includes(field);
        assert.equal(form.get(field.name), visible ? (field.type === "multi" ? "First, Second" : "Answer") : null);
      }
    }
  }
});
test("optional wall omits Bazaar answers and sheets from removed selections", async () => {
  const wall = completedWall(BAZAARS[0], "producer");
  wall.selected = [];
  wall.entries.production.file = new File(["old"], "old.pdf");
  const form = await buildRegistrationPayload(values, wall, null, null);
  for (const field of ["bazaar", "headline", "consent_publish", "opportunity_sheet"])
    assert.equal(form.has(field), false);
});
test("Bazaar and legacy PDF attachments are sent separately without modification", async () => {
  const source = await PDFDocument.create();
  source.addPage().drawText("Original opportunity sheet");
  const file = new File([await source.save()], "sheet.pdf", { type: "application/pdf" });
  const wall = completedWall(BAZAARS[0], "producer");
  wall.entries.production.file = file;
  const form = await buildRegistrationPayload(values, wall, null, file);
  for (const key of ["opportunity_sheet", "opportunity_wall"]) {
    assert.equal(form.get(key).name, file.name);
    assert.deepEqual(await form.get(key).arrayBuffer(), await file.arrayBuffer());
  }
});

test("multiple Bazaars retain all answers and uploaded PDF pages", async () => {
  const production = completedWall(BAZAARS[0], "producer");
  const trade = completedWall(BAZAARS[1], "buyer");
  const source = await PDFDocument.create();
  source.addPage();
  const file = new File([await source.save()], "sheet.pdf", { type: "application/pdf" });
  production.entries.production.file = file;
  production.entries.production.meeting = false;
  trade.entries.trade.file = file;
  trade.entries.trade.fields.hs_code = "HIDDEN";
  const wall = {
    selected: ["production", "trade"],
    entries: { ...production.entries, ...trade.entries },
    consent: true,
  };
  const form = await buildRegistrationPayload(values, wall, null, null);
  assert.equal(form.get("bazaar"), "production, trade");
  assert.equal(form.get("bazaar_name"), "Production Bazaar, Trade Bazaar");
  assert.equal(form.get("role"), "producer, buyer");
  assert.equal(form.get("role_label"), "I produce, Buyer");
  assert.equal(form.get("wants_meeting"), "true");
  assert.equal(form.get("hs_code"), null);
  const pdf = await PDFDocument.load(await form.get("opportunity_sheet").arrayBuffer());
  assert.equal(pdf.getPageCount(), 2);
  wall.selected = ["trade"];
  const remaining = await buildRegistrationPayload(values, wall, null, null);
  assert.equal(remaining.get("bazaar"), "trade");
  assert.equal(remaining.get("role"), "buyer");
});
