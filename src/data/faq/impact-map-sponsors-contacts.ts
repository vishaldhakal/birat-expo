import { FaqSection, GlossaryItem } from "./types";

export const PART_7_SECTION: FaqSection = {
  id: "part-7",
  partLabel: { ne: "भाग ७", en: "Part 7" },
  partNumber: "7",
  title: {
    ne: "लक्ष्य, प्रभाव र सफलताको मापन",
    en: "Goals, Impact & Measuring Success",
  },
  audience: {
    ne: "मुख्य पाठक: साझेदार, सरकारी निकाय, प्रायोजक · प्र. 7.1 – 7.5",
    en: "Primary Readers: Partners, Government Agencies, Sponsors · Q 7.1 – 7.5",
  },
  tagline: {
    ne: "एक्स्पोको सफलता आगन्तुक सङ्ख्या र स्टल बिक्रीले मात्र नभई व्यावसायिक सम्बन्ध, सिकाइ, रोजगारी र लगानीका ठोस नतिजाले मापन गरिनेछ।",
    en: "Success is measured not only by footfall and stall bookings, but by tangible business connections, learning, jobs, and investment.",
  },
  accent: "rose",
  questions: [
    {
      id: "q-7-1",
      code: { ne: "प्र. 7.1", en: "Q 7.1" },
      question: {
        ne: "यसपटक कति आगन्तुक र विद्यार्थी सहभागी हुने अपेक्षा गरिएको छ?",
        en: "How many visitors and students are expected this year?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पोमा करिब २,५०,००० आगन्तुक सहभागी गराउने लक्ष्य राखिएको छ। त्यसमध्ये २५,००० विद्यार्थीलाई करियर, सिप, प्रविधि र उद्योगसँग जोड्ने उद्देश्य छ। त्यसैगरी १,५०० भन्दा बढी व्यावसायिक सम्पर्क तथा Matchmaking अवसर सिर्जना गर्ने, करिब २,००० युवालाई रोजगारीका अवसरसँग जोड्ने र करिब २० वटा लगानीका लागि तयार उद्यम वा परियोजना सम्भावित लगानीकर्ता समक्ष प्रस्तुत गर्ने लक्ष्य राखिएको छ। यी आयोजकले निर्धारण गरेका लक्ष्य हुन्।",
            en: "The Expo targets approximately 250,000 visitors, connecting 25,000 students with careers, skills, technology, and industry; generating 1,500+ business linkages and matchmaking opportunities; connecting ~2,000 youth to employment; and pitching ~20 investment-ready enterprises/projects to potential investors.",
          },
        },
      ],
    },
    {
      id: "q-7-2",
      code: { ne: "प्र. 7.2", en: "Q 7.2" },
      question: {
        ne: "स्थानीय उद्योगलाई यसले के फाइदा पुर्‍याउँछ?",
        en: "How does it benefit local industries?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "स्थानीय उद्योगले आफ्ना उत्पादन तथा क्षमता प्रस्तुत गर्ने, नयाँ ग्राहक भेट्ने, आपूर्तिकर्ता तथा साझेदार खोज्ने र आफ्नो उत्पादनलाई राष्ट्रिय तथा क्षेत्रीय बजारमा चिनाउने अवसर पाउँछन्। सदस्य उद्योगको Member Space, Business Summit, B2B सम्पर्क तथा BDS Connect मार्फत उनीहरूले व्यावसायिक सम्बन्ध विस्तार गर्न सक्छन्।",
            en: "Local industries gain visibility for their products and capabilities, meet new customers, find suppliers and partners, and expand into national and regional markets via Member Space, Birat Business Summit, B2B matchmaking, and BDS Connect.",
          },
        },
      ],
    },
    {
      id: "q-7-3",
      code: { ne: "प्र. 7.3", en: "Q 7.3" },
      question: {
        ne: "एक्स्पोको सफलता कसरी मापन गरिनेछ?",
        en: "How will the Expo's success be measured?",
      },
      blocks: [
        {
          type: "list",
          title: {
            ne: "एक्स्पोको सफलता आगन्तुक सङ्ख्या र स्टल बिक्रीले मात्र मापन गरिनेछैन। निम्न सूचकलाई पनि महत्त्व दिइनेछ:",
            en: "Success goes beyond visitor count and stall sales, tracking these impact indicators:",
          },
          items: [
            { ne: "सहभागी उद्योग तथा व्यवसायको सङ्ख्या", en: "Number of participating industries and businesses" },
            { ne: "ग्राहक तथा बजार सम्पर्क, B2B तथा व्यावसायिक Matchmaking", en: "Buyer/market linkages, B2B and business matchmaking" },
            { ne: "रोजगारीका अवसरसँग जोडिएका युवा", en: "Youth connected to employment opportunities" },
            { ne: "सिप तथा करियर कार्यक्रममा सहभागी विद्यार्थी", en: "Students engaged in skill & career programs" },
            { ne: "स्टार्टअपका विकसित विचार", en: "Startup ideas developed and prototyped" },
            { ne: "लगानीकर्ता र उद्यमीबीच भएका छलफल", en: "Meetings held between investors and entrepreneurs" },
            { ne: "समिटपछि भएका व्यावसायिक तथा नीतिगत Follow-up", en: "Post-Summit business and policy follow-ups" },
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "यसको उद्देश्य एक्स्पोको प्रभावलाई कार्यक्रम अवधिभन्दा बाहिर पनि निरन्तरता दिनु हो।",
            en: "The goal is to sustain the Expo's impact well beyond the 10-day event.",
          },
        },
      ],
    },
    {
      id: "q-7-4",
      code: { ne: "प्र. 7.4", en: "Q 7.4" },
      question: {
        ne: "एक्स्पोले कसलाई के दिन्छ?",
        en: "What does the Expo deliver to each stakeholder group?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "को", en: "Who" },
            { ne: "के", en: "What They Gain" },
          ],
          rows: [
            [{ ne: "विद्यार्थी", en: "Students" }, { ne: "भविष्यसँग जोडिएको सिकाइ र करियर मार्गदर्शन", en: "Future-oriented learning and career guidance" }],
            [{ ne: "युवा", en: "Youth" }, { ne: "सिप र रोजगारी", en: "Skills and employment pathways" }],
            [{ ne: "उद्यमी", en: "Entrepreneurs" }, { ne: "बजार र लगानी", en: "Markets and investment access" }],
            [{ ne: "उद्योग", en: "Industries" }, { ne: "प्रविधि र साझेदार", en: "Technology and business partners" }],
            [{ ne: "जिल्ला", en: "Districts" }, { ne: "आफ्ना सम्भावनालाई राष्ट्रिय व्यावसायिक सञ्जालसँग जोड्ने अवसर", en: "Opportunity to connect regional potential with national business networks" }],
          ],
        },
      ],
    },
    {
      id: "q-7-5",
      code: { ne: "प्र. 7.5", en: "Q 7.5" },
      question: {
        ne: "प्रायोजक तथा साझेदारले के लाभ पाउँछन्?",
        en: "What benefits do sponsors and partners receive?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "प्रायोजक तथा साझेदारले एक्स्पोको ठूलो दर्शक समूह, उद्योगी-व्यवसायी, विद्यार्थी, युवा, उद्यमी र उपभोक्ता समक्ष आफ्नो ब्रान्ड तथा सेवा प्रस्तुत गर्ने अवसर पाउँछन्। सम्झौताअनुसार उनीहरूलाई ब्रान्ड दृश्यता तथा प्रचारप्रसार, विशेष बुथ तथा प्रदर्शनी क्षेत्र, उत्पादन तथा सेवा प्रदर्शन, लक्षित ग्राहकसँग प्रत्यक्ष सम्पर्क, व्यावसायिक नेटवर्किङ र डिजिटल तथा सञ्चार माध्यममा पहिचानजस्ता अवसर उपलब्ध गराउन सकिन्छ।",
            en: "Sponsors and partners gain brand exposure before ~250,000+ visitors, industrialists, students, youth, and consumers—with package-based branding, dedicated booths/exhibition zones, live product/service showcases, direct customer engagement, B2B networking, and digital/media visibility.",
          },
        },
      ],
    },
  ],
};

export const PART_8_SECTION: FaqSection = {
  id: "part-8",
  partLabel: { ne: "भाग ८", en: "Part 8" },
  partNumber: "8",
  title: {
    ne: "स्थल नक्सा र भ्रमण सुविधा",
    en: "Venue Map & Visit Guide",
  },
  audience: {
    ne: "मुख्य पाठक: सबै आगन्तुक · प्र. 8.1 – 8.2",
    en: "Primary Readers: All Visitors · Q 8.1 – 8.2",
  },
  tagline: {
    ne: "स्थल डिग्री क्याम्पस परिसर, विराटनगर-१४ हो। एक्स्पोको आधिकारिक नक्सामा पेभिलियन, हल, मञ्च, पार्किङ र सुविधाको स्थान देखाइएको छ।",
    en: "Venue: Degree Campus Premises, Biratnagar-14. Explore pavilions, halls, stage, parking, and visitor amenities.",
  },
  accent: "blue",
  relatedHref: "/floorplan",
  relatedLabel: { ne: "स्थल नक्सा (Floor Plan) हेर्नुहोस्", en: "View Full Floor Plan" },
  questions: [
    {
      id: "q-8-1",
      code: { ne: "प्र. 8.1", en: "Q 8.1" },
      question: {
        ne: "आगन्तुकले के-के तयारी गर्नुपर्छ?",
        en: "How should visitors prepare for their visit?",
      },
      blocks: [
        {
          type: "list",
          items: [
            { ne: "प्रवेश टिकट (विद्यार्थी समूह र विद्यालय पोसाकमा आउनेलाई दिउँसो २ बजेसम्म निःशुल्क)।", en: "Entry ticket (free until 2:00 PM for school/college groups and students in uniform)." },
            { ne: "सवारी साधन ल्याउनेले Visitor's Parking प्रयोग गर्नुहोस्; प्रवेश एकतर्फी र निकास छुट्टै बाटो हो।", en: "Use Visitor's Parking if arriving by vehicle; entry is one-way with a separate exit route." },
            { ne: "सहायता तथा सूचनाका लागि मुख्य प्रवेशद्वारको सहायता डेस्कमा सोध्नुहोस्।", en: "Ask at the Help Desk near the Main Entrance for directions and assistance." },
            { ne: "दैनिक कार्यक्रम तालिका प्रवेशद्वार र एक्स्पोको वेबसाइटमा राखिनेछ।", en: "Check daily program schedules posted at the entrance and on the Expo website." },
          ],
        },
      ],
    },
    {
      id: "q-8-2",
      code: { ne: "प्र. 8.2", en: "Q 8.2" },
      question: {
        ne: "मेरो भ्रमण कसरी योजना गरौँ?",
        en: "How should I plan my Expo visit route?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "तपाईं", en: "Visitor Profile" },
            { ne: "सुझाव गरिएको क्रम", en: "Recommended Visit Route" },
          ],
          rows: [
            [
              { ne: "विद्यार्थी / अभिभावक", en: "Students / Parents" },
              { ne: "Learn for the Future (Career Planning Zone बाट सुरु) → Maker Space → Industrial & Corporate Stalls", en: "Learn for the Future (Start at Career Planning Zone) → Maker Space → Industrial & Corporate Stalls" },
            ],
            [
              { ne: "रोजगारी खोज्ने युवा", en: "Job Seekers" },
              { ne: "Learn for the Future → BDS Connect को Jobbriz → रोजगारदाताका स्टल", en: "Learn for the Future → BDS Connect Jobbriz → Employer Stalls" },
            ],
            [
              { ne: "साना व्यवसायी", en: "Small Business Owners" },
              { ne: "BDS Connect (सहायता डेस्क → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls", en: "BDS Connect (Help Desk → Business Clinic) → Agro & SME Pavilion → Industrial & Corporate Stalls" },
            ],
            [
              { ne: "स्टार्टअप / नवप्रवर्तक", en: "Startups / Innovators" },
              { ne: "Startup & Entrepreneurship Pavilion → BDS Connect को Legal & Trademark → Summit को Opportunity Wall", en: "Startup & Entrepreneurship Pavilion → BDS Connect Legal & Trademark → Summit Opportunity Wall" },
            ],
            [
              { ne: "लगानीकर्ता / उद्योगी", en: "Investors / Industrialists" },
              { ne: "Summit (२०–२२ डिसेम्बर) → Growth Space → Industrial & Corporate Stalls", en: "Summit (20–22 Dec) → Growth Space → Industrial & Corporate Stalls" },
            ],
            [
              { ne: "परिवार", en: "Families" },
              { ne: "Garden Area र Selfie Zone → मञ्चका कार्यक्रम → Food Stalls", en: "Garden Area & Selfie Zone → Main Stage Programs → Food Stalls" },
            ],
          ],
        },
        {
          type: "links",
          items: [
            { label: { ne: "पूरा स्थल नक्सा हेर्नुहोस्", en: "View Full Interactive Floor Plan" }, value: "biratexpo.cim.org.np/floorplan", href: "/floorplan" },
          ],
        },
      ],
    },
  ],
};

export const PART_9_SECTION: FaqSection = {
  id: "part-9",
  partLabel: { ne: "भाग ९", en: "Part 9" },
  partNumber: "9",
  title: {
    ne: "प्रायोजक, प्रवर्द्धक र सहयोगी संस्था",
    en: "Sponsors, Promoters & Supporting Organizations",
  },
  audience: {
    ne: "मुख्य पाठक: प्रायोजक, सहयोगी संस्था · प्र. 9.1 – 9.3",
    en: "Primary Readers: Sponsors & Partner Organizations · Q 9.1 – 9.3",
  },
  tagline: {
    ne: "बिराट एक्स्पो २०२६ विभिन्न व्यावसायिक संस्थाको सहकार्यमा आयोजना हुँदैछ। अन्य साझेदारको आधिकारिक नामावली अन्तिम सम्झौताअनुसार सार्वजनिक गरिनेछ।",
    en: "Birat Expo 2026 is organized in collaboration with leading sponsors, promoters, and ecosystem partners.",
  },
  accent: "indigo",
  relatedHref: "/sponsorship",
  relatedLabel: { ne: "प्रायोजन विवरण हेर्नुहोस्", en: "View Sponsorship Details" },
  questions: [
    {
      id: "q-9-1",
      code: { ne: "प्र. 9.1", en: "Q 9.1" },
      question: {
        ne: "एक्स्पोका मुख्य प्रायोजक को-को छन्?",
        en: "Who are the main sponsors and partners of Birat Expo 2026?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "स्तर", en: "Tier" },
            { ne: "संस्था", en: "Organization / Brand" },
          ],
          rows: [
            [{ ne: "आयोजक", en: "Organizer" }, { ne: "उद्योग संगठन, मोरङ (CIM)", en: "Chamber of Industries Morang (CIM)" }],
            [{ ne: "Title Sponsor", en: "Title Sponsor" }, { ne: "Xtreme Energy Drink", en: "Xtreme Energy Drink" }],
            [{ ne: "Powered By", en: "Powered By" }, { ne: "Century (Spices and Snacks)", en: "Century (Spices and Snacks)" }],
            [{ ne: "Diamond Sponsors", en: "Diamond Sponsors" }, { ne: "Magic Footwear, Shikhar Insurance", en: "Magic Footwear, Shikhar Insurance" }],
            [{ ne: "Gold Sponsors", en: "Gold Sponsors" }, { ne: "KL Dugar Group, Nabil Bank, NLG Insurance", en: "KL Dugar Group, Nabil Bank, NLG Insurance" }],
            [
              { ne: "Silver Sponsors", en: "Silver Sponsors" },
              {
                ne: "Purwanchal Lube Oil (PLO), Shangrila Shoes, Cello, Siddhartha Premier Insurance, Rijal's Food, Kabra G Group, RKG Group, Sanima Bank, SALICO Insurance, Marvel Technoplast",
                en: "Purwanchal Lube Oil (PLO), Shangrila Shoes, Cello, Siddhartha Premier Insurance, Rijal's Food, Kabra G Group, RKG Group, Sanima Bank, SALICO Insurance, Marvel Technoplast",
              },
            ],
            [{ ne: "Ice Cream Partner", en: "Ice Cream Partner" }, { ne: "Marvelous Ice Cream", en: "Marvelous Ice Cream" }],
            [{ ne: "Energy Partner", en: "Energy Partner" }, { ne: "Max Tiger Energy Drink", en: "Max Tiger Energy Drink" }],
            [{ ne: "Hydration Partner", en: "Hydration Partner" }, { ne: "BAM BAM!", en: "BAM BAM!" }],
            [{ ne: "Sound System Partner", en: "Sound System Partner" }, { ne: "Royal Planners", en: "Royal Planners" }],
            [{ ne: "Interior Partner", en: "Interior Partner" }, { ne: "M's Interior", en: "M's Interior" }],
            [{ ne: "Greenery Partner", en: "Greenery Partner" }, { ne: "K. Ansari Nursery", en: "K. Ansari Nursery" }],
            [{ ne: "Outdoor Advertising Partner", en: "Outdoor Advertising Partner" }, { ne: "Akriti Advertising", en: "Akriti Advertising" }],
            [{ ne: "Digital Partner", en: "Digital Partner" }, { ne: "Sparktech Incorporation", en: "Sparktech Incorporation" }],
          ],
        },
      ],
    },
    {
      id: "q-9-2",
      code: { ne: "प्र. 9.2", en: "Q 9.2" },
      question: {
        ne: "प्रवर्द्धक तथा सहयोगी संस्था को-को हुन्?",
        en: "Who are the promoters, supporters, and contributors?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "भूमिका", en: "Role" },
            { ne: "संस्था", en: "Organizations" },
          ],
          rows: [
            [
              { ne: "प्रवर्द्धक", en: "Promoters" },
              {
                ne: "कोशी प्रदेश सरकार, उद्योग, कृषि तथा सहकारी मन्त्रालय · विराटनगर महानगरपालिका · नेपाल उद्योग वाणिज्य महासंघ, कोशी प्रदेश",
                en: "Koshi Province Government (Ministry of Industry, Agriculture & Cooperatives) · Biratnagar Metropolitan City · FNCCI Koshi Province",
              },
            ],
            [
              { ne: "सहयोगी", en: "Supported By" },
              {
                ne: "मोरङ उद्योग व्यापार संघ · डिग्री क्याम्पस, विराटनगर · बिराट व्यापार संघ · नेपाल युवा उद्यमी मञ्च, विराटनगर च्याप्टर · मोरङ अटोमोबाइल डिलर्स एसोसिएसन · नेपाल घरेलु तथा साना उद्योग महासंघ, कोशी प्रदेश",
                en: "Morang Merchant Association · Degree Campus Biratnagar · Birat Byapar Sangh · NYEF Biratnagar Chapter · Morang Automobiles Dealers Association (MADA) · FNCSI Koshi Province",
              },
            ],
            [
              { ne: "Contributors", en: "Contributors" },
              {
                ne: "Hulas, Control Lubricants, NeMato Tiles, Premier Wires, Kwality, NewACC Itta Udhyog (P) Ltd., Lotus, JAY, Hulas Wire Industries Limited",
                en: "Hulas, Control Lubricants, NeMato Tiles, Premier Wires, Kwality, NewACC Itta Udhyog (P) Ltd., Lotus, JAY, Hulas Wire Industries Limited",
              },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "यसका अतिरिक्त विभिन्न साझेदार संस्थासँग पनि सहकार्य भइरहेको छ।",
            en: "Collaboration is also underway with additional partner institutions.",
          },
        },
      ],
    },
    {
      id: "q-9-3",
      code: { ne: "प्र. 9.3", en: "Q 9.3" },
      question: {
        ne: "प्रायोजक तथा साझेदारले के लाभ पाउँछन्?",
        en: "How can prospective sponsors & partners benefit and get involved?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "ब्रान्ड दृश्यता, विशेष बुथ, लक्षित ग्राहकसँग प्रत्यक्ष सम्पर्क र डिजिटल पहिचानजस्ता लाभका लागि प्र. 7.5 हेर्नुहोस्। प्रायोजक तथा साझेदार बन्न चाहनेले भाग १० का सम्पर्क प्रयोग गर्न सक्छन्।",
            en: "See Q 7.5 for details on brand visibility, special booths, direct buyer access, and digital promotion. To become a sponsor or partner, use the contacts in Part 10.",
          },
        },
        {
          type: "links",
          items: [
            { label: { ne: "प्रायोजन प्याकेज र बुकिङ", en: "Sponsorship Packages & Booking" }, value: "biratexpo.cim.org.np/sponsorship", href: "/sponsorship" },
          ],
        },
      ],
    },
  ],
};

export const PART_10_SECTION: FaqSection = {
  id: "part-10",
  partLabel: { ne: "भाग १०", en: "Part 10" },
  partNumber: "10",
  title: {
    ne: "सम्पर्क र डिजिटल माध्यम",
    en: "Contacts & Digital Channels",
  },
  audience: {
    ne: "मुख्य पाठक: सबै · प्र. 10.1 – 10.4",
    en: "Primary Readers: Everyone · Q 10.1 – 10.4",
  },
  tagline: {
    ne: "विषय अनुसार सम्बन्धित व्यक्तिसँग सम्पर्क गर्दा छिटो जवाफ पाइन्छ। सामान्य जानकारीका लागि एक्स्पो सचिवालयमा सम्पर्क गर्न सकिन्छ।",
    en: "Reach the dedicated coordinator for your topic for the fastest response, or contact the Expo Secretariat for general inquiries.",
  },
  accent: "emerald",
  questions: [
    {
      id: "q-10-1",
      code: { ne: "प्र. 10.1", en: "Q 10.1" },
      question: {
        ne: "कुन विषयमा कसलाई सम्पर्क गर्ने?",
        en: "Who should I contact for each specific program or topic?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "स्टल बुकिङ, संस्थागत सहभागिता, पेभिलियन, समिट, स्टार्टअप कार्यक्रम तथा साझेदारीका लागि उद्योग संगठन, मोरङको आधिकारिक सम्पर्क माध्यम र वेबसाइट biratexpo.cim.org.np मार्फत जानकारी लिन सकिन्छ। विषयगत सम्पर्क:",
            en: "Subject-wise contacts for stall booking, institutional participation, pavilions, summit, startups, and partnerships:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "विषय", en: "Topic" },
            { ne: "सम्पर्क व्यक्ति", en: "Contact Person" },
            { ne: "फोन", en: "Phone" },
          ],
          rows: [
            [
              { ne: "Learn and Work Platform, सिप तथा करियर", en: "Learn and Work Platform, Skills & Careers" },
              { ne: "सन्दीप चौधरी, सिप विकास इकाइ संयोजक", en: "Sandeep Chaudhary, Skill Development Unit Coordinator" },
              { ne: "9828015958", en: "9828015958" },
            ],
            [
              { ne: "Startup & Entrepreneurship Pavilion", en: "Startup & Entrepreneurship Pavilion" },
              { ne: "दीक्षा खड्का, कार्यक्रम व्यवस्थापक", en: "Diksha Khadka, Program Manager" },
              { ne: "9869812058", en: "9869812058" },
            ],
            [
              { ne: "BIRATBAZAAR BDS Connect", en: "BIRATBAZAAR BDS Connect" },
              { ne: "दीक्षा खड्का (कार्यक्रम व्यवस्थापक) · सन्दीप चौधरी (कार्यक्रम संयोजक)", en: "Diksha Khadka (Program Manager) · Sandeep Chaudhary (Program Coordinator)" },
              { ne: "9869812058 · 9828015958", en: "9869812058 · 9828015958" },
            ],
            [
              { ne: "Birat Business Summit 2026 (Category A/B दर्ता तथा जिज्ञासा)", en: "Birat Business Summit 2026 (Category A/B Registration & Queries)" },
              { ne: "बिनोद भट्टराई, प्रशासकीय अधिकृत · cim.biratnagar@gmail.com", en: "Binod Bhattarai, Administrative Officer · cim.biratnagar@gmail.com" },
              { ne: "9852082060", en: "9852082060" },
            ],
            [
              { ne: "स्टल बुकिङ, संस्थागत सहभागिता, साझेदारी", en: "Stall Booking, Institutional Participation & Partnerships" },
              { ne: "विद्या कट्टेल · एक्स्पो सचिवालय", en: "Bidhya Kattel · Expo Secretariat" },
              { ne: "9862129166", en: "9862129166" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-10-2",
      code: { ne: "प्र. 10.2", en: "Q 10.2" },
      question: {
        ne: "एक्स्पो सचिवालय र आयोजक नेतृत्वको सम्पर्क कहाँ छ?",
        en: "Where are the Expo Secretariat and Organizer Leadership contacts?",
      },
      blocks: [
        {
          type: "table",
          caption: { ne: "थप जानकारी, सुझाव वा जिज्ञासाका लागि उद्योग संगठन, मोरङको एक्स्पो सचिवालय:", en: "CIM Expo Secretariat & Leadership:" },
          headers: [
            { ne: "विवरण", en: "Detail" },
            { ne: "जानकारी", en: "Information" },
          ],
          rows: [
            [{ ne: "कार्यालय फोन", en: "Office Phone" }, { ne: "021-515712, 021-574425, 021-577646, 021-511449", en: "021-515712, 021-574425, 021-577646, 021-511449" }],
            [{ ne: "इमेल", en: "Email" }, { ne: "cim.biratnagar@gmail.com · info@cim.org.np", en: "cim.biratnagar@gmail.com · info@cim.org.np" }],
            [{ ne: "ठेगाना", en: "Address" }, { ne: "उद्योग संगठन, मोरङ, शहीद मार्ग, तिनपैनी, विराटनगर-२, कोशी प्रदेश, नेपाल", en: "Chamber of Industries Morang, Shahid Marga, Tinpaini, Biratnagar-2, Koshi Province, Nepal" }],
            [{ ne: "वेबसाइट", en: "Website" }, { ne: "biratexpo.cim.org.np · www.cim.org.np", en: "biratexpo.cim.org.np · www.cim.org.np" }],
            [{ ne: "अध्यक्ष", en: "President" }, { ne: "नन्द किशोर राठी · 9852020027", en: "Mr. Nand Kishor Rathi · 9852020027" }],
            [{ ne: "उपाध्यक्ष तथा संयोजक, बिराट एक्स्पो 2026", en: "Vice President & Coordinator, Birat Expo 2026" }, { ne: "विपिन काबरा · 9852022000", en: "Mr. Bipin Kabra · 9852022000" }],
            [{ ne: "कार्यकारिणी सदस्य तथा सह-संयोजक, बिराट एक्स्पो 2026", en: "Executive Member & Co-coordinator, Birat Expo 2026" }, { ne: "दीपक अग्रवाल · 9852026361", en: "Deepak Agrawal · 9852026361" }],
          ],
        },
      ],
    },
    {
      id: "q-10-3",
      code: { ne: "प्र. 10.3", en: "Q 10.3" },
      question: {
        ne: "एक्स्पोका भिडियो, फोटो तथा आधिकारिक जानकारी कहाँ हेर्न सकिन्छ?",
        en: "Where can I find Expo videos, photos, and official updates?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "उद्योग संगठन, मोरङको YouTube च्यानल तथा Facebook, TikTok र Instagram पेजमा एक्स्पोका प्रचारात्मक भिडियो, कार्यक्रमका झलक, फोटो तथा अन्य दृश्य सामग्री एवं आधिकारिक जानकारी र गतिविधि हेर्न सकिन्छ।",
            en: "Follow CIM's official YouTube, Facebook, TikTok, Instagram, and LinkedIn channels for promo videos, event highlights, photos, and announcements:",
          },
        },
        {
          type: "links",
          items: [
            { label: { ne: "Website", en: "Website" }, value: "biratexpo.cim.org.np", href: "https://biratexpo.cim.org.np", external: true },
            { label: { ne: "Facebook", en: "Facebook" }, value: "facebook.com/BIRATEXPO2025", href: "https://www.facebook.com/BIRATEXPO2025", external: true },
            { label: { ne: "TikTok", en: "TikTok" }, value: "tiktok.com/@cimmorang", href: "https://www.tiktok.com/@cimmorang", external: true },
            { label: { ne: "Instagram", en: "Instagram" }, value: "instagram.com/biratexpo2026", href: "https://www.instagram.com/biratexpo2026", external: true },
            { label: { ne: "YouTube", en: "YouTube" }, value: "youtube.com/@ChamberofIndustriesMorang01", href: "https://www.youtube.com/@ChamberofIndustriesMorang01", external: true },
            { label: { ne: "LinkedIn", en: "LinkedIn" }, value: "linkedin.com/in/chamber-of-industries-morang-cim-24378b378", href: "https://www.linkedin.com/in/chamber-of-industries-morang-cim-24378b378", external: true },
          ],
        },
      ],
    },
    {
      id: "q-10-4",
      code: { ne: "प्र. 10.4", en: "Q 10.4" },
      question: {
        ne: "आधिकारिक अनलाइन दर्ता पृष्ठहरू कुन-कुन हुन्?",
        en: "What are the official online registration pages?",
      },
      blocks: [
        {
          type: "links",
          items: [
            { label: { ne: "Learn and Work: विद्यालय/कलेज समूह दर्ता", en: "Learn and Work: School/College Group Registration" }, value: "biratexpo.cim.org.np/learn-and-work", href: "/learn-and-work" },
            { label: { ne: "Maker Space र Design Studio आवेदन", en: "Maker Space & Design Studio Application" }, value: "biratexpo.cim.org.np/startup-and-entrepreneurship", href: "/startup-and-entrepreneurship" },
            { label: { ne: "Summit: प्रस्तुतीकरण (Category B) / Opportunity Wall (Category A)", en: "Summit: Presentations (Category B) / Opportunity Wall (Category A)" }, value: "biratexpo.cim.org.np/thematic", href: "/thematic" },
            { label: { ne: "स्टल बुकिङ तथा आवेदन", en: "Stall Booking & Main Portal" }, value: "biratexpo.cim.org.np/book-stalls", href: "/book-stalls" },
          ],
        },
      ],
    },
  ],
};

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  { term: "BIC", meaning: { ne: "Biratnagar Incubation Center: उद्योग संगठन, मोरङ अन्तर्गत सञ्चालित इन्क्युबेसन केन्द्र", en: "Biratnagar Incubation Center operated under Chamber of Industries Morang" } },
  { term: "BDS", meaning: { ne: "Business Development Services: व्यवसाय विकास सेवा", en: "Business Development Services" } },
  { term: "CIM", meaning: { ne: "Chamber of Industries Morang: उद्योग संगठन, मोरङ", en: "Chamber of Industries Morang" } },
  { term: "SGB", meaning: { ne: "Small and Growing Business: साना तथा वृद्धि-उन्मुख व्यवसाय", en: "Small and Growing Business" } },
  { term: "SME", meaning: { ne: "Small and Medium Enterprise: साना तथा मझौला उद्योग", en: "Small and Medium Enterprise" } },
  { term: "B2B", meaning: { ne: "Business-to-Business: व्यवसायबीचको व्यापार", en: "Business-to-Business commerce" } },
  { term: "MADA", meaning: { ne: "Morang Automobiles Dealers Association: मोरङ अटोमोबाइल डिलर्स एसोसिएसन", en: "Morang Automobiles Dealers Association" } },
  { term: "DFTQC", meaning: { ne: "Department of Food Technology and Quality Control: खाद्य प्रविधि तथा गुणस्तर नियन्त्रण विभाग", en: "Department of Food Technology and Quality Control" } },
  { term: "Q-HSEF", meaning: { ne: "Quality Standardization & Certification जोनको संक्षिप्त नाम: गुणस्तर, स्वास्थ्य, सुरक्षा तथा वातावरणीय मापदण्ड", en: "Quality, Health, Safety & Environment Framework (Standardization & Certification Zone)" } },
  { term: "FNCCI", meaning: { ne: "नेपाल उद्योग वाणिज्य महासंघ", en: "Federation of Nepalese Chambers of Commerce and Industry" } },
  { term: "FNCSI", meaning: { ne: "नेपाल घरेलु तथा साना उद्योग महासंघ", en: "Federation of Nepal Cottage and Small Industries" } },
  { term: "NYEF", meaning: { ne: "नेपाल युवा उद्यमी मञ्च", en: "Nepalese Young Entrepreneurs' Forum" } },
  { term: "Member Space", meaning: { ne: "उद्योग संगठन, मोरङका सदस्य उद्योगको उत्पादन, प्रविधि र रोजगारीका सम्भावना देखाउने साझा प्रदर्शनी स्थल", en: "Shared showcase of CIM member industries displaying products, tech, and careers" } },
  { term: "Pitch Day", meaning: { ne: "Design Studio का अन्तिम दिन मेन्टर, उद्यमी र लगानीकर्ता समक्ष विचार प्रस्तुत गर्ने दिन", en: "Final day of Design Studio where teams pitch ideas to mentors, founders, and investors" } },
  { term: "Matchmaking", meaning: { ne: "खरिदकर्ता, आपूर्तिकर्ता, साझेदार वा लगानीकर्ताबीच व्यावसायिक भेट मिलाउने प्रक्रिया", en: "Structured business matching between buyers, suppliers, partners, and investors" } },
  { term: "Investor pack", meaning: { ne: "लगानीकर्ताले बुझ्नेगरी तयार पारिएको व्यावसायिक कागजात", en: "Investor-ready business documentation and financial brief" } },
  { term: "Opportunity Wall", meaning: { ne: "अवसर प्रस्ताव (Offers) र आवश्यकता (Needs) प्रदर्शन गर्ने व्यावसायिक सम्पर्क पर्खाल (Summit Category A)", en: "Business deal-discovery wall displaying Opportunity Offers & Needs (Summit Category A)" } },
  { term: "Opportunity Presentation", meaning: { ne: "Summit मा जिल्ला चेम्बर/संस्थाले गर्ने १५ मिनेटको औपचारिक प्रस्तुतीकरण (Summit Category B)", en: "15-minute formal regional opportunity presentation at the Summit (Summit Category B)" } },
  { term: "Call for Participation", meaning: { ne: "Summit मा सहभागी हुन संस्थाहरूलाई गरिएको औपचारिक आह्वान", en: "Formal invitation for chambers and organizations to participate in the Summit" } },
  { term: "Walk-in interview", meaning: { ne: "अग्रिम समय नलिई सिधै उपस्थित भएर दिइने अन्तर्वार्ता", en: "On-site job interviews without prior appointment" } },
  { term: "CNC · PLC · IoT", meaning: { ne: "Computer Numerical Control · Programmable Logic Controller · Internet of Things", en: "Computer Numerical Control · Programmable Logic Controller · Internet of Things" } },
  { term: "EV · CPR · VR", meaning: { ne: "Electric Vehicle · Cardiopulmonary Resuscitation (प्राथमिक उपचारको जीवनरक्षक प्रविधि) · Virtual Reality (भर्चुअल रियालिटी)", en: "Electric Vehicle · Cardiopulmonary Resuscitation · Virtual Reality" } },
];

export const FINAL_MESSAGE = {
  title: { ne: "अन्तिम सन्देश", en: "Closing Message" },
  body: {
    ne: "बिराट एक्स्पो २०२६ केवल उत्पादन प्रदर्शन गर्ने कार्यक्रम होइन। यो विद्यार्थीलाई भविष्यसँग, युवालाई सिप र रोजगारीसँग, उद्यमीलाई बजार र लगानीसँग, उद्योगलाई प्रविधि र साझेदारसँग तथा जिल्लाका सम्भावनालाई राष्ट्रिय व्यावसायिक सञ्जालसँग जोड्ने साझा प्लेटफर्म हो। यसको उद्देश्य अवसर देखाउनुमात्र होइन, अवसर खोज्ने र अवसर सिर्जना गर्ने मानिस तथा संस्थाबीच सम्बन्ध निर्माण गर्नु हो। यही सोचका साथ बिराट एक्स्पो २०२६ लाई परम्परागत मेलाबाट अवसरमा आधारित व्यावसायिक एक्स्पो र Business Ecosystem Platform का रूपमा अघि बढाउन खोजिएको हो।",
    en: "Birat Expo 2026 is more than a product showcase—it is a shared platform connecting students to their future, youth to skills and jobs, entrepreneurs to markets and capital, industries to technology and partners, and districts to national business networks. Its purpose is not only to display opportunities, but to forge lasting connections between people and institutions who create them.",
  },
  tagline: "EXHIBIT · PARTNER · INVEST · CONNECT · EXPERIENCE",
  subTagline: {
    ne: "Book your space · Become a partner · Join the ecosystem — biratexpo.cim.org.np",
    en: "Book your space · Become a partner · Join the ecosystem — biratexpo.cim.org.np",
  },
};
