import {
  BAZAARS,
  wallRegistrationNotes,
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
  form.append(
    "additional_info",
    [data.additional_info?.trim(), wallRegistrationNotes(wall)]
      .filter(Boolean)
      .join("\n\n"),
  );
  data.sessions.forEach((id) => form.append("sessions", String(id)));
  if (presentation) form.append("presentation_slide", presentation);

  const sheets = BAZAARS.filter(
    (b) => wall.selected.includes(b.key) && wall.entries[b.key].file,
  ).map((b) => ({ title: b.name, file: wall.entries[b.key].file! }));
  if (generalSheet)
    sheets.unshift({ title: "General opportunity sheet", file: generalSheet });
  if (sheets.length) {
    // The existing API accepts one PDF. Preserve every uploaded sheet in that file.
    const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
    const combined = await PDFDocument.create();
    const font = await combined.embedFont(StandardFonts.HelveticaBold);
    for (const sheet of sheets) {
      const document = await PDFDocument.load(await sheet.file.arrayBuffer());
      const cover = combined.addPage();
      cover.drawText("Birat Business Summit 2026", {
        x: 48,
        y: 760,
        size: 20,
        font,
        color: rgb(0.19, 0.18, 0.51),
      });
      cover.drawText(sheet.title, { x: 48, y: 720, size: 16, font });
      const pages = await combined.copyPages(
        document,
        document.getPageIndices(),
      );
      pages.forEach((page) => combined.addPage(page));
    }
    const bytes = await combined.save();
    if (bytes.length > 30 * 1024 * 1024)
      throw new Error(
        "The combined Opportunity Wall PDF exceeds 30 MB. Please use smaller opportunity sheets.",
      );
    form.append(
      "opportunity_wall",
      new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
      "opportunity-wall.pdf",
    );
  }
  return form;
}
