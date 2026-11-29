import {
  FaqSectionMeta,
  FaqTable,
  KeyMetric,
  PersonaRouteCard,
} from "./types";

export const BOOKLET_META = {
  title: {
    en: "Birat Expo 2026 — Official FAQ & Guide",
    ne: "बिराट एक्स्पो २०२६ — प्रश्नोत्तर पुस्तिका (FAQ Booklet)",
  },
  edition: {
    en: "9th Edition · 2–11 Poush 2083 (17–26 December 2026)",
    ne: "नवौँ संस्करण · २–११ पौष २०८३ (१७–२६ डिसेम्बर २०२६)",
  },
  theme: {
    en: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact",
    ne: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact",
  },
  taglineNe: "आशा, आशासँगै अवसर !!",
  venue: {
    en: "Degree Campus Premises, Biratnagar-14, Koshi Province, Nepal",
    ne: "डिग्री क्याम्पस परिसर, विराटनगर-१४, कोशी प्रदेश, नेपाल",
  },
  organizer: {
    en: "Chamber of Industries Morang (CIM), Shahid Marga, Tinpaini, Biratnagar-2",
    ne: "उद्योग संगठन, मोरङ (CIM), शहीद मार्ग, तिनपैनी, विराटनगर-२",
  },
  intro: {
    en: "From Fair to Expo: Birat Expo 2026 brings together five opportunity platforms, visitor guidelines, and participation processes in one unified place. Every question is numbered by part (e.g., Q 3.4 = 4th question of Part 3) for quick reference.",
    ne: "मेलाबाट एक्स्पोसम्म: अवसरहरू जोड्ने नयाँ अवधारणासहित बिराट एक्स्पो २०२६। यो पुस्तिकाले बिराट एक्स्पो २०२६ का पाँच अवसर-प्लेटफर्म, भ्रमणसम्बन्धी जानकारी र सहभागिता प्रक्रिया एकै ठाउँमा उपलब्ध गराउँछ। प्रत्येक प्रश्नको क्रमसङ्ख्या भाग अनुसार राखिएको छ (जस्तै प्र. 3.4 = भाग ३ को चौथो प्रश्न), ताकि जानकारी सजिलै खोज्न र उद्धृत गर्न सकियोस्।",
  },
  summitNotice: {
    en: "Program schedules and new updates will be published at biratexpo.cim.org.np. Summit sessions run daily from 9:00 AM to 2:00 PM. Registration for the Summit Call for Participation (Category A: Opportunity Wall · Category B: Opportunity Presentation) is open; limited presentation slots are allocated on a First Come, First Served basis (Q 5.17).",
    ne: "आयोजकले सार्वजनिक गर्ने कार्यक्रम तालिका र नयाँ सूचना biratexpo.cim.org.np मा प्रकाशित हुनेछन्। Summit का दिन दैनिक बिहान 9:00 देखि दिउँसो 2:00 बजेसम्म सञ्चालन हुन्छन्। Summit को Call for Participation (Category A: Opportunity Wall · Category B: Opportunity Presentation) का लागि दर्ता खुला छ; प्रस्तुतीकरणका सीमित स्थान पहिले आउनेलाई पहिले आधारमा दिइन्छन् (प्र. 5.17)।",
  },
};

export const HERO_METRICS: KeyMetric[] = [
  {
    value: { en: "9th", ne: "नवौँ" },
    label: { en: "Edition", ne: "संस्करण" },
  },
  {
    value: { en: "10 Days", ne: "१० दिन" },
    label: { en: "17–26 Dec 2026", ne: "१७–२६ डिसेम्बर २०२६" },
  },
  {
    value: { en: "2,50,000+", ne: "२,५०,०००" },
    label: { en: "Target Visitors", ne: "लक्षित आगन्तुक" },
  },
  {
    value: { en: "275+", ne: "२७५+" },
    label: { en: "Exhibition Stalls", ne: "स्टल" },
  },
];

export const EXPO_AT_A_GLANCE: FaqTable = {
  caption: { en: "Expo at a Glance", ne: "एक्स्पो एक नजरमा" },
  headers: [
    { en: "Detail", ne: "विवरण" },
    { en: "Information", ne: "जानकारी" },
  ],
  rows: [
    [
      { en: "Dates", ne: "मिति" },
      {
        en: "2–11 Poush 2083 (17–26 December 2026), 10 Days",
        ne: "२–११ पौष २०८३ (१७–२६ डिसेम्बर २०२६), १० दिन",
      },
    ],
    [
      { en: "Opening Hours", ne: "समय" },
      {
        en: "Daily 10:00 AM – 8:00 PM",
        ne: "दैनिक बिहान १०:०० – बेलुका ८:००",
      },
    ],
    [
      { en: "Venue", ne: "स्थल" },
      {
        en: "Degree Campus Premises, Biratnagar-14, Koshi Province",
        ne: "डिग्री क्याम्पस परिसर, विराटनगर-१४, कोशी प्रदेश",
      },
    ],
    [
      { en: "Organizer", ne: "आयोजक" },
      {
        en: "Chamber of Industries Morang (CIM), Shahid Marga, Tinpaini, Biratnagar-2",
        ne: "उद्योग संगठन, मोरङ (CIM), शहीद मार्ग, तिनपैनी, विराटनगर-२",
      },
    ],
    [
      { en: "Free Entry", ne: "निःशुल्क प्रवेश" },
      {
        en: "Free entry until 2:00 PM for students in school uniform or school/college groups",
        ne: "विद्यालय पोसाकमा वा विद्यालय/कलेजको समूहमा आउने विद्यार्थीलाई दिउँसो २ बजेसम्म",
      },
    ],
    [
      { en: "Theme", ne: "थिम" },
      {
        en: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact",
        ne: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact",
      },
    ],
    [
      { en: "Mascot", ne: "शुभंकर (Mascot)" },
      {
        en: "ASHA, the Gangetic Dolphin of the Koshi River",
        ne: "आशा (ASHA), कोशी नदीको गङ्गेटिक डल्फिन",
      },
    ],
    [
      { en: "Official Website", ne: "वेबसाइट" },
      { en: "https://biratexpo.cim.org.np/", ne: "https://biratexpo.cim.org.np/" },
    ],
  ],
};

export const PERSONA_GUIDE: PersonaRouteCard[] = [
  {
    persona: "student",
    role: { en: "Students & Parents", ne: "विद्यार्थी वा अभिभावक" },
    readPart: {
      en: "Part 2 (Learn and Work) & Part 3 (Maker Space / Design Studio)",
      ne: "भाग २ (Learn and Work), भाग ३ (Maker Space / Design Studio)",
    },
    targetSlug: "learn-and-work",
  },
  {
    persona: "student",
    role: { en: "Schools & Colleges (Group Visits)", ne: "विद्यालय वा कलेज (समूह भ्रमण)" },
    readPart: {
      en: "Q 2.8, Q 3.8, Part 8 (Venue & Visit Guide)",
      ne: "प्र. 2.8, प्र. 3.8, भाग ८",
    },
    targetSlug: "visit-plan",
  },
  {
    persona: "jobseeker",
    role: { en: "Job-Seeking Youth", ne: "रोजगारी खोज्ने युवा" },
    readPart: {
      en: "Q 2.9, Part 4 (Jobbriz Kiosk)",
      ne: "प्र. 2.9, भाग ४ (Jobbriz)",
    },
    targetSlug: "bds-connect",
  },
  {
    persona: "startup",
    role: { en: "Innovators & Startups", ne: "नवप्रवर्तक वा स्टार्टअप" },
    readPart: {
      en: "Part 3 (Startup & Entrepreneurship Pavilion)",
      ne: "भाग ३",
    },
    targetSlug: "startup-pavilion",
  },
  {
    persona: "sme",
    role: { en: "SMEs & Business Owners", ne: "साना तथा मझौला व्यवसायी" },
    readPart: {
      en: "Part 4 (BDS Connect) & Part 6 (Exhibition)",
      ne: "भाग ४, भाग ६",
    },
    targetSlug: "bds-connect",
  },
  {
    persona: "chamber",
    role: { en: "Chambers of Commerce & Investors", ne: "उद्योग वाणिज्य संघ वा लगानीकर्ता" },
    readPart: {
      en: "Part 5 (Call for Participation: Q 5.17)",
      ne: "भाग ५ (Call for Participation: प्र. 5.17)",
    },
    targetSlug: "business-summit",
  },
  {
    persona: "exhibitor",
    role: { en: "Industries / Companies Booking Stalls", ne: "स्टल बुक गर्न चाहने उद्योग/कम्पनी" },
    readPart: {
      en: "Part 6 (Business Exhibition & Experience)",
      ne: "भाग ६",
    },
    targetSlug: "exhibition",
  },
  {
    persona: "sponsor",
    role: { en: "Sponsors & Partners", ne: "प्रायोजक वा साझेदार" },
    readPart: {
      en: "Part 7, Part 9, Part 10",
      ne: "भाग ७, भाग ९, भाग १०",
    },
    targetSlug: "sponsors",
  },
];

export const FIVE_PLATFORMS_TABLE: FaqTable = {
  caption: { en: "Five Opportunity Platforms", ne: "पाँच अवसर-प्लेटफर्म" },
  headers: [
    { en: "Platform", ne: "प्लेटफर्म" },
    { en: "What It Does", ne: "के गर्छ" },
    { en: "Part", ne: "भाग" },
  ],
  rows: [
    [
      { en: "Learn and Work Platform", ne: "Learn and Work Platform" },
      {
        en: "Connects students and youth with careers, skills, and employment",
        ne: "विद्यार्थी र युवालाई करियर, सिप र रोजगारीसँग जोड्छ",
      },
      { en: "Part 2", ne: "२" },
    ],
    [
      { en: "Startup & Entrepreneurship Pavilion", ne: "Startup & Entrepreneurship Pavilion" },
      {
        en: "Helps turn ideas into prototypes and investor-ready businesses",
        ne: "विचारलाई नमुना र व्यवसायमा रूपान्तरण गर्न सघाउँछ",
      },
      { en: "Part 3", ne: "३" },
    ],
    [
      { en: "BIRATBAZAAR BDS Connect", ne: "BIRATBAZAAR BDS Connect" },
      {
        en: "Connects businesses with essential business service providers under one roof",
        ne: "व्यवसायलाई आवश्यक सेवा प्रदायकसँग एकै छानामुनि जोड्छ",
      },
      { en: "Part 4", ne: "४" },
    ],
    [
      { en: "Birat Business Summit 2026", ne: "Birat Business Summit 2026" },
      {
        en: "Three-day conference for partners, markets & opportunities (with Opportunity Wall & Presentations)",
        ne: "साझेदार, बजार र अवसर खोज्ने तीन दिने सम्मेलन (Opportunity Wall र Opportunity Presentation सहित)",
      },
      { en: "Part 5", ne: "५" },
    ],
    [
      { en: "Business Exhibition & Experience", ne: "Business Exhibition & Experience" },
      {
        en: "Showcase of products, technology & services (including Agro & SME Pavilion and MADA Auto Show)",
        ne: "उत्पादन, प्रविधि र सेवाको प्रदर्शनी (Agro & SME Pavilion र MADA Auto Show सहित)",
      },
      { en: "Part 6", ne: "६" },
    ],
  ],
};

export const ORGANIZER_TARGETS_TABLE: FaqTable = {
  caption: { en: "Organizer Targets", ne: "आयोजकले राखेका लक्ष्य" },
  headers: [
    { en: "Target Description", ne: "लक्ष्य विवरण" },
    { en: "Target Figure", ne: "सङ्ख्या" },
  ],
  rows: [
    [
      { en: "Total visitors across 10 days", ne: "१० दिनमा कुल आगन्तुक" },
      { en: "Approx. 2,50,000", ne: "करिब २,५०,०००" },
    ],
    [
      { en: "Participating companies & organizations", ne: "सहभागी कम्पनी र संस्था" },
      { en: "300+", ne: "३००+" },
    ],
    [
      { en: "Exhibition stalls", ne: "स्टल" },
      { en: "275+", ne: "२७५+" },
    ],
    [
      {
        en: "Students connected with careers, skills, tech & industry",
        ne: "करियर, सिप, प्रविधि र उद्योगसँग जोडिने विद्यार्थी",
      },
      { en: "25,000", ne: "२५,०००" },
    ],
    [
      {
        en: "Business contacts & matchmaking opportunities",
        ne: "व्यावसायिक सम्पर्क तथा Matchmaking अवसर",
      },
      { en: "1,500+", ne: "१,५००+" },
    ],
    [
      {
        en: "Youth linked to employment opportunities",
        ne: "रोजगारीका अवसरसँग जोडिने युवा",
      },
      { en: "Approx. 2,000", ne: "करिब २,०००" },
    ],
    [
      {
        en: "Investment-ready enterprises/projects pitched to investors",
        ne: "लगानीकर्ता समक्ष प्रस्तुत हुने लगानी-तयार उद्यम/परियोजना",
      },
      { en: "Approx. 20", ne: "करिब २०" },
    ],
  ],
};

export const KEY_DATES_TABLE: FaqTable = {
  caption: { en: "Key Dates & Milestones", ne: "मुख्य मितिहरू" },
  headers: [
    { en: "Date", ne: "मिति" },
    { en: "What Happens", ne: "के हुन्छ" },
    { en: "Ref", ne: "हेर्ने" },
  ],
  rows: [
    [
      { en: "25 Nov (Wednesday)", ne: "२५ नोभेम्बर (बुधबार)" },
      {
        en: "Applications open for Maker Space and Design Studio",
        ne: "Maker Space र Design Studio का लागि आवेदन खुल्ने",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "8 Dec (Tuesday)", ne: "८ डिसेम्बर (मङ्गलबार)" },
      {
        en: "Application deadline for Design Studio",
        ne: "Design Studio आवेदनको अन्तिम मिति",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "9–10 Dec", ne: "९–१० डिसेम्बर" },
      {
        en: "Short interviews for Design Studio",
        ne: "Design Studio का छोटा अन्तर्वार्ता",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "10 Dec (Thursday)", ne: "१० डिसेम्बर (बिहीबार)" },
      {
        en: "Application deadline for Maker Space",
        ne: "Maker Space आवेदनको अन्तिम मिति",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "11 Dec", ne: "११ डिसेम्बर" },
      { en: "Design Studio selection results", ne: "Design Studio को नतिजा" },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "13 Dec", ne: "१३ डिसेम्बर" },
      {
        en: "Design Studio confirmation; Growth Space showcase preparation begins (13–15 Dec)",
        ne: "Design Studio सहभागिता पुष्टि; Growth Space showcase तयारी सुरु (१३–१५ डिसेम्बर)",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "14 Dec", ne: "१४ डिसेम्बर" },
      {
        en: "Deadline for Maker Space confirmed sessions",
        ne: "Maker Space का निश्चित सत्रसम्बन्धी समयसीमा",
      },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "15 Dec", ne: "१५ डिसेम्बर" },
      { en: "Design Studio orientation", ne: "Design Studio अभिमुखीकरण" },
      { en: "Q 3.8", ne: "3.8" },
    ],
    [
      { en: "17 Dec (2 Poush)", ne: "१७ डिसेम्बर (२ पौष)" },
      {
        en: "Opening Day of Birat Expo 2026; 10-day Expo begins",
        ne: "बिराट एक्स्पो २०२६ को पहिलो दिन; १० दिनको सञ्चालन सुरु",
      },
      { en: "Q 1.13", ne: "1.13" },
    ],
    [
      { en: "20 Dec (5 Poush)", ne: "२० डिसेम्बर (५ पौष)" },
      {
        en: "Birat Business Summit, Day 1: Invest & Build",
        ne: "Birat Business Summit, पहिलो दिन: Invest & Build",
      },
      { en: "Q 5.6", ne: "5.6" },
    ],
    [
      { en: "21 Dec (6 Poush)", ne: "२१ डिसेम्बर (६ पौष)" },
      {
        en: "Birat Business Summit, Day 2: Connect & Expand",
        ne: "Birat Business Summit, दोस्रो दिन: Connect & Expand",
      },
      { en: "Q 5.6", ne: "5.6" },
    ],
    [
      { en: "22 Dec (7 Poush)", ne: "२२ डिसेम्बर (७ पौष)" },
      {
        en: "Birat Business Summit, Day 3: Influence & Grow",
        ne: "Birat Business Summit, तेस्रो दिन: Influence & Grow",
      },
      { en: "Q 5.6", ne: "5.6" },
    ],
    [
      { en: "26 Dec (11 Poush)", ne: "२६ डिसेम्बर (११ पौष)" },
      {
        en: "Closing Day of Birat Expo 2026",
        ne: "एक्स्पोको अन्तिम दिन",
      },
      { en: "Q 1.13", ne: "1.13" },
    ],
  ],
};

export const PART_1_GENERAL: FaqSectionMeta = {
  slug: "general",
  partNumber: "1",
  partLabel: { en: "Part 1", ne: "भाग १" },
  title: {
    en: "General Information, Theme & Mascot",
    ne: "सामान्य जानकारी, थिम र मस्कट",
  },
  subtitle: {
    en: "Everything about Birat Expo 2026 heritage, vision, theme dimensions, and Asha the Dolphin",
    ne: "बिराट एक्स्पो २०२६ को परिचय, इतिहास, उद्देश्य, थिम र शुभंकर आशाबारे सम्पूर्ण जानकारी",
  },
  audience: {
    en: "Primary Readers: All Visitors",
    ne: "मुख्य पाठक: सबै आगन्तुकका लागि",
  },
  accent: "blue",
  personas: ["all", "student", "jobseeker", "startup", "sme", "chamber", "exhibitor", "sponsor"],
  previewImage: {
    src: "/mascot-2026.png",
    fit: "contain",
    alt: {
      en: "Asha — Gangetic Dolphin Official Mascot of Birat Expo 2026",
      ne: "आशा (ASHA) — बिराट एक्स्पो २०२६ को आधिकारिक मस्कट",
    },
  },
  questions: [
    {
      id: "1.1",
      question: {
        en: "What is Birat Expo 2026?",
        ne: "बिराट एक्स्पो २०२६ भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Birat Expo 2026 is an industrial, commercial, and trade exhibition organized by the Chamber of Industries Morang (CIM). It aims to promote domestic products, attract investment, develop entrepreneurship, showcase technology, and expand industrial and business relationships.",
            ne: "यो उद्योग संगठन, मोरङले आयोजना गर्ने औद्योगिक, व्यावसायिक तथा व्यापारिक प्रदर्शनी हो। यसले स्वदेशी उत्पादनको प्रवर्द्धन, लगानी आकर्षण, उद्यमशीलता विकास, प्रविधि प्रदर्शन तथा औद्योगिक र व्यावसायिक सम्बन्ध विस्तार गर्ने उद्देश्य राखेको छ।",
          },
          {
            en: "Going beyond the traditional concept of a trade fair, the 9th edition of Birat Expo 2026 brings industry, trade, agriculture, technology, entrepreneurship, investment, skills, employment, and markets onto one shared platform. Alongside exhibitions, it integrates learning, career discovery, enterprise development, business expansion, investment, B2B networking, and policy dialogue.",
            ne: "नवौँ संस्करणको बिराट एक्स्पो २०२६ यसपटक परम्परागत व्यापार मेलाको अवधारणाभन्दा अघि बढेर उद्योग, व्यापार, कृषि, प्रविधि, उद्यमशीलता, लगानी, सिप, रोजगारी र बजारलाई एउटै साझा प्लेटफर्ममा जोड्ने उद्देश्यसहित आयोजना हुँदैछ। प्रदर्शनीसँगै सिकाइ, करियर पहिचान, उद्यम विकास, व्यवसाय विस्तार, लगानी, व्यावसायिक सम्पर्क र नीतिगत संवादलाई समेत समेटिएको छ।",
          },
          {
            en: "To bring this vision to life, the Expo features five major opportunity platforms (Parts 2–6) and various opportunity-driven activities.",
            ne: "यही अवधारणालाई मूर्त रूप दिन एक्स्पोमा पाँच प्रमुख अवसर-प्लेटफर्म (भाग २–६) तथा विभिन्न अवसरमूलक गतिविधि समावेश गरिएका छन्।",
          },
        ],
      },
    },
    {
      id: "1.2",
      question: {
        en: "What is the history of Birat Expo?",
        ne: "बिराट एक्स्पोको इतिहास कस्तो छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Chamber of Industries Morang (CIM) started its industrial exhibition journey in 2053 B.S. (1996) with 'Koshi Mahotsav'. Since then, eight successful editions have been organized under various names and formats. This year marks the 9th edition as Birat Expo 2026.",
            ne: "उद्योग संगठन, मोरङले वि.सं. २०५३ सालमा ‘कोशी महोत्सव’ बाट औद्योगिक प्रदर्शनीको सुरुवात गरेको हो। त्यसपछि विभिन्न नाम र स्वरूपमा आठ संस्करण सफलतापूर्वक आयोजना भइसकेका छन्। यस वर्ष नवौँ संस्करणका रूपमा बिराट एक्स्पो २०२६ आयोजना हुँदैछ।",
          },
        ],
      },
    },
    {
      id: "1.3",
      question: {
        en: "What is the difference between Birat Expo and an ordinary trade fair?",
        ne: "बिराट एक्स्पो र सामान्य व्यापार मेलाबीच के फरक छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "The main attraction of an ordinary trade fair is usually product display, promotion, and retail buying/selling. While Birat Expo includes all of these, its goal goes much further — aiming to deliver five core outcomes:",
            ne: "सामान्य व्यापार मेलाको मुख्य आकर्षण उत्पादन प्रदर्शन, प्रचारप्रसार र किनबेच हुन सक्छ। बिराट एक्स्पोमा यी सबै गतिविधि हुनेछन्, तर यसको उद्देश्य त्यतिमा सीमित छैन। यसले पाँच काम गर्ने लक्ष्य राखेको छ:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Pillar", ne: "काम" },
              { en: "What Happens", ne: "के हुन्छ" },
            ],
            rows: [
              [
                { en: "Showcase (प्रदर्शन)", ne: "प्रदर्शन" },
                {
                  en: "Introduction of industries, products, technologies, and services",
                  ne: "उद्योग, उत्पादन, प्रविधि र सेवाको परिचय",
                },
              ],
              [
                { en: "Learning (सिकाइ)", ne: "सिकाइ" },
                {
                  en: "Knowledge and skills for students, youth, and entrepreneurs",
                  ne: "विद्यार्थी, युवा र उद्यमीलाई ज्ञान तथा सिप",
                },
              ],
              [
                { en: "Connection (सम्पर्क)", ne: "सम्पर्क" },
                {
                  en: "Networking among businesses, buyers, suppliers, and partners",
                  ne: "व्यवसायी, ग्राहक, आपूर्तिकर्ता र साझेदारबीच सम्बन्ध",
                },
              ],
              [
                { en: "Opportunity (अवसर)", ne: "अवसर" },
                {
                  en: "Possibilities for investment, jobs, markets, and enterprise growth",
                  ne: "लगानी, रोजगारी, बजार र उद्यम विकासका सम्भावना",
                },
              ],
              [
                { en: "Impact / Outcome (परिणाम)", ne: "परिणाम" },
                {
                  en: "Foundation for new business ties, projects, partnerships, and collaboration",
                  ne: "नयाँ व्यावसायिक सम्बन्ध, परियोजना, साझेदारी र सहकार्यको आधार",
                },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "That is why it is designed not merely as a fair, but as an opportunity-driven Business Expo and Business Ecosystem Platform.",
            ne: "त्यसैले यसलाई केवल मेला नभनी अवसरमा आधारित व्यावसायिक एक्स्पो तथा Business Ecosystem Platform का रूपमा विकास गर्न खोजिएको हो।",
          },
        ],
      },
    },
    {
      id: "1.4",
      question: {
        en: "Who can participate in the Expo?",
        ne: "एक्स्पोमा को-को सहभागी हुन सक्छन्?",
      },
      answer: {
        paragraphs: [{ en: "The Expo is open to everyone:", ne: "एक्स्पो सबैका लागि खुला छ:" }],
        bullets: [
          {
            en: "Industrialists, businesspeople, entrepreneurs, and startup founders",
            ne: "उद्योगी, व्यवसायी, उद्यमी र स्टार्टअप संस्थापक",
          },
          { en: "Investors and financial institutions", ne: "लगानीकर्ता र वित्तीय संस्था" },
          {
            en: "Students, parents, and job-seeking youth",
            ne: "विद्यार्थी, अभिभावक र रोजगारी खोज्ने युवा",
          },
          {
            en: "Individuals seeking skills, training providers, and educational institutions",
            ne: "सिप सिक्न चाहने व्यक्ति, तालिम प्रदायक र शैक्षिक संस्था",
          },
          { en: "Agricultural and cottage entrepreneurs", ne: "कृषि तथा घरेलु उद्यमी" },
          { en: "Government and non-government organizations", ne: "सरकारी तथा गैरसरकारी संस्था" },
          { en: "Consumers and the general public", ne: "उपभोक्ता र सर्वसाधारण" },
        ],
        afterParagraphs: [
          {
            en: "Efforts are also underway to invite business delegates from different provinces of Nepal as well as neighboring countries including India.",
            ne: "नेपालका विभिन्न प्रदेश तथा भारतलगायत देशका सम्भावित व्यावसायिक प्रतिनिधिलाई समेत सहभागी गराउने प्रयास भइरहेको छ।",
          },
        ],
      },
    },
    {
      id: "1.5",
      question: {
        en: "What opportunities do participants receive at the Expo?",
        ne: "एक्स्पोमा सहभागी हुँदा के-कस्ता अवसर प्राप्त हुन्छन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Visitors and participants can explore domestic products, learn about new technologies, engage in business networking, discover investment prospects, find new enterprise opportunities, and get direct information from diverse service and product providers.",
            ne: "आगन्तुक तथा सहभागीले स्वदेशी उत्पादनको अवलोकन, नयाँ प्रविधिको जानकारी, व्यावसायिक नेटवर्किङ, लगानीका सम्भावना, नयाँ उद्यमका अवसर तथा विभिन्न सेवा र उत्पादनबारे प्रत्यक्ष जानकारी प्राप्त गर्न सक्नेछन्।",
          },
        ],
      },
    },
    {
      id: "1.6",
      question: {
        en: "Can the general public visit the Expo?",
        ne: "सर्वसाधारणले पनि अवलोकन गर्न पाउँछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Yes! Birat Expo is a shared platform for industrialists, businesspeople, entrepreneurs, students, researchers, and the general public to visit, explore, and gain knowledge.",
            ne: "पाउँछन्। बिराट एक्स्पो उद्योगी, व्यवसायी, उद्यमी, विद्यार्थी, अनुसन्धानकर्ता तथा सर्वसाधारण सबैका लागि अवलोकन र जानकारी प्राप्त गर्ने साझा मञ्च हो।",
          },
        ],
      },
    },
    {
      id: "1.7",
      question: {
        en: "How does the Expo contribute to Koshi Province's economy?",
        ne: "एक्स्पोले कोशी प्रदेशको अर्थतन्त्रमा कसरी योगदान पुर्‍याउँछ?",
      },
      answer: {
        paragraphs: [
          {
            en: "The Expo aims to contribute to the province's economic growth by expanding markets for local products, attracting industrial investment, creating jobs, promoting entrepreneurship, and boosting tourism and trade activities.",
            ne: "एक्स्पोले स्थानीय उत्पादनको बजार विस्तार, औद्योगिक लगानी आकर्षण, रोजगारी सिर्जना, उद्यमशीलता प्रवर्द्धन, पर्यटन तथा व्यापारिक गतिविधि विस्तारमार्फत प्रदेशको आर्थिक विकासमा योगदान पुर्‍याउने लक्ष्य राखेको छ।",
          },
        ],
      },
    },
    {
      id: "1.8",
      question: {
        en: "Is Birat Expo only for Biratnagar or Morang?",
        ne: "बिराट एक्स्पो केवल विराटनगर वा मोरङका लागि मात्र हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "No. Although hosted in Biratnagar, its reach is national. Special priority has been given to entrepreneurs, industrialists, local products, and business prospects across all 14 districts of Koshi Province, while also connecting industrialists, investors, and trade delegates from across Nepal.",
            ne: "होइन। आयोजना विराटनगरमा भए पनि यसको दायरा राष्ट्रियस्तरको छ। कोशी प्रदेशका १४ वटै जिल्लाका उद्यमी, उद्योगी, स्थानीय उत्पादन र व्यावसायिक सम्भावनालाई विशेष प्राथमिकता दिइएको छ। साथै देशका विभिन्न प्रदेशका उद्योगी-व्यवसायी, लगानीकर्ता र व्यापारिक प्रतिनिधिलाई जोड्ने उद्देश्यले एक्स्पो आयोजना गरिएको हो।",
          },
        ],
      },
    },
    {
      id: "1.9",
      question: {
        en: "What is this year's main theme and key message?",
        ne: "यस वर्षको मुख्य थिम र सन्देश के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "The theme is “THE ECOSYSTEM OF OPPORTUNITIES” and the core message is “Connecting Opportunities, Creating Impact”.",
            ne: "थिम “THE ECOSYSTEM OF OPPORTUNITIES” र मूल सन्देश “Connecting Opportunities, Creating Impact” हो।",
          },
        ],
      },
    },
    {
      id: "1.10",
      question: {
        en: "Why was the theme 'THE ECOSYSTEM OF OPPORTUNITIES' chosen?",
        ne: "थिम ‘THE ECOSYSTEM OF OPPORTUNITIES’ किन राखिएको हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "No economy can grow through the isolated effort of a single sector or institution. Industries need markets, markets need quality products, entrepreneurs need investment, youth need skills and jobs, and investors need promising projects — along with an enabling environment and institutional collaboration.",
            ne: "कुनै पनि अर्थतन्त्रको विकास एउटा क्षेत्र वा संस्थाको प्रयासबाट मात्र सम्भव हुँदैन। उद्योगलाई बजार चाहिन्छ, बजारलाई गुणस्तरीय उत्पादन चाहिन्छ, उद्यमीलाई लगानी चाहिन्छ, युवालाई सिप र रोजगारी चाहिन्छ र लगानीकर्तालाई सम्भावनायुक्त परियोजना चाहिन्छ। यी सबैलाई जोड्ने वातावरण र संस्थागत सहकार्य पनि उत्तिकै आवश्यक हुन्छ।",
          },
          {
            en: "Therefore, this Expo connects industry, trade, agriculture, technology, education, skills, investment, and markets together across ten opportunity dimensions:",
            ne: "त्यसैले यस वर्षको एक्स्पोले उद्योग, व्यापार, कृषि, प्रविधि, शिक्षा, सिप, लगानी र बजारलाई एकअर्कासँग जोड्ने अवधारणा अघि सारेको छ। एक्स्पोका दस अवसर आयाम यस प्रकार छन्:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Dimension", ne: "आयाम" },
              { en: "Meaning", ne: "अर्थ" },
            ],
            rows: [
              [
                { en: "LEARN", ne: "LEARN" },
                { en: "Learning knowledge, education, skills, and technology", ne: "ज्ञान, शिक्षा, सिप र प्रविधि सिक्ने" },
              ],
              [
                { en: "WORK", ne: "WORK" },
                { en: "Exploring employment and career opportunities", ne: "रोजगारी तथा करियरका अवसर खोज्ने" },
              ],
              [
                { en: "BUILD", ne: "BUILD" },
                { en: "Transforming new ideas into businesses", ne: "नयाँ विचारलाई व्यवसायमा रूपान्तरण गर्ने" },
              ],
              [
                { en: "GROW", ne: "GROW" },
                { en: "Making existing businesses competitive and ready to scale", ne: "विद्यमान व्यवसायलाई प्रतिस्पर्धी र विस्तारयोग्य बनाउने" },
              ],
              [
                { en: "EXPAND", ne: "EXPAND" },
                { en: "Reaching new markets, buyers, and trade regions", ne: "नयाँ बजार, ग्राहक र व्यापारिक क्षेत्रसम्म पुग्ने" },
              ],
              [
                { en: "CONNECT", ne: "CONNECT" },
                { en: "Expanding links among industrialists, businesses, investors & institutions", ne: "उद्योगी, व्यवसायी, लगानीकर्ता र संस्थाबीच सम्बन्ध विस्तार गर्ने" },
              ],
              [
                { en: "INVEST", ne: "INVEST" },
                { en: "Identifying investment and partnership opportunities", ne: "लगानी तथा साझेदारीका सम्भावना पहिचान गर्ने" },
              ],
              [
                { en: "INFLUENCE", ne: "INFLUENCE" },
                { en: "Contributing to policy dialogue and economic leadership", ne: "नीतिगत संवाद र आर्थिक नेतृत्वमा योगदान गर्ने" },
              ],
              [
                { en: "DISCOVER", ne: "DISCOVER" },
                { en: "Discovering new products, technologies, and innovations", ne: "नयाँ उत्पादन, प्रविधि र नवप्रवर्तन पहिचान गर्ने" },
              ],
              [
                { en: "EXPERIENCE", ne: "EXPERIENCE" },
                { en: "Experiencing products, culture, entertainment, and business immersion", ne: "उत्पादन, संस्कृति, मनोरञ्जन र व्यावसायिक अनुभव लिने" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "1.11",
      question: {
        en: "What is this year's mascot and why was it chosen?",
        ne: "यस वर्षको मस्कट के हो? यसलाई किन छनोट गरिएको हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "This year's mascot is a dolphin named ASHA (आशा). Choosing the rare Gangetic Dolphin found in Eastern Nepal's Koshi River celebrates local biodiversity, river ecosystems, and dolphin conservation alongside the identity of Birat Expo.",
            ne: "यस वर्षको मस्कट डल्फिन हो, जसको नाम आशा (ASHA) राखिएको छ। नेपालको पूर्वी क्षेत्रमा रहेको कोशी नदीमा पाइने दुर्लभ गङ्गेटिक डल्फिनलाई मस्कट बनाउनुको उद्देश्य एक्स्पोको पहिचानसँगै स्थानीय जैविक विविधता, नदीको पारिस्थितिक प्रणाली र डल्फिनको संरक्षण, संवर्द्धन तथा प्रवर्द्धनको सन्देश प्रवाह गर्नु पनि हो।",
          },
          {
            en: "The name 'Asha' (Hope) signifies new possibilities, optimism, and faith in a prosperous future — connecting students to learning, youth to jobs, entrepreneurs to markets, and startups to investors.",
            ne: "‘आशा’ नामले नयाँ सम्भावना, सकारात्मक सोच र समृद्ध भविष्यप्रतिको विश्वास जनाउँछ। एक्स्पोको मैत्रीपूर्ण प्रतिनिधिका रूपमा आशाले विद्यार्थीलाई सिकाइ, युवालाई रोजगारी, उद्यमीलाई बजार र स्टार्टअपलाई लगानीका अवसरसँग जोड्ने सन्देश प्रवाह गर्नेछ।",
          },
        ],
      },
    },
    {
      id: "1.12",
      question: {
        en: "Why was the Dolphin specifically chosen?",
        ne: "डल्फिनलाई नै किन छनोट गरिएको हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "The Gangetic Dolphin is an aquatic mammal dependent on a clean, healthy river ecosystem; its presence reflects the environmental health of the river. Just as clean water and a thriving river are vital for the dolphin's survival, a healthy business climate and supportive ecosystem are essential for economic and entrepreneurial growth.",
            ne: "डल्फिन स्वच्छ तथा स्वस्थ नदीको पारिस्थितिक प्रणालीमा निर्भर रहने जलचर स्तनधारी प्राणी हो, र यसको उपस्थितिलाई नदीको वातावरणीय अवस्थासँग जोडेर हेरिन्छ। जसरी डल्फिनको अस्तित्वका लागि स्वच्छ पानी र स्वस्थ नदी प्रणाली आवश्यक हुन्छ, त्यसरी नै उद्योग, व्यापार, उद्यमशीलता र समग्र आर्थिक विकासका लागि स्वस्थ व्यावसायिक वातावरण र अनुकूल इकोसिस्टम आवश्यक हुन्छ।",
          },
          {
            en: "Dolphins also symbolize intelligence, cooperation, communication, friendship, and collective movement in pods — reflecting the core philosophy of the Expo that building an economic ecosystem is never a solo effort.",
            ne: "डल्फिनलाई बुद्धिमत्ता, सहकार्य, सञ्चार, मित्रता र सामूहिक गतिशीलताको प्रतीक पनि मानिन्छ। समूहमा मिलेर अघि बढ्ने र एकअर्कासँग सञ्चार तथा सहकार्य गर्ने यसको विशेषताले एक्स्पोको मूल अवधारणालाई प्रतिनिधित्व गर्छ।",
          },
        ],
      },
    },
    {
      id: "1.13",
      question: {
        en: "When and where is the Expo being held?",
        ne: "एक्स्पो कहिले र कहाँ आयोजना हुँदैछ?",
      },
      answer: {
        paragraphs: [
          {
            en: "The 9th edition of Birat Expo 2026 will be held from 2 to 11 Poush 2083 (17 to 26 December 2026) at the Degree Campus Premises, Biratnagar-14. The Expo will run daily from 10:00 AM to 8:00 PM.",
            ne: "नवौँ संस्करणको बिराट एक्स्पो २०२६ आगामी २ देखि ११ पौष २०८३ (१७ देखि २६ डिसेम्बर २०२६) सम्म विराटनगर-१४ स्थित डिग्री क्याम्पस परिसरमा आयोजना हुँदैछ। एक्स्पो प्रत्येक दिन बिहान १० बजेदेखि बेलुका ८ बजेसम्म सञ्चालन हुनेछ।",
          },
        ],
      },
    },
  ],
};
