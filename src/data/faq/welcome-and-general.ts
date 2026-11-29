import { AudienceGuideItem, FaqSection, KeyDateItem, LocalizedText } from "./types";

export const BOOKLET_META = {
  title: {
    ne: "बिराट एक्स्पो २०२६ · प्रश्नोत्तर पुस्तिका",
    en: "Birat Expo 2026 · Official FAQ Booklet",
  },
  subtitle: {
    ne: "मेलाबाट एक्स्पोसम्म: अवसरहरू जोड्ने नयाँ अवधारणासहित बिराट एक्स्पो २०२६",
    en: "From Fair to Expo: Connecting Opportunities, Creating Impact",
  },
  description: {
    ne: "यो पुस्तिकाले बिराट एक्स्पो २०२६ का पाँच अवसर-प्लेटफर्म, भ्रमणसम्बन्धी जानकारी र सहभागिता प्रक्रिया एकै ठाउँमा उपलब्ध गराउँछ। यस अद्यावधिक संस्करणमा Birat Business Summit 2026 को Call for Participation तथा अद्यावधिक प्रश्नोत्तरका नयाँ जानकारी समावेश गरिएका छन्।",
    en: "This guide brings together all five opportunity platforms of Birat Expo 2026, visitor information, and participation procedures in one place, including the updated Call for Participation for Birat Business Summit 2026.",
  },
  notice: {
    ne: "सूचना: कार्यक्रम तालिका र नयाँ सूचना आयोजकले आधिकारिक वेबसाइट biratexpo.cim.org.np मा प्रकाशित गर्नेछ। यस पुस्तिकामा उल्लिखित लक्ष्य तथा सङ्ख्या आयोजकले निर्धारण गरेका लक्ष्य हुन्; अन्तिम विवरण आयोजकबाट पुष्टि गर्नुहोला।",
    en: "Notice: Updated program schedules and announcements will be published at biratexpo.cim.org.np. Targets and figures mentioned here are organizer goals; please confirm final details with the organizer.",
  },
  stats: [
    {
      value: { ne: "नवौँ", en: "9th" },
      label: { ne: "संस्करण", en: "Edition" },
    },
    {
      value: { ne: "१० दिन", en: "10 Days" },
      label: { ne: "१७–२६ डिसेम्बर २०२६ (२–११ पौष २०८३)", en: "17–26 Dec 2026 (2–11 Poush 2083)" },
    },
    {
      value: { ne: "२,५०,०००+", en: "250,000+" },
      label: { ne: "लक्षित आगन्तुक", en: "Expected Visitors" },
    },
    {
      value: { ne: "२७५+", en: "275+" },
      label: { ne: "स्टल तथा ३००+ कम्पनी र संस्था", en: "Stalls & 300+ Companies" },
    },
  ],
  atAGlance: [
    {
      label: { ne: "मिति", en: "Dates" },
      value: { ne: "२–११ पौष २०८३ (१७–२६ डिसेम्बर २०२६), १० दिन", en: "2–11 Poush 2083 (17–26 December 2026), 10 Days" },
    },
    {
      label: { ne: "समय", en: "Time" },
      value: { ne: "दैनिक बिहान १०:०० – बेलुका ८:००", en: "Daily 10:00 AM – 8:00 PM" },
    },
    {
      label: { ne: "स्थल", en: "Venue" },
      value: { ne: "डिग्री क्याम्पस परिसर, विराटनगर-१४, कोशी प्रदेश", en: "Degree Campus Premises, Biratnagar-14, Koshi Province" },
    },
    {
      label: { ne: "आयोजक", en: "Organizer" },
      value: { ne: "उद्योग संगठन, मोरङ (CIM), शहीद मार्ग, तिनपैनी, विराटनगर-२", en: "Chamber of Industries Morang (CIM), Shahid Marga, Tinpaini, Biratnagar-2" },
    },
    {
      label: { ne: "निःशुल्क प्रवेश", en: "Free Entry" },
      value: { ne: "विद्यालय पोसाकमा वा विद्यालय/कलेजको समूहमा आउने विद्यार्थीलाई दिउँसो २ बजेसम्म", en: "Free until 2:00 PM for students in school uniform or school/college groups" },
    },
    {
      label: { ne: "थिम", en: "Theme" },
      value: { ne: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact", en: "THE ECOSYSTEM OF OPPORTUNITIES — Connecting Opportunities, Creating Impact" },
    },
    {
      label: { ne: "शुभंकर (MASCOT)", en: "Mascot" },
      value: { ne: "आशा (ASHA), कोशी नदीको गङ्गेटिक डल्फिन", en: "ASHA, the Gangetic Dolphin of Koshi River" },
    },
    {
      label: { ne: "वेबसाइट", en: "Website" },
      value: { ne: "https://biratexpo.cim.org.np/", en: "https://biratexpo.cim.org.np/" },
    },
  ],
  platformsSummary: [
    {
      name: "Learn and Work Platform",
      partId: "part-2",
      partNumber: "2",
      desc: {
        ne: "विद्यार्थी र युवालाई करियर, सिप र रोजगारीसँग जोड्छ",
        en: "Connects students and youth with careers, skills, and employment",
      },
    },
    {
      name: "Startup & Entrepreneurship Pavilion",
      partId: "part-3",
      partNumber: "3",
      desc: {
        ne: "विचारलाई नमुना र व्यवसायमा रूपान्तरण गर्न सघाउँछ",
        en: "Helps transform ideas into prototypes and investable businesses",
      },
    },
    {
      name: "BIRATBAZAAR BDS Connect",
      partId: "part-4",
      partNumber: "4",
      desc: {
        ne: "व्यवसायलाई आवश्यक सेवा प्रदायकसँग एकै छानामुनि जोड्छ",
        en: "Connects businesses with essential service providers under one roof",
      },
    },
    {
      name: "Birat Business Summit 2026",
      partId: "part-5",
      partNumber: "5",
      desc: {
        ne: "साझेदार, बजार र अवसर खोज्ने तीन दिने सम्मेलन (Opportunity Wall र Opportunity Presentation सहित)",
        en: "3-day summit to find partners, markets, and opportunities (with Opportunity Wall & Presentations)",
      },
    },
    {
      name: "Business Exhibition & Experience",
      partId: "part-6",
      partNumber: "6",
      desc: {
        ne: "उत्पादन, प्रविधि र सेवाको प्रदर्शनी (Agro & SME Pavilion र MADA Auto Show सहित)",
        en: "Exhibition of products, technology, and services (including Agro & SME Pavilion & MADA Auto Show)",
      },
    },
  ],
  organizerTargets: [
    { label: { ne: "१० दिनमा कुल आगन्तुक", en: "Total visitors in 10 days" }, value: { ne: "करिब २,५०,०००", en: "Approx. 250,000" } },
    { label: { ne: "सहभागी कम्पनी र संस्था", en: "Participating companies & institutions" }, value: { ne: "३००+", en: "300+" } },
    { label: { ne: "स्टल", en: "Stalls" }, value: { ne: "२७५+", en: "275+" } },
    { label: { ne: "करियर, सिप, प्रविधि र उद्योगसँग जोडिने विद्यार्थी", en: "Students connected to careers, skills, tech & industry" }, value: { ne: "२५,०००", en: "25,000" } },
    { label: { ne: "व्यावसायिक सम्पर्क तथा Matchmaking अवसर", en: "Business linkages & matchmaking opportunities" }, value: { ne: "१,५००+", en: "1,500+" } },
    { label: { ne: "रोजगारीका अवसरसँग जोडिने युवा", en: "Youth connected to employment opportunities" }, value: { ne: "करिब २,०००", en: "Approx. 2,000" } },
    { label: { ne: "लगानीकर्ता समक्ष प्रस्तुत हुने लगानी-तयार उद्यम/परियोजना", en: "Investment-ready enterprises/projects pitched to investors" }, value: { ne: "करिब २०", en: "Approx. 20" } },
  ],
};

export const AUDIENCE_GUIDE: AudienceGuideItem[] = [
  {
    id: "student-parent",
    who: { ne: "विद्यार्थी वा अभिभावक", en: "Students or Parents" },
    recommendedParts: { ne: "भाग २ (Learn and Work), भाग ३ (Maker Space / Design Studio)", en: "Part 2 (Learn & Work), Part 3 (Maker Space / Design Studio)" },
    partIds: ["part-2", "part-3", "part-1"],
    visitRoute: {
      ne: "Learn for the Future (Career Planning Zone बाट सुरु) → Maker Space → Industrial & Corporate Stalls",
      en: "Learn for the Future (Start at Career Planning Zone) → Maker Space → Industrial & Corporate Stalls",
    },
  },
  {
    id: "school-college",
    who: { ne: "विद्यालय वा कलेज (समूह भ्रमण)", en: "Schools or Colleges (Group Visit)" },
    recommendedParts: { ne: "प्र. 2.8, प्र. 3.8, भाग ८", en: "Q 2.8, Q 3.8, Part 8" },
    partIds: ["part-2", "part-3", "part-8"],
    visitRoute: {
      ne: "अनलाइन दर्ता (biratexpo.cim.org.np/learn-and-work) → दिउँसो २ बजेसम्म निःशुल्क समूह प्रवेश → १० जोन र Maker Space भ्रमण",
      en: "Register online (biratexpo.cim.org.np/learn-and-work) → Free group entry until 2:00 PM → Tour 10 Zones & Maker Space",
    },
  },
  {
    id: "job-seeker",
    who: { ne: "रोजगारी खोज्ने युवा", en: "Job-Seeking Youth" },
    recommendedParts: { ne: "प्र. 2.9, भाग ४ (Jobbriz)", en: "Q 2.9, Part 4 (Jobbriz)" },
    partIds: ["part-2", "part-4", "part-8"],
    visitRoute: {
      ne: "Learn for the Future (Walk-in Interview) → BDS Connect को Jobbriz → रोजगारदाताका स्टल",
      en: "Learn for the Future (Walk-in Interview) → BDS Connect Jobbriz Kiosk → Employer Stalls",
    },
  },
  {
    id: "startup",
    who: { ne: "नवप्रवर्तक वा स्टार्टअप", en: "Innovators or Startups" },
    recommendedParts: { ne: "भाग ३", en: "Part 3" },
    partIds: ["part-3", "part-4", "part-5"],
    visitRoute: {
      ne: "Startup & Entrepreneurship Pavilion → BDS Connect को Legal & Trademark → Summit को Opportunity Wall",
      en: "Startup & Entrepreneurship Pavilion → BDS Connect Legal & Trademark → Summit Opportunity Wall",
    },
  },
  {
    id: "sme",
    who: { ne: "साना तथा मझौला व्यवसायी", en: "SMEs & Small Business Owners" },
    recommendedParts: { ne: "भाग ४, भाग ६", en: "Part 4, Part 6" },
    partIds: ["part-4", "part-6", "part-8"],
    visitRoute: {
      ne: "BDS Connect (सहायता डेस्क → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls",
      en: "BDS Connect (Help Desk → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls",
    },
  },
  {
    id: "chamber-investor",
    who: { ne: "उद्योग वाणिज्य संघ वा लगानीकर्ता", en: "Chambers of Commerce or Investors" },
    recommendedParts: { ne: "भाग ५ (Call for Participation: प्र. 5.17)", en: "Part 5 (Call for Participation: Q 5.17)" },
    partIds: ["part-5", "part-3", "part-7"],
    visitRoute: {
      ne: "Summit (२०–२२ डिसेम्बर, बिहान ९–२) → Growth Space → Industrial & Corporate Stalls",
      en: "Summit (20–22 Dec, 9 AM–2 PM) → Growth Space → Industrial & Corporate Stalls",
    },
  },
  {
    id: "exhibitor",
    who: { ne: "स्टल बुक गर्न चाहने उद्योग/कम्पनी", en: "Industries/Companies Booking Stalls" },
    recommendedParts: { ne: "भाग ६, भाग १०", en: "Part 6, Part 10" },
    partIds: ["part-6", "part-10", "part-7"],
    visitRoute: {
      ne: "अनलाइन स्टल बुकिङ (biratexpo.cim.org.np) → स्टल वर्ग र शुल्क चयन → एक्स्पो सचिवालय सम्पर्क (9862129166)",
      en: "Online stall booking (biratexpo.cim.org.np) → Select stall category → Expo Secretariat (9862129166)",
    },
  },
  {
    id: "sponsor",
    who: { ne: "प्रायोजक वा साझेदार", en: "Sponsors or Partners" },
    recommendedParts: { ne: "भाग ७, भाग ९, भाग १०", en: "Part 7, Part 9, Part 10" },
    partIds: ["part-7", "part-9", "part-10"],
    visitRoute: {
      ne: "लक्ष्य र लाभ (प्र. 7.5) → प्रायोजक वर्ग (भाग ९) → सचिवालय वा नेतृत्व सम्पर्क (भाग १०)",
      en: "Impact & Benefits (Q 7.5) → Sponsor Tiers (Part 9) → Secretariat & Leadership Contacts (Part 10)",
    },
  },
];

export const KEY_DATES: KeyDateItem[] = [
  {
    date: { ne: "२५ नोभेम्बर (बुधबार)", en: "25 November (Wed)" },
    event: { ne: "Maker Space र Design Studio का लागि आवेदन खुल्ने", en: "Applications open for Maker Space & Design Studio" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "८ डिसेम्बर (मङ्गलबार)", en: "8 December (Tue)" },
    event: { ne: "Design Studio आवेदनको अन्तिम मिति", en: "Design Studio application deadline" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "९–१० डिसेम्बर", en: "9–10 December" },
    event: { ne: "Design Studio का छोटा अन्तर्वार्ता", en: "Design Studio short interviews" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "१० डिसेम्बर (बिहीबार)", en: "10 December (Thu)" },
    event: { ne: "Maker Space आवेदनको अन्तिम मिति", en: "Maker Space application deadline" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "११ डिसेम्बर", en: "11 December" },
    event: { ne: "Design Studio को नतिजा", en: "Design Studio selection results" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "१३ डिसेम्बर", en: "13 December" },
    event: { ne: "Design Studio सहभागिता पुष्टि; Growth Space showcase तयारी सुरु (१३–१५ डिसेम्बर)", en: "Design Studio confirmation; Growth Space showcase preparation begins (13–15 Dec)" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "१४ डिसेम्बर", en: "14 December" },
    event: { ne: "Maker Space का निश्चित सत्रसम्बन्धी समयसीमा", en: "Deadline for confirmed Maker Space sessions" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "१५ डिसेम्बर", en: "15 December" },
    event: { ne: "Design Studio अभिमुखीकरण", en: "Design Studio orientation" },
    refCode: "3.8",
    targetQuestionId: "q-3-8",
  },
  {
    date: { ne: "१७ डिसेम्बर (२ पौष)", en: "17 December (2 Poush)" },
    event: { ne: "बिराट एक्स्पो २०२६ को पहिलो दिन; १० दिनको सञ्चालन सुरु", en: "Opening day of Birat Expo 2026; 10-day Expo begins" },
    refCode: "1.13",
    targetQuestionId: "q-1-13",
  },
  {
    date: { ne: "२० डिसेम्बर (५ पौष)", en: "20 December (5 Poush)" },
    event: { ne: "Birat Business Summit, पहिलो दिन: Invest & Build (९:००–२:००)", en: "Birat Business Summit Day 1: Invest & Build (9:00 AM–2:00 PM)" },
    refCode: "5.6",
    targetQuestionId: "q-5-6",
  },
  {
    date: { ne: "२१ डिसेम्बर (६ पौष)", en: "21 December (6 Poush)" },
    event: { ne: "Birat Business Summit, दोस्रो दिन: Connect & Expand (९:००–२:००)", en: "Birat Business Summit Day 2: Connect & Expand (9:00 AM–2:00 PM)" },
    refCode: "5.6",
    targetQuestionId: "q-5-6",
  },
  {
    date: { ne: "२२ डिसेम्बर (७ पौष)", en: "22 December (7 Poush)" },
    event: { ne: "Birat Business Summit, तेस्रो दिन: Influence & Grow (९:००–२:००)", en: "Birat Business Summit Day 3: Influence & Grow (9:00 AM–2:00 PM)" },
    refCode: "5.6",
    targetQuestionId: "q-5-6",
  },
  {
    date: { ne: "२६ डिसेम्बर (११ पौष)", en: "26 December (11 Poush)" },
    event: { ne: "एक्स्पोको अन्तिम दिन", en: "Closing day of Birat Expo 2026" },
    refCode: "1.13",
    targetQuestionId: "q-1-13",
  },
];

export const SUMMIT_SCHEDULE_NOTE: LocalizedText = {
  ne: "आयोजकले सार्वजनिक गर्ने कार्यक्रम तालिका र नयाँ सूचना biratexpo.cim.org.np मा प्रकाशित हुनेछन्। Summit का दिन दैनिक बिहान 9:00 देखि दिउँसो 2:00 बजेसम्म सञ्चालन हुन्छन्। Summit को Call for Participation (Category A: Opportunity Wall · Category B: Opportunity Presentation) का लागि दर्ता खुला छ; प्रस्तुतीकरणका सीमित स्थान पहिले आउनेलाई पहिले आधारमा दिइन्छन् (प्र. 5.17)।",
  en: "Official schedules and updates are published at biratexpo.cim.org.np. Summit sessions run daily from 9:00 AM to 2:00 PM. Call for Participation (Category A: Opportunity Wall · Category B: Opportunity Presentation) is open; limited presentation slots are allocated on a first-come, first-served basis (Q 5.17).",
};

export const PART_1_SECTION: FaqSection = {
  id: "part-1",
  partLabel: { ne: "भाग १", en: "Part 1" },
  partNumber: "1",
  title: {
    ne: "सामान्य जानकारी, थिम र मस्कट",
    en: "General Information, Theme & Mascot",
  },
  audience: {
    ne: "मुख्य पाठक: सबै आगन्तुकका लागि · प्र. 1.1 – 1.13",
    en: "Primary Readers: All Visitors · Q 1.1 – 1.13",
  },
  tagline: {
    ne: "बिराट एक्स्पो २०२६ को परिचय, इतिहास, थिम 'The Ecosystem of Opportunities' र शुभंकर आशा (ASHA) बारे सम्पूर्ण जानकारी।",
    en: "Overview, history, 'The Ecosystem of Opportunities' theme, and mascot Asha (ASHA) of Birat Expo 2026.",
  },
  accent: "blue",
  questions: [
    {
      id: "q-1-1",
      code: { ne: "प्र. 1.1", en: "Q 1.1" },
      question: {
        ne: "बिराट एक्स्पो २०२६ भनेको के हो?",
        en: "What is Birat Expo 2026?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "यो उद्योग संगठन, मोरङले आयोजना गर्ने औद्योगिक, व्यावसायिक तथा व्यापारिक प्रदर्शनी हो। यसले स्वदेशी उत्पादनको प्रवर्द्धन, लगानी आकर्षण, उद्यमशीलता विकास, प्रविधि प्रदर्शन तथा औद्योगिक र व्यावसायिक सम्बन्ध विस्तार गर्ने उद्देश्य राखेको छ।",
            en: "It is an industrial, business, and trade exhibition organized by the Chamber of Industries Morang (CIM). Its objective is to promote domestic products, attract investment, foster entrepreneurship, showcase technology, and expand industrial and business linkages.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "नवौँ संस्करणको बिराट एक्स्पो २०२६ यसपटक परम्परागत व्यापार मेलाको अवधारणाभन्दा अघि बढेर उद्योग, व्यापार, कृषि, प्रविधि, उद्यमशीलता, लगानी, सिप, रोजगारी र बजारलाई एउटै साझा प्लेटफर्ममा जोड्ने उद्देश्यसहित आयोजना हुँदैछ। प्रदर्शनीसँगै सिकाइ, करियर पहिचान, उद्यम विकास, व्यवसाय विस्तार, लगानी, व्यावसायिक सम्पर्क र नीतिगत संवादलाई समेत समेटिएको छ। यसले विद्यार्थीलाई भविष्यको करियरसँग, युवालाई सिप र रोजगारीसँग, उद्यमीलाई बजार र लगानीसँग तथा उद्योगलाई प्रविधि र नयाँ व्यावसायिक साझेदारसँग जोड्ने लक्ष्य राखेको छ।",
            en: "Going beyond a traditional trade fair, the 9th edition of Birat Expo 2026 brings industry, trade, agriculture, technology, entrepreneurship, investment, skills, employment, and markets onto a single shared platform—integrating learning, career discovery, enterprise development, business expansion, B2B networking, and policy dialogue.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "यही अवधारणालाई मूर्त रूप दिन एक्स्पोमा पाँच प्रमुख अवसर-प्लेटफर्म (भाग २–६) तथा विभिन्न अवसरमूलक गतिविधि समावेश गरिएका छन्।",
            en: "To bring this vision to life, the Expo features five core opportunity platforms (Parts 2–6) along with targeted opportunity-driven activities.",
          },
        },
      ],
    },
    {
      id: "q-1-2",
      code: { ne: "प्र. 1.2", en: "Q 1.2" },
      question: {
        ne: "बिराट एक्स्पोको इतिहास कस्तो छ?",
        en: "What is the history of Birat Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "उद्योग संगठन, मोरङले वि.सं. २०५३ सालमा ‘कोशी महोत्सव’ बाट औद्योगिक प्रदर्शनीको सुरुवात गरेको हो। त्यसपछि विभिन्न नाम र स्वरूपमा आठ संस्करण सफलतापूर्वक आयोजना भइसकेका छन्। यस वर्ष नवौँ संस्करणका रूपमा बिराट एक्स्पो २०२६ आयोजना हुँदैछ।",
            en: "Chamber of Industries Morang initiated its industrial exhibition in 2053 BS (1996 AD) as 'Koshi Mahotsav'. Since then, eight editions have been successfully organized under various names and formats. Birat Expo 2026 marks the 9th edition.",
          },
        },
      ],
    },
    {
      id: "q-1-3",
      code: { ne: "प्र. 1.3", en: "Q 1.3" },
      question: {
        ne: "बिराट एक्स्पो र सामान्य व्यापार मेलाबीच के फरक छ?",
        en: "How is Birat Expo different from a regular trade fair?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "सामान्य व्यापार मेलाको मुख्य आकर्षण उत्पादन प्रदर्शन, प्रचारप्रसार र किनबेच हुन सक्छ। बिराट एक्स्पोमा यी सबै गतिविधि हुनेछन्, तर यसको उद्देश्य त्यतिमा सीमित छैन। यसले पाँच काम गर्ने लक्ष्य राखेको छ:",
            en: "While a conventional trade fair focuses primarily on product display, promotion, and retail sales, Birat Expo includes all of those and goes much further with five core pillars:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "काम", en: "Pillar" },
            { ne: "के हुन्छ", en: "What Happens" },
          ],
          rows: [
            [
              { ne: "प्रदर्शन", en: "Showcase" },
              { ne: "उद्योग, उत्पादन, प्रविधि र सेवाको परिचय", en: "Introduction of industries, products, technology, and services" },
            ],
            [
              { ne: "सिकाइ", en: "Learning" },
              { ne: "विद्यार्थी, युवा र उद्यमीलाई ज्ञान तथा सिप", en: "Knowledge and hands-on skills for students, youth, and entrepreneurs" },
            ],
            [
              { ne: "सम्पर्क", en: "Connection" },
              { ne: "व्यवसायी, ग्राहक, आपूर्तिकर्ता र साझेदारबीच सम्बन्ध", en: "Linkages among businesses, buyers, suppliers, and partners" },
            ],
            [
              { ne: "अवसर", en: "Opportunity" },
              { ne: "लगानी, रोजगारी, बजार र उद्यम विकासका सम्भावना", en: "Prospects for investment, jobs, markets, and enterprise growth" },
            ],
            [
              { ne: "परिणाम", en: "Outcome" },
              { ne: "नयाँ व्यावसायिक सम्बन्ध, परियोजना, साझेदारी र सहकार्यको आधार", en: "Foundation for new business deals, projects, partnerships, and collaboration" },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "त्यसैले यसलाई केवल मेला नभनी अवसरमा आधारित व्यावसायिक एक्स्पो तथा Business Ecosystem Platform का रूपमा विकास गर्न खोजिएको हो।",
            en: "That is why it is designed not merely as a fair, but as an opportunity-based Business Ecosystem Platform.",
          },
        },
      ],
    },
    {
      id: "q-1-4",
      code: { ne: "प्र. 1.4", en: "Q 1.4" },
      question: {
        ne: "एक्स्पोमा को-को सहभागी हुन सक्छन्?",
        en: "Who can participate in the Expo?",
      },
      blocks: [
        {
          type: "list",
          title: { ne: "एक्स्पो सबैका लागि खुला छ:", en: "The Expo is open to everyone:" },
          items: [
            { ne: "उद्योगी, व्यवसायी, उद्यमी र स्टार्टअप संस्थापक", en: "Industrialists, business owners, entrepreneurs, and startup founders" },
            { ne: "लगानीकर्ता र वित्तीय संस्था", en: "Investors and financial institutions" },
            { ne: "विद्यार्थी, अभिभावक र रोजगारी खोज्ने युवा", en: "Students, parents, and job-seeking youth" },
            { ne: "सिप सिक्न चाहने व्यक्ति, तालिम प्रदायक र शैक्षिक संस्था", en: "Skill seekers, training providers, and educational institutions" },
            { ne: "कृषि तथा घरेलु उद्यमी", en: "Agricultural and cottage/micro entrepreneurs" },
            { ne: "सरकारी तथा गैरसरकारी संस्था", en: "Government and non-governmental organizations" },
            { ne: "उपभोक्ता र सर्वसाधारण", en: "Consumers and the general public" },
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "नेपालका विभिन्न प्रदेश तथा भारतलगायत देशका सम्भावित व्यावसायिक प्रतिनिधिलाई समेत सहभागी गराउने प्रयास भइरहेको छ।",
            en: "Efforts are underway to bring business delegates from across Nepal's provinces as well as India and neighboring regions.",
          },
        },
      ],
    },
    {
      id: "q-1-5",
      code: { ne: "प्र. 1.5", en: "Q 1.5" },
      question: {
        ne: "एक्स्पोमा सहभागी हुँदा के-कस्ता अवसर प्राप्त हुन्छन्?",
        en: "What opportunities are available by participating in the Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "आगन्तुक तथा सहभागीले स्वदेशी उत्पादनको अवलोकन, नयाँ प्रविधिको जानकारी, व्यावसायिक नेटवर्किङ, लगानीका सम्भावना, नयाँ उद्यमका अवसर तथा विभिन्न सेवा र उत्पादनबारे प्रत्यक्ष जानकारी प्राप्त गर्न सक्नेछन्।",
            en: "Visitors and participants can explore domestic products, discover new technologies, build business networks, explore investment and enterprise opportunities, and get direct information on products and business services.",
          },
        },
      ],
    },
    {
      id: "q-1-6",
      code: { ne: "प्र. 1.6", en: "Q 1.6" },
      question: {
        ne: "सर्वसाधारणले पनि अवलोकन गर्न पाउँछन्?",
        en: "Can the general public also visit the Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "पाउँछन्। बिराट एक्स्पो उद्योगी, व्यवसायी, उद्यमी, विद्यार्थी, अनुसन्धानकर्ता तथा सर्वसाधारण सबैका लागि अवलोकन र जानकारी प्राप्त गर्ने साझा मञ्च हो।",
            en: "Yes. Birat Expo is a shared platform open to industrialists, business owners, entrepreneurs, students, researchers, and the general public.",
          },
        },
      ],
    },
    {
      id: "q-1-7",
      code: { ne: "प्र. 1.7", en: "Q 1.7" },
      question: {
        ne: "एक्स्पोले कोशी प्रदेशको अर्थतन्त्रमा कसरी योगदान पुर्‍याउँछ?",
        en: "How does the Expo contribute to Koshi Province's economy?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पोले स्थानीय उत्पादनको बजार विस्तार, औद्योगिक लगानी आकर्षण, रोजगारी सिर्जना, उद्यमशीलता प्रवर्द्धन, पर्यटन तथा व्यापारिक गतिविधि विस्तारमार्फत प्रदेशको आर्थिक विकासमा योगदान पुर्‍याउने लक्ष्य राखेको छ।",
            en: "The Expo aims to boost the provincial economy by expanding markets for local products, attracting industrial investment, creating jobs, promoting entrepreneurship, and stimulating tourism and trade.",
          },
        },
      ],
    },
    {
      id: "q-1-8",
      code: { ne: "प्र. 1.8", en: "Q 1.8" },
      question: {
        ne: "बिराट एक्स्पो केवल विराटनगर वा मोरङका लागि मात्र हो?",
        en: "Is Birat Expo only for Biratnagar or Morang?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "होइन। आयोजना विराटनगरमा भए पनि यसको दायरा राष्ट्रियस्तरको छ। कोशी प्रदेशका १४ वटै जिल्लाका उद्यमी, उद्योगी, स्थानीय उत्पादन र व्यावसायिक सम्भावनालाई विशेष प्राथमिकता दिइएको छ। साथै देशका विभिन्न प्रदेशका उद्योगी-व्यवसायी, लगानीकर्ता र व्यापारिक प्रतिनिधिलाई जोड्ने उद्देश्यले एक्स्पो आयोजना गरिएको हो।",
            en: "No. Although hosted in Biratnagar, its scope is national. Entrepreneurs, industrialists, local products, and business prospects from all 14 districts of Koshi Province are given special priority, alongside connecting delegates, investors, and businesses from across the country.",
          },
        },
      ],
    },
    {
      id: "q-1-9",
      code: { ne: "प्र. 1.9", en: "Q 1.9" },
      question: {
        ne: "यस वर्षको मुख्य थिम र सन्देश के हो?",
        en: "What is this year's main theme and tagline?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "थिम “THE ECOSYSTEM OF OPPORTUNITIES” र मूल सन्देश “Connecting Opportunities, Creating Impact” हो।",
            en: "The theme is “THE ECOSYSTEM OF OPPORTUNITIES” and the core message is “Connecting Opportunities, Creating Impact”.",
          },
        },
      ],
    },
    {
      id: "q-1-10",
      code: { ne: "प्र. 1.10", en: "Q 1.10" },
      question: {
        ne: "थिम ‘THE ECOSYSTEM OF OPPORTUNITIES’ किन राखिएको हो?",
        en: "Why was the theme 'THE ECOSYSTEM OF OPPORTUNITIES' chosen?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "कुनै पनि अर्थतन्त्रको विकास एउटा क्षेत्र वा संस्थाको प्रयासबाट मात्र सम्भव हुँदैन। उद्योगलाई बजार चाहिन्छ, बजारलाई गुणस्तरीय उत्पादन चाहिन्छ, उद्यमीलाई लगानी चाहिन्छ, युवालाई सिप र रोजगारी चाहिन्छ र लगानीकर्तालाई सम्भावनायुक्त परियोजना चाहिन्छ। यी सबैलाई जोड्ने वातावरण र संस्थागत सहकार्य पनि उत्तिकै आवश्यक हुन्छ।",
            en: "No economy grows from the effort of a single sector or institution alone. Industries need markets, markets need quality products, entrepreneurs need capital, youth need skills and jobs, and investors need viable projects—all requiring a connected, collaborative ecosystem.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "त्यसैले यस वर्षको एक्स्पोले उद्योग, व्यापार, कृषि, प्रविधि, शिक्षा, सिप, लगानी र बजारलाई एकअर्कासँग जोड्ने अवधारणा अघि सारेको छ। एक्स्पोका दस अवसर आयाम यस प्रकार छन्:",
            en: "Accordingly, this year's Expo connects industry, trade, agriculture, technology, education, skills, investment, and markets across 10 opportunity dimensions:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "आयाम", en: "Dimension" },
            { ne: "अर्थ", en: "Meaning" },
            { ne: "आयाम", en: "Dimension" },
            { ne: "अर्थ", en: "Meaning" },
          ],
          rows: [
            [
              { ne: "LEARN", en: "LEARN" },
              { ne: "ज्ञान, शिक्षा, सिप र प्रविधि सिक्ने", en: "Learn knowledge, education, skills, and technology" },
              { ne: "CONNECT", en: "CONNECT" },
              { ne: "उद्योगी, व्यवसायी, लगानीकर्ता र संस्थाबीच सम्बन्ध विस्तार गर्ने", en: "Expand ties among industries, businesses, investors, and institutions" },
            ],
            [
              { ne: "WORK", en: "WORK" },
              { ne: "रोजगारी तथा करियरका अवसर खोज्ने", en: "Explore employment and career opportunities" },
              { ne: "INVEST", en: "INVEST" },
              { ne: "लगानी तथा साझेदारीका सम्भावना पहिचान गर्ने", en: "Identify investment and partnership opportunities" },
            ],
            [
              { ne: "BUILD", en: "BUILD" },
              { ne: "नयाँ विचारलाई व्यवसायमा रूपान्तरण गर्ने", en: "Transform new ideas into enterprises" },
              { ne: "INFLUENCE", en: "INFLUENCE" },
              { ne: "नीतिगत संवाद र आर्थिक नेतृत्वमा योगदान गर्ने", en: "Contribute to policy dialogue and economic leadership" },
            ],
            [
              { ne: "GROW", en: "GROW" },
              { ne: "विद्यमान व्यवसायलाई प्रतिस्पर्धी र विस्तारयोग्य बनाउने", en: "Make existing businesses competitive and scalable" },
              { ne: "DISCOVER", en: "DISCOVER" },
              { ne: "नयाँ उत्पादन, प्रविधि र नवप्रवर्तन पहिचान गर्ने", en: "Discover new products, technologies, and innovations" },
            ],
            [
              { ne: "EXPAND", en: "EXPAND" },
              { ne: "नयाँ बजार, ग्राहक र व्यापारिक क्षेत्रसम्म पुग्ने", en: "Reach new markets, customers, and trade regions" },
              { ne: "EXPERIENCE", en: "EXPERIENCE" },
              { ne: "उत्पादन, संस्कृति, मनोरञ्जन र व्यावसायिक अनुभव लिने", en: "Experience products, culture, entertainment, and business" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-1-11",
      code: { ne: "प्र. 1.11", en: "Q 1.11" },
      question: {
        ne: "यस वर्षको मस्कट के हो? यसलाई किन छनोट गरिएको हो?",
        en: "What is this year's mascot and why was it selected?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "यस वर्षको मस्कट डल्फिन हो, जसको नाम आशा (ASHA) राखिएको छ। नेपालको पूर्वी क्षेत्रमा रहेको कोशी नदीमा पाइने दुर्लभ गङ्गेटिक डल्फिनलाई मस्कट बनाउनुको उद्देश्य एक्स्पोको पहिचानसँगै स्थानीय जैविक विविधता, नदीको पारिस्थितिक प्रणाली र डल्फिनको संरक्षण, संवर्द्धन तथा प्रवर्द्धनको सन्देश प्रवाह गर्नु पनि हो।",
            en: "This year's mascot is a dolphin named ASHA. Featuring the rare Gangetic Dolphin found in the Koshi River in eastern Nepal combines Expo branding with awareness for local biodiversity, river ecosystems, and dolphin conservation.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "डल्फिन स्वच्छ र स्वस्थ नदीको पारिस्थितिक प्रणालीको प्रतीक हो। उद्योग, व्यापार र उद्यमशीलताको विकासका लागि पनि स्वच्छ व्यावसायिक वातावरण र सहकार्यमा आधारित इकोसिस्टम आवश्यक हुन्छ। डल्फिनको बुद्धिमत्ता, सहकार्य, सञ्चार र सामूहिक गतिशीलताले उद्योग, सरकार, शैक्षिक संस्था, उद्यमी, युवा तथा लगानीकर्ताबीचको सहकार्यलाई प्रतिनिधित्व गर्छ।",
            en: "Just as dolphins symbolize a healthy river ecosystem, business and entrepreneurship require a clean business environment and collaborative ecosystem. The dolphin's intelligence, communication, and teamwork represent collaboration across industry, government, academia, youth, and investors.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "‘आशा’ नामले नयाँ सम्भावना, सकारात्मक सोच र समृद्ध भविष्यप्रतिको विश्वास जनाउँछ। एक्स्पोको मैत्रीपूर्ण प्रतिनिधिका रूपमा आशाले विद्यार्थीलाई सिकाइ, युवालाई रोजगारी, उद्यमीलाई बजार र स्टार्टअपलाई लगानीका अवसरसँग जोड्ने सन्देश प्रवाह गर्नेछ।",
            en: "The name 'Asha' (Hope) signifies new possibilities, optimism, and confidence in a prosperous future—connecting students to learning, youth to jobs, entrepreneurs to markets, and startups to investment.",
          },
        },
      ],
    },
    {
      id: "q-1-12",
      code: { ne: "प्र. 1.12", en: "Q 1.12" },
      question: {
        ne: "डल्फिनलाई नै किन छनोट गरिएको हो?",
        en: "Why specifically was the Dolphin chosen?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "डल्फिन स्वच्छ तथा स्वस्थ नदीको पारिस्थितिक प्रणालीमा निर्भर रहने जलचर स्तनधारी प्राणी हो, र यसको उपस्थितिलाई नदीको वातावरणीय अवस्थासँग जोडेर हेरिन्छ। जसरी डल्फिनको अस्तित्वका लागि स्वच्छ पानी र स्वस्थ नदी प्रणाली आवश्यक हुन्छ, त्यसरी नै उद्योग, व्यापार, उद्यमशीलता र समग्र आर्थिक विकासका लागि स्वच्छ व्यावसायिक वातावरण र अनुकूल इकोसिस्टम आवश्यक हुन्छ। प्रदूषित नदीमा डल्फिनको जीवन कठिन भएझैँ अस्वस्थ व्यावसायिक वातावरणमा आर्थिक गतिविधि र उद्यमशीलताको विकास पनि सहज हुँदैन।",
            en: "The Gangetic Dolphin is an aquatic mammal that depends on clean, healthy rivers. Likewise, sustainable industry, trade, and entrepreneurship depend on a clean, supportive business ecosystem.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "डल्फिनलाई बुद्धिमत्ता, सहकार्य, सञ्चार, मित्रता र सामूहिक गतिशीलताको प्रतीक पनि मानिन्छ। समूहमा मिलेर अघि बढ्ने र एकअर्कासँग सञ्चार तथा सहकार्य गर्ने यसको विशेषताले एक्स्पोको मूल अवधारणालाई प्रतिनिधित्व गर्छ, किनकि कुनै पनि आर्थिक तथा व्यावसायिक इकोसिस्टमको विकास एक्लो प्रयासबाट सम्भव हुँदैन। यसरी ‘आशा’ केवल एक्स्पोको प्रतीक मात्र नभई वातावरणीय संरक्षण, सहकार्य र समृद्ध भविष्यप्रतिको साझा आशाको प्रतिनिधि पनि हुनेछ।",
            en: "Dolphins also embody intelligence, cooperation, communication, friendliness, and collective movement—reflecting the Expo's core truth that no economic ecosystem can thrive through isolated effort alone.",
          },
        },
      ],
    },
    {
      id: "q-1-13",
      code: { ne: "प्र. 1.13", en: "Q 1.13" },
      question: {
        ne: "एक्स्पो कहिले र कहाँ आयोजना हुँदैछ?",
        en: "When and where is the Expo being held?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "नवौँ संस्करणको बिराट एक्स्पो २०२६ आगामी २ देखि ११ पौष २०८३ (१७ देखि २६ डिसेम्बर २०२६) सम्म विराटनगर-१४ स्थित डिग्री क्याम्पस परिसरमा आयोजना हुँदैछ। एक्स्पो प्रत्येक दिन बिहान १० बजेदेखि बेलुका ८ बजेसम्म सञ्चालन हुनेछ।",
            en: "The 9th edition of Birat Expo 2026 will be held from 2 to 11 Poush 2083 (17 to 26 December 2026) at the Degree Campus Premises, Biratnagar-14. It runs daily from 10:00 AM to 8:00 PM.",
          },
        },
      ],
    },
  ],
};
