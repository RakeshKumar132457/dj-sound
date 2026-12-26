import type {
  EventModeId,
  FaqItem,
  GalleryPhoto,
  LocalizedText,
  QuickWhatsAppPreset,
  RigAddon,
  ServiceCategory,
  ServicePackage,
  StageScene,
  TestimonialItem,
} from "@/types/event";
import { withBasePath } from "@/lib/assetPath";

const img = (file: string) => withBasePath(`/images/mahadev/${file}`);

/**
 * Single source of truth for Mahadev DJ Sound business details.
 * Dummy contact details retained until owner supplies live numbers.
 */
export const DJ_CONFIG = {
  brandName: {
    en: "Mahadev DJ Sound",
    hi: "महादेव डीजे साउंड",
  } as LocalizedText,
  auspiciousPrefix: {
    en: "Shree Mahadev DJ Sound · Bhadrajun & Jasol",
    hi: "॥ श्री महादेव डीजे साउंड · भद्राजून व जसोल ॥",
  } as LocalizedText,
  tagline: {
    en: "Shadi · Baraat · Bhajan Sandhya · Satsang Sound & Stage Lighting",
    hi: "शादी · बारात · भजन संध्या · सत्संग साउंड एवं स्टेज लाइटिंग",
  } as LocalizedText,
  region: {
    en: "Bhadrajun · Jasol · Balotra · Jodhpur (Rajasthan)",
    hi: "भद्राजून · जसोल · बालोतरा · जोधपुर (राजस्थान)",
  } as LocalizedText,
  address: {
    en: "Bhadrajun / Jasol Road, Balotra – Marwar, Rajasthan",
    hi: "भद्राजून / जसोल रोड, बालोतरा – मारवाड़, राजस्थान",
  } as LocalizedText,
  whatsappNumber: "919829000000",
  phoneDisplay: "+91 98290 00000",
  email: "bookings@mahadevdjsound.in",
  hours: {
    en: "Daily · 7:00 AM – 10:00 PM IST",
    hi: "प्रतिदिन · सुबह 7:00 – रात 10:00 बजे",
  } as LocalizedText,
  serviceAreas: [
    { en: "Bhadrajun", hi: "भद्राजून" },
    { en: "Jasol", hi: "जसोल" },
    { en: "Balotra", hi: "बालोतरा" },
    { en: "Pachpadra", hi: "पचपदरा" },
    { en: "Siwana", hi: "सिवाना" },
    { en: "Samdari", hi: "समदड़ी" },
    { en: "Kalyanpur", hi: "कल्याणपुर" },
    { en: "Jodhpur", hi: "जोधपुर" },
  ] as LocalizedText[],
};

export const NAV_ITEMS = [
  { href: "#occasions", label: { en: "Packages", hi: "पैकेज व सेवाएं" } },
  { href: "#planner", label: { en: "Budget & Gear", hi: "हिसाब व सामान" } },
  { href: "#craft", label: { en: "Why Us", hi: "हमारी खासियत" } },
  { href: "#work", label: { en: "Photos", hi: "फोटो झलक" } },
  { href: "#book", label: { en: "Book Date", hi: "तारीख बुक करें" } },
] as const;

export const STAGE_SCENES: StageScene[] = [
  {
    id: "shadi",
    shortLabel: { en: "Shadi & Sangeet", hi: "शादी-संगीत" },
    title: { en: "Shadi & Sangeet Stage", hi: "भव्य शादी व संगीत स्टेज" },
    caption: {
      en: "Marwari & Bollywood dance floor with overhead aluminum truss & warm sharpy lighting",
      hi: "राजस्थानी लोकगीत व बॉलीवुड डांस फ्लोर, एल्युमिनियम ट्रस और सुनहरी शार्पी लाइटिंग",
    },
    equipmentStamp: {
      en: "4 Bass + 6 Tops · Overhead Truss · 4 Sharpy · 2 Cordless Mics",
      hi: "4 बेस + 6 टॉप · एल्युमिनियम ट्रस · 4 शार्पी लाइट · 2 कॉर्डलेस माइक",
    },
    image: img("shadi-stage.webp"),
    imageAlt: {
      en: "Outdoor Rajasthani wedding sangeet stage with overhead truss speakers and warm marigold lighting",
      hi: "राजस्थानी शादी संगीत का आउटडोर स्टेज, लाइन-अरे स्पीकर ट्रस और सुनहरी लाइटिंग",
    },
  },
  {
    id: "baraat",
    shortLabel: { en: "Baraat Pickup", hi: "बारात पिकअप" },
    title: { en: "Baraat Mobile DJ Pickup", hi: "दमदार बारात डीजे पिकअप" },
    caption: {
      en: "Decorated Bolero DJ pickup with onboard generator — non-stop dhol & baraat bass",
      hi: "सजी हुई बोलेरो डीजे पिकअप, गाड़ी में ऑनबोर्ड जनरेटर — बिना रुके दमदार बारात संगीत",
    },
    equipmentStamp: {
      en: "Bolero DJ Pickup · 4–6 Heavy Bass + 4 Tops · Onboard Generator",
      hi: "बोलेरो डीजे पिकअप · 4–6 हैवी बेस + 4 टॉप · गाड़ी में जनरेटर साथ",
    },
    image: img("baraat-pickup.webp"),
    imageAlt: {
      en: "Decorated Rajasthani Bolero DJ pickup truck in a festive marigold wedding baraat procession",
      hi: "राजस्थानी शादी की बारात में फूलों से सजी हुई बोलेरो डीजे पिकअप और नाचते बाराती",
    },
  },
  {
    id: "jagran",
    shortLabel: { en: "Bhajan & Jagran", hi: "भजन-जागरण" },
    title: { en: "Bhajan Sandhya & Jagran", hi: "भजन संध्या व माताजी जागरण" },
    caption: {
      en: "Live digital mixing with harmonium, dholak & singer floor monitors — zero mic whistle",
      hi: "डिजिटल लाइव मिक्सर, गायक व साज कलाकारों के लिए स्टेज मॉनिटर — बिना सीटी की मधुर आवाज़",
    },
    equipmentStamp: {
      en: "Digital Mixer · 4 Stage Monitors · Dholak & Singer Mics · Operator All Night",
      hi: "डिजिटल मिक्सर · 4 स्टेज मॉनिटर · ढोलक/गायक माइक · रात भर ऑपरेटर",
    },
    image: img("jagran-stage.webp"),
    imageAlt: {
      en: "Authentic Marwar Bhajan Sandhya and Jagran stage with folk singers and serene seated devotees",
      hi: "मारवाड़ की भव्य भजन संध्या व जागरण का केसरिया स्टेज, लोक गायक और बैठे श्रद्धालु",
    },
  },
  {
    id: "satsang",
    shortLabel: { en: "Satsang & Katha", hi: "सत्संग-कथा" },
    title: { en: "Satsang & Bhagwat Katha", hi: "सत्संग व श्रीमद्भागवत कथा" },
    caption: {
      en: "Even, calm voice across long village shamianas so elders in every row hear effortlessly",
      hi: "लंबे शामियाने में आगे से पीछे तक हर बुजुर्ग व श्रोता को बिना शोर एकदम साफ प्रवचन आवाज़",
    },
    equipmentStamp: {
      en: "Distributed Pandal PA · Podium & Collar Mic · 3 to 7-Day Ready",
      hi: "पांडाल डिले स्पीकर · पोडियम व कॉलर माइक · 3 से 7 दिन कथा रेडी",
    },
    image: img("satsang-pandal.webp"),
    imageAlt: {
      en: "Daytime Rajasthani Satsang and Bhagwat Katha shamiana with clear PA speakers and seated families",
      hi: "राजस्थानी सत्संग और भागवत कथा का शामियाना, साफ पीए स्पीकर व बैठे श्रद्धालु",
    },
  },
];

export const HERO_TRUST_FACTS: { value: LocalizedText; label: LocalizedText }[] = [
  {
    value: { en: "12+ Yrs", hi: "12+ साल" },
    label: { en: "Serving Marwar", hi: "मारवाड़ में सेवा" },
  },
  {
    value: { en: "650+", hi: "650+" },
    label: { en: "Shadis & Jagrans", hi: "शादियां व जागरण" },
  },
  {
    value: { en: "3 hrs", hi: "3 घंटे पहले" },
    label: { en: "Early Setup Ready", hi: "सेटअप तैयार" },
  },
  {
    value: { en: "Zero", hi: "जीरो" },
    label: { en: "Mic Screech Tuning", hi: "माइक सीटी ट्यूनिंग" },
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: LocalizedText }[] = [
  { id: "all", label: { en: "All Programs", hi: "सभी कार्यक्रम" } },
  { id: "shadi", label: { en: "Shadi & Sangeet", hi: "शादी व संगीत" } },
  { id: "baraat", label: { en: "Baraat Pickup", hi: "बारात पिकअप" } },
  { id: "jagran", label: { en: "Bhajan & Jagran", hi: "भजन व जागरण" } },
  { id: "satsang", label: { en: "Satsang & Katha", hi: "सत्संग व कथा" } },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "shadi-sangeet",
    category: "shadi",
    title: { en: "Shadi & Sangeet Stage DJ", hi: "शादी और संगीत स्टेज डीजे" },
    subtitle: {
      en: "Ladies Sangeet · Mayra · Wedding Reception",
      hi: "महिला संगीत · मायरा · शादी रिसेप्शन",
    },
    teaser: {
      en: "Punchy wedding bass that brings every generation onto the dance floor — paired with clean royal lighting that looks great in wedding photos.",
      hi: "दमदार शादी बेस जिस पर घर के सभी सदस्य झूम उठें — साथ में सुंदर शाही ट्रस लाइटिंग जो शादी के फोटो-वीडियो में शानदार दिखे।",
    },
    speakersLabel: {
      en: '4 Dual-18" Bass + 6 Tops',
      hi: "4 हैवी बेस + 6 टॉप स्पीकर",
    },
    micsLabel: { en: "2 Cordless Mics", hi: "2 कॉर्डलेस माइक" },
    lightingLabel: {
      en: "Aluminum Truss + Sharpy & LED Par",
      hi: "ट्रस + शार्पी व LED पार लाइट",
    },
    powerLabel: { en: "Silent DG Available", hi: "साइलेंट जनरेटर उपलब्ध" },
    startingPrice: "₹15,000+",
    image: img("shadi-stage.webp"),
    imageAlt: {
      en: "Outdoor Rajasthani wedding sangeet stage with truss lighting and speakers",
      hi: "राजस्थानी शादी संगीत का आउटडोर स्टेज व ट्रस लाइटिंग",
    },
    includes: [
      {
        en: 'Dual-18" subwoofers + crisp line-array top cabinets sized to your lawn',
        hi: 'गार्डन के हिसाब से ड्यूल-18" सबवूफर व क्लियर लाइन-अरे टॉप स्पीकर',
      },
      {
        en: "Overhead aluminum truss with warm LED Par & 4 Sharpy moving heads",
        hi: "ओवरहेड एल्युमिनियम ट्रस, वॉर्म LED पार और 4 शार्पी मूविंग लाइट्स",
      },
      {
        en: "Experienced Marwari folk + Bollywood DJ operator who reads the family crowd",
        hi: "अनुभवी राजस्थानी लोकगीत व बॉलीवुड डीजे ऑपरेटर",
      },
      {
        en: "2 cordless mics for anchoring, family dances & warm announcements",
        hi: "एंकरिंग व फैमिली परफॉर्मेंस के लिए 2 कॉर्डलेस माइक",
      },
    ],
    idealFor: [
      { en: "Ladies Sangeet & Mayra", hi: "महिला संगीत व मायरा" },
      { en: "Wedding Reception & Haldi", hi: "रिसेप्शन व हल्दी समारोह" },
      { en: "Ring Ceremony & Family Dinner", hi: "सगाई व पारिवारिक समारोह" },
    ],
    setupTime: {
      en: "Installed & sound-checked 3 hours before guests arrive",
      hi: "मेहमानों के आने से 3 घंटे पहले पूरा सेटअप व जांच",
    },
  },
  {
    id: "baraat-pickup",
    category: "baraat",
    title: { en: "Baraat Mobile DJ Pickup", hi: "बारात मोबाइल डीजे पिकअप" },
    subtitle: {
      en: "Nikasi · Baraat Procession · Shobha Yatra",
      hi: "निकासी · बारात जुलूस · शोभा यात्रा",
    },
    teaser: {
      en: "Heavy-bass Bolero DJ pickup decorated with warm LED truss and onboard generator — zero power stops from house gate to toran.",
      hi: "मजबूत बेस वाली सजी हुई बोलेरो डीजे पिकअप, गाड़ी में जनरेटर साथ — घर की निकासी से तोरण तक बिना रुकावट संगीत।",
    },
    speakersLabel: {
      en: "4–6 Heavy Bass + 4 Tops",
      hi: "4–6 हैवी बेस + 4 टॉप",
    },
    micsLabel: { en: "Cordless Announcement Mic", hi: "कॉर्डलेस माइक साथ" },
    lightingLabel: {
      en: "Marigold-Ready LED Truss",
      hi: "फूल सजावट के लिए LED ट्रस",
    },
    powerLabel: { en: "Onboard Generator Built-In", hi: "गाड़ी में जनरेटर साथ" },
    startingPrice: "₹9,000+",
    image: img("baraat-pickup.webp"),
    imageAlt: {
      en: "Decorated Rajasthani wedding baraat DJ pickup truck surrounded by dancing guests",
      hi: "राजस्थानी शादी की बारात में सजी हुई डीजे पिकअप और नाचते बाराती",
    },
    includes: [
      {
        en: "Safely mounted 4 to 6 heavy bass boxes + crisp high-throw top speakers",
        hi: "पिकअप पर सुरक्षित बंधे 4 से 6 हैवी बेस बॉक्स और हाई-थ्रो टॉप स्पीकर",
      },
      {
        en: "Onboard generator mounted in the vehicle — no trailing wires or dead zones",
        hi: "गाड़ी में ही जनरेटर फिट — तार उलझने या बंद होने की कोई झंझट नहीं",
      },
      {
        en: "Curated Marwari dhol, Banna-Banni, Rajasthani DJ & latest Baraat songs",
        hi: "मारवाड़ी ढोल, बन्ना-बन्नी, राजस्थानी और लेटेस्ट बारात गीतों का पूरा संग्रह",
      },
      {
        en: "Festive warm LED frame ready for fresh marigold & bandhani decoration",
        hi: "ताजे गेंदे के फूलों की सजावट के लिए तैयार त्योहारी LED फ्रेम",
      },
    ],
    idealFor: [
      { en: "Nikasi & Baraat Processions", hi: "निकासी और बारात जुलूस" },
      { en: "Kalash Yatra & Shobha Yatra", hi: "कलश यात्रा व शोभा यात्रा" },
      { en: "Village Temple Processions", hi: "मंदिर जुलूस व उत्सव" },
    ],
    setupTime: {
      en: "Reaches your home pre-tested 1 hour before Nikasi",
      hi: "निकासी से 1 घंटा पहले पूरी जांच के साथ घर पर हाजिर",
    },
  },
  {
    id: "bhajan-jagran",
    category: "jagran",
    title: { en: "Bhajan Sandhya & Jagran Sound", hi: "भजन संध्या व जागरण साउंड" },
    subtitle: {
      en: "Mataji Jagran · Devotional Night · Live Folk Singers",
      hi: "माताजी जागरण · भजन संध्या · लाइव लोक गायक",
    },
    teaser: {
      en: "Sweet, clear devotional sound built for Marwar singers, harmonium, dholak & manjira — with a live sound operator seated at the desk till morning Aarti.",
      hi: "मारवाड़ के भजन गायकों, ढोलक, हारमोनियम व मंजीरे के लिए मधुर और साफ आवाज़ — सुबह आरती तक अनुभवी ऑपरेटर डेस्क पर मौजूद।",
    },
    speakersLabel: {
      en: "Line-Array PA + 4 Stage Monitors",
      hi: "PA स्पीकर + 4 स्टेज मॉनिटर",
    },
    micsLabel: {
      en: "4 Cordless + Dholak/Harmonium Mics",
      hi: "4 कॉर्डलेस + ढोलक/हारमोनियम माइक",
    },
    lightingLabel: {
      en: "Calm Saffron Sacred Stage Wash",
      hi: "शांत केसरिया सात्विक लाइटिंग",
    },
    powerLabel: {
      en: "All-Night Silent DG Ready",
      hi: "पूरी रात जनरेटर बैकअप तैयार",
    },
    startingPrice: "₹11,000+",
    image: img("jagran-stage.webp"),
    imageAlt: {
      en: "Warmly lit Rajasthani Bhajan Sandhya night stage with folk singer and PA speakers",
      hi: "भजन संध्या व जागरण का गर्म केसरिया लाइट वाला स्टेज और साउंड सिस्टम",
    },
    includes: [
      {
        en: "16–24 channel digital live mixer with smooth vocal echo & zero-feedback tuning",
        hi: "16–24 चैनल डिजिटल लाइव मिक्सर, मीठे इको और जीरो-सीटी ट्यूनिंग के साथ",
      },
      {
        en: "4 stage floor monitors so singers, tabla & harmonium artists hear clearly",
        hi: "गायक, तबला व हारमोनियम कलाकारों के लिए 4 स्टेज फ्लोर मॉनिटर",
      },
      {
        en: "Dedicated cordless vocal mics + instrument mics for dholak, manjira & banjo",
        hi: "कॉर्डलेस गायक माइक + ढोलक, मंजीरा, हारमोनियम और बैंजो के स्पेशल माइक",
      },
      {
        en: "Dedicated sound technician stays on the console right through morning Aarti",
        hi: "सुबह आरती और प्रसाद तक पूरी रात डेस्क पर मौजूद अनुभवी साउंड ऑपरेटर",
      },
    ],
    idealFor: [
      { en: "Mataji Jagran & Bhajan Sandhya", hi: "माताजी जागरण व भजन संध्या" },
      { en: "Mandir Pratishtha & Mela", hi: "मंदिर प्रतिष्ठा व गांव मेला" },
      { en: "Sundarkand & Hanuman Chalisa", hi: "सुंदरकांड पाठ व संकीर्तन" },
    ],
    setupTime: {
      en: "Full soundcheck with singers completed before sunset",
      hi: "सूर्यास्त से पहले गायकों के साथ पूरा साउंड-चेक",
    },
  },
  {
    id: "satsang-katha",
    category: "satsang",
    title: { en: "Satsang & Bhagwat Katha PA", hi: "सत्संग व भागवत कथा साउंड" },
    subtitle: {
      en: "7-Day Bhagwat Katha · Ram Katha · Samaj Sammelan",
      hi: "7-दिवसीय भागवत कथा · राम कथा · समाज सम्मेलन",
    },
    teaser: {
      en: "Evenly placed pandal speakers so elders sitting in front aren't overwhelmed and families in the last row hear every word with calm clarity.",
      hi: "शामियाने में सही दूरी पर लगे स्पीकर ताकि आगे बैठे बुजुर्गों को तेज शोर न लगे और पीछे बैठे हर श्रोता को हर शब्द स्पष्ट सुनाई दे।",
    },
    speakersLabel: {
      en: "Distributed Pandal PA + Delay Tops",
      hi: "पांडाल PA + डिले स्पीकर सेट",
    },
    micsLabel: {
      en: "Podium Gooseneck + Collar + 2 Cordless",
      hi: "पोडियम + कॉलर + 2 कॉर्डलेस माइक",
    },
    lightingLabel: {
      en: "Neat Concealed Stage Wiring",
      hi: "साफ-सुथरी सुरक्षित वायरिंग",
    },
    powerLabel: {
      en: "Multi-Day Reliable Backup",
      hi: "3 से 7 दिन लगातार भरोसेमंद बैकअप",
    },
    startingPrice: "₹9,500+",
    image: img("satsang-pandal.webp"),
    imageAlt: {
      en: "Grand Rajasthani Satsang and Bhagwat Katha pandal with clear PA speaker columns and seated families",
      hi: "भव्य राजस्थानी सत्संग और भागवत कथा का शामियाना, साफ पीए स्पीकर व बैठे श्रद्धालु",
    },
    includes: [
      {
        en: "Distributed delay speakers down the shamiana — crisp speech without harsh loudness",
        hi: "पूरे शामियाने में डिले स्पीकर — बिना कर्कश तेज आवाज़ के दूर तक साफ प्रवचन",
      },
      {
        en: "Gooseneck Vyas Peeth mic, collar mic & backup handheld mics for Katha Vachak",
        hi: "व्यासपीठ पोडियम माइक, कॉलर माइक और अतिरिक्त कॉर्डलेस माइक",
      },
      {
        en: "Reliable 3-day, 5-day, or 7-day setup with daily morning check before Katha begins",
        hi: "3, 5 या 7 दिन की कथा के लिए हर सुबह कथा शुरू होने से पहले जांच",
      },
      {
        en: "Zero-hum power conditioning & tidy taped cable runs safe for elders & children",
        hi: "बिना हम्मिंग की साफ आवाज़ और बुजुर्गों-बच्चों के लिए सुरक्षित केबल व्यवस्था",
      },
    ],
    idealFor: [
      { en: "Shrimad Bhagwat & Ram Katha", hi: "श्रीमद्भागवत एवं राम कथा" },
      { en: "Satsang & Sant Pravachan", hi: "सत्संग एवं संत प्रवचन" },
      { en: "Samaj Sammelan & School Events", hi: "समाज सम्मेलन व स्कूल कार्यक्रम" },
    ],
    setupTime: {
      en: "Installed & tested the evening before Katha Day 1",
      hi: "कथा के पहले दिन से एक शाम पहले पूरा इंस्टॉलेशन",
    },
  },
];

export const VENUE_TIERS: {
  guests: number;
  title: LocalizedText;
  crowd: LocalizedText;
  venue: LocalizedText;
}[] = [
  {
    guests: 200,
    title: { en: "Home Courtyard", hi: "घर-आंगन / छोटा कार्यक्रम" },
    crowd: { en: "100 – 250 Guests", hi: "100 – 250 मेहमान" },
    venue: { en: "Courtyard, Chowk, Small Haldi/Path", hi: "घर का आंगन, छोटा चौक" },
  },
  {
    guests: 600,
    title: { en: "Marriage Garden / Pandal", hi: "मैरिज गार्डन / बड़ा पांडाल" },
    crowd: { en: "300 – 900 Guests", hi: "300 – 900 मेहमान" },
    venue: { en: "Standard Shadi Lawn, Jagran, Katha", hi: "शादी गार्डन, जागरण, कथा" },
  },
  {
    guests: 1200,
    title: { en: "Grand Village Mela / Ground", hi: "बड़ा मेला / विशाल ग्राउंड" },
    crowd: { en: "1,000 – 1,500+ Guests", hi: "1,000 – 1,500+ मेहमान" },
    venue: { en: "Big Wedding, Pratishtha, Long Baraat", hi: "बड़ी शादी, प्रतिष्ठा, लंबी बारात" },
  },
];

export const RIG_ADDONS: RigAddon[] = [
  {
    id: "truss-sharpy",
    label: { en: "Overhead Truss & Sharpy Lights", hi: "एल्युमिनियम ट्रस व शार्पी लाइटिंग" },
    detail: {
      en: "Aluminum truss arch, 8 warm LED Par + 4 Sharpy moving beams",
      hi: "एल्युमिनियम ट्रस, 8 LED पार और 4 शार्पी मूविंग लाइट्स",
    },
    priceDelta: 4500,
    defaultFor: ["shadi"],
  },
  {
    id: "live-singer-pack",
    label: { en: "Live Singer Mics & Stage Monitors", hi: "गायक के माइक व स्टेज मॉनिटर" },
    detail: {
      en: "4 cordless mics + dholak/harmonium mics + 4 floor monitors",
      hi: "4 कॉर्डलेस माइक + ढोलक/हारमोनियम माइक + 4 स्टेज मॉनिटर",
    },
    priceDelta: 3500,
    defaultFor: ["jagran", "satsang"],
  },
  {
    id: "silent-dg",
    label: { en: "Silent Generator Backup", hi: "साइलेंट जनरेटर बैकअप" },
    detail: {
      en: "Uninterrupted backup power for village & outdoor venues",
      hi: "गांव व खुले वेन्यू के लिए बिना रुकावट बिजली बैकअप",
    },
    priceDelta: 3000,
    defaultFor: ["shadi", "jagran"],
  },
  {
    id: "cold-pyro-fog",
    label: { en: "Cold Pyro & Varmala Low-Fog", hi: "वरमाला कोल्ड पायरो व फॉग एंट्री" },
    detail: {
      en: "Safe cold sparkular fountains + couple cloud entry effect",
      hi: "वरमाला व दुल्हा-दुल्हन एंट्री के लिए सुरक्षित कोल्ड पायरो व फॉग",
    },
    priceDelta: 4000,
    defaultFor: [],
  },
  {
    id: "baraat-combo",
    label: { en: "Add Separate Baraat DJ Pickup", hi: "साथ में बारात डीजे पिकअप जोड़ें" },
    detail: {
      en: "Dedicated mobile Bolero bass pickup for Nikasi & Baraat",
      hi: "निकासी और बारात के लिए अलग से हाई-बेस बोलेरो पिकअप",
    },
    priceDelta: 7500,
    defaultFor: [],
  },
];

export const CRAFT_COMPARISON = {
  shadi: {
    badge: { en: "Celebration & Dance", hi: "उत्सव और बारात" },
    title: { en: "Shadi, Sangeet & Baraat", hi: "शादी, संगीत और बारात" },
    points: [
      {
        en: "Deep, felt dhol & dance bass without harsh ear-piercing treble",
        hi: "कान चुभने वाले शोर के बिना दिल से महसूस होने वाला दमदार ढोल और बेस",
      },
      {
        en: "Royal warm-gold & marigold truss lights — never ugly neon club strobes",
        hi: "शाही सुनहरी व केसरिया ट्रस लाइटिंग — भड़कीली क्लब लेज़र नहीं",
      },
      {
        en: "Marwari Banna-Banni, Ghoomar, Dhol mixes + family-friendly Bollywood hits",
        hi: "मारवाड़ी बन्ना-बन्नी, घूमर, ढोल मिक्स और पूरे परिवार के लिए बॉलीवुड गीत",
      },
    ],
  },
  devotional: {
    badge: { en: "Devotional & Sacred", hi: "भक्ति और प्रवचन" },
    title: { en: "Bhajan Sandhya, Jagran & Satsang", hi: "भजन संध्या, जागरण और सत्संग" },
    points: [
      {
        en: "Live operator seated at the digital mixer all night — zero sudden mic whistling",
        hi: "डिजिटल मिक्सर पर पूरी रात मौजूद ऑपरेटर — माइक में अचानक सीटी की परेशानी नहीं",
      },
      {
        en: "Dedicated stage floor monitors so bhajan singers & tabla players stay in sur",
        hi: "गायक, हारमोनियम और तबला कलाकारों के लिए अलग स्टेज मॉनिटर ताकि सुर सधा रहे",
      },
      {
        en: "Balanced pandal delay speakers so elders in row 1 and row 50 hear equally well",
        hi: "पूरे शामियाने में बराबर साफ आवाज़ ताकि आगे और पीछे बैठे हर बुजुर्ग को स्पष्ट सुनाई दे",
      },
    ],
  },
};

export const EVENT_DAY_STEPS: {
  step: string;
  title: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    step: "01",
    title: { en: "Confirm Date & Village", hi: "तारीख व गांव पक्का करें" },
    detail: {
      en: "Quick call or WhatsApp — clear written quote with zero hidden charges.",
      hi: "फोन या व्हाट्सएप पर सीधी बात — बिना किसी छिपे चार्ज के साफ रेट।",
    },
  },
  {
    step: "02",
    title: { en: "Setup 3 Hours Early", hi: "3 घंटे पहले पूरा सेटअप" },
    detail: {
      en: "Our vehicle arrives early so truss, speakers & neat cabling are finished before guests come.",
      hi: "मेहमानों के आने से पहले ही ट्रस, स्पीकर और सुरक्षित वायरिंग तैयार।",
    },
  },
  {
    step: "03",
    title: { en: "Live Soundcheck", hi: "शुरू होने से पहले साउंड-चेक" },
    detail: {
      en: "We test every cordless mic, singer monitor & generator switchover before the program starts.",
      hi: "कार्यक्रम से पहले हर माइक, गायक मॉनिटर व जनरेटर की पूरी जांच।",
    },
  },
  {
    step: "04",
    title: { en: "Team Stays Till End", hi: "अंत तक टीम मौजूद" },
    detail: {
      en: "From first Ganesh Vandana to morning Aarti or Vidaai, our operator stays on the console.",
      hi: "गणेश वंदना से लेकर सुबह आरती या विदाई तक हमारे ऑपरेटर साथ रहते हैं।",
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-shadi",
    src: img("shadi-stage.webp"),
    alt: {
      en: "Rajasthani wedding sangeet stage illuminated with golden beams and marigold decor",
      hi: "सुनहरी लाइटिंग और गेंदे की सजावट वाला राजस्थानी शादी संगीत स्टेज",
    },
    caption: { en: "Grand Shadi & Sangeet Truss", hi: "भव्य शादी और संगीत ट्रस" },
    location: { en: "Marwar Wedding Lawn", hi: "मारवाड़ विवाह गार्डन" },
    tag: { en: "Shadi & Sangeet", hi: "शादी व संगीत" },
    featured: true,
  },
  {
    id: "g-baraat",
    src: img("baraat-pickup.webp"),
    alt: {
      en: "Festive Rajasthan wedding baraat procession with decorated high-bass DJ pickup",
      hi: "सजी हुई हाई-बेस डीजे पिकअप के साथ राजस्थानी बारात जुलूस",
    },
    caption: { en: "Bolero Baraat DJ Pickup", hi: "बोलेरो बारात डीजे पिकअप" },
    location: { en: "Balotra · Siwana", hi: "बालोतरा · सिवाना" },
    tag: { en: "Baraat DJ", hi: "बारात डीजे" },
  },
  {
    id: "g-jagran",
    src: img("jagran-stage.webp"),
    alt: {
      en: "Devotional Bhajan Sandhya night stage with folk artists and serene seated audience",
      hi: "लोक गायकों व श्रद्धालुओं से सजी भजन संध्या का शांत केसरिया स्टेज",
    },
    caption: { en: "All-Night Bhajan Sandhya", hi: "सम्पूर्ण रात्रि भजन संध्या" },
    location: { en: "Bhadrajun · Jasol", hi: "भद्राजून · जसोल" },
    tag: { en: "Jagran & Bhajan", hi: "जागरण व भजन" },
  },
  {
    id: "g-satsang",
    src: img("satsang-pandal.webp"),
    alt: {
      en: "Serene Rajasthani Satsang and Bhagwat Katha shamiana with clear PA sound coverage",
      hi: "सत्संग और भागवत कथा के शामियाने में साफ आवाज वाला पीए साउंड सिस्टम",
    },
    caption: { en: "Bhagwat Katha & Satsang Pandal", hi: "भागवत कथा व सत्संग पांडाल" },
    location: { en: "Jasol · Pachpadra", hi: "जसोल · पचपदरा" },
    tag: { en: "Satsang & Katha", hi: "सत्संग व कथा" },
  },
  {
    id: "g-console",
    src: img("sound-console.webp"),
    alt: {
      en: "Live digital mixing console and wireless microphones tuned for evening Rajasthan program",
      hi: "शाम के कार्यक्रम के लिए तैयार डिजिटल साउंड मिक्सर और कॉर्डलेस माइक",
    },
    caption: { en: "Digital Live Console & Mics", hi: "डिजिटल लाइव मिक्सर व माइक" },
    location: { en: "Zero-Whistle Tuning", hi: "बिना सीटी ट्यूनिंग" },
    tag: { en: "Live Audio Desk", hi: "लाइव साउंड डेस्क" },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "tm-1",
    name: "Mahendra Singh Rathore",
    village: { en: "Jasol, Balotra", hi: "जसोल, बालोतरा" },
    eventType: { en: "Mataji Bhajan Sandhya", hi: "माताजी भजन संध्या" },
    rating: 5,
    quote: {
      en: "Our whole village praised the sound clarity. Even at 3 AM during the main bhajans, not a single mic screeched — the singers themselves complimented Mahadev DJ's stage monitors.",
      hi: "पूरे गांव ने आवाज की सफाई की तारीफ की। रात 3 बजे भी एक बार माइक में सीटी नहीं बजी — खुद भजन गायकों ने महादेव डीजे के मॉनिटर साउंड की सराहना की।",
    },
  },
  {
    id: "tm-2",
    name: "Kailash Choudhary",
    village: { en: "Bhadrajun, Rajasthan", hi: "भद्राजून, राजस्थान" },
    eventType: { en: "Shadi, Sangeet & Baraat", hi: "शादी, संगीत व बारात" },
    rating: 5,
    quote: {
      en: "Booked both the Baraat pickup and the evening truss stage for my sister's wedding. Everything was ready hours early, bass was great, and the boys behaved like family.",
      hi: "बहन की शादी में बारात पिकअप और शाम का ट्रस स्टेज दोनों बुक किए। समय से पहले पूरा सेटअप तैयार था, बेस जबरदस्त था और टीम का व्यवहार बिल्कुल परिवार जैसा था।",
    },
  },
  {
    id: "tm-3",
    name: "Pandit Rameshwar Joshi",
    village: { en: "Pachpadra · Jodhpur", hi: "पचपदरा · जोधपुर" },
    eventType: { en: "7-Day Bhagwat Katha", hi: "7-दिवसीय भागवत कथा" },
    rating: 5,
    quote: {
      en: "For a 7-day Katha with 800 elders seated under a long shamiana, you need calm, clear speech without harsh loudness. Every single day ran smoothly with zero power pause.",
      hi: "800 श्रोताओं के लंबे शामियाने में 7 दिन की कथा के लिए शांत और एकदम साफ आवाज चाहिए होती है। पूरे सातों दिन बिना किसी रुकावट के कार्यक्रम बेहतरीन रहा।",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    question: {
      en: "Which villages and cities around Bhadrajun & Jasol do you cover?",
      hi: "भद्राजून और जसोल के आसपास किन गांवों व शहरों में आपकी सेवा उपलब्ध है?",
    },
    answer: {
      en: "We regularly serve Bhadrajun, Jasol, Balotra, Pachpadra, Siwana, Samdari, Kalyanpur, and Jodhpur — and travel across Western Rajasthan for weddings, Jagrans, and multi-day Kathas.",
      hi: "हम नियमित रूप से भद्राजून, जसोल, बालोतरा, पचपदरा, सिवाना, समदड़ी, कल्याणपुर और जोधपुर में सेवा देते हैं — साथ ही बड़े कार्यक्रमों के लिए पूरे पश्चिमी राजस्थान में आते हैं।",
    },
  },
  {
    question: {
      en: "How do you stop mic whistling during Bhajan Sandhya & Satsang?",
      hi: "भजन संध्या और सत्संग में माइक की सीटी (फीडबैक) कैसे रोकते हैं?",
    },
    answer: {
      en: "We place stage monitors properly behind the singers, tune vocals on a digital live mixer, and keep an experienced operator seated at the desk all night instead of leaving speakers unattended.",
      hi: "हम स्टेज मॉनिटर को सही दिशा में लगाते हैं, डिजिटल मिक्सर पर वोकल ट्यून करते हैं और हमारा अनुभवी ऑपरेटर पूरी रात डेस्क पर बैठा रहता है।",
    },
  },
  {
    question: {
      en: "What if electricity goes out in a village or open farm?",
      hi: "अगर गांव या खुले मैदान में लाइट चली जाए तो क्या व्यवस्था होती है?",
    },
    answer: {
      en: "Our Baraat DJ pickup already carries an onboard generator. For wedding stages, Jagrans, and Kathas, we bring silent generator backup on request so your program never stops.",
      hi: "हमारी बारात डीजे पिकअप में पहले से ऑनबोर्ड जनरेटर लगा होता है। शादी स्टेज, जागरण या कथा के लिए हम अनुरोध पर साइलेंट जनरेटर बैकअप साथ लाते हैं।",
    },
  },
  {
    question: {
      en: "Can we book Baraat pickup + evening Sangeet stage together?",
      hi: "क्या हम बारात पिकअप और शाम का संगीत स्टेज एक साथ कॉम्बो में बुक कर सकते हैं?",
    },
    answer: {
      en: "Yes! Most families book a combined wedding package (Haldi/Sangeet stage + Nikasi Baraat pickup). We offer a combined family rate when booked together.",
      hi: "जी हां! अधिकतर परिवार बारात पिकअप और शाम का संगीत स्टेज एक साथ बुक करते हैं। कॉम्बो बुकिंग पर हम बेहतर पारिवारिक रेट देते हैं।",
    },
  },
  {
    question: {
      en: "How early should we book for Rajasthan Saava (wedding season) dates?",
      hi: "शादी के सावे की तारीखों के लिए कितनी पहले बुकिंग करवानी चाहिए?",
    },
    answer: {
      en: "Peak Saava dates fill 4 to 8 weeks ahead. Tap WhatsApp or call us with your date and village name to check availability right away.",
      hi: "मुख्य सावे की तारीखें 1–2 महीने पहले ही बुक हो जाती हैं। अपनी तारीख और गांव का नाम व्हाट्सएप पर भेजकर अभी उपलब्धता पक्की कर लें।",
    },
  },
];

export const QUICK_WHATSAPP_PRESETS: QuickWhatsAppPreset[] = [
  {
    id: "wa-shadi",
    label: { en: "Ask Shadi & Baraat Rate", hi: "शादी व बारात का रेट पूछें" },
    sublabel: {
      en: "Stage DJ + Baraat Pickup combo",
      hi: "संगीत स्टेज + बारात पिकअप कॉम्बो",
    },
    message: {
      en: "Namaste Mahadev DJ Sound! Please share rates & availability for Shadi Sangeet stage and Baraat DJ pickup.",
      hi: "नमस्ते महादेव डीजे साउंड! कृपया शादी संगीत स्टेज और बारात डीजे पिकअप के रेट व तारीख की उपलब्धता बताएं।",
    },
  },
  {
    id: "wa-jagran",
    label: { en: "Ask Jagran / Bhajan Sound", hi: "जागरण / भजन संध्या साउंड पूछें" },
    sublabel: {
      en: "Live singer mics + monitors + mixer",
      hi: "गायक माइक + मॉनिटर + डिजिटल मिक्सर",
    },
    message: {
      en: "Namaste Mahadev DJ Sound! We need clear live sound with singer monitors for a Bhajan Sandhya / Jagran. Please share details.",
      hi: "नमस्ते महादेव डीजे साउंड! हमें भजन संध्या / जागरण के लिए लाइव गायक मॉनिटर व साफ साउंड चाहिए। कृपया जानकारी व रेट बताएं।",
    },
  },
  {
    id: "wa-satsang",
    label: { en: "Ask Katha / Satsang PA", hi: "कथा / सत्संग साउंड पूछें" },
    sublabel: {
      en: "Multi-day Bhagwat Katha / Pandal PA",
      hi: "भागवत कथा व शामियाना पांडाल PA",
    },
    message: {
      en: "Namaste Mahadev DJ Sound! We are organizing a Satsang / Bhagwat Katha and need clear pandal PA sound. Please share availability.",
      hi: "नमस्ते महादेव डीजे साउंड! हमें सत्संग / भागवत कथा के लिए पूरे पांडाल का साफ PA साउंड चाहिए। कृपया उपलब्धता बताएं।",
    },
  },
];

export const UI_COPY = {
  bookNow: { en: "Book Your Date", hi: "तारीख बुक करें" },
  whatsappChat: { en: "WhatsApp", hi: "व्हाट्सएप" },
  callDirect: { en: "Call Now", hi: "सीधे कॉल करें" },
  askOnWhatsApp: { en: "Ask Rate on WhatsApp", hi: "व्हाट्सएप पर रेट पूछें" },
  viewChecklist: { en: "Full Gear List", hi: "सामान की पूरी लिस्ट" },
  planBudget: { en: "Check Setup & Budget", hi: "सेटअप व खर्च देखें" },
};
