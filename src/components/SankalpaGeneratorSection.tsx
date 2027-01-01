import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Volume2, Copy, Check, Compass, User } from "lucide-react";
import { transliterateFromKannada } from "../utils/indicTransliterator";

export interface GotraOption {
  kn: string;
  sa: string;
  en: string;
}

export const VEDIC_GOTRAS: GotraOption[] = [
  {
    kn: "ಶ್ರೀ ರಂಭಾಪುರಿ ಪೀಠ- ವೀರ",
    sa: "श्री रम्भापुरी पीठ- वीर",
    en: "Sri Rambhapuri Peetha- Veera",
  },
  {
    kn: "ಶ್ರೀ ಉಜ್ಜಯಿನಿ ಪೀಠ- ನಂದಿ",
    sa: "श्री उज्जयिनी पीठ- नन्दि",
    en: "Sri Ujjayini Peetha- Nandi",
  },
  {
    kn: "ಶ್ರೀ ಕೇದಾರ ಪೀಠ- ಭೃಂಗಿ",
    sa: "श्री केदार पीठ- भृङ्गि",
    en: "Sri Kedara Peetha- Bhringi",
  },
  {
    kn: "ಶ್ರೀ ಶೈಲ ಪೀಠ- ವೃಷಭ",
    sa: "श्री शैल पीठ- वृषभ",
    en: "Sri Shaila Peetha- Vrishabha",
  },
  {
    kn: "ಶ್ರೀ ಕಾಶಿ ಪೀಠ- ಸ್ಕಂದ",
    sa: "श्री काशी पीठ- स्कन्द",
    en: "Sri Kashi Peetha- Skanda",
  },
  { kn: "ಕಾಶ್ಯಪ", sa: "काश्यप", en: "Kashyapa" },
  { kn: "ಭಾರದ್ವಾಜ", sa: "भारद्वाज", en: "Bharadwaja" },
  { kn: "ವಸಿಷ್ಠ", sa: "वसिष्ठ", en: "Vasishtha" },
  { kn: "ವಿಶ್ವಾಮಿತ್ರ", sa: "विश्वामित्र", en: "Vishwamitra" },
  { kn: "ಗೌತಮ", sa: "गौतम", en: "Gautama" },
  { kn: "ಜಮದಗ್ನಿ", sa: "जमदग्नि", en: "Jamadagni" },
  { kn: "ಅತ್ರಿ", sa: "अत्रि", en: "Atri" },
  { kn: "ಅಗಸ್ತ್ಯ", sa: "अगस्त्य", en: "Agastya" },
  { kn: "ಕೌಂಡಿನ್ಯ", sa: "कौण्डिन्य", en: "Kaundinya" },
  { kn: "ಹರಿತ", sa: "हरित", en: "Harita" },
  { kn: "ಶಾಂಡಿಲ್ಯ", sa: "शाण्डिल्य", en: "Shandilya" },
  { kn: "ಶ್ರೀವತ್ಸ", sa: "श्रीवत्स", en: "Srivatsa" },
  { kn: "ಗಾರ್ಗ್ಯ", sa: "गार्ग्य", en: "Gargya" },
  { kn: "ಕೌಶಿಕ", sa: "कौशिक", en: "Kaushika" },
  { kn: "ಮೌದ್ಗಲ್ಯ", sa: "मौद्गल्य", en: "Maudgalya" },
  { kn: "ಆಂಗೀರಸ", sa: "आङ्गीरस", en: "Angirasa" },
  { kn: "ವತ್ಸ", sa: "वत्स", en: "Vatsa" },
  { kn: "ಶಿವ ಗೋತ್ರ", sa: "शिव गोत्र", en: "Shiva Gotra" },
  { kn: "ಅಚ್ಯುತ ಗೋತ್ರ", sa: "अच्युत गोत्र", en: "Achyuta Gotra" },
];

export interface NakshatraOption {
  num: number;
  kn: string;
  sa: string;
  en: string;
}

export const NAKSHATRA_LIST: NakshatraOption[] = [
  { num: 1, kn: "ಅಶ್ವಿನಿ", sa: "अश्विनी", en: "Ashwini" },
  { num: 2, kn: "ಭರಣಿ", sa: "भरणी", en: "Bharani" },
  { num: 3, kn: "ಕೃತ್ತಿಕಾ", sa: "कृत्तिका", en: "Krittika" },
  { num: 4, kn: "ರೋಹಿಣಿ", sa: "रोहिणी", en: "Rohini" },
  { num: 5, kn: "ಮೃಗಶಿರಾ", sa: "मृगशिरा", en: "Mrigashira" },
  { num: 6, kn: "ಆರ್ದ್ರಾ", sa: "आर्द्रा", en: "Ardra" },
  { num: 7, kn: "ಪುನರ್ವಸು", sa: "पुनर्वसु", en: "Punarvasu" },
  { num: 8, kn: "ಪುಷ್ಯ", sa: "पुष्य", en: "Pushya" },
  { num: 9, kn: "ಆಶ್ಲೇಷಾ", sa: "आश्लेषा", en: "Ashlesha" },
  { num: 10, kn: "ಮಘಾ", sa: "मघा", en: "Magha" },
  { num: 11, kn: "ಪೂರ್ವ ಫಲ್ಗುಣಿ", sa: "पूर्व फाल्गुनी", en: "Purva Phalguni" },
  { num: 12, kn: "ಉತ್ತರ ಫಲ್ಗುಣಿ", sa: "उत्तर फाल्गुनी", en: "Uttara Phalguni" },
  { num: 13, kn: "ಹಸ್ತ", sa: "हस्त", en: "Hasta" },
  { num: 14, kn: "ಚಿತ್ರಾ", sa: "चित्रा", en: "Chitra" },
  { num: 15, kn: "ಸ್ವಾತಿ", sa: "स्वाती", en: "Swati" },
  { num: 16, kn: "ವಿಶಾಖಾ", sa: "विशाखा", en: "Vishakha" },
  { num: 17, kn: "ಅನುರಾಧಾ", sa: "अनुराधा", en: "Anuradha" },
  { num: 18, kn: "ಜ್ಯೇಷ್ಠಾ", sa: "ज्येष्ठा", en: "Jyeshtha" },
  { num: 19, kn: "ಮೂಲಾ", sa: "मूला", en: "Mula" },
  { num: 20, kn: "ಪೂರ್ವಾಷಾಢಾ", sa: "पूर्वाषाढा", en: "Purva Ashadha" },
  { num: 21, kn: "ಉತ್ತರಾಷಾಢಾ", sa: "उत्तराषाढा", en: "Uttara Ashadha" },
  { num: 22, kn: "ಶ್ರವಣ", sa: "श्रवण", en: "Shravana" },
  { num: 23, kn: "ಧನಿಷ್ಠಾ", sa: "धनिष्ठा", en: "Dhanishta" },
  { num: 24, kn: "ಶತಭಿಷಾ", sa: "शतभिषा", en: "Shatabhisha" },
  { num: 25, kn: "ಪೂರ್ವ ಭಾದ್ರಪದ", sa: "पूर्व भाद्रपदा", en: "Purva Bhadrapada" },
  { num: 26, kn: "ಉತ್ತರ ಭಾದ್ರಪದ", sa: "उत्तर भाद्रपदा", en: "Uttara Bhadrapada" },
  { num: 27, kn: "ರೇವತಿ", sa: "रेवती", en: "Revati" },
];

export const RASHI_LIST = [
  { kn: "ಮೇಷ", sa: "मेष", en: "Mesha (Aries)" },
  { kn: "ವೃಷಭ", sa: "वृषभ", en: "Vrishabha (Taurus)" },
  { kn: "ಮಿಥುನ", sa: "मिथुन", en: "Mithuna (Gemini)" },
  { kn: "ಕರ್ಕಾಟಕ", sa: "कर्काटक", en: "Karkataka (Cancer)" },
  { kn: "ಸಿಂಹ", sa: "सिंह", en: "Simha (Leo)" },
  { kn: "ಕನ್ಯಾ", sa: "कन्या", en: "Kanya (Virgo)" },
  { kn: "ತುಲಾ", sa: "तुला", en: "Tula (Libra)" },
  { kn: "ವೃಶ್ಚಿಕ", sa: "वृश्चिक", en: "Vrishchika (Scorpio)" },
  { kn: "ಧನು", sa: "धनु", en: "Dhanu (Sagittarius)" },
  { kn: "ಮಕರ", sa: "मकर", en: "Makara (Capricorn)" },
  { kn: "ಕುಂಭ", sa: "कुम्भ", en: "Kumbha (Aquarius)" },
  { kn: "ಮೀನ", sa: "मीन", en: "Meena (Pisces)" },
];

export const VARA_BY_DAY = [
  { kn: "ಭಾನುವಾಸರೇ (ರವಿವಾರ)", sa: "भानुवासरे (रविवारे)", en: "Sunday (Bhanuvasara)" },
  { kn: "ಇಂದುವಾಸರೇ (ಸೋಮವಾರ)", sa: "इन्दुवासरे (सोमवारे)", en: "Monday (Induvasara)" },
  { kn: "ಭೌಮವಾಸರೇ (ಮಂಗಳವಾರ)", sa: "भौमवासरे (मङ्गलवारे)", en: "Tuesday (Bhaumavasara)" },
  { kn: "ಸೌಮ್ಯವಾಸರೇ (ಬುಧವಾರ)", sa: "सौम्यवासरे (बुधवारे)", en: "Wednesday (Saumyavasara)" },
  { kn: "ಗುರುವಾಸರೇ (ಗುರುವಾರ)", sa: "गुरुवासरे (गुरुवारे)", en: "Thursday (Guruvasara)" },
  { kn: "ಭೃಗುವಾಸರೇ (ಶುಕ್ರವಾರ)", sa: "भृगुवासरे (शुक्रवारे)", en: "Friday (Bhriguvasara)" },
  { kn: "ಸ್ಥಿರವಾಸರೇ (ಶನಿವಾರ)", sa: "स्थिरवासरे (शनिवारे)", en: "Saturday (Sthiravasara)" },
];

export interface SamvatsaraManvantaraOption {
  num: number;
  kn: string;
  sa: string;
  en: string;
}

export const SAMVATSARA_MANVANTARA_60_LIST: SamvatsaraManvantaraOption[] = [
  { num: 1, kn: "ಪ್ರಭವ", sa: "प्रभव", en: "Prabhava" },
  { num: 2, kn: "ವಿಭವ", sa: "विभव", en: "Vibhava" },
  { num: 3, kn: "ಶುಕ್ಲ", sa: "शुक्ल", en: "Shukla" },
  { num: 4, kn: "ಪ್ರಮೋದೂತ", sa: "प्रमोदूत", en: "Pramoduta" },
  { num: 5, kn: "ಪ್ರಜೋತ್ಪತ್ತಿ", sa: "प्रजोत्पत्ति", en: "Prajotpatti" },
  { num: 6, kn: "ಆಂಗೀರಸ", sa: "आङ्गीरस", en: "Angirasa" },
  { num: 7, kn: "ಶ್ರೀಮುಖ", sa: "श्रीमुख", en: "Srimukha" },
  { num: 8, kn: "ಭಾವ", sa: "भाव", en: "Bhava" },
  { num: 9, kn: "ಯುವ", sa: "युव", en: "Yuva" },
  { num: 10, kn: "ಧಾತೃ", sa: "धातृ", en: "Dhatri" },
  { num: 11, kn: "ಈಶ್ವರ", sa: "ईश्वर", en: "Ishwara" },
  { num: 12, kn: "ಬಹುಧಾನ್ಯ", sa: "बहुधान्य", en: "Bahudhanya" },
  { num: 13, kn: "ಪ್ರಮಾಥಿ", sa: "प्रमाथि", en: "Pramathi" },
  { num: 14, kn: "ವಿಕ್ರಮ", sa: "विक्रम", en: "Vikrama" },
  { num: 15, kn: "ವೃಷ (ವಿಷು)", sa: "वृष (विषु)", en: "Vrisha (Vishu)" },
  { num: 16, kn: "ಚಿತ್ರಭಾನು", sa: "चित्रभानु", en: "Chitrabhanu" },
  { num: 17, kn: "ಸ್ವಭಾನು", sa: "स्वभानु", en: "Svabhanu" },
  { num: 18, kn: "ತಾರಣ", sa: "तारण", en: "Tarana" },
  { num: 19, kn: "ಪಾರ್ಥಿವ", sa: "पार्थिव", en: "Parthiva" },
  { num: 20, kn: "ವ್ಯಯ", sa: "व्यय", en: "Vyaya" },
  { num: 21, kn: "ಸರ್ವಜಿತ್", sa: "सर्वजित्", en: "Sarvajit" },
  { num: 22, kn: "ಸರ್ವಧಾರಿ", sa: "सर्वधारि", en: "Sarvadhari" },
  { num: 23, kn: "ವಿರೋಧಿ", sa: "विरोधि", en: "Virodhi" },
  { num: 24, kn: "ವಿಕೃತಿ", sa: "विकृति", en: "Vikriti" },
  { num: 25, kn: "ಖರ", sa: "खर", en: "Khara" },
  { num: 26, kn: "ನಂದನ", sa: "नन्दन", en: "Nandana" },
  { num: 27, kn: "ವಿಜಯ", sa: "विजय", en: "Vijaya" },
  { num: 28, kn: "ಜಯ", sa: "जय", en: "Jaya" },
  { num: 29, kn: "ಮನ್ಮಥ", sa: "मन्मथ", en: "Manmatha" },
  { num: 30, kn: "ದುರ್ಮುಖಿ", sa: "दुर्मुखि", en: "Durmukhi" },
  { num: 31, kn: "ಹೇವಿಳಂಬಿ", sa: "हेविळम्बि", en: "Hevilambi" },
  { num: 32, kn: "ವಿಳಂಬಿ", sa: "विळम्बि", en: "Vilambi" },
  { num: 33, kn: "ವಿಕಾರಿ", sa: "विकारि", en: "Vikari" },
  { num: 34, kn: "ಶಾರ್ವರಿ", sa: "शार्वरि", en: "Sharvari" },
  { num: 35, kn: "ಪ್ಲವ", sa: "प्लव", en: "Plava" },
  { num: 36, kn: "ಶುಭಕೃತ್", sa: "शुभकृत्", en: "Shubhakrit" },
  { num: 37, kn: "ಶೋಭಕೃತ್", sa: "शोभकृत्", en: "Shobhakrit" },
  { num: 38, kn: "ಕ್ರೋಧಿ", sa: "क्रोधि", en: "Krodhi" },
  { num: 39, kn: "ವಿಶ್ವಾವಸು", sa: "विश्वावसु", en: "Vishwavasu" },
  { num: 40, kn: "ಪರಾಭವ", sa: "पराभव", en: "Parabhava" },
  { num: 41, kn: "ಪ್ಲವಂಗ", sa: "प्लवङ्ग", en: "Plavanga" },
  { num: 42, kn: "ಕೀಲಕ", sa: "कीलक", en: "Kilaka" },
  { num: 43, kn: "ಸೌಮ್ಯ", sa: "सौम्य", en: "Saumya" },
  { num: 44, kn: "ಸಾಧಾರಣ", sa: "साधारण", en: "Sadharana" },
  { num: 45, kn: "ವಿರೋಧಿಕೃತ್", sa: "विरोधिकृत्", en: "Virodhikrit" },
  { num: 46, kn: "ಪರಿಧಾವಿ", sa: "परिधावि", en: "Paridhavi" },
  { num: 47, kn: "ಪ್ರಮಾದೀಚ", sa: "प्रमादीच", en: "Pramadicha" },
  { num: 48, kn: "ಆನಂದ", sa: "आनन्द", en: "Ananda" },
  { num: 49, kn: "ರಾಕ್ಷಸ", sa: "राक्षस", en: "Rakshasa" },
  { num: 50, kn: "ನಳ (ಅನಲ)", sa: "नळ (अनल)", en: "Nala (Anala)" },
  { num: 51, kn: "ಪಿಂಗಲ", sa: "पिङ्गल", en: "Pingala" },
  { num: 52, kn: "ಕಾಳಯುಕ್ತಿ", sa: "काळयुक्ति", en: "Kalayukti" },
  { num: 53, kn: "ಸಿದ್ಧಾರ್ಥಿ", sa: "सिद्धार्थि", en: "Siddharthi" },
  { num: 54, kn: "ರೌದ್ರಿ", sa: "रौद्रि", en: "Raudri" },
  { num: 55, kn: "ದುರ್ಮತಿ", sa: "दुर्मति", en: "Durmati" },
  { num: 56, kn: "ದುಂದುಭಿ", sa: "दुन्दुभि", en: "Dundubhi" },
  { num: 57, kn: "ರುಧಿರೋದ್ಗಾರಿ", sa: "रुधिरोद्गारि", en: "Rudhirodgari" },
  { num: 58, kn: "ರಕ್ತಾಕ್ಷಿ", sa: "रक्ताक्षि", en: "Raktakshi" },
  { num: 59, kn: "ಕ್ರೋಧನ", sa: "क्रोधन", en: "Krodhana" },
  { num: 60, kn: "ಅಕ್ಷಯ", sa: "अक्षय", en: "Akshaya" },
];

export const MANVANTARA_LIST = [
  { kn: "ವೈವಸ್ವತಮನ್ವಂತರೇ", sa: "वैवस्वतमन्वन्तरे", en: "7. Vaivasvata Manvantara (Current)" },
  { kn: "ಸ್ವಾಯಂಭುವಮನ್ವಂತರೇ", sa: "स्वायम्भुवमन्वन्तरे", en: "1. Svayambhuva Manvantara" },
  { kn: "ಸ್ವಾರೋಚಿಷಮನ್ವಂತರೇ", sa: "स्वारोचिषमन्वन्तरे", en: "2. Svarochisha Manvantara" },
  { kn: "ಉತ್ತಮಮನ್ವಂತರೇ", sa: "उत्तममन्वन्तरे", en: "3. Uttama Manvantara" },
  { kn: "ತಾಮಸಮನ್ವಂತರೇ", sa: "तामसमन्वन्तरे", en: "4. Tamasa Manvantara" },
  { kn: "ರೈವತಮನ್ವಂತರೇ", sa: "रैवतमन्वन्तरे", en: "5. Raivata Manvantara" },
  { kn: "ಚಾಕ್ಷುಷಮನ್ವಂತರೇ", sa: "चाक्षुषमन्वन्तरे", en: "6. Chakshusha Manvantara" },
  { kn: "ಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "सावर्णिमन्वन्तरे", en: "8. Savarni Manvantara" },
  { kn: "ದಕ್ಷಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "दक्षसावर्णिमन्वन्तरे", en: "9. Daksha Savarni Manvantara" },
  { kn: "ಬ್ರಹ್ಮಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "ब्रह्मसावर्णिमन्वन्तरे", en: "10. Brahma Savarni Manvantara" },
  { kn: "ಧರ್ಮಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "धर्मसावर्णिमन्वन्तरे", en: "11. Dharma Savarni Manvantara" },
  { kn: "ರುದ್ರಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "रुद्रसावर्णिमन्वन्तरे", en: "12. Rudra Savarni Manvantara" },
  { kn: "ದೇವಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "देवसावर्णिमन्वन्तरे", en: "13. Deva Savarni Manvantara" },
  { kn: "ಇಂದ್ರಸಾವರ್ಣಿಮನ್ವಂತರೇ", sa: "इन्द्रसावर्णिमन्वन्तरे", en: "14. Indra Savarni Manvantara" },
];

export const GOTRA_OPTIONS = VEDIC_GOTRAS;
export const NAKSHATRA_OPTIONS = NAKSHATRA_LIST;
export const RASHI_OPTIONS = RASHI_LIST;
export const VARA_OPTIONS = VARA_BY_DAY;
export const SAMVATSARA_60_OPTIONS = SAMVATSARA_MANVANTARA_60_LIST;
export const PAKSHA_OPTIONS = [
  { kn: "ಶುಕ್ಲ ಪಕ್ಷೇ", en: "Shukla Paksha" },
  { kn: "ಕೃಷ್ಣ ಪಕ್ಷೇ", en: "Krishna Paksha" },
];
export const TITHI_OPTIONS = [
  "ಪಾಡ್ಯ",
  "ಬಿದಿಗೆ",
  "ತದಿಗೆ",
  "ಚೌತಿ",
  "ಪಂಚಮಿ",
  "ಷಷ್ಠಿ",
  "ಸಪ್ತಮಿ",
  "ಅಷ್ಟಮಿ",
  "ನವಮಿ",
  "ದಶಮಿ",
  "ಏಕಾದಶಿ",
  "ದ್ವಾದಶಿ",
  "ತ್ರಯೋದಶಿ",
  "ಚತುರ್ದಶಿ",
  "ಪೌರ್ಣಮಿ",
  "ಅಮಾವಾಸ್ಯೆ",
  "ಶುಭ ತಿಥೌ",
];
export const SANKALPA_PURPOSES = [
  {
    kn: "ಸಕುಟುಂಬಸ್ಯ ಕ್ಷೇಮ-ಸ್ಥೈರ್ಯ-ವೀರ್ಯ-ವಿಜಯ-ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ",
    en: "Family Health, Stability, Victory & Prosperity",
  },
  {
    kn: "ಸಕಲ ಗ್ರಹದೋಷ ನಿವಾರಣಾರ್ಥಂ ಮತ್ತು ಶಾಂತಿ ಪ್ರಾಪ್ತ್ಯರ್ಥಂ",
    en: "Removal of Planetary Afflictions & Peace",
  },
  {
    kn: "ವಿದ್ಯಾ-ಬುದ್ಧಿ-ಜ್ಞಾನ-ಸಿದ್ಧಿ ಪ್ರಾಪ್ತ್ಯರ್ಥಂ",
    en: "Attainment of Knowledge, Wisdom & Success",
  },
  {
    kn: "ಅಷ್ಟೈಶ್ವರ್ಯ ಮತ್ತು ಸುವರ್ಣ ವೃಷ್ಟಿ ಪ್ರಾಪ್ತ್ಯರ್ಥಂ",
    en: "Eightfold Wealth & Abundance",
  },
];

/**
 * Automatically calculates today's lunar Panchanga (Samvatsara/Manvantara 60-cycle,
 * Paksha, Tithi, Vara, Nakshatra, Rashi) from astronomical cycles for the given date.
 */
export function computeTodayPanchanga(date: Date = new Date()): {
  samvatsaraKn: string;
  manvantaraKn: string;
  pakshaKn: string;
  tithiKn: string;
  varaKn: string;
  nakshatraKn: string;
  rashiKn: string;
  dateLabelKn: string;
} {
  // Reference New Moon (Amavasya end): Jan 11, 2024 11:57 UTC
  const refNewMoonMs = Date.UTC(2024, 0, 11, 11, 57, 0);
  const synodicMonthDays = 29.530588853;
  const siderealMonthDays = 27.321661;

  const elapsedDays = (date.getTime() - refNewMoonMs) / (1000 * 60 * 60 * 24);

  // 0. 60-Cycle (Samvatsara / Manvantara 60-cycle) calculation based on Chaitra Shukla Pratipada (Ugadi ~late March)
  const year = date.getFullYear();
  const month = date.getMonth(); // 0 = Jan, 2 = March, 3 = April
  const day = date.getDate();
  const effectiveCycleYear = month > 2 || (month === 2 && day >= 22) ? year : year - 1;
  // 1987 Ugadi started #1 Prabhava (index 0)
  const samvatsaraIndex = (((effectiveCycleYear - 1987) % 60) + 60) % 60;
  const samvatsaraKn =
    SAMVATSARA_MANVANTARA_60_LIST[samvatsaraIndex]?.kn ||
    SAMVATSARA_MANVANTARA_60_LIST[39].kn;
  const manvantaraKn = MANVANTARA_LIST[0].kn;

  // 1. Synodic cycle for Paksha and Tithi (30 Tithis per synodic month)
  const synodicPhase =
    ((elapsedDays % synodicMonthDays) + synodicMonthDays) % synodicMonthDays;
  const tithiIndex30 = Math.floor((synodicPhase / synodicMonthDays) * 30); // 0..29
  const isShukla = tithiIndex30 < 15;
  const pakshaKn = isShukla ? "ಶುಕ್ಲ ಪಕ್ಷೇ" : "ಕೃಷ್ಣ ಪಕ್ಷೇ";

  const tithiNames14 = [
    "ಪಾಡ್ಯ",
    "ಬಿದಿಗೆ",
    "ತದಿಗೆ",
    "ಚೌತಿ",
    "ಪಂಚಮಿ",
    "ಷಷ್ಠಿ",
    "ಸಪ್ತಮಿ",
    "ಅಷ್ಟಮಿ",
    "ನವಮಿ",
    "ದಶಮಿ",
    "ಏಕಾದಶಿ",
    "ದ್ವಾದಶಿ",
    "ತ್ರಯೋದಶಿ",
    "ಚತುರ್ದಶಿ",
  ];
  const withinPakshaIdx = tithiIndex30 % 15; // 0..14
  const tithiKn =
    withinPakshaIdx === 14
      ? isShukla
        ? "ಪೌರ್ಣಮಿ"
        : "ಅಮಾವಾಸ್ಯೆ"
      : tithiNames14[withinPakshaIdx] || "ಪಾಡ್ಯ";

  // 2. Vara (Weekday)
  const varaKn = (VARA_BY_DAY[date.getDay()] || VARA_BY_DAY[0]).kn;

  // 3. Sidereal cycle for Nakshatra (27 Nakshatras) and Rashi (12 Rashis)
  const refSiderealDeg = 266.0;
  const moonSiderealDeg =
    (((refSiderealDeg + (elapsedDays / siderealMonthDays) * 360) % 360) +
      360) %
    360;

  const nakIndex = Math.floor(moonSiderealDeg / (360 / 27)) % 27;
  const rashiIndex = Math.floor(moonSiderealDeg / 30) % 12;

  const nakshatraKn = NAKSHATRA_LIST[nakIndex]?.kn || NAKSHATRA_LIST[0].kn;
  const rashiKn = RASHI_LIST[rashiIndex]?.kn || RASHI_LIST[0].kn;

  const dateLabelKn = date.toLocaleDateString("kn-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return {
    samvatsaraKn,
    manvantaraKn,
    pakshaKn,
    tithiKn,
    varaKn,
    nakshatraKn,
    rashiKn,
    dateLabelKn,
  };
}

const SANKALPA_STORAGE_KEY = "nitya_pathana_sankalpa_profile_v4";

interface SankalpaProfile {
  gotraKn: string;
  customGotra: string;
  devoteeName: string;
  samvatsaraKn: string;
  manvantaraKn: string;
  varaKn: string;
  nakshatraKn: string;
  rashiKn: string;
  pakshaKn: string;
  tithiKn: string;
  purposeKn: string;
  autoDateStamp?: string;
}

export const SankalpaGeneratorSection: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const todayPanchanga = computeTodayPanchanga();
  const todayKey = new Date().toISOString().slice(0, 10);

  const [profile, setProfile] = useState<SankalpaProfile>(() => {
    try {
      const saved = localStorage.getItem(SANKALPA_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SankalpaProfile;
        const normalizePeethaGotra = (g: string | undefined) => {
          if (!g) return VEDIC_GOTRAS[0].kn;
          if (g.includes("ರಂಭಾಪುರಿ")) return VEDIC_GOTRAS[0].kn;
          if (g.includes("ಉಜ್ಜಯಿನಿ")) return VEDIC_GOTRAS[1].kn;
          if (g.includes("ಕೇದಾರ")) return VEDIC_GOTRAS[2].kn;
          if (g.includes("ಶೈಲ")) return VEDIC_GOTRAS[3].kn;
          if (g.includes("ಕಾಶಿ")) return VEDIC_GOTRAS[4].kn;
          return g;
        };
        const normalizedGotra = normalizePeethaGotra(parsed.gotraKn);
        // Always auto-update day's Samvatsara/Manvantara, Vara, Rashi, Nakshatra, Paksha & Tithi when a new day starts
        if (parsed.autoDateStamp !== todayKey) {
          return {
            ...parsed,
            gotraKn: normalizedGotra,
            samvatsaraKn: todayPanchanga.samvatsaraKn,
            manvantaraKn: parsed.manvantaraKn || todayPanchanga.manvantaraKn,
            varaKn: todayPanchanga.varaKn,
            nakshatraKn: todayPanchanga.nakshatraKn,
            rashiKn: todayPanchanga.rashiKn,
            pakshaKn: todayPanchanga.pakshaKn,
            tithiKn: todayPanchanga.tithiKn,
            autoDateStamp: todayKey,
          };
        }
        return {
          ...parsed,
          gotraKn: normalizedGotra,
          samvatsaraKn: parsed.samvatsaraKn || todayPanchanga.samvatsaraKn,
          manvantaraKn: parsed.manvantaraKn || todayPanchanga.manvantaraKn,
          varaKn: parsed.varaKn || todayPanchanga.varaKn,
        };
      }
    } catch {
      // ignore
    }
    return {
      gotraKn: VEDIC_GOTRAS[0].kn,
      customGotra: "",
      devoteeName: "ಶ್ರೀ ಭಕ್ತ",
      samvatsaraKn: todayPanchanga.samvatsaraKn,
      manvantaraKn: todayPanchanga.manvantaraKn,
      varaKn: todayPanchanga.varaKn,
      nakshatraKn: todayPanchanga.nakshatraKn,
      rashiKn: todayPanchanga.rashiKn,
      pakshaKn: todayPanchanga.pakshaKn,
      tithiKn: todayPanchanga.tithiKn,
      purposeKn:
        "ಸಕುಟುಂಬಸ್ಯ ಕ್ಷೇಮ-ಸ್ಥೈರ್ಯ-ವೀರ್ಯ-ವಿಜಯ-ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ",
      autoDateStamp: todayKey,
    };
  });

  // Default to showing ONLY Kannada ("kn"), with selectable language options for Sanskrit ("sa") and English ("en")
  const [activeScriptTab, setActiveScriptTab] = useState<
    "kn" | "sa" | "en"
  >("kn");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SANKALPA_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const selectedVaraObj =
    VARA_BY_DAY.find((v) => v.kn === profile.varaKn) ||
    VARA_BY_DAY[new Date().getDay()] ||
    VARA_BY_DAY[0];
  const selectedSamvatsaraObj =
    SAMVATSARA_MANVANTARA_60_LIST.find((s) => s.kn === profile.samvatsaraKn) ||
    SAMVATSARA_MANVANTARA_60_LIST[39];
  const selectedManvantaraObj =
    MANVANTARA_LIST.find((m) => m.kn === profile.manvantaraKn) ||
    MANVANTARA_LIST[0];
  const selectedGotraObj =
    VEDIC_GOTRAS.find((g) => g.kn === profile.gotraKn) || VEDIC_GOTRAS[0];
  const selectedNakshatraObj =
    NAKSHATRA_LIST.find((n) => n.kn === profile.nakshatraKn) ||
    NAKSHATRA_LIST[0];
  const selectedRashiObj =
    RASHI_LIST.find((r) => r.kn === profile.rashiKn) || RASHI_LIST[0];

  const finalGotraKn = profile.customGotra.trim() || selectedGotraObj.kn;
  const finalGotraSa = profile.customGotra.trim()
    ? transliterateFromKannada(profile.customGotra.trim(), "sa")
    : selectedGotraObj.sa;
  const finalGotraEn = profile.customGotra.trim()
    ? transliterateFromKannada(profile.customGotra.trim(), "en")
    : selectedGotraObj.en;

  const finalNameKn = profile.devoteeName.trim() || "ಶ್ರೀ ಭಕ್ತ";
  const finalNameSa = transliterateFromKannada(finalNameKn, "sa");
  const finalNameEn = transliterateFromKannada(finalNameKn, "en");

  const pakshaSa =
    profile.pakshaKn === "ಶುಕ್ಲ ಪಕ್ಷೇ" ? "शुक्ल पक्षे" : "कृष्ण पक्षे";
  const pakshaEn =
    profile.pakshaKn === "ಶುಕ್ಲ ಪಕ್ಷೇ" ? "Shukla Paksha" : "Krishna Paksha";
  const tithiSa = transliterateFromKannada(profile.tithiKn, "sa");
  const tithiEn = transliterateFromKannada(profile.tithiKn, "en");
  const purposeSa = transliterateFromKannada(profile.purposeKn, "sa");
  const purposeEn = transliterateFromKannada(profile.purposeKn, "en");

  // Note: "ಬೌದ್ಧಾವತಾರೇ ರಾಮಕ್ಷೇತ್ರೇ" removed after "ಶಾಲಿವಾಹನ ಶಕೇ" as requested, and 60-Samvatsara/Manvantara + Vara included
  const sankalpaKannada = `ಓಂ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ । ಹರಿಃ ಓಂ ॥
ಆಚಮ್ಯ । ಪ್ರಾಣಾನಾಯಮ್ಯ । ದೇಶಕಾಲೌ ಸಂಕೀರ್ತ್ಯ ।
ಶುಭೇ ಶೋಭನೇ ಮುಹೂರ್ತೇ ಅದ್ಯ ಬ್ರಹ್ಮಣಃ ದ್ವಿತೀಯಪರಾರ್ಧೇ ಶ್ವೇತವರಾಹಕಲ್ಪೇ ${selectedManvantaraObj.kn} ಕಲಿಯುಗೇ ಪ್ರಥಮಪಾದೇ ಜಂಬೂದ್ವೀಪೇ ಭರತವರ್ಷೇ ಭರತಖಂಡೇ ದಂಡಕಾರಣ್ಯೇ ಗೋದಾವರ್ಯಾಃ ದಕ್ಷಿಣೇ ತೀರೇ ಶಾಲಿವಾಹನ ಶಕೇ ಅಸ್ಮಿನ್ ವರ್ತಮಾನೇ ವ್ಯಾವಹಾರಿಕೇ ಚಾಂದ್ರಮಾನೇನ ಶ್ರೀ ${selectedSamvatsaraObj.kn} ನಾಮ ಸಂವತ್ಸರೇ, ${profile.pakshaKn}, ${profile.tithiKn}, ${selectedVaraObj.kn}, ${selectedNakshatraObj.kn} ನಕ್ಷತ್ರ ಯುಕ್ತಾಯಾಂ ಶುಭಯೋಗ ಶುಭಕರಣ ಏವಂಗುಣ ವಿಶೇಷಣ ವಿಶಿಷ್ಟಾಯಾಂ ಶುಭತಿಥೌ —

ಮಮ ಉಪಾತ್ತ ಸಮಸ್ತ ದುರಿತಕ್ಷಯದ್ವಾರಾ ಶ್ರೀ ಪರಮೇಶ್ವರ / ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ / ಇಷ್ಟದೇವತಾ ಪ್ರೀತ್ಯರ್ಥಂ,
"${finalGotraKn}" ಗೋತ್ರೋದ್ಭವಸ್ಯ, "${selectedNakshatraObj.kn}" ನಕ್ಷತ್ರೇ "${selectedRashiObj.kn}" ರಾಶೌ ಜಾತಸ್ಯ, "${finalNameKn}" ನಾಮಧೇಯಸ್ಯ ಮಮ ಸಹಕುಟುಂಬಸ್ಯ ${profile.purposeKn} ನಿತ್ಯ ಪೂಜಾ-ಧ್ಯಾನ-ಸ್ತೋತ್ರ ಪಾರಾಯಣಂ ಚ ಕರಿಷ್ಯೇ ॥`;

  const sankalpaSanskrit = `ॐ श्री गुरुभ्यो नमः । हरिः ॐ ॥
आचम्य । प्राणानायम्य । देशकालौ सङ्कीर्त्य ।
शुभे शोभने मुहूर्ते अद्य ब्रह्मणः द्वितीयपरार्धे श्वेतवराहकल्पे ${selectedManvantaraObj.sa} कलियुगे प्रथमपादे जम्बूद्वीपे भारतवर्षे भरतखण्डे दण्डकारण्ये गोदावर्याः दक्षिणे तीरे शालिवाहन शके अस्मिन् वर्तमाने व्यावहारिके चान्द्रमानेन श्री ${selectedSamvatsaraObj.sa} नाम संवत्सरे, ${pakshaSa}, ${tithiSa}, ${selectedVaraObj.sa}, ${selectedNakshatraObj.sa} नक्षत्र युक्तायां शुभयोग शुभकरण एवङ्गुण विशेषण विशिष्टायां शुभतिथौ —

मम उपात्त समस्त दुरितक्षयद्वारा श्री परमेश्वर / श्री महालक्ष्मी / इष्टदेवता प्रीत्यर्थं,
"${finalGotraSa}" गोत्रोद्भवस्य, "${selectedNakshatraObj.sa}" नक्षत्रे "${selectedRashiObj.sa}" राशौ जातस्य, "${finalNameSa}" नामधेयस्य मम सहकुटुम्बस्य ${purposeSa} नित्य पूजा-ध्यान-स्तोत्र पारायणं च करिष्ये ॥`;

  const sankalpaEnglish = `Om Sri Gurubhyo Namah | Harih Om ||
Achamya | Prananayamya | Deshakalau Sankirtya |
Shubhe Shobhane Muhurte Adya Brahmanah Dwitiya-Parardhe Shwetavaraha-Kalpe ${selectedManvantaraObj.en} Kaliyuge Prathama-Pade Jambudwipe Bharata-Varshe Bharata-Khande Dandakaranye Godavaryah Dakshine Tire Shalivahana Shake Asmin Vartamane Vyavaharike Chandramanena Sri ${selectedSamvatsaraObj.en} Nama Samvatsare, ${pakshaEn}, ${tithiEn}, ${selectedVaraObj.en}, ${selectedNakshatraObj.en} Nakshatra Yuktayam Shubhayoga Shubhakarana Evanguna Visheshana Vishishtayam Shubhatithau —

Mama Upatta Samasta Duritakshayadwara Sri Parameshwara / Sri Mahalakshmi / Ishtadevata Prityartham,
Born in "${finalGotraEn}" Gotra, under "${selectedNakshatraObj.en}" Nakshatra and "${selectedRashiObj.en}" Rashi, named "${finalNameEn}", along with my family, for ${purposeEn}, I now perform the daily Puja, Dhyana, and Stotra Parayanam ||`;

  // Blue highlight badge for all edited / dynamically selected details in Sankalpa
  const blueDetailClass =
    "text-blue-600 dark:text-sky-400 font-bold underline decoration-blue-400/60 bg-blue-50/80 dark:bg-blue-950/60 px-1.5 py-0.5 rounded-md mx-0.5";

  const handleCopy = () => {
    const textToCopy =
      activeScriptTab === "sa"
        ? sankalpaSanskrit
        : activeScriptTab === "en"
        ? sankalpaEnglish
        : sankalpaKannada;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const [isReciting, setIsReciting] = useState(false);
  const reciteTimerRef = useRef<number | null>(null);
  const reciteRunIdRef = useRef<number>(0);

  const clearReciteTimer = () => {
    if (reciteTimerRef.current !== null && typeof window !== "undefined") {
      window.clearInterval(reciteTimerRef.current);
      reciteTimerRef.current = null;
    }
  };

  const stopSankalpaRecitation = () => {
    reciteRunIdRef.current += 1;
    clearReciteTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    setIsReciting(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("sankalpa-geo-stage", {
          detail: { stage: -1, isReciting: false },
        })
      );
    }
  };

  useEffect(() => {
    const onExternalStop = (ev: Event) => {
      const detail = (ev as CustomEvent<{ stage: number; isReciting: boolean }>).detail;
      if (detail && detail.isReciting === false) {
        reciteRunIdRef.current += 1;
        clearReciteTimer();
        setIsReciting(false);
      }
    };
    window.addEventListener("sankalpa-geo-stage", onExternalStop);
    return () => {
      window.removeEventListener("sankalpa-geo-stage", onExternalStop);
      reciteRunIdRef.current += 1;
      clearReciteTimer();
      if (typeof window !== "undefined") {
        if ("speechSynthesis" in window) {
          try {
            window.speechSynthesis.cancel();
          } catch {}
        }
        window.dispatchEvent(
          new CustomEvent("sankalpa-geo-stage", {
            detail: { stage: -1, isReciting: false },
          })
        );
      }
    };
  }, []);

  const handleSpeakSankalpa = () => {
    if (typeof window === "undefined") return;
    if (isReciting) {
      stopSankalpaRecitation();
      return;
    }
    const myRunId = reciteRunIdRef.current + 1;
    reciteRunIdRef.current = myRunId;
    clearReciteTimer();

    const textToSpeak =
      activeScriptTab === "sa"
        ? sankalpaSanskrit
        : activeScriptTab === "en"
        ? sankalpaEnglish
        : sankalpaKannada;

    const emitStage = (stage: number, active: boolean) => {
      window.dispatchEvent(
        new CustomEvent("sankalpa-geo-stage", {
          detail: { stage, isReciting: active },
        })
      );
    };

    const idxJambu = Math.max(0, textToSpeak.search(/ಜಂಬೂ|जम्बू|Jambudwipe/i));
    const idxBharata = Math.max(idxJambu + 10, textToSpeak.search(/ಭರತವರ್ಷ|भारतवर्ष|Bharata-Varshe/i));
    const idxDanda = Math.max(idxBharata + 10, textToSpeak.search(/ದಂಡಕಾರಣ್ಯ|ದಕ್ಷಿಣಾಪಥ|दण्डकारण्ये|Dandakaranye/i));
    const idxRivers = Math.max(idxDanda + 10, textToSpeak.search(/ಗೋದಾವರ್|गोदावर्या|Godavaryah/i));
    const idxSwagrihe = Math.max(idxRivers + 12, textToSpeak.search(/ಗೋತ್ರೋದ್ಭವ|गोत्रोद्भव|Born in/i));

    setIsReciting(true);
    emitStage(0, true);

    let stageIdx = 0;

    const pickIndicVoice = (): SpeechSynthesisVoice | null => {
      if (typeof window.speechSynthesis === "undefined") return null;
      try {
        const voices = window.speechSynthesis.getVoices() || [];
        const preferredPrefix = activeScriptTab === "sa" ? "sa" : "kn";
        return (
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(preferredPrefix)) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("kn")) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("sa")) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("hi")) ||
          null
        );
      } catch {
        return null;
      }
    };

    const chosenVoice = pickIndicVoice();
    if (typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }

    if (chosenVoice && typeof window.speechSynthesis !== "undefined") {
      const u = new SpeechSynthesisUtterance(textToSpeak);
      u.voice = chosenVoice;
      u.lang = chosenVoice.lang;
      u.rate = 0.88;

      let gotBoundary = false;
      u.onboundary = (ev) => {
        if (myRunId !== reciteRunIdRef.current) return;
        gotBoundary = true;
        const ch = ev.charIndex || 0;
        let nextStage = 0;
        if (ch >= idxSwagrihe) nextStage = 4;
        else if (ch >= idxRivers) nextStage = 3;
        else if (ch >= idxDanda) nextStage = 2;
        else if (ch >= idxBharata) nextStage = 1;
        else if (ch >= idxJambu) nextStage = 0;
        if (nextStage !== stageIdx) {
          stageIdx = nextStage;
          emitStage(stageIdx, true);
        }
      };

      reciteTimerRef.current = window.setInterval(() => {
        if (myRunId !== reciteRunIdRef.current) {
          clearReciteTimer();
          return;
        }
        if (!gotBoundary) {
          stageIdx = Math.min(4, stageIdx + 1);
          emitStage(stageIdx, true);
        }
      }, 2600);

      const cleanup = () => {
        if (myRunId !== reciteRunIdRef.current) return;
        clearReciteTimer();
        setIsReciting(false);
        emitStage(-1, false);
      };
      u.onend = cleanup;
      u.onerror = cleanup;
      window.speechSynthesis.speak(u);
    } else {
      // Never play foreign/English browser voices for Sanskrit/Kannada Sankalpa — run silent visual highlight only
      reciteTimerRef.current = window.setInterval(() => {
        if (myRunId !== reciteRunIdRef.current) {
          clearReciteTimer();
          return;
        }
        stageIdx += 1;
        if (stageIdx > 4) {
          clearReciteTimer();
          setIsReciting(false);
          emitStage(-1, false);
        } else {
          emitStage(stageIdx, true);
        }
      }, 2200);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-[#9A3412]/35 dark:border-amber-500/35 bg-gradient-to-br from-[#FBF8F3] via-amber-50/40 to-[#F4EFE6] dark:from-stone-900 dark:via-stone-900 dark:to-stone-950 ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
      } space-y-4 shadow-2xs`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
              <Compass className="w-4 h-4" />
              <span>ನಿತ್ಯ ಪೂಜಾ ಸಂಕಲ್ಪ ರಚನಾಕಾರ · Dynamic Puja Sankalpa Generator</span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-sky-300 text-[11px] font-semibold">
              ಆಯ್ಕೆ ಮಾಡಿದ ವಿವರಗಳು ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ · Edited Details Highlighted in Blue
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ನಿಮ್ಮ ಗೋತ್ರ (ಪಂಚಪೀಠ / ವೇದ ಗೋತ್ರ), ನಾಮ, ೬೦ ಮನ್ವಂತರ/ಸಂವತ್ಸರ, ವಾರ, ರಾಶಿ-ನಕ್ಷತ್ರ-ಪಕ್ಷ-ತಿಥಿ ಸಂಕಲ್ಪ
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const fresh = computeTodayPanchanga();
              setProfile((prev) => ({
                ...prev,
                samvatsaraKn: fresh.samvatsaraKn,
                manvantaraKn: fresh.manvantaraKn,
                varaKn: fresh.varaKn,
                nakshatraKn: fresh.nakshatraKn,
                rashiKn: fresh.rashiKn,
                pakshaKn: fresh.pakshaKn,
                tithiKn: fresh.tithiKn,
                autoDateStamp: todayKey,
              }));
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#9A3412]/40 bg-[#9A3412]/10 text-[#9A3412] dark:text-amber-300 hover:bg-[#9A3412] hover:text-white transition-colors cursor-pointer"
            title="Automatically select today's 60-Manvantara/Samvatsara, Vara, Rashi, Nakshatra, Paksha and Tithi"
          >
            ಇಂದಿನ ಪಂಚಾಂಗ ಸ್ವಯಂ ಆಯ್ಕೆ (Auto Today)
          </button>

          {/* Selectable Language Switcher: Default Kannada Only, or switch to Sanskrit / English */}
          <div className="flex items-center gap-1.5 bg-stone-200/80 dark:bg-stone-800 px-2 py-1 rounded-lg text-xs">
            <span className="text-[11px] font-bold text-stone-700 dark:text-stone-300">
              ಭಾಷೆ (Language):
            </span>
            <select
              value={activeScriptTab}
              onChange={(e) =>
                setActiveScriptTab(e.target.value as "kn" | "sa" | "en")
              }
              aria-label="Select Sankalpa Language"
              className="px-2.5 py-1 rounded-md font-bold bg-[#9A3412] text-white cursor-pointer focus:outline-none text-xs"
            >
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="sa">संस्कृतम् (Sanskrit)</option>
              <option value="en">English</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleSpeakSankalpa}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer transition-colors ${
              isReciting
                ? "bg-emerald-700 hover:bg-emerald-800"
                : "bg-[#9A3412] hover:bg-[#7C2D12]"
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isReciting ? "⏹ ನಿಲ್ಲಿಸಿ (Stop)" : "ಸಂಕಲ್ಪ ಶ್ರವಣ (Listen & Highlight)"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>ಕಾಪಿ ಆಗಿದೆ (Copied)</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Input Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* 1. Gotra Selector (Includes Panchapeetha Gotras + Vedic Gotras) */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೧. ಗೋತ್ರ (ಪಂಚಪೀಠ / ವೇದ ಗೋತ್ರ · Select Gotra):
          </label>
          <select
            value={profile.gotraKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, gotraKn: e.target.value }))
            }
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-semibold focus:outline-none focus:border-blue-600"
          >
            {VEDIC_GOTRAS.map((g) => (
              <option key={g.kn} value={g.kn}>
                {g.kn} ({g.sa})
              </option>
            ))}
          </select>
          <input
            type="text"
            value={profile.customGotra}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, customGotra: e.target.value }))
            }
            placeholder="ಇತರ ಗೋತ್ರ ನಮೂದಿಸಿ (Optional Custom Gotra)..."
            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-300 font-semibold"
          />
        </div>

        {/* 2. Devotee Name */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೨. ನಿಮ್ಮ ಹೆಸರು / ನಾಮಧೇಯ (Your Name):
          </label>
          <div className="relative">
            <User className="w-3.5 h-3.5 text-blue-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={profile.devoteeName}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, devoteeName: e.target.value }))
              }
              placeholder="ಉದಾ: ರಾಮಚಂದ್ರ ಶರ್ಮಾ"
              className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-bold focus:outline-none focus:border-blue-600"
            />
          </div>
          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            ಸಂಸ್ಕೃತ ನಾಮ: <strong className="text-blue-600 dark:text-sky-400">{finalNameSa}</strong> · EN: <strong className="text-blue-600 dark:text-sky-400">{finalNameEn}</strong>
          </p>
        </div>

        {/* 3. 60 Manvantara / Samvatsara Cycle Selector (Auto-selected by Time + Dropdown) */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೩. ೬೦ ಮನ್ವಂತರ / ಸಂವತ್ಸರ ಆಯ್ಕೆ (60 Cycle · Auto by Time):
          </label>
          <select
            value={profile.samvatsaraKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, samvatsaraKn: e.target.value }))
            }
            aria-label="Select 60 Manvantara Samvatsara"
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-semibold focus:outline-none focus:border-blue-600"
          >
            {SAMVATSARA_MANVANTARA_60_LIST.map((s) => (
              <option key={s.num} value={s.kn}>
                {s.num}. {s.kn} ({s.sa} · {s.en})
              </option>
            ))}
          </select>
          <select
            value={profile.manvantaraKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, manvantaraKn: e.target.value }))
            }
            aria-label="Select Manvantara"
            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-300 font-semibold"
          >
            {MANVANTARA_LIST.map((m) => (
              <option key={m.kn} value={m.kn}>
                ಮನ್ವಂತರ: {m.kn} ({m.en})
              </option>
            ))}
          </select>
        </div>

        {/* 4. Vara (Weekday) & Puja Intention Selector */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೪. ಇಂದಿನ ವಾರ ಮತ್ತು ಸಂಕಲ್ಪ ಉದ್ದೇಶ (Vara &amp; Purpose):
          </label>
          <select
            value={profile.varaKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, varaKn: e.target.value }))
            }
            aria-label="Select Vara"
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-semibold focus:outline-none focus:border-blue-600"
          >
            {VARA_BY_DAY.map((v) => (
              <option key={v.kn} value={v.kn}>
                ವಾರ: {v.kn} ({v.sa} · {v.en})
              </option>
            ))}
          </select>
          <select
            value={profile.purposeKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, purposeKn: e.target.value }))
            }
            aria-label="Select Sankalpa Purpose"
            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-300 font-semibold"
          >
            <option value="ಸಕುಟುಂಬಸ್ಯ ಕ್ಷೇಮ-ಸ್ಥೈರ್ಯ-ವೀರ್ಯ-ವಿಜಯ-ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ">
              ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ (Health &amp; Prosperity)
            </option>
            <option value="ಸಮಸ್ತ ವಿಘ್ನ ನಿವಾರಣ ದ್ವಾರಾ ಸರ್ವಕಾರ್ಯೇಷು ದಿಗ್ವಿಜಯ ಪ್ರಾಪ್ತ್ಯರ್ಥಂ">
              ಸರ್ವಕಾರ್ಯ ಸಿದ್ಧಿ ಮತ್ತು ವಿಘ್ನ ನಿವಾರಣೆ (Success)
            </option>
            <option value="ಪ್ರಜ್ಞಾ-ಮೇಧಾ-ವಿದ್ಯಾ-ಬುದ್ಧಿ-ಜ್ಞಾನಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ">
              ವಿದ್ಯಾ-ಬುದ್ಧಿ ಮತ್ತು ಜ್ಞಾನಾಭಿವೃದ್ಧಿ (Wisdom)
            </option>
            <option value="ನವಗ್ರಹ ಪೀಡಾ ಪರಿಹಾರ ದ್ವಾರಾ ಮನಃಶಾಂತಿ ಪ್ರಾಪ್ತ್ಯರ್ಥಂ">
              ನವಗ್ರಹ ಶಾಂತಿ ಮತ್ತು ಅಭಯ ಪ್ರಾಪ್ತಿ (Planetary Peace)
            </option>
          </select>
        </div>

        {/* 5. Nakshatra & Rashi Selector (Auto-selected for Today + Manual Override Dropdown) */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೫. ಇಂದಿನ / ಜನ್ಮ ನಕ್ಷತ್ರ ಮತ್ತು ರಾಶಿ (Auto-Selected):
          </label>
          <select
            value={profile.nakshatraKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, nakshatraKn: e.target.value }))
            }
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-semibold focus:outline-none focus:border-blue-600"
          >
            {NAKSHATRA_LIST.map((n) => (
              <option key={n.num} value={n.kn}>
                {n.num}. {n.kn} ({n.sa} · {n.en})
              </option>
            ))}
          </select>
          <select
            value={profile.rashiKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, rashiKn: e.target.value }))
            }
            aria-label="Select Rashi"
            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-300 font-semibold"
          >
            {RASHI_LIST.map((r) => (
              <option key={r.kn} value={r.kn}>
                ರಾಶಿ: {r.kn} ({r.sa} · {r.en})
              </option>
            ))}
          </select>
        </div>

        {/* 6. Paksha & Tithi Selector (Auto-selected for Today + Manual Override Dropdown) */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
            ೬. ಇಂದಿನ ಪಕ್ಷ ಮತ್ತು ತಿಥಿ (Paksha &amp; Tithi):
          </label>
          <select
            value={profile.pakshaKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, pakshaKn: e.target.value }))
            }
            aria-label="Select Paksha"
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-300 font-semibold focus:outline-none focus:border-blue-600"
          >
            {PAKSHA_OPTIONS.map((p) => (
              <option key={p.kn} value={p.kn}>
                {p.kn} ({p.en})
              </option>
            ))}
          </select>
          <select
            value={profile.tithiKn}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, tithiKn: e.target.value }))
            }
            aria-label="Select Tithi"
            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-300 font-semibold"
          >
            {TITHI_OPTIONS.map((t) => (
              <option key={t} value={t}>
                ತಿಥಿ: {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dynamically Generated Sankalpa Card in the Selected Language (Default: Kannada Only) with Edited Details in Blue */}
      <div className="grid grid-cols-1 gap-4">
        {activeScriptTab === "kn" && (
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-stone-900 border border-[#9A3412]/30 dark:border-amber-500/30 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#9A3412] dark:text-amber-400 border-b border-stone-100 dark:border-stone-800 pb-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                ಕನ್ನಡ ಸಂಕಲ್ಪ ಮಂತ್ರ (Kannada Ritual Announcement)
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-sky-400">
                {selectedVaraObj.kn}
              </span>
            </div>
            <div className="text-sm sm:text-base leading-relaxed font-medium text-stone-900 dark:text-stone-100 space-y-2 select-all">
              <p>
                ಓಂ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ । ಹರಿಃ ಓಂ ॥ ಆಚಮ್ಯ । ಪ್ರಾಣಾನಾಯಮ್ಯ । ದೇಶಕಾಲೌ ಸಂಕೀರ್ತ್ಯ ।
              </p>
              <p>
                ಶುಭೇ ಶೋಭನೇ ಮುಹೂರ್ತೇ ಅದ್ಯ ಬ್ರಹ್ಮಣಃ ದ್ವಿತೀಯಪರಾರ್ಧೇ ಶ್ವೇತವರಾಹಕಲ್ಪೇ{" "}
                <span className={blueDetailClass}>{selectedManvantaraObj.kn}</span>{" "}
                ಕಲಿಯುಗೇ ಪ್ರಥಮಪಾದೇ ಜಂಬೂದ್ವೀಪೇ ಭರತವರ್ಷೇ ಭರತಖಂಡೇ ದಂಡಕಾರಣ್ಯೇ ಗೋದಾವರ್ಯಾಃ ದಕ್ಷಿಣೇ ತೀರೇ ಶಾಲಿವಾಹನ ಶಕೇ ಅಸ್ಮಿನ್ ವರ್ತಮಾನೇ ವ್ಯಾವಹಾರಿಕೇ ಚಾಂದ್ರಮಾನೇನ ಶ್ರೀ{" "}
                <span className={blueDetailClass}>{selectedSamvatsaraObj.kn}</span>{" "}
                ನಾಮ ಸಂವತ್ಸರೇ,{" "}
                <span className={blueDetailClass}>{profile.pakshaKn}</span>,{" "}
                <span className={blueDetailClass}>{profile.tithiKn}</span>,{" "}
                <span className={blueDetailClass}>{selectedVaraObj.kn}</span>,{" "}
                <span className={blueDetailClass}>{selectedNakshatraObj.kn}</span>{" "}
                ನಕ್ಷತ್ರ ಯುಕ್ತಾಯಾಂ ಶುಭಯೋಗ ಶುಭಕರಣ ಏವಂಗುಣ ವಿಶೇಷಣ ವಿಶಿಷ್ಟಾಯಾಂ ಶುಭತಿಥೌ —
              </p>
              <p>
                ಮಮ ಉಪಾತ್ತ ಸಮಸ್ತ ದುರಿತಕ್ಷಯದ್ವಾರಾ ಶ್ರೀ ಪರಮೇಶ್ವರ / ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ / ಇಷ್ಟದೇವತಾ ಪ್ರೀತ್ಯರ್ಥಂ,{" "}
                <span className={blueDetailClass}>"{finalGotraKn}"</span> ಗೋತ್ರೋದ್ಭವಸ್ಯ,{" "}
                <span className={blueDetailClass}>"{selectedNakshatraObj.kn}"</span> ನಕ್ಷತ್ರೇ{" "}
                <span className={blueDetailClass}>"{selectedRashiObj.kn}"</span> ರಾಶೌ ಜಾತಸ್ಯ,{" "}
                <span className={blueDetailClass}>"{finalNameKn}"</span> ನಾಮಧೇಯಸ್ಯ ಮಮ ಸಹಕುಟುಂಬಸ್ಯ{" "}
                <span className={blueDetailClass}>{profile.purposeKn}</span>{" "}
                ನಿತ್ಯ ಪೂಜಾ-ಧ್ಯಾನ-ಸ್ತೋತ್ರ ಪಾರಾಯಣಂ ಚ ಕರಿಷ್ಯೇ ॥
              </p>
            </div>
          </div>
        )}

        {activeScriptTab === "sa" && (
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-stone-900 border border-amber-600/30 dark:border-amber-500/30 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-800 dark:text-amber-400 border-b border-stone-100 dark:border-stone-800 pb-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                संस्कृत सङ्कल्प मन्त्रः (Sanskrit Ritual Announcement)
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-sky-400">
                {selectedVaraObj.sa}
              </span>
            </div>
            <div className="text-sm sm:text-base leading-relaxed font-medium text-stone-900 dark:text-stone-100 space-y-2 select-all">
              <p>
                ॐ श्री गुरुभ्यो नमः । हरिः ॐ ॥ आचम्य । प्राणानायम्य । देशकालौ सङ्कीर्त्य ।
              </p>
              <p>
                शुभे शोभने मुहूर्ते अद्य ब्रह्मणः द्वितीयपरार्धे श्वेतवराहकल्पे{" "}
                <span className={blueDetailClass}>{selectedManvantaraObj.sa}</span>{" "}
                कलियुगे प्रथमपादे जम्बूद्वीपे भारतवर्षे भरतखण्डे दण्डकारण्ये गोदावर्याः दक्षिणे तीरे शालिवाहन शके अस्मिन् वर्तमाने व्यावहारिके चान्द्रमानेन श्री{" "}
                <span className={blueDetailClass}>{selectedSamvatsaraObj.sa}</span>{" "}
                नाम संवत्सरे,{" "}
                <span className={blueDetailClass}>{pakshaSa}</span>,{" "}
                <span className={blueDetailClass}>{tithiSa}</span>,{" "}
                <span className={blueDetailClass}>{selectedVaraObj.sa}</span>,{" "}
                <span className={blueDetailClass}>{selectedNakshatraObj.sa}</span>{" "}
                नक्षत्र युक्तायां शुभयोग शुभकरण एवङ्गुण विशेषण विशिष्टायां शुभतिथौ —
              </p>
              <p>
                मम उपात्त समस्त दुरितक्षयद्वारा श्री परमेश्वर / श्री महालक्ष्मी / इष्टदेवता प्रीत्यर्थं,{" "}
                <span className={blueDetailClass}>"{finalGotraSa}"</span> गोत्रोद्भवस्य,{" "}
                <span className={blueDetailClass}>"{selectedNakshatraObj.sa}"</span> नक्षत्रे{" "}
                <span className={blueDetailClass}>"{selectedRashiObj.sa}"</span> राशौ जातस्य,{" "}
                <span className={blueDetailClass}>"{finalNameSa}"</span> नामधेयस्य मम सहकुटुम्बस्य{" "}
                <span className={blueDetailClass}>{purposeSa}</span>{" "}
                नित्य पूजा-ध्यान-स्तोत्र पारायणं च करिष्ये ॥
              </p>
            </div>
          </div>
        )}

        {activeScriptTab === "en" && (
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-stone-900 border border-blue-600/30 dark:border-sky-500/30 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#9A3412] dark:text-amber-400 border-b border-stone-100 dark:border-stone-800 pb-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                English Sankalpa Announcement (Transliteration &amp; Intention)
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-sky-400">
                {selectedVaraObj.en}
              </span>
            </div>
            <div className="text-sm sm:text-base leading-relaxed font-medium text-stone-900 dark:text-stone-100 space-y-2 select-all">
              <p>
                Om Sri Gurubhyo Namah | Harih Om || Achamya | Prananayamya | Deshakalau Sankirtya |
              </p>
              <p>
                Shubhe Shobhane Muhurte Adya Brahmanah Dwitiya-Parardhe Shwetavaraha-Kalpe{" "}
                <span className={blueDetailClass}>{selectedManvantaraObj.en}</span>{" "}
                Kaliyuge Prathama-Pade Jambudwipe Bharata-Varshe Bharata-Khande Dandakaranye Godavaryah Dakshine Tire Shalivahana Shake Asmin Vartamane Vyavaharike Chandramanena Sri{" "}
                <span className={blueDetailClass}>{selectedSamvatsaraObj.en}</span>{" "}
                Nama Samvatsare,{" "}
                <span className={blueDetailClass}>{pakshaEn}</span>,{" "}
                <span className={blueDetailClass}>{tithiEn}</span>,{" "}
                <span className={blueDetailClass}>{selectedVaraObj.en}</span>,{" "}
                <span className={blueDetailClass}>{selectedNakshatraObj.en}</span>{" "}
                Nakshatra Yuktayam Shubhayoga Shubhakarana Evanguna Visheshana Vishishtayam Shubhatithau —
              </p>
              <p>
                Mama Upatta Samasta Duritakshayadwara Sri Parameshwara / Sri Mahalakshmi / Ishtadevata Prityartham, born in{" "}
                <span className={blueDetailClass}>"{finalGotraEn}"</span> Gotra, under{" "}
                <span className={blueDetailClass}>"{selectedNakshatraObj.en}"</span> Nakshatra and{" "}
                <span className={blueDetailClass}>"{selectedRashiObj.en}"</span> Rashi, named{" "}
                <span className={blueDetailClass}>"{finalNameEn}"</span>, along with my family, for{" "}
                <span className={blueDetailClass}>{purposeEn}</span>, I now perform the daily Puja, Dhyana, and Stotra Parayanam ||
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
