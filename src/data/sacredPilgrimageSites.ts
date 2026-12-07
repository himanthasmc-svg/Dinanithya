export type PilgrimageMapType =
  | "shaktipeetha"
  | "jyotirlinga"
  | "shaktipeetha52"
  | "yogini64";

export interface SacredPilgrimageSite {
  id: string;
  canonicalKey?: string;
  number: number;
  stanzaNumber: number;
  region?: "north" | "east" | "west" | "south" | "subcontinent";
  deityKn: string;
  deityEn: string;
  kshetraKn: string;
  kshetraEn: string;
  stateOrCountryKn: string;
  stateOrCountryEn: string;
  verseExcerptKn: string;
  extraBadgeKn?: string;
  extraBadgeEn?: string;
  sacredDetailKn: string;
  sacredDetailEn: string;
  placeQuery: string;
  fallbackPlaceQuery?: string;
}

export { SHAKTI_PEETHA_52_SITES, YOGINI_64_TEMPLE_SITES } from "./sacredPilgrimageSitesExtra";

export const SHAKTI_PEETHA_SITES: SacredPilgrimageSite[] = [
  {
    id: "sp-01-shankari",
    canonicalKey: "lanka-trincomalee-shankari",
    number: 1,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಶಂಕರೀ ದೇವಿ",
    deityEn: "Sri Shankari Devi",
    kshetraKn: "ಲಂಕಾ (ತ್ರಿಕೋಣಮಲೈ)",
    kshetraEn: "Lanka (Trincomalee)",
    stateOrCountryKn: "ಶ್ರೀಲಂಕಾ",
    stateOrCountryEn: "Sri Lanka",
    verseExcerptKn: "ಲಂಕಾಯಾಂ ಶಂಕರೀದೇವೀ",
    sacredDetailKn:
      "ಅಷ್ಟಾದಶ ಮಹಾ ಶಕ್ತಿಪೀಠಗಳಲ್ಲಿ ಪ್ರಥಮ ಪೀಠ. ಸತೀದೇವಿಯ ಕಟಿಭಾಗ (ತೊಡೆಸಂದು) ಬಿದ್ದ ಪವಿತ್ರ ಕ್ಷೇತ್ರವೆಂದು ಪ್ರಸಿದ್ಧವಾಗಿದೆ. ರಾವಣನು ಪೂಜಿಸಿದ ಪ್ರಾಚೀನ ತ್ರಿಕೋಣಮಲೈ ಕೋಣೇಶ್ವರಂ ಕ್ಷೇತ್ರದಲ್ಲಿದೆ.",
    sacredDetailEn:
      "First of the 18 Maha Shakti Peethas, revered where Devi Sati's groin/pelvic region fell. Associated with the ancient Koneswaram cliff shrine at Trincomalee in Sri Lanka.",
    placeQuery: "Koneswaram Temple Trincomalee Sri Lanka",
    fallbackPlaceQuery: "Trincomalee Sri Lanka",
  },
  {
    id: "sp-02-kamakshi",
    canonicalKey: "kanchipuram-kamakshi",
    number: 2,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಕಾಮಾಕ್ಷೀ ದೇವಿ",
    deityEn: "Sri Kamakshi Devi",
    kshetraKn: "ಕಾಂಚೀಪುರಂ (ಕಾಂಚಿಕಾಪುರ)",
    kshetraEn: "Kanchipuram (Kanchikapure)",
    stateOrCountryKn: "ತಮಿಳುನಾಡು",
    stateOrCountryEn: "Tamil Nadu, India",
    verseExcerptKn: "ಕಾಮಾಕ್ಷೀ ಕಾಂಚಿಕಾಪುರೇ",
    sacredDetailKn:
      "ಸತೀದೇವಿಯ ನಾಭಿ ಅಥವಾ ಬೆನ್ನಿನ ಭಾಗ ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಶ್ರೀ ಆದಿ ಶಂಕರಾಚಾರ್ಯರು ಶ್ರೀಚಕ್ರವನ್ನು ಪ್ರತಿಷ್ಠಾಪಿಸಿದ ಪರಮಪಾವನ ಕ್ಷೇತ್ರ; ದೇವಿಯು ಕರುಣಾಮಯಿ ಕಾಮಾಕ್ಷಿಯಾಗಿ ಪದ್ಮಾಸನದಲ್ಲಿ ವಿರಾಜಮಾನಳಾಗಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Sacred Nabhi/Back Shakti Peetha in Kanchipuram where Sri Adi Shankaracharya consecrated the Sri Chakra. Goddess Kamakshi sits gracefully in Padmasana bestowing supreme compassion.",
    placeQuery: "Sri Kanchi Kamakshi Amman Temple Kanchipuram Tamil Nadu India",
    fallbackPlaceQuery: "Kanchipuram Tamil Nadu India",
  },
  {
    id: "sp-03-shrinkhala",
    canonicalKey: "pradyumna-pandua-shrinkhala",
    number: 3,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಶೃಂಖಳಾ ದೇವಿ",
    deityEn: "Sri Shrinkhala Devi",
    kshetraKn: "ಪ್ರದ್ಯುಮ್ನ (ಪಾಂಡುವಾ, ಹೂಗ್ಲಿ)",
    kshetraEn: "Pradyumna (Pandua, Hooghly)",
    stateOrCountryKn: "ಪಶ್ಚಿಮ ಬಂಗಾಳ",
    stateOrCountryEn: "West Bengal, India",
    verseExcerptKn: "ಪ್ರದ್ಯುಮ್ನೇ ಶೃಂಖಳಾದೇವೀ",
    sacredDetailKn:
      "ಸತೀದೇವಿಯ ಉದರ (ಹೊಟ್ಟೆ) ಭಾಗ ಬಿದ್ದ ಪುಣ್ಯಕ್ಷೇತ್ರ. ಶೃಂಖಳಾ ದೇವಿಯು ಸಂಸಾರ ಬಂಧನಗಳನ್ನು ಕಳಚಿ ಮುಕ್ತಿ ಮತ್ತು ಅಭಯ ನೀಡುವ ಮಹಾಶಕ್ತಿಯಾಗಿ ಪೂಜಿಸಲ್ಪಡುತ್ತಾಳೆ.",
    sacredDetailEn:
      "Revered where Devi Sati's abdomen fell at Pradyumna (Pandua in Hooghly district). Goddess Shrinkhala releases devotees from worldly bondage and grants inner freedom.",
    placeQuery: "Shrinkhala Devi Shakti Peeth Pandua Hooghly West Bengal India",
    fallbackPlaceQuery: "Pandua Hooghly West Bengal India",
  },
  {
    id: "sp-04-chamundi",
    canonicalKey: "mysuru-chamundeshwari",
    number: 4,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವಿ",
    deityEn: "Sri Chamundeshwari Devi",
    kshetraKn: "ಕ್ರೌಂಚಪಟ್ಟಣ (ಚಾಮುಂಡಿ ಬೆಟ್ಟ, ಮೈಸೂರು)",
    kshetraEn: "Kraunchapattana (Chamundi Hill, Mysuru)",
    stateOrCountryKn: "ಕರ್ನಾಟಕ",
    stateOrCountryEn: "Karnataka, India",
    verseExcerptKn: "ಚಾಮುಂಡೀ ಕ್ರೌಂಚಪಟ್ಟಣೇ",
    sacredDetailKn:
      "ಕರ್ನಾಟಕದ ಹೆಮ್ಮೆಯ ಮಹಾ ಶಕ್ತಿಪೀಠ! ಸತೀದೇವಿಯ ಕೇಶರಾಶಿ ಬಿದ್ದ ಪುಣ್ಯಸ್ಥಳ. ಮಹಿಷಾಸುರನನ್ನು ಸಂಹರಿಸಿ ಲೋಕವನ್ನು ರಕ್ಷಿಸಿದ ನಾಡದೇವತೆ ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿಯು ಮೈಸೂರಿನ ಚಾಮುಂಡಿ ಬೆಟ್ಟದಲ್ಲಿ ನೆಲೆಸಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Karnataka's renowned Maha Shakti Peetha where Devi Sati's hair fell. Seated atop Chamundi Hill in Mysuru, Goddess Chamundeshwari slew Mahishasura to protect dharma.",
    placeQuery: "Sri Chamundeshwari Temple Chamundi Hill Mysuru Karnataka India",
    fallbackPlaceQuery: "Chamundi Hill Mysuru Karnataka India",
  },
  {
    id: "sp-05-jogulamba",
    canonicalKey: "alampur-jogulamba",
    number: 5,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ಜೋಗುಲಾಂಬಾ ದೇವಿ",
    deityEn: "Sri Jogulamba Devi",
    kshetraKn: "ಅಲಂಪುರ (ತುಂಗಭದ್ರಾ ತೀರ)",
    kshetraEn: "Alampur (Banks of Tungabhadra)",
    stateOrCountryKn: "ತೆಲಂಗಾಣ",
    stateOrCountryEn: "Telangana, India",
    verseExcerptKn: "ಅಲಂಪುರೇ ಜೋಗುಲಾಂಬಾ",
    sacredDetailKn:
      "ತುಂಗಭದ್ರಾ ನದಿಯ ತೀರದಲ್ಲಿರುವ ಅಲಂಪುರವು ಸತೀದೇವಿಯ ಮೇಲಿನ ದಂತಪಂಕ್ತಿ (ಹಲ್ಲುಗಳು) ಬಿದ್ದ ಐದನೇ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಇಲ್ಲಿ ದೇವಿಯು ಯೋಗಾಂಬಾ (ಜೋಗುಲಾಂಬಾ) ರೂಪದಲ್ಲಿ ಉಗ್ರಶಕ್ತಿಯಾಗಿ ರಕ್ಷಣೆ ನೀಡುತ್ತಾಳೆ.",
    sacredDetailEn:
      "Fifth Maha Shakti Peetha on the banks of the Tungabhadra River, where Devi Sati's upper teeth fell. Worshipped as Yogamba (Jogulamba), she wards off negative forces and grants spiritual fortitude.",
    placeQuery: "Sri Jogulamba Bala Brahmeswara Swamy Temple Alampur Telangana India",
    fallbackPlaceQuery: "Alampur Jogulamba Gadwal Telangana India",
  },
  {
    id: "sp-06-bhramarambika",
    canonicalKey: "srisailam",
    number: 6,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ಭ್ರಮರಾಂಬಿಕಾ ದೇವಿ",
    deityEn: "Sri Bhramarambika Devi",
    kshetraKn: "ಶ್ರೀಶೈಲ (ನಲ್ಲಮಲ ಬೆಟ್ಟ)",
    kshetraEn: "Srisailam (Nallamala Hills)",
    stateOrCountryKn: "ಆಂಧ್ರಪ್ರದೇಶ",
    stateOrCountryEn: "Andhra Pradesh, India",
    verseExcerptKn: "ಶ್ರೀಶೈಲೇ ಭ್ರಮರಾಂಬಿಕಾ",
    sacredDetailKn:
      "ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗ ಮತ್ತು ಅಷ್ಟಾದಶ ಶಕ್ತಿಪೀಠ ಎರಡೂ ಒಟ್ಟಾಗಿರುವ ಅಪರೂಪದ ಪುಣ್ಯಕ್ಷೇತ್ರ! ಸತೀದೇವಿಯ ಕಂಠಭಾಗ (ಕುತ್ತಿಗೆ) ಬಿದ್ದ ಸ್ಥಳ. ಅರುಣಾಸುರನನ್ನು ಸಂಹರಿಸಲು ದುಂಬಿಗಳ (ಭ್ರಮರ) ರೂಪ ತಾಳಿದ ಜಗನ್ಮಾತೆ ಇಲ್ಲಿ ನೆಲೆಸಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Rare sacred sanctuary uniting both a Jyotirlinga and a Maha Shakti Peetha, where Devi Sati's neck fell. Here the Mother manifested as Bhramari (sacred bees) to vanquish Arunasura.",
    placeQuery: "Sri Bhramaramba Mallikarjuna Swamy Temple Srisailam Andhra Pradesh India",
    fallbackPlaceQuery: "Srisailam Andhra Pradesh India",
  },
  {
    id: "sp-07-mahalakshmi",
    canonicalKey: "kolhapur-mahalakshmi",
    number: 7,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ (ಅಂಬಾಬಾಯಿ)",
    deityEn: "Sri Mahalakshmi Devi (Ambabai)",
    kshetraKn: "ಕೊಲ್ಹಾಪುರ (ಕರವೀರಪುರ)",
    kshetraEn: "Kolhapur (Karavirapura)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ಕೋಲ್ಹಾಪುರೇ ಮಹಾಲಕ್ಷ್ಮೀ",
    sacredDetailKn:
      "ಸತೀದೇವಿಯ ತ್ರಿನೇತ್ರಗಳು (ಕಣ್ಣುಗಳು) ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಕರವೀರ ನಿವಾಸಿನಿ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿಯು ಇಲ್ಲಿ ನಿತ್ಯವೂ ಶ್ರೀವಿಷ್ಣುವಿನೊಂದಿಗೆ ಸನ್ನಿಹಿತಳಾಗಿ ಭಕ್ತರಿಗೆ ಸಕಲ ಐಶ್ವರ್ಯ, ಆರೋಗ್ಯ ಮತ್ತು ಮೋಕ್ಷ ನೀಡುತ್ತಾಳೆ.",
    sacredDetailEn:
      "Revered as Karavira Peetha where Devi Sati's three eyes fell. Worshipped as Ambabai Mahalakshmi, this ancient shrine bestows both material prosperity and spiritual liberation.",
    placeQuery: "Shri Mahalaxmi Ambabai Temple Kolhapur Maharashtra India",
    fallbackPlaceQuery: "Kolhapur Maharashtra India",
  },
  {
    id: "sp-08-ekaveera",
    canonicalKey: "mahur-renuka-ekaveera",
    number: 8,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ಏಕವೀರಾ ದೇವಿ (ರೇಣುಕಾ ಮಾತಾ)",
    deityEn: "Sri Ekaveerika Devi (Renuka Mata)",
    kshetraKn: "ಮಾಹೂರಗಡ (ಮಾಹೂರ)",
    kshetraEn: "Mahurgad (Mahur)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ಮುಹುರ್ಯೇ ಏಕವೀರಾ",
    sacredDetailKn:
      "ಸತೀದೇವಿಯ ಬಲಗೈ ಬಿದ್ದ ಪವಿತ್ರ ಪೀಠ. ಪರಶುರಾಮನ ತಾಯಿಯಾದ ಶ್ರೀ ರೇಣುಕಾ ದೇವಿಯು ಏಕವೀರಾ ಸ್ವರೂಪದಲ್ಲಿ ಮಾಹೂರದ ಸಹ್ಯಾದ್ರಿ ಪರ್ವತದ ಮೇಲೆ ವಿರಾಜಮಾನಳಾಗಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Located on the sacred hills of Mahur where Devi Sati's right hand fell. Revered as Goddess Renuka (Ekaveera), mother of Lord Parashurama, granting courage and steadfast protection.",
    placeQuery: "Shri Renuka Devi Temple Mahurgad Mahur Maharashtra India",
    fallbackPlaceQuery: "Mahur Nanded Maharashtra India",
  },
  {
    id: "sp-09-mahakali",
    canonicalKey: "ujjain-harsiddhi",
    number: 9,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಮಹಾಕಾಳೀ ದೇವಿ (ಹರಸಿದ್ಧಿ ಮಾತಾ)",
    deityEn: "Sri Mahakali Devi (Harsiddhi Mata)",
    kshetraKn: "ಉಜ್ಜಯಿನಿ (ಅವಂತಿಕಾ)",
    kshetraEn: "Ujjain (Avantika)",
    stateOrCountryKn: "ಮಧ್ಯಪ್ರದೇಶ",
    stateOrCountryEn: "Madhya Pradesh, India",
    verseExcerptKn: "ಉಜ್ಜಯಿನ್ಯಾಂ ಮಹಾಕಾಳೀ",
    sacredDetailKn:
      "ಕ್ಷಿಪ್ರಾ ನದಿಯ ತೀರದ ಉಜ್ಜಯಿನಿಯಲ್ಲಿ ಸತೀದೇವಿಯ ಮೇಲಿನ ತುಟಿ (ಅಥವಾ ಮೊಣಕೈ) ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಮಹಾಕಾಲೇಶ್ವರನ ಸಮೀಪದಲ್ಲಿರುವ ಶ್ರೀ ಹರಸಿದ್ಧಿ ಮಹಾಕಾಳೀ ದೇವಾಲಯವು ವಿಕ್ರಮಾದಿತ್ಯನ ಆರಾಧ್ಯ ಪೀಠವಾಗಿದೆ.",
    sacredDetailEn:
      "Situated in ancient Ujjain near Mahakaleshwar, where Devi Sati's upper lip (or elbow) fell. Worshipped as Harsiddhi Mahakali, renowned as the guardian deity of Emperor Vikramaditya.",
    placeQuery: "Shree Harsiddhi Mata Shaktipeeth Mandir Ujjain Madhya Pradesh India",
    fallbackPlaceQuery: "Ujjain Madhya Pradesh India",
  },
  {
    id: "sp-10-puruhutika",
    canonicalKey: "pithapuram-puruhutika",
    number: 10,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಪುರುಹೂತಿಕಾ ದೇವಿ",
    deityEn: "Sri Puruhutika Devi",
    kshetraKn: "ಪೀಠಾಪುರಂ (ಪೀಠಿಕಾಪುರ)",
    kshetraEn: "Pithapuram (Peethikapura)",
    stateOrCountryKn: "ಆಂಧ್ರಪ್ರದೇಶ",
    stateOrCountryEn: "Andhra Pradesh, India",
    verseExcerptKn: "ಪೀಠಿಕಾಯಾಂ ಪುರುಹೂತಿಕಾ",
    sacredDetailKn:
      "ಸತೀದೇವಿಯ ಪೃಷ್ಠಭಾಗ (ಬೆನ್ನಿನ ಕೆಳಭಾಗ) ಬಿದ್ದ ಹತ್ತನೇ ಶಕ್ತಿಪೀಠ. ಇಂದ್ರನಿಂದ (ಪುರುಹೂತ) ಪೂಜಿಸಲ್ಪಟ್ಟ ಕಾರಣ ದೇವಿಗೆ 'ಪುರುಹೂತಿಕಾ' ಎಂಬ ಹೆಸರು ಬಂದಿತು. ಶ್ರೀಪಾದ ಶ್ರೀವಲ್ಲಭರ ಜನ್ಮಕ್ಷೇತ್ರವೂ ಇದೇ ಪೀಠಾಪುರವಾಗಿದೆ.",
    sacredDetailEn:
      "Tenth Maha Shakti Peetha at Pithapuram where Devi Sati's hip/back portion fell. Named Puruhutika because Lord Indra (Puruhuta) worshipped the Mother here in the Kukuteswara shrine complex.",
    placeQuery: "Sri Puruhutika Devi Shakti Peetham Pithapuram Andhra Pradesh India",
    fallbackPlaceQuery: "Pithapuram Andhra Pradesh India",
  },
  {
    id: "sp-11-girija",
    canonicalKey: "jajpur-biraja",
    number: 11,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಗಿರಿಜಾ ದೇವಿ (ಮಾ ಬಿರಜಾ)",
    deityEn: "Sri Girija Devi (Maa Biraja)",
    kshetraKn: "ಓಢ್ಯಾನ (ಜಾಜ್‌ಪುರ)",
    kshetraEn: "Odhyana (Jajpur)",
    stateOrCountryKn: "ಒಡಿಶಾ",
    stateOrCountryEn: "Odisha, India",
    verseExcerptKn: "ಓಢ್ಯಾಯಾಂ ಗಿರಿಜಾದೇವೀ",
    sacredDetailKn:
      "ವೈತರಣೀ ನದಿಯ ತೀರದ ಜಾಜ್‌ಪುರದಲ್ಲಿ ಸತೀದೇವಿಯ ನಾಭಿ (ಹೊಕ್ಕಳು) ಬಿದ್ದ ಪುಣ್ಯಕ್ಷೇತ್ರ. ಇಲ್ಲಿರುವ ಪ್ರಾಚೀನ ನಾಭಿಗಯಾ ತೀರ್ಥದಲ್ಲಿ ಪಿತೃಕಾರ್ಯ ಹಾಗೂ ಗಿರಿಜಾ (ಬಿರಜಾ) ದೇವಿಯ ದರ್ಶನ ಪರಮ ಪುಣ್ಯದಾಯಕವಾಗಿದೆ.",
    sacredDetailEn:
      "Located on the sacred Vaitarani River in Jajpur where Devi Sati's navel fell. Worshipped as Maa Biraja (Girija Devi), famed for the sacred Nabhi Gaya shrine within its precinct.",
    placeQuery: "Maa Biraja Temple Jajpur Odisha India",
    fallbackPlaceQuery: "Jajpur Odisha India",
  },
  {
    id: "sp-12-manikyamba",
    canonicalKey: "draksharamam-manikyamba",
    number: 12,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಮಾಣಿಕ್ಯಾಂಬಾ ದೇವಿ",
    deityEn: "Sri Manikyamba Devi",
    kshetraKn: "ದಕ್ಷವಾಟಿಕಾ (ದ್ರಾಕ್ಷಾರಾಮ)",
    kshetraEn: "Dakshavatika (Draksharamam)",
    stateOrCountryKn: "ಆಂಧ್ರಪ್ರದೇಶ",
    stateOrCountryEn: "Andhra Pradesh, India",
    verseExcerptKn: "ಮಾಣಿಕಯಾ ದಕ್ಷವಾಟಿಕೇ",
    sacredDetailKn:
      "ದಕ್ಷಪ್ರಜಾಪತಿಯು ಯಜ್ಞ ಮಾಡಿದ ಪ್ರಾಚೀನ ದಕ್ಷವಾಟಿಕಾ (ದ್ರಾಕ್ಷಾರಾಮ) ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಎಡ ಕೆನ್ನೆ ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಪಂಚಾರಾಮ ಭೀಮೇಶ್ವರ ಸ್ವಾಮಿಯ ಸನ್ನಿಧಿಯಲ್ಲಿ ಶ್ರೀ ಮಾಣಿಕ್ಯಾಂಬಾ ದೇವಿ ನೆಲೆಸಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Located in Draksharamam (ancient Dakshavatika) where Devi Sati's left cheek fell. Goddess Manikyamba presides alongside Sri Bhimeswara Swamy in this celebrated Pancharama sanctuary.",
    placeQuery: "Sri Bhimeswara Swamy Temple Draksharamam Andhra Pradesh India",
    fallbackPlaceQuery: "Draksharamam Andhra Pradesh India",
  },
  {
    id: "sp-13-kamakhya",
    canonicalKey: "kamakhya",
    number: 13,
    stanzaNumber: 4,
    deityKn: "ಶ್ರೀ ಕಾಮರೂಪಾ ದೇವಿ (ಮಾ ಕಾಮಾಖ್ಯಾ)",
    deityEn: "Sri Kamarupa Devi (Maa Kamakhya)",
    kshetraKn: "ಹರಿಕ್ಷೇತ್ರ (ನೀಲಾಚಲ ಪರ್ವತ, ಗುವಾಹಟಿ)",
    kshetraEn: "Harikshetra (Nilachal Hill, Guwahati)",
    stateOrCountryKn: "ಅಸ್ಸಾಂ",
    stateOrCountryEn: "Assam, India",
    verseExcerptKn: "ಹರಿಕ್ಷೇತ್ರೇ ಕಾಮರೂಪಾ",
    sacredDetailKn:
      "ಬ್ರಹ್ಮಪುತ್ರಾ ನದಿಯ ತೀರದ ನೀಲಾಚಲ ಪರ್ವತದಲ್ಲಿ ಸತೀದೇವಿಯ ಯೋನಿಭಾಗ ಬಿದ್ದ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಸೃಷ್ಟಿಶಕ್ತಿಯ ಮೂಲಪೀಠವಾದ ಮಾ ಕಾಮಾಖ್ಯಾ ಕ್ಷೇತ್ರವು ತಂತ್ರ-ಶಕ್ತಿ ಉಪಾಸನೆಯ ಅತ್ಯಂತ ಪ್ರಮುಖ ಕೇಂದ್ರವಾಗಿದೆ.",
    sacredDetailEn:
      "Atop Nilachal Hill overlooking the Brahmaputra in Guwahati, where Devi Sati's yoni (seat of cosmic creation) fell. Maa Kamakhya is among the highest centers of Shakti devotion.",
    placeQuery: "Maa Kamakhya Temple Nilachal Hill Guwahati Assam India",
    fallbackPlaceQuery: "Kamakhya Guwahati Assam India",
  },
  {
    id: "sp-14-madhaveshwari",
    canonicalKey: "prayagraj-alopi",
    number: 14,
    stanzaNumber: 4,
    deityKn: "ಶ್ರೀ ಮಾಧವೇಶ್ವರೀ ದೇವಿ (ಅಲೋಪೀ ಶಂಕರೀ / ಲಲಿತಾ)",
    deityEn: "Sri Madhaveshwari Devi (Alopi Shankari)",
    kshetraKn: "ಪ್ರಯಾಗರಾಜ್ (ತ್ರಿವೇಣಿ ಸಂಗಮ)",
    kshetraEn: "Prayagraj (Triveni Sangam)",
    stateOrCountryKn: "ಉತ್ತರ ಪ್ರದೇಶ",
    stateOrCountryEn: "Uttar Pradesh, India",
    verseExcerptKn: "ಪ್ರಯಾಗೇ ಮಾಧವೇಶ್ವರೀ",
    sacredDetailKn:
      "ಗಂಗಾ-ಯಮುನಾ-ಸರಸ್ವತಿ ತ್ರಿವೇಣಿ ಸಂಗಮದ ಪ್ರಯಾಗದಲ್ಲಿ ಸತೀದೇವಿಯ ಕೈಬೆರಳುಗಳು ಬಿದ್ದ ಪವಿತ್ರ ಶಕ್ತಿಪೀಠ. ಇಲ್ಲಿ ವಿಗ್ರಹದ ಬದಲಾಗಿ ಪವಿತ್ರ ಉಯ್ಯಾಲೆಯನ್ನು (ಡೋಲಿ) ಪೂಜಿಸುವ ವಿಶಿಷ್ಟ ಸಂಪ್ರದಾಯವಿದೆ.",
    sacredDetailEn:
      "Near the sacred Triveni Sangam in Prayagraj, where Devi Sati's fingers fell. Known uniquely as Alopi (invisible) Devi / Madhaveshwari, where a sacred wooden cradle is venerated in the sanctum.",
    placeQuery: "Shri Alopi Shankari Devi Shakti Peeth Temple Prayagraj Uttar Pradesh India",
    fallbackPlaceQuery: "Alopi Devi Mandir Prayagraj Uttar Pradesh India",
  },
  {
    id: "sp-15-vaishnavi",
    canonicalKey: "jwalamukhi",
    number: 15,
    stanzaNumber: 4,
    deityKn: "ಶ್ರೀ ವೈಷ್ಣವೀ ದೇವಿ (ಜ್ವಾಲಾಮುಖೀ ಮಾತಾ)",
    deityEn: "Sri Vaishnavi Devi (Jwalamukhi Mata)",
    kshetraKn: "ಜ್ವಾಲಾಮುಖಿ (ಕಾಂಗ್ರಾ ಕಣಿವೆ)",
    kshetraEn: "Jwalamukhi (Kangra Valley)",
    stateOrCountryKn: "ಹಿಮಾಚಲ ಪ್ರದೇಶ",
    stateOrCountryEn: "Himachal Pradesh, India",
    verseExcerptKn: "ಜ್ವಾಲಾಯಾಂ ವೈಷ್ಣವೀ ದೇವೀ",
    sacredDetailKn:
      "ಹಿಮಾಲಯದ ಕಾಂಗ್ರಾ ಪ್ರದೇಶದಲ್ಲಿ ಸತೀದೇವಿಯ ಜಿಹ್ವಾ (ನಾಲಿಗೆ) ಬಿದ್ದ ಅದ್ಭುತ ಶಕ್ತಿಪೀಠ. ಇಲ್ಲಿ ಯಾವುದೇ ಶಿಲಾಮೂರ್ತಿಯಿಲ್ಲದೆ ಬಂಡೆಗಳಿಂದ ನಿರಂತರವಾಗಿ ಹೊಮ್ಮುವ ನವ ದಿವ್ಯ ಜ್ವಾಲೆಗಳನ್ನೇ ಜಗನ್ಮಾತೆಯಾಗಿ ಪೂಜಿಸಲಾಗುತ್ತದೆ.",
    sacredDetailEn:
      "Nestled in Himachal's Kangra valley where Devi Sati's tongue fell. Without any stone idol, nine eternal natural blue flames emerging from rock fissures are worshipped as the Living Mother.",
    placeQuery: "Shri Jwala Devi Temple Jwalamukhi Kangra Himachal Pradesh India",
    fallbackPlaceQuery: "Jawalamukhi Himachal Pradesh India",
  },
  {
    id: "sp-16-mangalagauri",
    canonicalKey: "gaya-mangalagauri",
    number: 16,
    stanzaNumber: 4,
    deityKn: "ಶ್ರೀ ಮಂಗಳಗೌರೀ ದೇವಿ",
    deityEn: "Sri Mangala Gauri Devi",
    kshetraKn: "ಗಯಾ (ಮಂಗಳಗೌರೀ ಬೆಟ್ಟ)",
    kshetraEn: "Gaya (Mangalagauri Hill)",
    stateOrCountryKn: "ಬಿಹಾರ",
    stateOrCountryEn: "Bihar, India",
    verseExcerptKn: "ಗಯಾ ಮಾಂಗಳ್ಯಗೌರಿಕಾ",
    sacredDetailKn:
      "ಮೋಕ್ಷದಾಯಕ ಗಯಾ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಸ್ತನಭಾಗ (ಪೋಷಣೆಯ ಪ್ರತೀಕ) ಬಿದ್ದ ಹದಿನಾರನೇ ಮಹಾ ಶಕ್ತಿಪೀಠ. ಮಾಂಗಲ್ಯ, ಕುಟುಂಬ ಸೌಭಾಗ್ಯ ಮತ್ತು ಸಕಲ ಮಂಗಳಗಳನ್ನು ಕರುಣಿಸುವ ತಾಯಿ ಇಲ್ಲಿ ನೆಲೆಸಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Located atop Mangalagauri Hill in sacred Gaya, where Devi Sati's breast (symbol of divine nourishment) fell. Revered as the Mother who bestows auspiciousness and family harmony.",
    placeQuery: "Maa Mangla Gauri Temple Gaya Bihar India",
    fallbackPlaceQuery: "Gaya Bihar India",
  },
  {
    id: "sp-17-vishalakshi",
    canonicalKey: "varanasi-vishalakshi",
    number: 17,
    stanzaNumber: 5,
    deityKn: "ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ ದೇವಿ",
    deityEn: "Sri Vishalakshi Devi",
    kshetraKn: "ವಾರಾಣಸಿ (ಮಣಿಕರ್ಣಿಕಾ ಘಾಟ್, ಕಾಶಿ)",
    kshetraEn: "Varanasi (Near Manikarnika Ghat, Kashi)",
    stateOrCountryKn: "ಉತ್ತರ ಪ್ರದೇಶ",
    stateOrCountryEn: "Uttar Pradesh, India",
    verseExcerptKn: "ವಾರಾಣಾಸ್ಯಾಂ ವಿಶಾಲಾಕ್ಷೀ",
    sacredDetailKn:
      "ಪವಿತ್ರ ಕಾಶೀ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸತೀದೇವಿಯ ಕರ್ಣಕುಂಡಲ (ಅಥವಾ ಮಣಿಕರ್ಣಿಕಾ) ಬಿದ್ದ ಶಕ್ತಿಪೀಠ. ವಿಶಾಲವಾದ ಕರುಣಾನೇತ್ರಗಳಿಂದ ಸಮಸ್ತ ಜಗತ್ತನ್ನು ಕಾಯುವ ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ ದೇವಿಯು ಕಾಶೀ ವಿಶ್ವನಾಥನ ಸಮೀಪದಲ್ಲಿ ವಿರಾಜಮಾನಳಾಗಿದ್ದಾಳೆ.",
    sacredDetailEn:
      "Situated near Mir Ghat & Manikarnika in Kashi where Devi Sati's earrings fell. Goddess Vishalakshi, the Wide-Eyed Mother of Compassion, watches over pilgrims visiting Kashi Vishwanath.",
    placeQuery: "Shri Kashi Vishalakshi Mata Shaktipeeth Temple Varanasi Uttar Pradesh India",
    fallbackPlaceQuery: "Vishalakshi Temple Varanasi Uttar Pradesh India",
  },
  {
    id: "sp-18-saraswati",
    canonicalKey: "kashmir-sharda-peeth",
    number: 18,
    stanzaNumber: 5,
    deityKn: "ಶ್ರೀ ಶಾರದಾ ಸರಸ್ವತೀ ದೇವಿ",
    deityEn: "Sri Sharada Saraswati Devi",
    kshetraKn: "ಕಾಶ್ಮೀರ (ಶಾರದಾ ಪೀಠ, ಕಿಷನ್‌ಗಂಗಾ ತೀರ)",
    kshetraEn: "Kashmir (Sharda Peeth, Kishenganga Valley)",
    stateOrCountryKn: "ಕಾಶ್ಮೀರ",
    stateOrCountryEn: "Kashmir",
    verseExcerptKn: "ಕಾಶ್ಮೀರೇಷು ಸರಸ್ವತೀ",
    sacredDetailKn:
      "ಅಷ್ಟಾದಶ ಶಕ್ತಿಪೀಠಗಳಲ್ಲಿ ಹದಿನೆಂಟನೆಯ ಪರಮ ಜ್ಞಾನಪೀಠ! ಸತೀದೇವಿಯ ಬಲಗೈ (ಅಥವಾ ಜ್ಞಾನಶಕ್ತಿ) ಬಿದ್ದ ಕ್ಷೇತ್ರ. ಶ್ರೀ ಆದಿ ಶಂಕರಾಚಾರ್ಯರು ಸರ್ವಜ್ಞಪೀಠವನ್ನು ಏರಿದ ಪ್ರಾಚೀನ ಶಾರದಾ ಪೀಠವು ವಿದ್ಯೆ, ವೇದ ಮತ್ತು ಬುದ್ಧಿಶಕ್ತಿಯ ಮೂಲಧಾಮವಾಗಿದೆ.",
    sacredDetailEn:
      "Eighteenth Maha Shakti Peetha and supreme seat of learning in Kashmir where Sri Adi Shankaracharya ascended the Sarvajna Peetha. Revered as the eternal abode of Goddess Sharada Saraswati.",
    placeQuery: "Sharda Peeth Sharda Neelum Valley",
    fallbackPlaceQuery: "Maa Sharda Devi Temple Teetwal Kupwara Jammu and Kashmir India",
  },
];

export const JYOTIRLINGA_SITES: SacredPilgrimageSite[] = [
  {
    id: "jl-01-somnath",
    canonicalKey: "somnath-jyotirlinga",
    number: 1,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಸೋಮನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Somnath Jyotirlinga",
    kshetraKn: "ಸೌರಾಷ್ಟ್ರ (ಪ್ರಭಾಸ ಪಟ್ಟಣ)",
    kshetraEn: "Saurashtra (Prabhas Patan, Veraval)",
    stateOrCountryKn: "ಗುಜರಾತ್",
    stateOrCountryEn: "Gujarat, India",
    verseExcerptKn: "ಸೌರಾಷ್ಟ್ರೇ ಸೋಮನಾಥಂಚ",
    sacredDetailKn:
      "ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳಲ್ಲಿ ಪ್ರಥಮ ಜ್ಯೋತಿರ್ಲಿಂಗ (ಆದಿ ಜ್ಯೋತಿರ್ಲಿಂಗ). ದಕ್ಷನ ಶಾಪದಿಂದ ಕ್ಷಯರೋಗಕ್ಕೆ ಒಳಗಾದ ಚಂದ್ರನು (ಸೋಮ) ಪ್ರಭಾಸ ತೀರ್ಥದಲ್ಲಿ ಶಿವನನ್ನು ಆರಾಧಿಸಿ ಶಾಪವಿಮುಕ್ತನಾದ ಪವಿತ್ರ ಕ್ಷೇತ್ರ.",
    sacredDetailEn:
      "The very first (Adi) of the 12 Jyotirlingas on the Arabian Sea coast of Saurashtra. Here Chandra (Soma, the Moon God) regained his radiance by worshipping Lord Shiva.",
    placeQuery: "Shree Somnath Jyotirling Temple Prabhas Patan Veraval Gujarat India",
    fallbackPlaceQuery: "Somnath Temple Veraval Gujarat India",
  },
  {
    id: "jl-02-mallikarjuna",
    canonicalKey: "srisailam",
    number: 2,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಮಲ್ಲಿಕಾರ್ಜುನ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Mallikarjuna Jyotirlinga",
    kshetraKn: "ಶ್ರೀಶೈಲ (ಕೃಷ್ಣಾ ನದಿ ತೀರ)",
    kshetraEn: "Srisailam (Nallamala Hills)",
    stateOrCountryKn: "ಆಂಧ್ರಪ್ರದೇಶ",
    stateOrCountryEn: "Andhra Pradesh, India",
    verseExcerptKn: "ಶ್ರೀಶೈಲೇ ಮಲ್ಲಿಕಾರ್ಜುನಮ್",
    sacredDetailKn:
      "ದಕ್ಷಿಣದ ಕೈಲಾಸವೆಂದೇ ಖ್ಯಾತವಾದ ಶ್ರೀಶೈಲ ಕ್ಷೇತ್ರದಲ್ಲಿ ಶಿವ-ಪಾರ್ವತಿಯರು ತಮ್ಮ ಪುತ್ರ ಕಾರ್ತಿಕೇಯನನ್ನು ಭೇಟಿಯಾಗಲು ಮಲ್ಲಿಕಾರ್ಜುನ (ಮಲ್ಲಿಕಾ = ಪಾರ್ವತಿ, ಅರ್ಜುನ = ಶಿವ) ರೂಪದಲ್ಲಿ ಜ್ಯೋತಿರ್ಲಿಂಗವಾಗಿ ನೆಲೆಸಿದರು.",
    sacredDetailEn:
      "Known as the Kailash of the South in the Nallamala Hills, where Shiva and Parvati manifested together as Mallikarjuna alongside the Bhramaramba Shakti Peetha.",
    placeQuery: "Sri Bhramaramba Mallikarjuna Swamy Temple Srisailam Andhra Pradesh India",
    fallbackPlaceQuery: "Srisailam Andhra Pradesh India",
  },
  {
    id: "jl-03-mahakaleshwar",
    canonicalKey: "ujjain-mahakaleshwar",
    number: 3,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಮಹಾಕಾಲೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Mahakaleshwar Jyotirlinga",
    kshetraKn: "ಉಜ್ಜಯಿನಿ (ಕ್ಷಿಪ್ರಾ ನದಿ ತೀರ)",
    kshetraEn: "Ujjain (Banks of Shipra River)",
    stateOrCountryKn: "ಮಧ್ಯಪ್ರದೇಶ",
    stateOrCountryEn: "Madhya Pradesh, India",
    verseExcerptKn: "ಉಜ್ಜಯಿನ್ಯಾಂ ಮಹಾಕಾಲಂ",
    sacredDetailKn:
      "ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳಲ್ಲಿ ಏಕೈಕ ದಕ್ಷಿಣಾಮುಖಿ ಸ್ವಯಂಭೂ ಜ್ಯೋತಿರ್ಲಿಂಗ! ಕಾಲಾತೀತನಾದ ಮಹಾಕಾಲನಿಗೆ ಇಲ್ಲಿ ಪ್ರತಿದಿನ ಬೆಳಗಿನ ಜಾವ ನಡೆಯುವ ಭಸ್ಮಾರತಿಯು ವಿಶ್ವವಿಖ್ಯಾತವಾಗಿದೆ.",
    sacredDetailEn:
      "The only south-facing (Dakshinamukhi) Swayambhu Jyotirlinga, Lord of Time (Mahakala), celebrated for its sacred pre-dawn Bhasma Aarti in ancient Ujjain.",
    placeQuery: "Shree Mahakaleshwar Jyotirlinga Temple Ujjain Madhya Pradesh India",
    fallbackPlaceQuery: "Mahakaleshwar Temple Ujjain Madhya Pradesh India",
  },
  {
    id: "jl-04-omkareshwar",
    canonicalKey: "omkareshwar-jyotirlinga",
    number: 4,
    stanzaNumber: 1,
    deityKn: "ಶ್ರೀ ಓಂಕಾರೇಶ್ವರ (ಅಮಲೇಶ್ವರ) ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Omkareshwar (Amaleshwar) Jyotirlinga",
    kshetraKn: "ಮಾಂದಾತಾ ದ್ವೀಪ (ನರ್ಮದಾ ನದಿ)",
    kshetraEn: "Mandhata Island (Narmada River)",
    stateOrCountryKn: "ಮಧ್ಯಪ್ರದೇಶ",
    stateOrCountryEn: "Madhya Pradesh, India",
    verseExcerptKn: "ಓಂಕಾರಮಮಲೇಶ್ವರಮ್",
    sacredDetailKn:
      "ಪವಿತ್ರ ನರ್ಮದಾ ನದಿಯ ಮಧ್ಯದಲ್ಲಿ ಓಂಕಾರ (ॐ) ಆಕಾರದಲ್ಲಿರುವ ಮಾಂದಾತಾ ದ್ವೀಪದಲ್ಲಿ ನೆಲೆಸಿರುವ ಜ್ಯೋತಿರ್ಲಿಂಗ. ನದಿಯ ದಕ್ಷಿಣ ತೀರದ ಮಮಲೇಶ್ವರ (ಅಮಲೇಶ್ವರ) ಸಹಿತ ಪೂಜಿಸಲ್ಪಡುವ ದಿವ್ಯ ಕ್ಷೇತ್ರ.",
    sacredDetailEn:
      "Located on the sacred Om-shaped Mandhata Island in the Narmada River, revered together with Sri Mamleshwar (Amaleshwar) on the southern bank.",
    placeQuery: "Shri Omkareshwar Jyotirlinga Temple Mandhata Khandwa Madhya Pradesh India",
    fallbackPlaceQuery: "Omkareshwar Madhya Pradesh India",
  },
  {
    id: "jl-05-vaidyanath",
    canonicalKey: "parli-vaijnath-jyotirlinga",
    number: 5,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ವೈದ್ಯನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Vaidyanath Jyotirlinga",
    kshetraKn: "ಪರ್ಲಿ ವೈಜನಾಥ (ಮಹಾರಾಷ್ಟ್ರ)",
    kshetraEn: "Parli Vaijnath (Maharashtra)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ಪರ್ಲ್ಯಾಂ ವೈದ್ಯನಾಧಂಚ",
    sacredDetailKn:
      "ಸ್ತೋತ್ರದಲ್ಲಿ 'ಪರ್ಲ್ಯಾಂ ವೈದ್ಯನಾಥಂ ಚ' ಎಂದು ಸ್ತುತಿಸಲ್ಪಟ್ಟ ಪರ್ಲಿ ವೈಜನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗವು ರೋಗನಿವಾರಕ ವೈದ್ಯನಾಥ ಸ್ವರೂಪವಾಗಿದೆ (ಉತ್ತರ ಭಾರತದಲ್ಲಿ ಜಾರ್ಖಂಡ್‌ನ ದೇವಘರ್ ಬಾಬಾ ಬೈದ್ಯನಾಥ ಧಾಮವನ್ನೂ ಭಕ್ತಿಯಿಂದ ಆರಾಧಿಸಲಾಗುತ್ತದೆ).",
    sacredDetailEn:
      "Explicitly invoked in the mantra as 'Parlyam Vaidyanatham' at Parli Vaijnath in Maharashtra—Lord Shiva as the Supreme Healer (note: Baba Baidyanath Dham in Deoghar, Jharkhand is also revered in the Jyotirlinga tradition).",
    placeQuery: "Shri Vaijnath Jyotirlinga Temple Parli Vaijnath Beed Maharashtra India",
    fallbackPlaceQuery: "Parli Vaijnath Maharashtra India",
  },
  {
    id: "jl-06-bhimashankar",
    canonicalKey: "bhimashankar-jyotirlinga",
    number: 6,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ಭೀಮಾಶಂಕರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Bhimashankar Jyotirlinga",
    kshetraKn: "ಡಾಕಿನೀ ಕ್ಷೇತ್ರ (ಸಹ್ಯಾದ್ರಿ ಪರ್ವತ, ಪುಣೆ)",
    kshetraEn: "Dakini Kshetra (Sahyadri Hills, Pune)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ಡಾಕಿನ್ಯಾಂ ಭೀಮಶಂಕರಮ್",
    sacredDetailKn:
      "ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಸಹ್ಯಾದ್ರಿ ಶ್ರೇಣಿಯಲ್ಲಿ ಭೀಮಾ ನದಿಯ ಉಗಮಸ್ಥಾನದಲ್ಲಿರುವ ಪುಣ್ಯ ಜ್ಯೋತಿರ್ಲಿಂಗ. ತ್ರಿಪುರಾಸುರ ಹಾಗೂ ಭೀಮಾಸುರನನ್ನು ಸಂಹರಿಸಿದ ಪರಮೇಶ್ವರನು ಇಲ್ಲಿ ಶಾಂತ ಜ್ಯೋತಿರ್ಲಿಂಗವಾಗಿ ನೆಲೆಸಿದ್ದಾನೆ.",
    sacredDetailEn:
      "Nestled in the verdant Sahyadri mountains near Pune at the source of the Bhima River, where Lord Shiva manifested as Bhimashankar after vanquishing demon Tripurasura/Bhimasura.",
    placeQuery: "Shri Bhimashankar Jyotirlinga Temple Khed Pune Maharashtra India",
    fallbackPlaceQuery: "Bhimashankar Maharashtra India",
  },
  {
    id: "jl-07-rameshwaram",
    canonicalKey: "rameswaram-jyotirlinga",
    number: 7,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ರಾಮನಾಥಸ್ವಾಮಿ (ರಾಮೇಶ್ವರ) ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Ramanathaswamy (Rameshwara) Jyotirlinga",
    kshetraKn: "ಸೇತುಬಂಧ ರಾಮೇಶ್ವರಂ",
    kshetraEn: "Setubandha Rameswaram",
    stateOrCountryKn: "ತಮಿಳುನಾಡು",
    stateOrCountryEn: "Tamil Nadu, India",
    verseExcerptKn: "ಸೇತುಬಂಧೇತು ರಾಮೇಶಂ",
    sacredDetailKn:
      "ಲಂಕಾ ವಿಜಯದ ಬಳಿಕ ಶ್ರೀರಾಮಚಂದ್ರನು ಸೀತಾದೇವಿಯೊಂದಿಗೆ ಸ್ವತಃ ಪ್ರತಿಷ್ಠಾಪಿಸಿ ಪೂಜಿಸಿದ ಪವಿತ್ರ ಜ್ಯೋತಿರ್ಲಿಂಗ. ದಕ್ಷಿಣ ಭಾರತದ ಚಾರ್‌ಧಾಮ್ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಒಂದಾಗಿದ್ದು, ೨೨ ಪವಿತ್ರ ತೀರ್ಥಕುಂಡಗಳಿಗೆ ಪ್ರಸಿದ್ಧವಾಗಿದೆ.",
    sacredDetailEn:
      "Consecrated and worshipped by Lord Sri Rama himself on Rameswaram island at Setubandha. Revered as both a Jyotirlinga and one of India's four sacred Char Dhams.",
    placeQuery: "Sri Arulmigu Ramanathaswamy Temple Rameswaram Tamil Nadu India",
    fallbackPlaceQuery: "Rameswaram Tamil Nadu India",
  },
  {
    id: "jl-08-nageshwar",
    canonicalKey: "nageshwar-jyotirlinga",
    number: 8,
    stanzaNumber: 2,
    deityKn: "ಶ್ರೀ ನಾಗೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Nageshwar Jyotirlinga",
    kshetraKn: "ದಾರುಕಾವನ (ದ್ವಾರಕಾ ಸಮೀಪ)",
    kshetraEn: "Darukavana (Near Dwarka)",
    stateOrCountryKn: "ಗುಜರಾತ್",
    stateOrCountryEn: "Gujarat, India",
    verseExcerptKn: "ನಾಗೇಶಂ ದಾರುಕಾವನೇ",
    sacredDetailKn:
      "ದ್ವಾರಕೆಯ ಸಮೀಪದ ಪ್ರಾಚೀನ ದಾರುಕಾವನದಲ್ಲಿ ಶಿವಭಕ್ತ ಸುಪ್ರಿಯನನ್ನು ದಾರುಕನೆಂಬ ರಾಕ್ಷಸನಿಂದ ರಕ್ಷಿಸಲು ಪರಮೇಶ್ವರನು ಪ್ರಕಟವಾದ ಜ್ಯೋತಿರ್ಲಿಂಗ. ಸಕಲ ವಿಷಬಾಧೆ ಮತ್ತು ಭಯನಿವಾರಕ ದಿವ್ಯ ಕ್ಷೇತ್ರ.",
    sacredDetailEn:
      "Located in ancient Darukavana near Dwarka, where Lord Shiva appeared to rescue his devotee Supriya from demon Daruka, offering protection from all poisons and fears.",
    placeQuery: "Shri Nageshwar Jyotirlinga Temple Dwarka Gujarat India",
    fallbackPlaceQuery: "Nageshwar Dwarka Gujarat India",
  },
  {
    id: "jl-09-kashi-vishwanath",
    canonicalKey: "kashi-vishwanath-jyotirlinga",
    number: 9,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಕಾಶೀ ವಿಶ್ವನಾಥ (ವಿಶ್ವೇಶ್ವರ) ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Kashi Vishwanath Jyotirlinga",
    kshetraKn: "ವಾರಾಣಸಿ (ಗಂಗಾ ನದಿ ತೀರ, ಕಾಶಿ)",
    kshetraEn: "Varanasi (Banks of Ganga, Kashi)",
    stateOrCountryKn: "ಉತ್ತರ ಪ್ರದೇಶ",
    stateOrCountryEn: "Uttar Pradesh, India",
    verseExcerptKn: "ವಾರಣಾಸ್ಯಾಂತು ವಿಶ್ವೇಶಂ",
    sacredDetailKn:
      "ಪವಿತ್ರ ಗಂಗಾ ನದಿಯ ತೀರದಲ್ಲಿರುವ ಮೋಕ್ಷಪುರಿ ಕಾಶಿಯಲ್ಲಿ ಪರಮೇಶ್ವರನು ವಿಶ್ವದ ಒಡೆಯನಾದ 'ವಿಶ್ವೇಶ್ವರ'ನಾಗಿ ನೆಲೆಸಿದ್ದಾನೆ. ಇಲ್ಲಿ ಶಿವನ ದರ್ಶನ ಮತ್ತು ಗಂಗಾಸ್ನಾನದಿಂದ ಜನ್ಮಜನ್ಮಾಂತರದ ಪಾಪಗಳು ನಾಶವಾಗುತ್ತವೆ.",
    sacredDetailEn:
      "Presiding over the eternal city of Varanasi on the western bank of the sacred Ganga, Lord Vishweshwara (Ruler of the Universe) bestows liberation (Moksha) to devotees.",
    placeQuery: "Shri Kashi Vishwanath Temple Varanasi Uttar Pradesh India",
    fallbackPlaceQuery: "Kashi Vishwanath Varanasi Uttar Pradesh India",
  },
  {
    id: "jl-10-trimbakeshwar",
    canonicalKey: "trimbakeshwar-jyotirlinga",
    number: 10,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Trimbakeshwar Jyotirlinga",
    kshetraKn: "ಗೌತಮೀ ತಟ (ತ್ರಯಂಬಕ, ನಾಸಿಕ್)",
    kshetraEn: "Gautami Tata (Trimbak, Nashik)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ತ್ರ್ಯಂಬಕಂ ಗೌತಮೀತಟೇ",
    sacredDetailKn:
      "ಬ್ರಹ್ಮಗಿರಿ ಪರ್ವತದ ತಪ್ಪಲಿನಲ್ಲಿ ಗೌತಮ ಮಹರ್ಷಿಗಳ ಪ್ರಾರ್ಥನೆಗೆ ಮೆಚ್ಚಿ ಗೋದಾವರಿ (ಗೌತಮೀ) ನದಿಯ ಉಗಮದೊಂದಿಗೆ ಪ್ರಕಟವಾದ ಅಪೂರ್ವ ಜ್ಯೋತಿರ್ಲಿಂಗ. ಇಲ್ಲಿ ಒಂದೇ ಲಿಂಗದಲ್ಲಿ ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ಮಹೇಶ್ವರ ತ್ರಿಮೂರ್ತಿಗಳ ದರ್ಶನವಾಗುತ್ತದೆ.",
    sacredDetailEn:
      "At the foothills of Brahmagiri near the source of River Godavari (Gautami), distinguished by a unique three-faced Lingam embodying Brahma, Vishnu, and Maheshwara.",
    placeQuery: "Shri Trimbakeshwar Jyotirlinga Mandir Trimbak Nashik Maharashtra India",
    fallbackPlaceQuery: "Trimbakeshwar Nashik Maharashtra India",
  },
  {
    id: "jl-11-kedarnath",
    canonicalKey: "kedarnath-jyotirlinga",
    number: 11,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಕೇದಾರನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Kedarnath Jyotirlinga",
    kshetraKn: "ಹಿಮಾಲಯ (ಮಂದಾಕಿನೀ ತೀರ, ರುದ್ರಪ್ರಯಾಗ)",
    kshetraEn: "Himalayas (Mandakini Valley, Rudraprayag)",
    stateOrCountryKn: "ಉತ್ತರಾಖಂಡ",
    stateOrCountryEn: "Uttarakhand, India",
    verseExcerptKn: "ಹಿಮಾಲಯೇತು ಕೇದಾರಂ",
    sacredDetailKn:
      "ಹಿಮಾಲಯದ ಅತ್ಯುನ್ನತ ಶಿಖರಗಳ ನಡುವೆ ಮಂದಾಕಿನೀ ನದಿಯ ತೀರದಲ್ಲಿ ನೆಲೆಸಿರುವ ಪರಮ ಪಾವನ ಜ್ಯೋತಿರ್ಲಿಂಗ. ನರ-ನಾರಾಯಣರ ತಪಸ್ಸಿಗೆ ಮತ್ತು ಪಾಂಡವರ ಭಕ್ತಿಗೆ ಒಲಿದ ಪರಮೇಶ್ವರನು ಇಲ್ಲಿ ತ್ರಿಕೋನಾಕಾರದ ಶಿವಲಿಂಗವಾಗಿ ವಿರಾಜಮಾನನಾಗಿದ್ದಾನೆ.",
    sacredDetailEn:
      "High in the Garhwal Himalayas along the Mandakini River, consecrated in legend by the Pandavas and sages Nara-Narayana; one of the highest and most revered Jyotirlingas.",
    placeQuery: "Shri Kedarnath Jyotirlinga Temple Rudraprayag Uttarakhand India",
    fallbackPlaceQuery: "Kedarnath Uttarakhand India",
  },
  {
    id: "jl-12-grishneshwar",
    canonicalKey: "grishneshwar-jyotirlinga",
    number: 12,
    stanzaNumber: 3,
    deityKn: "ಶ್ರೀ ಘುಷ್ಮೇಶ್ವರ (ಘೃಷ್ಣೇಶ್ವರ) ಜ್ಯೋತಿರ್ಲಿಂಗ",
    deityEn: "Sri Grishneshwar (Ghushmeshwar) Jyotirlinga",
    kshetraKn: "ಶಿವಾಲಯ / ವೇರುಳ್ (ಎಲ್ಲೋರಾ ಸಮೀಪ)",
    kshetraEn: "Shivalaya / Verul (Near Ellora)",
    stateOrCountryKn: "ಮಹಾರಾಷ್ಟ್ರ",
    stateOrCountryEn: "Maharashtra, India",
    verseExcerptKn: "ಘುಷ್ಮೇಶಂಚ ಶಿವಾಲಯೇ",
    sacredDetailKn:
      "ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳಲ್ಲಿ ಹನ್ನೆರಡನೆಯ (ಅಂತಿಮ) ಪವಿತ್ರ ಜ್ಯೋತಿರ್ಲಿಂಗ! ಪರಮ ಶಿವಭಕ್ತೆ ಘುಷ್ಮಾದೇವಿಯ ನಿಶ್ಚಲ ಭಕ್ತಿಗೆ ಮೆಚ್ಚಿ ಅವಳ ಪುತ್ರನನ್ನು ಪುನರ್ಜೀವಿತಗೊಳಿಸಿ ಶಿವಾಲಯ ಕ್ಷೇತ್ರದಲ್ಲಿ (ಎಲ್ಲೋರಾ ಸಮೀಪ) ನೆಲೆಸಿದ ಕರುಣಾಮಯಿ ಶಿವ.",
    sacredDetailEn:
      "The twelfth Jyotirlinga at Verul near the Ellora Caves, where Lord Shiva answered the unwavering devotion of Kusuma/Ghushma by restoring her son and abiding eternally as Ghushmeshwar.",
    placeQuery: "Shri Grishneshwar Jyotirlinga Temple Verul Ellora Maharashtra India",
    fallbackPlaceQuery: "Grishneshwar Temple Ellora Maharashtra India",
  },
];
