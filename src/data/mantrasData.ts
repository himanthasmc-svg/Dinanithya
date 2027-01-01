import {
  GANESHA_BASE64 as ganeshaImg,
  SHIVA_BASE64 as shivaImg,
  DEVI_BASE64 as deviImg,
  SARASWATI_LAKSHMI_BASE64 as saraswatiLakshmiImg,
  DATTATREYA_HANUMAN_BASE64 as dattatreyaHanumanImg,
} from "./embeddedImagesBase64";

import { MANTRAS_PART_1 } from "./mantrasPart1";
import { MANTRAS_PART_2 } from "./mantrasPart2";
import { MANTRAS_PART_3 } from "./mantrasPart3";
import { MANTRAS_PART_4 } from "./mantrasPart4";
import { NEW_MANTRAS_PART5 } from "./mantrasPart5New";
import { PILGRIMAGE_NEW_MANTRAS } from "./mantrasPart6Pilgrimage";
import { SHANMUKHA_MANTRA_ITEM } from "./shanmukhaStotrasData";

export type DeityCategory =
  | "ganesha"
  | "shiva"
  | "devi"
  | "saraswati_lakshmi"
  | "dattatreya_hanuman";

export type LanguageCode =
  | "kn"
  | "sa"
  | "hi"
  | "en"
  | "te"
  | "ta"
  | "ml"
  | "mr"
  | "gu"
  | "bn"
  | "or"
  | "pa"
  | "as"
  | "kok"
  | "tcy"
  | "ne"
  | "mai"
  | "mni"
  | "ks"
  | "sd"
  | "doi"
  | "brx";

export interface LanguageOption {
  code: LanguageCode;
  labelNative: string;
  labelEn: string;
  scriptName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "kn", labelNative: "ಕನ್ನಡ", labelEn: "Kannada (Default)", scriptName: "Kannada" },
  { code: "sa", labelNative: "संस्कृतम्", labelEn: "Sanskrit", scriptName: "Devanagari" },
  { code: "hi", labelNative: "हिन्दी", labelEn: "Hindi", scriptName: "Devanagari" },
  { code: "en", labelNative: "English (IAST)", labelEn: "English", scriptName: "Roman / IAST" },
  { code: "te", labelNative: "తెలుగు", labelEn: "Telugu", scriptName: "Telugu" },
  { code: "ta", labelNative: "தமிழ்", labelEn: "Tamil", scriptName: "Tamil" },
  { code: "ml", labelNative: "മലയാളം", labelEn: "Malayalam", scriptName: "Malayalam" },
  { code: "mr", labelNative: "मराठी", labelEn: "Marathi", scriptName: "Devanagari" },
  { code: "gu", labelNative: "ગુજરાતી", labelEn: "Gujarati", scriptName: "Gujarati" },
  { code: "bn", labelNative: "বাংলা", labelEn: "Bengali", scriptName: "Bengali" },
  { code: "or", labelNative: "ଓଡ଼ିଆ", labelEn: "Odia", scriptName: "Odia" },
  { code: "pa", labelNative: "ਪੰਜਾਬੀ", labelEn: "Punjabi", scriptName: "Gurmukhi" },
  { code: "as", labelNative: "অসমীয়া", labelEn: "Assamese", scriptName: "Assamese" },
  { code: "kok", labelNative: "कोंकणी", labelEn: "Konkani", scriptName: "Devanagari" },
  { code: "tcy", labelNative: "ತುಳು", labelEn: "Tulu", scriptName: "Kannada" },
  { code: "ne", labelNative: "नेपाली", labelEn: "Nepali", scriptName: "Devanagari" },
  { code: "mai", labelNative: "मैथिली", labelEn: "Maithili", scriptName: "Devanagari" },
  { code: "mni", labelNative: "মৈতৈলোন্", labelEn: "Manipuri", scriptName: "Bengali" },
  { code: "ks", labelNative: "कॉशुर", labelEn: "Kashmiri", scriptName: "Devanagari" },
  { code: "sd", labelNative: "सिन्धी", labelEn: "Sindhi", scriptName: "Devanagari" },
  { code: "doi", labelNative: "डोगरी", labelEn: "Dogri", scriptName: "Devanagari" },
  { code: "brx", labelNative: "बड़ो", labelEn: "Bodo", scriptName: "Devanagari" },
];

export interface DeityVisualMeta {
  id: DeityCategory;
  nameKn: string;
  nameEn: string;
  nameSa: string;
  imageUrl: string;
  invocationKn: string;
  invocationSa: string;
  accentColor: string;
}

export const DEITY_VISUALS: Record<DeityCategory, DeityVisualMeta> = {
  ganesha: {
    id: "ganesha",
    nameKn: "ಶ್ರೀ ಮಹಾಗಣಪತಿ ಮತ್ತು ಪ್ರಾತಃ ಸ್ಮರಣೆ",
    nameEn: "Lord Sri Maha Ganapathi",
    nameSa: "श्री महागणपतिः",
    imageUrl: ganeshaImg,
    invocationKn: "ಓಂ ಗಂ ಗಣಪತಯೇ ನಮಃ | ನಿರ್ವಿಘ್ನಂ ಕುರು ಮೇ ದೇವ ಸರ್ವಕಾರ್ಯೇಷು ಸರ್ವದಾ",
    invocationSa: "ॐ गं गणपतये नमः । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा",
    accentColor: "#B8332A",
  },
  shiva: {
    id: "shiva",
    nameKn: "ಶ್ರೀ ಮೃತ್ಯುಂಜಯ ಸದಾಶಿವ ಮತ್ತು ಕಾಲಭೈರವ",
    nameEn: "Lord Sadashiva, Mrityunjaya & Kalabhairava",
    nameSa: "श्री सदाशिवः महामृत्युञ्जयः",
    imageUrl: shivaImg,
    invocationKn: "ಓಂ ನಮಃ ಶಿವಾಯ | ರುದ್ರಂ ಪಶುಪತಿಂ ಸ್ಥಾಣುಂ ನೀಲಕಂಠಮುಮಾಪತಿಮ್",
    invocationSa: "ॐ नमः शिवाय । रुद्रं पशुपतिं स्थाणुं नीलकण्ठमुमापतिम्",
    accentColor: "#9E6B18",
  },
  devi: {
    id: "devi",
    nameKn: "ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿ, ಲಲಿತಾ ಮತ್ತು ಮಹಾಕಾಳಿ",
    nameEn: "Goddess Durga, Chamundeshwari & Lalita",
    nameSa: "श्री चामुण्डेश्वरी ललिता महात्रिपुरसुन्दरी",
    imageUrl: deviImg,
    invocationKn: "ಓಂ ಐಂ ಹ್ರೀಂ ಕ್ಲೀಂ ಚಾಮುಂಡಾಯೈ ವಿಚ್ಛೇ | ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಶಿವೇ ಸರ್ವಾರ್ಥ ಸಾಧಿಕೇ",
    invocationSa: "ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे । सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके",
    accentColor: "#B8332A",
  },
  saraswati_lakshmi: {
    id: "saraswati_lakshmi",
    nameKn: "ಶ್ರೀ ಗಾಯತ್ರೀ, ಮಹಾಲಕ್ಷ್ಮೀ ಮತ್ತು ಶ್ಯಾಮಲಾ ಸರಸ್ವತಿ",
    nameEn: "Goddess Gayatri, Mahalakshmi & Saraswati",
    nameSa: "श्री गायत्री महालक्ष्मी श्यामला सरस्वती",
    imageUrl: saraswatiLakshmiImg,
    invocationKn: "ಓಂ ಭೂರ್ಭುವಃ ಸ್ವಃ ತತ್ಸವಿತುರ್ವರೇಣ್ಯಂ ಭರ್ಗೋ ದೇವಸ್ಯ ಧೀಮಹಿ ಧಿಯೋ ಯೋ ನಃ ಪ್ರಚೋದಯಾತ್",
    invocationSa: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्",
    accentColor: "#B8860B",
  },
  dattatreya_hanuman: {
    id: "dattatreya_hanuman",
    nameKn: "ಶ್ರೀ ಗುರು ದತ್ತಾತ್ರೇಯ, ಆಂಜನೇಯ ಮತ್ತು ನವಗ್ರಹ",
    nameEn: "Lord Dattatreya, Hanuman & Navagraha",
    nameSa: "श्री गुरुदत्तात्रेयः हनुमन्तः नवग्रहाश्च",
    imageUrl: dattatreyaHanumanImg,
    invocationKn: "ಓಂ ನಮೋ ಭಗವತೇ ದತ್ತಾತ್ರೇಯಾಯ ಸ್ಮರಣಮಾತ್ರಸಂತುಷ್ಟಾಯ | ಮನೋಜವಂ ಮಾರುತತುಲ್ಯವೇಗಂ",
    invocationSa: "ॐ नमो भगवते दत्तात्रेयाय स्मरणमात्रसन्तुष्टाय",
    accentColor: "#8B5A2B",
  },
};

export interface MantraStanza {
  headingKn?: string;
  verseKn: string;
  meaningKn: string;
  meaningEn: string;
  meaningHi?: string;
}

export interface MantraItem {
  id: string;
  orderNumber: number;
  pdfPages: string;
  deityCategory: DeityCategory;
  deitySpecificNameKn: string;
  deitySpecificNameEn: string;
  titleKn: string;
  titleSa: string;
  titleEn: string;
  authorOrSourceKn?: string;
  authorOrSourceEn?: string;
  stanzas?: MantraStanza[];
  kannadaText: string;
  meaningKn: string;
  meaningEn: string;
  meaningHi?: string;
  benefitsKn: string;
  benefitsEn: string;
  chantCountRecommendation: number;
  customAudioUrl?: string;
  customImageUrl?: string;
  customTranslations?: Partial<
    Record<
      LanguageCode,
      {
        title?: string;
        text?: string;
        meaning?: string;
      }
    >
  >;
}

const ALL_BASE_MANTRAS: MantraItem[] = [
  ...MANTRAS_PART_1,
  ...MANTRAS_PART_2,
  ...MANTRAS_PART_3,
  ...MANTRAS_PART_4,
];

const SHIFTED_AFTER_NEW_THREE_IDS = [
  "ashtadasha-shaktipeetha-stotram", // #32
  "durga-dwatrimshannamavali",       // #33 (swapped with #34)
  "dasha-mahavidya-stotra",          // #34 (swapped with #33)
  "ashtabhairava-namavali",          // #35
  "yantrodharaka-hanumat-stotram",   // #36
  "shani-kavacham-barbarika-gayatri",// #37
  "barbareeka-gayatri-mantra",       // #38
];

const shiftedSet = new Set(SHIFTED_AFTER_NEW_THREE_IDS);
const baseById = new Map<string, MantraItem>(
  ALL_BASE_MANTRAS.map((m) => [m.id, m])
);

const ayigiriIdx = ALL_BASE_MANTRAS.findIndex((m) => m.id === "ayigiri-nandini-5-stanzas");
const splitIdx = ayigiriIdx >= 0 ? ayigiriIdx + 1 : 27;
const firstSectionMantras = ALL_BASE_MANTRAS.slice(0, splitIdx);
const newThreeStotras = [
  NEW_MANTRAS_PART5["sri-ashtalakshmi-stotram"],
  NEW_MANTRAS_PART5["sri-mahalakshmyashtakam"],
  NEW_MANTRAS_PART5["swarnagouri-mahagouri-stotras"],
];
const shiftedSixMantras = SHIFTED_AFTER_NEW_THREE_IDS.map((id) => baseById.get(id)!).filter(
  Boolean
);
const remainingMantrasAfterShift = ALL_BASE_MANTRAS.slice(splitIdx).filter(
  (m) => !shiftedSet.has(m.id) && m.id !== "daily-morning-to-evening-mantras"
);
const dailyRoutineFinalTab = baseById.get("daily-morning-to-evening-mantras");

const RAW_ORDERED_MANTRAS: MantraItem[] = [
  ...firstSectionMantras,
  ...newThreeStotras,
  ...shiftedSixMantras,
  ...remainingMantrasAfterShift,
  PILGRIMAGE_NEW_MANTRAS["dwipanchashat-shaktipeetha-stotram"],
  PILGRIMAGE_NEW_MANTRAS["chausath-yogini-stotra-temples"],
  NEW_MANTRAS_PART5["japa-mantras"],
  ...(dailyRoutineFinalTab ? [dailyRoutineFinalTab] : []), // Tab #58
  SHANMUKHA_MANTRA_ITEM, // Final Tab (#59 — Sri Shanmukha Stotras)
];

// Place Sri Devi Khadgamala Stotram (#19) immediately after #18 Sri Gayatri Stuti, followed by Shiva Tandava Stotram (#20)
const khadgamalaIdx = RAW_ORDERED_MANTRAS.findIndex(
  (m) => m.id === "sri-devi-khadgamala-stotram"
);
const tandavaIdx = RAW_ORDERED_MANTRAS.findIndex(
  (m) => m.id === "shiva-tandava-stotram"
);
if (khadgamalaIdx >= 0 && tandavaIdx >= 0 && khadgamalaIdx > tandavaIdx) {
  const [khadgamalaItem] = RAW_ORDERED_MANTRAS.splice(khadgamalaIdx, 1);
  RAW_ORDERED_MANTRAS.splice(tandavaIdx, 0, khadgamalaItem);
}

export const INITIAL_MANTRAS: MantraItem[] = RAW_ORDERED_MANTRAS.map((item, idx) => ({
  ...item,
  orderNumber: item.id === "sankalpa-mantra" ? 0 : idx,
}));
