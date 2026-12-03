export interface BazaarField {
  name: string;
  label: string;
  type: "text" | "select" | "multi";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  showFor?: string[];
}
export interface Bazaar {
  key: string;
  name: string;
  tagline: string;
  who: string;
  icon: string;
  roles: { value: string; label: string; hint: string }[];
  headlinePlaceholder: string;
  descriptionPlaceholder: string;
  fields: BazaarField[];
  note?: string;
}
export interface BazaarEntry {
  role: string;
  headline: string;
  description: string;
  fields: Record<string, string | string[]>;
  meeting: boolean;
  file: File | null;
}
export interface OpportunityWall {
  selected: string[];
  entries: Record<string, BazaarEntry>;
  consent: boolean;
}
export const emptyWall = (): OpportunityWall => ({
  selected: [],
  entries: {},
  consent: false,
});
export const newEntry = (): BazaarEntry => ({
  role: "",
  headline: "",
  description: "",
  fields: {},
  meeting: true,
  file: null,
});
export const visibleFields = (bazaar: Bazaar, role: string) =>
  bazaar.fields.filter(
    (field) => !field.showFor || field.showFor.includes(role),
  );
export const BAZAARS: Bazaar[] = [
  {
    key: "production",
    name: "Production Bazaar",
    tagline: "Make more, make together",
    who: "Manufacturers, producers, contract manufacturers and input suppliers",
    icon: "🏭",
    roles: [
      {
        value: "producer",
        label: "I produce",
        hint: "Offering products or spare production capacity",
      },
      {
        value: "need_producer",
        label: "I need a producer",
        hint: "Looking for contract / OEM manufacturing",
      },
      {
        value: "input_supplier",
        label: "I supply inputs",
        hint: "Raw materials, packaging, machinery or parts",
      },
    ],
    headlinePlaceholder:
      "e.g. 40% spare capacity in PET bottle blowing — open for contract orders",
    descriptionPlaceholder:
      "What you make or need, quality level, lead time, and what a good partner looks like.",
    fields: [
      {
        name: "sector",
        label: "Sector",
        type: "select",
        options: [
          "Agro & food processing",
          "Textiles, garments & jute",
          "Construction materials",
          "Plastics, paper & packaging",
          "Chemicals, pharma & health",
          "Furniture & wood",
          "Handicrafts & cottage industry",
          "Electrical, electronics & IT",
          "Energy & clean tech",
          "Tourism & hospitality",
          "Logistics & services",
          "Other",
        ],
        required: true,
      },
      {
        name: "products",
        label: "Products / inputs",
        type: "text",
        placeholder: "e.g. Mustard oil, 1L & 5L PET packs",
        required: true,
      },
      {
        name: "capacity",
        label: "Production capacity and current use",
        type: "text",
        placeholder: "e.g. 5,000 units/month, about 60% used",
        showFor: ["producer"],
      },
      {
        name: "required_volume",
        label: "Volume you need produced",
        type: "text",
        placeholder: "e.g. 2,000 units/month from February",
        showFor: ["need_producer"],
      },
      {
        name: "moq",
        label: "Minimum order quantity",
        type: "text",
        placeholder: "e.g. 500 kg",
        showFor: ["producer", "input_supplier"],
      },
      {
        name: "certifications",
        label: "Certifications / quality marks",
        type: "multi",
        options: [
          "NS mark",
          "ISO",
          "Q-HSEF",
          "HACCP / food safety",
          "Organic",
          "Mero Desh Mero Utpadan",
          "None yet",
        ],
      },
      {
        name: "seeking",
        label: "What are you looking for?",
        type: "multi",
        required: true,
        options: [
          "Bulk buyers",
          "Contract manufacturing orders",
          "Contract manufacturer",
          "Raw material suppliers",
          "Machinery / technology",
          "Packaging solutions",
          "Skilled workers",
          "Joint production partner",
        ],
      },
    ],
  },
  {
    key: "trade",
    name: "Trade Bazaar",
    tagline: "Find buyers, sellers and distributors",
    who: "Buyers, sellers, distributors, dealers, agents, exporters and importers",
    icon: "🤝",
    roles: [
      {
        value: "buyer",
        label: "Buyer",
        hint: "I want to buy / source",
      },
      {
        value: "seller",
        label: "Seller / supplier",
        hint: "I want to sell",
      },
      {
        value: "distributor",
        label: "Distributor / agent",
        hint: "I want to distribute or represent brands",
      },
      {
        value: "exim",
        label: "Exporter / importer",
        hint: "Cross-border trade",
      },
    ],
    headlinePlaceholder:
      "e.g. Looking for 3 district distributors for packaged spices in Koshi",
    descriptionPlaceholder:
      "Products, quality and price range, delivery terms, and the partner you want.",
    fields: [
      {
        name: "sector",
        label: "Sector",
        type: "select",
        options: [
          "Agro & food processing",
          "Textiles, garments & jute",
          "Construction materials",
          "Plastics, paper & packaging",
          "Chemicals, pharma & health",
          "Furniture & wood",
          "Handicrafts & cottage industry",
          "Electrical, electronics & IT",
          "Energy & clean tech",
          "Tourism & hospitality",
          "Logistics & services",
          "Other",
        ],
        required: true,
      },
      {
        name: "products",
        label: "Products or services traded",
        type: "text",
        placeholder: "e.g. Orthodox tea, CTC tea",
        required: true,
      },
      {
        name: "volume",
        label: "Quantity / volume",
        type: "text",
        placeholder: "e.g. 10 tonnes per month",
      },
      {
        name: "frequency",
        label: "How often?",
        type: "select",
        options: [
          "One-time order",
          "Monthly / regular",
          "Seasonal",
          "Long-term contract",
        ],
      },
      {
        name: "markets",
        label: "Markets",
        type: "multi",
        options: [
          "Biratnagar / Morang",
          "Koshi Province",
          "All of Nepal",
          "India",
          "China",
          "Bangladesh",
          "Other export markets",
        ],
      },
      {
        name: "hs_code",
        label: "HS code (if known)",
        type: "text",
        placeholder: "e.g. 0902.30",
        showFor: ["exim"],
      },
      {
        name: "seeking",
        label: "What are you looking for?",
        type: "multi",
        required: true,
        options: [
          "New buyers",
          "New suppliers",
          "Distributors / dealers",
          "Retail shelf space",
          "Export / import partner",
          "Logistics partner",
          "Listing on BiratBazaar",
        ],
      },
    ],
  },
  {
    key: "investment",
    name: "Investment Bazaar",
    tagline: "Connect capital with opportunity",
    who: "Businesses raising capital, investors, banks and joint-venture partners",
    icon: "💼",
    roles: [
      {
        value: "seeking",
        label: "Seeking investment",
        hint: "Equity, loan or other capital",
      },
      {
        value: "investor",
        label: "Investor / lender",
        hint: "Angel, fund, bank or corporate",
      },
      {
        value: "jv",
        label: "JV / partnership project",
        hint: "Offering a project for co-investment",
      },
    ],
    headlinePlaceholder:
      "e.g. Raising NPR 2 crore to add a second cold-storage unit in Morang",
    descriptionPlaceholder:
      "For businesses: what the money will do and your traction. For investors: what you invest in and how.",
    fields: [
      {
        name: "sector",
        label: "Sector",
        type: "select",
        options: [
          "Agro & food processing",
          "Textiles, garments & jute",
          "Construction materials",
          "Plastics, paper & packaging",
          "Chemicals, pharma & health",
          "Furniture & wood",
          "Handicrafts & cottage industry",
          "Electrical, electronics & IT",
          "Energy & clean tech",
          "Tourism & hospitality",
          "Logistics & services",
          "Other",
        ],
        required: true,
      },
      {
        name: "business_stage",
        label: "Business stage",
        type: "select",
        options: [
          "Idea",
          "Early revenue",
          "Growing",
          "Established – expanding",
        ],
        showFor: ["seeking", "jv"],
        required: true,
      },
      {
        name: "amount",
        label: "Amount sought",
        type: "select",
        options: [
          "Below NPR 10 lakh",
          "NPR 10–50 lakh",
          "NPR 50 lakh – 1 crore",
          "NPR 1–5 crore",
          "NPR 5–25 crore",
          "Above NPR 25 crore",
        ],
        showFor: ["seeking", "jv"],
        required: true,
      },
      {
        name: "annual_revenue",
        label: "Annual revenue",
        type: "select",
        options: [
          "Pre-revenue",
          "Below NPR 50 lakh",
          "NPR 50 lakh – 2 crore",
          "NPR 2–10 crore",
          "Above NPR 10 crore",
        ],
        showFor: ["seeking", "jv"],
      },
      {
        name: "use_of_funds",
        label: "Use of funds",
        type: "text",
        placeholder: "e.g. Machinery 60%, working capital 40%",
        showFor: ["seeking", "jv"],
      },
      {
        name: "investor_type",
        label: "Investor type",
        type: "select",
        options: [
          "Angel investor",
          "VC / PE fund",
          "Bank / financial institution",
          "Cooperative / microfinance",
          "Corporate / family business",
          "Development partner",
        ],
        showFor: ["investor"],
        required: true,
      },
      {
        name: "ticket_size",
        label: "Typical ticket size",
        type: "select",
        options: [
          "Below NPR 10 lakh",
          "NPR 10–50 lakh",
          "NPR 50 lakh – 1 crore",
          "NPR 1–5 crore",
          "NPR 5–25 crore",
          "Above NPR 25 crore",
        ],
        showFor: ["investor"],
        required: true,
      },
      {
        name: "instrument",
        label: "Type of capital",
        type: "multi",
        options: [
          "Equity",
          "Loan / debt",
          "Joint venture",
          "Land / lease partnership",
          "Grant / subsidy",
        ],
        required: true,
      },
      {
        name: "stage_preference",
        label: "Stages you invest in",
        type: "multi",
        options: [
          "Idea",
          "Early revenue",
          "Growing",
          "Established – expanding",
        ],
        showFor: ["investor"],
      },
    ],
    note: "CIM introduces businesses and investors to each other. It does not assess, recommend or guarantee any investment; please do your own due diligence.",
  },
  {
    key: "innovation",
    name: "Innovation Bazaar",
    tagline: "Show the new, find who will use it",
    who: "Startups, student and academic innovators, and companies looking for new solutions",
    icon: "💡",
    roles: [
      {
        value: "startup",
        label: "Startup / innovator",
        hint: "I have a product or prototype",
      },
      {
        value: "researcher",
        label: "Student / researcher",
        hint: "Academic or campus innovation",
      },
      {
        value: "challenge",
        label: "Company with a challenge",
        hint: "Looking for an innovative solution",
      },
      {
        value: "enabler",
        label: "Support provider",
        hint: "Incubator, lab, IP, mentor, R&D",
      },
    ],
    headlinePlaceholder:
      "e.g. Solar-powered paddy dryer — looking for 5 pilot farmer groups",
    descriptionPlaceholder:
      "The problem, your solution (or the challenge you want solved), and who you need to meet.",
    fields: [
      {
        name: "innovation_area",
        label: "Innovation area",
        type: "select",
        required: true,
        options: [
          "Agritech",
          "Fintech",
          "Edtech",
          "Healthtech",
          "Clean energy & climate",
          "Manufacturing / industry 4.0",
          "Tourism",
          "Social innovation",
          "Other",
        ],
      },
      {
        name: "stage",
        label: "Stage",
        type: "select",
        options: [
          "Idea",
          "Prototype",
          "Pilot / MVP",
          "In the market",
          "Scaling",
        ],
        showFor: ["startup", "researcher"],
        required: true,
      },
      {
        name: "ip_status",
        label: "Intellectual property",
        type: "select",
        options: [
          "None",
          "Applied (patent / design / trademark)",
          "Registered",
        ],
        showFor: ["startup", "researcher"],
      },
      {
        name: "institution",
        label: "College / institution",
        type: "text",
        placeholder: "e.g. Purbanchal Campus",
        showFor: ["researcher"],
      },
      {
        name: "seeking",
        label: "What are you looking for?",
        type: "multi",
        required: true,
        options: [
          "Pilot customer",
          "Mentor",
          "Investment",
          "Co-founder / team",
          "Lab / testing facility",
          "IP / legal help",
          "Corporate partner",
          "Innovative solution",
          "Incubation at BIC",
        ],
      },
      {
        name: "demo",
        label: "Bring a live demo to the Summit?",
        type: "select",
        options: [
          "Yes – I need a table and power",
          "Yes – laptop / phone only",
          "No",
        ],
        showFor: ["startup", "researcher", "enabler"],
      },
    ],
  },
];

export function validateWall(wall: OpportunityWall): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const bazaar of BAZAARS.filter((b) => wall.selected.includes(b.key))) {
    const entry = wall.entries[bazaar.key];
    if (!entry || !bazaar.roles.some((r) => r.value === entry.role))
      errors[`${bazaar.key}.role`] = "Choose how you are taking part.";
    if (!entry?.headline.trim())
      errors[`${bazaar.key}.headline`] =
        "Add a one-line headline for the wall.";
    if (!entry?.description.trim())
      errors[`${bazaar.key}.description`] =
        "Describe the opportunity in a few lines.";
    if (entry?.role)
      for (const field of visibleFields(bazaar, entry.role)) {
        const value = entry.fields[field.name];
        if (
          field.required &&
          (!value || (Array.isArray(value) ? !value.length : !value.trim()))
        )
          errors[`${bazaar.key}.${field.name}`] = "This field is required.";
      }
  }
  if (wall.selected.length && !wall.consent)
    errors.consent =
      "Please agree so we can place your opportunity on the wall.";
  return errors;
}

// Use the existing backend's text field so every answer remains visible in admin and exports.
export function wallRegistrationNotes(wall: OpportunityWall): string {
  if (!wall.selected.length) return "";
  return [
    "OPPORTUNITY WALL - BAZAAR REGISTRATION",
    "Consent to publication and contact sharing: Yes",
    ...BAZAARS.filter((b) => wall.selected.includes(b.key)).map((b) => {
      const e = wall.entries[b.key];
      return [
        b.name,
        `Taking part as: ${b.roles.find((r) => r.value === e.role)?.label}`,
        `Headline: ${e.headline.trim()}`,
        `Description: ${e.description.trim()}`,
        ...visibleFields(b, e.role).flatMap((f) => {
          const v = e.fields[f.name];
          return v && v.length
            ? [`${f.label}: ${Array.isArray(v) ? v.join(", ") : v.trim()}`]
            : [];
        }),
        `Matchmaking meeting requested: ${e.meeting ? "Yes" : "No"}`,
        ...(e.file ? [`Opportunity sheet: ${e.file.name}`] : []),
      ].join("\n");
    }),
  ].join("\n\n");
}
