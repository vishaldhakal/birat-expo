import { FaqSectionMeta } from "./types";

export const PART_2_LEARN_AND_WORK: FaqSectionMeta = {
  slug: "learn-and-work",
  partNumber: "2",
  partLabel: { en: "Part 2", ne: "भाग २" },
  title: {
    en: "Learn and Work Platform",
    ne: "Learn and Work Platform",
  },
  subtitle: {
    en: "Learn for the Future · Career Information and Skill Development Hub — 10 Zones, One Pavilion: Explore → Experience → Learn → Connect",
    ne: "Learn for the Future · Career Information and Skill Development Hub — दस जोन, एउटै पेभिलियन: Explore → Experience → Learn → Connect",
  },
  audience: {
    en: "Primary Readers: Students, Parents, Schools/Colleges, Job-Seeking Youth, Training Providers",
    ne: "मुख्य पाठक: विद्यार्थी, अभिभावक, विद्यालय/कलेज, रोजगारी खोज्ने युवा, तालिम प्रदायक",
  },
  accent: "amber",
  personas: ["all", "student", "jobseeker"],
  relatedPage: {
    label: { en: "Visit Learn & Work Platform Page", ne: "Learn & Work प्लेटफर्म हेर्नुहोस्" },
    href: "/learn-and-work",
  },
  previewImage: {
    src: "/learn-and-work/hub-plan.jpg",
    alt: {
      en: "Learn and Work Platform 10-Zone Pavilion Layout",
      ne: "Learn and Work Platform १० जोन पेभिलियन लेआउट",
    },
  },
  questions: [
    {
      id: "2.1",
      question: {
        en: "What is the Learn and Work Platform?",
        ne: "Learn and Work Platform के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Learn and Work Platform is a learning and career exposure hub that connects students and youth with future education, career, skill, and employment opportunities.",
            ne: "Learn and Work Platform विद्यार्थी तथा युवालाई भविष्यको शिक्षा, करियर, सिप र रोजगारीका सम्भावनासँग जोड्ने सिकाइ तथा करियर एक्सपोजर प्लेटफर्म हो।",
          },
          {
            en: "Our goal is not just to tell students what to do after graduation — it is to let them directly see and experience what skills industries need, which sectors have job opportunities, and what new professions and businesses may emerge in the future. The platform covers two pillars:",
            ne: "हाम्रो उद्देश्य विद्यार्थीलाई पढाइपछि के गर्ने भन्ने जानकारी दिनुमात्र होइन। उद्योग तथा व्यवसायमा कस्ता सिप आवश्यक छन्, कुन क्षेत्रमा रोजगारीका अवसर छन् र भविष्यमा कस्ता नयाँ पेसा तथा व्यवसाय विकसित हुन सक्छन् भन्ने कुरा प्रत्यक्ष देखाउनु तथा अनुभव गराउनु पनि हो। यस प्लेटफर्ममा दुई पक्ष समेटिन्छन्:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Pillar", ne: "पक्ष" },
              { en: "What Happens", ne: "के हुन्छ" },
            ],
            rows: [
              [
                { en: "Career Discovery & Industry Exposure", ne: "Career Discovery र Industry Exposure" },
                {
                  en: "Direct interaction with career counselors; hands-on skill experience in areas of interest; insights into real industrial workplaces; CIM member industries' Member Space (Q 2.3)",
                  ne: "करियर काउन्सिलरसँग प्रत्यक्ष संवाद; रुचि अनुसार सम्भावित करियर क्षेत्रमा प्रत्यक्ष सिप अनुभव; उद्योग र व्यवसायको वास्तविक कार्यक्षेत्रबारे जानकारी; उद्योग संगठनका सदस्य उद्योगको Member Space (प्र. 2.3)",
                },
              ],
              [
                { en: "Skill Development & Live Training", ne: "Skill Development र Live Training" },
                {
                  en: "Live skill demonstrations and basic practical hands-on sessions across eight vocational and industrial zones with training providers, experts, and industry representatives",
                  ne: "तालिम प्रदायक संस्था, विज्ञ र व्यावसायिक क्षेत्रका प्रतिनिधिको सहभागितामा आठवटा व्यावसायिक तथा औद्योगिक क्षेत्रका विशेष जोनमा प्रत्यक्ष सिप प्रदर्शन र आधारभूत प्रयोगात्मक अभ्यास",
                },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "This enables students to discover their interests, experience real skills, and make informed decisions about their future education and career paths.",
            ne: "यसरी विद्यार्थीले आफ्नो रुचि पहिचान गर्ने, सिपको अनुभव लिने र भविष्यको शिक्षा तथा करियरबारे सूचित निर्णय गर्ने अवसर प्राप्त गर्नेछन्।",
          },
        ],
      },
    },
    {
      id: "2.2",
      question: {
        en: "Which zones will be in the Learn and Work Platform?",
        ne: "Learn and Work Platform मा कुन-कुन जोन रहनेछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "The pavilion features 10 zones in total: 2 guidance/showcase zones and 8 skill & training zones (numbered per the pavilion layout), delivering live demonstrations, practical hands-on activities, and informative sessions with training providers and industry experts:",
            ne: "पेभिलियनमा जम्मा दस जोन छन्: दुई मार्गदर्शन/प्रदर्शन जोन र आठ सिप तथा तालिम जोन। जोन नम्बर पेभिलियनको लेआउटअनुसार हो। यी जोनमा तालिम प्रदायक संस्था, सम्बन्धित विज्ञ तथा व्यावसायिक क्षेत्रका प्रतिनिधिको सहभागितामा प्रत्यक्ष प्रदर्शन, प्रयोगात्मक अभ्यास र जानकारीमूलक गतिविधि सञ्चालन गर्ने लक्ष्य छ:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "No.", ne: "नं." },
              { en: "Zone", ne: "जोन" },
              { en: "What Happens", ne: "के हुन्छ" },
            ],
            rows: [
              [
                { en: "1", ne: "1" },
                { en: "Career Planning Zone", ne: "Career Planning Zone" },
                {
                  en: '“What do I choose?” aptitude test and career report; direct dialogue with career counselors',
                  ne: "“What do I choose?” परीक्षण र करियर रिपोर्ट; करियर काउन्सिलरसँग प्रत्यक्ष संवाद",
                },
              ],
              [
                { en: "2", ne: "2" },
                { en: "CIM Member Space Zone", ne: "CIM Member Space Zone" },
                {
                  en: "Member industries' products, services, technology & job prospects; ‘Mero Desh Mero Utpadan’ & career showcase",
                  ne: "सदस्य उद्योगका उत्पादन, सेवा, प्रविधि र रोजगारीका सम्भावना; ‘मेरो देश मेरो उत्पादन’ र करियर प्रदर्शन",
                },
              ],
              [
                { en: "3", ne: "3" },
                { en: "Health & Emergency Care", ne: "Health & Emergency Care" },
                {
                  en: "First aid, CPR, and choking response; healthcare skills & careers",
                  ne: "प्राथमिक उपचार (First aid), CPR र निसास्सिँदा गरिने उद्धार; स्वास्थ्यसेवा तथा सम्बन्धित सिप र करियर",
                },
              ],
              [
                { en: "4", ne: "4" },
                { en: "Industry & Automation", ne: "Industry & Automation" },
                {
                  en: "CNC, Injection moulding, PLC; automation, machinery & production tech",
                  ne: "CNC, Injection moulding, PLC; स्वचालन, मेसिन तथा उत्पादन प्रविधि",
                },
              ],
              [
                { en: "5", ne: "5" },
                { en: "ICT & Smart Technology", ne: "ICT & Smart Technology" },
                {
                  en: "IoT, electronics & smart systems; practical IT skill applications",
                  ne: "IoT, इलेक्ट्रोनिक्स र स्मार्ट सिस्टम; सूचना प्रविधि सिपको व्यावहारिक प्रयोग",
                },
              ],
              [
                { en: "6", ne: "6" },
                { en: "Beauty & Wellness", ne: "Beauty & Wellness" },
                {
                  en: "Makeup, nail art, beauty, personal care, and wellness skills",
                  ne: "मेकअप, नेल आर्ट, सौन्दर्य, व्यक्तिगत हेरचाह र वेलनेस सिप",
                },
              ],
              [
                { en: "7", ne: "7" },
                { en: "Agriculture & Urban Farming", ne: "Agriculture & Urban Farming" },
                {
                  en: "Hydroponics, rooftop farming (kausi kheti), nursery; modern agri-tech & commercial farming",
                  ne: "हाइड्रोपोनिक्स, कौसी खेती, नर्सरी; आधुनिक कृषि प्रविधि र व्यावसायिक कृषि",
                },
              ],
              [
                { en: "8", ne: "8" },
                { en: "Fashion & Textile", ne: "Fashion & Textile" },
                {
                  en: "Fashion design, tailoring, garment manufacturing & creative skills",
                  ne: "फेसन डिजाइन, सिलाइ, गार्मेन्ट निर्माण र सिर्जनात्मक सिप",
                },
              ],
              [
                { en: "9", ne: "9" },
                { en: "Hospitality & Tourism", ne: "Hospitality & Tourism" },
                {
                  en: "Hotel management, tourism, food service, housekeeping & hospitality",
                  ne: "होटल व्यवस्थापन, पर्यटन, खाना तथा खानपान सेवा (food service), हाउसकिपिङ र आतिथ्य सेवा",
                },
              ],
              [
                { en: "10", ne: "10" },
                { en: "Security & Surveillance", ne: "Security & Surveillance" },
                {
                  en: "CCTV, security surveillance systems, networking; setup, configuration & operation",
                  ne: "CCTV, सुरक्षा निगरानी प्रणाली, नेटवर्किङ; सेटअप, कन्फिगरेसन र सञ्चालन",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "2.3",
      question: {
        en: "What is Member Space?",
        ne: "मेम्बर स्पेस (Member Space) भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Member Space is a shared exhibition area presenting the collective industrial identity, products, technology, and career opportunities of CIM member industries. Member industries showcase product samples, services, technologies in use, production processes, and job opportunities.",
            ne: "मेम्बर स्पेस उद्योग संगठन, मोरङका सदस्य उद्योगहरूको सामूहिक औद्योगिक पहिचान, उत्पादन, प्रविधि र सम्भावना प्रस्तुत गर्ने साझा प्रदर्शनी स्थल हो। यहाँ सदस्य उद्योगले आफ्ना उत्पादनका नमुना (Product Samples), सेवा, प्रयोगमा रहेका प्रविधि, उत्पादन प्रक्रिया, रोजगारीका अवसर तथा औद्योगिक पहिचान प्रस्तुत गर्नेछन्।",
          },
          {
            en: "Visitors can see, understand, and experience in one place what industries operate in the Biratnagar–Sunsari industrial corridor, what goods/services they produce, what technologies are deployed, and what skills and qualifications are in demand. Virtual Reality (VR) tours of selected industries will also let visitors interactively experience factory floors, production processes, and machinery.",
            ne: "अवलोकनकर्ताले विराटनगर–सुनसरी औद्योगिक करिडोरमा कस्ता उद्योग सञ्चालनमा छन्, के-कस्ता वस्तु तथा सेवा उत्पादन हुन्छन्, कस्ता प्रविधि प्रयोग भइरहेका छन् र कस्तो सिप, योग्यता तथा दक्षता भएको जनशक्ति आवश्यक पर्छ भन्ने कुरा एकै स्थानमा हेर्न, बुझ्न र अनुभव गर्न सक्नेछन्। केही छनोट गरिएका उद्योगको भर्चुअल रियालिटी (VR) प्रविधिमार्फत भर्चुअल भ्रमण गर्ने व्यवस्था पनि मिलाइएको छ, जसबाट उद्योगको कार्यस्थल, उत्पादन प्रक्रिया र प्रविधिलाई अन्तरक्रियात्मक रूपमा अनुभव गर्न सकिन्छ।",
          },
        ],
        note: {
          en: "Core Purpose: Establish member industries' brand identity, promote local products, expand industry-market linkage, and introduce youth to industrial careers and employment.",
          ne: "मूल उद्देश्य: सदस्य उद्योगको पहिचान स्थापित गर्ने, स्थानीय उत्पादनको प्रवर्द्धन गर्ने, उद्योग र बजारबीच सम्बन्ध विस्तार गर्ने तथा युवा पुस्तालाई औद्योगिक क्षेत्र, रोजगारी र करियरका सम्भावनासँग परिचित गराउने।",
        },
      },
    },
    {
      id: "2.4",
      question: {
        en: "What is Career Tree?",
        ne: "Career Tree भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Career Tree is a creative activity encouraging students to reflect on their future careers and identify their interests and goals. Students write down the profession or field they aspire to work in — doctor, engineer, entrepreneur, scientist, artist, teacher, or any other path — and place it on the Career Tree.",
            ne: "Career Tree विद्यार्थीलाई आफ्नो भविष्यको करियरबारे सोच्न र रुचि तथा लक्ष्य पहिचान गर्न प्रेरित गर्ने सिर्जनात्मक गतिविधि हो। विद्यार्थीले भविष्यमा कुन पेसा वा क्षेत्रमा काम गर्न चाहन्छन् भन्ने कुरा लेखेर Career Tree मा टाँस्नेछन्। कसैले डाक्टर, इन्जिनियर, उद्यमी, वैज्ञानिक, कलाकार, शिक्षक वा अन्य कुनै पेसा रोज्न सक्छन्।",
          },
          {
            en: "This activity inspires students to think about their passions, strengths, and future ambitions while uniting diverse student dreams into one shared symbol.",
            ne: "यस गतिविधिले विद्यार्थीलाई रुचि, क्षमता र भविष्यको लक्ष्यबारे सोच्न प्रोत्साहित गर्छ। साथै विभिन्न विद्यार्थीका सपना र आकाङ्क्षालाई एउटै साझा प्रतीकका रूपमा प्रस्तुत गर्छ।",
          },
        ],
      },
    },
    {
      id: "2.5",
      question: {
        en: "Do students participating in training receive a certificate?",
        ne: "तालिममा सहभागी हुने विद्यार्थीले प्रमाणपत्र पनि पाउँछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Yes! Participants who complete designated training in any of the eight skill zones will receive a certificate. In addition to stating the training area completed, the certificate includes guidance on related academic programs, where and how to study further, potential career paths, and available professions and business opportunities in that field.",
            ne: "पाउँछन्। आठ तालिम क्षेत्रमध्ये कुनै एकमा तोकिएको तालिम पूरा गर्ने सहभागीलाई प्रमाणपत्र प्रदान गरिनेछ। प्रमाणपत्रमा सहभागीले कुन क्षेत्रमा तालिम लिएको हो भन्ने उल्लेख हुनुका साथै सो क्षेत्रसँग सम्बन्धित शैक्षिक अध्ययन, कहाँ र कसरी अध्ययन गर्न सकिन्छ, त्यसबाट विकसित हुन सक्ने करियरका सम्भावना तथा व्यवसाय वा रोजगारीमा उपलब्ध हुन सक्ने पेसा र अवसरबारे जानकारी समेटिनेछ।",
          },
          {
            en: "Its objective is not merely to certify completion, but to guide students on their next academic and professional journey.",
            ne: "यसको उद्देश्य तालिम पूरा गरेको प्रमाण दिनुमात्र नभई विद्यार्थीलाई त्यस क्षेत्रको आगामी शैक्षिक तथा व्यावसायिक यात्राबारे मार्गदर्शन गर्नु हो।",
          },
        ],
        note: {
          en: "This certificate serves as proof of training participation and competency; it is not a substitute for a formal academic degree.",
          ne: "यो प्रमाणपत्र तालिम सहभागिता तथा सक्षमताको प्रमाण हो; औपचारिक शैक्षिक उपाधिको विकल्प होइन।",
        },
      },
    },
    {
      id: "2.6",
      question: {
        en: "Who are the target participants of this platform?",
        ne: "यस प्लेटफर्मका लक्षित सहभागी को हुन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "While the primary focus is students and youth, it is open to anyone interested in learning about careers, skills, and job opportunities:",
            ne: "मुख्य लक्षित समूह विद्यार्थी तथा युवा पुस्ता भए पनि करियर, सिप र रोजगारीका सम्भावनाबारे जानकारी लिन चाहने सबैका लागि यो खुला रहनेछ। मुख्य लक्षित सहभागी:",
          },
        ],
        bullets: [
          { en: "Students from Grades 8 to 12", ne: "कक्षा ८ देखि १२ सम्मका विद्यार्थी" },
          { en: "College and university students", ne: "कलेज तथा विश्वविद्यालयका विद्यार्थी" },
          {
            en: "Graduates actively looking for career opportunities",
            ne: "पढाइ पूरा गरेर करियर खोजिरहेका युवा",
          },
          {
            en: "Individuals aiming to learn skills for employment",
            ne: "सिप सिकेर रोजगारी गर्न चाहने व्यक्ति",
          },
          {
            en: "Youth exploring alternative professions or self-employment",
            ne: "वैकल्पिक पेसा वा स्वरोजगार खोजिरहेका युवा",
          },
          { en: "Parents and teachers", ne: "अभिभावक र शिक्षक" },
          {
            en: "Human Resource (HR) representatives from industries & businesses",
            ne: "उद्योग-व्यवसायका मानव संसाधन प्रतिनिधि",
          },
        ],
        afterParagraphs: [
          {
            en: "Career counseling and hands-on training experiences on this platform are completely FREE.",
            ne: "यस प्लेटफर्ममा करियर परामर्श तथा प्रत्यक्ष तालिम अनुभव निःशुल्क उपलब्ध हुनेछ।",
          },
        ],
      },
    },
    {
      id: "2.7",
      question: {
        en: "What targets has the platform set?",
        ne: "यस प्लेटफर्मले कस्ता लक्ष्य राखेको छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Key targets set by the organizer:",
            ne: "आयोजकले राखेका लक्ष्य:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Metric", ne: "विवरण" },
              { en: "Target", ne: "लक्ष्य सङ्ख्या" },
            ],
            rows: [
              [
                { en: "Total visitors across 10 days (Expo-wide)", ne: "१० दिनमा कुल आगन्तुक (एक्स्पो भर)" },
                { en: "2,50,000+", ne: "२,५०,०००+" },
              ],
              [
                { en: "Participating students", ne: "सहभागी हुने विद्यार्थी" },
                { en: "25,000", ne: "२५,०००" },
              ],
              [
                { en: "Training partner institutions", ne: "तालिम प्रदायक संस्था" },
                { en: "8", ne: "८" },
              ],
              [
                { en: "Days of learning", ne: "सिकाइका दिन" },
                { en: "10", ne: "१०" },
              ],
              [
                { en: "Career & skill zones", ne: "करियर तथा सिप जोन" },
                { en: "10", ne: "१०" },
              ],
              [
                { en: "Walk-in interview days", ne: "Walk-in interview दिन" },
                { en: "2", ne: "२" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "2.8",
      question: {
        en: "How can schools and colleges participate?",
        ne: "विद्यालय तथा कलेजले कसरी सहभागिता जनाउन सक्छन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Schools and colleges can bring student groups for guided Expo visits and career/skill orientation tours. Students arriving in school uniform or in school/college groups enjoy FREE entry up to 2:00 PM.",
            ne: "विद्यालय तथा कलेजले आफ्ना विद्यार्थीलाई समूहमा एक्स्पो अवलोकन तथा करियर र सिपसम्बन्धी विशेष भ्रमणका लागि ल्याउन सक्छन्। विद्यालय पोसाकमा वा विद्यालय/कलेजको समूहमा आउने विद्यार्थीलाई दिउँसो २ बजेसम्म निःशुल्क प्रवेशको व्यवस्था गरिएको छ।",
          },
          {
            en: "Group participation and special program slots can be registered online via the official website:",
            ne: "समूहगत सहभागिता तथा विशेष कार्यक्रमका लागि बिराट एक्स्पोको आधिकारिक वेबसाइटमा उपलब्ध अनलाइन दर्ता प्रक्रियामार्फत आवेदन दिन सकिनेछ:",
          },
        ],
        link: {
          label: {
            en: "Register School/College Visit (biratexpo.cim.org.np/learn-and-work)",
            ne: "अनलाइन दर्ता: biratexpo.cim.org.np/learn-and-work",
          },
          href: "/learn-and-work",
        },
      },
    },
    {
      id: "2.9",
      question: {
        en: "What can job-seeking youth do at the Expo?",
        ne: "रोजगारी खोज्ने युवाले के गर्न सक्छन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Youth can explore career and skill pathways at Learn for the Future, discover job prospects at member industries through Member Space, and directly connect with participating employers. Around 2,000 youth are targeted to be linked with employment opportunities.",
            ne: "युवाले Learn for the Future अन्तर्गत करियर तथा सिपसम्बन्धी जानकारी लिन सक्छन्। सदस्य उद्योगका Member Space मार्फत उद्योग र रोजगारीका सम्भावना बुझ्न सक्छन्। साथै एक्स्पोमा सहभागी उद्योग तथा रोजगारदातासँग सम्पर्क गरी उपलब्ध अवसरबारे जानकारी लिन सक्छन्। करिब २,००० युवालाई रोजगारीका अवसरसँग जोड्ने लक्ष्य राखिएको छ।",
          },
          {
            en: "Two dedicated days of walk-in interviews will be held at the Expo, and the Jobbriz kiosk inside BDS Connect (Part 4) also connects job seekers directly with employers.",
            ne: "एक्स्पोमा दुई दिन walk-in interview को व्यवस्था रहेको छ। BDS Connect को Jobbriz kiosk (भाग ४) ले पनि रोजगारदाता र रोजगारी खोज्ने युवालाई जोड्छ।",
          },
        ],
      },
    },
    {
      id: "2.10",
      question: {
        en: "Who should I contact for further details?",
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
      },
      answer: {
        paragraphs: [
          {
            en: "Contact Sandeep Chaudhary, Skill Development Unit Coordinator, at 9828015958.",
            ne: "सिप विकास इकाइ संयोजक सन्दीप चौधरी (९८२८०१५९५८) लाई सम्पर्क राख्न सकिनेछ।",
          },
        ],
      },
    },
  ],
};

export const PART_3_STARTUP_PAVILION: FaqSectionMeta = {
  slug: "startup-pavilion",
  partNumber: "3",
  partLabel: { en: "Part 3", ne: "भाग ३" },
  title: {
    en: "Startup & Entrepreneurship Pavilion",
    ne: "Startup & Entrepreneurship Pavilion",
  },
  subtitle: {
    en: "Biratnagar Incubation Center (BIC) · Three Rooms, One Pipeline: Curiosity → Capability → Capital",
    ne: "Biratnagar Incubation Center (BIC) · तीन कोठा, एउटै यात्रा: Curiosity → Capability → Capital",
  },
  audience: {
    en: "Primary Readers: Students, Innovators, Startups, Small & Growing Businesses",
    ne: "मुख्य पाठक: विद्यार्थी, नवप्रवर्तक, स्टार्टअप, वृद्धि-उन्मुख व्यवसाय",
  },
  accent: "cyan",
  personas: ["all", "student", "startup", "sme"],
  relatedPage: {
    label: { en: "Visit Startup & Entrepreneurship Pavilion", ne: "Startup & Entrepreneurship पेभिलियन हेर्नुहोस्" },
    href: "/startup-and-entrepreneurship",
  },
  previewImage: {
    src: "/startup-pavilion-render.jpeg",
    alt: {
      en: "BIC Startup & Entrepreneurship Pavilion Three-Room Render",
      ne: "Startup & Entrepreneurship Pavilion तीन-कोठे पेभिलियन",
    },
  },
  questions: [
    {
      id: "3.1",
      question: {
        en: "What is the Startup & Entrepreneurship Pavilion?",
        ne: "Startup & Entrepreneurship Pavilion के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "It is a platform helping turn new ideas, creativity, and entrepreneurial drive into real businesses, operated by the Biratnagar Incubation Center (BIC) under Chamber of Industries Morang.",
            ne: "यो नयाँ विचार, सिर्जनशीलता र उद्यमशीलतालाई व्यवसायमा रूपान्तरण गर्न सहयोग गर्ने प्लेटफर्म हो। यसलाई उद्योग संगठन, मोरङको Biratnagar Incubation Center (BIC) ले सञ्चालन गर्नेछ।",
          },
          {
            en: "Its primary goal is to help students, youth, innovators, and early-stage entrepreneurs identify ideas, test feasibility, build prototypes, develop business models, and reach markets and investors. The pavilion consists of three sequential spaces:",
            ne: "यसको मुख्य उद्देश्य विद्यार्थी, युवा, नवप्रवर्तक र प्रारम्भिक उद्यमीलाई आफ्नो विचार पहिचान गर्न, त्यसको सम्भाव्यता जाँच्न, नमुना उत्पादन बनाउन, व्यवसायको मोडेल विकास गर्न र बजार तथा लगानीकर्तासमक्ष पुग्न सहयोग गर्नु हो। पेभिलियनमा तीन मुख्य स्पेस रहनेछन्:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Space", ne: "स्पेस" },
              { en: "Stage", ne: "चरण" },
              { en: "For Whom", ne: "कसका लागि" },
              { en: "What Happens", ne: "के हुन्छ" },
              { en: "Scale", ne: "सङ्ख्या" },
            ],
            rows: [
              [
                { en: "Maker Space", ne: "Maker Space" },
                { en: "THINK", ne: "THINK" },
                {
                  en: "Grade 7–10 students (school teams)",
                  ne: "कक्षा ७–१० का विद्यार्थी (विद्यालयगत समूह)",
                },
                {
                  en: "Problem spotting & hands-on prototyping",
                  ne: "समस्या पहिचान र हातले नमुना बनाउने अभ्यास",
                },
                {
                  en: "500 students (25/session × 2 sessions/day × 10 days)",
                  ne: "५०० विद्यार्थी (प्रति सत्र २५ × दिनमा २ सत्र × १० दिन)",
                },
              ],
              [
                { en: "Design Studio", ne: "Design Studio" },
                { en: "BUILD", ne: "BUILD" },
                {
                  en: "College students & youth (any faculty)",
                  ne: "कलेजका विद्यार्थी तथा युवा, जुनसुकै विषय",
                },
                {
                  en: "Turning ideas into business proposals via Design Thinking",
                  ne: "Design Thinking मार्फत विचारलाई व्यावसायिक प्रस्तावमा बदल्ने",
                },
                {
                  en: "20 ideas, over 8 days",
                  ne: "२० विचार, ८ दिनसम्म",
                },
              ],
              [
                { en: "Growth Space", ne: "Growth Space" },
                { en: "GROW & INVEST", ne: "GROW & INVEST" },
                {
                  en: "SGB Accelerator 2026 cohort (registered in Koshi, operating ≥1 year)",
                  ne: "SGB Accelerator 2026 मा छनोट भएका, कोशीमा दर्ता भई कम्तीमा एक वर्ष सञ्चालनमा रहेका साना तथा वृद्धि-उन्मुख व्यवसाय",
                },
                {
                  en: "Business health check-up, mentorship, investor readiness",
                  ne: "व्यवसाय स्वास्थ्यपरीक्षण, मार्गदर्शन, लगानी तयारी",
                },
                {
                  en: "10 SGBs, each with its own showcase space",
                  ne: "१० SGB, प्रत्येकको आफ्नै showcase space",
                },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "The complete journey is THINK → BUILD → GROW & INVEST → Biratnagar Incubation Center: identifying an idea, shaping it into an early enterprise, preparing it for growth and investment, and linking it to ongoing incubation support.",
            ne: "समग्र यात्रा THINK → BUILD → GROW & INVEST → Biratnagar Incubation Center हुनेछ। अर्थात् विचार पहिचान गर्ने, त्यसलाई व्यवसायको प्रारम्भिक स्वरूपमा विकास गर्ने, उद्यमलाई वृद्धि तथा लगानीका लागि तयार पार्ने र आवश्यकताअनुसार थप इन्क्युबेसन सहयोगसँग जोड्ने।",
          },
          {
            en: "Students prototyping in Maker Space step into Design Studio knowing how to spot problems; teams validating ideas in Design Studio advance toward Growth Space with bank- and investor-ready plans.",
            ne: "Maker Space मा नमुना बनाएका विद्यार्थी समस्या हेर्ने सिप लिएर Design Studio मा आउँछन्। Design Studio मा विचार परीक्षण गरेका समूह बैङ्क वा लगानीकर्ताले बुझ्ने योजना लिएर Growth Space तर्फ अघि बढ्छन्।",
          },
        ],
      },
    },
    {
      id: "3.2",
      question: {
        en: "What is Biratnagar Incubation Center (BIC) and what has it accomplished so far?",
        ne: "Biratnagar Incubation Center (BIC) के हो? यसले अहिलेसम्म के गरेको छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Biratnagar Incubation Center is an incubation hub operated under Chamber of Industries Morang. Bridging industry, academia, and government, it helps turn ideas into sustainable enterprises. Milestones so far:",
            ne: "Biratnagar Incubation Center उद्योग संगठन, मोरङ अन्तर्गत सञ्चालित इन्क्युबेसन केन्द्र हो। यसले उद्योग, शैक्षिक संस्था र सरकारबीच पुलको काम गर्दै विचारलाई दिगो उद्यममा बदल्न सहयोग गर्छ। हालसम्मका कार्य:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Year", ne: "वर्ष" },
              { en: "Key Initiatives", ne: "कार्य" },
            ],
            rows: [
              [
                { en: "2021", ne: "2021" },
                { en: "Mentorship Guidebook prepared", ne: "मेन्टरसिप गाइडबुक तयार" },
              ],
              [
                { en: "2021–22", ne: "2021–22" },
                { en: "First Incubation Cohort (18 months)", ne: "पहिलो इन्क्युबेसन कोहोर्ट (१८ महिना)" },
              ],
              [
                { en: "2022", ne: "2022" },
                {
                  en: "Startup & Innovation curriculum, Incubation Manager Guidebook & Business Health Check-up tool",
                  ne: "स्टार्टअप तथा नवप्रवर्तन पाठ्यक्रम, इन्क्युबेसन म्यानेजर गाइडबुक र Business Health Check-up उपकरण तयार",
                },
              ],
              [
                { en: "2022–23", ne: "2022–23" },
                {
                  en: "Second Cohort (12 months, 20–25 participants, 5 bootcamps)",
                  ne: "दोस्रो कोहोर्ट (१२ महिना, २०–२५ सहभागी, पाँचवटा बुटक्याम्प)",
                },
              ],
              [
                { en: "2025", ne: "2025" },
                {
                  en: "Startup Hackathon at Birat Expo (30 ideas → 10 teams → 3 winners) & first school-level session",
                  ne: "बिराट एक्स्पोमा Startup Hackathon (३० विचार → १० समूह → ३ विजेता) र विद्यालयस्तरको पहिलो सत्र",
                },
              ],
              [
                { en: "2026", ne: "2026" },
                {
                  en: "Design Thinking program with colleges & Small and Growing Business (SGB) Accelerator",
                  ne: "कलेजसँग Design Thinking कार्यक्रम र साना तथा वृद्धि-उन्मुख व्यवसाय (SGB) Accelerator",
                },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "After the Expo, promising ideas and enterprises will be connected with upcoming BIC programs, mentor networks, and BIRATBAZAAR BDS Connect services.",
            ne: "एक्स्पोपछि सम्भावनायुक्त विचार तथा उद्यमलाई BIC का आगामी कार्यक्रम, मेन्टर सञ्जाल तथा BIRATBAZAAR BDS Connect का सेवासँग जोडिनेछ।",
          },
        ],
      },
    },
    {
      id: "3.3",
      question: {
        en: "What is Maker Space?",
        ne: "Maker Space भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Maker Space is a hands-on workspace for turning ideas into creative experiments and early prototypes. Primarily designed for Grade 7–10 students from Morang and Koshi Province schools, it aims to reach 500 students across 10 Expo days (25 students per session, 2 sessions per day).",
            ne: "Maker Space भनेको नयाँ विचारलाई सिर्जनात्मक अभ्यास, प्रयोग र प्रारम्भिक नमुनामा रूपान्तरण गर्ने ठाउँ हो। यो मुख्यतः मोरङ तथा कोशी प्रदेशका विद्यालयका कक्षा ७ देखि १० सम्मका विद्यार्थीका लागि हो। प्रत्येक सत्रमा २५ विद्यार्थी, दिनमा दुई सत्र गरी एक्स्पोका १० दिनमा ५०० विद्यार्थीलाई यो अनुभव दिने लक्ष्य छ।",
          },
          {
            en: "Students spot real problems around them and build ideas, designs, models, or prototypes in agriculture, manufacturing, waste management, everyday tools, digital technology, and local product value addition.",
            ne: "यहाँ विद्यार्थीले आफ्नो वरपर देखेका समस्या पहिचान गर्नेछन् र ती समस्याको समाधानका लागि नयाँ सोच, डिजाइन, नमुना वा प्रोटोटाइप तयार गर्नेछन्। कृषि, उत्पादन, फोहोर व्यवस्थापन, दैनिक जीवनमा प्रयोग हुने उपकरण, डिजिटल प्रविधि तथा स्थानीय उत्पादनको मूल्य अभिवृद्धि जस्ता विषयमा अभ्यास गर्न सकिनेछ।",
          },
        ],
        note: {
          en: "No business plan or pitch deck is needed here — learning by making with your own hands is the core method.",
          ne: "यसमा व्यावसायिक योजना वा पिच डेक आवश्यक पर्दैन; हातले बनाएर सिक्नु नै मूल विधि हो।",
        },
      },
    },
    {
      id: "3.4",
      question: {
        en: "What happens in Design Studio?",
        ne: "Design Studio मा के हुन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Design Studio transforms new business ideas into structured business plans for college students and youth from any academic discipline. The 20 selected ideas (teams) work over 8 days through:",
            ne: "Design Studio नयाँ व्यावसायिक विचारलाई व्यवस्थित व्यावसायिक योजनामा रूपान्तरण गर्ने कार्यक्रम हो। यो कलेजका विद्यार्थी तथा युवाका लागि हो, जुनसुकै विषय पढ्नेले आवेदन दिन सक्छन्। छनोट भएका २० विचार (समूह) ले ८ दिनसम्म निम्न अभ्यास गर्नेछन्:",
          },
        ],
        bullets: [
          {
            en: "Problem cards grounded in real industry challenges",
            ne: "उद्योगका वास्तविक समस्यामा आधारित समस्या कार्ड",
          },
          {
            en: "Field interviews & customer needs discovery",
            ne: "फिल्ड अन्तर्वार्ता र ग्राहकको आवश्यकता",
          },
          {
            en: "Market potential, pricing of product/service",
            ne: "बजारको सम्भाव्यता, उत्पादन वा सेवाको मूल्य",
          },
          {
            en: "Business model, cost structure, and revenue",
            ne: "व्यवसायको मोडेल, लागत तथा आम्दानी",
          },
          { en: "Prototype development and testing", ne: "नमुना विकास र परीक्षण" },
          { en: "Pitch presentation", ne: "प्रस्तुतीकरण" },
        ],
        afterParagraphs: [
          {
            en: "On the final day (Pitch Day), teams pitch their ideas before mentors, entrepreneurs, and investors.",
            ne: "अन्तिम दिन समूहहरूले मेन्टर, उद्यमी तथा लगानीकर्ता समक्ष आफ्नो विचार प्रस्तुत गर्नेछन् (Pitch Day)।",
          },
        ],
      },
    },
    {
      id: "3.5",
      question: {
        en: "What is Growth Space?",
        ne: "Growth Space भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Growth Space supports operating businesses that need expansion, market access, management upgrades, or investment readiness. It features 10 Small and Growing Businesses (SGBs) registered in Koshi Province with at least one year of operations, each receiving a dedicated showcase space.",
            ne: "Growth Space सञ्चालनमा रहेका तर थप विस्तार, बजार पहुँच, व्यवस्थापन सुधार वा लगानीका लागि तयारी आवश्यक भएका उद्यमलाई सहयोग गर्ने प्लेटफर्म हो। यसमा कोशी प्रदेशमा दर्ता भई कम्तीमा एक वर्षदेखि कारोबार गरिरहेका १० वटा वृद्धि-उन्मुख उद्यम (SGB) लाई समेट्ने लक्ष्य छ। प्रत्येक उद्यमलाई पेभिलियनमा आफ्नै प्रदर्शन स्थान (showcase space) उपलब्ध गराइनेछ।",
          },
        ],
        note: {
          en: "These 10 enterprises have already been selected from BIC's SGB Accelerator 2026 cohort, so open applications are not invited for Growth Space. Businesses interested in future cohorts may register interest at the BIC Info Desk or BDS Connect Business Clinic.",
          ne: "यी उद्यम BIC को SGB Accelerator 2026 को कोहोर्टबाट छनोट भइसकेका छन्, त्यसैले Growth Space का लागि खुला आवेदन लिइँदैन। अर्को कोहोर्टमा सहभागी हुन चाहने उद्यमले एक्स्पोमा BIC सूचना डेस्क वा BDS Connect को Business Clinic मा रुचि दर्ता गर्न सक्छन्।",
        },
        afterParagraphs: [
          {
            en: "Participating enterprises underwent a Business Health Check-up during the Accelerator. At the Expo, they receive workshops on finance, law, marketing, operations & scaling, 1-on-1 clinic counseling, and support to prepare business plans and investor packs.",
            ne: "सहभागी उद्यमको Business Health Check-up Accelerator कै क्रममा गरिएको छ। एक्स्पोमा उनीहरूलाई वित्त, कानुन, बजारीकरण, सञ्चालन तथा विस्तारसम्बन्धी कार्यशाला, व्यक्तिगत परामर्श (clinic) र व्यावसायिक योजना तथा लगानीकर्ताले बुझ्ने कागजात (investor pack) तयार गर्न सहयोग गरिनेछ।",
          },
          {
            en: "Growth Space enterprises will be onboarded onto BiratBazaar B2B (BDS Connect), connected to B2B contacts, and given opportunities to pitch to potential investors (final investment depends on project viability and investor evaluation).",
            ne: "Growth Space का उद्यमलाई BIRATBAZAAR BDS Connect को BiratBazaar B2B प्लेटफर्मसँग जोडिनेछ, B2B सम्पर्क विस्तार गरिनेछ र सम्भावित लगानीकर्ता समक्ष व्यवसाय प्रस्तुत गर्ने अवसर सिर्जना गरिनेछ। लगानी प्राप्त हुने सुनिश्चितता भने परियोजनाको सम्भाव्यता र लगानीकर्ताको मूल्याङ्कनमा निर्भर हुनेछ।",
          },
        ],
      },
    },
    {
      id: "3.6",
      question: {
        en: "Who is the Startup & Entrepreneurship Pavilion for?",
        ne: "Startup & Entrepreneurship Pavilion कसका लागि हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "It is tailored for students, young innovators, individuals with new business ideas, aspiring entrepreneurs, early-stage startups, science & tech innovators, teams wanting to build prototypes, and entrepreneurs looking to grow their businesses. Parents, teachers, industrialists, mentors, and investors are also welcome to visit.",
            ne: "विद्यार्थी, युवा नवप्रवर्तक, नयाँ व्यावसायिक विचार भएका व्यक्ति, उद्यमशीलता सुरु गर्न चाहने व्यक्ति, प्रारम्भिक चरणका स्टार्टअप, प्रविधि तथा विज्ञानमा आधारित नवप्रवर्तक, नमुना उत्पादन बनाउन चाहने समूह र आफ्नो व्यवसाय विस्तार गर्न चाहने उद्यमी यस पेभिलियनका लक्षित सहभागी हुन्। अभिभावक, शिक्षक, उद्योगी, मेन्टर तथा लगानीकर्ताले पनि पेभिलियन अवलोकन गर्न सक्छन्।",
          },
        ],
      },
    },
    {
      id: "3.7",
      question: {
        en: "How can I participate in this pavilion and what are the selection criteria?",
        ne: "यस पेभिलियनमा कसरी सहभागी हुन सकिन्छ? छनोटको आधार के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Applications for Maker Space and Design Studio can be submitted online at biratexpo.cim.org.np/startup-and-entrepreneurship. Selected applicants will be notified via email or phone by the organizer's selection committee.",
            ne: "Maker Space र Design Studio का लागि बिराट एक्स्पोको आधिकारिक वेबसाइटमा उपलब्ध अनलाइन फारमबाट आवेदन दिन सकिनेछ: biratexpo.cim.org.np/startup-and-entrepreneurship। छनोट भएका सहभागीलाई इमेल वा फोनमार्फत जानकारी दिइनेछ। छनोटको निर्णय आयोजकले गठन गरेको समितिले गर्नेछ।",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Space", ne: "स्पेस" },
              { en: "Who Applies", ne: "कसले आवेदन दिने" },
              { en: "Required in Application", ne: "आवेदनमा के चाहिन्छ" },
              { en: "Selection Criteria", ne: "छनोटको आधार" },
            ],
            rows: [
              [
                { en: "Maker Space", ne: "Maker Space" },
                { en: "Schools (teacher-led team)", ne: "विद्यालय (शिक्षकको नेतृत्वमा समूह)" },
                {
                  en: "School name, grade, student count, preferred date & slot",
                  ne: "विद्यालयको नाम, कक्षा, विद्यार्थी सङ्ख्या, रोजेको दिन र समय",
                },
                {
                  en: "Registration order & available session slots",
                  ne: "दर्ताको क्रम र उपलब्ध समय",
                },
              ],
              [
                { en: "Design Studio", ne: "Design Studio" },
                { en: "Individuals or teams", ne: "व्यक्ति वा समूह" },
                {
                  en: "Identified problem, proposed solution, team members",
                  ne: "पहिचान गरेको समस्या, प्रस्तावित समाधान, टिमका सदस्य",
                },
                {
                  en: "Problem clarity, local relevance, team commitment, feasibility",
                  ne: "समस्याको स्पष्टता, स्थानीय आवश्यकतासँगको सम्बन्ध, टिमको प्रतिबद्धता, सम्भाव्यता",
                },
              ],
              [
                { en: "Growth Space", ne: "Growth Space" },
                {
                  en: "No open application; selected from SGB Accelerator 2026",
                  ne: "खुला आवेदन छैन; SGB Accelerator 2026 मा छनोट भएका उद्यम",
                },
                { en: "—", ne: "—" },
                {
                  en: "Already evaluated in Accelerator (Koshi registered, ≥1 yr operations, Business Health Check-up)",
                  ne: "Accelerator को छनोट प्रक्रियामा मूल्याङ्कन भइसकेको (कोशीमा दर्ता, कम्तीमा एक वर्षको कारोबार, Business Health Check-up)",
                },
              ],
            ],
          },
        ],
        link: {
          label: {
            en: "Apply Online (/startup-and-entrepreneurship)",
            ne: "अनलाइन आवेदन: biratexpo.cim.org.np/startup-and-entrepreneurship",
          },
          href: "/startup-and-entrepreneurship",
        },
      },
    },
    {
      id: "3.8",
      question: {
        en: "Is there a participation fee? What are the application deadlines?",
        ne: "सहभागिता शुल्क लाग्छ? आवेदनको अन्तिम मिति कहिले हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "Participation in all three spaces is completely FREE.",
            ne: "तीनै स्पेसमा सहभागिता निःशुल्क छ।",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Space", ne: "स्पेस" },
              { en: "Opens", ne: "आवेदन खुल्ने" },
              { en: "Deadline", ne: "अन्तिम मिति" },
              { en: "Other Dates & Terms", ne: "अन्य मिति तथा सर्त" },
              { en: "Team Size", ne: "टिममा सदस्य" },
            ],
            rows: [
              [
                { en: "Maker Space", ne: "Maker Space" },
                { en: "25 Nov (Wed)", ne: "२५ नोभेम्बर (बुधबार)" },
                { en: "10 Dec (Thu)", ne: "१० डिसेम्बर (बिहीबार)" },
                {
                  en: "Confirmed sessions until 14 Dec; walk-ins allowed if slots remain open",
                  ne: "निश्चित सत्रका लागि १४ डिसेम्बरसम्म। त्यसपछि खाली सत्र भए सिधै आउन सकिन्छ।",
                },
                {
                  en: "25 students/session + at least 1 teacher",
                  ne: "प्रति सत्र २५ विद्यार्थी + कम्तीमा १ शिक्षक",
                },
              ],
              [
                { en: "Design Studio", ne: "Design Studio" },
                { en: "25 Nov (Wed)", ne: "२५ नोभेम्बर (बुधबार)" },
                { en: "8 Dec (Tue)", ne: "८ डिसेम्बर (मङ्गलबार)" },
                {
                  en: "Short interviews 9–10 Dec · Results 11 Dec · Confirmation by 13 Dec · Orientation 15 Dec",
                  ne: "छोटो अन्तर्वार्ता ९–१० डिसेम्बर · नतिजा ११ डिसेम्बर · सहभागिता पुष्टि १३ डिसेम्बरसम्म · अभिमुखीकरण १५ डिसेम्बर",
                },
                { en: "—", ne: "—" },
              ],
              [
                { en: "Growth Space", ne: "Growth Space" },
                { en: "No open call", ne: "खुला आवेदन छैन" },
                { en: "—", ne: "—" },
                {
                  en: "Selected from SGB Accelerator 2026 cohort · Showcase prep & orientation 13–15 Dec",
                  ne: "SGB Accelerator 2026 को कोहोर्टबाट छनोट भइसकेको · showcase तयारी तथा अभिमुखीकरण १३–१५ डिसेम्बर",
                },
                { en: "—", ne: "—" },
              ],
            ],
          },
        ],
        afterParagraphs: [
          {
            en: "In Design Studio, slightly more teams than available seats will be selected to maintain a waitlist; waitlisted teams will replace any unconfirmed slots.",
            ne: "Design Studio मा सिटभन्दा केही बढी समूह छनोट गरी प्रतीक्षा सूची (waitlist) राखिनेछ। सहभागिता पुष्टि नगर्ने समूहको ठाउँमा प्रतीक्षा सूचीका समूहलाई मौका दिइनेछ।",
          },
        ],
      },
    },
    {
      id: "3.9",
      question: {
        en: "What do participants receive?",
        ne: "सहभागीले के पाउँछन्?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "Space", ne: "स्पेस" },
              { en: "What Participants Receive", ne: "सहभागीले पाउने" },
            ],
            rows: [
              [
                { en: "Maker Space", ne: "Maker Space" },
                {
                  en: "Self-built prototype and certificate of participation",
                  ne: "आफैँ बनाएको नमुना, सहभागिता प्रमाणपत्र",
                },
              ],
              [
                { en: "Design Studio", ne: "Design Studio" },
                {
                  en: "Mentor guidance, ready business proposal, Pitch Day presentation opportunity, certificate, and recommendation of top teams for upcoming BIC programs",
                  ne: "मेन्टरको मार्गदर्शन, तयार व्यावसायिक प्रस्ताव, Pitch Day मा प्रस्तुतिको अवसर, प्रमाणपत्र र उत्कृष्ट समूहलाई BIC का आगामी कार्यक्रममा सिफारिस",
                },
              ],
              [
                { en: "Growth Space", ne: "Growth Space" },
                {
                  en: "Business Health Check-up report, 1-on-1 counseling, business plan & investor pack, listing on BiratBazaar B2B, and investor meetup opportunities",
                  ne: "Business Health Check-up को प्रतिवेदन, व्यक्तिगत परामर्श, व्यावसायिक योजना तथा investor pack, BiratBazaar B2B मा सूचीकरण र लगानीकर्तासँग भेटघाटको अवसर",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "3.10",
      question: {
        en: "Will the ideas I submit remain secure and confidential?",
        ne: "मैले प्रस्तुत गरेको विचार सुरक्षित रहन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Ideas and business information submitted in applications and sessions are kept confidential by the organizer and will not be used for any other purpose without participant consent. Mentors and judges are bound by the same terms.",
            ne: "सहभागीले आवेदन तथा कार्यक्रममा प्रस्तुत गरेका विचार र व्यावसायिक जानकारी आयोजकले गोप्य राख्नेछ र सहभागीको सहमति बिना अन्य प्रयोजनमा प्रयोग गरिनेछैन। मेन्टर तथा निर्णायकलाई पनि यही सर्त लागू हुनेछ।",
          },
        ],
        note: {
          en: "Information shared during public showcases or Pitch Day is not confidential, so only disclose what you are comfortable sharing publicly. Guidance on brand/trademark and IP protection is available at the Legal & Trademark Registration zone inside BIRATBAZAAR BDS Connect.",
          ne: "सार्वजनिक रूपमा प्रदर्शन वा Pitch Day मा भनिएको कुरा गोप्य रहँदैन, त्यसैले सहभागीले आफूले सार्वजनिक गर्न चाहेको जानकारी मात्र प्रस्तुत गर्नुहोस्। आफ्नो ब्रान्ड वा उत्पादनको ट्रेडमार्क तथा बौद्धिक सम्पत्ति संरक्षणसम्बन्धी जानकारी BIRATBAZAAR BDS Connect को Legal & Trademark Registration क्षेत्रबाट लिन सकिनेछ।",
        },
      },
    },
    {
      id: "3.11",
      question: {
        en: "What can walk-in visitors without registration do at the pavilion?",
        ne: "आवेदन नदिएका आगन्तुकले पेभिलियनमा के गर्न सक्छन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "The pavilion is open to all visitors! Unregistered visitors can still:",
            ne: "पेभिलियन सबै आगन्तुकका लागि खुला हुनेछ। आवेदन नदिएका आगन्तुकले पनि:",
          },
        ],
        bullets: [
          {
            en: "View prototypes built by students in Maker Space",
            ne: "Maker Space मा विद्यार्थीले बनाएका नमुना हेर्न सक्छन्।",
          },
          {
            en: "Observe open Design Studio sessions and Pitch Day",
            ne: "Design Studio का खुला सत्र र Pitch Day अवलोकन गर्न सक्छन्।",
          },
          {
            en: "Visit Growth Space enterprise showcases and talk directly with founders",
            ne: "Growth Space का उद्यमको प्रदर्शनी हेर्न र उनीहरूसँग सिधै कुरा गर्न सक्छन्।",
          },
          {
            en: "Get quick advice on ideas at the BIC Info & Mentor Desk and register interest in upcoming BIC programs",
            ne: "BIC सूचना तथा मेन्टर डेस्कमा आफ्नो विचारबारे छोटो सल्लाह लिन र BIC का आगामी कार्यक्रममा रुचि दर्ता गर्न सक्छन्।",
          },
        ],
        afterParagraphs: [
          {
            en: "Daily pavilion schedules will be displayed at the entrance and on the Expo website.",
            ne: "पेभिलियनको दैनिक कार्यक्रम तालिका प्रवेशद्वारमा र एक्स्पोको वेबसाइटमा राखिनेछ।",
          },
        ],
      },
    },
    {
      id: "3.12",
      question: {
        en: "Who will be the mentors and investors?",
        ne: "मेन्टर र लगानीकर्ता को हुनेछन्?",
      },
      answer: {
        paragraphs: [
          {
            en: "Mentors include BIC mentor network members, CIM member industrialists, academic experts, and domain-specific service providers. On the investor side, coordination is underway with banks & financial institutions, angel investors, and industries interested in partnerships.",
            ne: "मेन्टरमा BIC का मेन्टर सञ्जाल, उद्योग संगठनका सदस्य उद्योगी, शैक्षिक संस्थाका विज्ञ तथा सम्बन्धित क्षेत्रका सेवा प्रदायक हुनेछन्। लगानीकर्ता तर्फ बैङ्क तथा वित्तीय संस्था, एन्जेल लगानीकर्ता तथा साझेदारीमा रुचि राख्ने उद्योगसँग समन्वय भइरहेको छ।",
          },
        ],
      },
    },
    {
      id: "3.13",
      question: {
        en: "How do startups gain real value from the Expo?",
        ne: "स्टार्टअपले एक्स्पोबाट वास्तविक लाभ कसरी पाउँछ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Startups get opportunities to showcase ideas, prototypes, or products, collect customer feedback, promote their brand, find markets and partners, and pitch to investors. They can also connect under one roof with registration, trademark, branding, and quality service providers via BIRATBAZAAR BDS Connect.",
            ne: "स्टार्टअपले आफ्नो विचार, नमुना उत्पादन वा व्यवसाय प्रस्तुत गर्ने, ग्राहकबाट प्रतिक्रिया लिने, ब्रान्ड प्रवर्द्धन गर्ने, बजार तथा साझेदार खोज्ने र लगानीकर्तासमक्ष आफ्नो व्यवसाय प्रस्तुत गर्ने अवसर पाउँछ। साथै BIRATBAZAAR BDS Connect मार्फत दर्ता, ट्रेडमार्क, ब्रान्डिङ तथा गुणस्तरसम्बन्धी सेवा प्रदायकसँग एकै ठाउँमा सम्पर्क गर्न सक्छ।",
          },
          {
            en: "Maker Space, Design Studio, and Growth Space support different stages from ideation to scaling, and BIC continues support after the Expo.",
            ne: "Maker Space, Design Studio र Growth Space ले विचारदेखि व्यवसाय विस्तारसम्मका फरक-फरक चरणलाई सहयोग गर्नेछन्, र एक्स्पोपछि BIC ले निरन्तरता दिनेछ।",
          },
        ],
      },
    },
    {
      id: "3.14",
      question: {
        en: "Will investment deals actually be signed at the Expo?",
        ne: "एक्स्पोमा लगानी सम्झौता नै हुन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "The Expo brings investment opportunities, viable projects, and investors onto one platform — sparking investment discussions, initial connections, and partnership foundations.",
            ne: "एक्स्पोले लगानीका अवसर, सम्भावित परियोजना र लगानीकर्तालाई एउटै प्लेटफर्ममा ल्याउनेछ। यसले लगानीसम्बन्धी छलफल, प्रारम्भिक सम्पर्क र सम्भावित साझेदारीको आधार तयार गर्छ।",
          },
        ],
        note: {
          en: "Every connection is not guaranteed to become an immediate deal. Actual investment depends on project feasibility, investor due diligence, and mutual agreement. BIC will follow up on Expo connections afterwards.",
          ne: "प्रत्येक सम्पर्क लगानी सम्झौतामा परिणत हुन्छ भन्ने ग्यारेन्टी हुँदैन। वास्तविक लगानी परियोजनाको सम्भाव्यता, लगानीकर्ताको मूल्याङ्कन र आपसी सहमतिमा निर्भर हुन्छ। एक्स्पोमा भएका सम्पर्कलाई BIC ले एक्स्पोपछि पनि अनुगमन (Follow-up) गर्नेछ।",
        },
      },
    },
    {
      id: "3.15",
      question: {
        en: "Who should I contact for further details?",
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
      },
      answer: {
        paragraphs: [
          {
            en: "Contact Program Manager Diksha Khadka at 9869812058.",
            ne: "कार्यक्रम व्यवस्थापक दीक्षा खड्का (९८६९८१२०५८) लाई सम्पर्क राख्न सकिनेछ।",
          },
        ],
      },
    },
  ],
};

export const PART_4_BDS_CONNECT: FaqSectionMeta = {
  slug: "bds-connect",
  partNumber: "4",
  partLabel: { en: "Part 4", ne: "भाग ४" },
  title: {
    en: "BIRATBAZAAR BDS Connect",
    ne: "BIRATBAZAAR BDS Connect",
  },
  subtitle: {
    en: "Nepal's First B2B Marketplace · One Roof for Every Business Service · Business · Service · Solution · Growth",
    ne: "Nepal's First B2B Marketplace · One Roof for Every Business Service · Business · Service · Solution · Growth",
  },
  audience: {
    en: "Primary Readers: SMEs, Women Entrepreneurs, Service Providers",
    ne: "मुख्य पाठक: साना तथा मझौला उद्योग, महिला उद्यमी, सेवा प्रदायक",
  },
  accent: "emerald",
  personas: ["all", "sme", "jobseeker", "startup"],
  relatedPage: {
    label: { en: "Visit BIRATBAZAAR BDS Connect Page", ne: "BDS Connect पेभिलियन हेर्नुहोस्" },
    href: "/bds-connect",
  },
  previewImage: {
    src: "/bds-pavilion-render.jpg",
    alt: {
      en: "BIRATBAZAAR BDS Connect Pavilion Render",
      ne: "BIRATBAZAAR BDS Connect पेभिलियन",
    },
  },
  questions: [
    {
      id: "4.1",
      question: {
        en: "What is BIRATBAZAAR BDS Connect?",
        ne: "BIRATBAZAAR BDS Connect भनेको के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "BIRATBAZAAR BDS Connect is a pavilion bringing together diverse business service providers and entrepreneurs needed to run and grow an enterprise, under the motto “One Roof for Every Business Service”.",
            ne: "BIRATBAZAAR BDS Connect व्यवसाय सञ्चालन तथा विस्तारका क्रममा आवश्यक पर्ने विभिन्न व्यावसायिक सेवा प्रदायक र उद्यमीलाई एउटै ठाउँमा जोड्ने पेभिलियन हो। यसको मूल नारा “One Roof for Every Business Service” हो।",
          },
          {
            en: "When starting or running a business, entrepreneurs need company registration, renewal, trademark & IP, legal & compliance, product design, packaging, branding, marketing, transport & supply chain, quality testing, skilled staff, and government services. Many small businesses struggle simply because they don't know where or how to access these services — BDS Connect bridges that gap.",
            ne: "व्यवसाय सुरु गर्दा वा सञ्चालन गर्दा उद्योगी तथा उद्यमीलाई कम्पनी दर्ता, नवीकरण, ट्रेडमार्क, बौद्धिक सम्पत्ति, कानुनी तथा अनुपालन सेवा, उत्पादन डिजाइन, प्याकेजिङ, ब्रान्डिङ, बजार प्रवर्द्धन, ढुवानी तथा आपूर्ति शृङ्खला, गुणस्तर परीक्षण, दक्ष जनशक्ति र सरकारी सेवा जस्ता सेवाको आवश्यकता पर्छ। यी सेवा कहाँ र कसरी पाइन्छन् भन्ने जानकारी नहुँदा धेरै साना व्यवसाय अघि बढ्न सक्दैनन्। यही खाडल पुर्न BIRATBAZAAR BDS Connect स्थापना गर्न लागिएको हो।",
          },
        ],
      },
    },
    {
      id: "4.2",
      question: {
        en: "What is the BiratBazaar Hub?",
        ne: "BiratBazaar हब के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "BiratBazaar Hub is the central information and market-linkage hub of the pavilion, featuring three KIOSKs and a large screen:",
            ne: "BiratBazaar हब पेभिलियनको केन्द्रमा रहने सूचना तथा बजार सम्पर्क थलो हो। यसमा तीनवटा KIOSK र ठूलो स्क्रिन रहनेछन्:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Kiosk", ne: "Kiosk" },
              { en: "What You Can Do", ne: "के गर्न सकिन्छ" },
            ],
            rows: [
              [
                { en: "Biratbazaar.com (B2B)", ne: "Biratbazaar.com (B2B)" },
                {
                  en: "List your business on the online B2B marketplace connecting manufacturers, suppliers, buyers & distributors, and find partners",
                  ne: "उत्पादक, आपूर्तिकर्ता, खरिदकर्ता र वितरकलाई जोड्ने अनलाइन व्यापारिक प्लेटफर्ममा व्यवसाय सूचीकृत गर्ने र सम्भावित साझेदार खोज्ने",
                },
              ],
              [
                { en: "Jobbriz", ne: "Jobbriz" },
                {
                  en: "Labor market desk connecting employers with job-seeking youth",
                  ne: "रोजगारदाता र रोजगारी खोजिरहेका युवालाई जोड्ने श्रम बजार सम्पर्क स्थल",
                },
              ],
              [
                { en: "Mero Desh Mero Utpadan", ne: "मेरो देश मेरो उत्पादन" },
                {
                  en: "Identify and promote domestic products and learn about using the 'Mero Desh Mero Utpadan' logo on products",
                  ne: "स्वदेशी उत्पादनको पहिचान तथा प्रवर्द्धन, र उत्पादनमा लोगो प्रयोगसम्बन्धी जानकारी",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "4.3",
      question: {
        en: "Which service zones are inside the pavilion?",
        ne: "पेभिलियनमा कुन-कुन सेवा क्षेत्र रहनेछन्?",
      },
      answer: {
        tables: [
          {
            headers: [
              { en: "No.", ne: "नं." },
              { en: "Service Zone", ne: "सेवा जोन" },
              { en: "Services", ne: "सेवा" },
              { en: "Who It Helps", ne: "कसलाई उपयोगी" },
            ],
            rows: [
              [
                { en: "1", ne: "1" },
                { en: "Branding & Social Media", ne: "Branding & Social Media" },
                {
                  en: "Logo design, branding & social media coaching",
                  ne: "लोगो डिजाइन, ब्रान्डिङ र सामाजिक सञ्जाल प्रयोगसम्बन्धी कोचिङ",
                },
                {
                  en: "Businesses building product identity",
                  ne: "उत्पादनको पहिचान बनाउन चाहने व्यवसाय",
                },
              ],
              [
                { en: "2", ne: "2" },
                { en: "Marketing", ne: "Marketing" },
                {
                  en: "Market access, buyer linkage & sales promotion",
                  ne: "बजार पहुँच, खरिदकर्तासँग सम्पर्क र बिक्री प्रवर्द्धन",
                },
                {
                  en: "Businesses aiming to grow sales and reach",
                  ne: "बिक्री र बजार बढाउन चाहने व्यवसाय",
                },
              ],
              [
                { en: "3", ne: "3" },
                { en: "Legal & Trademark Registration", ne: "Legal & Trademark Registration" },
                {
                  en: "Legal advice, trademark process & form-filling assistance",
                  ne: "कानुनी सल्लाह, ट्रेडमार्क प्रक्रिया र फारम भर्न सहयोग",
                },
                {
                  en: "Entrepreneurs & startups protecting brands/IP",
                  ne: "आफ्नो ब्रान्ड वा विचार सुरक्षित गर्न चाहने उद्यमी तथा स्टार्टअप",
                },
              ],
              [
                { en: "4", ne: "4" },
                { en: "CIM Business Clinic", ne: "CIM Business Clinic" },
                {
                  en: "Business Health Check-up (instant report at booth), Legislative Repository, Problem & Issue Registration",
                  ne: "Business Health Check-up (प्रतिवेदन बुथमै तुरुन्तै), ऐन-नियम सङ्ग्रह (Legislative Repository), व्यावसायिक समस्या दर्ता",
                },
                {
                  en: "Anyone wanting to diagnose business health or resolve hurdles",
                  ne: "व्यवसायको अवस्था बुझ्न वा कुनै अड्चन समाधान गर्न चाहने जोसुकै",
                },
              ],
              [
                { en: "5", ne: "5" },
                {
                  en: "Quality Standardization & Certification (Q-HSEF)",
                  ne: "Quality Standardization & Certification (Q-HSEF)",
                },
                {
                  en: "Quality, health, safety & environmental standards and certification",
                  ne: "गुणस्तर, स्वास्थ्य, सुरक्षा तथा वातावरणीय मापदण्ड र प्रमाणीकरण",
                },
                {
                  en: "Industries preparing for export, large buyers, or certification",
                  ne: "निर्यात, ठूला खरिदकर्ता वा प्रमाणीकरणको तयारी गरिरहेका उद्योग",
                },
              ],
              [
                { en: "6", ne: "6" },
                { en: "HR Solutions", ne: "HR Solutions" },
                {
                  en: "HR software, labor audit, recruitment & outsourcing",
                  ne: "HR सफ्टवेयर, श्रम अडिट, कर्मचारी भर्ना र आउटसोर्सिङ",
                },
                {
                  en: "Industries seeking skilled staff or better labor compliance",
                  ne: "दक्ष जनशक्ति खोजिरहेका वा श्रम अनुपालन सुधार गर्न चाहने उद्योग",
                },
              ],
              [
                { en: "7", ne: "7" },
                { en: "Transport & Logistics", ne: "Transport & Logistics" },
                {
                  en: "Transport, warehousing & delivery solutions",
                  ne: "ढुवानी, भण्डारण र डेलिभरी समाधान",
                },
                {
                  en: "Businesses improving distribution & supply chains",
                  ne: "उत्पादन वितरण र आपूर्ति सुधार गर्न चाहने व्यवसाय",
                },
              ],
              [
                { en: "8", ne: "8" },
                { en: "Public Support Services", ne: "Public Support Services" },
                {
                  en: "Government & public service desks including DFTQC",
                  ne: "DFTQC लगायतका सरकारी तथा सार्वजनिक सेवा डेस्क",
                },
                {
                  en: "Businesses needing registration, permits, or food quality compliance",
                  ne: "सरकारी दर्ता, अनुमति वा खाद्य गुणस्तरसम्बन्धी काम भएका व्यवसाय",
                },
              ],
              [
                { en: "9", ne: "9" },
                { en: "BDS Providers Open Zone", ne: "BDS Providers open zone" },
                {
                  en: "Bookkeeping, packaging, export, finance & more (rotating providers daily)",
                  ne: "बुककिपिङ, प्याकेजिङ, निर्यात, वित्त तथा अन्य सेवा (दिनअनुसार फरक प्रदायक)",
                },
                {
                  en: "All businesses based on need",
                  ne: "आवश्यकताअनुसार सबै व्यवसाय",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "4.4",
      question: {
        en: "What are the CIM Business Clinic and Business Health Check-up?",
        ne: "CIM Business Clinic र Business Health Check-up के हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "CIM Business Clinic is a business advisory zone run by Chamber of Industries Morang, offering three services:",
            ne: "CIM Business Clinic उद्योग संगठन, मोरङले सञ्चालन गर्ने परामर्श क्षेत्र हो। यहाँ तीनवटा सेवा उपलब्ध हुनेछन्:",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Service", ne: "सेवा" },
              { en: "What It Is", ne: "के हो" },
            ],
            rows: [
              [
                { en: "Business Health Check-up", ne: "Business Health Check-up" },
                {
                  en: "Evaluates your business across finance, market, operations, legal compliance & management via a brief questionnaire. An instant report at the booth highlights strengths, gaps, and next steps, routing you to the right pavilion zone.",
                  ne: "वित्त, बजार, सञ्चालन, कानुनी अनुपालन र व्यवस्थापनसम्बन्धी छोटो प्रश्नावलीमार्फत व्यवसायको अवस्था मूल्याङ्कन गरिन्छ। प्रतिवेदन बुथमै तुरुन्तै उपलब्ध गराइन्छ। यसमा व्यवसायीले आफ्नो बलियो पक्ष, सुधार गर्नुपर्ने क्षेत्र र अर्को कदमबारे सुझाव पाउँछन्, र सुधारका लागि पेभिलियनकै सम्बन्धित जोनमा पठाइन्छ।",
                },
              ],
              [
                { en: "Legislative Repository", ne: "Legislative Repository" },
                {
                  en: "Easy-to-browse compilation of business-related Acts, rules, directives, and government procedures",
                  ne: "व्यवसायसँग सम्बन्धित ऐन, नियम, निर्देशिका तथा सरकारी प्रक्रियाको सजिलो सङ्ग्रह",
                },
              ],
              [
                { en: "Problem & Issue Registration", ne: "Problem & Issue Registration" },
                {
                  en: "Desk to formally register administrative, legal, or policy bottlenecks faced by businesses",
                  ne: "व्यवसायीले भोगिरहेका प्रशासनिक, कानुनी वा नीतिगत समस्या दर्ता गर्ने ठाउँ",
                },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "4.5",
      question: {
        en: "What happens to problems registered at the Business Clinic?",
        ne: "Business Clinic मा दर्ता गरेको समस्याको के हुन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Entrepreneurs registering a problem can also take the Business Health Check-up right at the Business Clinic. The instant report pinpoints where the root issue lies and directs them to the appropriate zone or service provider.",
            ne: "समस्या दर्ता गर्ने व्यवसायीले Business Clinic मै Business Health Check-up पनि गराउन सक्छन्। प्रतिवेदन बुथमै तुरुन्तै उपलब्ध गराइन्छ; यसले समस्याको जरो कुन क्षेत्रमा छ भन्ने देखाउँछ, र त्यसैका आधारमा व्यवसायीलाई पेभिलियनको सम्बन्धित जोन वा सेवा प्रदायककहाँ पठाइन्छ।",
          },
          {
            en: "Individual issues are matched with relevant service providers for resolution, while common policy and regulatory challenges are compiled and analyzed by CIM to raise at the Birat Business Summit and in policy dialogues with government agencies — turning individual hurdles into evidence-based policy advocacy.",
            ne: "दर्ता भएका व्यावसायिक समस्यालाई सम्बन्धित सेवा प्रदायकसँग जोडेर समाधान खोजिनेछ। नीतिगत तथा कानुनी प्रकृतिका साझा समस्यालाई उद्योग संगठन, मोरङले सङ्कलन र विश्लेषण गरी Birat Business Summit तथा सम्बन्धित सरकारी निकायसँगको नीतिगत संवादमा उठाउनेछ। यसरी व्यक्तिगत समस्या नीतिगत पैरवीको आधार बन्छ।",
          },
        ],
      },
    },
    {
      id: "4.6",
      question: {
        en: "Who is BIRATBAZAAR BDS Connect for?",
        ne: "BIRATBAZAAR BDS Connect कसका लागि हो?",
      },
      answer: {
        paragraphs: [
          {
            en: "For Service Seekers: SMEs, cottage and micro businesses, agro & food-processing enterprises, women entrepreneurs, startups, businesses upgrading packaging/branding, export-ready industries, and entrepreneurs seeking testing & certification. Women entrepreneurs receive special priority, and BIC's SGB Accelerator enterprises will also be linked here — targeting 60% women and youth participation (Q 4.11).",
            ne: "सेवा लिनेका लागि: साना तथा मझौला उद्योग, घरेलु तथा साना व्यवसाय, कृषि तथा खाद्य प्रशोधन उद्यम, महिला उद्यमी, स्टार्टअप, उत्पादनको प्याकेजिङ तथा ब्रान्डिङ सुधार गर्न चाहने व्यवसाय, निर्यातको तयारी गरिरहेका उद्योग तथा गुणस्तर परीक्षण र प्रमाणीकरण सेवा खोजिरहेका उद्यमी। महिला उद्यमीलाई विशेष प्राथमिकता दिइनेछ, र BIC को SGB Accelerator मा सहभागी व्यवसायलाई पनि यहाँ जोडिनेछ। सहभागीमध्ये ६०% महिला तथा युवा हुने लक्ष्य छ (प्र. 4.11)।",
          },
          {
            en: "For Service Providers: Business consultants, legal & corporate firms, design & branding agencies, testing labs, energy & safety specialists, HR providers, logistics firms, and digital service providers can participate as providers.",
            ne: "सेवा दिनेका लागि: व्यवसाय परामर्शदाता, कानुनी तथा कर्पोरेट सेवा प्रदायक, डिजाइन तथा ब्रान्डिङ संस्था, परीक्षण प्रयोगशाला, ऊर्जा तथा सुरक्षा विशेषज्ञ, जनशक्ति सेवा प्रदायक, ढुवानी तथा डिजिटल सेवा प्रदायकले सेवा प्रदायकका रूपमा सहभागिता जनाउन सक्नेछन्।",
          },
        ],
      },
    },
    {
      id: "4.7",
      question: {
        en: "How can I access services at BDS Connect?",
        ne: "BDS Connect मा कसरी सेवा लिन सकिन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Advance registration is not required. Simply state your need at the entrance help desk to be routed to the relevant zone (longer consultations can be pre-booked online). Recommended pavilion flow:",
            ne: "सेवा लिन अग्रिम दर्ता आवश्यक छैन। प्रवेशद्वारको सहायता डेस्कमा आफ्नो आवश्यकता बताएपछि सम्बन्धित क्षेत्रमा पठाइनेछ। लामो परामर्शका लागि वेबसाइटबाट अग्रिम समय बुक गर्न सकिनेछ। पेभिलियन घुम्ने क्रम यस्तो हुनेछ:",
          },
        ],
        orderedList: [
          {
            en: "State your business need at the entrance help desk.",
            ne: "प्रवेशद्वारको सहायता डेस्कमा आवश्यकता बताउने।",
          },
          {
            en: "Explore B2B, employment, and domestic product info at the BiratBazaar Hub.",
            ne: "BiratBazaar हबमा B2B, रोजगारी तथा स्वदेशी उत्पादनसम्बन्धी जानकारी लिने।",
          },
          {
            en: "Visit Branding & Social Media, Marketing, and Legal & Trademark Registration, and complete a Business Health Check-up at CIM Business Clinic for an instant report or issue registration.",
            ne: "Branding & Social Media, Marketing र Legal & Trademark Registration हुँदै CIM Business Clinic मा Health Check-up गरी प्रतिवेदन तुरुन्तै लिने वा समस्या दर्ता गर्ने।",
          },
          {
            en: "Meet specialized providers in Q-HSEF, HR Solutions, Transport & Logistics, Public Support Services, and the BDS Providers Open Zone.",
            ne: "Quality Standardization & Certification (Q-HSEF), HR Solutions, Transport & Logistics, Public Support Services र BDS Providers open zone मा आवश्यक सेवा प्रदायकसँग भेट्ने।",
          },
        ],
      },
    },
    {
      id: "4.8",
      question: {
        en: "Is there a fee for BDS Connect services?",
        ne: "सेवा लिन शुल्क लाग्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Information, Business Health Check-up, and initial counseling inside the pavilion throughout the Expo are FREE. Full post-Expo services such as registration, certification, or design are charged as agreed with the respective service provider.",
            ne: "एक्स्पो अवधिभर पेभिलियनमा दिइने जानकारी, Business Health Check-up र प्रारम्भिक परामर्श निःशुल्क हुनेछ। एक्स्पोपछि लिइने दर्ता, प्रमाणीकरण, डिजाइन वा अन्य पूर्ण सेवाको शुल्क सम्बन्धित सेवा प्रदायकले तोकेअनुसार हुनेछ।",
          },
        ],
      },
    },
    {
      id: "4.9",
      question: {
        en: "What should I bring when coming for BDS services?",
        ne: "सेवा लिन आउँदा के लिएर आउने?",
      },
      answer: {
        paragraphs: [
          {
            en: "To get the most out of your consultation, bring the following if available:",
            ne: "परामर्शलाई उपयोगी बनाउन सम्भव भएसम्म यी लिएर आउनुहोस्:",
          },
        ],
        bullets: [
          {
            en: "Business registration certificate and PAN/VAT certificate (or photos)",
            ne: "व्यवसाय दर्ता प्रमाणपत्र र PAN/VAT प्रमाणपत्र (वा त्यसको फोटो)",
          },
          {
            en: "Product samples, labels, or packaging",
            ne: "उत्पादनको नमुना, लेबल वा प्याकेजिङ",
          },
          {
            en: "Logo or brand name if applying for trademark registration",
            ne: "ट्रेडमार्क दर्ता गर्न चाहेमा लोगो वा ब्रान्डको नाम",
          },
          {
            en: "Approximate last-year sales and expense figures",
            ne: "पछिल्लो वर्षको बिक्री तथा खर्चको मोटामोटी विवरण",
          },
          {
            en: "A brief written note of the challenges you are facing",
            ne: "आफूले भोगिरहेको समस्याको छोटो लिखित विवरण",
          },
        ],
      },
    },
    {
      id: "4.10",
      question: {
        en: "Is BDS support available even after the Expo?",
        ne: "एक्स्पोपछि पनि BDS सहयोग पाइन्छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Yes! Chamber of Industries Morang will follow up on contacts and issues registered during the Expo. Entrepreneurs who visited the Business Clinic can continue seeking advice through CIM, promising ventures will be linked to Biratnagar Incubation Center programs, and B2B networking continues on the BiratBazaar platform.",
            ne: "पाइन्छ। एक्स्पोमा भएका सम्पर्क र दर्ता भएका समस्यालाई उद्योग संगठन, मोरङले अनुगमन गर्नेछ। Business Clinic मा आएका व्यवसायीले पछि पनि उद्योग संगठनमार्फत परामर्श लिन सक्नेछन्। सम्भावनायुक्त उद्यमलाई Biratnagar Incubation Center का कार्यक्रममा जोडिनेछ, र BiratBazaar प्लेटफर्ममार्फत B2B सम्पर्क निरन्तर रहनेछ।",
          },
        ],
      },
    },
    {
      id: "4.11",
      question: {
        en: "What targets has BDS Connect set?",
        ne: "BDS Connect ले कस्ता लक्ष्य राखेको छ?",
      },
      answer: {
        paragraphs: [
          {
            en: "Targets set by the organizer (during and beyond the Expo):",
            ne: "आयोजकले राखेका लक्ष्य (एक्स्पो र त्यसपछि):",
          },
        ],
        tables: [
          {
            headers: [
              { en: "Target Metric", ne: "विवरण" },
              { en: "Target", ne: "लक्ष्य सङ्ख्या" },
            ],
            rows: [
              [
                { en: "SMEs served via Business Clinic", ne: "Business Clinic मार्फत सेवा पाउने साना तथा मझौला उद्यम" },
                { en: "500", ne: "५००" },
              ],
              [
                { en: "SMEs listed on BiratBazaar", ne: "BiratBazaar मा सूचीकृत साना तथा मझौला उद्यम" },
                { en: "1,000", ne: "१,०००" },
              ],
              [
                { en: "Share of women and youth participants", ne: "महिला तथा युवा सहभागीको अंश" },
                { en: "60%", ne: "६०%" },
              ],
              [
                { en: "SMEs improving their business", ne: "आफ्नो व्यवसाय सुधार गर्ने साना तथा मझौला उद्यम" },
                { en: "250", ne: "२५०" },
              ],
            ],
          },
        ],
      },
    },
    {
      id: "4.12",
      question: {
        en: "Who should I contact for further details?",
        ne: "थप विस्तृत जानकारीका लागि कहाँ सम्पर्क राख्ने?",
      },
      answer: {
        paragraphs: [
          {
            en: "Contact Program Manager Diksha Khadka (9869812058) or Program Coordinator Sandeep Chaudhary (9828015958).",
            ne: "कार्यक्रम व्यवस्थापक दीक्षा खड्का (९८६९८१२०५८) वा कार्यक्रम संयोजक सन्दीप चौधरी (९८२८०१५९५८) लाई सम्पर्क राख्न सकिनेछ।",
          },
        ],
      },
    },
  ],
};
