import {
  BAZAARS,
  visibleFields,
  type OpportunityWall,
} from "./bazaar-data";

export interface RegistrationValues {
  name: string;
  organization: string;
  designation?: string;
  address: string;
  email: string;
  contact: string;
  sessions: number[];
  opportunity_theme1?: string;
  opportunity_theme2?: string;
  opportunity_theme3?: string;
  business_connections?: string;
  additional_info?: string;
}

export async function buildRegistrationPayload(
  data: RegistrationValues,
  wall: OpportunityWall,
  presentation: File | null,
  generalSheet: File | null,
): Promise<FormData> {
  const form = new FormData();
  for (const key of [
    "name",
    "organization",
    "designation",
    "address",
    "email",
    "contact",
    "opportunity_theme1",
    "opportunity_theme2",
    "opportunity_theme3",
    "business_connections",
  ] as const) {
    form.append(key, (data[key] || "").trim());
  }
  form.append("additional_info", data.additional_info?.trim() || "");
  data.sessions.forEach((id) => form.append("session_ids", String(id)));
  if (presentation) form.append("presentation_slide", presentation);
  if (generalSheet) form.append("opportunity_wall", generalSheet);

  const bazaars = wall.selected.flatMap((key) => {
    const bazaar = BAZAARS.find((item) => item.key === key);
    return bazaar ? [bazaar] : [];
  });
  const answers = new Map<string, string[]>();
  const appendAnswer = (key: string, value: string) => {
    answers.set(key, [...(answers.get(key) || []), value]);
  };
  const sheets: File[] = [];
  for (const bazaar of bazaars) {
    const entry = wall.entries[bazaar.key];
    appendAnswer("bazaar", bazaar.key);
    appendAnswer("bazaar_name", bazaar.name);
    appendAnswer("role", entry.role);
    appendAnswer("role_label", bazaar.roles.find((role) => role.value === entry.role)?.label || "");
    appendAnswer("headline", entry.headline.trim());
    appendAnswer("description", entry.description.trim());
    for (const field of visibleFields(bazaar, entry.role)) {
      const value = entry.fields[field.name];
      if (value !== undefined) {
        appendAnswer(field.name, Array.isArray(value) ? value.join(", ") : value.trim());
      }
    }
    if (entry.file) sheets.push(entry.file);
  }
  for (const [key, values] of answers) form.append(key, values.join(", "));
  if (bazaars.length) {
    form.append("wants_meeting", String(bazaars.some((bazaar) => wall.entries[bazaar.key].meeting)));
    form.append("consent_publish", String(wall.consent));
  }
  if (sheets.length === 1) {
    form.append("opportunity_sheet", sheets[0]);
  } else if (sheets.length > 1) {
    // The API has one sheet field; preserve every selected Bazaar's PDF pages.
    const { PDFDocument } = await import("pdf-lib");
    const combined = await PDFDocument.create();
    for (const sheet of sheets) {
      const document = await PDFDocument.load(await sheet.arrayBuffer());
      const pages = await combined.copyPages(document, document.getPageIndices());
      pages.forEach((page) => combined.addPage(page));
    }
    const bytes = await combined.save();
    if (bytes.length > 5 * 1024 * 1024) {
      throw new Error("The combined Bazaar opportunity sheets exceed 5 MB. Please upload smaller PDFs.");
    }
    form.append("opportunity_sheet", new Blob([new Uint8Array(bytes)], { type: "application/pdf" }), "opportunity-sheets.pdf");
  }
  return form;
}
