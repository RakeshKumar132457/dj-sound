import type {
  EventModeId,
  LocalizedText,
  RigAddon,
  RigEstimateInput,
  RigEstimateOutput,
} from "@/types/event";

const BASE_PRICING: Record<EventModeId, number> = {
  shadi: 15000,
  baraat: 9000,
  jagran: 11000,
  satsang: 9500,
};

const EQ_PROFILES: Record<EventModeId, number[]> = {
  shadi: [92, 96, 84, 68, 58, 66, 76, 84, 78, 70],
  baraat: [98, 94, 88, 74, 64, 70, 80, 74, 66, 58],
  jagran: [52, 62, 74, 88, 94, 92, 84, 76, 68, 60],
  satsang: [36, 48, 66, 90, 98, 94, 82, 70, 56, 44],
};

function buildMicsKit(
  mode: EventModeId,
  hasLiveSingerPack: boolean
): LocalizedText {
  if (mode === "jagran") {
    return hasLiveSingerPack
      ? {
          en: "4 Cordless Mics + Harmonium/Dholak Mics + 4 Stage Monitors + Digital Mixer",
          hi: "4 कॉर्डलेस माइक + ढोलक/हारमोनियम माइक + 4 स्टेज मॉनिटर + डिजिटल मिक्सर",
        }
      : {
          en: "2 Cordless Mics + 2 Instrument Mics + 2 Floor Monitors + Live Mixer",
          hi: "2 कॉर्डलेस माइक + 2 साज माइक + 2 स्टेज मॉनिटर + लाइव मिक्सर",
        };
  }

  if (mode === "satsang") {
    return hasLiveSingerPack
      ? {
          en: "Podium Gooseneck + Collar Mic + 4 Cordless Mics + 4 Artist Monitors",
          hi: "पोडियम माइक + कॉलर माइक + 4 कॉर्डलेस माइक + 4 स्टेज मॉनिटर",
        }
      : {
          en: "Katha Vachak Podium & Collar Mic + 2 Cordless Mics + Speech Mixer",
          hi: "कथावाचक के लिए पोडियम व कॉलर माइक + 2 कॉर्डलेस माइक + स्पीच मिक्सर",
        };
  }

  if (mode === "baraat") {
    return hasLiveSingerPack
      ? {
          en: "2 Cordless Announcement Mics + Live Dhol Pickup Mic",
          hi: "2 कॉर्डलेस माइक + लाइव ढोल माइक सेटअप",
        }
      : {
          en: "1 Cordless Mic for Baraat Announcements & DJ Operator",
          hi: "बारात एनाउंसमेंट के लिए 1 कॉर्डलेस माइक व डीजे ऑपरेटर",
        };
  }

  return hasLiveSingerPack
    ? {
        en: "4 Cordless Mics + Live Singer Mixer + 4 Stage Floor Monitors",
        hi: "4 कॉर्डलेस माइक + लाइव गायक मिक्सर + 4 स्टेज मॉनिटर",
      }
    : {
        en: "2 Cordless Mics for Sangeet Anchoring & Family Performances",
        hi: "संगीत एनाउंसमेंट व फैमिली परफॉर्मेंस के लिए 2 कॉर्डलेस माइक",
      };
}

function buildLightingSummary(
  mode: EventModeId,
  hasTruss: boolean,
  hasPyro: boolean
): LocalizedText {
  const partsEn: string[] = [];
  const partsHi: string[] = [];

  if (hasTruss) {
    partsEn.push("Overhead Aluminum Truss + 8 LED Par + 4 Sharpy Moving Heads");
    partsHi.push("एल्युमिनियम ट्रस + 8 LED पार + 4 शार्पी मूविंग लाइट्स");
  } else if (mode === "baraat") {
    partsEn.push("Festive Pickup LED Frame + Marigold-Ready Truss Bar");
    partsHi.push("पिकअप पर त्योहारी LED फ्रेम व फूल सजावट ट्रस");
  } else if (mode === "jagran" || mode === "satsang") {
    partsEn.push("Warm Saffron Stage Wash Lights (Calm, Eye-Friendly Glow)");
    partsHi.push("शांत केसरिया स्टेज लाइट्स (आंखों को सुकून देने वाली रोशनी)");
  } else {
    partsEn.push("4 Warm LED Stage Par Lights on Stands");
    partsHi.push("स्टैंड पर 4 वॉर्म LED स्टेज पार लाइट्स");
  }

  if (hasPyro) {
    partsEn.push("Cold Pyro Sparkular Fountains + Low-Fog Entry");
    partsHi.push("कोल्ड पायरो फाउंटेन + वरमाला लो-फॉग एंट्री");
  }

  return {
    en: partsEn.join(" + "),
    hi: partsHi.join(" + "),
  };
}

function buildPowerSummary(mode: EventModeId, hasSilentDg: boolean): LocalizedText {
  if (mode === "baraat") {
    return hasSilentDg
      ? {
          en: "Onboard Pickup Generator + Extra Standby Silent Backup",
          hi: "गाड़ी में ऑनबोर्ड जनरेटर + अतिरिक्त साइलेंट बैकअप",
        }
      : {
          en: "Onboard Pickup Power Built-In (Zero Wire-Tangle Stops)",
          hi: "गाड़ी में जनरेटर साथ लगा हुआ (बिना रुकावट बारात साउंड)",
        };
  }

  if (hasSilentDg) {
    return {
      en: "Dedicated Silent Generator Backup Included (Zero Power Cuts)",
      hi: "साइलेंट जनरेटर बैकअप साथ शामिल (बिजली जाने पर भी कार्यक्रम जारी)",
    };
  }

  return {
    en: "Runs on Venue 3-Phase / Local Power (Add Silent Generator Above if Needed)",
    hi: "वेन्यू की बिजली पर चलेगा (गांव के लिए ऊपर से साइलेंट जनरेटर चुन सकते हैं)",
  };
}

function buildCoverageSummary(mode: EventModeId, guests: number): LocalizedText {
  if (mode === "baraat") {
    return guests > 500
      ? {
          en: "Long Village / Town Baraat Procession (~500–1,500 Baraatis)",
          hi: "बड़ी व लंबी बारात के लिए दूर तक दमदार आवाज़ (~500–1,500 बाराती)",
        }
      : {
          en: "Standard Nikasi & Baraat Street Procession (~100–500 Baraatis)",
          hi: "निकासी व बारात की पूरी गली में साफ और दमदार बेस (~100–500 बाराती)",
        };
  }

  if (guests > 900) {
    return {
      en: `Large Open Ground / Big Village Pandal (~${guests.toLocaleString("en-IN")}+ Guests)`,
      hi: `बड़ा मेला ग्राउंड / विशाल गांव का पांडाल (~${guests.toLocaleString("en-IN")}+ मेहमान)`,
    };
  }

  if (guests > 500) {
    return {
      en: `Full Marriage Garden / Long Shamiana (~${guests.toLocaleString("en-IN")} Guests)`,
      hi: `बड़ा मैरिज गार्डन / लंबा शामियाना (~${guests.toLocaleString("en-IN")} मेहमान)`,
    };
  }

  if (guests > 250) {
    return {
      en: `Medium Courtyard / Garden Lawn (~${guests.toLocaleString("en-IN")} Guests)`,
      hi: `मध्यम मैरिज गार्डन / बड़ा आंगन (~${guests.toLocaleString("en-IN")} मेहमान)`,
    };
  }

  return {
    en: `Home Courtyard / Family Gathering (~${guests.toLocaleString("en-IN")} Guests)`,
    hi: `घर-आंगन / पारिवारिक कार्यक्रम (~${guests.toLocaleString("en-IN")} मेहमान)`,
  };
}

/**
 * Computes speaker setup, honest physical equipment packing list, crew size,
 * and transparent indicative INR budget range based on event type, crowd size, and add-ons.
 */
export function calculateRigEstimate(
  input: RigEstimateInput,
  addons: RigAddon[]
): RigEstimateOutput {
  const guests = Math.max(100, Math.min(1500, input.guests));
  // Baraat pickup mode already IS a mobile Baraat pickup — ignore redundant baraat-combo add-on
  const effectiveAddonIds =
    input.eventMode === "baraat"
      ? input.addonIds.filter((id) => id !== "baraat-combo")
      : input.addonIds;
  const selectedAddons = addons.filter((a) => effectiveAddonIds.includes(a.id));
  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.priceDelta, 0);

  const hasTruss = effectiveAddonIds.includes("truss-sharpy");
  const hasLiveSingerPack = effectiveAddonIds.includes("live-singer-pack");
  const hasSilentDg = effectiveAddonIds.includes("silent-dg");
  const hasPyro = effectiveAddonIds.includes("cold-pyro-fog");
  const hasBaraatCombo = effectiveAddonIds.includes("baraat-combo");

  let watts = 6000;
  let crewSize = 2;
  let setupHours = 2;
  let crowdSurcharge = 0;
  let speakerConfig: LocalizedText = {
    en: '2 Dual-18" Bass Boxes + 4 Line-Array Tops',
    hi: '2 ड्यूल-18" बेस बॉक्स + 4 लाइन-अरे टॉप स्पीकर',
  };

  if (guests > 900) {
    watts = 22000;
    crewSize = 5;
    setupHours = 4;
    crowdSurcharge = 9500;
    speakerConfig = {
      en: '8 Dual-18" Subwoofers + 8 Concert Line-Array Tops + 4 Stage Monitors',
      hi: '8 ड्यूल-18" सबवूफर + 8 कॉन्सर्ट लाइन-अरे टॉप + 4 स्टेज मॉनिटर',
    };
  } else if (guests > 500) {
    watts = 14000;
    crewSize = 4;
    setupHours = 3;
    crowdSurcharge = 5500;
    speakerConfig = {
      en: '4 Dual-18" Bass Boxes + 6 Line-Array Tops + 4 Stage Monitors',
      hi: '4 ड्यूल-18" बेस बॉक्स + 6 लाइन-अरे टॉप + 4 स्टेज मॉनिटर',
    };
  } else if (guests > 250) {
    watts = 9500;
    crewSize = 3;
    setupHours = 2.5;
    crowdSurcharge = 2500;
    speakerConfig = {
      en: "4 Heavy Bass Cabinets + 4 Tops + 2 Floor Monitors",
      hi: "4 हैवी बेस कैबिनेट + 4 टॉप + 2 फ्लोर मॉनिटर",
    };
  }

  if (input.eventMode === "baraat") {
    speakerConfig = {
      en:
        guests > 500
          ? "Grand Baraat DJ Pickup · 6 Heavy Bass + 4 Tops + Onboard Inverter/DG"
          : "Mobile Baraat DJ Pickup · 4 Heavy Bass + 4 Tops + LED Truss",
      hi:
        guests > 500
          ? "ग्रैंड बारात डीजे पिकअप · 6 हैवी बेस + 4 टॉप + ऑनबोर्ड जनरेटर"
          : "मोबाइल बारात डीजे पिकअप · 4 हैवी बेस + 4 टॉप + एलईडी ट्रस",
    };
  } else if (input.eventMode === "satsang" && guests > 500) {
    speakerConfig = {
      en:
        guests > 900
          ? "8 Distributed Pandal PA Columns + 4 Delay Speakers + 4 Stage Monitors"
          : "6 Distributed Pandal PA Tops + 2 Delay Speakers + 2 Stage Monitors",
      hi:
        guests > 900
          ? "पूरे पांडाल में 8 PA कॉलम + 4 डिले स्पीकर + 4 स्टेज मॉनिटर"
          : "लंबे पांडाल में 6 PA स्पीकर + 2 डिले स्पीकर + 2 स्टेज मॉनिटर",
    };
  }

  const base = BASE_PRICING[input.eventMode] + crowdSurcharge + addonTotal;
  const minPrice = Math.round(base / 500) * 500;
  const maxPrice = Math.round((base * 1.22) / 500) * 500;

  const vehicleNote: LocalizedText =
    input.eventMode === "baraat"
      ? {
          en: "1 Decorated Bolero DJ Pickup arrives pre-tested",
          hi: "1 सजी हुई बोलेरो डीजे पिकअप पूरी जांच के साथ आती है",
        }
      : hasBaraatCombo
        ? {
            en: "Stage Sound Vehicle + Separate Baraat DJ Pickup both included",
            hi: "स्टेज साउंड गाड़ी + अलग से बारात डीजे पिकअप दोनों शामिल",
          }
        : {
            en:
              guests > 500
                ? "Full Stage Sound Truck + Truss & Cabling Crew"
                : "Dedicated Sound Pickup with Full Wiring & Backup Cables",
            hi:
              guests > 500
                ? "बड़ा साउंड व ट्रस वाहन, पूरी वायरिंग और टीम के साथ"
                : "साउंड पिकअप गाड़ी, साफ वायरिंग और एक्स्ट्रा केबल के साथ",
          };

  return {
    watts,
    speakerConfig,
    crewSize,
    setupHours,
    minPrice,
    maxPrice,
    eqProfile: EQ_PROFILES[input.eventMode],
    packing: {
      micsKit: buildMicsKit(input.eventMode, hasLiveSingerPack),
      lightingSummary: buildLightingSummary(input.eventMode, hasTruss, hasPyro),
      powerSummary: buildPowerSummary(input.eventMode, hasSilentDg),
      coverageSummary: buildCoverageSummary(input.eventMode, guests),
      vehicleNote,
    },
  };
}
