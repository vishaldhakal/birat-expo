import {
  BilingualText,
  FaqSectionMeta,
  GlossaryItem,
  LeadershipContact,
} from "./types";

export const PART_7_IMPACT: FaqSectionMeta = {
  slug: "impact",
  partNumber: "7",
  partLabel: { en: "Part 7", ne: "भाग ७" },
  title: {
    en: "Goals, Impact & Success Measurement",
    ne: "लक्ष्य, प्रभाव र सफलताको मापन",
  },
  subtitle: {
    en: "Success is measured not only by visitor headcount and stall sales, but by tangible business connections, learning, jobs, and investment.",
    ne: "एक्स्पोको सफलता आगन्तुक सङ्ख्या र स्टल बिक्रीले मात्र नभई व्यावसायिक सम्बन्ध, सिकाइ, रोजगारी र लगानीका ठोस नतिजाले मापन गरिनेछ।",
  },
  audience: {
    en: "Primary Readers: Partners, Government Agencies, Sponsors",
    ne: "मुख्य पाठक: साझेदार, सरकारी निकाय, प्रायोजक",
  },
  accent: "teal",
  personas: ["all", "sponsor", "chamber", "exhibitor"],
  questions: [
    {
      id: "7.1",
      question: {
        en: "How many visitors and students are expected this time?",
        ne: "यसपटक कति आगन्तुक र विद्यार्थी सहभागी हुने अपेक्षा गरिएको छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "The Expo targets approximately 2,50,000 total visitors, including 25,000 students connected to careers, skills, technology, and industry. Additionally, it aims to generate 1,500+ business contacts and matchmaking opportunities, link around 2,000 youth to employment opportunities, and present roughly 20 investment-ready enterprises/projects to potential investors. These targets are set by the organizer.",
            ne: "एक्स्पोमा करिब २,५०,००० आगन्तुक सहभागी गराउने लक्ष्य राखिएको छ। त्यसमध्ये २५,००० विद्यार्थीलाई करियर, सिप, प्रविधि र उद्योगसँग जोड्ने उद्देश्य छ। त्यसैगरी १,५०० भन्दा बढी व्यावसायिक सम्पर्क तथा Matchmaking अवसर सिर्जना गर्ने, करिब २,००० युवालाई रोजगारीका अवसरसँग जोड्ने र करिब २० वटा लगानीका लागि तयार उद्यम वा परियोजना सम्भावित लगानीकर्ता समक्ष प्रस्तुत गर्ने लक्ष्य राखिएको छ। यी आयोजकले निर्धारण गरेका लक्ष्य हुन्।",
          },
        ],
      },
    },
    {
      id: "7.2",
      question: {
        en: "How does it benefit local industries?",
        ne: "स्थानीय उद्योगलाई यसले के फाइदा पुर्‍याउँछ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Local industries gain the opportunity to showcase products and capabilities, meet new buyers, find suppliers and partners, and introduce their products to national and regional markets. They can expand business ties through Member Space, Birat Business Summit, B2B matchmaking, and BDS Connect.",
            ne: "स्थानीय उद्योगले आफ्ना उत्पादन तथा क्षमता प्रस्तुत गर्ने, नयाँ ग्राहक भेट्ने, आपूर्तिकर्ता तथा साझेदार खोज्ने र आफ्नो उत्पादनलाई राष्ट्रिय तथा क्षेत्रीय बजारमा चिनाउने अवसर पाउँछन्। सदस्य उद्योगको Member Space, Business Summit, B2B सम्पर्क तथा BDS Connect मार्फत उनीहरूले व्यावसायिक सम्बन्ध विस्तार गर्न सक्छन्।",
          },
        ],
      },
    },
    {
      id: "7.3",
      question: {
        en: "How will the success of the Expo be measured?",
        ne: "एक्स्पोको सफलता कसरी मापन गरिनेछ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Success will not be judged solely by footfall or stall sales; the following outcome indicators will also be tracked:",
            ne: "एक्स्पोको सफलता आगन्तुक सङ्ख्या र स्टल बिक्रीले मात्र मापन गरिनेछैन। निम्न सूचकलाई पनि महत्त्व दिइनेछ:",
          },
        ],
        bullets: [
          { en: "Number of participating industries and businesses", ne: "सहभागी उद्योग तथा व्यवसायको सङ्ख्या" },
          {
            en: "Buyer & market linkages, B2B and business matchmaking",
            ne: "ग्राहक तथा बजार सम्पर्क, B2B तथा व्यावसायिक Matchmaking",
          },
          { en: "Youth connected to employment opportunities", ne: "रोजगारीका अवसरसँग जोडिएका युवा" },
          { en: "Students participating in skill & career programs", ne: "सिप तथा करियर कार्यक्रममा सहभागी विद्यार्थी" },
          { en: "Developed startup concepts and prototypes", ne: "स्टार्टअपका विकसित विचार" },
          {
            en: "Consultations and discussions between investors and entrepreneurs",
            ne: "लगानीकर्ता र उद्यमीबीच भएका छलफल",
          },
          {
            en: "Post-Summit business and policy follow-up actions",
            ne: "समिटपछि भएका व्यावसायिक तथा नीतिगत Follow-up",
          },
        ],
        afterParagraphs: [
          {
            en: "The goal is to sustain the Expo's impact well beyond the event dates.",
            ne: "यसको उद्देश्य एक्स्पोको प्रभावलाई कार्यक्रम अवधिभन्दा बाहिर पनि निरन्तरता दिनु हो।",
          },
        ],
      },
    },
    {
      id: "7.4",
      question: {
        en: "What does the Expo deliver to each stakeholder?",
        ne: "एक्स्पोले कसलाई के दिन्छ?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Stakeholder", ne: "को" },
              { en: "What They Gain", ne: "के" },
            ],
            rows: [
              [
                { en: "Students", ne: "विद्यार्थी" },
                { en: "Future-oriented learning & career guidance", ne: "भविष्यसँग जोडिएको सिकाइ र करियर मार्गदर्शन" },
              ],
              [
                { en: "Youth", ne: "युवा" },
                { en: "Skills and employment opportunities", ne: "सिप र रोजगारी" },
              ],
              [
                { en: "Entrepreneurs", ne: "उद्यमी" },
                { en: "Markets and investment access", ne: "बजार र लगानी" },
              ],
              [
                { en: "Industries", ne: "उद्योग" },
                { en: "Technology and business partners", ne: "प्रविधि र साझेदार" },
              ],
              [
                { en: "Districts", ne: "जिल्ला" },
                {
                  en: "Opportunity to link local potential with national business networks",
                  ne: "आफ्ना सम्भावनालाई राष्ट्रिय व्यावसायिक सञ्जालसँग जोड्ने अवसर",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "7.5",
      question: {
        en: "What benefits do Sponsors and Partners receive?",
        ne: "प्रायोजक तथा साझेदारले के लाभ पाउँछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Sponsors and partners gain direct exposure to a massive audience of industrialists, businesspeople, students, youth, entrepreneurs, and consumers. Based on their sponsorship tier, benefits include brand visibility and promotion, exclusive booths and showcase areas, product & service demos, direct access to target customers, B2B networking, and digital/media recognition.",
            ne: "प्रायोजक तथा साझेदारले एक्स्पोको ठूलो दर्शक समूह, उद्योगी-व्यवसायी, विद्यार्थी, युवा, उद्यमी र उपभोक्ता समक्ष आफ्नो ब्रान्ड तथा सेवा प्रस्तुत गर्ने अवसर पाउँछन्। सम्झौताअनुसार उनीहरूलाई ब्रान्ड दृश्यता तथा प्रचारप्रसार, विशेष बुथ तथा प्रदर्शनी क्षेत्र, उत्पादन तथा सेवा प्रदर्शन, लक्षित ग्राहकसँग प्रत्यक्ष सम्पर्क, व्यावसायिक नेटवर्किङ र डिजिटल तथा सञ्चार माध्यममा पहिचानजस्ता अवसर उपलब्ध गराउन सकिन्छ।",
          },
        ],
      },
    },
  ],
};

export const PART_8_VISIT_PLAN: FaqSectionMeta = {
  slug: "visit-plan",
  partNumber: "8",
  partLabel: { en: "Part 8", ne: "भाग ८" },
  title: {
    en: "Venue Map & Visit Facilities",
    ne: "स्थल नक्सा र भ्रमण सुविधा",
  },
  subtitle: {
    en: "Degree Campus Premises, Biratnagar-14 · Official Venue Map showing Pavilions, Halls, Main Stage, Parking & Amenities",
    ne: "स्थल डिग्री क्याम्पस परिसर, विराटनगर-१४ हो। एक्स्पोको आधिकारिक नक्सामा पेभिलियन, हल, मञ्च, पार्किङ र सुविधाको स्थान देखाइएको छ।",
  },
  audience: {
    en: "Primary Readers: All Visitors",
    ne: "मुख्य पाठक: सबै आगन्तुक",
  },
  accent: "sky",
  personas: ["all", "student", "jobseeker", "startup", "sme", "chamber", "exhibitor"],
  relatedPage: {
    label: { en: "Explore Interactive Floor Plan", ne: "आधिकारिक फ्लोर प्लान हेर्नुहोस्" },
    href: "/floorplan",
  },
  previewImage: {
    src: "/birat-expo-2026/floorplan1.jpeg",
    alt: {
      en: "Birat Expo 2026 Official Venue Map & Floor Plan",
      ne: "बिराट एक्स्पो २०२६ को आधिकारिक स्थल नक्सा",
    },
  },
  questions: [
    {
      id: "8.1",
      question: {
        en: "What preparations should visitors make?",
        ne: "आगन्तुकले के-के तयारी गर्नुपर्छ?",
      },
      answer: {
        bullets: [
          {
            en: "Entry Ticket: General public enters with a ticket; students in school uniform or school/college groups enjoy FREE entry until 2:00 PM.",
            ne: "प्रवेश टिकट (विद्यार्थी समूह र विद्यालय पोसाकमा आउनेलाई दिउँसो २ बजेसम्म निःशुल्क)।",
          },
          {
            en: "Parking & Flow: Visitors arriving with vehicles should use Visitor's Parking; entry is one-way with a separate exit route.",
            ne: "सवारी साधन ल्याउनेले Visitor's Parking प्रयोग गर्नुहोस्; प्रवेश एकतर्फी र निकास छुट्टै बाटो हो।",
          },
          {
            en: "Help & Info: Ask at the Help Desk near the main entrance for assistance and directions.",
            ne: "सहायता तथा सूचनाका लागि मुख्य प्रवेशद्वारको सहायता डेस्कमा सोध्नुहोस्।",
          },
          {
            en: "Schedules: Daily program schedules will be posted at the entrance and on the Expo website.",
            ne: "दैनिक कार्यक्रम तालिका प्रवेशद्वार र एक्स्पोको वेबसाइटमा राखिनेछ।",
          },
        ],
      },
    },
    {
      id: "8.2",
      question: {
        en: "How should I plan my visit?",
        ne: "मेरो भ्रमण कसरी योजना गरौँ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Follow the recommended route tailored to your interest:",
            ne: "तपाईँको आवश्यकताअनुसार सुझाव गरिएको भ्रमण क्रम:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Visitor Profile", ne: "तपाईँ" },
              { en: "Recommended Route", ne: "सुझाव गरिएको क्रम" },
            ],
            rows: [
              [
                { en: "Students / Parents", ne: "विद्यार्थी / अभिभावक" },
                {
                  en: "Learn for the Future (start at Career Planning Zone) → Maker Space → Industrial & Corporate Stalls",
                  ne: "Learn for the Future (Career Planning Zone बाट सुरु) → Maker Space → Industrial & Corporate Stalls",
                },
              ],
              [
                { en: "Job-Seeking Youth", ne: "रोजगारी खोज्ने युवा" },
                {
                  en: "Learn for the Future → Jobbriz at BDS Connect → Employer Stalls",
                  ne: "Learn for the Future → BDS Connect को Jobbriz → रोजगारदाताका स्टल",
                },
              ],
              [
                { en: "Small Business Owners", ne: "साना व्यवसायी" },
                {
                  en: "BDS Connect (Help Desk → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls",
                  ne: "BDS Connect (सहायता डेस्क → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls",
                },
              ],
              [
                { en: "Startups / Innovators", ne: "स्टार्टअप / नवप्रवर्तक" },
                {
                  en: "Startup & Entrepreneurship Pavilion → Legal & Trademark at BDS Connect → Summit Opportunity Wall",
                  ne: "Startup & Entrepreneurship Pavilion → BDS Connect को Legal & Trademark → Summit को Opportunity Wall",
                },
              ],
              [
                { en: "Investors / Industrialists", ne: "लगानीकर्ता / उद्योगी" },
                {
                  en: "Summit (20–22 Dec) → Growth Space → Industrial & Corporate Stalls",
                  ne: "Summit (२०–२२ डिसेम्बर) → Growth Space → Industrial & Corporate Stalls",
                },
              ],
              [
                { en: "Families", ne: "परिवार" },
                {
                  en: "Garden Area & Selfie Zone → Main Stage Programs → Food Stalls",
                  ne: "Garden Area र Selfie Zone → मञ्चका कार्यक्रम → Food Stalls",
                },
              ],
            ],
          },
        ],
      },
    },
  ],
};

export const PART_9_SPONSORS: FaqSectionMeta = {
  slug: "sponsors",
  partNumber: "9",
  partLabel: { en: "Part 9", ne: "भाग ९" },
  title: {
    en: "Sponsors, Promoters & Supporting Organizations",
    ne: "प्रायोजक, प्रवर्द्धक र सहयोगी संस्था",
  },
  subtitle: {
    en: "Birat Expo 2026 is organized in collaboration with leading businesses, government bodies, and ecosystem partners.",
    ne: "बिराट एक्स्पो २०२६ विभिन्न व्यावसायिक संस्थाको सहकार्यमा आयोजना हुँदैछ। अन्य साझेदारको आधिकारिक नामावली अन्तिम सम्झौताअनुसार सार्वजनिक गरिनेछ।",
  },
  audience: {
    en: "Primary Readers: Sponsors, Supporting Organizations & Partners",
    ne: "मुख्य पाठक: प्रायोजक, सहयोगी संस्था",
  },
  accent: "amber",
  personas: ["all", "sponsor", "chamber"],
  relatedPage: {
    label: { en: "Explore Sponsorship Opportunities", ne: "प्रायोजन अवसर हेर्नुहोस्" },
    href: "/sponsorship",
  },
  questions: [
    {
      id: "9.1",
      question: {
        en: "Who are the main sponsors of the Expo?",
        ne: "एक्स्पोका मुख्य प्रायोजक को-को छन्?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Tier", ne: "स्तर" },
              { en: "Organization", ne: "संस्था" },
            ],
            rows: [
              [
                { en: "Organizer", ne: "आयोजक" },
                { en: "Chamber of Industries Morang (CIM)", ne: "उद्योग संगठन, मोरङ (CIM)" },
              ],
              [
                { en: "Title Sponsor", ne: "Title Sponsor" },
                { en: "Xtreme Energy Drink", ne: "Xtreme Energy Drink" },
              ],
              [
                { en: "Powered By", ne: "Powered By" },
                { en: "Century (Spices and Snacks)", ne: "Century (Spices and Snacks)" },
              ],
              [
                { en: "Diamond Sponsors", ne: "Diamond Sponsors" },
                { en: "Magic Footwear, Shikhar Insurance", ne: "Magic Footwear, Shikhar Insurance" },
              ],
              [
                { en: "Gold Sponsors", ne: "Gold Sponsors" },
                { en: "KL Dugar Group, Nabil Bank, NLG Insurance", ne: "KL Dugar Group, Nabil Bank, NLG Insurance" },
              ],
              [
                { en: "Silver Sponsors", ne: "Silver Sponsors" },
                {
                  en: "Purwanchal Lube Oil (PLO), Shangrila Shoes, Cello, Siddhartha Premier Insurance, Rijal's Food, Kabra G Group, RKG Group, Sanima Bank, SALICO Insurance, Marvel Technoplast",
                  ne: "Purwanchal Lube Oil (PLO), Shangrila Shoes, Cello, Siddhartha Premier Insurance, Rijal's Food, Kabra G Group, RKG Group, Sanima Bank, SALICO Insurance, Marvel Technoplast",
                },
              ],
              [
                { en: "Ice Cream Partner", ne: "Ice Cream Partner" },
                { en: "Marvelous Ice Cream", ne: "Marvelous Ice Cream" },
              ],
              [
                { en: "Energy Partner", ne: "Energy Partner" },
                { en: "Max Tiger Energy Drink", ne: "Max Tiger Energy Drink" },
              ],
              [
                { en: "Hydration Partner", ne: "Hydration Partner" },
                { en: "BAM BAM!", ne: "BAM BAM!" },
              ],
              [
                { en: "Sound System Partner", ne: "Sound System Partner" },
                { en: "Royal Planners", ne: "Royal Planners" },
              ],
              [
                { en: "Interior Partner", ne: "Interior Partner" },
                { en: "M's Interior", ne: "M's Interior" },
              ],
              [
                { en: "Greenery Partner", ne: "Greenery Partner" },
                { en: "K. Ansari Nursery", ne: "K. Ansari Nursery" },
              ],
              [
                { en: "Outdoor Advertising Partner", ne: "Outdoor Advertising Partner" },
                { en: "Akriti Advertising", ne: "Akriti Advertising" },
              ],
              [
                { en: "Digital Partner", ne: "Digital Partner" },
                { en: "Sparktech Incorporation", ne: "Sparktech Incorporation" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "9.2",
      question: {
        en: "Who are the Promoters, Supporting Organizations, and Contributors?",
        ne: "प्रवर्द्धक तथा सहयोगी संस्था को-को हुन्?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Role", ne: "भूमिका" },
              { en: "Organizations", ne: "संस्था" },
            ],
            rows: [
              [
                { en: "Promoters", ne: "प्रवर्द्धक" },
                {
                  en: "Koshi Province Government, Ministry of Industry, Agriculture and Cooperatives · Biratnagar Metropolitan City · FNCCI Koshi Province",
                  ne: "कोशी प्रदेश सरकार, उद्योग, कृषि तथा सहकारी मन्त्रालय · विराटनगर महानगरपालिका · नेपाल उद्योग वाणिज्य महासंघ, कोशी प्रदेश",
                },
              ],
              [
                { en: "Supported By", ne: "सहयोगी" },
                {
                  en: "Morang Merchant Association · Degree Campus, Biratnagar · Birat Trade Association · Nepalese Young Entrepreneurs Forum (NYEF), Biratnagar Chapter · Morang Automobiles Dealers Association (MADA) · FNCSI Koshi Province",
                  ne: "मोरङ उद्योग व्यापार संघ · डिग्री क्याम्पस, विराटनगर · बिराट व्यापार संघ · नेपाल युवा उद्यमी मञ्च, विराटनगर च्याप्टर · मोरङ अटोमोबाइल डिलर्स एसोसिएसन · नेपाल घरेलु तथा साना उद्योग महासंघ, कोशी प्रदेश",
                },
              ],
              [
                { en: "Contributors", ne: "Contributors" },
                {
                  en: "Hulas, Control Lubricants, NeMato Tiles, Premier Wires, Kwality, NewACC Itta Udhyog (P) Ltd., Lotus, JAY, Hulas Wire Industries Limited",
                  ne: "Hulas, Control Lubricants, NeMato Tiles, Premier Wires, Kwality, NewACC Itta Udhyog (P) Ltd., Lotus, JAY, Hulas Wire Industries Limited",
                },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "Collaboration with additional partner organizations is also ongoing.",
            ne: "यसका अतिरिक्त विभिन्न साझेदार संस्थासँग पनि सहकार्य भइरहेको छ।",
          },
        ],
      },
    },
    {
      id: "9.3",
      question: {
        en: "What benefits do Sponsors and Partners receive?",
        ne: "प्रायोजक तथा साझेदारले के लाभ पाउँछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "See Q 7.5 for full benefits including brand visibility, dedicated booths, direct customer engagement, and digital recognition. Organizations wishing to become a sponsor or partner can use the contacts listed in Part 10.",
            ne: "ब्रान्ड दृश्यता, विशेष बुथ, लक्षित ग्राहकसँग प्रत्यक्ष सम्पर्क र डिजिटल पहिचानजस्ता लाभका लागि प्र. 7.5 हेर्नुहोस्। प्रायोजक तथा साझेदार बन्न चाहनेले भाग १० का सम्पर्क प्रयोग गर्न सक्छन्।",
          },
        ],
      },
    },
  ],
};

export const PART_10_CONTACT: FaqSectionMeta = {
  slug: "contact",
  partNumber: "10",
  partLabel: { en: "Part 10", ne: "भाग १०" },
  title: {
    en: "Contact & Digital Channels",
    ne: "सम्पर्क र डिजिटल माध्यम",
  },
  subtitle: {
    en: "Contacting the right person by topic ensures faster responses. Reach the Expo Secretariat for general inquiries.",
    ne: "विषय अनुसार सम्बन्धित व्यक्तिसँग सम्पर्क गर्दा छिटो जवाफ पाइन्छ। सामान्य जानकारीका लागि एक्स्पो सचिवालयमा सम्पर्क गर्न सकिन्छ।",
  },
  audience: {
    en: "Primary Readers: Everyone",
    ne: "मुख्य पाठक: सबै",
  },
  accent: "violet",
  personas: ["all", "student", "jobseeker", "startup", "sme", "chamber", "exhibitor", "sponsor"],
  questions: [
    {
      id: "10.1",
      question: {
        en: "Who should I contact for each topic?",
        ne: "कुन विषयमा कसलाई सम्पर्क गर्ने?",
      },
      answer: {
        paragraphs: [
          {
            en: "For stall booking, institutional participation, pavilions, Summit, startup programs, and partnerships, contact CIM's official representatives or visit biratexpo.cim.org.np:",
            ne: "स्टल बुकिङ, संस्थागत सहभागिता, पेभिलियन, समिट, स्टार्टअप कार्यक्रम तथा साझेदारीका लागि उद्योग संगठन, मोरङको आधिकारिक सम्पर्क माध्यम र वेबसाइट biratexpo.cim.org.np मार्फत जानकारी लिन सकिन्छ। विषयगत सम्पर्क:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Topic", ne: "विषय" },
              { en: "Contact Person", ne: "सम्पर्क व्यक्ति" },
              { en: "Phone", ne: "फोन" },
            ],
            rows: [
              [
                { en: "Learn and Work Platform, Skills & Careers", ne: "Learn and Work Platform, सिप तथा करियर" },
                {
                  en: "Sandeep Chaudhary, Skill Development Unit Coordinator",
                  ne: "सन्दीप चौधरी, सिप विकास इकाइ संयोजक",
                },
                { en: "9828015958", ne: "९८२८०१५९५८" },
              ],
              [
                { en: "Startup & Entrepreneurship Pavilion", ne: "Startup & Entrepreneurship Pavilion" },
                { en: "Diksha Khadka, Program Manager", ne: "दीक्षा खड्का, कार्यक्रम व्यवस्थापक" },
                { en: "9869812058", ne: "९८६९८१२०५८" },
              ],
              [
                { en: "BIRATBAZAAR BDS Connect", ne: "BIRATBAZAAR BDS Connect" },
                {
                  en: "Diksha Khadka (Program Manager) · Sandeep Chaudhary (Program Coordinator)",
                  ne: "दीक्षा खड्का (कार्यक्रम व्यवस्थापक) · सन्दीप चौधरी (कार्यक्रम संयोजक)",
                },
                { en: "9869812058 · 9828015958", ne: "९८६९८१२०५८ · ९८२८०१५९५८" },
              ],
              [
                {
                  en: "Birat Business Summit 2026 (Category A/B Registration & Inquiries)",
                  ne: "Birat Business Summit 2026 (Category A/B दर्ता तथा जिज्ञासा)",
                },
                {
                  en: "Binod Bhattarai, Administrative Officer · cim.biratnagar@gmail.com",
                  ne: "बिनोद भट्टराई, प्रशासकीय अधिकृत · cim.biratnagar@gmail.com",
                },
                { en: "9852082060", ne: "९८५२०८२०६०" },
              ],
              [
                {
                  en: "Stall Booking, Institutional Participation & Sponsorships",
                  ne: "स्टल बुकिङ, संस्थागत सहभागिता, साझेदारी",
                },
                { en: "Vidya Kattel · Expo Secretariat", ne: "विद्या कट्टेल · एक्स्पो सचिवालय" },
                { en: "9862129166", ne: "९८६२१२९१६६" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "10.2",
      question: {
        en: "How can I reach the Expo Secretariat and Organizer Leadership?",
        ne: "एक्स्पो सचिवालय र आयोजक नेतृत्वको सम्पर्क कहाँ छ?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Detail", ne: "विवरण" },
              { en: "Contact Information", ne: "जानकारी" },
            ],
            rows: [
              [
                { en: "Office Phones", ne: "कार्यालय फोन" },
                {
                  en: "021-515712, 021-574425, 021-577646, 021-511449",
                  ne: "021-515712, 021-574425, 021-577646, 021-511449",
                },
              ],
              [
                { en: "Email", ne: "इमेल" },
                { en: "cim.biratnagar@gmail.com · info@cim.org.np", ne: "cim.biratnagar@gmail.com · info@cim.org.np" },
              ],
              [
                { en: "Address", ne: "ठेगाना" },
                {
                  en: "Chamber of Industries Morang, Shahid Marga, Tinpaini, Biratnagar-2, Koshi Province, Nepal",
                  ne: "उद्योग संगठन, मोरङ, शहीद मार्ग, तिनपैनी, विराटनगर-२, कोशी प्रदेश, नेपाल",
                },
              ],
              [
                { en: "Websites", ne: "वेबसाइट" },
                { en: "biratexpo.cim.org.np · www.cim.org.np", ne: "biratexpo.cim.org.np · www.cim.org.np" },
              ],
              [
                { en: "President (CIM)", ne: "अध्यक्ष" },
                { en: "Nand Kishor Rathi · 9852020027", ne: "नन्द किशोर राठी · 9852020027" },
              ],
              [
                {
                  en: "Vice President & Coordinator, Birat Expo 2026",
                  ne: "उपाध्यक्ष तथा संयोजक, बिराट एक्स्पो 2026",
                },
                { en: "Bipin Kabra · 9852022000", ne: "विपिन कबरा · 9852022000" },
              ],
              [
                {
                  en: "Executive Member & Co-coordinator, Birat Expo 2026",
                  ne: "कार्यकारिणी सदस्य तथा सह-संयोजक, बिराट एक्स्पो 2026",
                },
                { en: "Deepak Agrawal · 9852026361", ne: "दीपक अग्रवाल · 9852026361" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "10.3",
      question: {
        en: "Where can I watch Expo videos, photos, and official updates?",
        ne: "एक्स्पोका भिडियो, फोटो तथा आधिकारिक जानकारी कहाँ हेर्न सकिन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Promotional videos, event highlights, photos, visual media, and official updates are published across CIM's official channels:",
            ne: "उद्योग संगठन, मोरङको YouTube च्यानल तथा Facebook, TikTok र Instagram पेजमा एक्स्पोका प्रचारात्मक भिडियो, कार्यक्रमका झलक, फोटो तथा अन्य दृश्य सामग्री एवं आधिकारिक जानकारी र गतिविधि हेर्न सकिन्छ।",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Platform", ne: "माध्यम" },
              { en: "Link", ne: "लिङ्क" },
            ],
            rows: [
              [{ en: "Website", ne: "Website" }, { en: "https://biratexpo.cim.org.np", ne: "biratexpo.cim.org.np" }],
              [{ en: "Facebook", ne: "Facebook" }, { en: "https://facebook.com/BIRATEXPO2025", ne: "facebook.com/BIRATEXPO2025" }],
              [{ en: "TikTok", ne: "TikTok" }, { en: "https://tiktok.com/@cimmorang", ne: "tiktok.com/@cimmorang" }],
              [{ en: "Instagram", ne: "Instagram" }, { en: "https://instagram.com/biratexpo2026", ne: "instagram.com/biratexpo2026" }],
              [
                { en: "YouTube", ne: "YouTube" },
                {
                  en: "https://youtube.com/@ChamberofIndustriesMorang01",
                  ne: "youtube.com/@ChamberofIndustriesMorang01",
                },
              ],
              [
                { en: "LinkedIn", ne: "LinkedIn" },
                {
                  en: "https://linkedin.com/in/chamber-of-industries-morang-cim-24378b378",
                  ne: "linkedin.com/in/chamber-of-industries-morang-cim-24378b378",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "10.4",
      question: {
        en: "What are the official online registration pages?",
        ne: "आधिकारिक अनलाइन दर्ता पृष्ठहरू कुन-कुन हुन्?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Purpose", ne: "उद्देश्य" },
              { en: "Registration Page", ne: "पृष्ठ" },
            ],
            rows: [
              [
                { en: "Learn and Work: School/College Group Registration", ne: "Learn and Work: विद्यालय/कलेज समूह दर्ता" },
                { en: "biratexpo.cim.org.np/learn-and-work", ne: "biratexpo.cim.org.np/learn-and-work" },
              ],
              [
                { en: "Maker Space & Design Studio Application", ne: "Maker Space र Design Studio आवेदन" },
                {
                  en: "biratexpo.cim.org.np/startup-and-entrepreneurship",
                  ne: "biratexpo.cim.org.np/startup-and-entrepreneurship",
                },
              ],
              [
                {
                  en: "Summit: Presentation (Category B) / Opportunity Wall (Category A)",
                  ne: "Summit: प्रस्तुतीकरण (Category B) / Opportunity Wall (Category A)",
                },
                { en: "biratexpo.cim.org.np/thematic", ne: "biratexpo.cim.org.np/thematic" },
              ],
              [
                { en: "Stall Booking & General Applications", ne: "स्टल बुकिङ तथा आवेदन" },
                { en: "biratexpo.cim.org.np", ne: "biratexpo.cim.org.np" },
              ],
            ],
          },
        ],
      },
    },
  ],
};

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: "BIC",
    meaning: {
      en: "Biratnagar Incubation Center: Incubation hub operated under Chamber of Industries Morang",
      ne: "Biratnagar Incubation Center: उद्योग संगठन, मोरङ अन्तर्गत सञ्चालित इन्क्युबेसन केन्द्र",
    },
  },
  {
    term: "BDS",
    meaning: {
      en: "Business Development Services",
      ne: "Business Development Services: व्यवसाय विकास सेवा",
    },
  },
  {
    term: "CIM",
    meaning: {
      en: "Chamber of Industries Morang",
      ne: "Chamber of Industries Morang: उद्योग संगठन, मोरङ",
    },
  },
  {
    term: "SGB",
    meaning: {
      en: "Small and Growing Business",
      ne: "Small and Growing Business: साना तथा वृद्धि-उन्मुख व्यवसाय",
    },
  },
  {
    term: "SME",
    meaning: {
      en: "Small and Medium Enterprise",
      ne: "Small and Medium Enterprise: साना तथा मझौला उद्योग",
    },
  },
  {
    term: "B2B",
    meaning: {
      en: "Business-to-Business trade and collaboration",
      ne: "Business-to-Business: व्यवसायबीचको व्यापार",
    },
  },
  {
    term: "MADA",
    meaning: {
      en: "Morang Automobiles Dealers Association",
      ne: "Morang Automobiles Dealers Association: मोरङ अटोमोबाइल डिलर्स एसोसिएसन",
    },
  },
  {
    term: "DFTQC",
    meaning: {
      en: "Department of Food Technology and Quality Control",
      ne: "Department of Food Technology and Quality Control: खाद्य प्रविधि तथा गुणस्तर नियन्त्रण विभाग",
    },
  },
  {
    term: "Q-HSEF",
    meaning: {
      en: "Quality Standardization & Certification zone: Quality, Health, Safety & Environment standards",
      ne: "Quality Standardization & Certification जोनको संक्षिप्त नाम: गुणस्तर, स्वास्थ्य, सुरक्षा तथा वातावरणीय मापदण्ड",
    },
  },
  {
    term: "FNCCI",
    meaning: {
      en: "Federation of Nepalese Chambers of Commerce and Industry",
      ne: "नेपाल उद्योग वाणिज्य महासंघ",
    },
  },
  {
    term: "FNCSI",
    meaning: {
      en: "Federation of Nepal Cottage and Small Industries",
      ne: "नेपाल घरेलु तथा साना उद्योग महासंघ",
    },
  },
  {
    term: "NYEF",
    meaning: {
      en: "Nepalese Young Entrepreneurs Forum",
      ne: "नेपाल युवा उद्यमी मञ्च",
    },
  },
  {
    term: "Member Space",
    meaning: {
      en: "Shared exhibition space showcasing CIM member industries' products, technology & jobs",
      ne: "उद्योग संगठन, मोरङका सदस्य उद्योगको उत्पादन, प्रविधि र रोजगारीका सम्भावना देखाउने साझा प्रदर्शनी स्थल",
    },
  },
  {
    term: "Pitch Day",
    meaning: {
      en: "Final day of Design Studio when teams pitch their ideas before mentors, entrepreneurs & investors",
      ne: "Design Studio का अन्तिम दिन मेन्टर, उद्यमी र लगानीकर्ता समक्ष विचार प्रस्तुत गर्ने दिन",
    },
  },
  {
    term: "Matchmaking",
    meaning: {
      en: "Structured process of connecting buyers, suppliers, partners, and investors",
      ne: "खरिदकर्ता, आपूर्तिकर्ता, साझेदार वा लगानीकर्ताबीच व्यावसायिक भेट मिलाउने प्रक्रिया",
    },
  },
  {
    term: "Investor pack",
    meaning: {
      en: "Investor-ready business dossier and documentation prepared for pitching",
      ne: "लगानीकर्ताले बुझ्ने गरी तयार पारिएको व्यावसायिक कागजात",
    },
  },
  {
    term: "Opportunity Wall",
    meaning: {
      en: "Business matchmaking wall displaying Opportunity Offers and Opportunity Needs (Summit Category A)",
      ne: "अवसर प्रस्ताव (Offers) र आवश्यकता (Needs) प्रदर्शन गर्ने व्यावसायिक सम्पर्क पर्खाल (Summit Category A)",
    },
  },
  {
    term: "Opportunity Presentation",
    meaning: {
      en: "15-minute formal presentation by district chambers/organizations at the Summit (Category B)",
      ne: "Summit मा जिल्ला चेम्बर/संस्थाले गर्ने १५ मिनेटको औपचारिक प्रस्तुतीकरण (Summit Category B)",
    },
  },
  {
    term: "Call for Participation",
    meaning: {
      en: "Formal invitation for organizations to participate in Birat Business Summit 2026",
      ne: "Summit मा सहभागी हुन संस्थाहरूलाई गरिएको औपचारिक आह्वान",
    },
  },
  {
    term: "Walk-in interview",
    meaning: {
      en: "Direct on-site job interview attended without prior appointment",
      ne: "अग्रिम समय नलिई सिधै उपस्थित भएर दिइने अन्तर्वार्ता",
    },
  },
  {
    term: "CNC · PLC · IoT",
    meaning: {
      en: "Computer Numerical Control · Programmable Logic Controller · Internet of Things",
      ne: "Computer Numerical Control · Programmable Logic Controller · Internet of Things",
    },
  },
  {
    term: "EV · CPR · VR",
    meaning: {
      en: "Electric Vehicle · Cardiopulmonary Resuscitation (life-saving first aid) · Virtual Reality",
      ne: "Electric Vehicle · Cardiopulmonary Resuscitation (प्राथमिक उपचारको जीवनरक्षक प्रविधि) · Virtual Reality (भर्चुअल रियालिटी)",
    },
  },
];

export const CLOSING_MESSAGE: {
  title: BilingualText;
  body: BilingualText;
  pillars: string;
  ctaLine: BilingualText;
} = {
  title: {
    en: "Closing Message — Your Next Opportunity Starts Here",
    ne: "अन्तिम सन्देश — Your Next Opportunity Starts Here",
  },
  body: {
    en: "Birat Expo 2026 is not just a product showcase. It is a shared platform connecting students with their future, youth with skills and jobs, entrepreneurs with markets and investment, industries with technology and partners, and district opportunities with national business networks. Its aim is not merely to display opportunities, but to seek them out, create new ones, and build lasting relationships among people and institutions.",
    ne: "बिराट एक्स्पो २०२६ केवल उत्पादन प्रदर्शन गर्ने कार्यक्रम होइन। यो विद्यार्थीलाई भविष्यसँग, युवालाई सिप र रोजगारीसँग, उद्यमीलाई बजार र लगानीसँग, उद्योगलाई प्रविधि र साझेदारसँग तथा जिल्लाका सम्भावनालाई राष्ट्रिय व्यावसायिक सञ्जालसँग जोड्ने साझा प्लेटफर्म हो। यसको उद्देश्य अवसर देखाउनुमात्र होइन, अवसर खोज्ने र अवसर सिर्जना गर्ने मानिस तथा संस्थाबीच सम्बन्ध निर्माण गर्नु हो। यही सोचका साथ बिराट एक्स्पो २०२६ लाई परम्परागत मेलाबाट अवसरमा आधारित व्यावसायिक एक्स्पो र Business Ecosystem Platform का रूपमा अघि बढाउन खोजिएको हो।",
  },
  pillars: "EXHIBIT · PARTNER · INVEST · CONNECT · EXPERIENCE",
  ctaLine: {
    en: "Book your space · Become a partner · Join the ecosystem — biratexpo.cim.org.np",
    ne: "Book your space · Become a partner · Join the ecosystem — biratexpo.cim.org.np",
  },
};

export const LEADERSHIP_CONTACTS: LeadershipContact[] = [
  {
    name: { en: "Mr. Nand Kishor Rathi", ne: "नन्द किशोर राठी" },
    role: { en: "President, Chamber of Industries Morang", ne: "अध्यक्ष, उद्योग संगठन मोरङ" },
    phone: "9852020027",
    image: "/NandKishorRathi.webp",
  },
  {
    name: { en: "Mr. Bipin Kabra", ne: "विपिन कबरा" },
    role: {
      en: "Vice President | Coordinator, Birat Expo 2026",
      ne: "उपाध्यक्ष तथा संयोजक, बिराट एक्स्पो २०२६",
    },
    phone: "9852022000",
    image: "/Bipin.webp",
  },
  {
    name: { en: "Mr. Deepak Agrawal", ne: "दीपक अग्रवाल" },
    role: {
      en: "Executive Member & Co-coordinator, Birat Expo 2026",
      ne: "कार्यकारिणी सदस्य तथा सह-संयोजक, बिराट एक्स्पो २०२६",
    },
    phone: "9852026361",
    image: "/deepak-1.webp",
  },
];
