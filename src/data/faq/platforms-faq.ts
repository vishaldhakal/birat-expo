import { FaqSection } from "./types";

export const PART_2_SECTION: FaqSection = {
  id: "part-2",
  partLabel: { ne: "भाग २", en: "Part 2" },
  partNumber: "2",
  title: {
    ne: "Learn and Work Platform",
    en: "Learn and Work Platform",
  },
  audience: {
    ne: "मुख्य पाठक: विद्यार्थी, अभिभावक, विद्यालय/कलेज, रोजगारी खोज्ने युवा, तालिम प्रदायक · प्र. 2.1 – 2.10",
    en: "Primary Readers: Students, Parents, Schools/Colleges, Job Seekers, Training Providers · Q 2.1 – 2.10",
  },
  tagline: {
    ne: "Learn for the Future · Career Information and Skill Development Hub — दस जोन, एउटै पेभिलियन: Explore → Experience → Learn → Connect",
    en: "Learn for the Future · Career Information and Skill Development Hub — Ten Zones, One Pavilion: Explore → Experience → Learn → Connect",
  },
  accent: "indigo",
  relatedHref: "/learn-and-work",
  relatedLabel: { ne: "Learn & Work पेज हेर्नुहोस्", en: "Visit Learn & Work Page" },
  questions: [
    {
      id: "q-2-1",
      code: { ne: "प्र. 2.1", en: "Q 2.1" },
      question: {
        ne: "Learn and Work Platform के हो?",
        en: "What is the Learn and Work Platform?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Learn and Work Platform विद्यार्थी तथा युवालाई भविष्यको शिक्षा, करियर, सिप र रोजगारीका सम्भावनासँग जोड्ने सिकाइ तथा करियर एक्स्पोजर प्लेटफर्म हो।",
            en: "Learn and Work Platform is a learning and career exposure hub connecting students and youth with future education, careers, skills, and employment opportunities.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "हाम्रो उद्देश्य विद्यार्थीलाई पढाइपछि के गर्ने भन्ने जानकारी दिनुमात्र होइन। उद्योग तथा व्यवसायमा कस्ता सिप आवश्यक छन्, कुन क्षेत्रमा रोजगारीका अवसर छन् र भविष्यमा कस्ता नयाँ पेसा तथा व्यवसाय विकसित हुन सक्छन् भन्ने कुरा प्रत्यक्ष देखाउनु तथा अनुभव गराउनु पनि हो। यस प्लेटफर्ममा दुई पक्ष समेटिन्छन्:",
            en: "The goal goes beyond telling students what to study next—it lets them see and experience what skills industries demand, where jobs exist, and what emerging careers lie ahead through two pillars:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "पक्ष", en: "Component" },
            { ne: "के हुन्छ", en: "What Happens" },
          ],
          rows: [
            [
              { ne: "Career Discovery र Industry Exposure", en: "Career Discovery & Industry Exposure" },
              {
                ne: "करियर काउन्सिलरसँग प्रत्यक्ष संवाद; रुचि अनुसार सम्भावित करियर क्षेत्रमा प्रत्यक्ष सिप अनुभव; उद्योग र व्यवसायको वास्तविक कार्यक्षेत्रबारे जानकारी; उद्योग संगठनका सदस्य उद्योगको Member Space (प्र. 2.3)",
                en: "Direct sessions with career counselors; hands-on exposure to matching career tracks; insights into real industry workplaces; CIM Member Space (Q 2.3)",
              },
            ],
            [
              { ne: "Skill Development र Live Training", en: "Skill Development & Live Training" },
              {
                ne: "तालिम प्रदायक संस्था, विज्ञ र व्यावसायिक क्षेत्रका प्रतिनिधिको सहभागितामा आठवटा व्यावसायिक तथा औद्योगिक क्षेत्रका विशेष जोनमा प्रत्यक्ष सिप प्रदर्शन र आधारभूत प्रयोगात्मक अभ्यास",
                en: "Live skill demonstrations and basic hands-on practice across 8 vocational and industrial zones led by training providers, experts, and industry practitioners",
              },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "यसरी विद्यार्थीले आफ्नो रुचि पहिचान गर्ने, सिपको अनुभव लिने र भविष्यको शिक्षा तथा करियरबारे सूचित निर्णय गर्ने अवसर प्राप्त गर्नेछन्।",
            en: "Through this, students discover their interests, try real skills, and make informed decisions about their education and career.",
          },
        },
      ],
    },
    {
      id: "q-2-2",
      code: { ne: "प्र. 2.2", en: "Q 2.2" },
      question: {
        ne: "Learn and Work Platform मा कुन-कुन जोन रहनेछन्?",
        en: "Which zones are in the Learn and Work Platform?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "पेभिलियनमा जम्मा दस जोन छन्: दुई मार्गदर्शन/प्रदर्शन जोन र आठ सिप तथा तालिम जोन। जोन नम्बर पेभिलियनको लेआउटअनुसार हो। यी जोनमा तालिम प्रदायक संस्था, सम्बन्धित विज्ञ तथा व्यावसायिक क्षेत्रका प्रतिनिधिको सहभागितामा प्रत्यक्ष प्रदर्शन, प्रयोगात्मक अभ्यास र जानकारीमूलक गतिविधि सञ्चालन गर्ने लक्ष्य छ।",
            en: "The pavilion houses 10 zones in total: 2 guidance/showcase zones and 8 skill & training zones (numbered per the pavilion layout):",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "नं.", en: "No." },
            { ne: "जोन", en: "Zone" },
            { ne: "के हुन्छ", en: "What Happens" },
          ],
          rows: [
            [
              { ne: "1", en: "1" },
              { ne: "Career Planning Zone", en: "Career Planning Zone" },
              { ne: "“What do I choose?” परीक्षण र करियर रिपोर्ट; करियर काउन्सिलरसँग प्रत्यक्ष संवाद", en: "“What do I choose?” aptitude test & career report; 1-on-1 career counseling" },
            ],
            [
              { ne: "2", en: "2" },
              { ne: "CIM Member Space Zone", en: "CIM Member Space Zone" },
              { ne: "सदस्य उद्योगका उत्पादन, सेवा, प्रविधि र रोजगारीका सम्भावना; ‘मेरो देश मेरो उत्पादन’ र करियर प्रदर्शन", en: "Member industry products, technology & careers; 'Mero Desh Mero Utpadan' & career showcase" },
            ],
            [
              { ne: "3", en: "3" },
              { ne: "Health & Emergency Care", en: "Health & Emergency Care" },
              { ne: "प्राथमिक उपचार (First aid), CPR र निसास्सिँदा गरिने उद्धार; स्वास्थ्यसेवा तथा सम्बन्धित सिप र करियर", en: "First aid, CPR, choking response; healthcare skills and career pathways" },
            ],
            [
              { ne: "4", en: "4" },
              { ne: "Industry & Automation", en: "Industry & Automation" },
              { ne: "CNC, Injection moulding, PLC; स्वचालन, मेसिन तथा उत्पादन प्रविधि", en: "CNC, injection moulding, PLC; industrial automation, machinery & manufacturing tech" },
            ],
            [
              { ne: "5", en: "5" },
              { ne: "ICT & Smart Technology", en: "ICT & Smart Technology" },
              { ne: "IoT, इलेक्ट्रोनिक्स र स्मार्ट सिस्टम; सूचना प्रविधि सिपको व्यावहारिक प्रयोग", en: "IoT, electronics & smart systems; hands-on ICT skill applications" },
            ],
            [
              { ne: "6", en: "6" },
              { ne: "Beauty & Wellness", en: "Beauty & Wellness" },
              { ne: "मेकअप, नेल आर्ट, सौन्दर्य, व्यक्तिगत हेरचाह र वेलनेस सिप", en: "Makeup, nail art, personal care & wellness skills" },
            ],
            [
              { ne: "7", en: "7" },
              { ne: "Agriculture & Urban Farming", en: "Agriculture & Urban Farming" },
              { ne: "हाइड्रोपोनिक्स, कौसी खेती, नर्सरी; आधुनिक कृषि प्रविधि र व्यावसायिक कृषि", en: "Hydroponics, kausi kheti (rooftop farming), nursery; modern commercial agro-tech" },
            ],
            [
              { ne: "8", en: "8" },
              { ne: "Fashion & Textile", en: "Fashion & Textile" },
              { ne: "फेसन डिजाइन, सिलाइ, गार्मेन्ट निर्माण र सिर्जनात्मक सिप", en: "Fashion design, tailoring, garment making & creative textile skills" },
            ],
            [
              { ne: "9", en: "9" },
              { ne: "Hospitality & Tourism", en: "Hospitality & Tourism" },
              { ne: "होटल व्यवस्थापन, पर्यटन, खाना तथा खानपान सेवा (food service), हाउसकिपिङ र आतिथ्य सेवा", en: "Hotel management, tourism, food service, housekeeping & hospitality" },
            ],
            [
              { ne: "10", en: "10" },
              { ne: "Security & Surveillance", en: "Security & Surveillance" },
              { ne: "CCTV, सुरक्षा निगरानी प्रणाली, नेटवर्किङ; सेटअप, कन्फिगरेसन र सञ्चालन", en: "CCTV, security systems, networking; setup, configuration & operation" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-2-3",
      code: { ne: "प्र. 2.3", en: "Q 2.3" },
      question: {
        ne: "मेम्बर स्पेस (Member Space) भनेको के हो?",
        en: "What is Member Space?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "मेम्बर स्पेस उद्योग संगठन, मोरङका सदस्य उद्योगहरूको सामूहिक औद्योगिक पहिचान, उत्पादन, प्रविधि र सम्भावना प्रस्तुत गर्ने साझा प्रदर्शनी स्थल हो। यहाँ सदस्य उद्योगले आफ्ना उत्पादनका नमुना (Product Samples), सेवा, प्रयोगमा रहेका प्रविधि, उत्पादन प्रक्रिया, रोजगारीका अवसर तथा औद्योगिक पहिचान प्रस्तुत गर्नेछन्।",
            en: "Member Space is a shared showcase by Chamber of Industries Morang member industries highlighting their collective industrial identity, product samples, services, technologies, manufacturing processes, and job opportunities.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "अवलोकनकर्ताले बिराटनगर–सुनसरी औद्योगिक करिडोरमा कस्ता उद्योग सञ्चालनमा छन्, के-कस्ता वस्तु तथा सेवा उत्पादन हुन्छन्, कस्ता प्रविधि प्रयोग भइरहेका छन् र कस्तो सिप, योग्यता तथा दक्षता भएको जनशक्ति आवश्यक पर्छ भन्ने कुरा एकै स्थानमा हेर्न, बुझ्न र अनुभव गर्न सक्नेछन्। केही छनोट गरिएका उद्योगको भर्चुअल रियालिटी (VR) प्रविधिमार्फत भर्चुअल भ्रमण गर्ने व्यवस्था पनि मिलाइएको छ, जसबाट उद्योगको कार्यस्थल, उत्पादन प्रक्रिया र प्रविधिलाई अन्तरक्रियात्मक रूपमा अनुभव गर्न सकिन्छ।",
            en: "Visitors can explore industries operating along the Biratnagar–Sunsari Industrial Corridor, see what skills and qualifications they hire for, and even take interactive Virtual Reality (VR) factory tours of selected industries.",
          },
        },
        {
          type: "note",
          variant: "highlight",
          label: { ne: "मूल उद्देश्य", en: "Core Objective" },
          text: {
            ne: "सदस्य उद्योगको पहिचान स्थापित गर्ने, स्थानीय उत्पादनको प्रवर्द्धन गर्ने, उद्योग र बजारबीच सम्बन्ध विस्तार गर्ने तथा युवा पुस्तालाई औद्योगिक क्षेत्र, रोजगारी र करियरका सम्भावनासँग परिचित गराउने।",
            en: "Establish member industry identity, promote local products, expand industry–market linkages, and introduce youth to industrial careers.",
          },
        },
      ],
    },
    {
      id: "q-2-4",
      code: { ne: "प्र. 2.4", en: "Q 2.4" },
      question: {
        ne: "Career Tree भनेको के हो?",
        en: "What is the Career Tree?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Career Tree विद्यार्थीलाई आफ्नो भविष्यको करियरबारे सोच्न र रुचि तथा लक्ष्य पहिचान गर्न प्रेरित गर्ने सिर्जनात्मक गतिविधि हो। विद्यार्थीले भविष्यमा कुन पेसा वा क्षेत्रमा काम गर्न चाहन्छन् भन्ने कुरा लेखेर Career Tree मा टाँस्नेछन्। कसैले डाक्टर, इन्जिनियर, उद्यमी, वैज्ञानिक, कलाकार, शिक्षक वा अन्य कुनै पेसा रोज्न सक्छन्।",
            en: "Career Tree is a creative activity encouraging students to envision their future career and pin their aspiration—whether doctor, engineer, entrepreneur, scientist, artist, teacher, or another vocation—onto a shared Career Tree.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "यस गतिविधिले विद्यार्थीलाई रुचि, क्षमता र भविष्यको लक्ष्यबारे सोच्न प्रोत्साहित गर्छ। साथै विभिन्न विद्यार्थीका सपना र आकाङ्क्षालाई एउटै साझा प्रतीकका रूपमा प्रस्तुत गर्छ।",
            en: "It inspires students to reflect on their interests, strengths, and goals while bringing diverse student aspirations together in one collective visual symbol.",
          },
        },
      ],
    },
    {
      id: "q-2-5",
      code: { ne: "प्र. 2.5", en: "Q 2.5" },
      question: {
        ne: "तालिममा सहभागी हुने विद्यार्थीले प्रमाणपत्र पनि पाउँछन्?",
        en: "Will students participating in the training receive a certificate?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "पाउँछन्। आठ तालिम क्षेत्रमध्ये कुनै एकमा तोकिएको तालिम पूरा गर्ने सहभागीलाई प्रमाणपत्र प्रदान गरिनेछ। प्रमाणपत्रमा सहभागीले कुन क्षेत्रमा तालिम लिएको हो भन्ने उल्लेख हुनुका साथै सो क्षेत्रसँग सम्बन्धित शैक्षिक अध्ययन, कहाँ र कसरी अध्ययन गर्न सकिन्छ, त्यसबाट विकसित हुन सक्ने करियरका सम्भावना तथा व्यवसाय वा रोजगारीमा उपलब्ध हुन सक्ने पेसा र अवसरबारे जानकारी समेटिनेछ।",
            en: "Yes. Participants completing a designated session in any of the 8 training zones will receive a certificate detailing the skill area covered, related academic pathways, where and how to study further, and potential career or business opportunities.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "यसको उद्देश्य तालिम पूरा गरेको प्रमाण दिनुमात्र नभई विद्यार्थीलाई त्यस क्षेत्रको आगामी शैक्षिक तथा व्यावसायिक यात्राबारे मार्गदर्शन गर्नु हो।",
            en: "Its purpose is not only to certify participation, but also to guide students on their next academic and professional steps.",
          },
        },
        {
          type: "note",
          variant: "warning",
          label: { ne: "नोट", en: "Note" },
          text: {
            ne: "यो प्रमाणपत्र तालिम सहभागिता तथा संलग्नताको प्रमाण हो; औपचारिक शैक्षिक उपाधिको विकल्प होइन।",
            en: "This certificate recognizes training participation and engagement; it is not a substitute for a formal academic degree.",
          },
        },
      ],
    },
    {
      id: "q-2-6",
      code: { ne: "प्र. 2.6", en: "Q 2.6" },
      question: {
        ne: "यस प्लेटफर्मका लक्षित सहभागी को हुन्?",
        en: "Who are the target participants for this platform?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "मुख्य लक्षित समूह विद्यार्थी तथा युवा पुस्ता भए पनि करियर, सिप र रोजगारीका सम्भावनाबारे जानकारी लिन चाहने सबैका लागि यो खुला रहनेछ। मुख्य लक्षित सहभागी:",
            en: "While primarily aimed at students and youth, the platform is open to anyone exploring careers, skills, and job prospects:",
          },
        },
        {
          type: "list",
          items: [
            { ne: "कक्षा ८ देखि १२ सम्मका विद्यार्थी", en: "Students from Grades 8 to 12" },
            { ne: "कलेज तथा विश्वविद्यालयका विद्यार्थी", en: "College and university students" },
            { ne: "पढाइ पूरा गरेर करियर खोजिरहेका युवा", en: "Graduates actively seeking a career" },
            { ne: "सिप सिकेर रोजगारी गर्न चाहने व्यक्ति", en: "Individuals wanting to learn skills for employment" },
            { ne: "वैकल्पिक पेसा वा स्वरोजगार खोजिरहेका युवा", en: "Youth exploring alternative vocations or self-employment" },
            { ne: "अभिभावक र शिक्षक", en: "Parents and teachers" },
            { ne: "उद्योग-व्यवसायका मानव संसाधन प्रतिनिधि", en: "HR representatives from industries and businesses" },
          ],
        },
        {
          type: "note",
          variant: "info",
          label: { ne: "निःशुल्क सेवा", en: "Free Access" },
          text: {
            ne: "यस प्लेटफर्ममा करियर परामर्श तथा प्रत्यक्ष तालिम अनुभव निःशुल्क उपलब्ध हुनेछ।",
            en: "Career counseling and live training experiences on this platform are completely free.",
          },
        },
      ],
    },
    {
      id: "q-2-7",
      code: { ne: "प्र. 2.7", en: "Q 2.7" },
      question: {
        ne: "यस प्लेटफर्मले कस्ता लक्ष्य राखेको छ?",
        en: "What targets has this platform set?",
      },
      blocks: [
        {
          type: "table",
          caption: { ne: "आयोजकले राखेका लक्ष्य:", en: "Organizer targets:" },
          headers: [
            { ne: "विवरण", en: "Metric" },
            { ne: "लक्ष्य सङ्ख्या", en: "Target" },
          ],
          rows: [
            [{ ne: "१० दिनमा कुल आगन्तुक (एक्स्पो भर)", en: "Total Expo visitors (10 days)" }, { ne: "२,५०,०००+", en: "250,000+" }],
            [{ ne: "सहभागी हुने विद्यार्थी", en: "Students engaged" }, { ne: "२५,०००", en: "25,000" }],
            [{ ne: "तालिम प्रदायक संस्था", en: "Training provider institutions" }, { ne: "८", en: "8" }],
            [{ ne: "सिकाइका दिन", en: "Days of learning" }, { ne: "१०", en: "10" }],
            [{ ne: "करियर तथा सिप जोन", en: "Career & skill zones" }, { ne: "१०", en: "10" }],
            [{ ne: "Walk-in interview दिन", en: "Walk-in interview days" }, { ne: "२", en: "2" }],
          ],
        },
      ],
    },
    {
      id: "q-2-8",
      code: { ne: "प्र. 2.8", en: "Q 2.8" },
      question: {
        ne: "विद्यालय तथा कलेजले कसरी सहभागिता जनाउन सक्छन्?",
        en: "How can schools and colleges participate?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "विद्यालय तथा कलेजले आफ्ना विद्यार्थीलाई समूहमा एक्स्पो अवलोकन तथा करियर र सिपसम्बन्धी विशेष भ्रमणका लागि ल्याउन सक्छन्। विद्यालय पोसाकमा वा विद्यालय/कलेजको समूहमा आउने विद्यार्थीलाई दिउँसो २ बजेसम्म निःशुल्क प्रवेशको व्यवस्था गरिएको छ।",
            en: "Schools and colleges can bring student groups for guided Expo visits and career/skill tours. Entry is free until 2:00 PM for students arriving in school uniform or in school/college groups.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "समूहगत सहभागिता तथा विशेष कार्यक्रमका लागि बिराट एक्स्पोको आधिकारिक वेबसाइटमा उपलब्ध अनलाइन दर्ता प्रक्रियामार्फत आवेदन दिन सकिनेछ:",
            en: "For group visits and scheduled sessions, apply via the official online registration page:",
          },
        },
        {
          type: "links",
          items: [
            {
              label: { ne: "अनलाइन दर्ता पृष्ठ", en: "Online Registration Page" },
              value: "biratexpo.cim.org.np/learn-and-work",
              href: "/learn-and-work",
            },
          ],
        },
      ],
    },
    {
      id: "q-2-9",
      code: { ne: "प्र. 2.9", en: "Q 2.9" },
      question: {
        ne: "रोजगारी खोज्ने युवाले के गर्न सक्छन्?",
        en: "What can job-seeking youth do at the Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "युवाले Learn for the Future अन्तर्गत करियर तथा सिपसम्बन्धी जानकारी लिन सक्छन्। सदस्य उद्योगका Member Space मार्फत उद्योग र रोजगारीका सम्भावना बुझ्न सक्छन्। साथै एक्स्पोमा सहभागी उद्योग तथा रोजगारदातासँग सम्पर्क गरी उपलब्ध अवसरबारे जानकारी लिन सक्छन्। करिब २,००० युवालाई रोजगारीका अवसरसँग जोड्ने लक्ष्य राखिएको छ।",
            en: "Youth can explore career & skill zones under Learn for the Future, discover hiring industries at the Member Space, and connect directly with participating employers. The Expo targets connecting around 2,000 youth to employment opportunities.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पोमा दुई दिन walk-in interview को व्यवस्था रहेको छ। BDS Connect को Jobbriz kiosk (भाग ४) ले पनि रोजगारदाता र रोजगारी खोज्ने युवालाई जोड्छ।",
            en: "Two dedicated days of walk-in interviews will be held at the Expo, alongside the Jobbriz kiosk at BDS Connect (Part 4) linking employers and job seekers.",
          },
        },
      ],
    },
    {
      id: "q-2-10",
      code: { ne: "प्र. 2.10", en: "Q 2.10" },
      question: {
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
        en: "Who should I contact for further details?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "सिप विकास इकाइ संयोजक सन्दीप चौधरी (९८२८०१५९५८) लाई सम्पर्क राख्न सकिनेछ।",
            en: "You can contact Skill Development Unit Coordinator Sandeep Chaudhary at 9828015958.",
          },
        },
        {
          type: "links",
          items: [
            {
              label: { ne: "सन्दीप चौधरी (सिप विकास इकाइ संयोजक)", en: "Sandeep Chaudhary (Skill Development Unit Coordinator)" },
              value: "9828015958",
              href: "tel:9828015958",
            },
          ],
        },
      ],
    },
  ],
};

export const PART_3_SECTION: FaqSection = {
  id: "part-3",
  partLabel: { ne: "भाग ३", en: "Part 3" },
  partNumber: "3",
  title: {
    ne: "Startup & Entrepreneurship Pavilion",
    en: "Startup & Entrepreneurship Pavilion",
  },
  audience: {
    ne: "मुख्य पाठक: विद्यार्थी, नवप्रवर्तक, स्टार्टअप, वृद्धि-उन्मुख व्यवसाय · प्र. 3.1 – 3.15",
    en: "Primary Readers: Students, Innovators, Startups, Small & Growing Businesses · Q 3.1 – 3.15",
  },
  tagline: {
    ne: "Biratnagar Incubation Center (BIC) · तीन कोठा, एउटै यात्रा: Curiosity → Capability → Capital",
    en: "Biratnagar Incubation Center (BIC) · Three Rooms, One Pipeline: Curiosity → Capability → Capital",
  },
  accent: "purple",
  relatedHref: "/startup-and-entrepreneurship",
  relatedLabel: { ne: "Startup Pavilion पेज हेर्नुहोस्", en: "Visit Startup Pavilion Page" },
  questions: [
    {
      id: "q-3-1",
      code: { ne: "प्र. 3.1", en: "Q 3.1" },
      question: {
        ne: "Startup & Entrepreneurship Pavilion के हो?",
        en: "What is the Startup & Entrepreneurship Pavilion?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "यो नयाँ विचार, सिर्जनशीलता र उद्यमशीलतालाई व्यवसायमा रूपान्तरण गर्न सहयोग गर्ने प्लेटफर्म हो। यसलाई उद्योग संगठन, मोरङको Biratnagar Incubation Center (BIC) ले सञ्चालन गर्नेछ।",
            en: "It is a platform supporting the transformation of new ideas, creativity, and entrepreneurship into viable businesses, operated by CIM's Biratnagar Incubation Center (BIC).",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "यसको मुख्य उद्देश्य विद्यार्थी, युवा, नवप्रवर्तक र प्रारम्भिक उद्यमीलाई आफ्नो विचार पहिचान गर्न, त्यसको सम्भाव्यता जाँच्न, नमुना उत्पादन बनाउन, व्यवसायको मोडेल विकास गर्न र बजार तथा लगानीकर्तासमक्ष पुग्न सहयोग गर्नु हो। पेभिलियनमा तीन मुख्य स्पेस रहनेछन्:",
            en: "It guides students, youth, innovators, and early-stage founders from identifying a problem to testing prototypes, developing a business model, and reaching markets and investors across three dedicated spaces:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "स्पेस", en: "Space" },
            { ne: "चरण", en: "Stage" },
            { ne: "कसका लागि", en: "Who It's For" },
            { ne: "के हुन्छ", en: "What Happens" },
            { ne: "सङ्ख्या", en: "Capacity" },
          ],
          rows: [
            [
              { ne: "Maker Space", en: "Maker Space" },
              { ne: "THINK", en: "THINK" },
              { ne: "कक्षा ७–१० का विद्यार्थी (विद्यालयगत समूह)", en: "School students, Grades 7–10 (school groups)" },
              { ne: "समस्या पहिचान र हातले नमुना बनाउने अभ्यास", en: "Problem discovery and hands-on prototyping" },
              { ne: "५०० विद्यार्थी (प्रति सत्र २५ × दिनमा २ सत्र × १० दिन)", en: "500 students (25/session × 2 sessions/day × 10 days)" },
            ],
            [
              { ne: "Design Studio", en: "Design Studio" },
              { ne: "BUILD", en: "BUILD" },
              { ne: "कलेजका विद्यार्थी तथा युवा, जुनसुकै विषय", en: "College students & young adults, any discipline" },
              { ne: "Design Thinking मार्फत विचारलाई व्यावसायिक प्रस्तावमा बदल्ने", en: "Design Thinking bootcamp turning ideas into business proposals" },
              { ne: "२० विचार, ८ दिनसम्म", en: "20 ideas over 8 days" },
            ],
            [
              { ne: "Growth Space", en: "Growth Space" },
              { ne: "GROW & INVEST", en: "GROW & INVEST" },
              { ne: "SGB Accelerator 2026 मा छनोट भएका, कोशीमा दर्ता भई कम्तीमा एक वर्ष सञ्चालनमा रहेका साना तथा वृद्धि-उन्मुख व्यवसाय", en: "Registered SGBs in Koshi (1+ yr operating) selected via SGB Accelerator 2026" },
              { ne: "व्यवसाय स्वास्थ्यपरीक्षण, मार्गदर्शन, लगानी तयारी", en: "Business health check-up, clinics, investor readiness" },
              { ne: "१० SGB, प्रत्येकको आफ्नै showcase space", en: "10 SGBs, each with its own showcase space" },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "समग्र यात्रा THINK → BUILD → GROW & INVEST → Biratnagar Incubation Center हुनेछ। अर्थात् विचार पहिचान गर्ने, त्यसलाई व्यवसायको प्रारम्भिक स्वरूपमा विकास गर्ने, उद्यमलाई वृद्धि तथा लगानीका लागि तयार पार्ने र आवश्यकताअनुसार थप इन्क्युबेसन सहयोगसँग जोड्ने।",
            en: "The full pipeline flows THINK → BUILD → GROW & INVEST → Biratnagar Incubation Center—from discovering a problem to building a venture, preparing for investment, and connecting to ongoing incubation.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "Maker Space मा नमुना बनाएका विद्यार्थी समस्या हेर्ने सिप लिएर Design Studio मा आउँछन्। Design Studio मा विचार परीक्षण गरेका समूह बैङ्क वा लगानीकर्ताले बुझ्ने योजना लिएर Growth Space तर्फ अघि बढ्छन्।",
            en: "Students who prototype in Maker Space carry problem-finding skills into Design Studio, while Design Studio teams progress toward Growth Space with investor-ready business plans.",
          },
        },
      ],
    },
    {
      id: "q-3-2",
      code: { ne: "प्र. 3.2", en: "Q 3.2" },
      question: {
        ne: "Biratnagar Incubation Center (BIC) के हो? यसले अहिलेसम्म के गरेको छ?",
        en: "What is Biratnagar Incubation Center (BIC) and what has it done so far?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Biratnagar Incubation Center उद्योग संगठन, मोरङ अन्तर्गत सञ्चालित इन्क्युबेसन केन्द्र हो। यसले उद्योग, शैक्षिक संस्था र सरकारबीच पुलको काम गर्दै विचारलाई दिगो उद्यममा बदल्न सहयोग गर्छ। हालसम्मका कार्य:",
            en: "Biratnagar Incubation Center (BIC) is an incubation center operated under CIM that bridges industry, academia, and government to turn ideas into sustainable enterprises. Milestones so far:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "वर्ष", en: "Year" },
            { ne: "कार्य", en: "Milestone" },
          ],
          rows: [
            [{ ne: "2021", en: "2021" }, { ne: "मेन्टरसिप गाइडबुक तयार", en: "Mentorship guidebook developed" }],
            [{ ne: "2021–22", en: "2021–22" }, { ne: "पहिलो इन्क्युबेसन कोहोर्ट (१८ महिना)", en: "First incubation cohort (18 months)" }],
            [{ ne: "2022", en: "2022" }, { ne: "स्टार्टअप तथा नवप्रवर्तन पाठ्यक्रम, इन्क्युबेसन म्यानेजर गाइडबुक र Business Health Check-up उपकरण तयार", en: "Startup curriculum, incubation manager guidebook & Business Health Check-up tool developed" }],
            [{ ne: "2022–23", en: "2022–23" }, { ne: "दोस्रो कोहोर्ट (१२ महिना, २०–२५ सहभागी, पाँचवटा बुटक्याम्प)", en: "Second cohort (12 months, 20–25 participants, 5 bootcamps)" }],
            [{ ne: "2025", en: "2025" }, { ne: "बिराट एक्स्पोमा Startup Hackathon (३० विचार → १० समूह → ३ विजेता) र विद्यालयस्तरको पहिलो सत्र", en: "Birat Expo Startup Hackathon (30 ideas → 10 teams → 3 winners) & first school-level session" }],
            [{ ne: "2026", en: "2026" }, { ne: "कलेजसँग Design Thinking कार्यक्रम र साना तथा वृद्धि-उन्मुख व्यवसाय (SGB) Accelerator", en: "College Design Thinking program & Small and Growing Business (SGB) Accelerator" }],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पोपछि सम्भावनायुक्त विचार तथा उद्यमलाई BIC का आगामी कार्यक्रम, मेन्टर सञ्जाल तथा BIRATBAZAAR BDS Connect का सेवासँग जोडिनेछ।",
            en: "Post-Expo, promising ideas and enterprises will be linked to BIC's upcoming cohorts, mentor network, and BIRATBAZAAR BDS Connect services.",
          },
        },
      ],
    },
    {
      id: "q-3-3",
      code: { ne: "प्र. 3.3", en: "Q 3.3" },
      question: {
        ne: "Maker Space भनेको के हो?",
        en: "What is Maker Space?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Maker Space भनेको नयाँ विचारलाई सिर्जनात्मक अभ्यास, प्रयोग र प्रारम्भिक नमुनामा रूपान्तरण गर्ने ठाउँ हो। यो मुख्यतः मोरङ तथा कोशी प्रदेशका विद्यालयका कक्षा ७ देखि १० सम्मका विद्यार्थीका लागि हो। प्रत्येक सत्रमा २५ विद्यार्थी, दिनमा दुई सत्र गरी एक्स्पोका १० दिनमा ५०० विद्यार्थीलाई यो अनुभव दिने लक्ष्य छ।",
            en: "Maker Space is a hands-on workshop where school students (Grades 7–10 across Morang and Koshi Province) turn ideas into early prototypes. With 25 students per session and 2 sessions daily over 10 days, it targets 500 students.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "यहाँ विद्यार्थीले आफ्नो वरपर देखेका समस्या पहिचान गर्नेछन् र ती समस्याको समाधानका लागि नयाँ सोच, डिजाइन, नमुना वा प्रोटोटाइप तयार गर्नेछन्। कृषि, उत्पादन, फोहोर व्यवस्थापन, दैनिक जीवनमा प्रयोग हुने उपकरण, डिजिटल प्रविधि तथा स्थानीय उत्पादनको मूल्य अभिवृद्धि जस्ता विषयमा अभ्यास गर्न सकिनेछ।",
            en: "Students identify real problems around them and build prototypes across agriculture, manufacturing, waste management, everyday tools, digital tech, and local product value addition.",
          },
        },
        {
          type: "note",
          variant: "highlight",
          label: { ne: "नोट", en: "Note" },
          text: {
            ne: "यसमा व्यावसायिक योजना वा पिच डेक आवश्यक पर्दैन; हातले बनाएर सिक्नु नै मूल विधि हो।",
            en: "No business plan or pitch deck is required—learning by making with your hands is the core method.",
          },
        },
      ],
    },
    {
      id: "q-3-4",
      code: { ne: "प्र. 3.4", en: "Q 3.4" },
      question: {
        ne: "Design Studio मा के हुन्छ?",
        en: "What happens in Design Studio?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Design Studio नयाँ व्यावसायिक विचारलाई व्यवस्थित व्यावसायिक योजनामा रूपान्तरण गर्ने कार्यक्रम हो। यो कलेजका विद्यार्थी तथा युवाका लागि हो, जुनसुकै विषय पढ्नेले आवेदन दिन सक्छन्। छनोट भएका २० विचार (समूह) ले ८ दिनसम्म निम्न अभ्यास गर्नेछन्:",
            en: "Design Studio is an 8-day bootcamp for college students and youth from any academic background to turn ideas into structured business proposals. 20 selected teams work through:",
          },
        },
        {
          type: "list",
          items: [
            { ne: "उद्योगका वास्तविक समस्यामा आधारित समस्या कार्ड", en: "Problem cards rooted in real industry challenges" },
            { ne: "फिल्ड अन्तर्वार्ता र ग्राहकको आवश्यकता", en: "Field interviews and customer discovery" },
            { ne: "बजारको सम्भाव्यता, उत्पादन वा सेवाको मूल्य", en: "Market feasibility and product/service pricing" },
            { ne: "व्यवसायको मोडेल, लागत तथा आम्दानी", en: "Business model, cost structure, and revenue" },
            { ne: "नमुना विकास र परीक्षण", en: "Prototype development and testing" },
            { ne: "प्रस्तुतीकरण", en: "Pitch preparation" },
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "अन्तिम दिन समूहहरूले मेन्टर, उद्यमी तथा लगानीकर्ता समक्ष आफ्नो विचार प्रस्तुत गर्नेछन् (Pitch Day)।",
            en: "On the final day (Pitch Day), teams pitch their ideas before mentors, entrepreneurs, and investors.",
          },
        },
      ],
    },
    {
      id: "q-3-5",
      code: { ne: "प्र. 3.5", en: "Q 3.5" },
      question: {
        ne: "Growth Space भनेको के हो?",
        en: "What is Growth Space?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Growth Space सञ्चालनमा रहेका तर थप विस्तार, बजार पहुँच, व्यवस्थापन सुधार वा लगानीका लागि तयारी आवश्यक भएका उद्यमलाई सहयोग गर्ने प्लेटफर्म हो। यसमा कोशी प्रदेशमा दर्ता भई कम्तीमा एक वर्षदेखि कारोबार गरिरहेका १० वटा वृद्धि-उन्मुख उद्यम (SGB) लाई समेट्ने लक्ष्य छ। प्रत्येक उद्यमलाई पेभिलियनमा आफ्नै प्रदर्शन स्थान (showcase space) उपलब्ध गराइनेछ।",
            en: "Growth Space supports active businesses needing market access, operational improvement, or investment readiness—showcasing 10 Small & Growing Businesses (SGBs) registered in Koshi Province with at least 1 year of operations, each with its own showcase space.",
          },
        },
        {
          type: "note",
          variant: "info",
          label: { ne: "छनोट प्रक्रिया", en: "Selection Note" },
          text: {
            ne: "यी उद्यम BIC को SGB Accelerator 2026 को कोहोर्टबाट छनोट भइसकेका छन्, त्यसैले Growth Space का लागि खुला आवेदन लिइँदैन। अर्को कोहोर्टमा सहभागी हुन चाहने उद्यमले एक्स्पोमा BIC सूचना डेस्क वा BDS Connect को Business Clinic मा रुचि दर्ता गर्न सक्छन्।",
            en: "These 10 businesses are already selected from BIC's SGB Accelerator 2026 cohort, so open applications are not taken for Growth Space. Businesses interested in the next cohort can register interest at the BIC Info Desk or BDS Connect Business Clinic.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "सहभागी उद्यमको Business Health Check-up Accelerator कै क्रममा गरिएको छ। एक्स्पोमा उनीहरूलाई वित्त, कानुन, बजारीकरण, सञ्चालन तथा विस्तारसम्बन्धी कार्यशाला, व्यक्तिगत परामर्श (clinic) र व्यावसायिक योजना तथा लगानीकर्ताले बुझ्ने कागजात (investor pack) तयार गर्न सहयोग गरिनेछ।",
            en: "Participating SGBs receive workshops and 1-on-1 clinics on finance, law, marketing, operations, and preparing an investor pack.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "Growth Space का उद्यमलाई BIRATBAZAAR BDS Connect को BiratBazaar B2B प्लेटफर्मसँग जोडिनेछ, B2B सम्पर्क विस्तार गरिनेछ र सम्भावित लगानीकर्ता समक्ष व्यवसाय प्रस्तुत गर्ने अवसर सिर्जना गरिनेछ। लगानी प्राप्त हुने सुनिश्चितता भने परियोजनाको सम्भाव्यता र लगानीकर्ताको मूल्याङ्कनमा निर्भर हुनेछ।",
            en: "They will also be listed on BiratBazaar B2B and given opportunities to pitch to potential investors (final investment depends on project viability and investor evaluation).",
          },
        },
      ],
    },
    {
      id: "q-3-6",
      code: { ne: "प्र. 3.6", en: "Q 3.6" },
      question: {
        ne: "Startup & Entrepreneurship Pavilion कसका लागि हो?",
        en: "Who is the Startup & Entrepreneurship Pavilion for?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "विद्यार्थी, युवा नवप्रवर्तक, नयाँ व्यावसायिक विचार भएका व्यक्ति, उद्यमशीलता सुरु गर्न चाहने व्यक्ति, प्रारम्भिक चरणका स्टार्टअप, प्रविधि तथा विज्ञानमा आधारित नवप्रवर्तक, नमुना उत्पादन बनाउन चाहने समूह र आफ्नो व्यवसाय विस्तार गर्न चाहने उद्यमी यस पेभिलियनका लक्षित सहभागी हुन्। अभिभावक, शिक्षक, उद्योगी, मेन्टर तथा लगानीकर्ताले पनि पेभिलियन अवलोकन गर्न सक्छन्।",
            en: "Students, young innovators, aspiring founders, early-stage startups, science/tech innovators, prototyping teams, and growth-focused entrepreneurs—plus parents, teachers, industrialists, mentors, and investors as visitors.",
          },
        },
      ],
    },
    {
      id: "q-3-7",
      code: { ne: "प्र. 3.7", en: "Q 3.7" },
      question: {
        ne: "यस पेभिलियनमा कसरी सहभागी हुन सकिन्छ? छनोटको आधार के हो?",
        en: "How can I participate, and what are the selection criteria?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "Maker Space र Design Studio का लागि बिराट एक्स्पोको आधिकारिक वेबसाइटमा उपलब्ध अनलाइन फारमबाट आवेदन दिन सकिनेछ: biratexpo.cim.org.np/startup-and-entrepreneurship। छनोट भएका सहभागीलाई इमेल वा फोनमार्फत जानकारी दिइनेछ। छनोटको निर्णय आयोजकले गठन गरेको समितिले गर्नेछ।",
            en: "Apply online for Maker Space and Design Studio at biratexpo.cim.org.np/startup-and-entrepreneurship. Selected teams are notified by email or phone by the organizer's selection committee.",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "स्पेस", en: "Space" },
            { ne: "कसले आवेदन दिने", en: "Who Applies" },
            { ne: "आवेदनमा के चाहिन्छ", en: "Application Requirements" },
            { ne: "छनोटको आधार", en: "Selection Criteria" },
          ],
          rows: [
            [
              { ne: "Maker Space", en: "Maker Space" },
              { ne: "विद्यालय (शिक्षकको नेतृत्वमा समूह)", en: "Schools (teacher-led student group)" },
              { ne: "विद्यालयको नाम, कक्षा, विद्यार्थी सङ्ख्या, रोजेको दिन र समय", en: "School name, grade, student count, preferred date & time slot" },
              { ne: "दर्ताको क्रम र उपलब्ध समय", en: "Registration order & slot availability" },
            ],
            [
              { ne: "Design Studio", en: "Design Studio" },
              { ne: "व्यक्ति वा समूह", en: "Individuals or teams" },
              { ne: "पहिचान गरेको समस्या, प्रस्तावित समाधान, टिमका सदस्य", en: "Identified problem, proposed solution, team members" },
              { ne: "समस्याको स्पष्टता, स्थानीय आवश्यकतासँगको सम्बन्ध, टिमको प्रतिबद्धता, सम्भाव्यता", en: "Problem clarity, local relevance, team commitment, feasibility" },
            ],
            [
              { ne: "Growth Space", en: "Growth Space" },
              { ne: "खुला आवेदन छैन; SGB Accelerator 2026 मा छनोट भएका उद्यम", en: "No open application; SGB Accelerator 2026 cohort" },
              { ne: "—", en: "—" },
              { ne: "Accelerator को छनोट प्रक्रियामा मूल्याङ्कन भइसकेको (कोशीमा दर्ता, कम्तीमा एक वर्षको कारोबार, Business Health Check-up)", en: "Pre-evaluated via Accelerator (Koshi registered, 1+ yr operation, Business Health Check-up)" },
            ],
          ],
        },
        {
          type: "links",
          items: [
            {
              label: { ne: "आवेदन पृष्ठ", en: "Application Page" },
              value: "biratexpo.cim.org.np/startup-and-entrepreneurship",
              href: "/startup-and-entrepreneurship",
            },
          ],
        },
      ],
    },
    {
      id: "q-3-8",
      code: { ne: "प्र. 3.8", en: "Q 3.8" },
      question: {
        ne: "सहभागिता शुल्क लाग्छ? आवेदनको अन्तिम मिति कहिले हो?",
        en: "Is there a participation fee? What are the deadlines?",
      },
      blocks: [
        {
          type: "note",
          variant: "highlight",
          label: { ne: "निःशुल्क सहभागिता", en: "Free Participation" },
          text: {
            ne: "तीनै स्पेसमा सहभागिता निःशुल्क छ।",
            en: "Participation in all three spaces is completely free.",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "स्पेस", en: "Space" },
            { ne: "आवेदन खुल्ने", en: "Opens" },
            { ne: "अन्तिम मिति", en: "Deadline" },
            { ne: "अन्य मिति तथा सर्त", en: "Key Dates & Terms" },
            { ne: "टिममा सदस्य", en: "Team Size" },
          ],
          rows: [
            [
              { ne: "Maker Space", en: "Maker Space" },
              { ne: "२५ नोभेम्बर (बुधबार)", en: "25 Nov (Wed)" },
              { ne: "१० डिसेम्बर (बिहीबार)", en: "10 Dec (Thu)" },
              { ne: "निश्चित सत्रका लागि १४ डिसेम्बरसम्म। त्यसपछि खाली सत्र भए सिधै आउन सकिन्छ।", en: "Confirmed sessions until 14 Dec; walk-ins allowed afterward if slots remain." },
              { ne: "प्रति सत्र २५ विद्यार्थी + कम्तीमा १ शिक्षक", en: "25 students/session + at least 1 teacher" },
            ],
            [
              { ne: "Design Studio", en: "Design Studio" },
              { ne: "२५ नोभेम्बर (बुधबार)", en: "25 Nov (Wed)" },
              { ne: "८ डिसेम्बर (मङ्गलबार)", en: "8 Dec (Tue)" },
              { ne: "छोटो अन्तर्वार्ता ९–१० डिसेम्बर · नतिजा ११ डिसेम्बर · सहभागिता पुष्टि १३ डिसेम्बरसम्म · अभिमुखीकरण १५ डिसेम्बर", en: "Short interviews 9–10 Dec · Results 11 Dec · Confirm by 13 Dec · Orientation 15 Dec" },
              { ne: "—", en: "—" },
            ],
            [
              { ne: "Growth Space", en: "Growth Space" },
              { ne: "खुला आवेदन छैन", en: "No open call" },
              { ne: "—", en: "—" },
              { ne: "SGB Accelerator 2026 को कोहोर्टबाट छनोट भइसकेको · showcase तयारी तथा अभिमुखीकरण १३–१५ डिसेम्बर", en: "Selected via SGB Accelerator 2026 · Showcase prep & orientation 13–15 Dec" },
              { ne: "—", en: "—" },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "Design Studio मा सिटभन्दा केही बढी समूह छनोट गरी प्रतीक्षा सूची (waitlist) राखिनेछ। सहभागिता पुष्टि नगर्ने समूहको ठाउँमा प्रतीक्षा सूचीका समूहलाई मौका दिइनेछ।",
            en: "A waitlist will be maintained for Design Studio; if a selected team does not confirm, waitlisted teams will be invited.",
          },
        },
      ],
    },
    {
      id: "q-3-9",
      code: { ne: "प्र. 3.9", en: "Q 3.9" },
      question: {
        ne: "सहभागीले के पाउँछन्?",
        en: "What do participants receive?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "स्पेस", en: "Space" },
            { ne: "सहभागीले पाउने", en: "What Participants Receive" },
          ],
          rows: [
            [
              { ne: "Maker Space", en: "Maker Space" },
              { ne: "आफैँ बनाएको नमुना, सहभागिता प्रमाणपत्र", en: "Self-built prototype and participation certificate" },
            ],
            [
              { ne: "Design Studio", en: "Design Studio" },
              { ne: "मेन्टरको मार्गदर्शन, तयार व्यावसायिक प्रस्ताव, Pitch Day मा प्रस्तुतिको अवसर, प्रमाणपत्र र उत्कृष्ट समूहलाई BIC का आगामी कार्यक्रममा सिफारिस", en: "Mentorship, structured business proposal, Pitch Day slot, certificate, and recommendation to future BIC programs for top teams" },
            ],
            [
              { ne: "Growth Space", en: "Growth Space" },
              { ne: "Business Health Check-up को प्रतिवेदन, व्यक्तिगत परामर्श, व्यावसायिक योजना तथा investor pack, BiratBazaar B2B मा सूचीकरण र लगानीकर्तासँग भेटघाटको अवसर", en: "Business Health Check-up report, 1-on-1 clinic, business plan & investor pack, BiratBazaar B2B listing, and investor meetings" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-3-10",
      code: { ne: "प्र. 3.10", en: "Q 3.10" },
      question: {
        ne: "मैले प्रस्तुत गरेको विचार सुरक्षित रहन्छ?",
        en: "Will the idea I present remain confidential and safe?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "सहभागीले आवेदन तथा कार्यक्रममा प्रस्तुत गरेका विचार र व्यावसायिक जानकारी आयोजकले गोप्य राख्नेछ र सहभागीको सहमति बिना अन्य प्रयोजनमा प्रयोग गरिनेछैन। मेन्टर तथा निर्णायकलाई पनि यही सर्त लागू हुनेछ।",
            en: "Ideas and business information submitted in applications and sessions will be kept confidential by the organizer and not used without consent; mentors and judges are bound by the same condition.",
          },
        },
        {
          type: "note",
          variant: "warning",
          label: { ne: "सावधानी र बौद्धिक सम्पत्ति संरक्षण", en: "Public Pitch & IP Notice" },
          text: {
            ne: "सार्वजनिक रूपमा प्रदर्शन वा Pitch Day मा भनिएको कुरा गोप्य रहँदैन, त्यसैले सहभागीले आफूले सार्वजनिक गर्न चाहेको जानकारी मात्र प्रस्तुत गर्नुहोस्। आफ्नो ब्रान्ड वा उत्पादनको ट्रेडमार्क तथा बौद्धिक सम्पत्ति संरक्षणसम्बन्धी जानकारी BIRATBAZAAR BDS Connect को Legal & Trademark Registration क्षेत्रबाट लिन सकिनेछ।",
            en: "Information shared during public showcases or Pitch Day is not confidential—present only what you are comfortable sharing publicly. Guidance on trademarks and IP protection is available at the Legal & Trademark Registration zone in BIRATBAZAAR BDS Connect.",
          },
        },
      ],
    },
    {
      id: "q-3-11",
      code: { ne: "प्र. 3.11", en: "Q 3.11" },
      question: {
        ne: "आवेदन नदिएका आगन्तुकले पेभिलियनमा के गर्न सक्छन्?",
        en: "What can walk-in visitors who didn't apply do at the pavilion?",
      },
      blocks: [
        {
          type: "list",
          title: { ne: "पेभिलियन सबै आगन्तुकका लागि खुला हुनेछ। आवेदन नदिएका आगन्तुकले पनि:", en: "The pavilion is open to all visitors, who can:" },
          items: [
            { ne: "Maker Space मा विद्यार्थीले बनाएका नमुना हेर्न सक्छन्।", en: "View student prototypes at Maker Space." },
            { ne: "Design Studio का खुला सत्र र Pitch Day अवलोकन गर्न सक्छन्।", en: "Observe open Design Studio sessions and Pitch Day." },
            { ne: "Growth Space का उद्यमको प्रदर्शनी हेर्न र उनीहरूसँग सिधै कुरा गर्न सक्छन्।", en: "Explore Growth Space showcases and speak directly with SGB founders." },
            { ne: "BIC सूचना तथा मेन्टर डेस्कमा आफ्नो विचारबारे छोटो सल्लाह लिन र BIC का आगामी कार्यक्रममा रुचि दर्ता गर्न सक्छन्।", en: "Get quick feedback at the BIC Info & Mentor Desk and register interest for future BIC cohorts." },
          ],
        },
        {
          type: "paragraph",
          text: {
            ne: "पेभिलियनको दैनिक कार्यक्रम तालिका प्रवेशद्वारमा र एक्स्पोको वेबसाइटमा राखिनेछ।",
            en: "Daily pavilion schedules will be posted at the entrance and on the Expo website.",
          },
        },
      ],
    },
    {
      id: "q-3-12",
      code: { ne: "प्र. 3.12", en: "Q 3.12" },
      question: {
        ne: "मेन्टर र लगानीकर्ता को हुनेछन्?",
        en: "Who will be the mentors and investors?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "मेन्टरमा BIC का मेन्टर सञ्जाल, उद्योग संगठनका सदस्य उद्योगी, शैक्षिक संस्थाका विज्ञ तथा सम्बन्धित क्षेत्रका सेवा प्रदायक हुनेछन्। लगानीकर्तातर्फ बैङ्क तथा वित्तीय संस्था, एन्जेल लगानीकर्ता तथा साझेदारीमा रुचि राख्ने उद्योगसँग समन्वय भइरहेको छ।",
            en: "Mentors include the BIC mentor network, CIM member industrialists, academic experts, and domain service providers. On the investor side, banks/financial institutions, angel investors, and strategic corporate partners are being coordinated.",
          },
        },
      ],
    },
    {
      id: "q-3-13",
      code: { ne: "प्र. 3.13", en: "Q 3.13" },
      question: {
        ne: "स्टार्टअपले एक्स्पोबाट वास्तविक लाभ कसरी पाउँछ?",
        en: "How do startups gain real value from the Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "स्टार्टअपले आफ्नो विचार, नमुना उत्पादन वा व्यवसाय प्रस्तुत गर्ने, ग्राहकबाट प्रतिक्रिया लिने, ब्रान्ड प्रवर्द्धन गर्ने, बजार तथा साझेदार खोज्ने र लगानीकर्ता समक्ष आफ्नो व्यवसाय प्रस्तुत गर्ने अवसर पाउँछ। साथै BIRATBAZAAR BDS Connect मार्फत दर्ता, ट्रेडमार्क, ब्रान्डिङ तथा गुणस्तरसम्बन्धी सेवा प्रदायकसँग एकै ठाउँमा सम्पर्क गर्न सक्छ।",
            en: "Startups can showcase prototypes or ventures, gather customer feedback, build brand visibility, find buyers/partners, pitch to investors, and access registration, trademark, branding, and quality services at BIRATBAZAAR BDS Connect.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "Maker Space, Design Studio र Growth Space ले विचारदेखि व्यवसाय विस्तारसम्मका फरक-फरक चरणलाई सहयोग गर्नेछन्, र एक्स्पोपछि BIC ले निरन्तरता दिनेछ।",
            en: "Maker Space, Design Studio, and Growth Space support each stage from ideation to scaling, followed by ongoing BIC support after the Expo.",
          },
        },
      ],
    },
    {
      id: "q-3-14",
      code: { ne: "प्र. 3.14", en: "Q 3.14" },
      question: {
        ne: "एक्स्पोमा लगानी सम्झौता नै हुन्छ?",
        en: "Will investment deals actually be signed at the Expo?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पोले लगानीका अवसर, सम्भावित परियोजना र लगानीकर्तालाई एउटै प्लेटफर्ममा ल्याउनेछ। यसले लगानीसम्बन्धी छलफल, प्रारम्भिक सम्पर्क र सम्भावित साझेदारीको आधार तयार गर्छ।",
            en: "The Expo brings investment-ready projects and investors onto a single platform to spark investment discussions, initial contacts, and partnership groundwork.",
          },
        },
        {
          type: "note",
          variant: "info",
          label: { ne: "नोट", en: "Note" },
          text: {
            ne: "प्रत्येक सम्पर्क लगानी सम्झौतामा परिणत हुन्छ भन्ने ग्यारेन्टी हुँदैन। वास्तविक लगानी परियोजनाको सम्भाव्यता, लगानीकर्ताको मूल्याङ्कन र आपसी सहमतिमा निर्भर हुन्छ। एक्स्पोमा भएका सम्पर्कलाई BIC ले एक्स्पोपछि पनि अनुगमन (Follow-up) गर्नेछ।",
            en: "Not every introduction guarantees an immediate investment deal; actual funding depends on project viability, investor due diligence, and mutual agreement. BIC will actively follow up on leads after the Expo.",
          },
        },
      ],
    },
    {
      id: "q-3-15",
      code: { ne: "प्र. 3.15", en: "Q 3.15" },
      question: {
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
        en: "Who should I contact for more details?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "कार्यक्रम व्यवस्थापक दीक्षा खड्का (९८६९८१२०५८) लाई सम्पर्क राख्न सकिनेछ।",
            en: "You can contact Program Manager Diksha Khadka at 9869812058.",
          },
        },
        {
          type: "links",
          items: [
            {
              label: { ne: "दीक्षा खड्का (कार्यक्रम व्यवस्थापक)", en: "Diksha Khadka (Program Manager)" },
              value: "9869812058",
              href: "tel:9869812058",
            },
          ],
        },
      ],
    },
  ],
};

export const PART_4_SECTION: FaqSection = {
  id: "part-4",
  partLabel: { ne: "भाग ४", en: "Part 4" },
  partNumber: "4",
  title: {
    ne: "BIRATBAZAAR BDS Connect",
    en: "BIRATBAZAAR BDS Connect",
  },
  audience: {
    ne: "मुख्य पाठक: साना तथा मझौला उद्योग, महिला उद्यमी, सेवा प्रदायक · प्र. 4.1 – 4.12",
    en: "Primary Readers: SMEs, Women Entrepreneurs, Service Providers · Q 4.1 – 4.12",
  },
  tagline: {
    ne: "Nepal's First B2B Marketplace · One Roof for Every Business Service · Business · Service · Solution · Growth",
    en: "Nepal's First B2B Marketplace · One Roof for Every Business Service · Business · Service · Solution · Growth",
  },
  accent: "emerald",
  relatedHref: "/bds-connect",
  relatedLabel: { ne: "BDS Connect पेज हेर्नुहोस्", en: "Visit BDS Connect Page" },
  questions: [
    {
      id: "q-4-1",
      code: { ne: "प्र. 4.1", en: "Q 4.1" },
      question: {
        ne: "BIRATBAZAAR BDS Connect भनेको के हो?",
        en: "What is BIRATBAZAAR BDS Connect?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "BIRATBAZAAR BDS Connect व्यवसाय सञ्चालन तथा विस्तारका क्रममा आवश्यक पर्ने विभिन्न व्यावसायिक सेवा प्रदायक र उद्यमीलाई एउटै ठाउँमा जोड्ने पेभिलियन हो। यसको मूल नारा “One Roof for Every Business Service” हो।",
            en: "BIRATBAZAAR BDS Connect is a pavilion uniting entrepreneurs with essential business development service (BDS) providers under the motto “One Roof for Every Business Service”.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "व्यवसाय सुरु गर्दा वा सञ्चालन गर्दा उद्योगी तथा उद्यमीलाई कम्पनी दर्ता, नवीकरण, ट्रेडमार्क, बौद्धिक सम्पत्ति, कानुनी तथा अनुपालन सेवा, उत्पादन डिजाइन, प्याकेजिङ, ब्रान्डिङ, बजार प्रवर्द्धन, ढुवानी तथा आपूर्ति शृङ्खला, गुणस्तर परीक्षण, दक्ष जनशक्ति र सरकारी सेवा जस्ता सेवाको आवश्यकता पर्छ। यी सेवा कहाँ र कसरी पाइन्छन् भन्ने जानकारी नहुँदा धेरै साना व्यवसाय अघि बढ्न सक्दैनन्। यही खाडल पुर्न BIRATBAZAAR BDS Connect स्थापना गर्न लागिएको हो।",
            en: "From registration, trademarks, and compliance to packaging, branding, marketing, logistics, quality testing, HR, and public desks, BDS Connect bridges the information gap that often slows down SMEs.",
          },
        },
      ],
    },
    {
      id: "q-4-2",
      code: { ne: "प्र. 4.2", en: "Q 4.2" },
      question: {
        ne: "BiratBazaar हब के हो?",
        en: "What is the BiratBazaar Hub?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "BiratBazaar हब पेभिलियनको केन्द्रमा रहने सूचना तथा बजार सम्पर्क थलो हो। यसमा तीनवटा KIOSK र ठूलो स्क्रिन रहनेछन्:",
            en: "The BiratBazaar Hub sits at the center of the pavilion as an information and market-linkage center featuring 3 kiosks and a large digital screen:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "Kiosk", en: "Kiosk" },
            { ne: "के गर्न सकिन्छ", en: "What You Can Do" },
          ],
          rows: [
            [
              { ne: "Biratbazaar.com (B2B)", en: "Biratbazaar.com (B2B)" },
              { ne: "उत्पादक, आपूर्तिकर्ता, खरिदकर्ता र वितरकलाई जोड्ने अनलाइन व्यापारिक प्लेटफर्ममा व्यवसाय सूचीकृत गर्ने र सम्भावित साझेदार खोज्ने", en: "List your business and discover buyers, suppliers, and distributors on the B2B marketplace" },
            ],
            [
              { ne: "Jobbriz", en: "Jobbriz" },
              { ne: "रोजगारदाता र रोजगारी खोजिरहेका युवालाई जोड्ने श्रम बजार सम्पर्क स्थल", en: "Labor-market hub linking hiring employers with job-seeking youth" },
            ],
            [
              { ne: "मेरो देश मेरो उत्पादन", en: "Mero Desh Mero Utpadan" },
              { ne: "स्वदेशी उत्पादनको पहिचान तथा प्रवर्द्धन, र उत्पादनमा लोगो प्रयोगसम्बन्धी जानकारी", en: "Promotion of domestic products and guidance on using the Mero Desh Mero Utpadan logo" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-4-3",
      code: { ne: "प्र. 4.3", en: "Q 4.3" },
      question: {
        ne: "पेभिलियनमा कुन-कुन सेवा क्षेत्र रहनेछन्?",
        en: "Which service zones are inside the pavilion?",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { ne: "नं.", en: "No." },
            { ne: "सेवा जोन", en: "Service Zone" },
            { ne: "सेवा", en: "Services Offered" },
            { ne: "कसलाई उपयोगी", en: "Useful For" },
          ],
          rows: [
            [
              { ne: "1", en: "1" },
              { ne: "Branding & Social Media", en: "Branding & Social Media" },
              { ne: "लोगो डिजाइन, ब्रान्डिङ र सामाजिक सञ्जाल प्रयोगसम्बन्धी कोचिङ", en: "Logo design, branding, and social media coaching" },
              { ne: "उत्पादनको पहिचान बनाउन चाहने व्यवसाय", en: "Businesses building brand identity" },
            ],
            [
              { ne: "2", en: "2" },
              { ne: "Marketing", en: "Marketing" },
              { ne: "बजार पहुँच, खरिदकर्तासँग सम्पर्क र बिक्री प्रवर्द्धन", en: "Market access, buyer linkage, and sales promotion" },
              { ne: "बिक्री र बजार बढाउन चाहने व्यवसाय", en: "Businesses expanding sales & markets" },
            ],
            [
              { ne: "3", en: "3" },
              { ne: "Legal & Trademark Registration", en: "Legal & Trademark Registration" },
              { ne: "कानुनी सल्लाह, ट्रेडमार्क प्रक्रिया र फारम भर्न सहयोग", en: "Legal advice, trademark process & form filling" },
              { ne: "आफ्नो ब्रान्ड वा विचार सुरक्षित गर्न चाहने उद्यमी तथा स्टार्टअप", en: "Founders & startups protecting brands/IP" },
            ],
            [
              { ne: "4", en: "4" },
              { ne: "CIM Business Clinic", en: "CIM Business Clinic" },
              { ne: "Business Health Check-up (प्रतिवेदन बुथमै तुरुन्तै), ऐन-नियम सङ्ग्रह (Legislative Repository), व्यावसायिक समस्या दर्ता", en: "Instant Business Health Check-up report, Legislative Repository, Issue Registration" },
              { ne: "व्यवसायको अवस्था बुझ्न वा कुनै अड्चन समाधान गर्न चाहने जोसुकै", en: "Any business diagnosing health or regulatory hurdles" },
            ],
            [
              { ne: "5", en: "5" },
              { ne: "Quality Standardization & Certification (Q-HSEF)", en: "Quality Standardization & Certification (Q-HSEF)" },
              { ne: "गुणस्तर, स्वास्थ्य, सुरक्षा तथा वातावरणीय मापदण्ड र प्रमाणीकरण", en: "Quality, health, safety & environment standards & certification" },
              { ne: "निर्यात, ठूला खरिदकर्ता वा प्रमाणीकरणको तयारी गरिरहेका उद्योग", en: "Industries preparing for export, bulk buyers, or certification" },
            ],
            [
              { ne: "6", en: "6" },
              { ne: "HR Solutions", en: "HR Solutions" },
              { ne: "HR सफ्टवेयर, श्रम अडिट, कर्मचारी भर्ना र आउटसोर्सिङ", en: "HR software, labor audit, recruitment & outsourcing" },
              { ne: "दक्ष जनशक्ति खोजिरहेका वा श्रम अनुपालन सुधार गर्न चाहने उद्योग", en: "Industries hiring talent or improving labor compliance" },
            ],
            [
              { ne: "7", en: "7" },
              { ne: "Transport & Logistics", en: "Transport & Logistics" },
              { ne: "ढुवानी, भण्डारण र डेलिभरी समाधान", en: "Transport, warehousing & delivery solutions" },
              { ne: "उत्पादन वितरण र आपूर्ति सुधार गर्न चाहने व्यवसाय", en: "Businesses optimizing distribution & supply chain" },
            ],
            [
              { ne: "8", en: "8" },
              { ne: "Public Support Services", en: "Public Support Services" },
              { ne: "DFTQC लगायतका सरकारी तथा सार्वजनिक सेवा डेस्क", en: "Government & public service desks including DFTQC" },
              { ne: "सरकारी दर्ता, अनुमति वा खाद्य गुणस्तरसम्बन्धी काम भएका व्यवसाय", en: "Businesses needing permits, registration, or food quality clearance" },
            ],
            [
              { ne: "9", en: "9" },
              { ne: "BDS Providers open zone", en: "BDS Providers Open Zone" },
              { ne: "बुककिपिङ, प्याकेजिङ, निर्यात, वित्त तथा अन्य सेवा (दिनअनुसार फरक प्रदायक)", en: "Bookkeeping, packaging, export, finance & more (rotating daily providers)" },
              { ne: "आवश्यकताअनुसार सबै व्यवसाय", en: "All businesses based on specific needs" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-4-4",
      code: { ne: "प्र. 4.4", en: "Q 4.4" },
      question: {
        ne: "CIM Business Clinic र Business Health Check-up के हो?",
        en: "What are CIM Business Clinic and Business Health Check-up?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "CIM Business Clinic उद्योग संगठन, मोरङले सञ्चालन गर्ने परामर्श क्षेत्र हो। यहाँ तीनवटा सेवा उपलब्ध हुनेछन्:",
            en: "CIM Business Clinic is an advisory desk run by Chamber of Industries Morang offering three services:",
          },
        },
        {
          type: "table",
          headers: [
            { ne: "सेवा", en: "Service" },
            { ne: "के हो", en: "What It Is" },
          ],
          rows: [
            [
              { ne: "Business Health Check-up", en: "Business Health Check-up" },
              {
                ne: "वित्त, बजार, सञ्चालन, कानुनी अनुपालन र व्यवस्थापनसम्बन्धी छोटो प्रश्नावलीमार्फत व्यवसायको अवस्था मूल्याङ्कन गरिन्छ। प्रतिवेदन बुथमै तुरुन्तै उपलब्ध गराइन्छ। यसमा व्यवसायीले आफ्नो बलियो पक्ष, सुधार गर्नुपर्ने क्षेत्र र अर्को कदमबारे सुझाव पाउँछन्, र सुधारका लागि पेभिलियनकै सम्बन्धित जोनमा पठाइन्छ।",
                en: "Quick assessment across finance, market, operations, compliance & management with an instant on-booth report showing strengths, gaps, and referrals to the right pavilion zones.",
              },
            ],
            [
              { ne: "Legislative Repository", en: "Legislative Repository" },
              { ne: "व्यवसायसँग सम्बन्धित ऐन, नियम, निर्देशिका तथा सरकारी प्रक्रियाको सजिलो सङ्ग्रह", en: "Easy-to-navigate repository of business laws, rules, directives & government procedures" },
            ],
            [
              { ne: "Problem & Issue Registration", en: "Problem & Issue Registration" },
              { ne: "व्यवसायीले भोगिरहेका प्रशासनिक, कानुनी वा नीतिगत समस्या दर्ता गर्ने ठाउँ", en: "Desk to formally register administrative, legal, or policy bottlenecks" },
            ],
          ],
        },
      ],
    },
    {
      id: "q-4-5",
      code: { ne: "प्र. 4.5", en: "Q 4.5" },
      question: {
        ne: "Business Clinic मा दर्ता गरेको समस्याको के हुन्छ?",
        en: "What happens to an issue registered at the Business Clinic?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "समस्या दर्ता गर्ने व्यवसायीले Business Clinic मै Business Health Check-up पनि गराउन सक्छन्। प्रतिवेदन बुथमै तुरुन्तै उपलब्ध गराइन्छ; यसले समस्याको जरो कुन क्षेत्रमा छ भन्ने देखाउँछ, र त्यसैको आधारमा व्यवसायीलाई पेभिलियनको सम्बन्धित जोन वा सेवा प्रदायककहाँ पठाइन्छ।",
            en: "Businesses registering an issue can immediately take a Business Health Check-up to pinpoint the root cause and be routed to the relevant service zone.",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "दर्ता भएका व्यावसायिक समस्यालाई सम्बन्धित सेवा प्रदायकसँग जोडेर समाधान खोजिनेछ। नीतिगत तथा कानुनी प्रकृतिका साझा समस्यालाई उद्योग संगठन, मोरङले सङ्कलन र विश्लेषण गरी Birat Business Summit तथा सम्बन्धित सरकारी निकायसँगको नीतिगत संवादमा उठाउनेछ। यसरी व्यक्तिगत समस्या नीतिगत पैरवीको आधार बन्छ।",
            en: "Common legal or policy issues are compiled and analyzed by CIM to be raised during Birat Business Summit and policy dialogues with government agencies—turning individual pain points into policy advocacy.",
          },
        },
      ],
    },
    {
      id: "q-4-6",
      code: { ne: "प्र. 4.6", en: "Q 4.6" },
      question: {
        ne: "BIRATBAZAAR BDS Connect कसका लागि हो?",
        en: "Who is BIRATBAZAAR BDS Connect for?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "सेवा लिनेका लागि: साना तथा मझौला उद्योग, घरेलु तथा साना व्यवसाय, कृषि तथा खाद्य प्रशोधन उद्यम, महिला उद्यमी, स्टार्टअप, उत्पादनको प्याकेजिङ तथा ब्रान्डिङ सुधार गर्न चाहने व्यवसाय, निर्यातको तयारी गरिरहेका उद्योग तथा गुणस्तर परीक्षण र प्रमाणीकरण सेवा खोजिरहेका उद्यमी। महिला उद्यमीलाई विशेष प्राथमिकता दिइनेछ, र BIC को SGB Accelerator मा सहभागी व्यवसायलाई पनि यहाँ जोडिनेछ। सहभागीमध्ये ६०% महिला तथा युवा हुने लक्ष्य छ (प्र. 4.11)।",
            en: "For Service Seekers: SMEs, cottage/micro businesses, agro & food processors, women entrepreneurs, startups, and businesses improving packaging, branding, certification, or export readiness—with priority for women entrepreneurs (60% women & youth target, Q 4.11).",
          },
        },
        {
          type: "paragraph",
          text: {
            ne: "सेवा दिनेका लागि: व्यवसाय परामर्शदाता, कानुनी तथा कर्पोरेट सेवा प्रदायक, डिजाइन तथा ब्रान्डिङ संस्था, परीक्षण प्रयोगशाला, ऊर्जा तथा सुरक्षा विशेषज्ञ, जनशक्ति सेवा प्रदायक, ढुवानी तथा डिजिटल सेवा प्रदायकले सेवा प्रदायकका रूपमा सहभागिता जनाउन सक्नेछन्।",
            en: "For Service Providers: Business consultants, legal/corporate firms, design & branding agencies, testing labs, energy/safety specialists, HR agencies, logistics, and digital service providers.",
          },
        },
      ],
    },
    {
      id: "q-4-7",
      code: { ne: "प्र. 4.7", en: "Q 4.7" },
      question: {
        ne: "BDS Connect मा कसरी सेवा लिन सकिन्छ?",
        en: "How can I access services at BDS Connect?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "सेवा लिन अग्रिम दर्ता आवश्यक छैन। प्रवेशद्वारको सहायता डेस्कमा आफ्नो आवश्यकता बताएपछि सम्बन्धित क्षेत्रमा पठाइनेछ। लामो परामर्शका लागि वेबसाइटबाट अग्रिम समय बुक गर्न सकिनेछ। पेभिलियन घुम्ने क्रम यस्तो हुनेछ:",
            en: "No prior registration is needed for walk-in assistance (though longer consultations can be pre-booked online). Typical pavilion flow:",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            { ne: "प्रवेशद्वारको सहायता डेस्कमा आवश्यकता बताउने।", en: "Share your business need at the entrance Help Desk." },
            { ne: "BiratBazaar हबमा B2B, रोजगारी तथा स्वदेशी उत्पादनसम्बन्धी जानकारी लिने।", en: "Explore B2B, Jobbriz, and Mero Desh Mero Utpadan at the BiratBazaar Hub." },
            { ne: "Branding & Social Media, Marketing र Legal & Trademark Registration हुँदै CIM Business Clinic मा Health Check-up गरी प्रतिवेदन तुरुन्तै लिने वा समस्या दर्ता गर्ने।", en: "Visit Branding, Marketing, and Legal & Trademark zones, then take an instant Business Health Check-up or register issues at CIM Business Clinic." },
            { ne: "Quality Standardization & Certification (Q-HSEF), HR Solutions, Transport & Logistics, Public Support Services र BDS Providers open zone मा आवश्यक सेवा प्रदायकसँग भेट्ने।", en: "Meet specialized providers in Q-HSEF, HR Solutions, Transport & Logistics, Public Support Services, and the BDS Providers Open Zone." },
          ],
        },
      ],
    },
    {
      id: "q-4-8",
      code: { ne: "प्र. 4.8", en: "Q 4.8" },
      question: {
        ne: "सेवा लिन शुल्क लाग्छ?",
        en: "Is there any fee for the services?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "एक्स्पो अवधिभर पेभिलियनमा दिइने जानकारी, Business Health Check-up र प्रारम्भिक परामर्श निःशुल्क हुनेछ। एक्स्पोपछि लिइने दर्ता, प्रमाणीकरण, डिजाइन वा अन्य पूर्ण सेवाको शुल्क सम्बन्धित सेवा प्रदायकले तोकेअनुसार हुनेछ।",
            en: "During the Expo, information, Business Health Check-ups, and initial consultations at the pavilion are free. Post-Expo full services (registration, certification, design, etc.) are priced per the respective provider's terms.",
          },
        },
      ],
    },
    {
      id: "q-4-9",
      code: { ne: "प्र. 4.9", en: "Q 4.9" },
      question: {
        ne: "सेवा लिन आउँदा के लिएर आउने?",
        en: "What should I bring when coming for consultation?",
      },
      blocks: [
        {
          type: "list",
          title: { ne: "परामर्शलाई उपयोगी बनाउन सम्भव भएसम्म यी लिएर आउनुहोस्:", en: "To get the most out of your consultation, bring if possible:" },
          items: [
            { ne: "व्यवसाय दर्ता प्रमाणपत्र र PAN/VAT प्रमाणपत्र (वा त्यसको फोटो)", en: "Business registration and PAN/VAT certificate (or photo)" },
            { ne: "उत्पादनको नमुना, लेबल वा प्याकेजिङ", en: "Product samples, labels, or packaging" },
            { ne: "ट्रेडमार्क दर्ता गर्न चाहेमा लोगो वा ब्रान्डको नाम", en: "Logo or brand name (if seeking trademark registration)" },
            { ne: "पछिल्लो वर्षको बिक्री तथा खर्चको मोटामोटी विवरण", en: "Approximate past-year sales and expense figures" },
            { ne: "आफूले भोगिरहेको समस्याको छोटो लिखित विवरण", en: "Short written summary of the challenge you are facing" },
          ],
        },
      ],
    },
    {
      id: "q-4-10",
      code: { ne: "प्र. 4.10", en: "Q 4.10" },
      question: {
        ne: "एक्स्पोपछि पनि BDS सहयोग पाइन्छ?",
        en: "Is BDS support available after the Expo too?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "पाइन्छ। एक्स्पोमा भएका सम्पर्क र दर्ता भएका समस्यालाई उद्योग संगठन, मोरङले अनुगमन गर्नेछ। Business Clinic मा आएका व्यवसायीले पछि पनि उद्योग संगठनमार्फत परामर्श लिन सक्नेछन्। सम्भावनायुक्त उद्यमलाई Biratnagar Incubation Center का कार्यक्रममा जोडिनेछ, र BiratBazaar प्लेटफर्ममार्फत B2B सम्पर्क निरन्तर रहनेछ।",
            en: "Yes. CIM will follow up on contacts and registered issues after the Expo, continue advisory support for Business Clinic visitors, link promising ventures to BIC, and maintain ongoing B2B connections via BiratBazaar.",
          },
        },
      ],
    },
    {
      id: "q-4-11",
      code: { ne: "प्र. 4.11", en: "Q 4.11" },
      question: {
        ne: "BDS Connect ले कस्ता लक्ष्य राखेको छ?",
        en: "What targets has BDS Connect set?",
      },
      blocks: [
        {
          type: "table",
          caption: { ne: "आयोजकले राखेका लक्ष्य (एक्स्पो र त्यसपछि):", en: "Organizer targets (Expo & beyond):" },
          headers: [
            { ne: "विवरण", en: "Target Metric" },
            { ne: "लक्ष्य सङ्ख्या", en: "Target" },
          ],
          rows: [
            [{ ne: "Business Clinic मार्फत सेवा पाउने साना तथा मझौला उद्यम", en: "SMEs served through Business Clinic" }, { ne: "500", en: "500" }],
            [{ ne: "BiratBazaar मा सूचीकृत साना तथा मझौला उद्यम", en: "SMEs listed on BiratBazaar" }, { ne: "1,000", en: "1,000" }],
            [{ ne: "महिला तथा युवा सहभागीको अंश", en: "Women & youth participant share" }, { ne: "60%", en: "60%" }],
            [{ ne: "आफ्नो व्यवसाय सुधार गर्ने साना तथा मझौला उद्यम", en: "SMEs measurably improving their business" }, { ne: "250", en: "250" }],
          ],
        },
      ],
    },
    {
      id: "q-4-12",
      code: { ne: "प्र. 4.12", en: "Q 4.12" },
      question: {
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
        en: "Who should I contact for further details?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            ne: "कार्यक्रम व्यवस्थापक दीक्षा खड्का (9869812058) वा कार्यक्रम संयोजक सन्दीप चौधरी (9828015958) लाई सम्पर्क राख्न सकिनेछ।",
            en: "Contact Program Manager Diksha Khadka (9869812058) or Program Coordinator Sandeep Chaudhary (9828015958).",
          },
        },
        {
          type: "links",
          items: [
            {
              label: { ne: "दीक्षा खड्का (कार्यक्रम व्यवस्थापक)", en: "Diksha Khadka (Program Manager)" },
              value: "9869812058",
              href: "tel:9869812058",
            },
            {
              label: { ne: "सन्दीप चौधरी (कार्यक्रम संयोजक)", en: "Sandeep Chaudhary (Program Coordinator)" },
              value: "9828015958",
              href: "tel:9828015958",
            },
          ],
        },
      ],
    },
  ],
};
