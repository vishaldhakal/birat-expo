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
  assert.deepEqual(form.getAll("sessions"), ["5", "7"]);
  assert.equal(form.get("additional_info"), values.additional_info);
  assert.equal(form.get("presentation_slide").name, file.name);
  assert.equal(form.has("opportunity_wall"), false);
  assert.equal(form.get("designation"), "");
});
test("all bazaar answers are persisted, with Unicode preserved", async () => {
  const wall = completedWall(BAZAARS[0], "producer");
  wall.entries.production.headline = "नेपाली उत्पादन";
  const form = await buildRegistrationPayload(values, wall, null, null);
  assert.ok(form.get("additional_info").includes("नेपाली उत्पादन"));
  assert.ok(form.get("additional_info").startsWith(values.additional_info));
  assert.ok(
    form.get("additional_info").includes("Sector: Agro & food processing"),
  );
});
test("multiple PDF attachments are combined without losing pages", async () => {
  const source = await PDFDocument.create();
  source.addPage().drawText("Original opportunity sheet");
  const file = new File([await source.save()], "sheet.pdf", {
    type: "application/pdf",
  });
  const wall = completedWall(BAZAARS[0], "producer");
  wall.entries.production.file = file;
  wall.entries.trade = {
    ...newEntry(),
    file: new File(["not a PDF"], "removed.pdf"),
  };
  const form = await buildRegistrationPayload(values, wall, null, file);
  const output = form.get("opportunity_wall");
  assert.equal(output.type, "application/pdf");
  assert.equal(
    (await PDFDocument.load(await output.arrayBuffer())).getPageCount(),
    4,
  );
  fs.writeFileSync(
    "/tmp/birat-registration-merged.pdf",
    Buffer.from(await output.arrayBuffer()),
  );
});
test("corrupt PDF aborts payload creation rather than silently discarding it", async () => {
  await assert.rejects(
    buildRegistrationPayload(
      values,
      emptyWall(),
      null,
      new File(["broken"], "bad.pdf"),
    ),
  );
});
