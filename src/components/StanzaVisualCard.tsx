import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Download,
  ZoomIn,
  X,
  Volume2,
  VolumeX,
  Lock,
  Unlock,
  ShieldCheck,
  Play,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Trash2,
  Loader2,
  EyeOff,
  RotateCcw,
  Pencil,
  Check,
} from "lucide-react";
import {
  CustomMediaItem,
  deleteCustomMediaImage,
  fetchCustomMediaMap,
  lockAdminMedia,
  reorderCustomMediaImage,
  setDefaultSlotHidden,
  unlockAdminMedia,
  updateCustomMediaCaption,
  uploadCustomMediaImage,
  useCustomMediaStore,
} from "../utils/customMediaApi";
import { YOGINI_64_STANZA_VISUALS } from "../data/yogini64Data";
import { ASHTADASHA_18_VISUALS } from "../data/ashtadashaShaktipeethaData";
import { SHANMUKHA_STANZA_VISUALS } from "../data/shanmukhaStotrasData";
import {
  GANESHA_BASE64 as ganeshaImg,
  SHIVA_BASE64 as shivaImg,
  DEVI_BASE64 as deviImg,
  SARASWATI_LAKSHMI_BASE64 as saraswatiImg,
  DATTATREYA_HANUMAN_BASE64 as dattatreyaHanumanImg,
  PANCHAMUKHA_SHIVA_BASE64 as panchamukhaShivaImg,
  NAVAGRAHA_PLANETS_BASE64 as navagrahaPlanetsImg,
  NAVADURGA_NINE_BASE64 as navadurgaNineImg,
  NAVADURGA_SKANDAMATA_SHANMUKHA_B64,
  DASHA_MAHAVIDYA_TEN_BASE64 as dashaMahavidyaTenImg,
  MAHAVIDYA_DEVI_PORTRAITS_B64,
  ASHTALAKSHMI_EIGHT_BASE64 as ashtalakshmiEightImg,
  MAHALAKSHMI_SWARNAGOURI_BASE64 as mahalakshmiSwarnagouriImg,
  JAPA_MANTRAS_ELEVEN_BASE64 as japaMantrasElevenImg,
  ASHTALAKSHMI_PORTRAITS_B64,
  MAHALAKSHMI_GOURI_PORTRAITS_B64,
  JAPA_DEITY_PORTRAITS_B64,
  KHADGAMALA_AVARANAS_1_TO_6_BASE64 as khadgamalaAvaranas1To6Img,
  KHADGAMALA_AVARANAS_7_TO_9_BASE64 as khadgamalaAvaranas7To9Img,
  KHADGAMALA_AVARANA_PORTRAITS_B64,
  ASHTABHAIRAVA_EIGHT_FORMS_BASE64 as ashtabhairavaEightFormsImg,
  ASHTABHAIRAVA_PORTRAITS_B64,
  PANCHABRAHMA_FACE_PORTRAITS_B64,
  SHATANGAYAR_MRITYUNJAYA_B64,
  SHIVA_TANDAVA_PORTRAITS_B64,
  MRITYUNJAYA_FORMS_PORTRAITS_B64,
  GAYATRI_STUTI_PORTRAITS_B64,
  SHAKTIPEETHA_PORTRAITS_B64,
  NAVAGRAHA_DEITY_PORTRAITS_B64,
  DWADASHA_LINGA_1_TO_6_B64,
  DWADASHA_LINGA_7_TO_12_B64,
  DWADASHA_LINGA_PORTRAITS_B64,
  DWADASHA_GANESHA_1_TO_6_B64,
  DWADASHA_GANESHA_7_TO_12_B64,
  DWADASHA_GANESHA_PORTRAITS_B64,
  TRIDEVI_FOUR_FORMS_GRID_B64,
  TRIDEVI_PORTRAITS_B64,
  TRAILOKYANAYAKI_GRID_B64,
  TRAILOKYANAYAKI_PORTRAITS_B64,
  NYASA_PORTRAITS_B64,
  NYASA_DIGNYASA_B64,
  TRYAMBAKESHWARA_LINGA_B64,
  ANNAPOORNESHWARI_DEVI_B64,
  ISHTA_KAMYARTHA_JYOTI_B64,
  AGHORA_RUDRA_SERENE_B64,
  KALI_DHYANA_MUKHAKAMALA_B64,
  KALABHAIRAVA_ASTAKAM_PORTRAITS_B64,
  BHAVANYASHTAKAM_PORTRAITS_B64,
  NIRVANA_SHATAKAM_PORTRAITS_B64,
  AYIGIRI_NANDINI_PORTRAITS_B64,
  DURGA_32_PORTRAITS_B64,
  YANTRODHARAKA_HANUMAN_PORTRAITS_B64,
  SHANI_KAVACHA_PORTRAITS_B64,
  BARBARIKA_DEITY_B64,
  GAYATRI_STUTI_STANZA_IMAGES_B64,
  DATTATREYA_STANZA_PORTRAITS_B64,
  NAVARNAVA_STANZA_PORTRAITS_B64,
  BRAHMA_CHATURMUKHA_B64,
  SARASWATI_VANDANA_VEENA_B64,
  DEHA_ROOPENA_DEVI_B64,
  PRAKRITI_COSMIC_DEVI_B64,
  GAYATRI_UNIVERSE_COSMOS_B64,
  LINGASHTAKAM_SHIVA_B64,
  TRIDEVI_SHIVA_SHAKTI_B64,
  TRIDEVI_BRAHMA_SARASWATI_B64,
  TRIDEVI_VISHNU_LAKSHMI_B64,
  ISHTA_KAMYARTHA_BIJA_JYOTI_B64,
  SANKALPA_JAMBUDWEEPA_HERO_B64,
  SANKALPA_BHARATA_RIVERS_B64,
  SANKALPA_KALACHAKRA_PUJA_B64,
  SHIVA_DWADASHA_NAMA_PORTRAITS_B64,
  LINGASHTAKAM_STANZA_PORTRAITS_B64,
  SHANI_KAVACHA_BODY_PORTRAITS_B64,
  SHIVA_MANASA_PORTRAITS_B64,
  SHIVASHTAKAM_PORTRAITS_B64,
  BILVA_SHIVALINGA_CAROUSEL_B64,
  MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64,
  SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64,
  PANCHACHARYA_PANCHALINGA_B64,
  NAIVEDYA_PUSHPANJALI_B64,
} from "../data/embeddedImagesBase64";
import { DEITY_VISUALS, DeityCategory } from "../data/mantrasData";
import {
  downloadHighResStanzaImage,
  getCrisp4kZoomImageUrl,
  useCrispSacredImage,
  requestProtectedImageDownload,
  closeProtectedImageDownload,
  subscribeImageDownloadRequests,
  ProtectedDownloadRequest,
  isVideoMediaSrc,
  getVideoPosterSrc,
} from "../utils/stanzaImageDownload";

export {
  panchamukhaShivaImg,
  navagrahaPlanetsImg,
  navadurgaNineImg,
  NAVADURGA_SKANDAMATA_SHANMUKHA_B64,
  dashaMahavidyaTenImg,
  MAHAVIDYA_DEVI_PORTRAITS_B64,
  ashtalakshmiEightImg,
  mahalakshmiSwarnagouriImg,
  japaMantrasElevenImg,
  ASHTALAKSHMI_PORTRAITS_B64,
  MAHALAKSHMI_GOURI_PORTRAITS_B64,
  JAPA_DEITY_PORTRAITS_B64,
  khadgamalaAvaranas1To6Img,
  khadgamalaAvaranas7To9Img,
  KHADGAMALA_AVARANA_PORTRAITS_B64,
  ashtabhairavaEightFormsImg,
  ASHTABHAIRAVA_PORTRAITS_B64,
  PANCHABRAHMA_FACE_PORTRAITS_B64,
  SHATANGAYAR_MRITYUNJAYA_B64,
  SHIVA_TANDAVA_PORTRAITS_B64,
  MRITYUNJAYA_FORMS_PORTRAITS_B64,
  GAYATRI_STUTI_PORTRAITS_B64,
  GAYATRI_STUTI_STANZA_IMAGES_B64,
  SHAKTIPEETHA_PORTRAITS_B64,
  NAVAGRAHA_DEITY_PORTRAITS_B64,
  DWADASHA_LINGA_1_TO_6_B64,
  DWADASHA_LINGA_7_TO_12_B64,
  DWADASHA_LINGA_PORTRAITS_B64,
  DWADASHA_GANESHA_1_TO_6_B64,
  DWADASHA_GANESHA_7_TO_12_B64,
  DWADASHA_GANESHA_PORTRAITS_B64,
  TRIDEVI_FOUR_FORMS_GRID_B64,
  TRIDEVI_PORTRAITS_B64,
  TRAILOKYANAYAKI_GRID_B64,
  TRAILOKYANAYAKI_PORTRAITS_B64,
  NYASA_PORTRAITS_B64,
  NYASA_DIGNYASA_B64,
  TRYAMBAKESHWARA_LINGA_B64,
  ANNAPOORNESHWARI_DEVI_B64,
  ISHTA_KAMYARTHA_JYOTI_B64,
  AGHORA_RUDRA_SERENE_B64,
  KALI_DHYANA_MUKHAKAMALA_B64,
  KALABHAIRAVA_ASTAKAM_PORTRAITS_B64,
  BHAVANYASHTAKAM_PORTRAITS_B64,
  NIRVANA_SHATAKAM_PORTRAITS_B64,
  AYIGIRI_NANDINI_PORTRAITS_B64,
  DURGA_32_PORTRAITS_B64,
  YANTRODHARAKA_HANUMAN_PORTRAITS_B64,
  SHANI_KAVACHA_PORTRAITS_B64,
  BARBARIKA_DEITY_B64,
  DATTATREYA_STANZA_PORTRAITS_B64,
  NAVARNAVA_STANZA_PORTRAITS_B64,
  BRAHMA_CHATURMUKHA_B64,
  SARASWATI_VANDANA_VEENA_B64,
  DEHA_ROOPENA_DEVI_B64,
  PRAKRITI_COSMIC_DEVI_B64,
  GAYATRI_UNIVERSE_COSMOS_B64,
  LINGASHTAKAM_SHIVA_B64,
  TRIDEVI_SHIVA_SHAKTI_B64,
  TRIDEVI_BRAHMA_SARASWATI_B64,
  TRIDEVI_VISHNU_LAKSHMI_B64,
  ISHTA_KAMYARTHA_BIJA_JYOTI_B64,
  SANKALPA_JAMBUDWEEPA_HERO_B64,
  SANKALPA_BHARATA_RIVERS_B64,
  SANKALPA_KALACHAKRA_PUJA_B64,
  SHIVA_DWADASHA_NAMA_PORTRAITS_B64,
  LINGASHTAKAM_STANZA_PORTRAITS_B64,
  SHANI_KAVACHA_BODY_PORTRAITS_B64,
  SHIVA_MANASA_PORTRAITS_B64,
  SHIVASHTAKAM_PORTRAITS_B64,
  MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64,
  SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64,
  PANCHACHARYA_PANCHALINGA_B64,
  NAIVEDYA_PUSHPANJALI_B64,
  ganeshaImg,
  shivaImg,
  deviImg,
  saraswatiImg,
  dattatreyaHanumanImg,
};

/**
  * Helper to resolve the best fully-visible embedded Base64 deity image for any mantra
  */
export function resolveMantraDeityImage(
  mantraId: string,
  deityCategory: DeityCategory,
  customImageUrl?: string
): string {
  if (mantraId === "sankalpa-mantra") {
    return "/assets/aistudio/SankalpaMain_image_place_6b7e77fc.mp4";
  }
  if (mantraId === "nyasa-avahana-mantra") {
    return NYASA_PORTRAITS_B64[0] || ganeshaImg;
  }
  if (mantraId === "traiyambaka-stotram") {
    return "/assets/aistudio/Tab__06_main_Image_d2b6a4b3.png";
  }
  if (mantraId === "annapoorneshwari-mantra") {
    return "/assets/aistudio/Tab08_make_this_the_main_image_in_the_tab_8a9d0717.png";
  }
  if (mantraId === "saraswati-vandana-mantra") {
    return "/assets/aistudio/tab09_saraswati_stanza1_64b209ca.png";
  }
  if (mantraId === "ishta-kamyartha-mantra") {
    return "/assets/aistudio/Tab11_ishtakamarthya__Main_Image_f0aa30fa.png";
  }
  if (mantraId === "aghora-mantra") {
    return "/assets/aistudio/Tab14_Aghora_Mantra_Main_Image_a5aa856f.png";
  }
  if (mantraId === "kali-dhyana-mantra") {
    return "/assets/aistudio/Tab15_Kali_dhyana_Main_Image_6d3404a8.png";
  }
  if (mantraId === "kalabhairavashtakam") {
    return KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[0] || ASHTABHAIRAVA_PORTRAITS_B64[7];
  }
  if (mantraId === "bhavanyashtakam") {
    return BHAVANYASHTAKAM_PORTRAITS_B64[0] || deviImg;
  }
  if (mantraId === "nirvana-shatakam") {
    return NIRVANA_SHATAKAM_PORTRAITS_B64[0] || shivaImg;
  }
  if (
    mantraId === "ayigiri-nandini-5-stanzas" ||
    mantraId === "mahishasura-mardini-21-stanzas"
  ) {
    return AYIGIRI_NANDINI_PORTRAITS_B64[0] || deviImg;
  }
  if (mantraId === "durga-dwatrimshannamavali") {
    return DURGA_32_PORTRAITS_B64[0] || navadurgaNineImg;
  }
  if (mantraId === "yantrodharaka-hanumat-stotram") {
    return YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0] || dattatreyaHanumanImg;
  }
  if (mantraId === "shani-kavacham-barbarika-gayatri") {
    return SHANI_KAVACHA_PORTRAITS_B64[0] || NAVAGRAHA_DEITY_PORTRAITS_B64[6];
  }
  if (mantraId === "barbareeka-gayatri-mantra") {
    return BARBARIKA_DEITY_B64;
  }
  if (mantraId === "sri-dattamala-mantra") {
    return DATTATREYA_STANZA_PORTRAITS_B64[0] || dattatreyaHanumanImg;
  }
  if (mantraId === "navarnava-siddha-kunjika-mantra") {
    return NAVARNAVA_STANZA_PORTRAITS_B64[0] || deviImg;
  }
  if (mantraId === "sankatanashana-ganesha-stotram") {
    return DWADASHA_GANESHA_1_TO_6_B64 || ganeshaImg;
  }
  if (mantraId === "ganapathi-vimala-kamala-varnam") {
    return DWADASHA_GANESHA_PORTRAITS_B64[11] || ganeshaImg;
  }
  if (mantraId === "tridevi-mantra" || mantraId === "trimurti-sarvabhuteshu-stotram") {
    return TRIDEVI_FOUR_FORMS_GRID_B64 || deviImg;
  }
  if (mantraId === "dwadasa-linga-stotram") {
    return DWADASHA_LINGA_1_TO_6_B64 || shivaImg;
  }
  if (mantraId === "lingashtakam") {
    return LINGASHTAKAM_STANZA_PORTRAITS_B64[0] || LINGASHTAKAM_SHIVA_B64 || shivaImg;
  }
  if (mantraId === "shiva-manasa-stotram") {
    return SHIVA_MANASA_PORTRAITS_B64[0] || shivaImg;
  }
  if (mantraId === "shivashtakam") {
    return SHIVASHTAKAM_PORTRAITS_B64[0] || shivaImg;
  }
  if (mantraId === "bilvashtakam") {
    return (
      BILVA_SHIVALINGA_CAROUSEL_B64[0] ||
      DWADASHA_LINGA_PORTRAITS_B64[8] ||
      LINGASHTAKAM_STANZA_PORTRAITS_B64[0] ||
      shivaImg
    );
  }
  if (mantraId === "shiva-tandava-stotram") {
    return SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg;
  }
  if (mantraId === "maha-mrityunjaya-stotra-markandeya") {
    return MRITYUNJAYA_FORMS_PORTRAITS_B64[0] || shivaImg;
  }
  if (mantraId === "sri-gayatri-stuti") {
    return GAYATRI_STUTI_STANZA_IMAGES_B64.s02 || GAYATRI_STUTI_PORTRAITS_B64[3] || saraswatiImg;
  }
  if (mantraId === "gayatri-mantra" || mantraId === "gayatri-mantra-moola") {
    return GAYATRI_UNIVERSE_COSMOS_B64 || GAYATRI_STUTI_PORTRAITS_B64[3] || saraswatiImg;
  }
  if (mantraId === "lakshmi-gayatri-mantra") {
    return "/assets/aistudio/Tab07-_Lakshmi_gayatri_Staza_place_990d3148.png";
  }
  if (mantraId === "sri-shyamala-dandakam") {
    return (
      MAHAVIDYA_DEVI_PORTRAITS_B64.MATANGI ||
      SARASWATI_VANDANA_VEENA_B64 ||
      saraswatiImg
    );
  }
  if (mantraId === "sri-kalikashtakam") {
    return (
      MAHAVIDYA_DEVI_PORTRAITS_B64.KALI ||
      KALI_DHYANA_MUKHAKAMALA_B64 ||
      deviImg
    );
  }
  if (mantraId === "ashtadasha-shaktipeetha-stotram") {
    return SHAKTIPEETHA_PORTRAITS_B64[1] || deviImg;
  }
  if (mantraId === "chausath-yogini-stotra-temples") {
    return "/deity-art/yogini_temple_mandala.jpg";
  }
  if (mantraId === "sri-shanmukha-subrahmanya-stotram") {
    return "/deity-art/shanmukha_01_six_faces_hero.jpg";
  }
  if (customImageUrl) return customImageUrl;
  if (mantraId === "ashtabhairava-namavali") {
    return ashtabhairavaEightFormsImg;
  }
  if (mantraId === "sri-devi-khadgamala-stotram") {
    return khadgamalaAvaranas1To6Img;
  }
  if (mantraId === "sri-ashtalakshmi-stotram") {
    return ashtalakshmiEightImg;
  }
  if (
    mantraId === "sri-mahalakshmyashtakam" ||
    mantraId === "swarnagouri-mahagouri-stotras"
  ) {
    return mahalakshmiSwarnagouriImg;
  }
  if (mantraId === "japa-mantras") {
    return japaMantrasElevenImg;
  }
  if (mantraId === "dasha-mahavidya-stotra") {
    return dashaMahavidyaTenImg;
  }
  if (mantraId === "navadurga-stotram") {
    return navadurgaNineImg;
  }
  if (mantraId === "pancha-brahma-mantra") {
    return panchamukhaShivaImg;
  }
  if (mantraId === "panchacharya-arati" || mantraId === "panchasya-panchacharya") {
    return PANCHACHARYA_PANCHALINGA_B64 || panchamukhaShivaImg;
  }
  if (mantraId === "naivedya-mantra" || mantraId === "pushpanjali-mantra") {
    return NAIVEDYA_PUSHPANJALI_B64 || ANNAPOORNESHWARI_DEVI_B64 || shivaImg;
  }
  if (
    mantraId === "jyoti-belugutide-vimala-paramjyoti" ||
    mantraId === "jnanapoornam-jagan-jyoti" ||
    mantraId === "jyoti-belaguve-karpooragauram"
  ) {
    return ISHTA_KAMYARTHA_BIJA_JYOTI_B64 || shivaImg;
  }
  if (mantraId === "omkara-shivane-dayalu") {
    return SHIVA_DWADASHA_NAMA_PORTRAITS_B64.SRIMANMAHADEVA || shivaImg;
  }
  if (mantraId === "devyaparadha-kshamapana-stotram") {
    return BHAVANYASHTAKAM_PORTRAITS_B64[0] || SHAKTIPEETHA_PORTRAITS_B64[1] || deviImg;
  }
  if (mantraId === "annapoorna-stotram") {
    return ANNAPOORNESHWARI_DEVI_B64 || deviImg;
  }
  if (mantraId === "kanakadhara-stotram") {
    return ASHTALAKSHMI_PORTRAITS_B64.DHANA_LAKSHMI || saraswatiImg;
  }
  if (mantraId === "sankata-nasana-ganapati-stotram") {
    return DWADASHA_GANESHA_1_TO_6_B64 || ganeshaImg;
  }
  if (mantraId === "aditya-hridayam") {
    return NAVAGRAHA_DEITY_PORTRAITS_B64[0] || navagrahaPlanetsImg;
  }
  if (mantraId === "hanuman-chalisa" || mantraId === "anjaneyashtakam") {
    return YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0] || dattatreyaHanumanImg;
  }
  if (mantraId === "vishnu-shantakaram-stotram" || mantraId === "achyutashtakam") {
    return JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU || dattatreyaHanumanImg;
  }
  if (
    mantraId === "navagraha-gayatri-stotram" ||
    mantraId === "navagraha-peedahara-stotram"
  ) {
    return navagrahaPlanetsImg;
  }
  return DEITY_VISUALS[deityCategory]?.imageUrl || ganeshaImg;
}

/**
 * Returns true if the stanza's visual is a multi-deity grid or interactive Yantra diagram
 * that needs full-width horizontal span above or integrated with the verse, vs a single
 * portrait/landscape deity card that sits side-by-side (`md:col-span-5` + `md:col-span-7`)
 * right beside the mantra shloka.
 */
export function isFullWidthMultiPanelStanza(
  mantraId: string,
  stanzaIndex: number
): boolean {
  if (
    mantraId === "sankatanashana-ganesha-stotram" &&
    stanzaIndex >= 1 &&
    stanzaIndex <= 3
  ) {
    return true;
  }
  if (mantraId === "dwadasa-linga-stotram") {
    return true;
  }
  if (
    mantraId === "ashtadasha-shaktipeetha-stotram" &&
    stanzaIndex >= 0 &&
    stanzaIndex <= 5
  ) {
    return true;
  }
  if (
    mantraId === "durga-dwatrimshannamavali" &&
    stanzaIndex >= 0 &&
    stanzaIndex <= 4
  ) {
    return true;
  }
  if (mantraId === "sri-devi-khadgamala-stotram") {
    return true;
  }
  if (mantraId === "traiyambaka-stotram" && stanzaIndex === 1) {
    return true;
  }
  if (mantraId === "swarnagouri-mahagouri-stotras" && stanzaIndex === 3) {
    return true;
  }
  return false;
}

interface NavadurgaMeta {
  nameKn: string;
  nameSa: string;
  nameEn: string;
  vahanaKn: string;
  attributesKn: string;
  auraColor: string;
}

export const NAVADURGA_STANZA_META: NavadurgaMeta[] = [
  {
    nameKn: "೧. ಶ್ರೀ ಶೈಲಪುತ್ರೀ ದೇವಿ",
    nameSa: "१. श्री शैलपुत्री",
    nameEn: "1. Goddess Shailaputri",
    vahanaKn: "ವೃಷಭ ವಾಹಿನಿ · ತ್ರಿಶೂಲ ಮತ್ತು ಕಮಲಧಾರಿಣಿ",
    attributesKn: "ಚಂದ್ರಾರ್ಧಕೃತಶೇಖರಾ · ಪರ್ವತರಾಜ ಹಿಮವಂತನ ಪುತ್ರಿ",
    auraColor: "#F59E0B",
  },
  {
    nameKn: "೨. ಶ್ರೀ ಬ್ರಹ್ಮಚಾರಿಣೀ ದೇವಿ",
    nameSa: "२. श्री ब्रह्मचारिणी",
    nameEn: "2. Goddess Brahmacharini",
    vahanaKn: "ತಪಸ್ವಿನೀ ಸ್ವರೂಪ · ಅಕ್ಷಮಾಲೆ ಮತ್ತು ಕಮಂಡಲುಧಾರಿಣಿ",
    attributesKn: "ಜ್ಞಾನ-ವೈರಾಗ್ಯ ಮತ್ತು ತಪಸ್ಸಿನ ಅಧಿದೇವತೆ",
    auraColor: "#FBBF24",
  },
  {
    nameKn: "೩. ಶ್ರೀ ಚಂದ್ರಘಂಟಾ ದೇವಿ",
    nameSa: "३. श्री चन्द्रघण्टा",
    nameEn: "3. Goddess Chandraghanta",
    vahanaKn: "ವ್ಯಾಘ್ರ/ಸಿಂಹ ವಾಹಿನಿ · ದಶಭುಜ ಅಸ್ತ್ರಧಾರಿಣಿ",
    attributesKn: "ಮಸ್ತಕದಲ್ಲಿ ಘಂಟೆಯಾಕಾರದ ಅರ್ಧಚಂದ್ರ ಧರಿಸಿದ ಶಕ್ತಿ",
    auraColor: "#EF4444",
  },
  {
    nameKn: "೪. ಶ್ರೀ ಕೂಷ್ಮಾಂಡಾ ದೇವಿ",
    nameSa: "४. श्री कूष्माण्डा",
    nameEn: "4. Goddess Kushmanda",
    vahanaKn: "ಶಾರ್ದೂಲ ವಾಹಿನಿ · ಅಮೃತ ಕಲಶಧಾರಿಣಿ",
    attributesKn: "ಮಂದಹಾಸದಿಂದ ಬ್ರಹ್ಮಾಂಡ ಸೃಷ್ಟಿಸಿದ ಆದಿಶಕ್ತಿ",
    auraColor: "#F97316",
  },
  {
    nameKn: "೫. ಶ್ರೀ ಸ್ಕಂದಮಾತಾ ದೇವಿ",
    nameSa: "५. श्री स्कन्दमाता",
    nameEn: "5. Goddess Skandamata",
    vahanaKn: "ಸಿಂಹವಾಹಿನಿ · ಬಾಲ ಸ್ಕಂದನನ್ನು ತೊಡೆಯಲ್ಲೆತ್ತಿದ ತಾಯಿ",
    attributesKn: "ಪದ್ಮಾಸನಾ · ಕಾರ್ತಿಕೇಯನ ಜನನಿ",
    auraColor: "#EC4899",
  },
  {
    nameKn: "೬. ಶ್ರೀ ಕಾತ್ಯಾಯನೀ ದೇವಿ",
    nameSa: "६. श्री कात्यायनी",
    nameEn: "6. Goddess Katyayani",
    vahanaKn: "ಸಿಂಹವಾಹಿನಿ · ಚಂದ್ರಹಾಸ ಖಡ್ಗಧಾರಿಣಿ",
    attributesKn: "ಮಹಿಷಾಸುರಾದಿ ದಾನವ ಸಂಹಾರಿಣಿ",
    auraColor: "#DC2626",
  },
  {
    nameKn: "೭. ಶ್ರೀ ಕಾಲರಾತ್ರೀ ದೇವಿ",
    nameSa: "७. श्री कालरात्रि",
    nameEn: "7. Goddess Kalaratri",
    vahanaKn: "ಗರ್ದಭ ವಾಹಿನಿ · ಖಡ್ಗ ಮತ್ತು ಲೋಹಾಸ್ತ್ರಧಾರಿಣಿ",
    attributesKn: "ದುಷ್ಟರಿಗೆ ಭಯಂಕರೀ · ಭಕ್ತರಿಗೆ ಶುಭಂಕರೀ",
    auraColor: "#6366F1",
  },
  {
    nameKn: "೮. ಶ್ರೀ ಮಹಾಗೌರೀ ದೇವಿ",
    nameSa: "८. श्री महागौरी",
    nameEn: "8. Goddess Mahagauri",
    vahanaKn: "ಶ್ವೇತ ವೃಷಭ ವಾಹಿನಿ · ಡಮರು ಮತ್ತು ತ್ರಿಶೂಲಧಾರಿಣಿ",
    attributesKn: "ಶ್ವೇತಾಂಬರಧರಾ · ಮಹಾದೇವ ಪ್ರಮೋದದಾ",
    auraColor: "#E2E8F0",
  },
  {
    nameKn: "೯. ಶ್ರೀ ಸಿದ್ಧಿದಾತ್ರೀ ದೇವಿ",
    nameSa: "९. श्री सिद्धिदात्री",
    nameEn: "9. Goddess Siddhidatri",
    vahanaKn: "ಕಮಲಾಸನಾ · ಶಂಖ-ಚಕ್ರ-ಗದಾ-ಪದ್ಮಧಾರಿಣಿ",
    attributesKn: "ಅಷ್ಟಸಿದ್ಧಿ ಮತ್ತು ನವನಿಧಿಗಳನ್ನು ಕರುಣಿಸುವ ಮಾತೆ",
    auraColor: "#F59E0B",
  },
  {
    nameKn: "ನವದುರ್ಗಾ ಸಮಗ್ರ ದರ್ಶನ",
    nameSa: "श्री नवदुर्गा मण्डलम्",
    nameEn: "All Nine Forms of Navadurga",
    vahanaKn: "ಶೈಲಪುತ್ರಿಯಿಂದ ಸಿದ್ಧಿದಾತ್ರಿಯವರೆಗೆ ೯ ಸ್ವರೂಪಗಳು",
    attributesKn: "ಸಂಪೂರ್ಣ ನವದುರ್ಗಾ ರಕ್ಷಾಕವಚ",
    auraColor: "#D97706",
  },
];

export interface PanchaBrahmaFaceMeta {
  faceNumber: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  directionKn: string;
  directionEn: string;
  elementKn: string;
  colorDescKn: string;
  functionKn: string;
  badgeColor: string;
}

export const PANCHA_BRAHMA_FACES: PanchaBrahmaFaceMeta[] = [
  {
    faceNumber: 1,
    nameKn: "೧. ಸದ್ಯೋಜಾತ ಮುಖ (Sadyojata)",
    nameSa: "१. सद्योजात मुखम् (पश्चिम)",
    nameEn: "1. Sadyojata Face (West)",
    directionKn: "ಪಶ್ಚಿಮ ಮುಖ (West Face)",
    directionEn: "West · Earth Element (Prithvi)",
    elementKn: "ಪೃಥ್ವಿ ತತ್ತ್ವ (ಭೂಮಿ) · ಶುಭ್ರ ಶ್ವೇತ ವರ್ಣ (Pure White)",
    colorDescKn: "ಹಾಲು/ಕರ್ಪೂರದಂತೆ ಶುಭ್ರ ಬಿಳಿಯ ಕಾಂತಿಯ ಶಾಂತ ಮುಖ",
    functionKn: "ಸೃಷ್ಟಿ ಕ್ರಿಯೆ (Creation) · ಋಗ್ವೇದ ಸ್ವರೂಪ",
    badgeColor: "#475569",
  },
  {
    faceNumber: 2,
    nameKn: "೨. ವಾಮದೇವ ಮುಖ (Vamadeva)",
    nameSa: "२. वामदेव मुखम् (उत्तर)",
    nameEn: "2. Vamadeva Face (North)",
    directionKn: "ಉತ್ತರ ಮುಖ (North Face)",
    directionEn: "North · Water Element (Jala)",
    elementKn: "ಜಲ ತತ್ತ್ವ (ನೀರು) · ಕುಂಕುಮ/ಕೆಂಪು-ಹೊನ್ನಿನ ಕಾಂತಿ",
    colorDescKn: "ಮನೋಹರ ಸೌಮ್ಯ ಕರುಣಾಮಯಿ ಮುಖ · ಮನೋನ್ಮನ ಭಾವ",
    functionKn: "ಸ್ಥಿತಿ / ಪಾಲನಾ ಕ್ರಿಯೆ (Preservation) · ಸಾಮವೇದ ಸ್ವರೂಪ",
    badgeColor: "#B91C1C",
  },
  {
    faceNumber: 3,
    nameKn: "೩. ಅಘೋರ ಮುಖ (Aghora)",
    nameSa: "३. अघोर मुखम् (दक्षिण)",
    nameEn: "3. Aghora Face (South)",
    directionKn: "ದಕ್ಷಿಣ ಮುಖ (South Face)",
    directionEn: "South · Fire Element (Agni)",
    elementKn: "ಅಗ್ನಿ ತತ್ತ್ವ (ತೇಜಸ್ಸು) · ನೀಲ/ಕಪ್ಪು ಮೇಘ ವರ್ಣ",
    colorDescKn: "ದುಷ್ಟಸಂಹಾರಕ ಉಗ್ರ-ತೇಜೋಮಯ ಮುಖ · ಪಾಪನಾಶಕ",
    functionKn: "ಸಂಹಾರ / ಪುನರುಜ್ಜೀವನ ಕ್ರಿಯೆ (Transformation) · ಯಜುರ್ವೇದ ಸ್ವರೂಪ",
    badgeColor: "#1E3A8A",
  },
  {
    faceNumber: 4,
    nameKn: "೪. ತತ್ಪುರುಷ ಮುಖ (Tatpurusha)",
    nameSa: "४. तत्पुरुष मुखम् (पूर्व)",
    nameEn: "4. Tatpurusha Face (East)",
    directionKn: "ಪೂರ್ವ ಮುಖ (East Face)",
    directionEn: "East · Air Element (Vayu)",
    elementKn: "ವಾಯು ತತ್ತ್ವ (ಪ್ರಾಣ) · ಸುವರ್ಣ ಹಳದಿ ವರ್ಣ (Golden)",
    colorDescKn: "ಚಿನ್ನದಂತೆ ಪ್ರಕಾಶಿಸುವ ರುದ್ರ ಗಾಯತ್ರೀ ಮುಖ",
    functionKn: "ತಿರೋಧಾನ / ಅನುಗ್ರಹ ಪ್ರೇರಣೆ (Illumination) · ಅಥರ್ವವೇದ ಸ್ವರೂಪ",
    badgeColor: "#B45309",
  },
  {
    faceNumber: 5,
    nameKn: "೫. ಈಶಾನ ಮುಖ (Ishana)",
    nameSa: "५. ईशान मुखम् (ऊर्ध्व)",
    nameEn: "5. Ishana Face (Zenith / Upward)",
    directionKn: "ಊರ್ಧ್ವ ಮುಖ (Upward / Zenith Face)",
    directionEn: "Upward · Ether Element (Akasha)",
    elementKn: "ಆಕಾಶ ತತ್ತ್ವ · ಸ್ಫಟಿಕ ಕಾಂತಿ (Crystal Radiance)",
    colorDescKn: "ಚಂದ್ರ-ಗಂಗಾಧರ ಪರಮ ಕಲ್ಯಾಣಮಯ ಸದಾಶಿವ ಮುಖ",
    functionKn: "ಪರಮಾನುಗ್ರಹ ಮತ್ತು ಮೋಕ್ಷ (Supreme Grace & Liberation)",
    badgeColor: "#7C2D12",
  },
];

export interface NavagrahaVisualMeta {
  nameKn: string;
  nameSa: string;
  nameEn: string;
  planetSkyNameKn: string;
  planetSkyNameEn: string;
  dhwajaAndWeaponKn: string;
  planetColor1: string;
  planetColor2: string;
  hasRings?: boolean;
  isEclipseNode?: "rahu" | "ketu";
}

export const NAVAGRAHA_VISUAL_META: NavagrahaVisualMeta[] = [
  {
    nameKn: "೧. ಶ್ರೀ ಸೂರ್ಯ ಗ್ರಹ (Surya)",
    nameSa: "१. सूर्यः",
    nameEn: "1. Lord Surya (Sun)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಸೂರ್ಯ ಬಿಂಬ (The Sun in Sky)",
    planetSkyNameEn: "Solar Sphere in Sky",
    dhwajaAndWeaponKn: "ಅಶ್ವಧ್ವಜ · ಪಾಶಹಸ್ತ · ಸಪ್ತಾಶ್ವ ರಥಾರೂಢ",
    planetColor1: "#FDE047",
    planetColor2: "#EA580C",
  },
  {
    nameKn: "೨. ಶ್ರೀ ಚಂದ್ರ / ಸೋಮ ಗ್ರಹ (Chandra)",
    nameSa: "२. चन्द्रः (सोमः)",
    nameEn: "2. Lord Soma (Moon)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಪೂರ್ಣಚಂದ್ರ (Full Moon in Sky)",
    planetSkyNameEn: "Full Moon in Night Sky",
    dhwajaAndWeaponKn: "ಪದ್ಮಧ್ವಜ · ಹೇಮರೂಪ · ಅಮೃತಕಿರಣ",
    planetColor1: "#F8FAFC",
    planetColor2: "#94A3B8",
  },
  {
    nameKn: "೩. ಶ್ರೀ ಕುಜ / ಮಂಗಳ ಗ್ರಹ (Mangala)",
    nameSa: "३. भौमः (मङ्गलः)",
    nameEn: "3. Lord Kuja / Bhauma (Mars)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಕೆಂಪು ಮಂಗಳ ಗ್ರಹ (Mars in Sky)",
    planetSkyNameEn: "Red Planet Mars in Sky",
    dhwajaAndWeaponKn: "ವೀರಧ್ವಜ · ವಿಘ್ನಹಸ್ತ · ಮೇಷ ವಾಹನ",
    planetColor1: "#FCA5A5",
    planetColor2: "#B91C1C",
  },
  {
    nameKn: "೪. ಶ್ರೀ ಬುಧ ಗ್ರಹ (Budha)",
    nameSa: "४. बुधः",
    nameEn: "4. Lord Budha (Mercury)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಬುಧ ಗ್ರಹ (Mercury in Sky)",
    planetSkyNameEn: "Planet Mercury in Sky",
    dhwajaAndWeaponKn: "ಗಜಧ್ವಜ · ಶುಕಹಸ್ತ · ಸಿಂಹ ವಾಹನ",
    planetColor1: "#A7F3D0",
    planetColor2: "#047857",
  },
  {
    nameKn: "೫. ಶ್ರೀ ಗುರು / ಬೃಹಸ್ಪತಿ ಗ್ರಹ (Guru)",
    nameSa: "५. बृहस्पतिः (गुरुः)",
    nameEn: "5. Lord Brihaspati (Jupiter)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಬೃಹತ್ ಗುರು ಗ್ರಹ (Jupiter in Sky)",
    planetSkyNameEn: "Banded Planet Jupiter in Sky",
    dhwajaAndWeaponKn: "ವೃಷಭಧ್ವಜ · ಘೃಣಿಹಸ್ತ · ಗಜ ವಾಹನ",
    planetColor1: "#FDE68A",
    planetColor2: "#B45309",
  },
  {
    nameKn: "೬. ಶ್ರೀ ಶುಕ್ರ ಗ್ರಹ (Shukra)",
    nameSa: "६. शुक्रः",
    nameEn: "6. Lord Shukra (Venus)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಪ್ರಕಾಶಮಾನ ಶುಕ್ರ ತಾರೆ (Venus in Sky)",
    planetSkyNameEn: "Radiant Planet Venus in Sky",
    dhwajaAndWeaponKn: "ಅಶ್ವಧ್ವಜ · ಧನುರ್ಹಸ್ತ · ಶ್ವೇತಾಶ್ವ ವಾಹನ",
    planetColor1: "#FFFFFF",
    planetColor2: "#F59E0B",
  },
  {
    nameKn: "೭. ಶ್ರೀ ಶನೈಶ್ಚರ ಗ್ರಹ (Shani)",
    nameSa: "७. शनैश्चरः (मन्दः)",
    nameEn: "7. Lord Shani (Saturn)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಉಂಗುರಗಳ ಶನಿ ಗ್ರಹ (Ringed Saturn in Sky)",
    planetSkyNameEn: "Ringed Planet Saturn in Sky",
    dhwajaAndWeaponKn: "ಕಾಕಧ್ವಜ · ಖಡ್ಗಹಸ್ತ · ನೀಲಕಾಂತಿ",
    planetColor1: "#FDE68A",
    planetColor2: "#475569",
    hasRings: true,
  },
  {
    nameKn: "೮. ಶ್ರೀ ರಾಹು ಗ್ರಹ (Rahu)",
    nameSa: "८. राहुः",
    nameEn: "8. Lord Rahu (North Lunar Node)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ರಾಹು ಗ್ರಹಣ ಬಿಂಬ (Rahu Eclipse Node)",
    planetSkyNameEn: "Rahu Celestial Shadow Node",
    dhwajaAndWeaponKn: "ನಾಗಧ್ವಜ · ಪದ್ಮಹಸ್ತ · ಸಿಂಹ ವಾಹನ",
    planetColor1: "#334155",
    planetColor2: "#0F172A",
    isEclipseNode: "rahu",
  },
  {
    nameKn: "೯. ಶ್ರೀ ಕೇತು ಗ್ರಹ (Ketu)",
    nameSa: "९. केतुः",
    nameEn: "9. Lord Ketu (South Lunar Node)",
    planetSkyNameKn: "ಆಕಾಶದಲ್ಲಿ ಕೇತು ಧೂಮಕೇತು ಬಿಂಬ (Ketu Celestial Node)",
    planetSkyNameEn: "Ketu Cosmic Tail Node in Sky",
    dhwajaAndWeaponKn: "ಅಶ್ವಧ್ವಜ · ಶೂಲಹಸ್ತ · ಗೃಧ್ರ/ನಾಗ ವಾಹನ",
    planetColor1: "#991B1B",
    planetColor2: "#1E1B4B",
    isEclipseNode: "ketu",
  },
];

interface DevyaparadhaStanzaVisual {
  stanzaNum: number;
  titleKn: string;
  captionKn: string;
  baseImage: string;
  symbolText: string;
}

export const DEVYAPARADHA_STANZA_VISUALS: DevyaparadhaStanzaVisual[] = [
  {
    stanzaNum: 1,
    titleKn: "೧. ತ್ವದನುಸರಣಂ ಕ್ಲೇಶಹರಣಂ",
    captionKn: "ಮಂತ್ರ-ಯಂತ್ರ ತಿಳಿಯದಿದ್ದರೂ ತಾಯಿಯ ಪಾದಾನುಸರಣೆಯೇ ಸಂಕಟಹರಣ",
    baseImage: deviImg,
    symbolText: "ಶರಣಾಗತಿ",
  },
  {
    stanzaNum: 2,
    titleKn: "೨. ಕುಪುತ್ರೋ ಜಾಯೇತ ಕ್ವಚಿದಪಿ ಕುಮಾತಾ ನ ಭವತಿ",
    captionKn: "ಪೂಜಾ ಲೋಪಗಳನ್ನು ಕ್ಷಮಿಸಿ ಉದ್ಧರಿಸುವ ಸಕಲೋದ್ಧಾರಿಣಿ ಶಿವೆ",
    baseImage: navadurgaNineImg,
    symbolText: "ಕ್ಷಮಾದಾನ",
  },
  {
    stanzaNum: 3,
    titleKn: "೩. ಚಂಚಲ ಮಗನನ್ನು ಕೈಬಿಡದ ಜಗನ್ಮಾತೆ",
    captionKn: "ಕೋಟಿ ಸುಪುತ್ರರ ನಡುವೆ ಬಡ ಮಗನನ್ನೂ ಅಪ್ಪಿಕೊಳ್ಳುವ ಮಾತೆ",
    baseImage: deviImg,
    symbolText: "ಮಾತೃವಾತ್ಸಲ್ಯ",
  },
  {
    stanzaNum: 4,
    titleKn: "೪. ನಿರುಪಮ ಸ್ನೇಹಮಯಿ ಜಗದಂಬೆ",
    captionKn: "ದ್ರವ್ಯ-ಸೇವೆಯಿಲ್ಲದಿದ್ದರೂ ನಿರುಪಮ ಪ್ರೇಮ ತೋರುವ ತಾಯಿ",
    baseImage: saraswatiImg,
    symbolText: "ನಿರುಪಮ ಪ್ರೇಮ",
  },
  {
    stanzaNum: 5,
    titleKn: "೫. ನಿರಾಲಂಬೋ ಲಂಬೋದರಜನನಿ ಕಂ ಯಾಮಿ ಶರಣಂ",
    captionKn: "ಗಣಪತಿಯ ತಾಯಿ ಪಾರ್ವತಿಯೇ ಇಳಿವಯಸ್ಸಿನಲ್ಲಿ ಏಕೈಕ ಆಶ್ರಯ",
    baseImage: ganeshaImg,
    symbolText: "ಲಂಬೋದರ ಜನನಿ",
  },
  {
    stanzaNum: 6,
    titleKn: "೬. ಅಪರ್ಣಾದೇವಿ ಮಂತ್ರಾಕ್ಷರ ಮಹಿಮೆ",
    captionKn: "ಕಿವಿಯಲ್ಲಿ ಮಂತ್ರಾಕ್ಷರ ಬಿದ್ದ ಮಾತ್ರಕ್ಕೆ ವಾಕ್ಸಿದ್ಧಿ ಮತ್ತು ಕೋಟಿ ಕನಕೈಶ್ವರ್ಯ",
    baseImage: saraswatiImg,
    symbolText: "ಮಂತ್ರಮಹಿಮೆ",
  },
  {
    stanzaNum: 7,
    titleKn: "೭. ಭವಾನೀ ಪಾಣಿಗ್ರಹಣದಿಂದ ಜಗದೀಶ್ವರನಾದ ಶಿವ",
    captionKn: "ಭಸ್ಮಧಾರಿ ಪಶುಪತಿಯೂ ಭವಾನಿಯ ಕೈಹಿಡಿದ ಫಲದಿಂದ ಜಗದೀಶ್ವರನಾದನು",
    baseImage: shivaImg,
    symbolText: "ಶಿವ-ಭವಾನಿ",
  },
  {
    stanzaNum: 8,
    titleKn: "೮. ಮೃಡಾನೀ ರುದ್ರಾಣೀ ಶಿವ ಶಿವ ಭವಾನೀತಿ ಜಪತಃ",
    captionKn: "ಮೋಕ್ಷ-ವಿಭವ ಬೇಡ, ನಿನ್ನ ನಾಮಜಪದಲ್ಲೇ ಜನ್ಮ ಸಾರ್ಥಕವಾಗಲಿ",
    baseImage: deviImg,
    symbolText: "ನಾಮಜಪ",
  },
  {
    stanzaNum: 9,
    titleKn: "೯. ಅನಾಥರಕ್ಷಕಿ ಶ್ಯಾಮಲಾದೇವಿಯ ಕೃಪೆ",
    captionKn: "ಉಪಚಾರಗಳಿಂದ ಪೂಜಿಸದಿದ್ದರೂ ಅನಾಥನ ಮೇಲೆ ಕರುಣೆ ತೋರುವ ಶ್ಯಾಮೆ",
    baseImage: saraswatiImg,
    symbolText: "ಶ್ಯಾಮಾ ಕೃಪಾ",
  },
  {
    stanzaNum: 10,
    titleKn: "೧೦. ಕ್ಷುಧಾತೃಷಾರ್ತಾ ಜನನೀಂ ಸ್ಮರಂತಿ",
    captionKn: "ಹಸಿವು-ಬಾಯಾರಿಕೆಯಾದಾಗ ಮಗು ತಾಯಿಯನ್ನೇ ನೆನೆಯುವಂತೆ ಆಪತ್ತಿನಲ್ಲಿ ದುರ್ಗಾಸ್ಮರಣೆ",
    baseImage: navadurgaNineImg,
    symbolText: "ಕರುಣಾರ್ಣವೇಶಿ",
  },
  {
    stanzaNum: 11,
    titleKn: "೧೧. ಅಪರಾಧಪರಂಪರಾವೃತಂ ನ ಹಿ ಮಾತಾ ಸಮುಪೇಕ್ಷತೇ ಸುತಮ್",
    captionKn: "ಮಗನು ಎಷ್ಟೇ ತಪ್ಪು ಮಾಡಿದರೂ ತಾಯಿಯು ಎಂದಿಗೂ ಉಪೇಕ್ಷಿಸುವುದಿಲ್ಲ",
    baseImage: deviImg,
    symbolText: "ಪೂರ್ಣ ಕರುಣೆ",
  },
  {
    stanzaNum: 12,
    titleKn: "೧೨. ಪಾಪಘ್ನೀ ತ್ವತ್ಸಮಾ ನ ಹಿ — ಮಹಾದೇವಿ ಅಭಯ",
    captionKn: "ನನ್ನಂತಹ ಪಾತಕಿಯಿಲ್ಲ, ನಿನ್ನಂತಹ ಪಾಪನಾಶಿನಿಯಿಲ್ಲ — ಯಥಾಯೋಗ್ಯಂ ತಥಾ ಕುರು",
    baseImage: navadurgaNineImg,
    symbolText: "ಮಹಾದೇವಿ ಅಭಯ",
  },
];

export interface ZoomOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

function captureOriginRect(originEl?: HTMLElement | null): ZoomOriginRect | null {
  if (!originEl || typeof originEl.getBoundingClientRect !== "function") return null;
  const r = originEl.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

export interface ZoomCarouselSlide {
  src: string;
  title?: string;
  subtitle?: string;
}

export interface FullPageZoomPayload {
  mode: "image" | "animation" | "both";
  imageSrc?: string;
  imageAlt?: string;
  titleKn: string;
  subtitleKn?: string;
  renderAnimation?: (isFullPage: boolean) => React.ReactNode;
  originRect?: ZoomOriginRect | null;
  slides?: ZoomCarouselSlide[];
  initialSlideIndex?: number;
}

type ZoomListener = (payload: FullPageZoomPayload | null) => void;
const zoomListeners = new Set<ZoomListener>();

export function openFullPageImageZoom(
  src: string,
  title?: string,
  subtitle?: string,
  renderCompanionAnimation?: (isFullPage: boolean) => React.ReactNode,
  originEl?: HTMLElement | null,
  slides?: ZoomCarouselSlide[],
  initialSlideIndex?: number
): void {
  const payload: FullPageZoomPayload = {
    mode: "image",
    imageSrc: src,
    imageAlt: title || "Sacred Deity Darshan",
    titleKn: title || "ದಿವ್ಯ ದರ್ಶನ · 16:9 Full View",
    subtitleKn: subtitle,
    renderAnimation: renderCompanionAnimation,
    originRect: captureOriginRect(originEl),
    slides: slides && slides.length > 1 ? slides : undefined,
    initialSlideIndex: typeof initialSlideIndex === "number" ? initialSlideIndex : 0,
  };
  zoomListeners.forEach((fn) => fn(payload));
}

export function openFullPageAnimationZoom(
  title: string,
  subtitle: string | undefined,
  renderAnimation: (isFullPage: boolean) => React.ReactNode,
  companionImageSrc?: string,
  companionImageAlt?: string,
  originEl?: HTMLElement | null
): void {
  const payload: FullPageZoomPayload = {
    mode: "animation",
    imageSrc: companionImageSrc,
    imageAlt: companionImageAlt || title,
    titleKn: title,
    subtitleKn: subtitle,
    renderAnimation,
    originRect: captureOriginRect(originEl),
  };
  zoomListeners.forEach((fn) => fn(payload));
}

export function closeFullPageZoom(): void {
  zoomListeners.forEach((fn) => fn(null));
}

export function openSacredImageZoom(
  src: string,
  title?: string,
  subtitle?: string,
  originEl?: HTMLElement | null
): void {
  openFullPageImageZoom(src, title, subtitle, undefined, originEl);
}

interface ComputedZoomMetrics {
  stageW: number;
  stageH: number;
  panelTop: number;
  panelLeft: number;
  isTallFrame: boolean;
}

function computeZoomMetrics(originRect?: ZoomOriginRect | null): ComputedZoomMetrics {
  if (typeof window === "undefined") {
    return { stageW: 1120, stageH: 630, panelTop: 12, panelLeft: 80, isTallFrame: false };
  }
  const winW = window.innerWidth || 1280;
  const winH = window.innerHeight || 720;
  const docH = Math.max(document.documentElement?.scrollHeight || winH, winH);
  // Embedded tall iframe hosts set innerHeight == full document height (>960)
  const isTallFrame = winH > 960 && docH <= winH + 140;
  const visibleH = isTallFrame
    ? Math.min(820, Math.max(480, Math.round(winW * 0.5625) + 24))
    : winH;

  const pad = winW < 640 ? 12 : 20;
  const maxStageH = Math.max(220, visibleH - pad);
  const maxStageW = Math.max(280, winW - pad);
  const stageW = Math.min(maxStageW, 1664, Math.round((maxStageH * 16) / 9));
  const stageH = Math.round((stageW * 9) / 16);

  const anchorX = originRect
    ? originRect.left + originRect.width / 2
    : winW / 2;
  const anchorY = originRect
    ? originRect.top + originRect.height / 2
    : visibleH / 2;

  const boundH = isTallFrame ? winH : visibleH;
  const panelLeft = Math.round(
    Math.max(8, Math.min(anchorX - stageW / 2, winW - stageW - 8))
  );
  const panelTop = Math.round(
    Math.max(8, Math.min(anchorY - stageH / 2, boundH - stageH - 8))
  );

  return { stageW, stageH, panelTop, panelLeft, isTallFrame };
}

const SacredAutoPlayVideo: React.FC<{
  src: string;
  poster?: string;
  title?: string;
  className?: string;
  onError?: () => void;
  onVideoNode?: (node: HTMLVideoElement | null) => void;
}> = ({ src, poster, title, className = "", onError, onVideoNode }) => {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const hasShlokaAudio = true;

  const attemptPlay = (el: HTMLVideoElement | null, allowUnmute = false) => {
    if (!el) return;
    el.playsInline = true;
    el.loop = true;
    if (!allowUnmute) {
      el.muted = true;
      el.defaultMuted = true;
      setIsMuted(true);
    } else if (hasShlokaAudio) {
      el.muted = false;
      el.defaultMuted = false;
      el.volume = 1;
      setIsMuted(false);
    }
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          setIsPaused(false);
          setIsMuted(el.muted || el.volume === 0);
        })
        .catch(() => {
          if (allowUnmute) {
            el.muted = true;
            el.defaultMuted = true;
            setIsMuted(true);
            el.play()
              .then(() => setIsPaused(false))
              .catch(() => setIsPaused(true));
          } else {
            setIsPaused(el.paused);
          }
        });
    } else {
      setIsPaused(el.paused);
    }
  };

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = localRef.current;
    if (!el) return;
    const nextMuted = !(el.muted || el.volume === 0);
    el.muted = nextMuted;
    el.defaultMuted = nextMuted;
    if (!nextMuted) {
      el.volume = 1;
      if (el.paused) {
        el.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;
    setIsPaused(el.paused);
    setIsMuted(true);
    attemptPlay(el, false);
    const retry = window.setTimeout(() => {
      if (el.paused) attemptPlay(el, false);
    }, 220);
    return () => window.clearTimeout(retry);
  }, [src]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <video
        ref={(node) => {
          localRef.current = node;
          if (onVideoNode) onVideoNode(node);
          if (node) {
            node.muted = true;
            node.defaultMuted = true;
          }
        }}
        src={src}
        poster={poster || undefined}
        autoPlay
        loop
        muted
        playsInline
        controls
        preload="auto"
        title={title}
        onLoadedMetadata={(e) => attemptPlay(e.currentTarget, false)}
        onLoadedData={(e) => attemptPlay(e.currentTarget, false)}
        onCanPlay={(e) => attemptPlay(e.currentTarget, false)}
        onPlay={() => setIsPaused(false)}
        onPlaying={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        onEnded={() => setIsPaused(true)}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
        onClick={(e) => {
          if (e.currentTarget.paused) {
            e.preventDefault();
            attemptPlay(e.currentTarget, true);
          }
        }}
        onError={onError}
        className={className}
      />
      {hasShlokaAudio && (
        <button
          type="button"
          onClick={toggleAudio}
          title={isMuted ? "Unmute Shloka Audio (ಶ್ಲೋಕ ಧ್ವನಿ ಕೇಳಿ)" : "Mute Shloka Audio"}
          className={`absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg cursor-pointer transition-colors ${
            isMuted
              ? "bg-[#9A3412]/90 hover:bg-[#9A3412] text-amber-100 border-amber-300/60"
              : "bg-emerald-800/90 hover:bg-emerald-700 text-emerald-100 border-emerald-300/60"
          }`}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>ಶ್ಲೋಕ ಧ್ವನಿ · Unmute</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5" />
              <span>Audio ON</span>
            </>
          )}
        </button>
      )}
      {isPaused && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            attemptPlay(localRef.current, true);
          }}
          title="Play Sacred Animation with Shloka Audio"
          className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#9A3412]/90 hover:bg-[#9A3412] text-amber-100 border-2 border-amber-300/80 shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 z-10"
        >
          <Play className="w-6 h-6 fill-current ml-0.5" />
        </button>
      )}
    </div>
  );
};

export const FullPageZoomHost: React.FC = () => {
  const [activeZoom, setActiveZoom] = useState<FullPageZoomPayload | null>(null);
  const [viewMode, setViewMode] = useState<"image" | "animation" | "both">("image");
  const [resolvedImgSrc, setResolvedImgSrc] = useState<string>("");
  const [isClosing, setIsClosing] = useState<boolean>(false);
  const [metrics, setMetrics] = useState<ComputedZoomMetrics>(() =>
    computeZoomMetrics(null)
  );
  const panelRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const zoomSlides = activeZoom?.slides && activeZoom.slides.length > 1 ? activeZoom.slides : null;
  const [zoomSlideIdx, setZoomSlideIdx] = useState<number>(0);

  const activeZoomSlide = zoomSlides ? zoomSlides[zoomSlideIdx % zoomSlides.length] : null;
  const activeZoomImageSrc = activeZoomSlide?.src || activeZoom?.imageSrc;
  const activeZoomTitle = activeZoomSlide?.title || activeZoom?.titleKn || "";
  const activeZoomSubtitle = activeZoomSlide?.subtitle || activeZoom?.subtitleKn;

  const stepZoomSlide = (delta: number) => {
    if (!zoomSlides || zoomSlides.length <= 1) return;
    setZoomSlideIdx((prev) => (prev + delta + zoomSlides.length) % zoomSlides.length);
  };

  const requestCloseZoom = () => {
    if (!activeZoom || isClosing) return;
    const el = panelRef.current;
    const origin = activeZoom.originRect;
    if (el && origin) {
      setIsClosing(true);
      const targetRect = el.getBoundingClientRect();
      const dx =
        origin.left + origin.width / 2 - (targetRect.left + targetRect.width / 2);
      const dy =
        origin.top + origin.height / 2 - (targetRect.top + targetRect.height / 2);
      const uniformScale = Math.max(
        0.18,
        Math.min(
          0.95,
          Math.min(
            origin.width / Math.max(1, targetRect.width),
            origin.height / Math.max(1, targetRect.height)
          )
        )
      );
      if (backdropRef.current) {
        backdropRef.current.style.transition = "opacity 190ms ease-out";
        backdropRef.current.style.opacity = "0";
      }
      el.style.willChange = "transform, opacity";
      el.style.transition =
        "transform 200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 190ms ease-out";
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${uniformScale})`;
      el.style.opacity = "0";
      window.setTimeout(() => {
        setIsClosing(false);
        setActiveZoom(null);
      }, 205);
    } else {
      setActiveZoom(null);
    }
  };

  useEffect(() => {
    const listener: ZoomListener = (payload) => {
      setIsClosing(false);
      setActiveZoom(payload);
      if (payload) {
        setViewMode(payload.mode);
        setMetrics(computeZoomMetrics(payload.originRect));
        setZoomSlideIdx(
          payload.slides && payload.slides.length > 0
            ? Math.max(0, Math.min(payload.slides.length - 1, payload.initialSlideIndex || 0))
            : 0
        );
        setResolvedImgSrc(payload.imageSrc || "");
      } else {
        setResolvedImgSrc("");
        setZoomSlideIdx(0);
      }
    };
    zoomListeners.add(listener);
    return () => {
      zoomListeners.delete(listener);
    };
  }, []);

  // Automatically generate crisp 4K UHD (3840px) sharpened source for every enlarged image
  useEffect(() => {
    let cancelled = false;
    const rawSrc = activeZoomImageSrc;
    if (!rawSrc) {
      setResolvedImgSrc("");
      return;
    }
    setResolvedImgSrc(rawSrc);
    void getCrisp4kZoomImageUrl(rawSrc).then((crisp4kUrl) => {
      if (!cancelled && crisp4kUrl) {
        setResolvedImgSrc(crisp4kUrl);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeZoomImageSrc]);

  useEffect(() => {
    if (!activeZoom) return;
    const onResize = () => setMetrics(computeZoomMetrics(activeZoom.originRect));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestCloseZoom();
      else if (e.key === "ArrowLeft" && zoomSlides) stepZoomSlide(-1);
      else if (e.key === "ArrowRight" && zoomSlides) stepZoomSlide(1);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [activeZoom, isClosing, zoomSlides]);

  // Smooth non-modal FLIP expansion out of clicked image -> fluid 16:9 in-place stage,
  // then clear transform immediately so 4K pixels composite cleanly at native 1:1 clarity.
  useLayoutEffect(() => {
    if (!activeZoom || !panelRef.current) return;
    const el = panelRef.current;
    const bg = backdropRef.current;
    const targetRect = el.getBoundingClientRect();
    const origin = activeZoom.originRect;
    let rafId = 0;
    let cleanupTimer = 0;

    const clearTransform = () => {
      el.style.transition = "";
      el.style.transform = "";
      el.style.willChange = "auto";
    };

    const onEnd = (ev: TransitionEvent) => {
      if (ev.target === el && ev.propertyName === "transform") {
        clearTransform();
      }
    };
    el.addEventListener("transitionend", onEnd);

    if (bg) {
      bg.style.transition = "none";
      bg.style.opacity = "0";
      void bg.offsetWidth;
    }

    if (origin && targetRect.width > 0 && targetRect.height > 0) {
      const dx =
        origin.left + origin.width / 2 - (targetRect.left + targetRect.width / 2);
      const dy =
        origin.top + origin.height / 2 - (targetRect.top + targetRect.height / 2);
      const uniformScale = Math.max(
        0.18,
        Math.min(
          0.95,
          Math.min(origin.width / targetRect.width, origin.height / targetRect.height)
        )
      );

      el.style.willChange = "transform, opacity";
      el.style.transition = "none";
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${uniformScale})`;
      el.style.opacity = "0.75";
      void el.offsetWidth;

      rafId = window.requestAnimationFrame(() => {
        if (bg) {
          bg.style.transition = "opacity 220ms ease-out";
          bg.style.opacity = "1";
        }
        el.style.transition =
          "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out";
        el.style.transform = "translate3d(0px, 0px, 0) scale(1)";
        el.style.opacity = "1";
      });
      cleanupTimer = window.setTimeout(clearTransform, 340);
    } else {
      el.style.willChange = "transform, opacity";
      el.style.transition = "none";
      el.style.transform = "scale(0.94)";
      el.style.opacity = "0.6";
      void el.offsetWidth;

      rafId = window.requestAnimationFrame(() => {
        if (bg) {
          bg.style.transition = "opacity 200ms ease-out";
          bg.style.opacity = "1";
        }
        el.style.transition =
          "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease-out";
        el.style.transform = "scale(1)";
        el.style.opacity = "1";
      });
      cleanupTimer = window.setTimeout(clearTransform, 280);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanupTimer) window.clearTimeout(cleanupTimer);
      el.removeEventListener("transitionend", onEnd);
      clearTransform();
    };
  }, [activeZoom]);

  if (!activeZoom) return null;

  const displaySrc = resolvedImgSrc || activeZoomImageSrc || "";
  const hasImage = Boolean(activeZoomImageSrc);
  const hasAnim = Boolean(activeZoom.renderAnimation);
  const effectiveMode: "image" | "animation" | "both" =
    viewMode === "both" && hasImage && hasAnim
      ? "both"
      : viewMode === "animation" && hasAnim
      ? "animation"
      : hasImage
      ? "image"
      : "animation";

  return (
    <div
      ref={backdropRef}
      aria-label={activeZoomTitle}
      onClick={requestCloseZoom}
      className="fixed inset-0 z-50 w-full h-full bg-[#090605]/84 backdrop-blur-[2px] overflow-hidden overscroll-contain"
    >
      {/* Fluid In-Place 16:9 4K Canvas (Zero Modal Popup Frame & Zero Center Jump) */}
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (!zoomSlides || touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX;
          if (typeof endX === "number") {
            const dx = endX - touchStartXRef.current;
            if (Math.abs(dx) > 45) {
              stepZoomSlide(dx < 0 ? 1 : -1);
            }
          }
          touchStartXRef.current = null;
        }}
        style={{
          position: metrics.isTallFrame ? "absolute" : "fixed",
          top: `${metrics.panelTop}px`,
          left: `${metrics.panelLeft}px`,
          width: `${metrics.stageW}px`,
          height: `${metrics.stageH}px`,
          maxWidth: "calc(100vw - 16px)",
          background:
            "radial-gradient(circle at center, #241710 0%, #140E0B 60%, #090605 100%)",
        }}
        className="group aspect-video rounded-xl border border-amber-500/45 shadow-2xl overflow-hidden flex items-center justify-center"
      >
        {zoomSlides && zoomSlides.length > 1 && (
          <>
            <div className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-md bg-black/75 border border-amber-500/40 text-xs font-mono font-bold text-amber-200 backdrop-blur-xs">
              {zoomSlideIdx + 1} / {zoomSlides.length}
            </div>
            <button
              type="button"
              onClick={() => stepZoomSlide(-1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-[#9A3412] text-amber-100 border border-amber-400/50 flex items-center justify-center shadow-lg cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepZoomSlide(1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-[#9A3412] text-amber-100 border border-amber-400/50 flex items-center justify-center shadow-lg cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            {(activeZoomTitle || activeZoomSubtitle) && (
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 max-w-[85%] px-3 py-1 rounded-lg bg-black/75 border border-amber-500/30 text-center backdrop-blur-xs">
                <p className="text-xs font-semibold text-amber-200 truncate">
                  {activeZoomTitle}
                </p>
              </div>
            )}
          </>
        )}
        {/* Edge-to-Edge 16:9 4K Visual / Animation Stage */}
        {effectiveMode === "both" && hasImage && hasAnim ? (
          <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-2 p-2 items-stretch">
            <div className="relative w-full h-full rounded-lg border border-amber-500/30 overflow-hidden flex items-center justify-center">
              {isVideoMediaSrc(displaySrc) ? (
                <SacredAutoPlayVideo
                  src={displaySrc}
                  poster={getVideoPosterSrc(displaySrc)}
                  className="w-full h-full object-contain select-none"
                />
              ) : (
                <img
                  src={displaySrc}
                  alt={activeZoom.imageAlt || activeZoom.titleKn}
                  loading="eager"
                  decoding="async"
                  style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
                  className="w-full h-full object-contain select-none"
                />
              )}
            </div>
            <div className="w-full h-full bg-[#140E0B] rounded-lg border border-amber-500/30 p-1.5 flex items-center justify-center overflow-hidden">
              {activeZoom.renderAnimation!(true)}
            </div>
          </div>
        ) : effectiveMode === "animation" && hasAnim ? (
          <div className="w-full h-full flex items-center justify-center p-2 overflow-hidden">
            {activeZoom.renderAnimation!(true)}
          </div>
        ) : hasImage && displaySrc ? (
          isVideoMediaSrc(displaySrc) ? (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <SacredAutoPlayVideo
                src={displaySrc}
                poster={getVideoPosterSrc(displaySrc)}
                className="w-full h-full object-contain select-none"
              />
            </div>
          ) : (
            <div
              onClick={requestCloseZoom}
              title="Click image to smoothly restore"
              className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-zoom-out"
            >
              <img
                src={displaySrc}
                alt={activeZoom.imageAlt || activeZoom.titleKn}
                loading="eager"
                decoding="async"
                style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
                className="w-full h-full object-contain select-none"
              />
            </div>
          )
        ) : null}

        {/* Floating Compact Corner Controls (Does Not Shrink 16:9 Image) */}
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-20 flex flex-wrap items-center justify-end gap-1 sm:gap-1.5 max-w-[calc(100%-1rem)]">
          {hasImage && hasAnim && (
            <div className="flex items-center gap-0.5 bg-black/75 backdrop-blur-xs border border-amber-500/40 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("image")}
                className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                  effectiveMode === "image"
                    ? "bg-[#9A3412] text-white"
                    : "text-amber-200 hover:bg-stone-800/80"
                }`}
              >
                🖼️ ಚಿತ್ರ
              </button>
              <button
                type="button"
                onClick={() => setViewMode("animation")}
                className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                  effectiveMode === "animation"
                    ? "bg-[#9A3412] text-white"
                    : "text-amber-200 hover:bg-stone-800/80"
                }`}
              >
                ✨ ಅನಿಮೇಷನ್
              </button>
              <button
                type="button"
                onClick={() => setViewMode("both")}
                className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                  effectiveMode === "both"
                    ? "bg-[#9A3412] text-white"
                    : "text-amber-200 hover:bg-stone-800/80"
                }`}
              >
                🔀 ಎರಡೂ
              </button>
            </div>
          )}

          {hasImage && activeZoom.imageSrc && (
            <button
              type="button"
              onClick={() =>
                requestProtectedImageDownload(
                  activeZoom.imageSrc!,
                  activeZoom.imageAlt || activeZoom.titleKn
                )
              }
              className="px-2.5 py-1.5 rounded-lg bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border border-amber-400/50 backdrop-blur-xs text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shadow-md"
              title="Password-Protected 4K UHD 3840x2160 (16:9) PNG Download"
            >
              <Download className="w-3.5 h-3.5" />
              <span>4K 16:9</span>
            </button>
          )}

          <button
            type="button"
            onClick={requestCloseZoom}
            className="px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-stone-800 text-amber-200 border border-amber-400/50 backdrop-blur-xs text-xs font-bold inline-flex items-center gap-1 cursor-pointer shadow-md"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        {/* Subtle Translucent Title Overlay Strip (Bottom-Left) */}
        <div className="pointer-events-none absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 z-20 max-w-[90%] sm:max-w-[78%] rounded-lg bg-black/70 backdrop-blur-xs border border-amber-500/30 px-2.5 sm:px-3 py-1 sm:py-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <div className="text-[11px] sm:text-xs font-bold text-amber-300 font-serif-sacred truncate">
            {activeZoom.titleKn}
          </div>
          {activeZoom.subtitleKn && (
            <div className="text-[10px] sm:text-[10.5px] text-stone-200/90 truncate">
              {activeZoom.subtitleKn}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DL_EN_WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DL_KN_WEEKDAYS = [
  "ಭಾನುವಾರ",
  "ಸೋಮವಾರ",
  "ಮಂಗಳವಾರ",
  "ಬುಧವಾರ",
  "ಗುರುವಾರ",
  "ಶುಕ್ರವಾರ",
  "ಶನಿವಾರ",
];
const DL_EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DL_KN_MONTHS = [
  "ಜನವರಿ",
  "ಫೆಬ್ರವರಿ",
  "ಮಾರ್ಚ್",
  "ಏಪ್ರಿಲ್",
  "ಮೇ",
  "ಜೂನ್",
  "ಜುಲೈ",
  "ಆಗಸ್ಟ್",
  "ಸೆಪ್ಟೆಂಬರ್",
  "ಅಕ್ಟೋಬರ್",
  "ನವೆಂಬರ್",
  "ಡಿಸೆಂಬರ್",
];

function buildImageLockTokensForDate(d: Date): string[] {
  const dayNum = String(d.getDate());
  const dayPadded = dayNum.padStart(2, "0");
  const wkEn = DL_EN_WEEKDAYS[d.getDay()].toLowerCase();
  const wkShort = wkEn.slice(0, 3);
  const wkKn = DL_KN_WEEKDAYS[d.getDay()];
  const moEn = DL_EN_MONTHS[d.getMonth()].toLowerCase();
  const moShort = moEn.slice(0, 3);
  const moKn = DL_KN_MONTHS[d.getMonth()];
  const yr4 = String(d.getFullYear());
  const yr2 = yr4.slice(-2);

  const h24 = d.getHours();
  const m = d.getMinutes();
  const mm = String(m).padStart(2, "0");
  const hh24 = String(h24).padStart(2, "0");
  const h24Unpadded = String(h24);
  const h12 = h24 % 12 || 12;
  const hh12 = String(h12).padStart(2, "0");
  const h12Unpadded = String(h12);
  const ampm = h24 >= 12 ? "pm" : "am";

  const timeVariants = Array.from(
    new Set([
      `${hh24}${mm}`,
      `${h24Unpadded}${mm}`,
      `${hh12}${mm}`,
      `${h12Unpadded}${mm}`,
      `${hh12}${mm}${ampm}`,
      `${h12Unpadded}${mm}${ampm}`,
    ])
  );
  const weekVariants = [wkEn, wkShort, wkKn];
  const monthVariants = [moEn, moShort, moKn];
  const yearVariants = [yr4, yr2];
  const dayVariants = Array.from(new Set([dayNum, dayPadded]));

  const tokens = new Set<string>();
  for (const tv of timeVariants) {
    for (const yv of yearVariants) {
      for (const wv of weekVariants) {
        tokens.add(`${wv}${yv}${tv}`);
        tokens.add(`${yv}${wv}${tv}`);
        tokens.add(`${wv}${tv}${yv}`);
      }
      for (const dv of dayVariants) {
        tokens.add(`${dv}${yv}${tv}`);
        tokens.add(`${yv}${dv}${tv}`);
      }
      for (let i = 0; i < weekVariants.length; i++) {
        const wv = weekVariants[i];
        const mv = monthVariants[i];
        tokens.add(`${wv}${mv}${yv}${tv}`);
        for (const dv of dayVariants) {
          tokens.add(`${dv}${wv}${yv}${tv}`);
          tokens.add(`${wv}${dv}${yv}${tv}`);
          tokens.add(`${dv}${mv}${yv}${tv}`);
          tokens.add(`${mv}${dv}${yv}${tv}`);
          tokens.add(`${dv}${wv}${mv}${yv}${tv}`);
          tokens.add(`${wv}${dv}${mv}${yv}${tv}`);
          tokens.add(`${wv}${mv}${dv}${yv}${tv}`);
        }
      }
    }
  }
  return Array.from(tokens);
}

export const ProtectedImageDownloadModal: React.FC = () => {
  const [req, setReq] = useState<ProtectedDownloadRequest | null>(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [openedDate, setOpenedDate] = useState<Date>(() => new Date());

  useEffect(() => {
    return subscribeImageDownloadRequests((nextReq) => {
      setReq(nextReq);
      setPasswordInput("");
      setAuthError("");
      if (nextReq) {
        const d = new Date();
        setNowDate(d);
        setOpenedDate(d);
      }
    });
  }, []);

  useEffect(() => {
    if (!req) return;
    setNowDate(new Date());
    const t = window.setInterval(() => setNowDate(new Date()), 5000);
    return () => window.clearInterval(t);
  }, [req]);

  if (!req) return null;

  const liveDayNumber = String(nowDate.getDate()).padStart(2, "0");
  const liveWeekdayEn = DL_EN_WEEKDAYS[nowDate.getDay()];
  const liveWeekdayKn = DL_KN_WEEKDAYS[nowDate.getDay()];
  const liveMonthEn = DL_EN_MONTHS[nowDate.getMonth()];
  const liveMonthKn = DL_KN_MONTHS[nowDate.getMonth()];
  const liveYear = String(nowDate.getFullYear());
  const rawHours24 = nowDate.getHours();
  const liveHours24 = String(rawHours24).padStart(2, "0");
  const liveMinutes24 = String(nowDate.getMinutes()).padStart(2, "0");
  const liveTime24 = `${liveHours24}:${liveMinutes24}`;
  const liveTime12 = `${rawHours24 % 12 || 12}:${liveMinutes24} ${
    rawHours24 >= 12 ? "PM" : "AM"
  }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedInput = passwordInput
      .trim()
      .replace(/[\s:,._+/|·@-]/g, "")
      .toLowerCase();

    const currentNow = new Date();
    const candidateDates = [
      currentNow,
      openedDate,
      nowDate,
      new Date(currentNow.getTime() - 60000),
      new Date(currentNow.getTime() - 120000),
      new Date(currentNow.getTime() + 60000),
    ];
    const validTokens = new Set<string>();
    for (const cd of candidateDates) {
      for (const tok of buildImageLockTokensForDate(cd)) {
        validTokens.add(tok);
      }
    }

    if (normalizedInput && validTokens.has(normalizedInput)) {
      const targetSrc = req.src;
      const targetTitle = req.titleLabel;
      closeProtectedImageDownload();
      void downloadHighResStanzaImage(targetSrc, targetTitle);
    } else {
      setAuthError(
        "ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password. Please try again."
      );
    }
  };

  const dlPosterUrl = getVideoPosterSrc(req.src);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Protected Image Download"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={closeProtectedImageDownload}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl my-8"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DAC6] dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#9A2B1E]/10 dark:bg-amber-500/10 text-[#9A2B1E] dark:text-amber-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ · Enter Password to Download Image
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeProtectedImageDownload}
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pt-5 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7 text-[#9A2B1E] dark:text-amber-400" />
          </div>

          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-amber-500/30 bg-[#140E0B] text-left">
            {dlPosterUrl ? (
              <img
                src={dlPosterUrl}
                alt={req.titleLabel || "Sacred Image"}
                className="w-16 h-10 object-contain rounded bg-black/50 shrink-0"
              />
            ) : (
              <div className="w-16 h-10 rounded bg-black/60 border border-amber-500/30 flex items-center justify-center text-amber-300 text-xs font-bold shrink-0">
                ▶ VID
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-amber-200 truncate">
                {req.titleLabel || "Sacred Deity Darshan · 4K 16:9 PNG"}
              </div>
              <div className="text-[11px] text-stone-300">
                {isVideoMediaSrc(req.src) ? "HD Sacred Animation Video" : "4K 16:9 High-Resolution PNG"}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/40 bg-[#140E0B] text-white p-4 shadow-sm space-y-2">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
              <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                <div className="text-[10px] uppercase tracking-wider text-amber-400/80">
                  ದಿನಾಂಕ / Day
                </div>
                <div className="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">
                  {liveDayNumber}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                <div className="text-[10px] uppercase tracking-wider text-amber-400/80">
                  ವಾರ / Weekday
                </div>
                <div className="text-sm sm:text-base font-bold text-amber-200 mt-0.5">
                  {liveWeekdayEn}
                </div>
                <div className="text-[10px] text-stone-300">{liveWeekdayKn}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                <div className="text-[10px] uppercase tracking-wider text-amber-400/80">
                  ಮಾಸ / Month
                </div>
                <div className="text-sm sm:text-base font-bold text-amber-200 mt-0.5">
                  {liveMonthEn}
                </div>
                <div className="text-[10px] text-stone-300">{liveMonthKn}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                <div className="text-[10px] uppercase tracking-wider text-amber-400/80">
                  ವರ್ಷ / Year
                </div>
                <div className="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">
                  {liveYear}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                <div className="text-[10px] uppercase tracking-wider text-amber-400/80">
                  ಸಮಯ / Time
                </div>
                <div className="text-sm font-mono font-bold text-amber-300 mt-0.5">
                  {liveTime24}
                </div>
                <div className="text-[10px] font-mono text-stone-300">{liveTime12}</div>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              ಚಿತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.
              <br />
              Enter password to unlock and download image.
            </p>
          </div>

          <div>
            <input
              type="password"
              autoFocus
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Enter Password..."
              className="w-full px-4 py-3 text-center text-base font-mono tracking-widest rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A2B1E]"
            />
            {authError && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400 mt-2">
                {authError}
              </p>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={closeProtectedImageDownload}
              className="px-4 py-2.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7D2218] text-white transition-colors cursor-pointer"
            >
              ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (Unlock & Download)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const SacredImageZoomModal: React.FC = () => (
  <>
    <FullPageZoomHost />
    <ProtectedImageDownloadModal />
  </>
);

interface StanzaAnimContextValue {
  mantraId?: string;
  stanzaIndex?: number;
  deityCategory?: DeityCategory;
  verseKn?: string;
  meaningKn?: string;
}

const StanzaAnimContext = createContext<StanzaAnimContextValue>({});



const StanzaCardImgBox: React.FC<{
  src: string;
  alt: string;
  titleKn?: string;
  subtitleKn?: string;
  variant?: "default" | "landscape" | "compactGrid";
  bottomOverlay?: React.ReactNode;
  companionAnimation?: (isFullPage: boolean) => React.ReactNode;
  verseKn?: string;
  meaningKn?: string;
  disableUniversalAnim?: boolean;
}> = ({
  src,
  alt,
  titleKn,
  subtitleKn,
  variant = "default",
  bottomOverlay,
  companionAnimation,
}) => {
  const ctx = useContext(StanzaAnimContext);
  const crispSrc = useCrispSacredImage(src);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const zoomTitle = titleKn || alt;
  const isVideo = isVideoMediaSrc(crispSrc);

  const stageHeightCls =
    variant === "landscape"
      ? "h-[230px] sm:h-[300px] lg:h-[345px] w-full"
      : variant === "compactGrid"
      ? "h-[190px] sm:h-[205px] w-full"
      : "h-[230px] sm:h-[280px] w-full";

  const triggerZoom = () =>
    openFullPageImageZoom(
      crispSrc,
      zoomTitle,
      subtitleKn || ctx.meaningKn,
      companionAnimation,
      isVideo ? videoRef.current : imgRef.current
    );

  return (
    <div className="relative bg-[#140E0B] flex flex-col items-stretch justify-center overflow-hidden">
      <div className="relative w-full p-2 flex items-center justify-center overflow-hidden">
        <div className={`relative ${stageHeightCls} flex items-center justify-center overflow-hidden`}>
          {isVideo ? (
            <SacredAutoPlayVideo
              onVideoNode={(node) => {
                videoRef.current = node;
              }}
              src={crispSrc}
              poster={getVideoPosterSrc(crispSrc)}
              title="ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ · Click Zoom for 16:9 Screen Size"
              className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded"
            />
          ) : (
            <img
              ref={imgRef}
              src={crispSrc}
              alt={alt}
              loading="lazy"
              decoding="async"
              style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
              onClick={triggerZoom}
              title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)"
              className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded cursor-zoom-in"
            />
          )}
        </div>
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerZoom();
            }}
            title="Enlarge to 16:9 Screen Size"
            className="px-2 py-1 rounded-md border backdrop-blur-xs text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors bg-black/75 hover:bg-black/95 text-amber-200 border-amber-500/40"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Zoom</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              requestProtectedImageDownload(src, alt || zoomTitle);
            }}
            title="Password-Protected 4K UHD 16:9 PNG Download"
            className="px-2 py-1 rounded-md bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/40 backdrop-blur-xs text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Download className="w-3 h-3" />
            <span>4K</span>
          </button>
        </div>
      </div>

      {bottomOverlay}
    </div>
  );
};

export const SacredHeroImageCard: React.FC<{
  src: string;
  alt: string;
  titleKn: string;
  subtitleKn: string;
  verseKn?: string;
  meaningKn?: string;
  deityCategory?: DeityCategory;
  mantraId?: string;
  onImageError?: () => void;
}> = ({
  src,
  alt,
  titleKn,
  subtitleKn,
  onImageError,
}) => {
  const crispSrc = useCrispSacredImage(src);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isHeroVideo = isVideoMediaSrc(crispSrc);

  return (
    <div className="w-full overflow-hidden bg-[#140E0B]">
      {/* Full-Width Pure Undisturbed Deity Image or Live Sankalpa Video */}
      <div className="w-full relative bg-[#140E0B] flex items-center justify-center px-3 py-3 overflow-hidden">
        <div className="w-full h-[260px] sm:h-[340px] lg:h-[400px] flex items-center justify-center overflow-hidden">
          {isHeroVideo ? (
            <SacredAutoPlayVideo
              onVideoNode={(node) => {
                videoRef.current = node;
              }}
              src={crispSrc}
              poster={getVideoPosterSrc(crispSrc)}
              title="ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ · Click Zoom for 16:9 Screen Size"
              onError={onImageError}
              className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded"
            />
          ) : (
            <img
              ref={imgRef}
              src={crispSrc}
              alt={alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
              onClick={() =>
                openFullPageImageZoom(
                  crispSrc,
                  titleKn,
                  subtitleKn,
                  undefined,
                  imgRef.current
                )
              }
              title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)"
              onError={onImageError}
              className="max-w-full max-h-full w-auto h-auto cursor-zoom-in object-contain mx-auto block rounded"
            />
          )}
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
          <button
            type="button"
            title="16:9 4K ದರ್ಶನ / Enlarge to 16:9 Screen Size"
            onClick={(e) => {
              e.stopPropagation();
              openFullPageImageZoom(
                crispSrc,
                titleKn,
                subtitleKn,
                undefined,
                isHeroVideo ? videoRef.current : imgRef.current
              );
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-semibold backdrop-blur-xs transition cursor-pointer bg-black/75 hover:bg-black/95 text-amber-200 border-amber-500/40"
          >
            <ZoomIn className="w-3 h-3" />
            <span className="hidden sm:inline">Zoom</span>
          </button>
          <button
            type="button"
            title="Password-Protected 4K UHD 16:9 PNG Download"
            onClick={(e) => {
              e.stopPropagation();
              requestProtectedImageDownload(src, alt || titleKn);
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border border-amber-400/50 text-[10px] font-semibold backdrop-blur-xs transition cursor-pointer"
          >
            <Download className="w-3 h-3" />
            <span>4K</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const AnimatedZoomBox: React.FC<{
  titleKn: string;
  subtitleKn?: string;
  companionImageSrc?: string;
  companionImageAlt?: string;
  className?: string;
  renderSvg: (isFullPage: boolean) => React.ReactNode;
}> = ({
  titleKn,
  subtitleKn,
  companionImageSrc,
  companionImageAlt,
  className = "bg-[#110C09] border-t border-amber-500/20 px-3 py-2.5",
  renderSvg,
}) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const triggerAnimZoom = () =>
    openFullPageAnimationZoom(
      titleKn,
      subtitleKn,
      renderSvg,
      companionImageSrc,
      companionImageAlt,
      boxRef.current
    );
  return (
    <div
      ref={boxRef}
      onClick={triggerAnimZoom}
      title="ಅನಿಮೇಷನ್ 16:9 ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge Animation)"
      className={`relative group cursor-zoom-in ${className}`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerAnimZoom();
        }}
        title="Enlarge Animation 16:9"
        className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-md bg-black/80 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/45 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
      >
        <ZoomIn className="w-3 h-3" />
        <span>Zoom Animation</span>
      </button>
      {renderSvg(false)}
    </div>
  );
};

const CompactSideZoomBox: React.FC<{
  src: string;
  alt: string;
  children: React.ReactNode;
}> = ({ src, alt, children }) => {
  const ctx = useContext(StanzaAnimContext);
  const crispSrc = useCrispSacredImage(src);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideo = isVideoMediaSrc(crispSrc);

  return (
    <div className="flex flex-col sm:flex-row items-stretch flex-1 bg-[#140E0B]">
      <div className="w-full sm:w-[210px] md:w-[230px] shrink-0 p-2 border-b sm:border-b-0 sm:border-r border-amber-500/20 bg-[#0D0907] relative flex items-center justify-center">
        <div className="relative w-full h-[195px] sm:h-[215px] flex items-center justify-center overflow-hidden">
          {isVideo ? (
            <SacredAutoPlayVideo
              onVideoNode={(node) => {
                videoRef.current = node;
              }}
              src={crispSrc}
              poster={getVideoPosterSrc(crispSrc)}
              title="ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ · Click Zoom for 16:9 Screen Size"
              className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded"
            />
          ) : (
            <img
              ref={imgRef}
              src={crispSrc}
              alt={alt}
              loading="lazy"
              decoding="async"
              style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
              onClick={() =>
                openFullPageImageZoom(
                  crispSrc,
                  alt,
                  ctx.meaningKn,
                  undefined,
                  imgRef.current
                )
              }
              title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)"
              className="max-w-full max-h-full w-auto h-auto cursor-zoom-in object-contain mx-auto block rounded"
            />
          )}
        </div>
        <div className="absolute top-2 right-2 flex items-center gap-1 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFullPageImageZoom(
                crispSrc,
                alt,
                ctx.meaningKn,
                undefined,
                isVideo ? videoRef.current : imgRef.current
              );
            }}
            title="Enlarge to 16:9 Screen Size"
            className="px-1.5 py-0.5 rounded border text-[10px] font-semibold inline-flex items-center gap-0.5 cursor-pointer transition-colors bg-black/75 hover:bg-black text-amber-200 border-amber-500/40"
          >
            <ZoomIn className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              requestProtectedImageDownload(src, alt);
            }}
            title="Password-Protected 4K UHD 16:9 PNG Download"
            className="px-1.5 py-0.5 rounded bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/40 text-[9px] font-semibold inline-flex items-center gap-0.5 cursor-pointer"
          >
            <Download className="w-2.5 h-2.5" />
            <span>4K</span>
          </button>
        </div>
      </div>
      {children}
    </div>
  );
};

interface SankalpaGeoStage {
  key: string;
  phraseKn: string;
  labelEn: string;
  descKn: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  jambuX: number;
  jambuY: number;
  jambuRx: number;
  jambuRy: number;
  color: string;
  useCosmicHero?: boolean;
}

const SANKALPA_GEO_STAGES: SankalpaGeoStage[] = [
  {
    key: "jambudweepa",
    phraseKn: "ಜಂಬೂದ್ವೀಪೇ",
    labelEn: "Jambudweepa & Mount Meru",
    descKn: "ಲವಣ ಸಮುದ್ರಾವೃತ ಪವಿತ್ರ ಜಂಬೂದ್ವೀಪ · ಮೇರು ಪರ್ವತ ದಕ್ಷಿಣ ಭಾಗ",
    x: 160,
    y: 78,
    rx: 122,
    ry: 50,
    jambuX: 160,
    jambuY: 84,
    jambuRx: 108,
    jambuRy: 46,
    color: "#FBBF24",
    useCosmicHero: true,
  },
  {
    key: "bharata",
    phraseKn: "ಭರತವರ್ಷೇ · ಭರತಖಂಡೇ",
    labelEn: "Bharata Varsha & Bharata Khanda",
    descKn: "ಹಿಮವತ್ ಪರ್ವತದ (ಹಿಮಾಲಯ) ದಕ್ಷಿಣದ ಪುಣ್ಯ ಭರತಭೂಮಿ",
    x: 158,
    y: 46,
    rx: 110,
    ry: 24,
    jambuX: 160,
    jambuY: 124,
    jambuRx: 62,
    jambuRy: 19,
    color: "#FB923C",
    useCosmicHero: true,
  },
  {
    key: "dandakaranya",
    phraseKn: "ದಂಡಕಾರಣ್ಯೇ · ದಕ್ಷಿಣಾಪಥೇ",
    labelEn: "Dandakaranya & Dakshinapatha",
    descKn: "ವಿಂಧ್ಯ ಪರ್ವತದ ದಕ್ಷಿಣದ ದಂಡಕಾರಣ್ಯ · ಶ್ರೀರಾಮಕ್ಷೇತ್ರ ಪ್ರಸ್ಥಭೂಮಿ",
    x: 158,
    y: 80,
    rx: 64,
    ry: 20,
    jambuX: 159,
    jambuY: 138,
    jambuRx: 32,
    jambuRy: 11,
    color: "#FDE047",
    useCosmicHero: true,
  },
  {
    key: "rivers",
    phraseKn: "ಗೋದಾವರ್ಯಾಃ · ಕೃಷ್ಣಾ-ಕಾವೇರ್ಯೋಃ",
    labelEn: "Godavari, Krishna & Kaveri Rivers",
    descKn: "ಗೋದಾವರಿ, ಕೃಷ್ಣಾ ಮತ್ತು ಕಾವೇರಿ ಪುಣ್ಯ ನದಿಗಳ ಮಧ್ಯದೇಶ",
    x: 148,
    y: 118,
    rx: 56,
    ry: 26,
    jambuX: 164,
    jambuY: 142,
    jambuRx: 36,
    jambuRy: 14,
    color: "#38BDF8",
    useCosmicHero: true,
  },
  {
    key: "swagrihe",
    phraseKn: "ಸ್ವಗೃಹೇ",
    labelEn: "Swagrihe · Sacred Home Altar",
    descKn: "ಪೂಜಾ ದೀಪಗಳಿಂದ ಬೆಳಗುವ ನಮ್ಮ ಸ್ವಗೃಹದ ದೇವರ ಮಂಟಪ",
    x: 274,
    y: 142,
    rx: 36,
    ry: 24,
    jambuX: 108,
    jambuY: 144,
    jambuRx: 28,
    jambuRy: 14,
    color: "#34D399",
    useCosmicHero: true,
  },
];

const SankalpaGeoAnimatorCard: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isRecitePlaying, setIsRecitePlaying] = useState<boolean>(false);
  const [mapView, setMapView] = useState<"jambudweepa" | "bharata">("jambudweepa");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const geoTimerRef = useRef<number | null>(null);
  const geoTimeoutRef = useRef<number | null>(null);
  const geoRunIdRef = useRef<number>(0);

  const clearGeoTimers = () => {
    if (geoTimerRef.current !== null && typeof window !== "undefined") {
      window.clearInterval(geoTimerRef.current);
      geoTimerRef.current = null;
    }
    if (geoTimeoutRef.current !== null && typeof window !== "undefined") {
      window.clearTimeout(geoTimeoutRef.current);
      geoTimeoutRef.current = null;
    }
  };

  // Sync automatically with SankalpaGeneratorSection's speech recitation events
  useEffect(() => {
    const onGeoStage = (ev: Event) => {
      const detail = (ev as CustomEvent<{ stage: number; isReciting: boolean }>).detail;
      if (!detail) return;
      if (detail.isReciting && detail.stage >= 0 && detail.stage < SANKALPA_GEO_STAGES.length) {
        setIsRecitePlaying(true);
        setActiveStage(detail.stage);
      } else if (!detail.isReciting) {
        geoRunIdRef.current += 1;
        clearGeoTimers();
        setIsRecitePlaying(false);
      }
    };
    window.addEventListener("sankalpa-geo-stage", onGeoStage);
    return () => {
      window.removeEventListener("sankalpa-geo-stage", onGeoStage);
      geoRunIdRef.current += 1;
      clearGeoTimers();
    };
  }, []);

  // Gentle meditative cycling across the 5 Sankalpa regions when idle
  useEffect(() => {
    if (isRecitePlaying) return;
    const t = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % SANKALPA_GEO_STAGES.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [isRecitePlaying]);

  const speakGeographySequence = () => {
    if (typeof window === "undefined") return;
    if (isRecitePlaying) {
      geoRunIdRef.current += 1;
      clearGeoTimers();
      if (typeof window.speechSynthesis !== "undefined") {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      setIsRecitePlaying(false);
      window.dispatchEvent(
        new CustomEvent("sankalpa-geo-stage", {
          detail: { stage: -1, isReciting: false },
        })
      );
      return;
    }
    const myRunId = geoRunIdRef.current + 1;
    geoRunIdRef.current = myRunId;
    clearGeoTimers();

    const line =
      "ಜಂಬೂದ್ವೀಪೇ, ಭರತವರ್ಷೇ ಭರತಖಂಡೇ, ದಕ್ಷಿಣಾಪಥೇ ದಂಡಕಾರಣ್ಯೇ ರಾಮಕ್ಷೇತ್ರೇ, ಗೋದಾವರ್ಯಾಃ ಕೃಷ್ಣಾ ಕಾವೇರ್ಯೋಃ ಮಧ್ಯದೇಶೇ, ಸ್ವಗೃಹೇ";
    setIsRecitePlaying(true);
    setActiveStage(0);

    let step = 0;
    geoTimerRef.current = window.setInterval(() => {
      if (myRunId !== geoRunIdRef.current) {
        clearGeoTimers();
        return;
      }
      step = Math.min(SANKALPA_GEO_STAGES.length - 1, step + 1);
      setActiveStage(step);
    }, 1850);

    const pickIndicVoice = (): SpeechSynthesisVoice | null => {
      if (typeof window.speechSynthesis === "undefined") return null;
      try {
        const voices = window.speechSynthesis.getVoices() || [];
        return (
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
      const u = new SpeechSynthesisUtterance(line);
      u.voice = chosenVoice;
      u.lang = chosenVoice.lang;
      u.rate = 0.85;
      const done = () => {
        if (myRunId !== geoRunIdRef.current) return;
        clearGeoTimers();
        setIsRecitePlaying(false);
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
    } else {
      // Never speak Kannada/Sanskrit in a foreign default voice — run silent visual highlight only
      geoTimeoutRef.current = window.setTimeout(() => {
        if (myRunId !== geoRunIdRef.current) return;
        clearGeoTimers();
        setIsRecitePlaying(false);
      }, 9500);
    }
  };

  const currentStage = SANKALPA_GEO_STAGES[activeStage] || SANKALPA_GEO_STAGES[0];
  const heroJambuImg = SANKALPA_JAMBUDWEEPA_HERO_B64 || ganeshaImg;
  const riversDakshinImg = SANKALPA_BHARATA_RIVERS_B64 || heroJambuImg;
  const displayedImg = mapView === "bharata" ? riversDakshinImg : heroJambuImg;
  const crispDisplayedImg = useCrispSacredImage(displayedImg);

  const renderAnimatedMapOverlaySvg = (isFullPage: boolean) => {
    const isJambu = displayedImg === heroJambuImg;
    const cx = isJambu ? currentStage.jambuX : currentStage.x;
    const cy = isJambu ? currentStage.jambuY : currentStage.y;
    const rx = isJambu ? currentStage.jambuRx : currentStage.rx;
    const ry = isJambu ? currentStage.jambuRy : currentStage.ry;
    const gradId = `sankalpaAuraGrad_${activeStage}`;
    return (
      <svg
        viewBox="0 0 320 180"
        className={
          isFullPage
            ? "w-full h-full max-h-full mx-auto block pointer-events-none"
            : "absolute inset-0 w-full h-full pointer-events-none"
        }
        role="img"
        aria-label="Animated Vedic Sankalpa Geography Trajectory"
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={currentStage.color} stopOpacity="0.34" />
            <stop offset="62%" stopColor={currentStage.color} stopOpacity="0.14" />
            <stop offset="100%" stopColor={currentStage.color} stopOpacity="0" />
          </radialGradient>
        </defs>
        {isFullPage && (
          <image
            href={crispDisplayedImg}
            x="0"
            y="0"
            width="320"
            height="180"
            preserveAspectRatio="xMidYMid meet"
          />
        )}
        {/* Sacred Vedic river luminous streams inside Bharata Varsha (unbroken fluid streams) */}
        {isJambu ? (
          <>
            <path
              d="M 140 135 Q 158 139 178 144"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.28"}
              strokeWidth={activeStage === 3 ? "1.6" : "0.8"}
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-opacity"
                values={activeStage === 3 ? "0.55;0.98;0.55" : "0.18;0.38;0.18"}
                dur="2s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M 142 142 Q 160 146 184 146"
              fill="none"
              stroke="#7DD3FC"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.28"}
              strokeWidth={activeStage === 3 ? "1.5" : "0.75"}
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-opacity"
                values={activeStage === 3 ? "0.95;0.5;0.95" : "0.35;0.16;0.35"}
                dur="2.2s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M 152 149 Q 168 148 192 140"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.26"}
              strokeWidth={activeStage === 3 ? "1.4" : "0.75"}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M 104 99 Q 152 103 206 116"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.32"}
              strokeWidth={activeStage === 3 ? "2.1" : "1"}
              strokeLinecap="round"
            />
            <path
              d="M 102 126 Q 144 128 190 120"
              fill="none"
              stroke="#7DD3FC"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.32"}
              strokeWidth={activeStage === 3 ? "2.1" : "1"}
              strokeLinecap="round"
            />
            <path
              d="M 116 146 Q 148 148 180 144"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity={activeStage === 3 ? "0.9" : "0.32"}
              strokeWidth={activeStage === 3 ? "2" : "1"}
              strokeLinecap="round"
            />
          </>
        )}

        {/* Active smooth luminous golden Vedic aura halo (zero dashed lines, zero text over artwork) */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx + 6}
          ry={ry + 4}
          fill={`url(#${gradId})`}
        >
          <animate
            attributeName="rx"
            values={`${rx + 2};${rx + 9};${rx + 2}`}
            dur={isRecitePlaying ? "1.6s" : "2.4s"}
            repeatCount="indefinite"
          />
          <animate
            attributeName="ry"
            values={`${ry + 1};${ry + 6};${ry + 1}`}
            dur={isRecitePlaying ? "1.6s" : "2.4s"}
            repeatCount="indefinite"
          />
        </ellipse>
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={currentStage.color}
          strokeWidth="1.6"
          strokeOpacity="0.85"
        >
          <animate
            attributeName="stroke-opacity"
            values="0.4;0.95;0.4"
            dur={isRecitePlaying ? "1.4s" : "2.1s"}
            repeatCount="indefinite"
          />
          <animate
            attributeName="rx"
            values={`${Math.max(5, rx - 2)};${rx + 3};${Math.max(5, rx - 2)}`}
            dur={isRecitePlaying ? "1.6s" : "2.4s"}
            repeatCount="indefinite"
          />
        </ellipse>
      </svg>
    );
  };

  return (
    <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
      {/* Top Banner */}
      <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-amber-300 font-serif-sacred">
          ಜಂಬೂದ್ವೀಪ · ಭರತವರ್ಷ · ದಂಡಕಾರಣ್ಯ · ದಕ್ಷಿಣಾಪಥ — ವೈದಿಕ ಭೂಗೋಳ ದರ್ಶನ
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={speakGeographySequence}
            className={`px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              isRecitePlaying
                ? "bg-emerald-700 text-white"
                : "bg-[#9A3412] hover:bg-[#7C2D12] text-amber-100"
            }`}
            title="Recite Sankalpa Geography & Highlight Regions"
          >
            <Volume2 className="w-3 h-3" />
            <span>{isRecitePlaying ? "⏹ ನಿಲ್ಲಿಸಿ" : "ಭೂಗೋಳ ಪಠಣ (Recite & Highlight)"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Map Stage (Click to Expand to 16:9 Crisp View) */}
      <div className="relative bg-[#140E0B] p-1.5 sm:p-2">
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-amber-500/30">
          <img
            ref={imgRef}
            src={crispDisplayedImg}
            alt="Jambudweepa Bharata Varsha Dandakaranya Dakshinapatha Sacred Vedic Geography"
            loading="eager"
            decoding="async"
            style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
            onClick={() =>
              openFullPageImageZoom(
                crispDisplayedImg,
                `ಜಂಬೂದ್ವೀಪ · ${currentStage.phraseKn} (${currentStage.labelEn})`,
                currentStage.descKn,
                renderAnimatedMapOverlaySvg,
                imgRef.current
              )
            }
            title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)"
            className="w-full h-full object-contain cursor-zoom-in block transition-opacity duration-500"
          />
          {renderAnimatedMapOverlaySvg(false)}
          <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openFullPageImageZoom(
                  crispDisplayedImg,
                  `ಜಂಬೂದ್ವೀಪ · ${currentStage.phraseKn} (${currentStage.labelEn})`,
                  currentStage.descKn,
                  renderAnimatedMapOverlaySvg,
                  imgRef.current
                );
              }}
              title="Enlarge to 16:9 Screen Size"
              className="px-2 py-1 rounded-md border text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer bg-black/75 hover:bg-black text-amber-200 border-amber-500/40"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Zoom</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                requestProtectedImageDownload(
                  displayedImg,
                  `sankalpa-${currentStage.key}`
                );
              }}
              title="Password-Protected 4K UHD 16:9 PNG Download"
              className="px-2 py-1 rounded-md bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/40 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>4K</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Region Step Selector Bar + Map Mode Switch */}
      <div className="px-3 py-2 bg-[#120C09] border-t border-amber-500/20 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            {SANKALPA_GEO_STAGES.map((st, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => {
                    setActiveStage(idx);
                  }}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer transition-all ${
                    active
                      ? "bg-[#9A3412] text-amber-100 border-amber-400 shadow-xs"
                      : "bg-[#1C1410] text-stone-300 border-amber-500/25 hover:border-amber-400/60"
                  }`}
                >
                  {idx + 1}. {st.phraseKn}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setMapView("jambudweepa");
                setActiveStage(0);
              }}
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                displayedImg === heroJambuImg
                  ? "bg-amber-500 text-stone-950"
                  : "bg-stone-800 text-amber-200"
              }`}
            >
              ಜಂಬೂದ್ವೀಪ
            </button>
            <button
              type="button"
              onClick={() => {
                setMapView("bharata");
                if (activeStage === 0) setActiveStage(1);
              }}
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                displayedImg === riversDakshinImg
                  ? "bg-amber-500 text-stone-950"
                  : "bg-stone-800 text-amber-200"
              }`}
            >
              ಭರತವರ್ಷ-ನದಿಗಳು
            </button>
          </div>
        </div>
        <div className="text-[11px] text-amber-200 leading-snug">
          <span className="font-bold text-amber-300">{currentStage.phraseKn}:</span>{" "}
          {currentStage.descKn}
        </div>
      </div>
    </div>
  );
};

export const PanchaBrahmaHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/30 dark:border-amber-500/30 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಪಂಚಮುಖ ಪರಮೇಶ್ವರ ದರ್ಶನ · Five Faces of Lord Sadashiva
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ಸದ್ಯೋಜಾತ · ವಾಮದೇವ · ಅಘೋರ · ತತ್ಪುರುಷ · ಈಶಾನ (ಪಂಚ ಬ್ರಹ್ಮ ಮುಖಗಳು)
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          ಮಂತ್ರದಲ್ಲಿ ವಿವರಿಸಿದಂತೆ ಶಿವನ ೫ ಮುಖಗಳ ಹೆಸರು ಮತ್ತು ದಿಕ್ಕುಗಳು
        </span>
      </div>

      {/* Full-Width Landscape Panchamukha Shiva Painting on Top, 5 Named Face Cards Below */}
      <div className="space-y-4">
        <div className="rounded-xl overflow-hidden border border-amber-500/40 bg-[#120D0A] shadow-md flex flex-col">
          <StanzaCardImgBox
            src={panchamukhaShivaImg}
            alt="Panchamukha Sadashiva - Five Faces of Lord Shiva"
            titleKn="ಪಂಚಮುಖ ಪರಮೇಶ್ವರ ದರ್ಶನ"
            subtitleKn="ಸದ್ಯೋಜಾತ · ವಾಮದೇವ · ಅಘೋರ · ತತ್ಪುರುಷ · ಈಶಾನ"
            variant="landscape"
          />
          <div className="bg-[#1C1410] border-t border-amber-500/30 p-3 space-y-2">
            <div className="text-center text-xs font-bold text-amber-300">
              ೫. ಈಶಾನ (ಊರ್ಧ್ವ ಮುಖ · ಆಕಾಶ ತತ್ತ್ವ · ಪರಮಾನುಗ್ರಹ)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-center">
              <div className="bg-stone-900 border border-amber-500/30 rounded px-2 py-1.5 text-stone-100">
                <div className="font-bold text-amber-300">೧. ಸದ್ಯೋಜಾತ</div>
                <div className="text-[10px] text-stone-300">ಪಶ್ಚಿಮ · ಶ್ವೇತ</div>
              </div>
              <div className="bg-stone-900 border border-amber-500/30 rounded px-2 py-1.5 text-stone-100">
                <div className="font-bold text-amber-300">೨. ವಾಮದೇವ</div>
                <div className="text-[10px] text-stone-300">ಉತ್ತರ · ಅರುಣ</div>
              </div>
              <div className="bg-stone-900 border border-amber-500/30 rounded px-2 py-1.5 text-stone-100">
                <div className="font-bold text-amber-300">೩. ಅಘೋರ</div>
                <div className="text-[10px] text-stone-300">ದಕ್ಷಿಣ · ನೀಲ</div>
              </div>
              <div className="bg-stone-900 border border-amber-500/30 rounded px-2 py-1.5 text-stone-100">
                <div className="font-bold text-amber-300">೪. ತತ್ಪುರುಷ</div>
                <div className="text-[10px] text-stone-300">ಪೂರ್ವ · ಸುವರ್ಣ</div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Named Face Cards Below the Landscape Image — Each Showing Its Individual Face of Panchabrahma Shiva */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PANCHA_BRAHMA_FACES.map((f, idx) => (
            <div
              key={f.faceNumber}
              className="h-full rounded-xl overflow-hidden bg-[#140E0B] border border-amber-500/35 text-white flex flex-col justify-between shadow-xs"
            >
              <StanzaCardImgBox
                src={PANCHABRAHMA_FACE_PORTRAITS_B64[idx] || panchamukhaShivaImg}
                alt={f.nameEn}
                titleKn={f.nameKn}
                subtitleKn={`${f.directionKn} · ${f.elementKn}`}
                variant="compactGrid"
              />
              <div className="p-2.5 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-1 min-h-[34px]">
                  <span className="text-xs font-bold text-amber-300 font-serif-sacred">
                    {f.nameKn}
                  </span>
                </div>
                <div className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 inline-block">
                  {f.directionKn}
                </div>
                <p className="text-[11px] text-stone-300 leading-snug">
                  {f.elementKn} · {f.functionKn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export interface DashaMahavidyaDeviMeta {
  key: string;
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  attrKn: string;
  attrEn: string;
  portraitB64: string;
}

export const DASHA_MAHAVIDYA_DEVI_META: Record<string, DashaMahavidyaDeviMeta> = {
  KALI: {
    key: "KALI",
    num: 1,
    nameKn: "೧. ಶ್ರೀ ಮಹಾಕಾಳೀ ದೇವಿ (ಚಂಡಿಕಾ / ದಕ್ಷಿಣಕಾಳಿಕಾ)",
    nameSa: "१. श्री महाकाली",
    nameEn: "1. Goddess Mahakali (Adi Shakti)",
    attrKn: "ಮುಂಡಮಾಲಾ ವಿಭೂಷಿತಾ · ಖಡ್ಗಧಾರಿಣೀ · ಚಂಡಮುಂಡ ಮತ್ತು ಮಹಾಭಯ ವಿನಾಶಿನೀ",
    attrEn: "Adorned with skull-garland, sword-wielding destroyer of great fear & time",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.KALI || dashaMahavidyaTenImg,
  },
  TARA: {
    key: "TARA",
    num: 2,
    nameKn: "೨. ಶ್ರೀ ತಾರಾ ದೇವಿ (ಮಹಾನೀಲಸರಸ್ವತೀ)",
    nameSa: "२. श्री तारा (महानीलसरस्वती)",
    nameEn: "2. Goddess Tara (Mahanila Saraswati)",
    attrKn: "ಹರಾರ್ಚಿತಾ · ನೀಲಕಮಲ ಮತ್ತು ಕತ್ತರಿ ಧಾರಿಣೀ · ವಿಕಟ ಸಂಕಟ ಹಾರಿಣೀ · ಅನಂತಸುಖದಾಯಿನೀ",
    attrEn: "Worshipped by Shiva, blue-hued savior across all crises & bestower of supreme speech",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.TARA || dashaMahavidyaTenImg,
  },
  SHODASHI: {
    key: "SHODASHI",
    num: 3,
    nameKn: "೩. ಶ್ರೀ ಷೋಡಶೀ / ತ್ರಿಪುರಸುಂದರೀ (ಬಾಲಾ ಲಲಿತಾಂಬಿಕಾ)",
    nameSa: "३. श्री षोडशी (त्रिपुरसुन्दरी)",
    nameEn: "3. Goddess Shodashi Tripurasundari",
    attrKn: "ಕಬ್ಬಿನ ಬಿಲ್ಲು, ಪುಷ್ಪಬಾಣ, ಪಾಶ-ಅಂಕುಶ ಧಾರಿಣೀ · ರಾಜರಾಜೇಶ್ವರೀ ಪರಮೇಶ್ವರೀ",
    attrEn: "Empress of the Three Worlds holding sugarcane bow, flower arrows, noose & goad",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.SHODASHI || dashaMahavidyaTenImg,
  },
  BHUVANESHWARI: {
    key: "BHUVANESHWARI",
    num: 4,
    nameKn: "೪. ಶ್ರೀ ಭುವನೇಶ್ವರೀ ದೇವಿ (ಜಗದ್ಧಾತ್ರೀ)",
    nameSa: "४. श्री भुवनेश्वरी (जगद्धात्री)",
    nameEn: "4. Goddess Bhuvaneshwari (Jagaddhatri)",
    attrKn: "ಸಕಲಮಂಗಳಮೂರ್ತಿ · ಜಗತ್ಪಾಲನಕಾರಿಣೀ · ಪಾಶಾಂಕುಶ ಮತ್ತು ಅಭಯ-ವರದ ಹಸ್ತಾ",
    attrEn: "Sovereign Mother & Sustainer of all Fourteen Worlds, bestower of auspiciousness",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.BHUVANESHWARI || dashaMahavidyaTenImg,
  },
  BHAIRAVI: {
    key: "BHAIRAVI",
    num: 5,
    nameKn: "೫. ಶ್ರೀ ತ್ರಿಪುರಾ ಭೈರವೀ ದೇವಿ",
    nameSa: "५. श्री त्रिपुरभैरवी",
    nameEn: "5. Goddess Tripura Bhairavi",
    attrKn: "ಅಗ್ನಿತೇಜೋಮಯೀ · ತ್ರಿಶೂಲ, ಜಪಮಾಲೆ ಮತ್ತು ಪುಸ್ತಕ ಧಾರಿಣೀ · ತಪಸ್ಸು ಮತ್ತು ಕುಂಡಲಿನಿ ಶಕ್ತಿ",
    attrEn: "Radiant as a thousand rising suns, holding trident, rosary & scripture",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.BHAIRAVI || dashaMahavidyaTenImg,
  },
  CHHINNAMASTA: {
    key: "CHHINNAMASTA",
    num: 6,
    nameKn: "೬. ಶ್ರೀ ಛಿನ್ನಮಸ್ತಾ ಭಗವತೀ (ಪ್ರಚಂಡ ಚಂಡಿಕಾ)",
    nameSa: "६. श्री छिन्नमस्ता",
    nameEn: "6. Goddess Chhinnamasta",
    attrKn: "ಖಡ್ಗಹಸ್ತಾ · ಡಾಕಿನೀ-ವರ್ಣಿನೀ ಸಹಿತಾ · ಅಹಂಕಾರ ಛೇದಿಸಿ ಆತ್ಮಜ್ಞಾನ ನೀಡುವ ತಾಯಿ",
    attrEn: "Self-decapitated awakener of Sushumna Nadi & destroyer of ego-consciousness",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.CHHINNAMASTA || dashaMahavidyaTenImg,
  },
  DHUMAVATI: {
    key: "DHUMAVATI",
    num: 7,
    nameKn: "೭. ಶ್ರೀ ಧೂಮಾವತೀ ದೇವಿ",
    nameSa: "७. श्री धूमावती",
    nameEn: "7. Goddess Dhumavati",
    attrKn: "ಕಾಕಧ್ವಜ ರಥಾರೂಢಾ · ಮೊರ ಧಾರಿಣೀ · ದಾರಿದ್ರ್ಯ, ರೋಗ ಮತ್ತು ಶೋಕ ನಿವಾರಿಣೀ",
    attrEn: "Ancient Grandmother Wisdom riding a crow-chariot, winnowing away sorrow & poverty",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.DHUMAVATI || dashaMahavidyaTenImg,
  },
  BAGALAMUKHI: {
    key: "BAGALAMUKHI",
    num: 8,
    nameKn: "೮. ಶ್ರೀ ಬಗಲಾಮುಖೀ (ವಲ್ಗಲಾ) ದೇವಿ",
    nameSa: "८. श्री बगलामुखी (पीताम्बरा)",
    nameEn: "8. Goddess Bagalamukhi (Pitambara)",
    attrKn: "ಪೀತಾಂಬರಧರಾ · ಗದಾಧಾರಿಣೀ · ದುಷ್ಟಬುದ್ಧಿ ವಿನಾಶಿನೀ ಮತ್ತು ಶತ್ರು ವಾಕ್-ಸ್ತಂಭನಕಾರಿಣೀ",
    attrEn: "Clad in golden yellow, holding a mace, paralyzer of hostile forces & wicked intellects",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.BAGALAMUKHI || dashaMahavidyaTenImg,
  },
  MATANGI: {
    key: "MATANGI",
    num: 9,
    nameKn: "೯. ಶ್ರೀ ರಾಜಮಾತಂಗೀ ದೇವಿ",
    nameSa: "९. श्री राजमातङ्गी",
    nameEn: "9. Goddess Raja Matangi",
    attrKn: "ಮಾಣಿಕ್ಯ ವೀಣಾ ಮತ್ತು ಶುಕ (ಗಿಳಿ) ಧಾರಿಣೀ · ಸಂಗೀತ, ಕಲೆ ಮತ್ತು ವಾಕ್ಸಿದ್ಧಿ ಪ್ರದಾಯಿನೀ",
    attrEn: "Tantric Saraswati holding ruby-studded Veena & parrot, bestower of arts & eloquence",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.MATANGI || dashaMahavidyaTenImg,
  },
  KAMALA: {
    key: "KAMALA",
    num: 10,
    nameKn: "೧೦. ಶ್ರೀ ಕಮಲಾತ್ಮಿಕಾ ದೇವಿ (ಅಂಭುಜವಾಸಿನೀ ಮಹಾಲಕ್ಷ್ಮೀ)",
    nameSa: "१०. श्री कमलात्मिका",
    nameEn: "10. Goddess Kamalatmika",
    attrKn: "ಸುವರ್ಣ ಕಮಲಾಸನಾ · ಚತುರ್ಗಜ ಅಭಿಷಿಕ್ತಾ · ಸಕಲ ಅಷ್ಟೈಶ್ವರ್ಯ ಮತ್ತು ಸೌಭಾಗ್ಯ ಪ್ರದಾಯಿನೀ",
    attrEn: "Seated on a golden lotus bathed by four celestial elephants, bestower of supreme abundance",
    portraitB64: MAHAVIDYA_DEVI_PORTRAITS_B64.KAMALA || dashaMahavidyaTenImg,
  },
};

export const ALL_TEN_MAHAVIDYA_KEYS = [
  "KALI",
  "TARA",
  "SHODASHI",
  "BHUVANESHWARI",
  "BHAIRAVI",
  "CHHINNAMASTA",
  "DHUMAVATI",
  "BAGALAMUKHI",
  "MATANGI",
  "KAMALA",
];

/**
 * Maps each stanza (0..11) of dasha-mahavidya-stotra 1-to-1 to the exact Mahavidya Devi
 * Stanzas 0..9 -> 1. Kali through 10. Kamalatmika
 * Stanzas 10..11 -> Complete 10-Mahavidya Mandala (Unity & Phalashruti)
 */
export function getDashaMahavidyaDevisForStanza(stanzaIndex: number): {
  stotraLabelKn: string;
  stotraLabelEn: string;
  deviKeys: string[];
  showFullMandala?: boolean;
} {
  if (stanzaIndex >= 0 && stanzaIndex < ALL_TEN_MAHAVIDYA_KEYS.length) {
    const key = ALL_TEN_MAHAVIDYA_KEYS[stanzaIndex];
    const meta = DASHA_MAHAVIDYA_DEVI_META[key];
    return {
      stotraLabelKn: `ಮಹಾವಿದ್ಯಾ #${stanzaIndex + 1} · ${meta.nameKn}`,
      stotraLabelEn: `Mahavidya #${stanzaIndex + 1} · ${meta.nameEn}`,
      deviKeys: [key],
    };
  }
  if (stanzaIndex === 10) {
    return {
      stotraLabelKn: "ಶ್ಲೋಕ ೧೧ · ದಶಮಹಾವಿದ್ಯಾ ಏಕತ್ವ ತತ್ತ್ವ ಮತ್ತು ಶರಣಾಗತಿ ದರ್ಶನ",
      stotraLabelEn: "Stanza 11 · Unity of All Ten Mahavidya Forms & Surrender",
      deviKeys: [],
      showFullMandala: true,
    };
  }
  if (stanzaIndex === 11) {
    return {
      stotraLabelKn: "ಶ್ಲೋಕ ೧೨ (ಫಲಶ್ರುತಿ) · ಸಂಪೂರ್ಣ ದಶಮಹಾವಿದ್ಯಾ ದರ್ಶನ ಮಂಡಲ",
      stotraLabelEn: "Stanza 12 (Phalashruti) · Complete Ten Dasha Mahavidya Darshana",
      deviKeys: [],
      showFullMandala: true,
    };
  }
  if (stanzaIndex === 12) {
    return {
      stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೧ · ಶ್ರೀ ಕಾಳೀ ಮತ್ತು ಶ್ರೀ ತಾರಾ ದೇವಿ",
      stotraLabelEn: "Dasha Mahavidya Stotra v.1 · Kali & Tara",
      deviKeys: ["KALI", "TARA"],
    };
  }
  if (stanzaIndex === 13) {
    return {
      stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೨ · ಶ್ರೀ ಷೋಡಶೀ ತ್ರಿಪುರಸುಂದರೀ ಮತ್ತು ಶ್ರೀ ಭುವನೇಶ್ವರೀ",
      stotraLabelEn: "Dasha Mahavidya Stotra v.2 · Shodashi & Bhuvaneshwari",
      deviKeys: ["SHODASHI", "BHUVANESHWARI"],
    };
  }
  if (stanzaIndex === 14) {
    return {
      stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೩ · ಛಿನ್ನಮಸ್ತಾ, ಭೈರವೀ ಮತ್ತು ಧೂಮಾವತೀ",
      stotraLabelEn: "Dasha Mahavidya Stotra v.3 · Chhinnamasta, Bhairavi & Dhumavati",
      deviKeys: ["CHHINNAMASTA", "BHAIRAVI", "DHUMAVATI"],
    };
  }
  if (stanzaIndex === 15) {
    return {
      stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೪ · ಬಗಲಾಮುಖೀ, ಮಾತಂಗೀ ಮತ್ತು ಕಮಲಾತ್ಮಿಕಾ",
      stotraLabelEn: "Dasha Mahavidya Stotra v.4 · Bagalamukhi, Matangi & Kamalatmika",
      deviKeys: ["BAGALAMUKHI", "MATANGI", "KAMALA"],
    };
  }
  if (stanzaIndex === 16) {
    return {
      stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೫ · ದಶಮಹಾವಿದ್ಯಾ ಏಕತ್ವ ಮಂಡಲ",
      stotraLabelEn: "Dasha Mahavidya Stotra v.5 · Cosmic Unity",
      deviKeys: [],
      showFullMandala: true,
    };
  }
  return {
    stotraLabelKn: "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೬ · ಶರಣಾಗತಿ ಮತ್ತು ಭಕ್ತಿ ಪ್ರಾರ್ಥನೆ",
    stotraLabelEn: "Dasha Mahavidya Stotra v.6 · Surrender & Grace",
    deviKeys: [],
    showFullMandala: true,
  };
}

/**
 * Top Hero Overview for Dasha Mahavidya Stotra Tab
 */
export const DashaMahavidyaHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಶ್ರೀ ದಶ ಮಹಾವಿದ್ಯಾ ದರ್ಶನ ಮಂಡಲ · The Ten Cosmic Wisdom Goddesses
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ೧. ಕಾಳೀ · ೨. ತಾರಾ · ೩. ಷೋಡಶೀ · ೪. ಭುವನೇಶ್ವರೀ · ೫. ಭೈರವೀ · ೬. ಛಿನ್ನಮಸ್ತಾ · ೭. ಧೂಮಾವತೀ · ೮. ಬಗಲಾಮುಖೀ · ೯. ಮಾತಂಗೀ · ೧೦. ಕಮಲಾ
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          ೧೦ ದೇವಿಯರ ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್ ದರ್ಶನ · All 10 Devi Landscape Portraits
        </span>
      </div>

      {/* Full Uncropped 10-Goddess Landscape Mandala Painting */}
      <div className="rounded-xl overflow-hidden border border-amber-500/40 bg-[#1C1410]">
        <StanzaCardImgBox
          src={dashaMahavidyaTenImg}
          alt="Sri Dasha Mahavidya Ten Goddesses"
          titleKn="ಶ್ರೀ ದಶಮಹಾವಿದ್ಯಾ ಸಮಗ್ರ ಮಂಡಲ ದರ್ಶನ"
          subtitleKn="೧೦ ಮಹಾವಿದ್ಯಾ ದೇವಿಯರ ದರ್ಶನ"
          variant="landscape"
        />
        <p className="text-xs font-semibold text-amber-300 px-4 py-2.5 text-center border-t border-amber-500/25">
          ಶ್ರೀ ದಶಮಹಾವಿದ್ಯಾ ಸಮಗ್ರ ಮಂಡಲ ದರ್ಶನ (ಮೇಲಿನ ಸಾಲು: ಕಾಳೀ, ತಾರಾ, ಷೋಡಶೀ, ಭುವನೇಶ್ವರೀ, ಭೈರವೀ · ಕೆಳಗಿನ ಸಾಲು: ಛಿನ್ನಮಸ್ತಾ, ಧೂಮಾವತೀ, ಬಗಲಾಮುಖೀ, ಮಾತಂಗೀ, ಕಮಲಾತ್ಮಿಕಾ)
        </p>
      </div>

      {/* Individual 10 Mahavidya Devi Cards (Side-by-Side Image + Details with Zero Black Bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {ALL_TEN_MAHAVIDYA_KEYS.map((key) => {
          const d = DASHA_MAHAVIDYA_DEVI_META[key];
          return (
            <div
              key={key}
              className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] text-white grid grid-cols-1 sm:grid-cols-12 items-stretch shadow-xs"
            >
              <div className="sm:col-span-5 overflow-hidden bg-[#1C1410]">
                <StanzaCardImgBox
                  src={d.portraitB64}
                  alt={d.nameEn}
                  titleKn={d.nameKn}
                  subtitleKn={d.nameSa}
                  variant="compactGrid"
                />
              </div>
              <div className="sm:col-span-7 p-3.5 bg-[#1C1613] border-t sm:border-t-0 sm:border-l border-amber-500/25 flex flex-col justify-center space-y-1.5 text-left">
                <div className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred leading-snug">
                  {d.nameKn} ({d.nameSa})
                </div>
                <div className="text-[11px] text-amber-100/90 font-semibold">
                  {d.nameEn}
                </div>
                <div className="text-xs text-stone-200 leading-relaxed">
                  {d.attrKn}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Renders the Dasha Mahavidya Devi Portrait in the left column beside its corresponding stanza
 * with zero black sidebars.
 */
export const DashaMahavidyaBelowStanzaVisual: React.FC<{
  stanzaIndex: number;
  verseKn?: string;
  meaningKn?: string;
}> = ({ stanzaIndex, verseKn, meaningKn }) => {
  const info = getDashaMahavidyaDevisForStanza(stanzaIndex);
  const devis = info.deviKeys
    .map((k) => DASHA_MAHAVIDYA_DEVI_META[k])
    .filter(Boolean);

  return (
    <StanzaAnimContext.Provider
      value={{
        mantraId: "dasha-mahavidya-stotra",
        stanzaIndex,
        deityCategory: "devi",
        verseKn,
        meaningKn,
      }}
    >
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
      <div className="px-3.5 py-2 bg-[#231813] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-xs font-bold text-amber-300 font-serif-sacred">
          {info.stotraLabelKn}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
          {info.stotraLabelEn}
        </span>
      </div>

      {info.showFullMandala && (
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={dashaMahavidyaTenImg}
            alt={info.stotraLabelEn}
            titleKn={info.stotraLabelKn}
            subtitleKn={info.stotraLabelEn}
            variant="landscape"
          />
        </div>
      )}

      {devis.length === 1 &&
        devis.map((d) => (
          <div key={d.key} className="flex-1 flex flex-col justify-between">
            <div className="flex-1 overflow-hidden">
              <StanzaCardImgBox
                src={d.portraitB64}
                alt={d.nameEn}
                titleKn={d.nameKn}
                subtitleKn={d.nameSa}
              />
            </div>
            <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
              <div className="text-xs font-bold text-amber-300 font-serif-sacred">
                {d.nameKn} · {d.nameSa} ({d.nameEn})
              </div>
              <div className="text-[11px] text-stone-200 leading-snug">
                {d.attrKn}
              </div>
            </div>
          </div>
        ))}

      {devis.length > 1 && (
        <div
          className={`flex-1 grid ${
            devis.length === 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-3"
          } gap-2 p-2 bg-[#140E0B]`}
        >
          {devis.map((d) => (
            <div
              key={d.key}
              className="rounded-lg border border-amber-500/30 bg-[#1C1613] overflow-hidden flex flex-col justify-between"
            >
              <StanzaCardImgBox
                src={d.portraitB64}
                alt={d.nameEn}
                titleKn={d.nameKn}
                subtitleKn={d.nameSa}
                variant="compactGrid"
              />
              <div className="px-2.5 py-2 border-t border-amber-500/20">
                <div className="text-[11px] font-bold text-amber-300 font-serif-sacred">
                  {d.nameKn}
                </div>
                <div className="text-[10px] text-stone-300 truncate">{d.nameEn}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </StanzaAnimContext.Provider>
  );
};

/**
 * Interactive SVG Sri Chakra Yantra highlighting the active Avarana (1..9)
 */
const SriChakraAvaranaSvg: React.FC<{ activeAvarana: number; isFullPage?: boolean }> = ({
  activeAvarana,
  isFullPage = false,
}) => {
  const isAct = (av: number) => activeAvarana === av || activeAvarana === 0;
  return (
    <svg
      viewBox="0 0 260 260"
      className={
        isFullPage
          ? "w-full h-full max-h-full mx-auto drop-shadow-[0_0_24px_rgba(245,158,11,0.5)]"
          : "w-full max-w-[230px] h-auto mx-auto drop-shadow-[0_0_12px_rgba(245,158,11,0.35)]"
      }
    >
      <defs>
        <radialGradient id="sriChakraBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#1C100B" />
        </radialGradient>
      </defs>
      <rect width="260" height="260" rx="14" fill="url(#sriChakraBg)" />

      {/* 1st Avarana: Bhupura (3 Square Enclosures with 4 Gates) */}
      <g
        stroke={isAct(1) ? "#FBBF24" : "#9A3412"}
        strokeWidth={isAct(1) ? "2.6" : "1.2"}
        fill={isAct(1) ? "rgba(251,191,36,0.12)" : "none"}
      >
        <rect x="16" y="16" width="228" height="228" rx="3" />
        <rect x="24" y="24" width="212" height="212" rx="2" />
        <rect x="32" y="32" width="196" height="196" rx="2" />
      </g>

      {/* 2nd Avarana: Shodashadala Padma (16-Petalled Lotus) */}
      <circle
        cx="130"
        cy="130"
        r="90"
        stroke={isAct(2) ? "#FBBF24" : "#B45309"}
        strokeWidth={isAct(2) ? "2.8" : "1.2"}
        fill={isAct(2) ? "rgba(251,191,36,0.16)" : "none"}
      />

      {/* 3rd Avarana: Ashtadala Padma (8-Petalled Lotus) */}
      <circle
        cx="130"
        cy="130"
        r="76"
        stroke={isAct(3) ? "#FBBF24" : "#D97706"}
        strokeWidth={isAct(3) ? "2.8" : "1.2"}
        fill={isAct(3) ? "rgba(251,191,36,0.16)" : "none"}
      />

      {/* 4th Avarana: Chaturdashara (14 Triangles) */}
      <polygon
        points="130,58 194,168 66,168"
        stroke={isAct(4) ? "#FDE047" : "#D97706"}
        strokeWidth={isAct(4) ? "2.6" : "1.1"}
        fill={isAct(4) ? "rgba(253,224,71,0.15)" : "none"}
      />
      <polygon
        points="130,202 194,92 66,92"
        stroke={isAct(4) ? "#FDE047" : "#D97706"}
        strokeWidth={isAct(4) ? "2.6" : "1.1"}
        fill="none"
      />

      {/* 5th Avarana: Bahirdashara (Outer 10 Triangles) */}
      <polygon
        points="130,72 182,160 78,160"
        stroke={isAct(5) ? "#FDE047" : "#F59E0B"}
        strokeWidth={isAct(5) ? "2.6" : "1.1"}
        fill={isAct(5) ? "rgba(251,191,36,0.16)" : "none"}
      />
      <polygon
        points="130,188 182,100 78,100"
        stroke={isAct(5) ? "#FDE047" : "#F59E0B"}
        strokeWidth={isAct(5) ? "2.6" : "1.1"}
        fill="none"
      />

      {/* 6th Avarana: Antardashara (Inner 10 Triangles) */}
      <polygon
        points="130,86 170,152 90,152"
        stroke={isAct(6) ? "#FEF08A" : "#F59E0B"}
        strokeWidth={isAct(6) ? "2.6" : "1.1"}
        fill={isAct(6) ? "rgba(254,240,138,0.18)" : "none"}
      />
      <polygon
        points="130,174 170,108 90,108"
        stroke={isAct(6) ? "#FEF08A" : "#F59E0B"}
        strokeWidth={isAct(6) ? "2.6" : "1.1"}
        fill="none"
      />

      {/* 7th Avarana: Ashtakona (8 Triangles) */}
      <polygon
        points="130,98 158,145 102,145"
        stroke={isAct(7) ? "#FEF08A" : "#FBBF24"}
        strokeWidth={isAct(7) ? "2.6" : "1.2"}
        fill={isAct(7) ? "rgba(254,240,138,0.2)" : "none"}
      />
      <polygon
        points="130,162 158,115 102,115"
        stroke={isAct(7) ? "#FEF08A" : "#FBBF24"}
        strokeWidth={isAct(7) ? "2.6" : "1.2"}
        fill="none"
      />

      {/* 8th Avarana: Trikona (Primary Central Triangle) */}
      <polygon
        points="130,110 146,139 114,139"
        stroke={isAct(8) ? "#FFFFFF" : "#FDE047"}
        strokeWidth={isAct(8) ? "2.8" : "1.5"}
        fill={isAct(8) ? "rgba(254,240,138,0.3)" : "none"}
      />

      {/* 9th Avarana: Sarvanandamaya Bindu */}
      <circle
        cx="130"
        cy="129"
        r={isAct(9) ? "7" : "4.5"}
        fill={isAct(9) ? "#EF4444" : "#F59E0B"}
        stroke="#FEF08A"
        strokeWidth="1.8"
        className="animate-bija-glow"
      />
    </svg>
  );
};

/**
 * Metadata for all 22 stanzas of Tab #20 (sri-devi-khadgamala-stotram)
 * Especially Stanzas #11 to #19 (indices 10..18) which are the 9 Avaranas + Navachakreshwari
 */
export interface KhadgamalaAvaranaMeta {
  avaranaNum?: number;
  titleKn: string;
  titleEn: string;
  chakreshwariKn: string;
  yoginiKn: string;
  mudraShaktiKn?: string;
  devisSummaryKn: string;
  allDevisListKn?: string[];
  img: string;
}

export const KHADGAMALA_STANZA_VISUALS: KhadgamalaAvaranaMeta[] = [
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೧ · ಶ್ರೀದೇವೀ ಖಡ್ಗಮಾಲಾ ಪ್ರಾರ್ಥನಾ ಶ್ಲೋಕ",
    titleEn: "Invocation Prayer to Sri Chakra Sancharini Gauri Tripura",
    chakreshwariKn: "ಶ್ರೀ ಗೌರೀ ತ್ರಿಪುರಾಂಬಿಕಾ ದೇವಿ",
    yoginiKn: "ಶ್ರೀಚಕ್ರ ಸಂಚಾರಿಣೀ ಪರಾತ್ಪರಕಲಾ",
    devisSummaryKn: "ಹ್ರೀಂಕಾರಾಸನಗರ್ಭಿತಾನಲಶಿಖಾಂ ಸೌಃ ಕ್ಲೀಂ ಕಲಾಂ ಬಿಭ್ರತೀಂ · ಪುಸ್ತಕ-ಪಾಶ-ಅಂಕುಶ-ಮಾಲಾ ಧಾರಿಣೀ",
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೨ · ಶ್ರೀ ಶುದ್ಧ ಶಕ್ತಿಮಾಲಾ ಮಹಾಮಂತ್ರ ವಿನಿಯೋಗಃ",
    titleEn: "Rishi, Chhandas & Devata Viniyoga of Shuddha Shaktimala",
    chakreshwariKn: "ಮಹಾಕಾಮೇಶ್ವರೀ ಶ್ರೀ ಲಲಿತಾ ಭಟ್ಟಾರಿಕಾ ದೇವತಾ",
    yoginiKn: "ಕಾಮೇಶ್ವರಾಂಕನಿಲಯಾ · ಐಂ ಕ್ಲೀಂ ಸೌಃ ಬೀಜ-ಶಕ್ತಿ-ಕೀಲಕಂ",
    devisSummaryKn: "ವರುಣಾದಿತ್ಯ ಋಷಿಃ · ದೈವೀ ಗಾಯತ್ರೀ ಛಂದಃ · ಖಡ್ಗಸಿದ್ಧ್ಯರ್ಥೇ ಜಪೇ ವಿನಿಯೋಗಃ",
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೩ · ಶ್ರೀ ದೇವೀ ಖಡ್ಗಮಾಲಾ ಧ್ಯಾನಮ್",
    titleEn: "Dhyana Meditation on Sri Lalita Tripurasundari",
    chakreshwariKn: "ಆರಕ್ತಾಭಾಂ ತ್ರಿಣೇತ್ರಾಂ ಅರುಣಿಮವಸನಾಂ ಶ್ರೀ ಲಲಿತಾಂಬಿಕಾ",
    yoginiKn: "ಚಂದ್ರಾರ್ಕಾನಲ ಭಾಸಮಾನ ತಾಟಂಕ ಭೂಷಿತಾ",
    devisSummaryKn: "ಅಂಬಾ ಶೂಲ-ಧನುಃ-ಕುಶಾಂಕುಶಧರೀ ಭಕ್ತಾಭಯಪ್ರದಾಯಿನೀ",
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೪ · ಲಮಿತ್ಯಾದಿ ಷಟ್-ಚಕ್ರ ಪಂಚಪೂಜಾ ವಿಧಿಃ (ಲಂ-ವಂ-ರಂ-ಯಂ-ಹಂ-ಸಂ)",
    titleEn: "Panchopachara Pooja (Lam, Vam, Ram, Yam, Ham, Sam)",
    chakreshwariKn: "ಶ್ರೀ ಲಲಿತಾ ಮಹಾತ್ರಿಪುರಸುಂದರೀ ಪಂಚೋಪಚಾರ ಸಮರ್ಪಣಂ",
    yoginiKn: "ಪೃಥಿವೀ-ಅಮೃತ-ತೇಜೋ-ವಾಯು-ಆಕಾಶ-ಸರ್ವಾತ್ಮಕ ತತ್ತ್ವ",
    devisSummaryKn: "ಗಂಧ-ಅಮೃತ ನೈವೇದ್ಯ-ದೀಪ-ಧೂಪ-ಪುಷ್ಪ-ತಾಂಬೂಲಾದಿ ಸರ್ವೋಪಚಾರ ಸಮರ್ಪಣಂ",
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೫ · ಶ್ರೀದೇವೀ ಸಂಬೋಧನಂ (ತ್ರಿಪುರಸುಂದರಿ)",
    titleEn: "Sri Devi Sambodhana — Addressing Sri Lalita Tripurasundari",
    chakreshwariKn: "ಹ್ರೀಂಕಾರೀ ಶ್ರೀಮತ್ತ್ರಿಪುರಸುಂದರೀ ಮಹಾಭಟ್ಟಾರಿಕಾ",
    yoginiKn: "ಐಂ ಹ್ರೀಂ ಶ್ರೀಂ ಐಂ ಕ್ಲೀಂ ಸೌಃ ಮೂಲಮಂತ್ರ ಪ್ರಕಾಶಿನೀ",
    devisSummaryKn: "ಓಂ ನಮಸ್ತ್ರಿಪುರಸುಂದರಿ · ಸಮಸ್ತ ಶ್ರೀಚಕ್ರದ ಅಧಿಷ್ಠಾತ್ರಿ ಪರದೇವತೆಗೆ ವಂದನೆ",
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೬ · ನ್ಯಾಸಾಂಗದೇವತಾಃ (೬ ಅಂಗ ದೇವಿಯರು)",
    titleEn: "Six Shadanga Nyasa Devis (Heart, Crown, Crest, Armor, Eyes, Weapon)",
    chakreshwariKn: "ಹೃದಯದೇವಿ · ಶಿರೋದೇವಿ · ಶಿಖಾದೇವಿ · ಕವಚದೇವಿ · ನೇತ್ರದೇವಿ · ಅಸ್ತ್ರದೇವಿ",
    yoginiKn: "ಷಡಂಗ ಮಂತ್ರಶಕ್ತಿ ದೇವತಾ ಮಂಡಲ",
    devisSummaryKn: "೧. ಹೃದಯದೇವಿ · ೨. ಶಿರೋದೇವಿ · ೩. ಶಿಖಾದೇವಿ · ೪. ಕವಚದೇವಿ · ೫. ನೇತ್ರದೇವಿ · ೬. ಅಸ್ತ್ರದೇವಿ",
    allDevisListKn: [
      "ಷಡಂಗ ದೇವಿಯರು (6): ೧. ಹೃದಯದೇವಿ · ೨. ಶಿರೋದೇವಿ · ೩. ಶಿಖಾದೇವಿ · ೪. ಕವಚದೇವಿ · ೫. ನೇತ್ರದೇವಿ · ೬. ಅಸ್ತ್ರದೇವಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೭ · ತಿಥಿನಿತ್ಯಾದೇವತಾಃ (೧೬ ನಿತ್ಯಾ ದೇವಿಯರು)",
    titleEn: "Sixteen Tithi Nitya Devis (Kameshwari to Mahanitya)",
    chakreshwariKn: "ಕಾಮೇಶ್ವರಿಯಿಂದ ಮಹಾನಿತ್ಯೆವರೆಗಿನ ೧೬ ತಿಥಿನಿತ್ಯಾ ದೇವಿಯರು",
    yoginiKn: "ಶುಕ್ಲ-ಕೃಷ್ಣ ಪಕ್ಷಗಳ ನಿತ್ಯಕಲಾ ಸ್ವರೂಪಿಣಿಯರು",
    devisSummaryKn: "೧೬ ತಿಥಿನಿತ್ಯಾ ದೇವಿಯರು (ಕಾಮೇಶ್ವರೀ, ಭಗಮಾಲಿನೀ, ನಿತ್ಯಕ್ಲಿನ್ನೇ ... ಮಹಾನಿತ್ಯೇ)",
    allDevisListKn: [
      "೧೬ ತಿಥಿನಿತ್ಯಾ ದೇವಿಯರು (16): ೧. ಕಾಮೇಶ್ವರೀ · ೨. ಭಗಮಾಲಿನೀ · ೩. ನಿತ್ಯಕ್ಲಿನ್ನೇ · ೪. ಭೇರುಂಡೇ · ೫. ವಹ್ನಿವಾಸಿನೀ · ೬. ಮಹಾವಜ್ರೇಶ್ವರೀ · ೭. ಶಿವದೂತೀ · ೮. ತ್ವರಿತೇ · ೯. ಕುಲಸುಂದರೀ · ೧೦. ನಿತ್ಯೇ · ೧೧. ನೀಲಪತಾಕೇ · ೧೨. ವಿಜಯೇ · ೧೩. ಸರ್ವಮಂಗಳೇ · ೧೪. ಜ್ವಾಲಾಮಾಲಿನೀ · ೧೫. ಚಿತ್ರೆ · ೧೬. ಮಹಾನಿತ್ಯೇ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೮ · ದಿವ್ಯೌಘಗುರವಃ (೭ ದಿವ್ಯೌಘ ಗುರುಗಳು)",
    titleEn: "Divyaugha Gurus — 7 Celestial Lineage Masters",
    chakreshwariKn: "ಪರಮೇಶ್ವರ-ಪರಮೇಶ್ವರೀ, ಮಿತ್ರೇಶಮಯಿ, ಷಷ್ಠೀಶಮಯಿ, ಉಡ್ಡೀಶಮಯಿ",
    yoginiKn: "ಚರ್ಯಾನಾಥಮಯಿ · ಲೋಪಾಮುದ್ರಾಮಯಿ · ಅಗಸ್ತ್ಯಮಯಿ",
    devisSummaryKn: "ಶ್ರೀವಿದ್ಯಾ ಪರಂಪರೆಯ ಆದಿ ದಿವ್ಯೌಘ ಗುರುಮಂಡಲ (೭ ಗುರುಗಳು)",
    allDevisListKn: [
      "ದಿವ್ಯೌಘ ಗುರುಗಳು (7): ೧. ಪರಮೇಶ್ವರಪರಮೇಶ್ವರಿ · ೨. ಮಿತ್ರೇಶಮಯಿ · ೩. ಷಷ್ಠೀಶಮಯಿ · ೪. ಉಡ್ಡೀಶಮಯಿ · ೫. ಚರ್ಯಾನಾಥಮಯಿ · ೬. ಲೋಪಾಮುದ್ರಾಮಯಿ · ೭. ಅಗಸ್ತ್ಯಮಯಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೯ · ಸಿದ್ಧೌಘಗುರವಃ (೪ ಸಿದ್ಧೌಘ ಗುರುಗಳು)",
    titleEn: "Siddhaugha Gurus — 4 Accomplished Siddha Masters",
    chakreshwariKn: "ಕಾಲತಾಪಶಮಯಿ · ಧರ್ಮಾಚಾರ್ಯಮಯಿ · ಮುಕ್ತಕೇಶೀಶ್ವರಮಯಿ · ದೀಪಕಳಾನಾಥಮಯಿ",
    yoginiKn: "ಸಿದ್ಧೌಘ ಶ್ರೀವಿದ್ಯಾ ಗುರುಪರಂಪರಾ",
    devisSummaryKn: "ಶ್ರೀವಿದ್ಯಾ ಪರಂಪರೆಯ ೪ ಸಿದ್ಧೌಘ ಗುರುಗಳು",
    allDevisListKn: [
      "ಸಿದ್ಧೌಘ ಗುರುಗಳು (4): ೧. ಕಾಲತಾಪಶಮಯಿ · ೨. ಧರ್ಮಾಚಾರ್ಯಮಯಿ · ೩. ಮುಕ್ತಕೇಶೀಶ್ವರಮಯಿ · ೪. ದೀಪಕಳಾನಾಥಮಯಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಪೂರ್ವಭಾಗ ೧೦ · ಮಾನವೌಘಗುರವಃ (೮ ಮಾನವೌಘ ಗುರುಗಳು)",
    titleEn: "Manavaugha Gurus — 8 Human Lineage Masters",
    chakreshwariKn: "ವಿಷ್ಣುದೇವಮಯಿ, ಪ್ರಭಾಕರದೇವಮಯಿ, ತೇಜೋದೇವಮಯಿ, ಮನೋಜದೇವಮಯಿ",
    yoginiKn: "ಕಲ್ಯಾಣದೇವಮಯಿ · ವಾಸುದೇವಮಯಿ · ರತ್ನದೇವಮಯಿ · ಶ್ರೀರಾಮಾನಂದಮಯಿ",
    devisSummaryKn: "ಶ್ರೀವಿದ್ಯಾ ಪರಂಪರೆಯ ೮ ಮಾನವೌಘ ಗುರುಗಳು",
    allDevisListKn: [
      "ಮಾನವೌಘ ಗುರುಗಳು (8): ೧. ವಿಷ್ಣುದೇವಮಯಿ · ೨. ಪ್ರಭಾಕರದೇವಮಯಿ · ೩. ತೇಜೋದೇವಮಯಿ · ೪. ಮನೋಜದೇವಮಯಿ · ೫. ಕಲ್ಯಾಣದೇವಮಯಿ · ೬. ವಾಸುದೇವಮಯಿ · ೭. ರತ್ನದೇವಮಯಿ · ೮. ಶ್ರೀರಾಮಾನಂದಮಯಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 1,
    titleKn: "೧ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಪ್ರಥಮಾವರಣದೇವತಾಃ (೩೦ ದೇವಿಯರು) — ತ್ರೈಲೋಕ್ಯಮೋಹನ ಚಕ್ರಂ (ಭೂಪುರ)",
    titleEn: "1st Avarana: Trailokyamohana Chakra (30 Devis in 3-Line Bhupura Enclosure)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಾಚಕ್ರೇಶ್ವರೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಪ್ರಕಟಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಸಂಕ್ಷೋಭಿಣೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಮೊದಲ ರೇಖೆಯಲ್ಲಿ ೧೦ ಅಣಿಮಾದಿ ಸಿದ್ಧಿದೇವಿಯರು + ಮಧ್ಯ ರೇಖೆಯಲ್ಲಿ ೮ ಬ್ರಾಹ್ಮ್ಯಾದಿ ಮಾತೃಕೆಯರು + ಒಳ ರೇಖೆಯಲ್ಲಿ ೧೦ ಮುದ್ರಾಶಕ್ತಿಗಳು + ಚಕ್ರೇಶ್ವರೀ + ಯೋಗಿನೀ (ಒಟ್ಟು ೩೦)",
    allDevisListKn: [
      "೧–೧೦ (ಸಿದ್ಧಿದೇವಿಯರು): ೧. ಅಣಿಮಾಸಿದ್ಧೇ · ೨. ಲಘಿಮಾಸಿದ್ಧೇ · ೩. ಮಹಿಮಾಸಿದ್ಧೇ · ೪. ಈಶಿತ್ವಸಿದ್ಧೇ · ೫. ವಶಿತ್ವಸಿದ್ಧೇ · ೬. ಪ್ರಾಕಾಮ್ಯಸಿದ್ಧೇ · ೭. ಭುಕ್ತಿಸಿದ್ಧೇ · ೮. ಇಚ್ಛಾಸಿದ್ಧೇ · ೯. ಪ್ರಾಪ್ತಿಸಿದ್ಧೇ · ೧೦. ಸರ್ವಕಾಮಸಿದ್ಧೇ",
      "೧೧–೧೮ (ಅಷ್ಟ ಮಾತೃಕೆಯರು): ೧೧. ಬ್ರಾಹ್ಮಿ · ೧೨. ಮಾಹೇಶ್ವರಿ · ೧೩. ಕೌಮಾರಿ · ೧೪. ವೈಷ್ಣವಿ · ೧೫. ವಾರಾಹಿ · ೧೬. ಮಾಹೇಂದ್ರಿ · ೧೭. ಚಾಮುಂಡೇ · ೧೮. ಮಹಾಲಕ್ಷ್ಮಿ",
      "೧೯–೨೮ (ದಶ ಮುದ್ರಾಶಕ್ತಿಗಳು): ೧೯. ಸರ್ವಸಂಕ್ಷೋಭಿಣಿ · ೨೦. ಸರ್ವವಿದ್ರಾವಿಣಿ · ೨೧. ಸರ್ವಾಕರ್ಷಿಣಿ · ೨೨. ಸರ್ವವಶಂಕರಿ · ೨೩. ಸರ್ವೋನ್ಮಾದಿನಿ · ೨೪. ಸರ್ವಮಹಾಂಕುಶೇ · ೨೫. ಸರ್ವಖೇಚರಿ · ೨೬. ಸರ್ವಬೀಜೇ · ೨೭. ಸರ್ವಯೋನೇ · ೨೮. ಸರ್ವತ್ರಿಖಂಡೇ",
      "೨೯–೩೦ (ಆವರಣಾಧಿಷ್ಠಾತ್ರಿ): ೨೯. ತ್ರೈಲೋಕ್ಯಮೋಹನಚಕ್ರಸ್ವಾಮಿನಿ · ೩೦. ಪ್ರಕಟಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[0] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 2,
    titleKn: "೨ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ದ್ವಿತೀಯಾವರಣದೇವತಾಃ (೧೮ ದೇವಿಯರು) — ಸರ್ವಾಶಾಪರಿಪೂರಕ ಚಕ್ರಂ (೧೬ ದಳ ಪದ್ಮ)",
    titleEn: "2nd Avarana: Sarvashaparipuraka Chakra (18 Devis in 16-Petalled Lotus)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರೇಶೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಗುಪ್ತಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವವಿದ್ರಾವಿಣೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಷೋಡಶದಳ ಕಮಲದ ೧೬ ಆಕರ್ಷಣ ನಿತ್ಯಾಕಲಾ ದೇವಿಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ಗುಪ್ತಯೋಗಿನೀ (ಒಟ್ಟು ೧೮)",
    allDevisListKn: [
      "೧–೮: ೧. ಕಾಮಾಕರ್ಷಿಣಿ · ೨. ಬುದ್ಧ್ಯಾಕರ್ಷಿಣಿ · ೩. ಅಹಂಕಾರಾಕರ್ಷಿಣಿ · ೪. ಶಬ್ದಾಕರ್ಷಿಣಿ · ೫. ಸ್ಪರ್ಶಾಕರ್ಷಿಣಿ · ೬. ರೂಪಾಕರ್ಷಿಣಿ · ೭. ರಸಾಕರ್ಷಿಣಿ · ೮. ಗಂಧಾಕರ್ಷಿಣಿ",
      "೯–೧೬: ೯. ಚಿತ್ತಾಕರ್ಷಿಣಿ · ೧೦. ಧೈರ್ಯಾಕರ್ಷಿಣಿ · ೧೧. ಸ್ಮೃತ್ಯಾಕರ್ಷಿಣಿ · ೧೨. ನಾಮಾಕರ್ಷಿಣಿ · ೧೩. ಬೀಜಾಕರ್ಷಿಣಿ · ೧೪. ಆತ್ಮಾಕರ್ಷಿಣಿ · ೧೫. ಅಮೃತಾಕರ್ಷಿಣಿ · ೧೬. ಶರೀರಾಕರ್ಷಿಣಿ",
      "೧೭–೧೮: ೧೭. ಸರ್ವಾಶಾಪರಿಪೂರಕಚಕ್ರಸ್ವಾಮಿನಿ · ೧೮. ಗುಪ್ತಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[1] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 3,
    titleKn: "೩ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ತೃತೀಯಾವರಣದೇವತಾಃ (೧೦ ದೇವಿಯರು) — ಸರ್ವಸಂಕ್ಷೋಭಣ ಚಕ್ರಂ (೮ ದಳ ಪದ್ಮ)",
    titleEn: "3rd Avarana: Sarvasankshobhana Chakra (10 Devis in 8-Petalled Lotus)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಸುಂದರೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಗುಪ್ತತರಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಾಕರ್ಷಿಣೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಅಷ್ಟದಳ ಕಮಲದ ೮ ಅನಂಗ ದೇವಿಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ಗುಪ್ತತರಯೋಗಿನೀ (ಒಟ್ಟು ೧೦)",
    allDevisListKn: [
      "೧–೮ (ಅಷ್ಟ ಅನಂಗ ಶಕ್ತಿಗಳು): ೧. ಅನಂಗಕುಸುಮೇ · ೨. ಅನಂಗಮೇಖಲೇ · ೩. ಅನಂಗಮದನೇ · ೪. ಅನಂಗಮದನಾತುರೇ · ೫. ಅನಂಗರೇಖೇ · ೬. ಅನಂಗವೇಗಿನಿ · ೭. ಅನಂಗಾಂಕುಶೇ · ೮. ಅನಂಗಮಾಲಿನಿ",
      "೯–೧೦: ೯. ಸರ್ವಸಂಕ್ಷೋಭಣಚಕ್ರಸ್ವಾಮಿನಿ · ೧೦. ಗುಪ್ತತರಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[2] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 4,
    titleKn: "೪ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಚತುರ್ಥಾವರಣದೇವತಾಃ (೧೬ ದೇವಿಯರು) — ಸರ್ವಸೌಭಾಗ್ಯದಾಯಕ ಚಕ್ರಂ (೧೪ ತ್ರಿಕೋನ)",
    titleEn: "4th Avarana: Sarvasaubhagyadayaka Chakra (16 Devis in 14-Triangle Chaturdashara)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರವಾಸಿನೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಸಂಪ್ರದಾಯಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವವಶಂಕರೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಚತುರ್ದಶಾರದ ೧೪ ಮನ್ವಸ್ರ ಶಕ್ತಿ ದೇವಿಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ಸಂಪ್ರದಾಯಯೋಗಿನೀ (ಒಟ್ಟು ೧೬)",
    allDevisListKn: [
      "೧–೭: ೧. ಸರ್ವಸಂಕ್ಷೋಭಿಣಿ · ೨. ಸರ್ವವಿದ್ರಾವಿಣಿ · ೩. ಸರ್ವಾಕರ್ಷಿಣಿ · ೪. ಸರ್ವಾಹ್ಲಾದಿನಿ · ೫. ಸರ್ವಸಮ್ಮೋಹಿನಿ · ೬. ಸರ್ವಸ್ತಂಭಿನಿ · ೭. ಸರ್ವಜೃಂಭಿಣಿ",
      "೮–೧೪: ೮. ಸರ್ವವಶಂಕರಿ · ೯. ಸರ್ವರಂಜನಿ · ೧೦. ಸರ್ವೋನ್ಮಾದಿನಿ · ೧೧. ಸರ್ವಾರ್ಥಸಾಧಿಕೇ · ೧೨. ಸರ್ವಸಂಪತ್ತಿಪೂರಣಿ · ೧೩. ಸರ್ವಮಂತ್ರಮಯಿ · ೧೪. ಸರ್ವದ್ವಂದ್ವಕ್ಷಯಂಕರಿ",
      "೧೫–೧೬: ೧೫. ಸರ್ವಸೌಭಾಗ್ಯದಾಯಕಚಕ್ರಸ್ವಾಮಿನಿ · ೧೬. ಸಂಪ್ರದಾಯಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[3] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 5,
    titleKn: "೫ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಪಂಚಮಾವರಣದೇವತಾಃ (೧೨ ದೇವಿಯರು) — ಸರ್ವಾರ್ಥಸಾಧಕ ಚಕ್ರಂ (ಬಹಿರ್ದಶಾರ ೧೦ ತ್ರಿಕೋನ)",
    titleEn: "5th Avarana: Sarvarthasadhaka Chakra (12 Devis in Outer 10-Triangle Chakra)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಾಶ್ರೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಕುಳೋತ್ತೀರ್ಣಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವೋನ್ಮಾದಿನೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಬಹಿರ್ದಶಾರದ ೧೦ ಸರ್ವಸಿದ್ಧಿಪ್ರದಾದಿ ದೇವಿಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ಕುಳೋತ್ತೀರ್ಣಯೋಗಿನೀ (ಒಟ್ಟು ೧೨)",
    allDevisListKn: [
      "೧–೧೦ (ಬಹಿರ್ದಶಾರ ದೇವಿಯರು): ೧. ಸರ್ವಸಿದ್ಧಿಪ್ರದೇ · ೨. ಸರ್ವಸಂಪತ್ಪ್ರದೇ · ೩. ಸರ್ವಪ್ರಿಯಂಕರಿ · ೪. ಸರ್ವಮಂಗಳಕಾರಿಣಿ · ೫. ಸರ್ವಕಾಮಪ್ರದೇ · ೬. ಸರ್ವದುಃಖವಿಮೋಚನಿ · ೭. ಸರ್ವಮೃತ್ಯುಪ್ರಶಮನಿ · ೮. ಸರ್ವವಿಘ್ನನಿವಾರಿಣಿ · ೯. ಸರ್ವಾಂಗಸುಂದರಿ · ೧೦. ಸರ್ವಸೌಭಾಗ್ಯದಾಯಿನಿ",
      "೧೧–೧೨: ೧೧. ಸರ್ವಾರ್ಥಸಾಧಕಚಕ್ರಸ್ವಾಮಿನಿ · ೧೨. ಕುಳೋತ್ತೀರ್ಣಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[4] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 6,
    titleKn: "೬ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಷಷ್ಠಾವರಣದೇವತಾಃ (೧೨ ದೇವಿಯರು) — ಸರ್ವರಕ್ಷಾಕರ ಚಕ್ರಂ (ಅಂತರ್ದಶಾರ ೧೦ ತ್ರಿಕೋನ)",
    titleEn: "6th Avarana: Sarvarakshakara Chakra (12 Devis in Inner 10-Triangle Chakra)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಮಾಲಿನೀ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ನಿಗರ್ಭಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಮಹಾಂಕುಶಾ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಅಂತರ್ದಶಾರದ ೧೦ ಸರ್ವಜ್ಞಾದಿ ದೇವಿಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ನಿಗರ್ಭಯೋಗಿನೀ (ಒಟ್ಟು ೧೨)",
    allDevisListKn: [
      "೧–೧೦ (ಅಂತರ್ದಶಾರ ದೇವಿಯರು): ೧. ಸರ್ವಜ್ಞೇ · ೨. ಸರ್ವಶಕ್ತೇ · ೩. ಸರ್ವೈಶ್ವರ್ಯಪ್ರದಾಯಿನಿ · ೪. ಸರ್ವಜ್ಞಾನಮಯಿ · ೫. ಸರ್ವವ್ಯಾಧಿವಿನಾಶಿನಿ · ೬. ಸರ್ವಾಧಾರಸ್ವರೂಪೇ · ೭. ಸರ್ವಪಾಪಹರೇ · ೮. ಸರ್ವಾನಂದಮಯಿ · ೯. ಸರ್ವರಕ್ಷಾಸ್ವರೂಪಿಣಿ · ೧೦. ಸರ್ವೇಪ್ಸಿತಫಲಪ್ರದೇ",
      "೧೧–೧೨: ೧೧. ಸರ್ವರಕ್ಷಾಕರಚಕ್ರಸ್ವಾಮಿನಿ · ೧೨. ನಿಗರ್ಭಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[5] || khadgamalaAvaranas1To6Img,
  },
  {
    avaranaNum: 7,
    titleKn: "೭ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಸಪ್ತಮಾವರಣದೇವತಾಃ (೧೦ ದೇವಿಯರು) — ಸರ್ವರೋಗಹರ ಚಕ್ರಂ (ಅಷ್ಟಕೋನ ೮ ತ್ರಿಕೋನ)",
    titleEn: "7th Avarana: Sarvarogahara Chakra (10 Devis — 8 Vagdevatas in 8-Triangle Chakra)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಾಸಿದ್ಧಾ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ರಹಸ್ಯಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಖೇಚರೀ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ಲಲಿತಾ ಸಹಸ್ರನಾಮ ರಚಿಸಿದ ವಶಿನ್ಯಾದಿ ೮ ವಾಗ್ದೇವತೆಯರು + ಚಕ್ರಸ್ವಾಮಿನೀ + ರಹಸ್ಯಯೋಗಿನೀ (ಒಟ್ಟು ೧೦)",
    allDevisListKn: [
      "೧–೮ (ಅಷ್ಟ ವಾಗ್ದೇವತೆಯರು): ೧. ವಶಿನಿ · ೨. ಕಾಮೇಶ್ವರಿ · ೩. ಮೋದಿನಿ · ೪. ವಿಮಲೇ · ೫. ಅರುಣೇ · ೬. ಜಯಿನಿ · ೭. ಸರ್ವೇಶ್ವರಿ · ೮. ಕೌಳಿನಿ",
      "೯–೧೦: ೯. ಸರ್ವರೋಗಹರಚಕ್ರಸ್ವಾಮಿನಿ · ೧೦. ರಹಸ್ಯಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[6] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 8,
    titleKn: "೮ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ಅಷ್ಟಮಾವರಣದೇವತಾಃ (೯ ದೇವಿಯರು) — ಸರ್ವಸಿದ್ಧಿಪ್ರದ ಚಕ್ರಂ (ಮೂಲ ತ್ರಿಕೋನ)",
    titleEn: "8th Avarana: Sarvasiddhiprada Chakra (9 Devis in Central Primary Triangle)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ತ್ರಿಪುರಾಂಬಾ ದೇವಿ",
    yoginiKn: "ಯೋಗಿನಿ: ಅತಿರಹಸ್ಯಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಬೀಜಾ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "೪ ಆಯುಧ ಶಕ್ತಿಗಳು (ಬಾಣಿನೀ, ಚಾಪಿನೀ, ಪಾಶಿನೀ, ಅಂಕುಶಿನೀ) + ೩ ಪೀಠಶಕ್ತಿಗಳು (ಮಹಾಕಾಮೇಶ್ವರೀ, ಮಹಾವಜ್ರೇಶ್ವರೀ, ಮಹಾಭಗಮಾಲಿನೀ) + ಚಕ್ರಸ್ವಾಮಿನೀ + ಯೋಗಿನೀ (ಒಟ್ಟು ೯)",
    allDevisListKn: [
      "೧–೪ (ದಿವ್ಯ ಆಯುಧ ಶಕ್ತಿಗಳು): ೧. ಬಾಣಿನಿ · ೨. ಚಾಪಿನಿ · ೩. ಪಾಶಿನಿ · ೪. ಅಂಕುಶಿನಿ",
      "೫–೭ (ತ್ರಿಕೋನ ಪೀಠ ದೇವಿಯರು): ೫. ಮಹಾಕಾಮೇಶ್ವರಿ · ೬. ಮಹಾವಜ್ರೇಶ್ವರಿ · ೭. ಮಹಾಭಗಮಾಲಿನಿ",
      "೮–೯: ೮. ಸರ್ವಸಿದ್ಧಿಪ್ರದಚಕ್ರಸ್ವಾಮಿನಿ · ೯. ಅತಿರಹಸ್ಯಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[7] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 9,
    titleKn: "೯ನೇ ಆವರಣ · ಶ್ರೀಚಕ್ರ ನವಮಾವರಣದೇವತಾಃ (೩ ದೇವಿಯರು) — ಸರ್ವಾನಂದಮಯ ಬಿಂದು ಚಕ್ರಂ",
    titleEn: "9th Avarana: Sarvanandamaya Bindu Chakra (Supreme Sri Lalita Parabhattarika)",
    chakreshwariKn: "ಚಕ್ರೇಶ್ವರಿ: ಶ್ರೀ ಶ್ರೀ ಮಹಾಭಟ್ಟಾರಿಕಾ ಮಹಾತ್ರಿಪುರಸುಂದರೀ",
    yoginiKn: "ಯೋಗಿನಿ: ಪರಾಪರರಹಸ್ಯಯೋಗಿನೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವಯೋನಿ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "೧. ಶ್ರೀಶ್ರೀಮಹಾಭಟ್ಟಾರಿಕೇ · ೨. ಸರ್ವಾನಂದಮಯಚಕ್ರಸ್ವಾಮಿನಿ · ೩. ಪರಾಪರರಹಸ್ಯಯೋಗಿನಿ",
    allDevisListKn: [
      "ಬಿಂದು ಪೀಠ ಪರದೇವತೆ (3): ೧. ಶ್ರೀಶ್ರೀಮಹಾಭಟ್ಟಾರಿಕೇ · ೨. ಸರ್ವಾನಂದಮಯಚಕ್ರಸ್ವಾಮಿನಿ · ೩. ಪರಾಪರರಹಸ್ಯಯೋಗಿನಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ನವಚಕ್ರೇಶ್ವರೀ ನಾಮಾನಿ (೯) — ನವಚಕ್ರಗಳ ಅಧಿಷ್ಠಾತ್ರಿಯರು",
    titleEn: "The Nine Chakreshwaris (Adhishthatris of All 9 Chakras)",
    chakreshwariKn: "ತ್ರಿಪುರೇ, ತ್ರಿಪುರೇಶೀ, ತ್ರಿಪುರಸುಂದರೀ, ತ್ರಿಪುರವಾಸಿನೀ",
    yoginiKn: "ತ್ರಿಪುರಾಶ್ರೀಃ, ತ್ರಿಪುರಮಾಲಿನೀ, ತ್ರಿಪುರಾಸಿದ್ಧೇ, ತ್ರಿಪುರಾಂಬಾ, ಮಹಾತ್ರಿಪುರಸುಂದರೀ",
    mudraShaktiKn: "ಮುದ್ರಾಶಕ್ತಿ: ಸರ್ವತ್ರಿಖಂಡಾ ಮುದ್ರಾಶಕ್ತಿ",
    devisSummaryKn: "ತ್ರಿಪುರಾದಿ ನವಚಕ್ರೇಶ್ವರಿಯರ ಪವಿತ್ರ ನಾಮಾವಳಿ",
    allDevisListKn: [
      "ನವಚಕ್ರೇಶ್ವರಿಯರು (9): ೧. ತ್ರಿಪುರೇ · ೨. ತ್ರಿಪುರೇಶಿ · ೩. ತ್ರಿಪುರಸುಂದರಿ · ೪. ತ್ರಿಪುರವಾಸಿನಿ · ೫. ತ್ರಿಪುರಾಶ್ರೀಃ · ೬. ತ್ರಿಪುರಮಾಲಿನಿ · ೭. ತ್ರಿಪುರಾಸಿದ್ಧೇ · ೮. ತ್ರಿಪುರಾಂಬಾ · ೯. ಮಹಾತ್ರಿಪುರಸುಂದರಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[9] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಶ್ರೀದೇವೀ ವಿಶೇಷಣಾನಿ — ನಮಸ್ಕಾರ ನವಾಕ್ಷರೀ (೯)",
    titleEn: "Nine Supreme Epithets of Sri Chakra Nagara Samrajni",
    chakreshwariKn: "ಮಹಾಮಹೇಶ್ವರಿ · ಮಹಾಮಹಾರಾಜ್ಞಿ · ಮಹಾಮಹಾಶಕ್ತೇ",
    yoginiKn: "ಮಹಾಮಹಾ ಶ್ರೀಚಕ್ರನಗರ ಸಾಮ್ರಾಜ್ಞೀ ರಾಜರಾಜೇಶ್ವರೀ",
    mudraShaktiKn: "ನಮಸ್ಕಾರ ನವಾಕ್ಷರೀ ಸಮರ್ಪಣ",
    devisSummaryKn: "ಮಹಾಮಹೇಶ್ವರ್ಯಾದಿ ನವರೂಪ ವಿಶೇಷಣ ನಾಮಗಳು ಹಾಗೂ ನಮಸ್ಕಾರ ಸಮರ್ಪಣ",
    allDevisListKn: [
      "ನವ ವಿಶೇಷಣಾನಿ (9): ೧. ಮಹಾಮಹೇಶ್ವರಿ · ೨. ಮಹಾಮಹಾರಾಜ್ಞಿ · ೩. ಮಹಾಮಹಾಶಕ್ತೇ · ೪. ಮಹಾಮಹಾಗುಪ್ತೇ · ೫. ಮಹಾಮಹಾಜ್ಞಪ್ತೇ · ೬. ಮಹಾಮಹಾನಂದೇ · ೭. ಮಹಾಮಹಾಸ್ಕಂಧೇ · ೮. ಮಹಾಮಹಾಶಯೇ · ೯. ಮಹಾಮಹಾ ಶ್ರೀಚಕ್ರನಗರ ಸಾಮ್ರಾಜ್ಞಿ",
    ],
    img: KHADGAMALA_AVARANA_PORTRAITS_B64[8] || khadgamalaAvaranas7To9Img,
  },
  {
    avaranaNum: 0,
    titleKn: "ಫಲಶ್ರುತಿಃ · ಶ್ರೀ ದೇವೀ ಖಡ್ಗಮಾಲಾ ಸ್ತೋತ್ರರತ್ನಂ ಸಂಪೂರ್ಣ ದರ್ಶನ",
    titleEn: "Phalashruti: Complete Merit of Navavarana Pooja & Invincible Protection",
    chakreshwariKn: "ಸಮಸ್ತ ನವಾವರಣ ದೇವಿಯರ ಸಹಿತ ಶ್ರೀ ಲಲಿತಾ ಮಹಾತ್ರಿಪುರಸುಂದರೀ",
    yoginiKn: "ಏಕವಾರಂ ಜಪಧ್ಯಾನಂ ಸರ್ವಪೂಜಾಫಲಂ ಲಭೇತ್",
    devisSummaryKn: "೧ ರಿಂದ ೯ ಆವರಣಗಳ ಸಂಪೂರ್ಣ ಶ್ರೀಚಕ್ರ ಮಂಡಲ ದರ್ಶನ · ಭುಕ್ತಿ-ಮುಕ್ತಿ ಪ್ರದಾಯಿನೀ",
    img: khadgamalaAvaranas1To6Img,
  },
];

interface StanzaRightVisualProps {
  mantraId: string;
  stanzaIndex: number;
  deityCategory?: DeityCategory;
  deityNameKn?: string;
  deityNameEn?: string;
  customImageUrl?: string;
  verseKn?: string;
  meaningKn?: string;
}

/**
 * Renders the Stanza Visual Card without any black sidebars.
 * For single-deity stanzas, sits directly beside the stanza verse in a 12-column grid.
 * For multi-panel stanzas (Khadgamala 9 Avaranas with Sri Chakra Yantra SVG, Dwadasha Linga, etc.),
 * spans full width with full edge-to-edge imagery and structured lists.
 */
export const StanzaRightVisual: React.FC<StanzaRightVisualProps> = (props) => {
  return (
    <StanzaAnimContext.Provider
      value={{
        mantraId: props.mantraId,
        stanzaIndex: props.stanzaIndex,
        deityCategory: props.deityCategory,
        verseKn: props.verseKn,
        meaningKn: props.meaningKn,
      }}
    >
      <StanzaRightVisualInner {...props} />
    </StanzaAnimContext.Provider>
  );
};

const StanzaRightVisualInner: React.FC<StanzaRightVisualProps> = ({
  mantraId,
  stanzaIndex,
  deityCategory = "ganesha",
  deityNameKn,
  deityNameEn,
  customImageUrl,
}) => {
  // For Dasha Mahavidya, DashaMahavidyaBelowStanzaVisual renders the Devi portrait
  if (mantraId === "dasha-mahavidya-stotra") {
    return null;
  }

  // For Japa Mantras, JapaMantraAboveStanzaVisual renders the Deity portrait
  if (mantraId === "japa-mantras") {
    return null;
  }

  // 0. Sri Devi Khadgamala Stotram (Tab #21): Landscape Artwork on Top + Compact Sri Chakra Yantra & Devi Strip Below (Full Stanza Below All)
  if (mantraId === "sri-devi-khadgamala-stotram") {
    const av =
      KHADGAMALA_STANZA_VISUALS[stanzaIndex] ||
      KHADGAMALA_STANZA_VISUALS[KHADGAMALA_STANZA_VISUALS.length - 1];

    return (
      <div className="w-full bg-[#1C1410] border-b border-amber-500/35 text-white overflow-hidden">
        <div className="px-4 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
            {av.titleKn}
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {av.titleEn}
          </span>
        </div>

        {/* Full Landscape Artwork on Top (Zero Cropping, Click-to-Zoom, HD PNG Downloadable) */}
        <StanzaCardImgBox
          src={av.img}
          alt={av.titleEn}
          titleKn={av.titleKn}
          subtitleKn={`${av.chakreshwariKn} · ${av.yoginiKn}`}
          variant="landscape"
        />

        {/* Compact Horizontal Yantra & Avarana Devis Strip Directly Above the Full Avarana Stanza */}
        <div className="bg-[#16100C] border-t border-amber-500/25 p-3 sm:p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-3 flex flex-col items-center justify-center gap-1.5 border-b md:border-b-0 md:border-r border-amber-500/20 pb-2.5 md:pb-0 md:pr-3">
            <div className="text-[11px] font-bold text-amber-300 text-center font-serif-sacred">
              ಶ್ರೀಚಕ್ರ ಯಂತ್ರ {av.avaranaNum ? `(ಆವರಣ #${av.avaranaNum})` : "(ನವಾವರಣ)"}
            </div>
            <AnimatedZoomBox
              titleKn={`${av.titleKn} · ಶ್ರೀಚಕ್ರ ಯಂತ್ರ`}
              subtitleKn={`${av.chakreshwariKn} · ${av.yoginiKn}`}
              companionImageSrc={av.img}
              companionImageAlt={av.titleEn}
              className="w-full max-w-[140px] rounded-lg p-1.5 bg-[#0D0907]/70 border border-amber-500/25"
              renderSvg={(full) => (
                <SriChakraAvaranaSvg activeAvarana={av.avaranaNum || 0} isFullPage={full} />
              )}
            />
            {av.mudraShaktiKn && (
              <div className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-500/30 text-center">
                {av.mudraShaktiKn}
              </div>
            )}
          </div>

          <div className="md:col-span-9 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-amber-500/15 pb-1.5">
              <div className="text-xs font-bold text-amber-300 font-serif-sacred">
                {av.chakreshwariKn} · <span className="text-amber-200">{av.yoginiKn}</span>
              </div>
            </div>
            <p className="text-[11px] text-stone-300 leading-snug">
              {av.devisSummaryKn}
            </p>
            {av.allDevisListKn && (
              <div className="space-y-1">
                {av.allDevisListKn.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className="text-[11px] text-stone-100 bg-black/25 px-2.5 py-1 rounded border border-amber-500/20 leading-relaxed font-serif-sacred"
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 1. Navadurga Stotram (Tab #22): Show each specific Durga Devi explained in each stanza (1..9)
  if (mantraId === "navadurga-stotram") {
    const meta =
      NAVADURGA_STANZA_META[stanzaIndex] ||
      NAVADURGA_STANZA_META[NAVADURGA_STANZA_META.length - 1];
    const navadurgaPortraitMap = [
      MAHALAKSHMI_GOURI_PORTRAITS_B64.VRISHABHARUDHA_MAHAGOURI, // 1. Shailaputri on Bull with Trident
      GAYATRI_STUTI_PORTRAITS_B64[0], // 2. Brahmacharini Tapasvini with Akshamala & Kamandalu
      DURGA_32_PORTRAITS_B64[0] || navadurgaNineImg, // 3. Chandraghanta 10-armed on Tiger
      AYIGIRI_NANDINI_PORTRAITS_B64[0] || navadurgaNineImg, // 4. Kushmanda Ashtabhuja on Lion
      NAVADURGA_SKANDAMATA_SHANMUKHA_B64, // 5. Skandamata holding Infant Skanda (Shanmukha/Kartikeya)
      AYIGIRI_NANDINI_PORTRAITS_B64[1] || navadurgaNineImg, // 6. Katyayani Chandrahasa Sword Vanquisher
      KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[1]
        ? MAHAVIDYA_DEVI_PORTRAITS_B64[0]
        : navadurgaNineImg, // 7. Kalaratri Fierce Dark Form
      MAHALAKSHMI_GOURI_PORTRAITS_B64.VRISHABHARUDHA_MAHAGOURI, // 8. Mahagauri White Bull Rider
      DURGA_32_PORTRAITS_B64[1] || navadurgaNineImg, // 9. Siddhidatri Lotus-Seated 4-Armed
      navadurgaNineImg, // 10. All 9 Navadurga Mandala
    ];
    const specificDurgaImg =
      navadurgaPortraitMap[stanzaIndex] || navadurgaNineImg;

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {meta.nameKn} ({meta.nameSa})
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {meta.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={specificDurgaImg}
            alt={meta.nameEn}
            titleKn={meta.nameKn}
            subtitleKn={meta.vahanaKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-semibold text-amber-200">
            {meta.vahanaKn}
          </div>
          <div className="text-[11px] text-stone-300">{meta.attributesKn}</div>
        </div>
      </div>
    );
  }

  // 2. Pancha Brahma Mantra: Show ONLY the particular face of Panchabrahma Shiva beside each stanza (1..5)
  if (mantraId === "pancha-brahma-mantra") {
    const face = PANCHA_BRAHMA_FACES[stanzaIndex] || PANCHA_BRAHMA_FACES[0];
    const individualFaceImg =
      PANCHABRAHMA_FACE_PORTRAITS_B64[stanzaIndex] || panchamukhaShivaImg;

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {face.nameKn} ({face.nameSa}) — {face.directionKn}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            ಮುಖ #{face.faceNumber} · {face.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={individualFaceImg}
            alt={face.nameEn}
            titleKn={face.nameKn}
            subtitleKn={face.directionKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-semibold text-amber-200">
            {face.elementKn} · {face.functionKn}
          </div>
          <div className="text-[11px] text-stone-300">{face.colorDescKn}</div>
        </div>
      </div>
    );
  }

  // 3. Navagraha Gayatri Stotra (Tab #25) & Navagraha Peedahara Stotra (Tab #51):
  // Show ONLY the particular Graha deity beside the shloka (zero black bars)
  if (
    mantraId === "navagraha-gayatri-stotram" ||
    mantraId === "navagraha-peedahara-stotram"
  ) {
    const graha =
      NAVAGRAHA_VISUAL_META[stanzaIndex] || NAVAGRAHA_VISUAL_META[0];
    const specificGrahaDeityImg =
      NAVAGRAHA_DEITY_PORTRAITS_B64[stanzaIndex] || navagrahaPlanetsImg;

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {graha.nameKn} ({graha.nameSa})
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {graha.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={specificGrahaDeityImg}
            alt={graha.nameEn}
            titleKn={graha.nameKn}
            subtitleKn={graha.planetSkyNameKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5 text-center">
          <div className="text-xs font-semibold text-amber-200">
            {graha.planetSkyNameKn} ({graha.planetSkyNameEn})
          </div>
          <div className="text-[11px] text-stone-300">
            {graha.dhwajaAndWeaponKn}
          </div>
        </div>
      </div>
    );
  }

  // 3A. Chausath (64) Yogini Mantras & Temples (Tab #56): Dedicated Sacred Yogini Portrait per Stanza
  if (mantraId === "chausath-yogini-stotra-temples") {
    const vis =
      YOGINI_64_STANZA_VISUALS[stanzaIndex] ||
      YOGINI_64_STANZA_VISUALS[0];
    const badgeLabel = vis.number ? `ಯೋಗಿನೀ #${vis.number}` : "೬೪ ಯೋಗಿನೀ";
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred truncate">
            {vis.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">
            {badgeLabel}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={vis.img}
            alt={vis.titleEn}
            titleKn={vis.titleKn}
            subtitleKn={`${vis.titleEn} · ${vis.attrKn}`}
          />
        </div>
        <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-[11px] font-semibold text-amber-200 leading-snug">
            {vis.titleEn}
          </div>
          <div className="text-[11px] text-stone-300 leading-snug">
            {vis.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 3B. Ashtadasha Shaktipeetha Stotram (Tab #42): Realistic Images of the Specific Shaktipeetha Devis in Each Stanza
  if (mantraId === "ashtadasha-shaktipeetha-stotram") {
    if (stanzaIndex >= 6) {
      const pIdx = stanzaIndex - 6;
      const pv = ASHTADASHA_18_VISUALS[pIdx] || ASHTADASHA_18_VISUALS[0];
      return (
        <div className="w-full bg-[#1C1410] text-white overflow-hidden">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred truncate">
              {pv.titleKn}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">
              Peetha #{pv.num}/18
            </span>
          </div>
          <StanzaCardImgBox
            src={pv.img}
            alt={pv.titleEn}
            titleKn={pv.titleKn}
            subtitleKn={pv.locationKn}
            variant="default"
          />
          <div className="px-3.5 py-2.5 bg-[#1A120E] border-t border-amber-500/20 space-y-0.5">
            <div className="text-[11px] font-semibold text-amber-200">
              {pv.titleEn}
            </div>
            <div className="text-[11px] text-amber-300/90">
              {pv.locationKn}
            </div>
            <div className="text-[11px] text-stone-300 leading-snug">
              {pv.attrKn}
            </div>
          </div>
        </div>
      );
    }
    const shaktipeethaStanzaData = [
      {
        titleKn:
          "ಶ್ಲೋಕ ೧ · ಶ್ರೀ ಶಂಕರೀ (ಲಂಕಾ), ಶ್ರೀ ಕಾಮಾಕ್ಷೀ (ಕಾಂಚೀಪುರ), ಶ್ರೀ ಶೃಂಖಳಾದೇವೀ (ಪ್ರದ್ಯುಮ್ನ) ಮತ್ತು ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ (ಕ್ರೌಂಚಪಟ್ಟಣ / ಮೈಸೂರು)",
        titleEn:
          "Stanza 1 · Shankari (Lanka), Kamakshi (Kanchipuram), Shrinkhala (Pradyumna) & Chamundeshwari (Mysuru)",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[0] || deviImg,
            labelKn:
              "೧. ಲಂಕಾಯಾಂ ಶಂಕರೀದೇವೀ · ೨. ಕಾಮಾಕ್ಷೀ ಕಾಂಚಿಕಾಪುರೇ (ಶ್ರೀ ಶಂಕರೀ ಮತ್ತು ಕಂಚಿ ಶ್ರೀ ಕಾಮಾಕ್ಷೀ ದೇವಿ)",
            labelEn: "1. Shankari Devi (Lanka) & 2. Kamakshi Devi (Kanchipuram)",
          },
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[1] || deviImg,
            labelKn:
              "೩. ಪ್ರದ್ಯುಮ್ನೇ ಶೃಂಖಳಾದೇವೀ · ೪. ಚಾಮುಂಡೀ ಕ್ರೌಂಚಪಟ್ಟಣೇ (ಶೃಂಖಳಾದೇವಿ ಮತ್ತು ಮೈಸೂರು ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವಿ)",
            labelEn:
              "3. Shrinkhala Devi (Pradyumna) & 4. Chamundeshwari Devi (Mysuru)",
          },
        ],
      },
      {
        titleKn:
          "ಶ್ಲೋಕ ೨ · ಶ್ರೀ ಜೋಗುಳಾಂಬಾ (ಅಲಂಪುರ), ಶ್ರೀ ಭ್ರಮರಾಂಬಿಕಾ (ಶ್ರೀಶೈಲ), ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ (ಕೊಲ್ಹಾಪುರ) ಮತ್ತು ಶ್ರೀ ಏಕವೀರಾ (ಮಾಹೂರ)",
        titleEn:
          "Stanza 2 · Jogulamba (Alampur), Bhramarambika (Srisailam), Mahalakshmi (Kolhapur) & Ekaveerika (Mahur)",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[2] || deviImg,
            labelKn:
              "೫. ಅಲಂಪುರೇ ಜೋಗುಳಾಂಬಾ · ೬. ಶ್ರೀಶೈಲೇ ಭ್ರಮರಾಂಬಿಕಾ (ಜೋಗುಳಾಂಬಾ ಮತ್ತು ಶ್ರೀಶೈಲ ಭ್ರಮರಾಂಬಿಕಾ ದೇವಿ)",
            labelEn:
              "5. Jogulamba Devi (Alampur) & 6. Bhramarambika Devi (Srisailam)",
          },
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[3] || deviImg,
            labelKn:
              "೭. ಕೊಲ್ಹಾಪುರೇ ಮಹಾಲಕ್ಷ್ಮೀ · ೮. ಮಾಹುರ್ಯೇ ಏಕವೀರಾ (ಕೊಲ್ಹಾಪುರ ಅಂಬಾಬಾಯಿ ಮಹಾಲಕ್ಷ್ಮೀ ಮತ್ತು ಏಕವೀರಾ ದೇವಿ)",
            labelEn:
              "7. Mahalakshmi (Kolhapur) & 8. Ekaveerika Devi (Mahur)",
          },
        ],
      },
      {
        titleKn:
          "ಶ್ಲೋಕ ೩ · ಶ್ರೀ ಮಹಾಕಾಳೀ (ಉಜ್ಜಯಿನಿ), ಶ್ರೀ ಪುರುಹೂತಿಕಾ (ಪೀಠಿಕಾಪುರ), ಶ್ರೀ ಗಿರಿಜಾದೇವೀ (ಓಢ್ಯಾನ/ಒಡಿಶಾ) ಮತ್ತು ಶ್ರೀ ಮಾಣಿಕ್ಯಾಂಬಾ (ದ್ರಾಕ್ಷಾರಾಮ)",
        titleEn:
          "Stanza 3 · Mahakali (Ujjain), Puruhutika (Pithapuram), Girija (Odisha) & Manikyamba (Draksharamam)",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[4] || deviImg,
            labelKn:
              "೯. ಉಜ್ಜಯಿನ್ಯಾಂ ಮಹಾಕಾಳೀ · ೧೦. ಪೀಠಿಕಾಯಾಂ ಪುರುಹೂತಿಕಾ (ಉಜ್ಜಯಿನಿ ಮಹಾಕಾಳೀ ಮತ್ತು ಪೀಠಾಪುರ ಪುರುಹೂತಿಕಾ ದೇವಿ)",
            labelEn:
              "9. Mahakali (Ujjain) & 10. Puruhutika Devi (Pithapuram)",
          },
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[5] || deviImg,
            labelKn:
              "೧೧. ಓಢ್ಯಾಯಾಂ ಗಿರಿಜಾದೇವೀ · ೧೨. ಮಾಣಿಕ್ಯಾ ದಕ್ಷವಾಟಿಕೇ (ವಿರಜಾ/ಗಿರಿಜಾ ದೇವಿ ಮತ್ತು ದ್ರಾಕ್ಷಾರಾಮ ಮಾಣಿಕ್ಯಾಂಬಾ ದೇವಿ)",
            labelEn:
              "11. Girija Devi (Jajpur) & 12. Manikyamba Devi (Draksharamam)",
          },
        ],
      },
      {
        titleKn:
          "ಶ್ಲೋಕ ೪ · ಶ್ರೀ ಕಾಮರೂಪಾ ಕಾಮಾಖ್ಯಾ (ಹರಿಕ್ಷೇತ್ರ), ಶ್ರೀ ಮಾಧವೇಶ್ವರೀ (ಪ್ರಯಾಗ), ಶ್ರೀ ವೈಷ್ಣವೀ (ಜ್ವಾಲಾಮುಖಿ) ಮತ್ತು ಶ್ರೀ ಮಂಗಳಗೌರೀ (ಗಯಾ)",
        titleEn:
          "Stanza 4 · Kamarupa Kamakhya (Assam), Madhaveshwari (Prayag), Vaishnavi (Jwalamukhi) & Mangala Gauri (Gaya)",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[6] || deviImg,
            labelKn:
              "೧೩. ಹರಿಕ್ಷೇತ್ರೇ ಕಾಮರೂಪಾ · ೧೪. ಪ್ರಯಾಗೇ ಮಾಧವೇಶ್ವರೀ (ಕಾಮಾಖ್ಯಾ ದೇವಿ ಮತ್ತು ಪ್ರಯಾಗ ಲಲಿತಾ ಮಾಧವೇಶ್ವರೀ ದೇವಿ)",
            labelEn:
              "13. Kamarupa Kamakhya Devi & 14. Madhaveshwari Devi (Prayag)",
          },
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[7] || deviImg,
            labelKn:
              "೧೫. ಜ್ವಾಲಾಯಾಂ ವೈಷ್ಣವೀ ದೇವೀ · ೧೬. ಗಯಾ ಮಾಂಗಳ್ಯಗೌರಿಕಾ (ಜ್ವಾಲಾಮುಖಿ ವೈಷ್ಣವೀ ಮತ್ತು ಗಯಾ ಮಂಗಳಗೌರೀ ದೇವಿ)",
            labelEn:
              "15. Jwalamukhi Vaishnavi Devi & 16. Mangala Gauri Devi (Gaya)",
          },
        ],
      },
      {
        titleKn:
          "ಶ್ಲೋಕ ೫ · ಶ್ರೀ ವಿಶಾಲಾಕ್ಷೀ (ವಾರಾಣಸಿ / ಕಾಶಿ) ಮತ್ತು ಶ್ರೀ ಶಾರದಾ ಸರಸ್ವತೀ (ಕಾಶ್ಮೀರ ಪೀಠ)",
        titleEn:
          "Stanza 5 · Vishalakshi Devi (Varanasi) & Sharada Saraswati Devi (Kashmir)",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[8] || saraswatiImg,
            labelKn:
              "೧೭. ವಾರಾಣಸ್ಯಾಂ ವಿಶಾಲಾಕ್ಷೀ · ೧೮. ಕಾಶ್ಮೀರೇಷು ಸರಸ್ವತೀ (ಕಾಶೀ ವಿಶಾಲಾಕ್ಷೀ ಮತ್ತು ಕಾಶ್ಮೀರ ಶಾರದಾ ಸರಸ್ವತೀ ದೇವಿ)",
            labelEn:
              "17. Vishalakshi Devi (Kashi) & 18. Sharada Saraswati Devi (Kashmir)",
          },
        ],
      },
      {
        titleKn:
          "ಶ್ಲೋಕ ೬ (ಫಲಶ್ರುತಿ) · ಅಷ್ಟಾದಶ ಮಹಾ ಶಕ್ತಿಪೀಠ ದೇವಿಯರ ಸಮಗ್ರ ದರ್ಶನ (ಸರ್ವಶತ್ರು ವಿನಾಶನಂ · ಸರ್ವರೋಗಹರಂ · ಸರ್ವಸಂಪತ್ಕರಂ)",
        titleEn:
          "Stanza 6 (Phalashruti) · Complete Blessings of the 18 Maha Shaktipeetha Devis",
        panels: [
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[1] || deviImg,
            labelKn:
              "ಅಷ್ಟಾದಶ ಶಕ್ತಿಪೀಠ ಜಗದಂಬಿಕಾ ದರ್ಶನ — ಸಂಧ್ಯಾಕಾಲೇ ಪಠೇನ್ನಿತ್ಯಂ ಸರ್ವಶತ್ರು ವಿನಾಶನಮ್",
            labelEn:
              "Supreme Protection & Health by Reciting the 18 Shaktipeetha Stotram at Sandhya",
          },
          {
            img: SHAKTIPEETHA_PORTRAITS_B64[8] || saraswatiImg,
            labelKn:
              "ಲಂಕೆಯ ಶಂಕರೀಯಿಂದ ಕಾಶ್ಮೀರದ ಶಾರದಾ ಸರಸ್ವತಿಯವರೆಗೆ ೧೮ ಶಕ್ತಿಪೀಠಗಳ ಪೂರ್ಣ ಅನುಗ್ರಹ",
            labelEn:
              "Grace of All 18 Shaktipeethas from Lanka Shankari to Kashmir Sharada",
          },
        ],
      },
    ];
    const sp =
      shaktipeethaStanzaData[stanzaIndex] || shaktipeethaStanzaData[0];

    return (
      <div className="w-full bg-[#140E0B] border-t border-amber-500/30 text-white overflow-hidden">
        <div className="px-4 py-2 bg-[#1C1410] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
            {sp.titleKn}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {sp.titleEn}
          </span>
        </div>
        <div
          className={`grid grid-cols-1 ${
            sp.panels.length > 1 ? "md:grid-cols-2" : ""
          } gap-3 p-3 sm:p-4 bg-[#090605]`}
        >
          {sp.panels.map((p, pIdx) => (
            <div
              key={pIdx}
              className="rounded-xl overflow-hidden border border-amber-500/30 bg-[#140E0B] flex flex-col justify-between"
            >
              <StanzaCardImgBox
                src={p.img}
                alt={p.labelEn}
                titleKn={p.labelKn}
                subtitleKn={p.labelEn}
                variant="landscape"
              />
              <div className="px-3 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                <div className="text-xs font-bold text-amber-300 font-serif-sacred">
                  {p.labelKn}
                </div>
                <div className="text-[11px] text-stone-300">{p.labelEn}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3B1. Sri Shanmukha / Subrahmanya Stotras (Final Tab #59): High-Resolution Sanctum Portraits per Stanza
  if (mantraId === "sri-shanmukha-subrahmanya-stotram") {
    const sv =
      SHANMUKHA_STANZA_VISUALS[stanzaIndex] || SHANMUKHA_STANZA_VISUALS[0];
    return (
      <div className="w-full bg-[#1C1410] text-white overflow-hidden">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred truncate">
            {sv.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">
            {stanzaIndex < 8 ? `Part I · ${stanzaIndex + 1}/8` : `Part II · ${stanzaIndex - 7}/6`}
          </span>
        </div>
        <StanzaCardImgBox
          src={sv.img}
          alt={sv.titleEn}
          titleKn={sv.titleKn}
          subtitleKn={sv.partKn}
          variant="default"
        />
        <div className="px-3.5 py-2.5 bg-[#1A120E] border-t border-amber-500/20 space-y-0.5">
          <div className="text-[11px] font-semibold text-amber-200">
            {sv.titleEn}
          </div>
          <div className="text-[11px] text-amber-300/90">{sv.partKn}</div>
          <div className="text-[11px] text-stone-300 leading-snug">
            {sv.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 3B2. Dwadasha Linga Stotram (Tab #16): Realistic Images of All 12 Sacred Jyotirlingas Across the 4 Stanzas
  if (mantraId === "dwadasa-linga-stotram") {
    if (stanzaIndex === 3) {
      return (
        <div className="w-full bg-[#140E0B] border-t border-amber-500/30 text-white overflow-hidden">
          <div className="px-4 py-2 bg-[#1C1410] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
              ಶ್ಲೋಕ ೪ (ಫಲಶ್ರುತಿ) · ಶ್ರೀ ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಸಂಪೂರ್ಣ ದರ್ಶನ ಮಂಡಲ (ಸಪ್ತಜನ್ಮ ಪಾಪ ವಿನಾಶನಂ)
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              All 12 Sacred Jyotirlingas Complete Darshan
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 sm:p-4 bg-[#090605]">
            <div className="rounded-xl overflow-hidden border border-amber-500/30 bg-[#140E0B] flex flex-col justify-between">
              <StanzaCardImgBox
                src={DWADASHA_LINGA_1_TO_6_B64 || shivaImg}
                alt="Jyotirlingas 1 to 6"
                titleKn="ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು ೧–೬"
                subtitleKn="1 to 6 Sacred Jyotirlingas"
                variant="landscape"
              />
              <div className="px-3 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                <div className="text-xs font-bold text-amber-300 font-serif-sacred">
                  ೧. ಸೋಮನಾಥ · ೨. ಮಲ್ಲಿಕಾರ್ಜುನ · ೩. ಮಹಾಕಾಲೇಶ್ವರ · ೪. ಓಂಕಾರೇಶ್ವರ · ೫. ವೈದ್ಯನಾಥ · ೬. ಭೀಮಾಶಂಕರ
                </div>
                <div className="text-[11px] text-stone-300">
                  1. Somnath · 2. Mallikarjuna · 3. Mahakaleshwar · 4. Omkareshwar · 5. Vaidyanath · 6. Bhimashankar
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border border-amber-500/30 bg-[#140E0B] flex flex-col justify-between">
              <StanzaCardImgBox
                src={DWADASHA_LINGA_7_TO_12_B64 || shivaImg}
                alt="Jyotirlingas 7 to 12"
                titleKn="ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು ೭–೧೨"
                subtitleKn="7 to 12 Sacred Jyotirlingas"
                variant="landscape"
              />
              <div className="px-3 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                <div className="text-xs font-bold text-amber-300 font-serif-sacred">
                  ೭. ರಾಮೇಶ್ವರ · ೮. ನಾಗೇಶ್ವರ · ೯. ಕಾಶೀ ವಿಶ್ವೇಶ್ವರ · ೧೦. ತ್ರಯಂಬಕೇಶ್ವರ · ೧೧. ಕೇದಾರನಾಥ · ೧೨. ಘೃಷ್ಣೇಶ್ವರ
                </div>
                <div className="text-[11px] text-stone-300">
                  7. Rameshwaram · 8. Nageshwar · 9. Kashi Vishwanath · 10. Trimbakeshwar · 11. Kedarnath · 12. Grishneshwar
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const startIdx = Math.min(2, Math.max(0, stanzaIndex)) * 4;
    const stanzaLingas = DWADASHA_LINGA_STANZA_VISUALS.slice(
      startIdx,
      startIdx + 4
    );
    const stanzaHeaderTitles = [
      {
        kn: "ಶ್ಲೋಕ ೧ · ೧. ಶ್ರೀ ಸೋಮನಾಥ (ಸೌರಾಷ್ಟ್ರ), ೨. ಶ್ರೀ ಮಲ್ಲಿಕಾರ್ಜುನ (ಶ್ರೀಶೈಲ), ೩. ಶ್ರೀ ಮಹಾಕಾಲೇಶ್ವರ (ಉಜ್ಜಯಿನಿ), ೪. ಶ್ರೀ ಓಂಕಾರೇಶ್ವರ / ಅಮಲೇಶ್ವರ",
        en: "Stanza 1 · 1. Somnath, 2. Mallikarjuna, 3. Mahakaleshwar & 4. Omkareshwar Jyotirlingas",
      },
      {
        kn: "ಶ್ಲೋಕ ೨ · ೫. ಶ್ರೀ ವೈದ್ಯನಾಥ (ಪರಳಿ), ೬. ಶ್ರೀ ಭೀಮಾಶಂಕರ (ಡಾಕಿನಿ/ಸಹ್ಯಾದ್ರಿ), ೭. ಶ್ರೀ ರಾಮೇಶ್ವರ (ಸೇತುಬಂಧ), ೮. ಶ್ರೀ ನಾಗೇಶ್ವರ (ದಾರುಕಾವನ)",
        en: "Stanza 2 · 5. Vaidyanath, 6. Bhimashankar, 7. Rameshwaram & 8. Nageshwar Jyotirlingas",
      },
      {
        kn: "ಶ್ಲೋಕ ೩ · ೯. ಶ್ರೀ ವಿಶ್ವೇಶ್ವರ (ವಾರಾಣಸಿ/ಕಾಶಿ), ೧೦. ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ (ಗೌತಮೀ ತೀರ), ೧೧. ಶ್ರೀ ಕೇದಾರನಾಥ (ಹಿಮಾಲಯ), ೧೨. ಶ್ರೀ ಘೃಷ್ಣೇಶ್ವರ (ವಿಶಾಲಕ/ಎಲ್ಲೋರಾ)",
        en: "Stanza 3 · 9. Kashi Vishwanath, 10. Trimbakeshwar, 11. Kedarnath & 12. Grishneshwar Jyotirlingas",
      },
    ];
    const hdr = stanzaHeaderTitles[stanzaIndex] || stanzaHeaderTitles[0];

    return (
      <div className="w-full bg-[#140E0B] border-t border-amber-500/30 text-white overflow-hidden">
        <div className="px-4 py-2 bg-[#1C1410] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
            {hdr.kn}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {hdr.en}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 sm:p-4 bg-[#090605]">
          {stanzaLingas.map((l) => (
            <div
              key={l.num}
              className="rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] flex flex-col justify-between shadow-xs"
            >
              <div className="px-3 py-1.5 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-amber-300 font-serif-sacred">
                  {l.nameKn}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium">
                  {l.kshetraKn}
                </span>
              </div>
              <StanzaCardImgBox
                src={l.img}
                alt={l.nameEn}
                titleKn={l.nameKn}
                subtitleKn={l.kshetraKn}
                variant="compactGrid"
              />
              <div className="p-2.5 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                <div className="text-[11px] font-semibold text-amber-200">
                  {l.nameEn} · {l.nameSa}
                </div>
                <div className="text-[11px] text-amber-300 font-medium">
                  {l.mantraKn}
                </div>
                <div className="text-[10px] text-stone-300">{l.attrKn}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3C. Shiva Tandava Stotram (Tab #20): Realistic Shiva Tandava Cosmic Dance Artwork & Details in Each of the 15 Stanzas
  if (mantraId === "shiva-tandava-stotram") {
    const tandavaStanzaMeta = [
      {
        titleKn: "೧. ಜಟಾಟವೀ ಗಂಗಾಪ್ರವಾಹ · ಡಮಡ್ಡಮಡ್ ನಿನಾದ ಚಂಡತಾಂಡವ ನಟರಾಜ",
        titleEn: "1. Chanda Tandava to the Resonance of Damaru & Cascading Ganga",
        attrKn:
          "ಜಟೆಯಿಂದ ಹರಿಯುವ ಗಂಗೆ · ಕಂಠದಲ್ಲಿ ಸರ್ಪಮಾಲೆ · ಡಮರುಗದ ಡಮಡ್ಡಮಡ್ ನಾದದೊಂದಿಗೆ ಚಂಡತಾಂಡವ ನೃತ್ಯ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೨. ಜಟಾಕಟಾಹ ಸಂಭ್ರಮ ಭ್ರಮನ್ನಿಲಿಂಪನಿರ್ಝರೀ · ಕಿಶೋರಚಂದ್ರಶೇಖರ ತಾಂಡವ",
        titleEn: "2. Whirling Celestial Ganga & Blazing Forehead Fire Tandava",
        attrKn:
          "ಜಟಾಮಂಡಲದಲ್ಲಿ ಚಿಮ್ಮುವ ದೇವಗಂಗೆಯ ಅಲೆಗಳು · ಹಣೆಯಲ್ಲಿ ಧಗದ್ಧಗನೆ ಉರಿಯುವ ನೇತ್ರಾಗ್ನಿ · ಎಳೆಯ ಚಂದ್ರಶೇಖರ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೩. ಧರಾಧರೇಂದ್ರನಂದಿನೀ ವಿಲಾಸಬಂಧು · ಕೃಪಾಕಟಾಕ್ಷ ದಿಗಂಬರ ತಾಂಡವ",
        titleEn: "3. Blissful Tandava Rejoicing with Girija Parvati & Warding Calamities",
        attrKn:
          "ಪರ್ವತರಾಜ ಪುತ್ರಿ ಪಾರ್ವತಿಯ ಸೌಂದರ್ಯದಿಂದ ಆನಂದಿತ ಮನಸ್ಸು · ಕೃಪಾಕಟಾಕ್ಷದಿಂದ ಘೋರ ಆಪತ್ತು ನಿವಾರಿಸುವ ತಾಂಡವೇಶ್ವರ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[6] || SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೪. ಜಟಾಭುಜಂಗ ಫಣಾಮಣಿ ಪ್ರಭಾ · ಭೂತಭರ್ತೃ ಆನಂದ ತಾಂಡವ",
        titleEn: "4. Radiant Serpent-Jewel Effulgence & Gajasura-Clad Tandava",
        attrKn:
          "ಜಟೆಯ ಸರ್ಪಗಳ ಹೆಡೆಯ ಮಣಿಗಳ ಕುಂಕುಮ ಕಾಂತಿಯಿಂದ ದಿಕ್ಕುಗಳನ್ನು ಬೆಳಗಿಸುವ ಭೂತನಾಥ ಶಿವ ತಾಂಡವ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[9] || SHIVA_TANDAVA_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೫. ಸಹಸ್ರಲೋಚನಾದಿ ದೇವವಂದಿತ · ಚಕೋರಬಂಧುಶೇಖರ ತಾಂಡವ",
        titleEn: "5. Moon-Crowned Nataraja Revered by Indra & Celestials",
        attrKn:
          "ದೇವೇಂದ್ರಾದಿ ದೇವತೆಗಳ ಶಿರಸ್ಸಿನ ಹೂವುಗಳ ಪರಾಗದಿಂದ ಶೋಭಿಸುವ ಪಾದಪೀಠ · ಸರ್ಪರಾಜ ಜಟಾಜೂಟಧಾರಿ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[14] || SHIVA_TANDAVA_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೬. ಲಲಾಟಚತ್ವರ ಜ್ವಲದ್ಧನಂಜಯ · ಮಹಾಕಪಾಲಿ ಚಂದ್ರಶೇಖರ ತಾಂಡವ",
        titleEn: "6. Mahakapali Tandava Consuming Kama in Forehead Fire",
        attrKn:
          "ಹಣೆಯ ಅಗ್ನಿಕಿಡಿಗಳಿಂದ ಮನ್ಮಥನನ್ನು ಭಸ್ಮಮಾಡಿದ ಮಹಾಕಪಾಲಿ · ಅಮೃತಕಿರಣ ಚಂದ್ರರೇಖಾ ವಿರಾಜಿತ ಜಟಾಮಂಡಲ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[11] || SHIVA_TANDAVA_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೭. ಕರಾಲಫಾಲಪಟ್ಟಿಕಾ ಧಗದ್ಧಗಜ್ಜ್ವಲತ್ · ತ್ರಿಲೋಚನ ಕಲಾಶಿಲ್ಪಿ ತಾಂಡವ",
        titleEn: "7. Three-Eyed Cosmic Artist & Fierce Flame Tandava",
        attrKn:
          "ಧಗ-ಧಗನೆ ಉರಿಯುವ ಹಣೆಯ ಅಗ್ನಿ · ಪಾರ್ವತೀ ಪ್ರಿಯ ಏಕೈಕ ವಿಶ್ವಶಿಲ್ಪಿ ಮುಕ್ಕಣ್ಣ ತಾಂಡವ ಶಿವ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[8] || SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೮. ನವೀನಮೇಘಮಂಡಲೀ ನೀಲಕಂಠ · ಜಗದ್ಧುರಂಧರ ಗಂಗಾಧರ ತಾಂಡವ",
        titleEn: "8. Nilakantha Bearer of the Universe & Celestial Ganga",
        attrKn:
          "ಹೊಸ ಮೋಡಗಳಂತೆ ಶ್ಯಾಮಲವಾದ ನೀಲಕಂಠ · ದೇವಗಂಗೆ ಮತ್ತು ಚಂದ್ರಕಲೆ ಧರಿಸಿದ ಜಗದ್ಧುರಂಧರ ತಾಂಡವ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[3] || SHIVA_TANDAVA_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೯. ಪ್ರಫುಲ್ಲನೀಲಪಂಕಜ ಕಂಧರ · ಸ್ಮರಚ್ಛಿದಂ ಪುರಚ್ಛಿದಂ ಅಂತಕಚ್ಛಿದಂ ತಾಂಡವ",
        titleEn: "9. Conqueror of Tripura, Kama, Gajasura, Andhaka & Yama",
        attrKn:
          "ನೀಲಕಮಲ ಕಾಂತಿಯ ಕಂಠ · ಮನ್ಮಥ, ತ್ರಿಪುರ, ಭವಬಂಧನ, ದಕ್ಷಯಜ್ಞ, ಗಜಾಸುರ, ಅಂಧಕಾಸುರ ಮತ್ತು ಕಾಲನ ಸಂಹಾರಕ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[7] || SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೧೦. ಸರ್ವಮಂಗಳಾ ಕಲಾಕದಂಬ ಮಂಜರೀ · ಸ್ಮರಾಂತಕಂ ಪುರಾಂತಕಂ ಅಂತಕಾಂತಕಂ ತಾಂಡವ",
        titleEn: "10. Antakantaka Supreme Destroyer of Death & Savorer of Grace",
        attrKn:
          "ಸರ್ವಮಂಗಳೆ ಪಾರ್ವತಿಯ ಕಲಾಮಂಜರಿಯ ಮಕರಂದ ಸವಿಯುವ ದುಂಬಿ · ಸ್ಮರಾಂತಕ, ಪುರಾಂತಕ, ಅಂತಕಾಂತಕ ಮಹಾದೇವ",
        img: TRIDEVI_SHIVA_SHAKTI_B64 || SHIVA_TANDAVA_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೧೧. ಧಿಮಿದ್ಧಿಮಿದ್ಧಿಮಿ ಧ್ವನನ್ಮೃದಂಗ ತುಂಗಮಂಗಳ · ಪ್ರಚಂಡ ತಾಂಡವಃ ಶಿವಃ",
        titleEn: "11. Prachanda Tandava to the 'Dhimi-Dhimi-Dhimi' Rhythm of Mridanga Drums",
        attrKn:
          "ನಂದಿ ಮತ್ತು ಪ್ರಮಥ ಗಣಗಳ 'ಧಿಮಿ-ಧಿಮಿ-ಧಿಮಿ' ಮೃದಂಗ ನಾದದ ತಾಳಕ್ಕೆ ಪ್ರಚಂಡ ತಾಂಡವವಾಡುವ ಶಿವನಿಗೆ ಜಯವಾಗಲಿ!",
        img: SHIVA_TANDAVA_PORTRAITS_B64[4] || SHIVA_TANDAVA_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೧೨. ಸಮತ್ವ ಯೋಗ ಸದಾಶಿವ ತಾಂಡವ ದರ್ಶನ",
        titleEn: "12. Equanimity in Sadashiva Tandava Meditation",
        attrKn:
          "ಕಲ್ಲು-ಹಾಸಿಗೆ, ಹಾವು-ಮುತ್ತಿನಹಾರ, ರತ್ನ-ಮಣ್ಣು, ಮಿತ್ರ-ಶತ್ರು ಮತ್ತು ಪ್ರಜೆ-ಚಕ್ರವರ್ತಿಯಲ್ಲಿ ಸಮಭಾವದ ಸದಾಶಿವ ಭಜನೆ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[10] || SHIVA_TANDAVA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೧೩. ಗಂಗಾತೀರ ನಿಕುಂಜ ಕೋಟರೇ 'ಶಿವೇತಿ' ಮಂತ್ರ ಜಪ ತಾಂಡವ ದರ್ಶನ",
        titleEn: "13. Eternal Bliss Chanting 'Shiva' Beside the Celestial Ganga",
        attrKn:
          "ಗಂಗಾತೀರದ ಗುಹೆಯಲ್ಲಿ ಕೈಮುಗಿದು ಭ್ರೂಮಧ್ಯದಲ್ಲಿ ದೃಷ್ಟಿ ನೆಟ್ಟು 'ಶಿವ' ಮಂತ್ರೋಚ್ಚಾರಣೆಯ ಪರಮಾನಂದ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[13] || SHIVA_TANDAVA_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೧೪. ಉತ್ತಮೋತ್ತಮ ಶಿವತಾಂಡವ ಸ್ತವ ಸ್ಮರಣೆ · ಸುಶಂಕರ ಚಿಂತನ",
        titleEn: "14. Supreme Purity & Devotion to Guru Shankara",
        attrKn:
          "ಶಿವತಾಂಡವ ಸ್ತೋತ್ರದ ನಿತ್ಯ ಪಠಣದಿಂದ ಚಿತ್ತಶುದ್ಧಿ, ಗುರುಭಕ್ತಿ ಮತ್ತು ಅಜ್ಞಾನ ಮೋಹ ನಿವಾರಣೆ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[12] || SHIVA_TANDAVA_PORTRAITS_B64[15] || shivaImg,
      },
      {
        titleKn: "೧೫. ಪೂಜಾವಸಾನ ಸಮಯೇ ದಶವಕ್ತ್ರಗೀತಂ · ರಾವಣ ವೀಣಾ ಶಿವತಾಂಡವ ಫಲಶ್ರುತಿ",
        titleEn: "15. Pradosha Recitation of Ravana's Hymn Bestowing Enduring Prosperity",
        attrKn:
          "ಪ್ರದೋಷ ಕಾಲದಲ್ಲಿ ದಶಕಂಠ ರಾವಣ ಗಾನಮಾಡಿದ ಶಿವತಾಂಡವ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಸ್ಥಿರ ಮಹಾಲಕ್ಷ್ಮೀ ಮತ್ತು ಶಂಭು ಕೃಪೆ",
        img: SHIVA_TANDAVA_PORTRAITS_B64[5] || SHIVA_TANDAVA_PORTRAITS_B64[2] || shivaImg,
      },
    ];
    const td =
      tandavaStanzaMeta[stanzaIndex] ||
      tandavaStanzaMeta[stanzaIndex % tandavaStanzaMeta.length];

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {td.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {td.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={td.img}
            alt={td.titleEn}
            titleKn={td.titleKn}
            subtitleKn={td.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200/95 font-medium leading-snug">
            {td.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 3D. Sri Gayatri Stuti (Tab #19 — All 29 Stanzas Individually Mapped by Stanza Meaning)
  if (mantraId === "sri-gayatri-stuti") {
    const getGayatriStutiVisual = (idx: number) => {
      const s = GAYATRI_STUTI_STANZA_IMAGES_B64;
      const stanzaMap: { titleKn: string; titleEn: string; attrKn: string; img: string }[] = [
        // 1
        {
          titleKn: "ಶ್ಲೋಕ #೧ · ನಾರದ-ನಾರಾಯಣ ಸಂವಾದ — ಗಾಯತ್ರೀ ಸ್ತೋತ್ರ ಉಪದೇಶ",
          titleEn: "Stanza #1 · Sage Narada Requests Lord Narayana for the Gayatri Stuti",
          attrKn: "ಭಕ್ತಾನುಕಂಪಿನ್ ಸರ್ವಜ್ಞ ಹೃದಯಂ ಪಾಪನಾಶನಮ್ | ಗಾಯತ್ರ್ಯಾಃ ಕಥಿತಂ ತಸ್ಮಾದ್ ಗಾಯತ್ರ್ಯಾಃ ಸ್ತೋತ್ರಮಿದಂ",
          img: s.s01,
        },
        // 2
        {
          titleKn: "ಶ್ಲೋಕ #೨ · ಆದಿಶಕ್ತಿ ಜಗನ್ಮಾತಾ ಶ್ರೀ ಸಂಧ್ಯಾ ಅಂಬಿಕಾ",
          titleEn: "Stanza #2 · Primordial All-Pervading Mother Sri Sandhya Ambika",
          attrKn: "ಆದಿಶಕ್ತೇ ಜಗನ್ಮಾತರ್ಭಕ್ತಾನುಗ್ರಹಕಾರಿಣೀ | ಸರ್ವತ್ರ ವ್ಯಾಪಿಕೇಽನಂತೇ ಶ್ರೀ ಸಂಧ್ಯೇ ತೇ ನಮೋ ಅಂಬಿಕೇ",
          img: s.s02,
        },
        // 3
        {
          titleKn: "ಶ್ಲೋಕ #೩ · ಬ್ರಾಹ್ಮೀ (ರಕ್ತಾ) · ವೈಷ್ಣವೀ (ಶ್ವೇತಾ) · ರೌದ್ರೀ (ಸಿತೇತರಾ)",
          titleEn: "Stanza #3 · Sandhya, Gayatri, Savitri & Saraswati in Red, White & Dark Hues",
          attrKn: "ತ್ವಮೇವ ಸಂಧ್ಯಾ ಗಾಯತ್ರೀ ಸಾವಿತ್ರೀ ಚ ಸರಸ್ವತೀ | ಬ್ರಾಹ್ಮೀ ಚ ವೈಷ್ಣವೀ ರೌದ್ರೀ ರಕ್ತಾ ಶ್ವೇತಾ ಸಿತೇತರಾ",
          img: s.s03,
        },
        // 4
        {
          titleKn: "ಶ್ಲೋಕ #೪ · ತ್ರಿಕಾಲ ಸಂಧ್ಯಾ — ಪ್ರಾತರ್ಬಾಲಾ · ಮಧ್ಯಾಹ್ನ ಯೌವನಸ್ಥಾ · ಸಾಯಂ ವೃದ್ಧಾ",
          titleEn: "Stanza #4 · Meditated by Sages as Bala at Dawn, Youth at Noon & Elder at Dusk",
          attrKn: "ಪ್ರಾತರ್ಬಾಲಾ ಚ ಮಧ್ಯಾಹ್ನೇ ಯೌವನಸ್ಥಾ ಭವೇತ್ಪುನಃ | ವೃದ್ಧಾ ಸಾಯಂ ಭಗವತೀ ಚಿಂತ್ಯತೇ ಮುನಿಭಿಸ್ಸದಾ",
          img: s.s04,
        },
        // 5
        {
          titleKn: "ಶ್ಲೋಕ #೫ · ಹಂಸವಾಹಿನಿ · ಗರುಡಾರೂಢ · ವೃಷಭವಾಹಿನಿ ಋಗ್ವೇದಾಧ್ಯಾಯಿನೀ",
          titleEn: "Stanza #5 · With Swan, Garuda & Bull Studying the Rigveda on Earth",
          attrKn: "ಹಂಸಸ್ಥಾ ಗರುಡಾರೂಢಾ ತಥಾ ವೃಷಭವಾಹನೀ | ಋಗ್ವೇದಾಧ್ಯಾಯಿನೀ ಭೂಮೌ ದೃಶ್ಯತೇ ಯಾ ತಪಸ್ವಿಭಿಃ",
          img: s.s05,
        },
        // 6
        {
          titleKn: "ಶ್ಲೋಕ #೬ · ಅಂತರಿಕ್ಷೇ ಯಜುರ್ವೇದ ಪಠಣ ಹಾಗೂ ಸಾಮವೇದ ಗಾನ",
          titleEn: "Stanza #6 · Resplendent in Mid-Sky Reciting Yajurveda & Singing Samaveda",
          attrKn: "ಯಜುರ್ವೇದಂ ಪಠಂತೀ ಚ ಅಂತರಿಕ್ಷೇ ವಿರಾಜಿತೇ | ಸಾ ಸಾಮಗಾಪಿ ಸರ್ವೇಷು ಭ್ರಾಮ್ಯಮಾಣಾ ತಥಾ ಭುವಿ",
          img: s.s06,
        },
        // 7
        {
          titleKn: "ಶ್ಲೋಕ #೭ · ರುದ್ರಲೋಕ · ವಿಷ್ಣುಲೋಕ · ಬ್ರಹ್ಮಲೋಕಗಳಲ್ಲಿ ನೆಲೆಸಿದ ಅನುಗ್ರಹಕಾರಿಣಿ",
          titleEn: "Stanza #7 · Dwelling Across Rudraloka, Vishnuloka & Brahmaloka Blessing Mortals",
          attrKn: "ರುದ್ರಲೋಕಂ ಗತಾ ತ್ವಂ ಹಿ ವಿಷ್ಣುಲೋಕನಿವಾಸಿನೀ | ತ್ವಮೇವ ಬ್ರಹ್ಮಣೋ ಲೋಕೇ ಮರ್ತ್ಯಾನುಗ್ರಹಕಾರಿಣೀ",
          img: s.s07,
        },
        // 8
        {
          titleKn: "ಶ್ಲೋಕ #೮ · ಸಪ್ತರ್ಷಿಪ್ರೀತಿ ಜನನೀ · ಶಿವ-ಶಕ್ತಿ ಕೃಪಾಸಮುದ್ಭವಾ ಯೋಗಮಾಯಾ",
          titleEn: "Stanza #8 · Beloved Mother of the Seven Sages Born of Shiva-Shakti Grace",
          attrKn: "ಸಪ್ತರ್ಷಿಪ್ರೀತಿ ಜನನೀ ಮಾಯಾ ಬಹುವರಪ್ರದಾ | ಶಿವಯೋಃ ಕರನೇತ್ರೋತ್ಥಾ ಹ್ಯಶ್ರುಸ್ವೇದಸಮುದ್ಭವಾ",
          img: s.s08,
        },
        // 9
        {
          titleKn: "ಶ್ಲೋಕ #೯ · ಆನಂದಜನನೀ ದುರ್ಗಾ — ದಶವಿಧ ವರೇಣ್ಯಾ ವರದಾ ವರಿಷ್ಠಾ ವರವರ್ಣಿನೀ",
          titleEn: "Stanza #9 · Mother of Bliss Durga Praised in Ten Sacred Epithets",
          attrKn: "ಆನಂದಜನನೀ ದುರ್ಗಾ ದಶಧಾ ಪರಿಪಠ್ಯತೇ | ವರೇಣ್ಯಾ ವರದಾ ಚೈವ ವರಿಷ್ಠಾ ವರವರ್ಣಿನೀ",
          img: s.s09,
        },
        // 10
        {
          titleKn: "ಶ್ಲೋಕ #೧೦ · ಗರಿಷ್ಠಾ · ವಾರಾಹೀ · ವರಾರೋಹಾ · ನೀಲಗಂಗಾ ಭೋಗಮೋಕ್ಷದಾ ಸಂಧ್ಯಾ",
          titleEn: "Stanza #10 · Garishtha, Varahi & Celestial Blue Nilaganga Granting Bhoga & Moksha",
          attrKn: "ಗರಿಷ್ಠಾ ಚ ವರಾಹೀ ಚ ವರಾರೋಹಾ ಚ ಸಪ್ತಮೀ | ನೀಲಗಂಗಾ ತಥಾ ಸಂಧ್ಯಾ ಸರ್ವದಾ ಭೋಗಮೋಕ್ಷದಾ",
          img: s.s10,
        },
        // 11
        {
          titleKn: "ಶ್ಲೋಕ #೧೧ · ಭೂಲೋಕದಲ್ಲಿ ಭಾಗೀರಥೀ · ಪಾತಾಳದಲ್ಲಿ ಭೋಗವತೀ · ತ್ರಿಲೋಕವಾಸಿನೀ",
          titleEn: "Stanza #11 · Bhagirathi on Earth, Mandakini in Heaven & Bhogavati in Patala",
          attrKn: "ಭಾಗೀರಥೀ ಮರ್ತ್ಯಲೋಕೇ ಪಾತಾಳೇ ಭೋಗವತ್ಯಪಿ | ತ್ರಿಲೋಕವಾಸಿನೀ ದೇವೀ ಸ್ಥಾನತ್ರಯನಿವಾಸಿನೀ",
          img: s.s11,
        },
        // 12
        {
          titleKn: "ಶ್ಲೋಕ #೧೨ · ಭೂರ್ಲೋಕ ಧರಿತ್ರೀ · ಭುವರ್ಲೋಕ ವಾಯುಶಕ್ತಿ · ಸ್ವರ್ಲೋಕ ತೇಜೋನಿಧಿ",
          titleEn: "Stanza #12 · Mother Earth in Bhurloka, Prana-Vayu in Bhuvarloka & Radiance in Swarloka",
          attrKn: "ಭೂರ್ಲೋಕಸ್ಥಾ ತ್ವಮೇವಾಽಸಿ ಧರಿತ್ರೀ ಲೋಕಾಧಾರಿಣೀ | ಭುವೋ ಲೋಕೇ ವಾಯುಶಕ್ತಿಃ ಸ್ವರ್ಲೋಕೇ ತೇಜಸಾಂ ನಿಧಿಃ",
          img: s.s12,
        },
        // 13
        {
          titleKn: "ಶ್ಲೋಕ #೧೩ · ಮಹರ್ಲೋಕ ಮಹಾಸಿದ್ಧಿ · ಜನಲೋಕ ಜನನಿ · ತಪೋಲೋಕ ತಪಸ್ವಿನಿ · ಸತ್ಯವಾಕ್",
          titleEn: "Stanza #13 · Mahasiddhi, Universal Mother, Tapasvini & Truth-Speech in Satyaloka",
          attrKn: "ಮಹರ್ಲೋಕೇ ಮಹಾಸಿದ್ಧಿರ್ಜನಲೋಕೇ ಜನನ್ಯಪಿ | ತಪಸ್ವಿನೀ ತಪೋಲೋಕೇ ಸತ್ಯಲೋಕೇ ತು ಸತ್ಯವಾಕ್",
          img: s.s13,
        },
        // 14
        {
          titleKn: "ಶ್ಲೋಕ #೧೪ · ವಿಷ್ಣುಲೋಕ ಕಮಲಾ · ಬ್ರಹ್ಮಲೋಕ ಗಾಯತ್ರೀ · ರುದ್ರಲೋಕ ಅರ್ಧಾಂಗಿ ಗೌರೀ",
          titleEn: "Stanza #14 · Kamala with Vishnu, Gayatri with Brahma & Gouri as Harardhanga",
          attrKn: "ಕಮಲಾ ವಿಷ್ಣುಲೋಕೇ ಚ ಗಾಯತ್ರೀ ಬ್ರಹ್ಮಲೋಕಗಾ | ರುದ್ರಲೋಕೇ ಸ್ಥಿತಾ ಗೌರೀ ಹರಾರ್ಧಾಂಗ ನಿವಾಸಿನೀ",
          img: s.s14,
        },
        // 15
        {
          titleKn: "ಶ್ಲೋಕ #೧೫ · ಮಹತ್ತತ್ತ್ವ · ಮೂಲಪ್ರಕೃತಿ · ತ್ರಿಗುಣ ಸಾಮ್ಯಾವಸ್ಥಾ ಶಬಲ ಬ್ರಹ್ಮರೂಪಿಣೀ",
          titleEn: "Stanza #15 · Mula Prakriti, Triguna Equilibrium & Shabala Brahman",
          attrKn: "ಅಹಮೇವ ಮಹತಶ್ಚೈವ ಪ್ರಕೃತಿಸ್ತ್ವಂ ಹಿ ಗೀಯಸೇ | ಸಾಮ್ಯಾವಸ್ಥಾತ್ಮಿಕಾ ತ್ವಂ ಹಿ ಶಬಲ ಬ್ರಹ್ಮರೂಪಿಣೀ",
          img: s.s15,
        },
        // 16
        {
          titleKn: "ಶ್ಲೋಕ #೧೬ · ಪರಾ-ಅಪರಾ ಪರಮಾ ಶಕ್ತಿ — ಇಚ್ಛಾ · ಕ್ರಿಯಾ · ಜ್ಞಾನ ತ್ರಿಶಕ್ತಿದಾ",
          titleEn: "Stanza #16 · Supreme Para-Shakti Bestowing Iccha, Kriya & Jnana Shakti",
          attrKn: "ತತಃ ಪರಾಽಪರಾಶಕ್ತಿ ಪರಮಾ ತ್ವಂ ಹಿ ಗೀಯಸೇ | ಇಚ್ಛಾಶಕ್ತಿ ಕ್ರಿಯಾಶಕ್ತಿಃ ಜ್ಞಾನಶಕ್ತಿಃ ತ್ರಿಶಕ್ತಿದಾ",
          img: s.s16,
        },
        // 17
        {
          titleKn: "ಶ್ಲೋಕ #೧೭ · ಗಂಗಾ · ಯಮುನಾ · ವಿಪಾಶಾ · ಸರಸ್ವತೀ · ಸಿಂಧು · ನರ್ಮದಾ ನದೀರೂಪಿಣೀ",
          titleEn: "Stanza #17 · Sacred Rivers Ganga, Yamuna, Saraswati, Sindhu & Narmada",
          attrKn: "ಗಂಗಾ ಚ ಯಮುನಾ ಚೈವ ವಿಪಾಶಾ ಚ ಸರಸ್ವತೀ | ಸರಯೂರ್ದೇವಿಕಾ ಸಿಂಧುರ್ನರ್ಮದೇರಾವತೀ ತಥಾ",
          img: s.s17,
        },
        // 18
        {
          titleKn: "ಶ್ಲೋಕ #೧೮ · ಗೋದಾವರೀ · ಶತದ್ರು · ಕಾವೇರೀ · ಚಂದ್ರಭಾಗಾ · ವಿತಸ್ತಾ ಪವಿತ್ರ ನದಿಗಳು",
          titleEn: "Stanza #18 · Sacred Streams Godavari, Shatadru, Kaveri, Chandrabhaga & Vitasta",
          attrKn: "ಗೋದಾವರೀ ಶತದ್ರುಶ್ಚ ಕಾವೇರೀ ದೇವಲೋಕಗಾ | ಕೌಶಿಕೀ ಚಂದ್ರಭಾಗಾ ಚ ವಿತಸ್ತಾ ಚ ಸರಸ್ವತೀ",
          img: GAYATRI_STUTI_PORTRAITS_B64[4] || s.s17,
        },
        // 19
        {
          titleKn: "ಶ್ಲೋಕ #೧೯ · ಗಂಡಕೀ · ತಪಿನೀ ಹಾಗೂ ಯೋಗದೇಹದ ಇಡಾ-ಪಿಂಗಳಾ-ಸುಷುಮ್ನಾ ನಾಡಿಗಳು",
          titleEn: "Stanza #19 · Subtle Energy Channels Ida, Pingala & Central Sushumna Nadi",
          attrKn: "ಗಂಡಕೀ ತಪಿನೀ ತೋಯಾ ಗೋಮತೀ ವೇತ್ರವತ್ಯಪಿ | ಇಡಾ ಚ ಪಿಂಗಳಾ ಚೈವ ಸುಷುಮ್ನಾ ಚ ತೃತೀಯಕಾ",
          img: s.s19,
        },
        // 20
        {
          titleKn: "ಶ್ಲೋಕ #೨೦ · ಗಾಂಧಾರೀ · ಹಸ್ತಿಜಿಹ್ವಾ · ಅಲಂಬುಷಾ · ಕುಹೂ · ಶಂಖಿನೀ ಪ್ರಾಣವಾಹಿನೀ",
          titleEn: "Stanza #20 · Ten Subtle Pranavahini Nadis Animating the Meditating Body",
          attrKn: "ಗಾಂಧಾರೀ ಹಸ್ತಿಜಿಹ್ವಾ ಚ ಪೂಷಾಪೂಷಾ ತಥೈವ ಚ | ಅಲಂಬುಷಾ ಕುಹೂಶ್ಚೈವ ಶಂಖಿನೀ ಪ್ರಾಣವಾಹಿನೀ",
          img: GAYATRI_STUTI_PORTRAITS_B64[3] || s.s19,
        },
        // 21
        {
          titleKn: "ಶ್ಲೋಕ #೨೧ · ಹೃತ್ಪದ್ಮಸ್ಥಾ ಪ್ರಾಣಶಕ್ತಿ ಮತ್ತು ಕಂಠಸ್ಥಾ ಸ್ವಪ್ನನಾಯಿಕಾ",
          titleEn: "Stanza #21 · Dwelling in the Heart-Lotus as Prana-Shakti & in Throat Center",
          attrKn: "ನಾಡೀ ಚ ತ್ವಂ ಶರೀರಸ್ಥಾ ಗೀಯಸೇ ಪ್ರಾಕ್ತನೈರ್ಬುಧೈಃ | ಹೃತ್ಪದ್ಮಸ್ಥಾ ಪ್ರಾಣಶಕ್ತಿಃ ಕಂಠಸ್ಥಾ ಸ್ವಪ್ನನಾಯಿಕಾ",
          img: s.s21,
        },
        // 22
        {
          titleKn: "ಶ್ಲೋಕ #೨೨ · ತಾಲುಸ್ಥಾ · ಬಿಂದುಮಾಲಿನೀ · ಮೂಲಾಧಾರ ಕುಂಡಲಿನೀ ಶಕ್ತಿ",
          titleEn: "Stanza #22 · Bindumalini & Coiled Kundalini Rising from Muladhara to Crown",
          attrKn: "ತಾಲುಸ್ಥಾ ತ್ವಂ ಸದಾಧಾರ ಬಿಂದುಸ್ಥಾ ಬಿಂದುಮಾಲಿನೀ | ಮೂಲೇ ತು ಕುಂಡಲೀ ಶಕ್ತಿಃ ವ್ಯಾಪಿನೀ ಕೇಶಮೂಲಗಾ",
          img: s.s22,
        },
        // 23
        {
          titleKn: "ಶ್ಲೋಕ #೨೩ · ಶಿಖಾಮಧ್ಯಾಸನಾ ಮತ್ತು ಶಿಖಾಗ್ರದಲ್ಲಿ ಮನೋನ್ಮನೀ — ಜಗತೀತ್ರಯ ರೂಪಿಣೀ",
          titleEn: "Stanza #23 · Seated in the Crown Flame as Manonmani Encompassing the Three Worlds",
          attrKn: "ಶಿಖಾಮಧ್ಯಾಸನಾ ತ್ವಂ ಹಿ ಶಿಖಾಗ್ರೇ ತು ಮನೋನ್ಮನೀ | ಕಿಮನ್ಯದ್ಬಹುನೋಕ್ತೇನ ಯತ್ಕಿಂಚಿಜ್ಜಗತೀತ್ರಯೇ",
          img: GAYATRI_STUTI_PORTRAITS_B64[2] || s.s22,
        },
        // 24
        {
          titleKn: "ಶ್ಲೋಕ #೨೪ · ಸರ್ವವ್ಯಾಪಿನೀ ಶ್ರೀ ಸಂಧ್ಯಾ ಮಹಾದೇವಿ — ಬಹುಪುಣ್ಯದ ಸಂಧ್ಯಾ ಸ್ತುತಿ",
          titleEn: "Stanza #24 · All That Is, Is You Alone O Mahadevi Sandhya",
          attrKn: "ತತ್ಸರ್ವೇ ತ್ವಂ ಮಹಾದೇವಿ ಶ್ರಿಯೇ ಸಂಧ್ಯೇ ನಮೋಸ್ತುತೇ | ಇತೀದಂ ಕೀರ್ತಿತಂ ಸ್ತೋತ್ರಂ ಸಂಧ್ಯಾಯಾಂ ಬಹುಪುಣ್ಯದಮ್",
          img: s.s25,
        },
        // 25
        {
          titleKn: "ಶ್ಲೋಕ #೨೫ · ಸಂಧ್ಯಾಕಾಲ ಏಕಾಗ್ರ ಪಠಣದಿಂದ ಮಹಾಪಾಪ ನಾಶ ಮತ್ತು ಮಹಾಸಿದ್ಧಿ ಪ್ರಾಪ್ತಿ",
          titleEn: "Stanza #25 · Focused Sandhya Recitation Destroys Sins & Grants Mahasiddhi",
          attrKn: "ಮಹಾಪಾಪಪ್ರಶಮನಂ ಮಹಾಸಿದ್ಧಿ ವಿಧಾಯಕಮ್ | ಯ ಇದಂ ಕೀರ್ತಯೇತ್ ಸ್ತೋತ್ರಂ ಸಂಧ್ಯಾಕಾಲೇ ಸಮಾಹಿತಃ",
          img: GAYATRI_STUTI_PORTRAITS_B64[1] || s.s25,
        },
        // 26
        {
          titleKn: "ಶ್ಲೋಕ #೨೬ · ಸತ್ಪುತ್ರ · ಧನ-ಸಮೃದ್ಧಿ · ಸರ್ವತೀರ್ಥ-ತಪೋ-ದಾನ-ಯಜ್ಞ ಫಲ ಪ್ರಾಪ್ತಿ",
          titleEn: "Stanza #26 · Blesses Progeny, Wealth & Fruits of All Pilgrimages & Yajnas",
          attrKn: "ಅಪುತ್ರಃ ಪ್ರಾಪ್ನುಯಾತ್ ಪುತ್ರಂ ಧನಾರ್ಥೀ ಧನಮಾಪ್ನುಯಾತ್ | ಸರ್ವತೀರ್ಥತಪೋದಾನಯಜ್ಞಯೋಗಫಲಂ ಲಭೇತ್",
          img: GAYATRI_STUTI_PORTRAITS_B64[5] || s.s25,
        },
        // 27
        {
          titleKn: "ಶ್ಲೋಕ #೨೭ · ಸ್ನಾನಕಾಲ ಪಠಣ ಫಲಶ್ರುತಿ — ದೀರ್ಘಾಯುಷ್ಯ ಸುಖಭೋಗ ಮತ್ತು ಅಂತ್ಯೇ ಮೋಕ್ಷ",
          titleEn: "Stanza #27 · Reciting During Sacred Bath Grants Fulfillment & Final Liberation",
          attrKn: "ಭೋಗಾನ್ ಭುಂಕ್ತ್ವಾ ಚಿರಂ ಕಾಲಮಂತೇ ಮೋಕ್ಷಮವಾಪ್ನುಯಾತ್ | ತಪಸ್ವಿಭಿಃ ಕೃತಂ ಸ್ತೋತ್ರಂ ಸ್ನಾನಕಾಲೇ ತು ಯಃ ಪಠೇತ್",
          img: s.s25,
        },
        // 28
        {
          titleKn: "ಶ್ಲೋಕ #೨೮ · ಯಾವುದೇ ಜಲದಲ್ಲಿ ಮಿಂದರೂ ತ್ರಿವೇಣೀ ಸಂಧ್ಯಾ-ಸ್ನಾನದ ಪೂರ್ಣ ಪುಣ್ಯಫಲ",
          titleEn: "Stanza #28 · Meritorious Bath in Sacred Waters at Sandhya Twilight",
          attrKn: "ಯತ್ರ ಯತ್ರ ಜಲೇ ಮಗ್ನಃ ಸಂಧ್ಯಾಮಜ್ಜನಜಂ ಫಲಮ್ | ಲಭತೇ ನಾತ್ರ ಸಂದೇಹಃ ಸತ್ಯಂ ಸತ್ಯಂ ತು ನಾರದ",
          img: GAYATRI_STUTI_PORTRAITS_B64[0] || s.s17,
        },
        // 29
        {
          titleKn: "ಶ್ಲೋಕ #೨೯ · ಅಮೃತ ಸದೃಶ ನಾರದ-ನಾರಾಯಣ ಸಂವಾದ ಗಾಯತ್ರೀ ಸ್ತುತಿ ಸಂಪೂರ್ಣಂ",
          titleEn: "Stanza #29 · Devoted Listening Frees From All Sins — Celestial Nectar of Gayatri Stuti",
          attrKn: "ಶೃಣುಯಾದ್ಯೋಪಿ ತದ್ಭಕ್ತ್ಯಾ ಸ ತು ಪಾಪಾತ್ ಪ್ರಮುಚ್ಯತೇ | ಪೀಯೂಷಸದೃಶಂ ವಾಕ್ಯಂ ಸಂಧ್ಯೋಕ್ತಂ ನಾರದೇರಿತಮ್",
          img: s.s01,
        },
      ];
      return stanzaMap[idx] || stanzaMap[idx % stanzaMap.length];
    };

    const gs = getGayatriStutiVisual(stanzaIndex);
    return (
      <div className="w-full bg-[#1C1410] text-white overflow-hidden flex flex-col">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {gs.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {gs.titleEn}
          </span>
        </div>
        <div className="w-full overflow-hidden">
          <StanzaCardImgBox
            src={gs.img}
            alt={gs.titleEn}
            titleKn={gs.titleKn}
            subtitleKn={gs.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200/95 font-medium leading-snug">
            {gs.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 3E. All-Deity Gayatri Mantras (Tab #10 — 13 Stanzas): Show the Specific Deity for Each Gayatri Mantra
  if (mantraId === "all-deity-gayatri-mantras") {
    const deityGayatriList = [
      {
        titleKn: "೧. ಶ್ರೀ ಗಣೇಶ ಗಾಯತ್ರೀ — ಏಕದಂತ ವಕ್ರತುಂಡ ಮಹಾಗಣಪತಿ",
        titleEn: "1. Ganesha Gayatri — Lord Ekadanta Vakratunda",
        attrKn: "ಏಕದಂತಾಯ ವಿದ್ಮಹೇ ವಕ್ರತುಂಡಾಯ ಧೀಮಹಿ ತನ್ನೋ ದಂತಿಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza1_26158f91.png",
      },
      {
        titleKn: "೨. ಶ್ರೀ ರುದ್ರ ಗಾಯತ್ರೀ — ಭಗವಾನ್ ತತ್ಪುರುಷ ಮಹಾದೇವ",
        titleEn: "2. Rudra Gayatri — Tatpurusha & Shivapriya Uma",
        attrKn: "ತತ್ಪುರುಷಾಯ ವಿದ್ಮಹೇ ಶಿವಪ್ರಿಯಾಯೈ ಧೀಮಹಿ ತನ್ನೋ ಉಮಾ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza2_5e585981.png",
      },
      {
        titleKn: "೩. ಶ್ರೀ ಪಾರ್ವತೀ (ಗಿರಿಜಾ) ಗಾಯತ್ರೀ — ಗಿರಿಜಾ ಮಹಾದೇವ",
        titleEn: "3. Parvati Gayatri — Goddess Girija & Mahadeva",
        attrKn: "ಗಿರಿಜಾಯೈ ವಿದ್ಮಹೇ ಮಹಾದೇವಾಯ ಧೀಮಹಿ ತನ್ನೋ ರುದ್ರಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza3_9a88c429.png",
      },
      {
        titleKn: "೪. ಶ್ರೀ ದುರ್ಗಾ (ಕಾತ್ಯಾಯನೀ) ಗಾಯತ್ರೀ — ಕನ್ಯಾಕುಮಾರಿ ದುರ್ಗಾದೇವಿ",
        titleEn: "4. Durga Gayatri — Goddess Katyayani Kanyakumari",
        attrKn: "ಕಾತ್ಯಾಯನಾಯ ವಿದ್ಮಹೇ ಕನ್ಯಾಕುಮಾರೀ ಧೀಮಹಿ ತನ್ನೋ ದುರ್ಗೀ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza4_fbcc17f4.png",
      },
      {
        titleKn: "೫. ಶ್ರೀ ದೇವೀ ಗಾಯತ್ರೀ — ಇಷ್ಟ ಕಾಮ್ಯಾರ್ಥ ಜ್ಞಾನವೈರಾಗ್ಯ ಶಕ್ತಿ",
        titleEn: "5. Devi Gayatri — Ishta Kamyartha & Jnana-Vairagya Shakti",
        attrKn: "ಇಷ್ಟ ಕಾಮ್ಯಾರ್ಥ ಶಕ್ತಿಂ ಚ ವಿದ್ಮಹೇ ಜ್ಞಾನವೈರಾಗ್ಯಸಿದ್ಧಿಂ ಚ ಧೀಮಹಿ ತನ್ನೋ ದೇವೀ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza5_07d6813a.png",
      },
      {
        titleKn: "೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ — ವಿಷ್ಣುಪತ್ನೀ ಮಹಾಲಕ್ಷ್ಮಿ",
        titleEn: "6. Mahalakshmi Gayatri — Goddess Vishnupatni Lakshmi",
        attrKn: "ಮಹಾಲಕ್ಷ್ಮೀ ಚ ವಿದ್ಮಹೇ ವಿಷ್ಣು ಪತ್ನೀ ಚ ಧೀಮಹಿ ತನ್ನೋ ಲಕ್ಷ್ಮಿಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza6_fd3f90ed.png",
      },
      {
        titleKn: "೭. ಶ್ರೀ ನಾರಾಯಣ ಗಾಯತ್ರೀ — ವಾಸುದೇವ ಮಹಾವಿಷ್ಣು",
        titleEn: "7. Narayana Gayatri — Lord Vasudeva Vishnu",
        attrKn: "ನಾರಾಯಣಾಯ ವಿದ್ಮಹೇ ವಾಸುದೇವಾಯ ಧೀಮಹಿ ತನ್ನೋ ವಿಷ್ಣುಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza7_05933b44.png",
      },
      {
        titleKn: "೮. ಶ್ರೀ ಬ್ರಹ್ಮ ಗಾಯತ್ರೀ (೧) — ಸೃಷ್ಟಿಕರ್ತ ಚತುರ್ಮುಖ ಬ್ರಹ್ಮ",
        titleEn: "8. Brahma Gayatri (1) — Creator Chaturmukha Brahma",
        attrKn: "ಸೃಷ್ಟಿಕರ್ತಾಯ ವಿದ್ಮಹೇ ಚತುರ್ಮುಖಾಯ ಧೀಮಹಿ ತನ್ನೋ ಬ್ರಹ್ಮಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza8_ef22d574.png",
      },
      {
        titleKn: "೯. ಶ್ರೀ ಬ್ರಹ್ಮ ಗಾಯತ್ರೀ (೨) — ವೇದಾತ್ಮನಃ ಹಿರಣ್ಯಗರ್ಭ",
        titleEn: "9. Brahma Gayatri (2) — Veda-Atman Hiranyagarbha",
        attrKn: "ವೇದಾತ್ಮನೇ ವಿದ್ಮಹೇ ಹಿರಣ್ಯಗರ್ಭಾಯ ಧೀಮಹಿ ತನ್ನೋ ಬ್ರಹ್ಮಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza9_87ee22d1.png",
      },
      {
        titleKn: "೧೦. ಶ್ರೀ ಸರಸ್ವತೀ ಗಾಯತ್ರೀ (೧) — ವೀಣಾಧಾರಿಣೀ ವಿದ್ಯಾಪ್ರದಾಯಿನಿ",
        titleEn: "10. Saraswati Gayatri (1) — Veenadharini Saraswati",
        attrKn: "ವೀಣಾಧಾರಿಣ್ಯೈ ವಿದ್ಮಹೇ ವಿದ್ಯಾಪ್ರದಾಯಿನ್ಯೈ ಧೀಮಹಿ ತನ್ನೋ ಸರಸ್ವತೀ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza10_a5afdbab.png",
      },
      {
        titleKn: "೧೧. ಶ್ರೀ ಸರಸ್ವತೀ ಗಾಯತ್ರೀ (೨) — ವಾಗ್ದೇವೀ ಕಾಮರಾಜ ಸ್ವರೂಪಿಣಿ",
        titleEn: "11. Saraswati Gayatri (2) — Goddess Vagdevi Saraswati",
        attrKn: "ವಾಗ್ದೇವ್ಯೈ ಚ ವಿದ್ಮಹೇ ಕಾಮರಾಜಾಯೈ ಧೀಮಹಿ ತನ್ನೋ ದೇವೀ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza11_584f6c3e.png",
      },
      {
        titleKn: "೧೨. ಶ್ರೀ ಚಂದ್ರ ಗಾಯತ್ರೀ — ಕ್ಷೀರಪುತ್ರ ಅಮೃತಮಯ ಚಂದ್ರದೇವ",
        titleEn: "12. Chandra Gayatri — Nectar-Rayed Moon Deity",
        attrKn: "ಕ್ಷೀರಪುತ್ರಾಯ ವಿದ್ಮಹೇ ಅಮೃತತ್ವಾಯ ಧೀಮಹಿ ತನ್ನೋ ಚಂದ್ರಃ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza12_9bfa5d42.png",
      },
      {
        titleKn: "೧೩. ಶ್ರೀ ಅಂಬಿಕಾ (ಪಾರ್ವತಿ) ಗಾಯತ್ರೀ — ಶಿವಪತ್ನೀ ಜಗನ್ಮಾತೆ ಪಾರ್ವತೀ",
        titleEn: "13. Ambika (Parvati) Gayatri — Consort of Shiva",
        attrKn: "ಅಂಬಿಕಾಯೈ ವಿದ್ಮಹೇ ಶಿವಪತ್ನ್ಯೈ ಚ ಧೀಮಹಿ ತನ್ನೋ ಪಾರ್ವತೀ ಪ್ರಚೋದಯಾತ್",
        img: "/assets/aistudio/Tab10_devatha_gayatri__stanza13_8d99990d.png",
      },
    ];
    const dg =
      deityGayatriList[stanzaIndex] ||
      deityGayatriList[stanzaIndex % deityGayatriList.length];

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {dg.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {dg.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={dg.img}
            alt={dg.titleEn}
            titleKn={dg.titleKn}
            subtitleKn={dg.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200/95 font-medium leading-snug">
            {dg.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 3F. Maha Mrityunjaya Stotra (Markandeya — Tab #18) & Concluding Shatangayar Mantra (Stanza #27)
  if (mantraId === "maha-mrityunjaya-stotra-markandeya") {
    // Stanza #27 (index 26) is the concluding Shatangayar Mantra ("ಓಂ ಶತಾಂಗಾಯರ್ ಮಂತ್ರಃ")
    if (stanzaIndex === 26) {
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-gradient-to-r from-[#7C2D12] via-[#9A3412] to-[#431407] border-b border-amber-400/30 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-200 font-serif-sacred">
              ೨೭. ಓಂ ಶತಾಂಗಾಯರ್ ಮಂತ್ರಃ — ಶ್ರೀ ಮಹಾ ಭೈರವ ಮೃತ್ಯುಂಜಯ ವಿಶ್ವೇಶ್ವರ ಕವಚ
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 text-amber-300 font-bold border border-amber-400/30">
              Shatangayar Mrityunjaya Kavacha
            </span>
          </div>

          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src="/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza27_465071d0.png"
              alt="Shatangayar Mantra Maha-Bhairava Mrityunjaya Shiva"
              titleKn="೨೭. ಓಂ ಶತಾಂಗಾಯರ್ ಮಂತ್ರಃ"
              subtitleKn="Shatangayar Mrityunjaya Kavacha"
              variant="landscape"
            />
          </div>

          <div className="p-3 bg-[#1C1613] border-t border-amber-500/30 space-y-1.5 text-[11px]">
            <div className="font-bold text-amber-300 font-serif-sacred">
              ಶತಾಂಗಾಯರ್ ಮಂತ್ರದ ೩ ಪ್ರಮುಖ ಅಂಗಗಳು (Shatangayar Mantra Details):
            </div>
            <div className="text-amber-100">
              <strong>೧. ಷಡ್-ಬೀಜ ಕವಚ:</strong> ಓಂ ಹ್ರೀಂ ಶ್ರೀಂ ಹ್ರೀಂ ಹ್ರೋಂ ಹ್ರೈಂ ಹ್ರಃ
            </div>
            <div className="text-stone-200">
              <strong>೨. ಅಸ್ತ್ರ ಪ್ರಯೋಗ:</strong> ಹನ ಹನ ದಹ ದಹ ಪಚ ಪಚ ಗೃಹಾಣ ಮಾರಯ ಮರ್ದಯ
            </div>
            <div className="text-amber-200">
              <strong>೩. ವಿಶ್ವೇಶ್ವರ ರೂಪ:</strong> ಮಹಾ ಮಹಾ ಭೈರವ ರೂಪೇಣ ಧುನಯ ಕಂಪಯ ವಿಘ್ನಯ ವಿಶ್ವೇಶ್ವರ ಹುಂ ಫಟ್ ಸ್ವಾಹಾ ॥
            </div>
          </div>
        </div>
      );
    }

    // Stanzas 0..25 of Maha Mrityunjaya Stotra: Specific Shiva details explained in each stanza
    const mrityunjayaStanzaMeta: {
      titleKn: string;
      titleEn: string;
      attrKn: string;
      img: string;
    }[] = [
      {
        titleKn: "೧. ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ ಋಷ್ಯಾದಿ ವಿವರ ಮತ್ತು ಅಂಗನ್ಯಾಸ",
        titleEn: "1. Rishi Kahola, Devi Gayatri Chhandas & Sri Mrityunjaya Sadashiva Nyasa",
        attrKn:
          "ಕಹೋಲ ಋಷಿಃ · ಶ್ರೀ ಮೃತ್ಯುಂಜಯ ಸದಾಶಿವೋ ದೇವತಾ · ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ ಸುಗಂಧಿಂ ಪುಷ್ಟಿವರ್ಧನಮ್ ಶ್ಲೋಕ ನ್ಯಾಸ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza1_2be5b89f.png",
      },
      {
        titleKn: "೨. ಅಮೃತ ಮೃತ್ಯುಂಜಯ ಧ್ಯಾನಂ — ಚಂದ್ರಾರ್ಕಾಗ್ನಿ ವಿಲೋಚನ ಅಮೃತಕಲಶ ಅಭಿಷೇಕ ಶಿವ",
        titleEn: "2. Amrita Mrityunjaya Dhyana — Pouring Nectar from Golden Kalashas",
        attrKn:
          "ಅಂಭೋಜಯುಗ್ಮಾಸನಸ್ಥ · ಎರಡು ಕೈಗಳ ಚಿನ್ನದ ಕಲಶಗಳಿಂದ ತನ್ನ ಶಿರಸ್ಸಿಗೆ ಅಮೃತಾಭಿಷೇಕ ಮಾಡಿಕೊಳ್ಳುವ ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ ತ್ರಿನೇತ್ರ ಮೃತ್ಯುಂಜಯ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza2_b9887625.png",
      },
      {
        titleKn: "೩. ರುದ್ರಂ ಪಶುಪತಿಂ ಸ್ಥಾಣುಂ ನೀಲಕಂಠಮುಮಾಪತಿಮ್ — ಪ್ರಣಾಮ ಶ್ಲೋಕ",
        titleEn: "3. Rudra, Pashupati, Sthanu, Nilakantha & Umapati",
        attrKn:
          "ದುಃಖನಿವಾರಕ ರುದ್ರ, ಜೀವರಕ್ಷಕ ಪಶುಪತಿ, ಅಚಲ ಸ್ಥಾಣು, ಹಾಲಾಹಲ ಧರಿಸಿದ ನೀಲಕಂಠ ಮತ್ತು ಉಮಾಪತಿ ಶಿರಸಾ ನಮಾಮಿ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza3_40c47e1c.png",
      },
      {
        titleKn: "೪. ಕಾಲಂ ಕಾಲೇನ ಸಂಭಕ್ಷ್ಯ — ಕಾಲಸಂಹಾರಕ ತ್ರೈಲೋಕ್ಯರಕ್ಷಕ ಸದಾಶಿವ",
        titleEn: "4. Kalasamhara Sadashiva — Devourer of Death & Protector of Three Worlds",
        attrKn:
          "ತನ್ನ ಕಾಲಶಕ್ತಿಯಿಂದ ಮೃತ್ಯುವನ್ನೇ ನುಂಗಿ ಮೂರು ಲೋಕಗಳನ್ನು ರಕ್ಷಿಸುವ ಸದಾಶಿವ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza4_6439763d.png",
      },
      {
        titleKn: "೫. ಮಹಾದೇವಂ ಮಹಾತ್ಮಾನಂ — ವಿರೂಪಾಕ್ಷ ತ್ರಿಲೋಚನ ಪರಮೇಶ್ವರ",
        titleEn: "5. Mahadeva Virupaksha — Three-Eyed Omniscient Lord",
        attrKn:
          "ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿಗಳೆಂಬ ಮೂರು ಕಣ್ಣುಗಳಿಂದ ಕಾಲಾತೀತ ತೇಜಸ್ಸು ಬೀರುವ ವಿರೂಪಾಕ್ಷ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza5_b20f3384.png",
      },
      {
        titleKn: "೬. ವಾಮದೇವಂ ಮಹಾದೇವಂ ಲೋಕನಾಥಂ ಜಗದ್ಗುರುಮ್",
        titleEn: "6. Vamadeva Jagadguru — Compassionate World-Teacher Freeing from Yama's Noose",
        attrKn:
          "ಕಾಲಪಾಶದ ಬಂಧನದಿಂದ ಭಕ್ತರನ್ನು ಬಿಡಿಸುವ ಕರುಣಾಮಯಿ ವಾಮದೇವ ಜಗದ್ಗುರು",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza6_118ebc48.png",
      },
      {
        titleKn: "೭. ಸಂಸಾರಾರ್ಣವ ನಿಸ್ತಾರಕ — ವೃಷಭಧ್ವಜ ಪಶುಪತಿ",
        titleEn: "7. Vrishabhadhwaja — Savior Across the Ocean of Samsara",
        attrKn:
          "ಧರ್ಮಸ್ವರೂಪ ವೃಷಭಧ್ವಜನಾದ ಮತ್ತು ಪಾಪಗಳನ್ನು ದಹಿಸುವ ಮೃತ್ಯುಂಜಯ ಮಹಾದೇವ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza7_fc009cb8.png",
      },
      {
        titleKn: "೮. ಗಂಗಾಧರಂ ಮಹಾದೇವಂ ಸರ್ವಾಭರಣಭೂಷಿತಮ್",
        titleEn: "8. Gangadhara — Bearer of Celestial Ganga & Divine Ornaments",
        attrKn:
          "ಜಟಾಮಂಡಲದಲ್ಲಿ ಪವಿತ್ರ ಗಂಗೆಯನ್ನು ಧರಿಸಿ ಸಕಲ ದೈವೀ ಆಭರಣಗಳಿಂದ ಶೋಭಿಸುವ ಶಂಕರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza8_0ffd7b36.png",
      },
      {
        titleKn: "೯. ಆನಂದಮಯ ಅಜರ-ಅಮರ ಪರಮಾತ್ಮ ಶಿವ",
        titleEn: "9. Immortal Self-Luminous Blissful Paramatma Shiva",
        attrKn:
          "ಮುಪ್ಪು-ಮರಣಗಳಿಲ್ಲದ ಅಜರಾಮರ ಆತ್ಮಸ್ವರೂಪ ಪರಮೇಶ್ವರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza9_e22a9633.png",
      },
      {
        titleKn: "೧೦. ಇಂದುವಿಂಬ ಜಟಾಜೂಟಂ — ಚಂದ್ರಮೌಳಿ ತ್ರ್ಯಕ್ಷ ಮಹೇಶ್ವರ",
        titleEn: "10. Indubimba Jatajuta — Crescent Moon in Matted Locks",
        attrKn:
          "ಜಟಾಜೂಟದಲ್ಲಿ ಅಮೃತಮಯ ಚಂದ್ರಬಿಂಬವನ್ನು ಧರಿಸಿದ ಮುಕ್ಕಣ್ಣ ಮಹೇಶ್ವರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza10_cc2ddc0f.png",
      },
      {
        titleKn: "೧೧. ಭಸ್ಮಾನುಲಿಪ್ತ ಸರ್ವಾಂಗಂ ನಾಗಾಭರಣ ಭೂಷಿತಮ್",
        titleEn: "11. Bhasmoddhulita & Nagabharana — Ash-Anointed & Serpent-Adorned",
        attrKn:
          "ಸರ್ವಾಂಗದಲ್ಲಿ ವಿಭೂತಿ ಭಸ್ಮ ಮತ್ತು ಸರ್ಪಗಳನ್ನೇ ಆಭರಣವಾಗಿ ಧರಿಸಿದ ಅಷ್ಟಮೂರ್ತಿ ಶಿವ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza11_a18dcfc7.png",
      },
      {
        titleKn: "೧೨. ಅಕ್ಷಮಾಲಾಧರಂ ರುದ್ರಂ — ಪರಶು-ಮೃಗ-ವರದ-ಅಭಯ ಹಸ್ತ ಮೃತ್ಯುಂಜಯ",
        titleEn: "12. Akshamaladhara Rudra — Holding Rudraksha, Axe, Deer & Abhaya",
        attrKn:
          "ರುದ್ರಾಕ್ಷ ಮಾಲೆ, ಪರಶು, ಜಿಂಕೆ, ವರದ ಮತ್ತು ಅಭಯ ಮುದ್ರೆ ಧರಿಸಿದ ಮೃತ್ಯುಂಜಯ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza12_011e0e68.png",
      },
      {
        titleKn: "೧೩. ಅರ್ಧನಾರೀಶ್ವರಂ ದೇವಂ ಪಾರ್ವತೀಪ್ರಾಣನಾಯಕಮ್",
        titleEn: "13. Ardhanarishwara — Half-Shiva Half-Parvati Unity",
        attrKn:
          "ಶಿವ-ಶಕ್ತಿಯರ ಅಭೇದ ಸ್ವರೂಪವಾದ ಅರ್ಧನಾರೀಶ್ವರ ಮತ್ತು ಪಾರ್ವತೀ ಪ್ರಾಣನಾಯಕ ಭವೇಶ್ವರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza13_9837f9bf.png",
      },
      {
        titleKn: "೧೪. ಪ್ರಳಯಾಗ್ನಿ ಸಮಪ್ರಭಂ — ಅಂಧಕಾಸುರ ಮರ್ದನ ಶಿವ",
        titleEn: "14. Pralayagni Samaprabha — Vanquisher of Andhakasura",
        attrKn:
          "ಪ್ರಳಯಕಾಲದ ಅಗ್ನಿಯಂತೆ ತೇಜೋಮಯನಾದ ಅಂಧಕಾಸುರ ಸಂಹಾರಕ ಪರಮೇಶ್ವರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza14_8c888a94.png",
      },
      {
        titleKn: "೧೫. ವ್ಯೋಮಕೇಶಂ ವಿರೂಪಾಕ್ಷಂ ಚಂದ್ರಾರ್ಧಕೃತಶೇಖರಮ್",
        titleEn: "15. Vyomakesha Chandrashekhara — Sky-Locked & Trident-Bearing",
        attrKn:
          "ಆಕಾಶವನ್ನೇ ಕೇಶರಾಶಿಯನ್ನಾಗಿ ಹೊಂದಿದ ವ್ಯೋಮಕೇಶ · ಶೂಲಪಾಣಿ ಪಿನಾಕಧಾರಿ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza15_a3da8f71.png",
      },
      {
        titleKn: "೧೬. ಶರಣಾಗತ ವತ್ಸಲಂ — ಭಕ್ತರಕ್ಷಕ ಆಶುತೋಷ ಮಹಾದೇವ",
        titleEn: "16. Sharanagata Vatsala — Compassionate Protector of Devotees",
        attrKn:
          "ಮೃತ್ಯುಭಯದಿಂದ ನಡುಗಿ ಶರಣು ಬಂದ ಭಕ್ತರಿಗೆ ತಕ್ಷಣ ಅಭಯ ನೀಡುವ ಆಶುತೋಷ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza16_152c4188.png",
      },
      {
        titleKn: "೧೭. ಕೇಯೂರ-ಹಾರ-ಕಂಕಣ ಭೂಷಿತ ಸೌಮ್ಯ ಶಂಕರ",
        titleEn: "17. Gracious Shankara Adorned with Divine Armlets & Garlands",
        attrKn:
          "ಕೇಯೂರ, ಹಾರ, ಕಂಕಣಗಳಿಂದ ಅಲಂಕೃತನಾದ ಸೌಮ್ಯ ವರದಾಯಕ ಶಂಕರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza17_cae9fcf4.png",
      },
      {
        titleKn: "೧೮. ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ಇಂದ್ರಾದಿ ಸಕಲ ದೇವವಂದಿತ ಮೃತ್ಯುಂಜಯ",
        titleEn: "18. Supreme Lord Revered by Brahma, Vishnu & Indra",
        attrKn:
          "ಬ್ರಹ್ಮ, ವಿಷ್ಣು, ಇಂದ್ರಾದಿ ದೇವತೆಗಳಿಂದ ವಂದಿಸಲ್ಪಡುವ ಸರ್ವೇಶ್ವರ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza18_95f79b3a.png",
      },
      {
        titleKn: "೧೯. ತ್ರಿಗುಣಾತೀತ ನಿರ್ಗುಣ ಪರಬ್ರಹ್ಮ ಸದಾಶಿವ",
        titleEn: "19. Trigunatita Nirguna Parabrahma Sadashiva",
        attrKn:
          "ಸತ್ತ್ವ-ರಜಸ್ಸು-ತಮಸ್ಸುಗಳನ್ನು ಮೀರಿದ ಓಂಕಾರ ಸ್ವರೂಪ ಪರಬ್ರಹ್ಮ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza19_582879a1.png",
      },
      {
        titleKn: "೨೦. ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ-ವಾಯು-ಆಕಾಶ ಅಷ್ಟಮೂರ್ತಿ ವಿಶ್ವರೂಪ ಶಿವ",
        titleEn: "20. Ashtamurti Vishwarupa Shiva Pervading the Cosmos",
        attrKn:
          "ಸೂರ್ಯ, ಚಂದ್ರ, ಅಗ್ನಿ, ವಾಯು, ಜಲ, ಭೂಮಿ, ಆಕಾಶ ಮತ್ತು ಆತ್ಮಸ್ವರೂಪ ಅಷ್ಟಮೂರ್ತಿ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza20_facd52be.png",
      },
      {
        titleKn: "೨೧. ಶೂಲಪಾಣಿಂ ಪಿನಾಕಿನಂ — ಸರ್ವರೋಗ ಮತ್ತು ಅಪಮೃತ್ಯು ನಿವಾರಕ",
        titleEn: "21. Shulapani Pinakin — Healer of All Ailments & Untimely Death",
        attrKn:
          "ತ್ರಿಶೂಲ ಮತ್ತು ಪಿನಾಕ ಧನುಸ್ಸು ಧರಿಸಿ ಭಕ್ತರ ಸಕಲ ರೋಗ ಹಾಗೂ ಅಪಮೃತ್ಯು ನಾಶಪಡಿಸುವ ಶಿವ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza21_f5d9a60c.png",
      },
      {
        titleKn: "೨೨. ಕೈಲಾಸ ಗಿರಿನಿವಾಸೀ — ಪ್ರಮಥಗಣ ನಾಯಕ ನಂದಿವಾಹನ",
        titleEn: "22. Lord of Mount Kailasha & Leader of Pramatha Ganas",
        attrKn:
          "ಕೈಲಾಸ ಪರ್ವತದಲ್ಲಿ ಪಾರ್ವತೀ ಸಮೇತನಾಗಿ ವಿರಾಜಿಸುವ ಪ್ರಮಥಗಣಾಧಿಪತಿ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza22_11ac3e4e.png",
      },
      {
        titleKn: "೨೩. ತಾಪತ್ರಯ ನಿವಾರಕ — ವೈದ್ಯನಾಥ ಭವರೋಗ ಹರ",
        titleEn: "23. Vaidyanatha — Remover of Threefold Afflictions",
        attrKn:
          "ಆಧ್ಯಾತ್ಮಿಕ, ಆದಿಭೌತಿಕ ಮತ್ತು ಆದಿದೈವಿಕ ತಾಪತ್ರಯಗಳನ್ನು ಕಳೆಯುವ ಭವರೋಗ ವೈದ್ಯ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza23_f3e03562.png",
      },
      {
        titleKn: "೨೪. ಮಾರ್ಕಂಡೇಯ ಮಹರ್ಷಿ ಪ್ರಾಣರಕ್ಷಕ ಮೃತ್ಯುಂಜಯ ದರ್ಶನ",
        titleEn: "24. Savior of Young Sage Markandeya Embracing the Shiva Linga",
        attrKn:
          "ಶಿವಲಿಂಗವನ್ನು ಅಪ್ಪಿಕೊಂಡ ಭಕ್ತ ಮಾರ್ಕಂಡೇಯನನ್ನು ಯಮಪಾಶದಿಂದ ರಕ್ಷಿಸಿ ಚಿರಂಜೀವಿಯನ್ನಾಗಿ ಮಾಡಿದ ಮೃತ್ಯುಂಜಯ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza24_6568a181.png",
      },
      {
        titleKn: "೨೫. ಮೃತ್ಯುಂಜಯ ಸ್ತೋತ್ರ ಪಠಣ ಫಲಶ್ರುತಿ — ದೀರ್ಘಾಯುಷ್ಯ ಮತ್ತು ಆರೋಗ್ಯ",
        titleEn: "25. Phalashruti — Longevity, Health & Freedom from Fear of Death",
        attrKn:
          "ಮಾರ್ಕಂಡೇಯ ವಿರಚಿತ ಮೃತ್ಯುಂಜಯ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಅಪಮೃತ್ಯು ಭಯ ನಿವಾರಣೆ ಮತ್ತು ಪೂರ್ಣಾಯುಷ್ಯ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza25_5e3a767d.png",
      },
      {
        titleKn: "೨೬. ಶ್ರೀ ಸಾಂಬ ಸದಾಶಿವಾಯ ನಮಃ — ಮಂಗಳ ಸಮರ್ಪಣೆ",
        titleEn: "26. Sri Samba Sadashivaya Namah — Auspicious Dedication",
        attrKn:
          "ಉಮಾಮಹೇಶ್ವರ ಶ್ರೀ ಸಾಂಬ ಸದಾಶಿವನ ಪಾದಾರವಿಂದಗಳಿಗೆ ಭಕ್ತಿಯ ಸಮರ್ಪಣೆ",
        img: "/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza26_a12b63c8.png",
      },
    ];
    const mr =
      mrityunjayaStanzaMeta[stanzaIndex] || mrityunjayaStanzaMeta[0];

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {mr.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {mr.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={mr.img}
            alt={mr.titleEn}
            titleKn={mr.titleKn}
            subtitleKn={mr.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200/95 font-medium leading-snug">
            {mr.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 4. Devyaparadha Kshamapana Stotram: Side-by-side portrait card beside each stanza
  if (mantraId === "devyaparadha-kshamapana-stotram") {
    const item =
      DEVYAPARADHA_STANZA_VISUALS[stanzaIndex] ||
      DEVYAPARADHA_STANZA_VISUALS[0];

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {item.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {item.symbolText}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={item.baseImage}
            alt={item.titleKn}
            titleKn={item.titleKn}
            subtitleKn={item.symbolText}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-stone-200 leading-snug">{item.captionKn}</div>
        </div>
      </div>
    );
  }

  // 5. Ashta Lakshmi Stotram: Landscape card below each stanza
  if (mantraId === "sri-ashtalakshmi-stotram") {
    const ashtaList = [
      {
        nameKn: "೧. ಶ್ರೀ ಆದಿಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "1. Sri Adi Lakshmi",
        attrKn: "ಮೋಕ್ಷಪ್ರದಾಯಿನಿ · ಪಂಕಜವಾಸಿನಿ · ಚಂದ್ರ ಸಹೋದರಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.ADI_LAKSHMI,
      },
      {
        nameKn: "೨. ಶ್ರೀ ಧಾನ್ಯಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "2. Sri Dhanya Lakshmi",
        attrKn: "ಕಲಿಕಲ್ಮಷ ನಾಶಿನಿ · ಅನ್ನ-ಧಾನ್ಯ ಸಮೃದ್ಧಿ ದಾಯಿನಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHANYA_LAKSHMI,
      },
      {
        nameKn: "೩. ಶ್ರೀ ಧೈರ್ಯಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "3. Sri Dhairya (Veera) Lakshmi",
        attrKn: "ಜಯವರವರ್ಷಿಣಿ · ಭವಭಯಹಾರಿಣಿ · ಅಷ್ಟಭುಜ ವೀರಲಕ್ಷ್ಮಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHAIRYA_LAKSHMI,
      },
      {
        nameKn: "೪. ಶ್ರೀ ಗಜಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "4. Sri Gaja Lakshmi",
        attrKn: "ಗಜಯುಗ್ಮ ಅಭಿಷೇಕಿತೆ · ರಾಜವೈಭವ ಪ್ರದಾಯಿನಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.GAJA_LAKSHMI,
      },
      {
        nameKn: "೫. ಶ್ರೀ ಸಂತಾನಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "5. Sri Santana Lakshmi",
        attrKn: "ಖಗವಾಹಿನಿ · ಸತ್ಸಂತಾನ ಮತ್ತು ವಂಶವೃದ್ಧಿ ಪ್ರದಾಯಿನಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.SANTANA_LAKSHMI,
      },
      {
        nameKn: "೬. ಶ್ರೀ ವಿಜಯಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "6. Sri Vijaya Lakshmi",
        attrKn: "ಕಮಲಾಸಿನಿ · ಕನಕಧಾರಾ ವಂದಿತೆ · ಸದ್ಗತಿ ದಾಯಿನಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.VIJAYA_LAKSHMI,
      },
      {
        nameKn: "೭. ಶ್ರೀ ವಿದ್ಯಾಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "7. Sri Vidya Lakshmi",
        attrKn: "ಭಾರತಿ ಭಾರ್ಗವಿ · ನವನಿಧಿ ಮತ್ತು ಸಕಲ ವಿದ್ಯಾ ಪ್ರದಾಯಿನಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.VIDYA_LAKSHMI,
      },
      {
        nameKn: "೮. ಶ್ರೀ ಧನಲಕ್ಷ್ಮಿ ದೇವಿ",
        nameEn: "8. Sri Dhana Lakshmi",
        attrKn: "ದುಂದುಭಿ-ಶಂಖ ನಿನಾದ ವಂದಿತೆ · ಸುವರ್ಣವರ್ಷಿಣಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHANA_LAKSHMI,
      },
      {
        nameKn: "೯. ಶ್ರೀ ಅಷ್ಟಲಕ್ಷ್ಮೀ ಸಂಪೂರ್ಣ ದರ್ಶನ",
        nameEn: "9. Sri Ashta Lakshmi Phalashruti Darshan",
        attrKn: "ವಿಷ್ಣುವಕ್ಷಃಸ್ಥಲಸ್ಥೇ · ಸರ್ವಸಿದ್ಧಿ ಪ್ರದಾಯಿನಿ",
        img: ashtalakshmiEightImg,
      },
    ];
    const d = ashtaList[stanzaIndex] || ashtaList[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {d.nameKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {d.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={d.img}
            alt={d.nameEn}
            titleKn={d.nameKn}
            subtitleKn={d.attrKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-xs text-amber-200/95 font-medium">{d.attrKn}</div>
        </div>
      </div>
    );
  }

  // 6. Sri Mahalakshmyashtakam: Landscape card below each stanza
  if (mantraId === "sri-mahalakshmyashtakam") {
    const mahaList = [
      {
        nameKn: "೧. ಶ್ರೀಪೀಠೇ ಶಂಖ-ಚಕ್ರ-ಗದಾಹಸ್ತೇ ಮಹಾಲಕ್ಷ್ಮಿ",
        nameEn: "1. Sri Peetha Mahalakshmi (Shankha-Chakra-Gada)",
        attrKn: "ಮಹಾಮಾಯೇ · ಶ್ರೀಪೀಠೇ ಸುರಪೂಜಿತೇ",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
      },
      {
        nameKn: "೨. ಗರುಡಾರೂಢೇ ಕೋಲಾಸುರ ಭಯಂಕರಿ ಮಹಾಲಕ್ಷ್ಮಿ",
        nameEn: "2. Garudarudha Mahalakshmi (Riding Garuda)",
        attrKn: "ಗರುಡವಾಹನಾರೂಢೇ · ಸರ್ವಪಾಪಹರೇ ದೇವಿ",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.GARUDARUDHA_MAHALAKSHMI,
      },
      {
        nameKn: "೩. ಸರ್ವಜ್ಞೇ ಸರ್ವವರದೇ ಸರ್ವದುಃಖಹರೇ ಮಹಾಲಕ್ಷ್ಮಿ",
        nameEn: "3. Sarvajne Sarvavarade Mahalakshmi",
        attrKn: "ಸರ್ವದುಷ್ಟ ಭಯಂಕರಿ · ಸರ್ವದುಃಖ ನಿವಾರಿಣಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHAIRYA_LAKSHMI,
      },
      {
        nameKn: "೪. ಸಿದ್ಧಿಬುದ್ಧಿಪ್ರದೇ ಭುಕ್ತಿಮುಕ್ತಿ ಪ್ರದಾಯಿನಿ",
        nameEn: "4. Siddhi-Buddhi & Bhukti-Mukti Mahalakshmi",
        attrKn: "ಮಂತ್ರಮೂರ್ತೇ ಸದಾ ದೇವಿ ಮಹಾಲಕ್ಷ್ಮಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.VIDYA_LAKSHMI,
      },
      {
        nameKn: "೫. ಆದ್ಯಂತರಹಿತೇ ಆದ್ಯಶಕ್ತಿ ಮಹೇಶ್ವರಿ",
        nameEn: "5. Adyashakti Yogaje Mahalakshmi",
        attrKn: "ಯೋಗಜೇ ಯೋಗಸಂಭೂತೇ ಮಹಾಲಕ್ಷ್ಮಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.ADI_LAKSHMI,
      },
      {
        nameKn: "೬. ಸ್ಥೂಲಸೂಕ್ಷ್ಮ ಮಹಾರೌದ್ರೇ ಮಹಾಶಕ್ತಿ ಮಹೋದರೇ",
        nameEn: "6. Mahashakti Mahodare Mahalakshmi",
        attrKn: "ಮಹಾಪಾಪ ಹರೇ ದೇವಿ ಮಹಾಲಕ್ಷ್ಮಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.VIJAYA_LAKSHMI,
      },
      {
        nameKn: "೭. ಪದ್ಮಾಸನಸ್ಥಿತೇ ಪರಬ್ರಹ್ಮಸ್ವರೂಪಿಣಿ",
        nameEn: "7. Padmasanasthite Parabrahma Mahalakshmi",
        attrKn: "ಪರಮೇಶಿ ಜಗನ್ಮಾತರ್ ಮಹಾಲಕ್ಷ್ಮಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.GAJA_LAKSHMI,
      },
      {
        nameKn: "೮. ಶ್ವೇತಾಂಬರಧರೇ ನಾನಾಲಂಕಾರ ಭೂಷಿತೇ",
        nameEn: "8. Shwetambaradhare Jaganmata Mahalakshmi",
        attrKn: "ಶುಭ್ರ ಶ್ವೇತವಸ್ತ್ರ ಹಾಗೂ ರತ್ನಾಭರಣ ಭೂಷಿತೆ",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.SHWETAMBARA_MAHALAKSHMI,
      },
      {
        nameKn: "೯. ಸರ್ವಸಿದ್ಧಿ ಮತ್ತು ರಾಜವೈಭವ ಪ್ರದಾಯಿನಿ",
        nameEn: "9. Phalashruti — Royal Prosperity & Siddhi",
        attrKn: "ಮಹಾಲಕ್ಷ್ಮ್ಯಷ್ಟಕ ಫಲಶ್ರುತಿ — ೧",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHANA_LAKSHMI,
      },
      {
        nameKn: "೧೦. ಮಹಾಪಾಪ ವಿನಾಶಿನಿ · ಧನಧಾನ್ಯ ಸಮನ್ವಿತಾ",
        nameEn: "10. Phalashruti — Abundance of Wealth & Grain",
        attrKn: "ಮಹಾಲಕ್ಷ್ಮ್ಯಷ್ಟಕ ಫಲಶ್ರುತಿ — ೨",
        img: ASHTALAKSHMI_PORTRAITS_B64.DHANYA_LAKSHMI,
      },
      {
        nameKn: "೧೧. ಪ್ರಸನ್ನ ವರದಾ ಶುಭಾ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ (ವಿಷ್ಣುವಲ್ಲಭೆ)",
        nameEn: "11. Phalashruti — Ever-Gracious Vishnu-Vallabha Mahalakshmi",
        attrKn: "ತ್ರಿಕಾಲ ಪಠಣ ಫಲಶ್ರುತಿ — ವಿಷ್ಣುವಕ್ಷಃಸ್ಥಲವಾಸಿನಿ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ",
        img: TRIDEVI_VISHNU_LAKSHMI_B64 || MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
      },
    ];
    const d = mahaList[stanzaIndex] || mahaList[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {d.nameKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {d.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={d.img}
            alt={d.nameEn}
            titleKn={d.nameKn}
            subtitleKn={d.attrKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-xs text-amber-200/95 font-medium">{d.attrKn}</div>
        </div>
      </div>
    );
  }

  // 7. Swarnagouri & Mahagouri Stotras: 16 Distinct Shodasha Nama Swarna Gouri Forms + Verse-Matched Portraits
  if (mantraId === "swarnagouri-mahagouri-stotras") {
    const shodashaForms = [
      { n: 1, nameKn: "೧. ಶ್ರೀ ಗೌರೀ", nameEn: "1. Gouri", meaningKn: "ಶುದ್ಧ ಶ್ವೇತ-ಸುವರ್ಣ ವರ್ಣೆಯ ತಾಯಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.GOURI },
      { n: 2, nameKn: "೨. ಶ್ರೀ ಕಾಮಾಕ್ಷೀ", nameEn: "2. Kamakshi", meaningKn: "ಕರುಣಾ ಕಟಾಕ್ಷದ ಕಾಂಚಿ ಕಾಮಾಕ್ಷಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.KAMAKSHI },
      { n: 3, nameKn: "೩. ಶ್ರೀ ಉಮಾ", nameEn: "3. Uma", meaningKn: "ತಪಸ್ವಿನಿ ಬ್ರಹ್ಮವಿದ್ಯಾ ಸ್ವರೂಪಿಣಿ ಉಮಾ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.UMA },
      { n: 4, nameKn: "೪. ಶ್ರೀ ಶಿವಾ", nameEn: "4. Shivaa", meaningKn: "ಶಿವಸಹಿತ ಶುಭದಾಯಿನಿ ಶಿವಾ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SHIVAA },
      { n: 5, nameKn: "೫. ಶ್ರೀ ಪಾರ್ವತೀ", nameEn: "5. Parvati", meaningKn: "ಹಿಮವತ್ಪರ್ವತ ಪುತ್ರಿ ಪಾರ್ವತಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.PARVATI },
      { n: 6, nameKn: "೬. ಶ್ರೀ ಚಂಡಿಕಾ", nameEn: "6. Chandika", meaningKn: "ದುಷ್ಟ ದಾನವ ಸಂಹಾರಿಣಿ ಚಂಡಿಕಾ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.CHANDIKA },
      { n: 7, nameKn: "೭. ಶ್ರೀ ಅಂಬಿಕಾ", nameEn: "7. Ambika", meaningKn: "ಸಕಲ ಲೋಕಗಳ ಮಾತೃಸ್ವರೂಪಿಣಿ ಅಂಬಿಕಾ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.AMBIKA },
      { n: 8, nameKn: "೮. ಶ್ರೀ ಲಲಿತಾ", nameEn: "8. Lalita", meaningKn: "ಶ್ರೀಚಕ್ರ ನಿವಾಸಿನಿ ಲಲಿತಾ ಮಹಾತ್ರಿಪುರಸುಂದರಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.LALITA },
      { n: 9, nameKn: "೯. ಶ್ರೀ ಭವಾನೀ", nameEn: "9. Bhavani", meaningKn: "ಭವಸಾಗರ ತಾರಿಣಿ ಕರುಣಾಮಯಿ ಭವಾನಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.BHAVANI },
      { n: 10, nameKn: "೧೦. ಶ್ರೀ ಸರ್ವಾಣೀ", nameEn: "10. Sarvani", meaningKn: "ಸರ್ವಮಂಗಲ ವರಪ್ರದಾಯಿನಿ ಸರ್ವಾಣಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SARVANI },
      { n: 11, nameKn: "೧೧. ಶ್ರೀ ಕಾತ್ಯಾಯನೀ", nameEn: "11. Katyayani", meaningKn: "ಸಿಂಹವಾಹಿನೀ ಸುಮಂಗಲ್ಯ ವರದಾ ಕಾತ್ಯಾಯನಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.KATYAYANI },
      { n: 12, nameKn: "೧೨. ಶ್ರೀ ಜಗನ್ಮಯೀ", nameEn: "12. Jaganmayi", meaningKn: "ವಿಶ್ವವ್ಯಾಪಿನಿ ಜಗದಾಧಾರ ಜಗನ್ಮಯಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.JAGANMAYI },
      { n: 13, nameKn: "೧೩. ಶ್ರೀ ಮೃಡಾನೀ", nameEn: "13. Mridani", meaningKn: "ಅನ್ನಪೂರ್ಣಾ-ದಯಾಸಾಗರ ಶ್ರೀ ಮೃಡಾನಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.MRIDANI },
      { n: 14, nameKn: "೧೪. ಶ್ರೀ ಹೈಮವತೀ", nameEn: "14. Haimavati", meaningKn: "ಸ್ವರ್ಣಕಾಂತಿ ಹಿಮವತ್ಕನ್ಯಾ ಹೈಮವತಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.HAIMAVATI },
      { n: 15, nameKn: "೧೫. ಶ್ರೀ ಶೈಲಜಾ", nameEn: "15. Shailaja", meaningKn: "ವೃಷಭಾರೂಢ ಗಿರಿಜಾ ಶ್ರೀ ಶೈಲಜಾ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SHAILAJA },
      { n: 16, nameKn: "೧೬. ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ", nameEn: "16. Swarnagouri", meaningKn: "ಷೋಡಶ ಕಲಾಸಂಪನ್ನ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಮಹಾದೇವಿ", img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SWARNAGOURI },
    ];

    if (stanzaIndex === 3) {
      return (
        <div className="w-full bg-[#1C1410] text-white overflow-hidden">
          <div className="px-3.5 py-2.5 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
              ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ ೧೬ ದಿವ್ಯ ಸ್ವರೂಪಗಳು — Shodasha Nama 16 Unique Forms
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              16 Swarna Gouri Portraits · Click to 4K Zoom
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 p-2.5 sm:p-3.5 bg-[#140E0B]">
            {shodashaForms.map((item) => (
              <div
                key={item.n}
                className="rounded-lg overflow-hidden border border-amber-500/30 bg-[#1C1613] flex flex-col justify-between shadow-xs"
              >
                <StanzaCardImgBox
                  src={item.img}
                  alt={item.nameEn}
                  titleKn={item.nameKn}
                  subtitleKn={item.meaningKn}
                  variant="compactGrid"
                />
                <div className="px-2 py-1.5 border-t border-amber-500/20 bg-[#211814]">
                  <div className="text-[11px] font-bold text-amber-300 font-serif-sacred truncate">
                    {item.nameKn}
                  </div>
                  <div className="text-[10px] text-stone-300 truncate">{item.meaningKn}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25 text-[11px] text-amber-200 leading-snug">
            ಗೌರೀ, ಕಾಮಾಕ್ಷೀ, ಉಮಾ, ಶಿವಾ, ಪಾರ್ವತೀ, ಚಂಡಿಕಾ, ಅಂಬಿಕಾ, ಲಲಿತಾ, ಭವಾನೀ, ಸರ್ವಾಣೀ, ಕಾತ್ಯಾಯನೀ, ಜಗನ್ಮಯೀ, ಮೃಡಾನೀ, ಹೈಮವತೀ, ಶೈಲಜಾ ಹಾಗೂ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ — ೧೬ ವಿಭಿನ್ನ ದಿವ್ಯ ಸ್ವರೂಪಗಳ ದರ್ಶನ
          </div>
        </div>
      );
    }

    const gouriList = [
      {
        nameKn: "೧. ಕನಕವರ್ಣಾಭಾ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ದೇವಿ",
        nameEn: "1. Kanakavarnabha Sri Swarnagouri",
        attrKn: "ಸರ್ವಾಭರಣಭೂಷಿತಾ · ಪದ್ಮಾಸನಸ್ಥಾ ಸುವರ್ಣಕಾಂತಿ ವರದಾ ಗೌರೀ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.GOURI,
      },
      {
        nameKn: "೨. ಸರ್ವಮಂಗಲಮಾಂಗಲ್ಯೇ ತ್ರಯಂಬಕೇ ಕಾಮಾಕ್ಷೀ ಗೌರೀ",
        nameEn: "2. Sarvamangala Tryambake Gouri",
        attrKn: "ಸರ್ವಾರ್ಥಸಾಧಿಕೇ ಶರಣ್ಯೇ ಕಾಮಾಕ್ಷೀ ನಾರಾಯಣೀ ನಮೋಽಸ್ತು ತೇ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.KAMAKSHI,
      },
      {
        nameKn: "೩. ಗಿರಿಜೇ ಶಂಕರಪ್ರಿಯೇ ಹೈಮವತೀ ಸ್ವರ್ಣಗೌರೀ",
        nameEn: "3. Girije Shankarapriye Swarnagouri",
        attrKn: "ಸರ್ವಲೋಕೇಶಿ ಹಿಮಗಿರಿ ಪುತ್ರಿ ಉಮಾ ಸ್ವರ್ಣಗೌರೀ ನಮೋಽಸ್ತು ತೇ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.HAIMAVATI,
      },
      {
        nameKn: "೪. ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ (೧–೧೨ ಸ್ವರೂಪಗಳು)",
        nameEn: "4. Swarnagouri Shodashanama (Names 1–12)",
        attrKn: "ಗೌರೀ ಕಾಮಾಕ್ಷೀ ಉಮಾ ಶಿವಾ ಪಾರ್ವತೀ ಚಂಡಿಕಾ ಅಂಬಿಕಾ ಲಲಿತಾ ಭವಾನೀ ಸರ್ವಾಣೀ ಕಾತ್ಯಾಯನೀ ಜಗನ್ಮಯೀ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.JAGANMAYI,
      },
      {
        nameKn: "೫. ಮೃಡಾನೀ ಹೈಮವತೀ ಶೈಲಜಾ ಸ್ವರ್ಣಗೌರೀ (೧೩–೧೬)",
        nameEn: "5. Swarnagouri Shodashanama (Names 13–16)",
        attrKn: "ಮೃಡಾನೀ ಹೈಮವತೀ ಶೈಲಜಾ ಸ್ವರ್ಣಗೌರೀ — ಷೋಡಶನಾಮ ಸ್ಮರಣ ಮಹಿಮೆ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.MRIDANI,
      },
      {
        nameKn: "೬. ಅಖಂಡ ಸೌಭಾಗ್ಯ ಮತ್ತು ಪುತ್ರಪೌತ್ರ ಪ್ರದಾಯಿನಿ ಅಂಬಿಕಾ",
        nameEn: "6. Bestower of Unbroken Saubhagya & Progeny",
        attrKn: "ಷೋಡಶನಾಮ ಸ್ತೋತ್ರ ಫಲಶ್ರುತಿ — ಸುಮಂಗಲ್ಯ, ಸಂತತಿ, ಐಶ್ವರ್ಯ ಮತ್ತು ಸೌಖ್ಯ ಪ್ರದಾಯಿನಿ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.AMBIKA,
      },
      {
        nameKn: "೭. ಹಿಮಾದ್ರಿತನಯಾ ಲಂಬೋದರ ಜನನೀ ಪಾರ್ವತೀ ಗೌರೀ",
        nameEn: "7. Mother Gouri with Baby Ganesha (Lambodara Janani)",
        attrKn: "ಹಿಮವತ್ಪರ್ವತ ತನಯೆ ಬಾಲಗಣಪತಿಯ ತಾಯಿ ಶ್ರೀ ಪಾರ್ವತೀ-ಸ್ವರ್ಣಗೌರೀ ಆವಾಹನಮ್",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.PARVATI,
      },
      {
        nameKn: "೮. ಸೌಭಾಗ್ಯ-ಆರೋಗ್ಯ-ಜಯ-ಯಶೋ ಪ್ರದಾಯಿನಿ ಲಲಿತಾ ಗೌರೀ",
        nameEn: "8. Bestower of Health, Victory & Radiance",
        attrKn: "ದೇಹಿ ಸೌಭಾಗ್ಯಮಾರೋಗ್ಯಂ ದೇಹಿ ಮೇ ಪರಮಂ ಸುಖಮ್ — ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಪ್ರಾರ್ಥನೆ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.LALITA,
      },
      {
        nameKn: "೯. ಸುಮಂಗಲೀ ಪತಿಪುತ್ರ ಸಮಾಯುಕ್ತ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ",
        nameEn: "9. Blessing Family Unity & Eternal Auspiciousness",
        attrKn: "ಅಖಂಡ ಸೌಭಾಗ್ಯ-ಸುಮಂಗಲ್ಯಾನುಗ್ರಹ ಸ್ವರ್ಣಗೌರೀ ದೇವಿ — ಸ್ತೋತ್ರ ಸಮರ್ಪಣೆ",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SWARNAGOURI,
      },
      {
        nameKn: "೧೦. ಶಂಕರಾರ್ಧಶರೀರಿಣಿ ಅರ್ಧನಾರೀಶ್ವರೀ ಮಹಾಗೌರೀ",
        nameEn: "10. Shankarardhasharirini Ardhanarishwara Mahagouri",
        attrKn: "ಶಂಕರನ ಅರ್ಧಶರೀರದಂತಿರುವ ಸರ್ವಲೋಕೇಶಿ ಜಗನ್ಮಾತೆ ಶ್ರೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೧",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SHIVAA,
      },
      {
        nameKn: "೧೧. ಸರ್ವಸಂಪತ್ಪ್ರದಾಯಿನಿ ವೃಷಭಾರೂಢಾ ಮಹಾಗೌರೀ",
        nameEn: "11. Sarvasampat-Pradayini Sri Mahagouri",
        attrKn: "ಭಕ್ತರ ಸಕಲ ಅಭೀಷ್ಟ ಮತ್ತು ಸಂಪತ್ತು ಕರುಣಿಸುವ ಶ್ವೇತವೃಷಭಾರೂಢಾ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೨",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SHAILAJA,
      },
      {
        nameKn: "೧೨. ಭವಾನಿ ಭವಪತ್ನಿ ಭವಾಬ್ಧಿ-ಉತ್ತಾರಣಿ ಶಿವೇ",
        nameEn: "12. Bhavani Bhavapatni Sri Mahagouri",
        attrKn: "ಸಂಸಾರ ಸಾಗರದಿಂದ ದಾಟಿಸುವ ಭವಪತ್ನಿ ಭವಾನೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೩",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.BHAVANI,
      },
      {
        nameKn: "೧೩. ಶಂಕರಪ್ರಾಣದಯಿತೇ ಸೌಭಾಗ್ಯ-ಸಂತತಿ ಪ್ರದಾಯಿನಿ ಉಮಾ",
        nameEn: "13. Shankarapranadayite Giver of Saubhagya & Progeny",
        attrKn: "ಶಂಕರನ ಪ್ರಾಣಪ್ರಿಯೆ, ಸೌಭಾಗ್ಯ ಮತ್ತು ಸತ್ಸಂತತಿ ನೀಡುವ ಉಮಾ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೪",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.UMA,
      },
      {
        nameKn: "೧೪. ಹಿಮವದ್ಗಿರಿಕನ್ಯಾ ಶಂಕರವಲ್ಲಭೇ ಕಾತ್ಯಾಯನೀ ಮಹಾಗೌರೀ",
        nameEn: "14. Himavadgirikanya Shankara-Vallabha Gouri",
        attrKn: "ಹಿಮಗಿರಿ ಕನ್ಯಕೆ ಸದಾ ನಿತ್ಯಮಂಗಲ ನೀಡುವ ಕಾತ್ಯಾಯನೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೫",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.KATYAYANI,
      },
      {
        nameKn: "೧೫. ದುರ್ಗತಿಹಾರಿಣಿ ಸನ್ಮತಿಪ್ರದಾಯಿನಿ ಚಂಡಿಕಾ ಮಹಾಗೌರೀ",
        nameEn: "15. Durgati-Harini Sanmati-Pradayini Mahagouri",
        attrKn: "ಸಕಲ ದುರ್ಗತಿ ದೂರೀಕರಿಸಿ ಸನ್ಮತಿ ಮತ್ತು ಅಖಂಡ ಸೌಭಾಗ್ಯ ನೀಡುವ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೬",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.CHANDIKA,
      },
      {
        nameKn: "೧೬. ಪ್ರಾತಃಸ್ಮರಣೀಯ ಸರ್ವಾಣೀ ಮಹಾಗೌರೀ ಫಲಶ್ರುತಿ",
        nameEn: "16. Sri Mahagouri Stotra Phalashruti Darshan",
        attrKn: "ಪ್ರಾತಃಕಾಲ ಪಠಿಸುವವರಿಗೆ ಸಕಲ ಸಂಪತ್ಸಮೃದ್ಧಿ ಮತ್ತು ಮೋಕ್ಷ ನೀಡುವ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೭",
        img: SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.SARVANI,
      },
    ];
    const d = gouriList[stanzaIndex] || gouriList[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {d.nameKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {d.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={d.img}
            alt={d.nameEn}
            titleKn={d.nameKn}
            subtitleKn={d.attrKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-xs text-amber-200/95 font-medium">{d.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8. Ashtabhairava Namavali (10 Stanzas: 8 Bhairavas + Vishweshwara + Kalabhairava Gayatri)
  if (mantraId === "ashtabhairava-namavali") {
    if (stanzaIndex === 9) {
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              ೧೦. ಶ್ರೀ ಕಾಲಭೈರವ (ಕಾಲಕಾಲ-ಕಾಲಾತೀತ) ಗಾಯತ್ರೀ ಮಂತ್ರ ದರ್ಶನ
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Sri Kalabhairava Gayatri
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[0] || ASHTABHAIRAVA_PORTRAITS_B64[7]}
              alt="Sri Kalabhairava Gayatri"
              titleKn="೧೦. ಶ್ರೀ ಕಾಲಭೈರವ ಗಾಯತ್ರೀ"
              subtitleKn="Lord of Time & Transcender of Time"
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
            <div className="text-[11px] text-amber-200 leading-snug">
              ಓಂ ಕಾಲಕಾಲಾಯ ವಿದ್ಮಹೇ ಕಾಲಾತೀತಾಯ ಧೀಮಹಿ ತನ್ನೋ ಕಾಲಭೈರವಃ ಪ್ರಚೋದಯಾತ್ — ಗ್ರಹ-ಕಾಲ ದೋಷ ನಿವಾರಕ ಮಹಾಭೈರವ
            </div>
          </div>
        </div>
      );
    }
    const bhairava =
      ASHTABHAIRAVA_STANZA_VISUALS[stanzaIndex] ||
      ASHTABHAIRAVA_STANZA_VISUALS[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {bhairava.nameKn} ({bhairava.nameSa})
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {bhairava.directionKn} · {bhairava.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={bhairava.img}
            alt={bhairava.nameEn}
            titleKn={`${bhairava.nameKn} (${bhairava.nameSa})`}
            subtitleKn={bhairava.directionKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-semibold text-amber-200">
            {bhairava.mantraKn}
          </div>
          <div className="text-[11px] text-stone-300">{bhairava.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8B. Sankatanashana Ganesha Stotram (Tab #2 — Dwadasha Ganesha 12 Forms):
  if (mantraId === "sankatanashana-ganesha-stotram") {
    // Stanza 1 (idx 0): Pranamya Shirasa Devam Gauriputram Vinayakam
    if (stanzaIndex === 0) {
      const g = DWADASHA_GANESHA_STANZA_VISUALS[9]; // 10. Vinayaka Gauriputra
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              ಶ್ಲೋಕ #೧ · ಗೌರೀಪುತ್ರ ಶ್ರೀ ವಿನಾಯಕ ನಮನ
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Gauriputra Sri Vinayaka
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={g.img}
              alt={g.nameEn}
              titleKn={g.nameKn}
              subtitleKn={g.nameEn}
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
            <div className="text-xs text-amber-200 font-medium">
              ಪ್ರಣಮ್ಯ ಶಿರಸಾ ದೇವಂ ಗೌರೀಪುತ್ರಂ ವಿನಾಯಕಮ್ । ಭಕ್ತಾವಾಸಂ ಸ್ಮರೇನ್ನಿತ್ಯಮಾಯುಃಕಾಮಾರ್ಥಸಿದ್ಧಯೇ ॥ ೧ ॥
            </div>
          </div>
        </div>
      );
    }

    // Stanzas 2, 3, 4 (idx 1, 2, 3): 4 Dwadasha Ganesha forms per stanza
    if (stanzaIndex >= 1 && stanzaIndex <= 3) {
      const startIdx = (stanzaIndex - 1) * 4;
      const group = DWADASHA_GANESHA_STANZA_VISUALS.slice(startIdx, startIdx + 4);
      const groupHeaders = [
        "ಶ್ಲೋಕ #೨ · ದ್ವಾದಶ ಗಣಪತಿ ನಾಮಗಳು (೧–೪): ೧. ವಕ್ರತುಂಡ · ೨. ಏಕದಂತ · ೩. ಕೃಷ್ಣಪಿಂಗಾಕ್ಷ · ೪. ಗಜವಕ್ತ್ರ",
        "ಶ್ಲೋಕ #೩ · ದ್ವಾದಶ ಗಣಪತಿ ನಾಮಗಳು (೫–೮): ೫. ಲಂಬೋದರ · ೬. ವಿಕಟ · ೭. ವಿಘ್ನರಾಜ · ೮. ಧೂಮ್ರವರ್ಣ",
        "ಶ್ಲೋಕ #೪ · ದ್ವಾದಶ ಗಣಪತಿ ನಾಮಗಳು (೯–೧೨): ೯. ಬಾಲಚಂದ್ರ · ೧೦. ವಿನಾಯಕ · ೧೧. ಗಣಪತಿ · ೧೨. ಗಜಾನನ",
      ];
      return (
        <div className="w-full bg-[#140E0B] border-t border-amber-500/30 text-white overflow-hidden">
          <div className="px-4 py-2 bg-[#1C1410] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
              {groupHeaders[stanzaIndex - 1]}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Dwadasha Ganesha Forms {startIdx + 1}–{startIdx + 4}
            </span>
          </div>
          <div className="p-3 bg-[#090605] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {group.map((g) => (
              <div
                key={g.num}
                className="rounded-xl overflow-hidden border border-amber-500/35 bg-[#16100C] flex flex-col"
              >
                <div className="px-2.5 py-1.5 bg-[#211712] border-b border-amber-500/20 flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-amber-300 font-serif-sacred">
                    {g.nameKn}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100">
                    {g.nameEn}
                  </span>
                </div>
                <div className="w-full overflow-hidden">
                  <StanzaCardImgBox
                    src={g.img}
                    alt={g.nameEn}
                    titleKn={g.nameKn}
                    subtitleKn={g.nameEn}
                    variant="compactGrid"
                  />
                </div>
                <div className="px-2.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5 flex-1 flex flex-col justify-center">
                  <div className="text-[11px] font-semibold text-amber-200">
                    {g.mantraLineKn}
                  </div>
                  <div className="text-[10px] text-stone-300">{g.attrKn}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Stanzas 5..8 (idx 4..7): Phalashruti stanzas — show specific realistic Ganesha forms
    if (stanzaIndex >= 4 && stanzaIndex <= 7) {
      const g = DWADASHA_GANESHA_STANZA_VISUALS[(stanzaIndex - 4) * 2] || DWADASHA_GANESHA_STANZA_VISUALS[0];
      const phalaTitles = [
        "ಶ್ಲೋಕ #೫ · ಸರ್ವಸಿದ್ಧಿ ಪ್ರದಾಯಕ ಶ್ರೀ ವಕ್ರತುಂಡ ಮಹಾಗಣಪತಿ",
        "ಶ್ಲೋಕ #೬ · ವಿದ್ಯೆ-ಧನ-ಮೋಕ್ಷ ಪ್ರದಾಯಕ ಶ್ರೀ ಕೃಷ್ಣಪಿಂಗಾಕ್ಷ ಗಣಪತಿ",
        "ಶ್ಲೋಕ #೭ · ಸೂರ್ಯಗಣಪತಿ ಕೃಪಾಕಟಾಕ್ಷ — ಶ್ರೀ ಲಂಬೋದರ ಗಣಪತಿ",
        "ಶ್ಲೋಕ #೮ · ಸಂಕಷ್ಟನಾಶನ ಫಲಶ್ರುತಿ — ಶ್ರೀ ವಿಘ್ನರಾಜ ಗಣಪತಿ",
      ];
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              {phalaTitles[stanzaIndex - 4]}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              {g.nameEn}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={g.img}
              alt={g.nameEn}
              titleKn={phalaTitles[stanzaIndex - 4]}
              subtitleKn={g.nameEn}
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
            <div className="text-xs text-amber-200">{g.attrKn}</div>
          </div>
        </div>
      );
    }

    // Stanzas 9 & 10 (idx 8 & 9): Shodashanama Stotram Part 1 (1–6) and Part 2 (7–12)
    if (stanzaIndex === 8 || stanzaIndex === 9) {
      const compositeImg =
        stanzaIndex === 8
          ? DWADASHA_GANESHA_1_TO_6_B64
          : DWADASHA_GANESHA_7_TO_12_B64;
      const titleKn =
        stanzaIndex === 8
          ? "ಗಣಪತಿ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ (ಶ್ಲೋಕ #೧)"
          : "ಗಣಪತಿ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ (ಶ್ಲೋಕ #೨)";
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              {titleKn}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Ganapathi Shodashanama
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={compositeImg || ganeshaImg}
              alt={titleKn}
              titleKn={titleKn}
              subtitleKn="Ganapathi Shodashanama"
              variant="landscape"
            />
          </div>
        </div>
      );
    }

    // Stanza 11 (idx 10): Complete 12 Dwadasha Ganesha Darshan
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ದ್ವಾದಶ ಮತ್ತು ಷೋಡಶ ಗಣಪತಿ ಸಮಗ್ರ ದರ್ಶನ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            12 Dwadasha Ganesha Forms
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={DWADASHA_GANESHA_1_TO_6_B64 || ganeshaImg}
            alt="12 Dwadasha Ganesha Forms"
            titleKn="ದ್ವಾದಶ ಮತ್ತು ಷೋಡಶ ಗಣಪತಿ ಸಮಗ್ರ ದರ್ಶನ"
            subtitleKn="12 Dwadasha Ganesha Forms"
            variant="landscape"
          />
        </div>
      </div>
    );
  }

  // 8C. Ganapathi Vimala Kamala Varnam (Tab #4): Specific Lotus-Hued Pasha-Ankusha-Abhaya-Varada Ganapathi
  if (mantraId === "ganapathi-vimala-kamala-varnam") {
    const g = DWADASHA_GANESHA_STANZA_VISUALS[11];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ರೀ ವಿಮಲ ಕಮಲ ವರ್ಣಂ ಪೂರ್ಣ ಲಕ್ಷ್ಮೀ ಪ್ರಸನ್ನಂ ಮಹಾಗಣಪತಿ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Vimala Kamala Varnam Ganapathi
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={g.img}
            alt={g.nameEn}
            titleKn="ಶ್ರೀ ವಿಮಲ ಕಮಲ ವರ್ಣಂ ಮಹಾಗಣಪತಿ"
            subtitleKn={g.nameEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-semibold text-amber-200">
            ಓಂ ವಿಮಲ ಕಮಲ ವರ್ಣಂ ಪೂರ್ಣ ಲಕ್ಷ್ಮೀ ಪ್ರಸನ್ನಂ ಗಜಮುಖ ಕರುಣಾಕ್ಷಂ ಚಂಚಲ ಕರ್ಣ ಯುಗ್ಮಂ
          </div>
          <div className="text-[11px] text-stone-300">
            ಅಭಯ ವರದ ಹಸ್ತಂ ಪಾಶಾಂಕುಶಾಢ್ಯಂ — ಶುದ್ಧ ಕಮಲವರ್ಣ, ಅಭಯ-ವರದ-ಪಾಶ-ಅಂಕುಶ ಚತುರ್ಭುಜ ಗಣಪತಿ
          </div>
        </div>
      </div>
    );
  }

  // 8D-2. Nyasa & Avahana Mantra: 5 Specific Realistic Images for Dignyasa, Rishyadi Nyasa, Kara Nyasa, Anga Nyasa & Avahana Mantra
  if (mantraId === "nyasa-avahana-mantra") {
    const nyasaStanzaVisuals = [
      {
        titleKn: "೧. ಅ. ದಿಗ್ನ್ಯಾಸಃ — ಪೂರ್ವಾಭಿಮುಖವಾಗಿ ಕುಳಿತು ದಶದಿಕ್ಕುಗಳ ದಿಗ್ನ್ಯಾಸ ರಕ್ಷಾ ಮಂಡಲ",
        titleEn: "1. Dignyasa — Sealing All 10 Directions (Seated Facing East)",
        attrKn:
          "ಪೂರ್ವ (ಪ್ರಾಚೀ), ಆಗ್ನೇಯ, ದಕ್ಷಿಣ, ನೈಋತ್ಯ, ಪಶ್ಚಿಮ (ಪ್ರತೀಚೀ), ವಾಯುವ್ಯ, ಉತ್ತರ (ಉದೀಚೀ), ಈಶಾನ್ಯ, ಊರ್ಧ್ವ (ಆಕಾಶ) ಮತ್ತು ಭೂಮಿ — ಹತ್ತೂ ದಿಕ್ಕುಗಳಲ್ಲಿ ಓಂ ಐಂ ಹ್ರೀಂ ಕ್ಲೀಂ ಚಾಮುಂಡಾಯೈ ವಿಚ್ಚೇ ಬೀಜಾಕ್ಷರ ದಿಗ್ನ್ಯಾಸ",
        img: NYASA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೨. ಆ. ಋಷ್ಯಾದಿ ನ್ಯಾಸಃ — ತ್ರಿಪುರಾಂತಕ ಋಷಿ · ಶ್ರೀ ದುರ್ಗೀ ದೇವತಾ · ಚಿಂತಾಮಣಿ ಭೈರವ",
        titleEn: "2. Rishyadi Nyasa — Sage Tripurantaka, Sri Durga & Chintamani Bhairava",
        attrKn:
          "ಶಿರಸ್ಸಿನಲ್ಲಿ ತ್ರಿಪುರಾಂತಕ ಋಷಿ, ಮುಖದಲ್ಲಿ ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು, ಹೃದಯದಲ್ಲಿ ಶ್ರೀ ದುರ್ಗೀ ದೇವತಾ ಹಾಗೂ ಚಿಂತಾಮಣಿ ಭೈರವ, ಹ್ರೀಂ ಬೀಜಂ, ಕ್ಲೀಂ ಶಕ್ತಿಃ, ಕ್ರೌಂ ಕೀಲಕಂ — ಚತುರ್ವಿಧ ಪುರುಷಾರ್ಥ ಸಿದ್ಧಿಗಾಗಿ ಋಷ್ಯಾದಿ ನ್ಯಾಸ",
        img: NYASA_PORTRAITS_B64[1],
      },
      {
        titleKn: "೩. ಇ. ಕರ ನ್ಯಾಸಃ — ಹೆಬ್ಬೆರಳಿನಿಂದ ತೋರುಬೆರಳು ಹಾಗೂ ಎಲ್ಲಾ ಬೆರಳುಗಳ ಸ್ಪರ್ಶ ವಿಧಿ",
        titleEn: "3. Kara Nyasa — Consecrating Thumb, Index & All Fingers with Bija Mantras",
        attrKn:
          "ಓಂ ಕ್ರಾಂ ಅಂಗುಷ್ಠಾಭ್ಯಾಂ ನಮಃ · ಓಂ ಕ್ರೀಂ ತರ್ಜನೀಭ್ಯಾಂ ನಮಃ · ಓಂ ಕ್ರೂಂ ಮಧ್ಯಮಾಭ್ಯಾಂ ನಮಃ · ಓಂ ಕ್ರೈಂ ಅನಾಮಿಕಾಭ್ಯಾಂ ನಮಃ · ಓಂ ಕ್ರೌಂ ಕನಿಷ್ಠಿಕಾಭ್ಯಾಂ ನಮಃ · ಓಂ ಕ್ರಃ ಕರತಲಕರಪೃಷ್ಠಾಭ್ಯಾಂ ನಮಃ",
        img: NYASA_PORTRAITS_B64[2],
      },
      {
        titleKn: "೪. ಈ. ಅಂಗ ನ್ಯಾಸಃ — ದೇಹದ ೬ ಶಕ್ತಿಕೇಂದ್ರಗಳ (ಹೃದಯ, ಶಿರಸ್ಸು, ಶಿಖಾ, ಕವಚ, ನೇತ್ರತ್ರಯ, ಅಸ್ತ್ರ) ಪ್ರಜ್ವಲನ",
        titleEn: "4. Anga Nyasa — Glowing Power Points of the Body & Digbandha Aura",
        attrKn:
          "ಓಂ ಕ್ರಾಂ ಹೃದಯಾಯ ನಮಃ · ಓಂ ಕ್ರೀಂ ಶಿರಸೇ ಸ್ವಾಹಾ · ಓಂ ಕ್ರೂಂ ಶಿಖಾಯೈ ವೌಷಟ್ · ಓಂ ಕ್ರೈಂ ಕವಚಾಯ ಹುಂ · ಓಂ ಕ್ರೌಂ ನೇತ್ರತ್ರಯಾಯ ವೌಷಟ್ · ಓಂ ಕ್ರಃ ಅಸ್ತ್ರಾಯ ಫಟ್ · ಓಂ ಭೂರ್ಭುವಃ ಸುವಃ ಓಂ ಇತಿ ದಿಗ್ಬಂಧಃ",
        img: NYASA_PORTRAITS_B64[3],
      },
      {
        titleKn: "೫. ಉ. ಆವಾಹನ ಮಂತ್ರಃ — ಪೂಜಾಪೀಠ ಮತ್ತು ಕಲಶದಲ್ಲಿ ದೇವರ ಭಕ್ತಿಪೂರ್ವಕ ಆವಾಹನೆ-ಸ್ವಾಗತ",
        titleEn: "5. Avahana Mantra — Welcoming & Invoking the Divine Presence",
        attrKn:
          "ಆವಾಹಯಾಮಿ ಆವಾಹಿತೋ ಭವ · ಸ್ಥಾಪಯಾಮಿ ಸ್ಥಾಪಿತೋ ಭವ · ಸನ್ನಿಹಿತೋ ಭವ · ಸಮ್ಮುಖೋ ಭವ · ಅವಕುಂಠಿತೋ ಭವ · ವರದೋ ಭವ — ಪುಷ್ಪಾಂಜಲಿ ಸಮರ್ಪಿಸಿ ಇಷ್ಟದೇವತೆಯನ್ನು ಸ್ವಾಗತಿಸುವ ವಿಧಿ",
        img: NYASA_PORTRAITS_B64[4],
      },
    ];
    const ny =
      nyasaStanzaVisuals[stanzaIndex] ||
      nyasaStanzaVisuals[stanzaIndex % nyasaStanzaVisuals.length];
    return (
      <div className="w-full bg-[#1C1410] text-white overflow-hidden flex flex-col">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {ny.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {ny.titleEn}
          </span>
        </div>
        <div className="w-full overflow-hidden">
          <StanzaCardImgBox
            src={ny.img}
            alt={ny.titleEn}
            titleKn={ny.titleKn}
            subtitleKn={ny.titleEn}
            variant={stanzaIndex === 0 ? "landscape" : "default"}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            {ny.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 8D-3. Traiyambaka Stotram & Dwadasha Nama Stuti (Tab #6): Tryambakeshwara + All 12 Sacred Shiva Forms
  if (mantraId === "traiyambaka-stotram") {
    if (stanzaIndex === 1) {
      const shivaDwadashaForms = [
        {
          nameKn: "೧. ಶ್ರೀ ಭಗವನ್",
          nameEn: "1. Sri Bhagavan",
          descKn: "ಷಡ್ಗುಣೈಶ್ವರ್ಯ ಸಂಪನ್ನನಾದ ಸರ್ವಶ್ರೇಷ್ಠ ಪರಮೇಶ್ವರ ಶಿವ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.BHAGAVAN,
        },
        {
          nameKn: "೨. ಶ್ರೀ ವಿಶ್ವೇಶ್ವರಾಯ",
          nameEn: "2. Sri Vishweshwara",
          descKn: "ಸಕಲ ಬ್ರಹ್ಮಾಂಡದ ಅಧಿಪತಿಯಾದ ಕಾಶೀ ವಿಶ್ವನಾಥ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.VISHWESHWARA,
        },
        {
          nameKn: "೩. ಶ್ರೀ ಮಹಾದೇವಾಯ",
          nameEn: "3. Sri Mahadeva (Adiyogi)",
          descKn: "ಕೈಲಾಸ ಪರ್ವತದ ಮೇಲೆ ಧ್ಯಾನಮಗ್ನನಾದ ಆದಿಯೋಗಿ ಮಹಾದೇವ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.MAHADEVA,
        },
        {
          nameKn: "೪. ಶ್ರೀ ತ್ರಯಂಬಕಾಯ",
          nameEn: "4. Sri Tryambaka",
          descKn: "ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ ತ್ರಿನೇತ್ರಧಾರಿ ಮುಕ್ಕಣ್ಣ ತ್ರಯಂಬಕೇಶ್ವರ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.TRYAMBAKA,
        },
        {
          nameKn: "೫. ಶ್ರೀ ತ್ರಿಪುರಾಂತಕಾಯ",
          nameEn: "5. Sri Tripurantaka",
          descKn: "ಮೇರು ಧನುಸ್ಸು ಹಿಡಿದು ತ್ರಿಪುರಗಳನ್ನು ಸಂಹರಿಸಿದ ದಿವ್ಯ ರಥಾರೂಢ ಶಿವ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.TRIPURANTAKA,
        },
        {
          nameKn: "೬. ಶ್ರೀ ತ್ರಿಕಾಗ್ನಿಕಾಲಾಯ",
          nameEn: "6. Sri Trikagnikala",
          descKn: "ಗಾರ್ಹಪತ್ಯ-ಆಹವನೀಯ-ದಕ್ಷಿಣಾಗ್ನಿ ಹಾಗೂ ಮಹಾಕಾಲಚಕ್ರ ನಿಯಾಮಕ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.TRIKAGNIKALA,
        },
        {
          nameKn: "೭. ಶ್ರೀ ಕಾಲಾಗ್ನಿರುದ್ರಾಯ",
          nameEn: "7. Sri Kalagnirudra",
          descKn: "ಪ್ರಳಯಾಗ್ನಿಯಂತೆ ಅಜ್ಞಾನ-ಪಾಪಗಳನ್ನು ಭಸ್ಮ ಮಾಡುವ ತೇಜೋಮಯ ರುದ್ರ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.KALAGNIRUDRA,
        },
        {
          nameKn: "೮. ಶ್ರೀ ನೀಲಕಂಠಾಯ",
          nameEn: "8. Sri Neelakantha",
          descKn: "ಸಮುದ್ರಮಥನದ ಹಾಲಾಹಲ ವಿಷವನ್ನು ಕಂಠದಲ್ಲಿ ಧರಿಸಿದ ಕರುಣಾಮಯಿ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.NEELAKANTHA,
        },
        {
          nameKn: "೯. ಶ್ರೀ ಮೃತ್ಯುಂಜಯಾಯ",
          nameEn: "9. Sri Mrityunjaya",
          descKn: "ಅಮೃತ ಕಲಶಧಾರಿಯಾಗಿ ಮೃತ್ಯು ಭಯ ನೀಗಿಸುವ ಮಹಾಮೃತ್ಯುಂಜಯ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.MRITYUNJAYA,
        },
        {
          nameKn: "೧೦. ಶ್ರೀ ಸರ್ವೇಶ್ವರಾಯ",
          nameEn: "10. Sri Sarveshwara",
          descKn: "ಸಕಲ ಚರಾಚರ ಜೀವಿಗಳಿಗೆ ಮತ್ತು ದೇವತೆಗಳಿಗೆ ಸರ್ವೋತ್ತಮ ಪ್ರಭು",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.SARVESHWARA,
        },
        {
          nameKn: "೧೧. ಶ್ರೀ ಸದಾಶಿವಾಯ",
          nameEn: "11. Sri Sadashiva",
          descKn: "ಪಂಚಬ್ರಹ್ಮ ಪಂಚಮುಖ ಸ್ವರೂಪಿ ನಿತ್ಯ ಮಂಗಳಕರ ಸದಾಶಿವ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.SADASHIVA,
        },
        {
          nameKn: "೧೨. ಶ್ರೀಮನ್ಮಹಾದೇವಾಯ ನಮಃ",
          nameEn: "12. Sri Srimanmahadeva",
          descKn: "ಪಾರ್ವತಿ-ನಂದಿ ಸಹಿತ ಸಕಲ ಶಕ್ತಿ-ಸೌಭಾಗ್ಯ ಶೋಭಿತ ಮಹಾದೇವ",
          img: SHIVA_DWADASHA_NAMA_PORTRAITS_B64.SRIMANMAHADEVA,
        },
      ];
      return (
        <div className="w-full bg-[#1C1410] text-white overflow-hidden">
          <div className="px-4 py-2.5 bg-[#241913] border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
              ದ್ವಾದಶ ನಾಮ ಸ್ತುತಿ — ಪರಮಶಿವನ ೧೨ ದಿವ್ಯ ಸ್ವರೂಪಗಳ ನೈಜ ದರ್ಶನ
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Dwadasha Nama Stuti · All 12 Sacred Forms of Lord Shiva
            </span>
          </div>
          <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 bg-[#120C09]">
            {shivaDwadashaForms.map((f, fIdx) => (
              <div
                key={fIdx}
                className="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col justify-between"
              >
                <div className="px-3 py-1.5 bg-[#241913] border-b border-amber-500/20">
                  <div className="text-xs font-bold text-amber-300 font-serif-sacred truncate">
                    {f.nameKn}
                  </div>
                </div>
                <StanzaCardImgBox
                  src={f.img}
                  alt={f.nameEn}
                  titleKn={f.nameKn}
                  subtitleKn={f.nameEn}
                  variant="compactGrid"
                />
                <div className="px-3 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center space-y-0.5">
                  <div className="text-[11px] font-semibold text-amber-200">{f.nameEn}</div>
                  <div className="text-[10px] text-stone-300 leading-snug">{f.descKn}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stanzaIndex === 0) {
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ (ಸಂಪುಟಿತ ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Samputita Mahamrityunjaya Mantra
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src="/assets/aistudio/TAB__06_Stanza_1_clean.mp4"
              alt="Samputita Mahamrityunjaya Mantra Video"
              titleKn="ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ (ಸಂಪುಟಿತ ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ)"
              subtitleKn="Samputita Mahamrityunjaya Mantra"
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
            <div className="text-xs font-bold text-amber-300 font-serif-sacred">
              ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ ಸುಗಂಧಿಂ ಪುಷ್ಟಿವರ್ಧನಮ್ · ಉರ್ವಾರುಕಮಿವ ಬಂಧನಾನ್ಮೃತ್ಯೋರ್ಮುಕ್ಷೀಯ ಮಾಽಮೃತಾತ್
            </div>
            <div className="text-[11px] text-stone-300">
              ಮೃತ್ಯು ಭಯ ನಿವಾರಿಸಿ ಅಮೃತತ್ವ ಮತ್ತು ದೀರ್ಘಾಯುಷ್ಯವನ್ನು ಕರುಣಿಸುವ ಸಂಪುಟಿತ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ ದರ್ಶನ
            </div>
          </div>
        </div>
      );
    }

    if (stanzaIndex === 2) {
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              ೩. ಮೃತ್ಯುಂಜಯಾಯ ರುದ್ರಾಯ ನೀಲಕಂಠಾಯ ಶಂಭವೇ — ಅಮೃತೇಶ್ವರ ಮಂತ್ರ
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Mrityunjaya Rudra Nilakantha Shambhu Mantra
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={MRITYUNJAYA_FORMS_PORTRAITS_B64[0] || shivaImg}
              alt="Mrityunjaya Rudra Nilakantha Shambhu"
              titleKn="ಮೃತ್ಯುಂಜಯಾಯ ರುದ್ರಾಯ ನೀಲಕಂಠಾಯ ಶಂಭವೇ"
              subtitleKn="Mrityunjaya Rudra Nilakantha Shambhu Mantra"
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
            <div className="text-[11px] text-amber-200 leading-snug">
              ಮೃತ್ಯುಂಜಯ, ರುದ್ರ, ನೀಲಕಂಠ, ಶಂಭು, ಅಮೃತೇಶ್ವರ, ಸರ್ವ ಮತ್ತು ಮಹಾದೇವಾಯ ನಮಃ
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಮಹಾಮೃತ್ಯುಂಜಯ ಶಿವಲಿಂಗ ದರ್ಶನ (ಓಂ ಹೌಂ ಜೂಂ ಸಃ)
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Tryambakeshwara Shiva & Linga
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src="/assets/aistudio/Tab__06_main_Image_d2b6a4b3.png"
            alt="Tryambakeshwara Shiva Linga"
            titleKn="ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಮಹಾಮೃತ್ಯುಂಜಯ ಶಿವಲಿಂಗ ದರ್ಶನ"
            subtitleKn="Tryambakeshwara Shiva & Linga"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-bold text-amber-300 font-serif-sacred">
            ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ ಸುಗಂಧಿಂ ಪುಷ್ಟಿವರ್ಧನಮ್ · ಉರ್ವಾರುಕಮಿವ ಬಂಧನಾನ್ಮೃತ್ಯೋರ್ಮುಕ್ಷೀಯ ಮಾಽಮೃತಾತ್
          </div>
          <div className="text-[11px] text-stone-300">
            ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ರುದ್ರ ತ್ರಿಮುಖ ಜ್ಯೋತಿರ್ಲಿಂಗ ಮತ್ತು ಅಮೃತಕಲಶಾಭಿಷೇಕ ಮಾಡುವ ಮುಕ್ಕಣ್ಣ ತ್ರಯಂಬಕೇಶ್ವರ ಸದಾಶಿವ
          </div>
        </div>
      </div>
    );
  }

  // 8D-3b. Lakshmi Gayatri Mantra (Tab #7): Custom Lakshmi Gayatri Portrait
  if (mantraId === "lakshmi-gayatri-mantra") {
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ ದರ್ಶನ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Lakshmi Gayatri Devi
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src="/assets/aistudio/Tab07-_Lakshmi_gayatri_Staza_place_990d3148.png"
            alt="Goddess Sri Mahalakshmi Gayatri"
            titleKn="ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ ದೇವಿ"
            subtitleKn="Lakshmi Gayatri Devi"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಮಹಾಲಕ್ಷ್ಮೀ ಚ ವಿದ್ಮಹೇ । ವಿಷ್ಣು ಪತ್ನೀ ಚ ಧೀಮಹೇ । ತನ್ನೋ ಲಕ್ಷ್ಮಿಃ ಪ್ರಚೋದಯಾತ್ ॥
          </div>
          <div className="text-[11px] text-stone-300">
            ಅಷ್ಟೈಶ್ವರ್ಯ ಮತ್ತು ಸಕಲ ಸೌಭಾಗ್ಯಗಳನ್ನು ಪ್ರೇರೇಪಿಸುವ ವಿಷ್ಣುಪತ್ನಿ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ ದರ್ಶನ
          </div>
        </div>
      </div>
    );
  }

  // 8D-4. Annapoorneshwari Mantra (Tab #8): Stanza 1 Animated Video + Poster
  if (mantraId === "annapoorneshwari-mantra") {
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಕಾಶೀಪುರಾಧೀಶ್ವರೀ ಶ್ರೀ ಅನ್ನಪೂರ್ಣೇಶ್ವರೀ ದೇವಿ ದರ್ಶನ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Goddess Sri Annapoorneshwari
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src="/assets/aistudio/Tab08_Annapoorneshwari_Stanza1_45661aeb.mp4"
            alt="Goddess Sri Annapoorneshwari"
            titleKn="ಕಾಶೀಪುರಾಧೀಶ್ವರೀ ಶ್ರೀ ಅನ್ನಪೂರ್ಣೇಶ್ವರೀ ದೇವಿ"
            subtitleKn="Goddess Sri Annapoorneshwari"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-bold text-amber-300 font-serif-sacred">
            ನಿತ್ಯಾನಂದಕರೀ ವರಾಭಯಕರೀ ಸೌಂದರ್ಯರತ್ನಾಕರೀ · ನಿರ್ಧೂತಾಖಿಲಘೋರಪಾವನಕರೀ ಪ್ರತ್ಯಕ್ಷಮಾಹೇಶ್ವರೀ
          </div>
          <div className="text-[11px] text-stone-300">
            ಸುವರ್ಣ ಅಕ್ಷಯಪಾತ್ರೆ ಮತ್ತು ರತ್ನದ ಸೌಟು ಹಿಡಿದು ಸಾಕ್ಷಾತ್ ಶಂಕರನಿಗೇ ಭಿಕ್ಷೆ ನೀಡಿ ಜಗತ್ತಿಗೆ ಅನ್ನ-ಜ್ಞಾನ-ವೈರಾಗ್ಯ ಕರುಣಿಸುವ ತಾಯಿ
          </div>
        </div>
      </div>
    );
  }

  // 8D-4b. Sankalpa Mantra (Tab #0): Jambudweepa Cosmic Geography & Recitation-Synced Region Highlighter
  if (mantraId === "sankalpa-mantra") {
    if (stanzaIndex === 0) {
      return <SankalpaGeoAnimatorCard />;
    }

    const rashiAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    const renderKalachakraSvg = (isFullPage: boolean) => (
      <svg
        viewBox="0 0 320 175"
        className={
          isFullPage
            ? "w-full h-full max-h-full mx-auto block"
            : "w-full max-w-[330px] h-auto mx-auto block"
        }
        role="img"
        aria-label="Animated Vedic Kalachakra Wheel with 12 Rashis and Central Sankalpa Flame"
      >
        <defs>
          <radialGradient id="kalaCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#D97706" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="82" r="68" fill="url(#kalaCoreGrad)" className="animate-gayatri-sun" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 160 82"
            to="360 160 82"
            dur="18s"
            repeatCount="indefinite"
          />
          <circle cx="160" cy="82" r="58" fill="none" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1.3" />
          <circle cx="160" cy="82" r="42" fill="none" stroke="#FDE047" strokeOpacity="0.5" strokeWidth="1.1" />
          {rashiAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 160 + Math.cos(rad) * 26;
            const y1 = 82 + Math.sin(rad) * 26;
            const x2 = 160 + Math.cos(rad) * 58;
            const y2 = 82 + Math.sin(rad) * 58;
            return (
              <g key={deg}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FBBF24" strokeOpacity="0.5" strokeWidth="1.1" />
                <circle cx={x2} cy={y2} r="3.4" fill="#FEF08A" />
              </g>
            );
          })}
        </g>
        <circle cx="160" cy="82" r="24" fill="#9A3412" stroke="#FDE047" strokeWidth="1.6" className="animate-bija-glow" />
        <text x="160" y="85.5" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="bold">
          ಕಾಲಚಕ್ರ
        </text>
        <text x="160" y="162" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontWeight="bold">
          ಸಂವತ್ಸರ · ಆಯನ · ಋತು · ಮಾಸ · ತಿಥಿ · ನಕ್ಷತ್ರ · ಗೋತ್ರ-ನಾಮ ಫಲಪ್ರಾಪ್ತಿ
        </text>
      </svg>
    );

    const kalaImg =
      SANKALPA_KALACHAKRA_PUJA_B64 || SANKALPA_JAMBUDWEEPA_HERO_B64 || ganeshaImg;
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಪಂಚಾಂಗ ಕಾಲಚಕ್ರ ಮತ್ತು ಸ್ವಗೃಹ ಪೂಜಾ ಸಂಕಲ್ಪ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Animated Kalachakra Wheel
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={kalaImg}
            alt="Vedic Kalachakra Wheel Blessing Home Puja Altar Swagrihe"
            titleKn="ಶಾಲಿವಾಹನ ಶಕ ಕಾಲಚಕ್ರ · ಗೋತ್ರ-ನಾಮ ಸಂಕಲ್ಪ"
            subtitleKn="Samvatsara · Rashi · Nakshatra · Phala Prapti"
            companionAnimation={renderKalachakraSvg}
          />
          <AnimatedZoomBox
            titleKn="ಪಂಚಾಂಗ ಕಾಲಚಕ್ರ · 12 Rashis Animated Wheel"
            subtitleKn="Samvatsara · Ayana · Ritu · Masa · Tithi · Nakshatra · Gotra-Nama"
            companionImageSrc={kalaImg}
            companionImageAlt="Vedic Kalachakra Wheel Blessing Home Puja Altar Swagrihe"
            renderSvg={renderKalachakraSvg}
          />
        </div>
        <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            ಪಂಚಾಂಗ ಕಾಲಗಣನೆ ಮತ್ತು ಗೋತ್ರ-ನಾಮ ಸ್ಮರಣೆಯಿಂದ ಕುಟುಂಬ ಕ್ಷೇಮ-ಆರೋಗ್ಯ-ಐಶ್ವರ್ಯ ಸಂಕಲ್ಪ ಸಿದ್ಧಿ
          </div>
        </div>
      </div>
    );
  }

  // 8D-5. Ishta Kamyartha Mantra (Tab #11): Animated Cosmic Bija & Pranava Jyoti Explainer
  if (mantraId === "ishta-kamyartha-mantra") {
    const bijaNodes = [
      { sym: "ಓಂ", role: "ಪ್ರಣವ ಜ್ಯೋತಿ", ang: -90 },
      { sym: "ಹ್ರೀಂ", role: "ಮಾಯಾ ಬೀಜ", ang: -45 },
      { sym: "ಶ್ರೀಂ", role: "ಶಕ್ತಿ ಉಗಮ", ang: 0 },
      { sym: "ಕ್ರೌಂ", role: "ಕೀಲಕ", ang: 45 },
      { sym: "ಕ್ಷಿ", role: "ಸದ್ಬುದ್ಧಿ", ang: 90 },
      { sym: "ಐಂ", role: "ವಾಗ್ಬೀಜ", ang: 135 },
      { sym: "ಹ್ರಾಂ", role: "ಶಿವತೇಜ", ang: 180 },
      { sym: "ಹಂ", role: "ಆಕಾಶ ಭಾವ", ang: 225 },
    ];
    const renderBijaMandalaSvg = (isFullPage: boolean) => (
      <svg
        viewBox="0 0 320 185"
        className={
          isFullPage
            ? "w-full h-full max-h-full mx-auto block"
            : "w-full max-w-[320px] h-auto mx-auto block"
        }
        role="img"
        aria-label="Animated 8 Bija Mantra Pranava Jyoti Mandala"
      >
        <defs>
          <radialGradient id="bijaCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="92" r="76" fill="url(#bijaCoreGrad)" className="animate-bija-glow" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 160 92"
            to="360 160 92"
            dur="18s"
            repeatCount="indefinite"
          />
          <circle
            cx="160"
            cy="92"
            r="64"
            fill="none"
            stroke="#F59E0B"
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />
          {bijaNodes.map((b, i) => {
            const rad = (b.ang * Math.PI) / 180;
            const x = 160 + Math.cos(rad) * 64;
            const y = 92 + Math.sin(rad) * 64;
            return (
              <g key={i}>
                <line
                  x1="160"
                  y1="92"
                  x2={x}
                  y2={y}
                  stroke="#FBBF24"
                  strokeOpacity="0.45"
                  strokeWidth="1.1"
                />
                <circle cx={x} cy={y} r="13" fill="#2A1810" stroke="#FBBF24" strokeWidth="1.3" />
                <text
                  x={x}
                  y={y + 3}
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="9.5"
                  fontWeight="bold"
                >
                  {b.sym}
                </text>
              </g>
            );
          })}
        </g>
        <circle cx="160" cy="92" r="24" fill="#9A3412" stroke="#FDE047" strokeWidth="1.8" />
        <text x="160" y="96" textAnchor="middle" fill="#FEF08A" fontSize="14" fontWeight="bold">
          ಪ್ರಣವ
        </text>
      </svg>
    );
    const bijaImg = "/assets/aistudio/Tab11_ishtakamarthya__Main_Image_f0aa30fa.png";
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಸಿದ್ಧಿ ದರ್ಶನ (Animated 8-Bija Mandala)
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Pranava Jyoti Siddhi
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={bijaImg}
            alt="Ishta Kamyartha Pranava Jyoti"
            titleKn="ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಸಿದ್ಧಿ ಮಂಡಲ"
            subtitleKn="Ishta Kamyartha Pranava Jyoti"
            companionAnimation={renderBijaMandalaSvg}
          />
          <AnimatedZoomBox
            titleKn="ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಮಂಡಲ (Animated 8-Bija Mandala)"
            subtitleKn="ಓಂ · ಹ್ರೀಂ · ಶ್ರೀಂ · ಕ್ರೌಂ · ಕ್ಷಿ · ಐಂ · ಹ್ರಾಂ · ಹಂ"
            companionImageSrc={bijaImg}
            companionImageAlt="Ishta Kamyartha Pranava Jyoti"
            className="bg-[#120C09] border-t border-amber-500/20 px-3 py-2.5"
            renderSvg={(isFullPage) => (
              <div className={isFullPage ? "w-full h-full flex flex-col items-center justify-center gap-1.5" : "space-y-1.5"}>
                <div className={isFullPage ? "w-full flex-1 min-h-0 flex items-center justify-center" : ""}>
                  {renderBijaMandalaSvg(isFullPage)}
                </div>
                <div className="text-[11px] text-amber-200/95 text-center leading-snug shrink-0">
                  &apos;ಓಂ&apos;ಕಾರವೇ ಪ್ರಣವ ಜ್ಯೋತಿ · &apos;ಹ್ರೀಂ&apos;ಕಾರವೇ ಮಾಯಾ ಬೀಜ · &apos;ಶ್ರೀಂ&apos;ಕಾರವೇ ಶಕ್ತಿಯ ಉಗಮ · &apos;ಕ್ರೌಂ&apos;ಕಾರವೇ ಕೀಲಕ · &apos;ಕ್ಷಿ&apos;ಕಾರದಿಂದ ಸದ್ಬುದ್ಧಿಯ ಉದಯ · &apos;ಐಂ ಹ್ರಾಂ ಹಂ&apos;
                </div>
              </div>
            )}
          />
        </div>
        <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-stone-300 text-center">
            ಆತ್ಮಜ್ಯೋತಿಯನ್ನು ಬೆಳಗಿಸಿ ಸಕಲ ಧರ್ಮಬದ್ಧ ಇಷ್ಟಕಾಮ್ಯಾರ್ಥಗಳನ್ನು ನೆರವೇರಿಸುವ ದಿವ್ಯ ಮಂತ್ರ ದರ್ಶನ
          </div>
        </div>
      </div>
    );
  }

  // 8D-5b. Moola Gayatri Mantra (Tab #05): Bespoke Cosmos Image + Animated 3-World Savitur Enlightenment SVG
  if (mantraId === "gayatri-mantra-moola" || mantraId === "gayatri-mantra") {
    const renderGayatriCosmosSvg = (isFullPage: boolean) => (
      <svg
        viewBox="0 0 320 175"
        className={
          isFullPage
            ? "w-full h-full max-h-full mx-auto block"
            : "w-full max-w-[320px] h-auto mx-auto block"
        }
        role="img"
        aria-label="Animated Cosmic Gayatri Mantra Three Worlds and Savitur Radiance"
      >
        <defs>
          <radialGradient id="savitrCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="84" r="74" fill="none" stroke="#FBBF24" strokeOpacity="0.38" strokeWidth="1.2" className="animate-ring-pulse" />
        <circle cx="160" cy="84" r="54" fill="none" stroke="#FB923C" strokeOpacity="0.5" strokeWidth="1.2" />
        <circle cx="160" cy="84" r="35" fill="none" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 160 84"
            to="360 160 84"
            dur="16s"
            repeatCount="indefinite"
          />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const r = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={160 + Math.cos(r) * 26}
                y1={84 + Math.sin(r) * 26}
                x2={160 + Math.cos(r) * 76}
                y2={84 + Math.sin(r) * 76}
                stroke="#FDE047"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            );
          })}
        </g>
        <circle cx="160" cy="84" r="24" fill="url(#savitrCore)" className="animate-gayatri-sun">
          <animate attributeName="r" values="22;27;22" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <text x="160" y="88" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="bold">
          ಓಂ · ತತ್
        </text>
        <text x="160" y="16" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontWeight="bold">
          ಸುವಃ (ಸ್ವರ್ಲೋಕ · ಆತ್ಮಪ್ರಕಾಶ)
        </text>
        <text x="52" y="87" textAnchor="middle" fill="#FDBA74" fontSize="8.5" fontWeight="bold">
          ಭುವಃ (ಪ್ರಾಣ)
        </text>
        <text x="268" y="87" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontWeight="bold">
          ಭೂಃ (ಭೂಮಿ)
        </text>
        <text x="160" y="165" textAnchor="middle" fill="#FCD34D" fontSize="9" fontWeight="bold">
          ಧಿಯೋ ಯೋ ನಃ ಪ್ರಚೋದಯಾತ್ — ಸದ್ಬುದ್ಧಿ ಪ್ರಕಾಶ
        </text>
      </svg>
    );
    const gayatriImg =
      GAYATRI_UNIVERSE_COSMOS_B64 || GAYATRI_STUTI_PORTRAITS_B64[3] || saraswatiImg;
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ · Cosmic Universe Gayatri Animation
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Rigveda 3.62.10 · Bhuh · Bhuvah · Suvah
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={gayatriImg}
            alt="Cosmic Universe Gayatri Savitur Radiance"
            titleKn="ಶ್ರೀ ಗಾಯತ್ರೀ ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ"
            subtitleKn="ಓಂ ಭೂರ್ಭುವಃ ಸುವಃ · ತತ್ ಸವಿತುರ್ವರೇಣ್ಯಂ"
            companionAnimation={renderGayatriCosmosSvg}
          />
          <AnimatedZoomBox
            titleKn="ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ (Cosmic Gayatri 3-Worlds Animation)"
            subtitleKn="ಭೂಃ · ಭುವಃ · ಸುವಃ — ಸದ್ಬುದ್ಧಿ ಪ್ರಕಾಶ"
            companionImageSrc={gayatriImg}
            companionImageAlt="Cosmic Universe Gayatri Savitur Radiance"
            renderSvg={renderGayatriCosmosSvg}
          />
        </div>
        <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            ಮೂರು ಲೋಕಗಳನ್ನು ಬೆಳಗುವ ಸವಿತೃ ತೇಜಸ್ಸು ನಮ್ಮೆಲ್ಲರ ಬುದ್ಧಿಯನ್ನು ಸನ್ಮಾರ್ಗದಲ್ಲಿ ಪ್ರೇರೇಪಿಸಲಿ
          </div>
        </div>
      </div>
    );
  }

  // 8D-5c. Saraswati Vandana Mantra (Tab #09): Dedicated White Lotus Saraswati Portraits
  if (mantraId === "saraswati-vandana-mantra") {
    const saraswatiFrames = [
      {
        titleKn: "೧. ಸರಸ್ವತಿ ನಮಸ್ತುಭ್ಯಂ ವರದೇ ಕಾಮರೂಪಿಣಿ — ವಿದ್ಯಾರಂಭ ಸಿದ್ಧಿ ದರ್ಶನ",
        titleEn: "1. Saraswati Namastubhyam · Vidyarambha",
        attrKn: "ಶ್ವೇತಪದ್ಮಾಸೀನಳಾಗಿ ವೀಣೆ ಹಿಡಿದು ವಿದ್ಯಾರಂಭ ಮಾಡುವ ಭಕ್ತರಿಗೆ ಸಕಲ ಸಿದ್ಧಿ ಕರುಣಿಸುವ ತಾಯಿ ಶಾರದಾ ಸರಸ್ವತಿ",
        img: "/assets/aistudio/tab09_saraswati_stanza1_64b209ca.png",
      },
      {
        titleKn: "೨. ಯಾ ಕುಂದೇಂದು ತುಷಾರಹಾರಧವಳಾ — ಶುಭ್ರವಸ್ತ್ರಾವೃತಾ ವೀಣಾವರದಂಡಮಂಡಿತಕರಾ",
        titleEn: "2. Ya Kundendu Tushara Hara Dhavala",
        attrKn: "ಮಲ್ಲಿಗೆ, ಚಂದ್ರ, ಹಿಮದಂತೆ ಶುಭ್ರಳಾಗಿ ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ಶಂಕರರಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಜ್ಞಾನದೇವಿ ಮಹಾಸರಸ್ವತಿ",
        img: "/assets/aistudio/Tab09_saraswati__staza02_f775b689.png",
      },
    ];
    const sf = saraswatiFrames[stanzaIndex % saraswatiFrames.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">{sf.titleKn}</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">{sf.titleEn}</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox src={sf.img} alt={sf.titleEn} titleKn={sf.titleKn} subtitleKn={sf.titleEn} />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{sf.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8D-5d. Lingashtakam (Tab #17 — 9 Stanzas): Stanza-Meaning-Matched Sadashiva Linga Artworks
  if (mantraId === "lingashtakam") {
    const lingaStanzas = [
      {
        titleKn: "೧. ಬ್ರಹ್ಮಮುರಾರಿ ಸುರಾರ್ಚಿತ ಲಿಂಗಂ — ನಿರ್ಮಲಭಾಸಿತ ಶೋಭಿತ ಲಿಂಗಮ್",
        titleEn: "1. Worshipped by Brahma, Vishnu & All Devas",
        attrKn: "ಬ್ರಹ್ಮ, ಮಹಾವಿಷ್ಣು ಮತ್ತು ಸಮಸ್ತ ದೇವತೆಗಳಿಂದ ಪೂಜಿತ, ಜನ್ಮ-ದುಃಖ ನಾಶಕ ನಿರ್ಮಲ ಸದಾಶಿವಲಿಂಗ ದರ್ಶನ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[0] || LINGASHTAKAM_SHIVA_B64,
      },
      {
        titleKn: "೨. ದೇವಮುನಿ ಪ್ರವರಾರ್ಚಿತ ಲಿಂಗಂ — ಕಾಮದಹನ ಕರುಣಾಕರ ಲಿಂಗಮ್",
        titleEn: "2. Revered by Sages & Destroyer of Ravan's Pride",
        attrKn: "ದೇವರ್ಷಿ-ಮುನಿಗಳಿಂದ ಅರ್ಚಿತ, ಕಾಮದಹನ ಮತ್ತು ರಾವಣನ ದರ್ಪವನ್ನು ಮುರಿದ ಕರುಣಾಕರ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[1],
      },
      {
        titleKn: "೩. ಸರ್ವಸುಗಂಧಿ ಸುಲೇಪಿತ ಲಿಂಗಂ — ಬುದ್ಧಿವಿವರ್ಧನ ಕಾರಣ ಲಿಂಗಮ್",
        titleEn: "3. Anointed with Fragrant Sandalwood — Siddha-Surasura Archita",
        attrKn: "ದಿವ್ಯ ಸುಗಂಧ ದ್ರವ್ಯ-ಶ್ರೀಗಂಧ ಲೇಪಿತ, ಸಿದ್ಧ-ಸುರಾಸುರ ವಂದಿತ ಮತ್ತು ಬುದ್ಧಿಶಕ್ತಿ ವರ್ಧಿಸುವ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[2],
      },
      {
        titleKn: "೪. ಕನಕ-ಮಹಾಮಣಿ ಭೂಷಿತ ಲಿಂಗಂ — ಫಣಿಪತಿ ವೇಷ್ಟಿತ ಶೋಭಿತ ಲಿಂಗಮ್",
        titleEn: "4. Adorned with Gold, Gems & Vasuki Serpent",
        attrKn: "ಸುವರ್ಣ-ನವರತ್ನ ಭೂಷಿತ, ನಾಗರಾಜ ವಾಸುಕಿ ಸುತ್ತುವರಿದ ಹಾಗೂ ದಕ್ಷಯಜ್ಞ ನಾಶಕ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[3],
      },
      {
        titleKn: "೫. ಕುಂಕುಮ-ಚಂದನ ಲೇಪಿತ ಲಿಂಗಂ — ಪಂಕಜಹಾರ ಸುಶೋಭಿತ ಲಿಂಗಮ್",
        titleEn: "5. Smeared with Kumkuma-Chandana & Lotus Garlands",
        attrKn: "ಕುಂಕುಮ-ಚಂದನ ಲೇಪಿತ, ಕಮಲ ಪುಷ್ಪಮಾಲೆ ಶೋಭಿತ ಹಾಗೂ ಸಂಚಿತ ಪಾಪಗಳನ್ನು ನಾಶಮಾಡುವ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[4],
      },
      {
        titleKn: "೬. ದೇವಗಣಾರ್ಚಿತ ಸೇವಿತ ಲಿಂಗಂ — ಭಾವೈರ್ಭಕ್ತಿಭಿರೇವ ಚ ಲಿಂಗಮ್",
        titleEn: "6. Shining Like Ten Million Suns & Worshipped with Pure Bhakti",
        attrKn: "ಕೋಟಿ ಸೂರ್ಯಪ್ರಭೆಯಂತೆ ಪ್ರಜ್ವಲಿಸುವ, ಕೇವಲ ಶುದ್ಧ ಭಾವ-ಭಕ್ತಿಯಿಂದ ಸೇವಿಸಲ್ಪಡುವ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[5],
      },
      {
        titleKn: "೭. ಅಷ್ಟದಳೋಪರಿವೇಷ್ಟಿತ ಲಿಂಗಂ — ಸರ್ವಸಮುದ್ಭವ ಕಾರಣ ಲಿಂಗಮ್",
        titleEn: "7. Enshrined on Eight-Petaled Lotus & Destroyer of Eight Poverties",
        attrKn: "ಅಷ್ಟದಳ ಕಮಲದ ಮೇಲೆ ವಿರಾಜಮಾನ, ಅಷ್ಟದಾರಿದ್ರ್ಯ ವಿನಾಶಕ ಮತ್ತು ಸೃಷ್ಟಿ-ಮೂಲ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[6],
      },
      {
        titleKn: "೮. ಸುರಗುರು-ಸುರವರ ಪೂಜಿತ ಲಿಂಗಂ — ಸುರವನಪುಷ್ಪ ಸದಾರ್ಚಿತ ಲಿಂಗಮ್",
        titleEn: "8. Worshipped with Celestial Parijata Blossoms",
        attrKn: "ಬೃಹಸ್ಪತಿ-ಇಂದ್ರಾದಿ ದೇವತೆಗಳಿಂದ ಕಲ್ಪವೃಕ್ಷ-ಪಾರಿಜಾತ ಪುಷ್ಪಗಳಿಂದ ನಿತ್ಯಪೂಜಿತ ಪರಮಪದ ಸದಾಶಿವಲಿಂಗ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[7],
      },
      {
        titleKn: "೯. ಲಿಂಗಾಷ್ಟಕ ಫಲಶ್ರುತಿಃ — ಶಿವಲೋಕಮವಾಪ್ನೋತಿ ಶಿವೇನ ಸಹ ಮೋದತೇ",
        titleEn: "9. Phalashruti — Attaining Shivaloka & Eternal Bliss with Shiva",
        attrKn: "ಶಿವಸನ್ನಿಧಿಯಲ್ಲಿ ಈ ಲಿಂಗಾಷ್ಟಕ ಪಠಿಸುವ ಭಕ್ತರು ಪರಮ ಶಿವಲೋಕವನ್ನು ಸೇರಿ ಸದಾಶಿವನೊಡನೆ ಆನಂದಿಸುತ್ತಾರೆ",
        img: LINGASHTAKAM_STANZA_PORTRAITS_B64[8],
      },
    ];
    const ls = lingaStanzas[stanzaIndex] || lingaStanzas[stanzaIndex % lingaStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {ls.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {ls.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={ls.img}
            alt={ls.titleEn}
            titleKn={ls.titleKn}
            subtitleKn={ls.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{ls.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8D-5e. Shiva Manasa Puja Stotram (Tab #39 — 5 Stanzas): Mental Worship Scene per Stanza
  if (mantraId === "shiva-manasa-stotram") {
    const manasaStanzas = [
      {
        titleKn: "೧. ರತ್ನೈಃ ಕಲ್ಪಿತಮಾಸನಂ ಹಿಮಜಲೈಃ ಸ್ನಾನಂ — ಮಾನಸ ಪೂಜಾ ಸಿಂಹಾಸನ ಮತ್ತು ಅಭಿಷೇಕ",
        titleEn: "1. Jeweled Throne, Himajala Bath, Silk & Bilva Leaves",
        attrKn: "ರತ್ನಸಿಂಹಾಸನ, ಹಿಮಜಲ ಸ್ನಾನ, ದಿವ್ಯ ವಸ್ತ್ರ-ಆಭರಣ, ಶ್ರೀಗಂಧ, ಕಸ್ತೂರಿ ಮತ್ತು ಬಿಲ್ವಪತ್ರೆಗಳಿಂದ ಹೃದಯದಲ್ಲಿ ಮಾನಸ ಪೂಜೆ",
        img: SHIVA_MANASA_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೨. ಸೌವರ್ಣೇ ನವರತ್ನಖಂಡರಚಿತೇ ಪಾತ್ರೇ — ನೈವೇದ್ಯ ಮತ್ತು ಪಂಚಾಮೃತಾರ್ಪಣೆ",
        titleEn: "2. Golden Navaratna Vessel Payasam & Panchamrita Naivedya",
        attrKn: "ನವರತ್ನಖಚಿತ ಸ್ವರ್ಣಪಾತ್ರೆಯಲ್ಲಿ ತುಪ್ಪ-ಪಾಯಸ, ಪಂಚಭಕ್ಷ್ಯ, ದಿವ್ಯ ಪಾನೀಯ, ಕರ್ಪೂರ ಹಾಗೂ ತಾಂಬೂಲದ ಮಾನಸ ಸಮರ್ಪಣೆ",
        img: SHIVA_MANASA_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೩. ಛತ್ರಂ ಚಾಮರಯೋರ್ಯುಗಂ ವ್ಯಜನಕಂ — ಷೋಡಶೋಪಚಾರ ನೃತ್ಯ-ಗೀತ-ಸ್ತುತಿ",
        titleEn: "3. Royal Umbrella, Chamara Whisks, Mirror, Veena & Dance",
        attrKn: "ಶ್ವೇತಛತ್ರ, ಚಾಮರ, ದರ್ಪಣ, ವೀಣೆ-ಮೃದಂಗ-ಶಂಖನಾದ, ಸಾಷ್ಟಾಂಗ ನಮಸ್ಕಾರ ಮತ್ತು ಭಕ್ತಿಯ ನೃತ್ಯ ಸಮರ್ಪಣೆ",
        img: SHIVA_MANASA_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೪. ಆತ್ಮಾ ತ್ವಂ ಗಿರಿಜಾ ಮತಿಃ ಸಹಚರಾಃ ಪ್ರಾಣಾಃ — ದೇಹವೇ ದೇವಾಲಯ ಪ್ರಾರ್ಥನೆ",
        titleEn: "4. Atma Tvam Girija Matih — Body as Shiva's Sacred Temple",
        attrKn: "ನನ್ನ ಆತ್ಮವೇ ನೀನು, ಬುದ್ಧಿಯೇ ಪಾರ್ವತಿ, ಪ್ರಾಣಗಳೇ ಗಣಗಳು, ಶರೀರವೇ ಮಂದಿರ — ನನ್ನ ಪ್ರತಿ ಕರ್ಮವೂ ನಿನ್ನ ಪೂಜೆಯಾಗಲಿ ಶಂಭೋ!",
        img: SHIVA_MANASA_PORTRAITS_B64[3] || shivaImg,
      },
      {
        titleKn: "೫. ಕರಚರಣಕೃತಂ ವಾಕ್ಕಾಯಜಂ — ಕರುಣಾಕರ ಶಿವ ಕ್ಷಮಾಪಣಾ ಸ್ತೋತ್ರ",
        titleEn: "5. Karacharana Kritam — Forgiveness & Surrender to Karunasagara Shiva",
        attrKn: "ಕೈ-ಕಾಲು, ಮಾತು, ದೇಹ, ಕಿವಿ-ಕಣ್ಣು-ಮನಸ್ಸಿನಿಂದ ತಿಳಿದೂ ತಿಳಿಯದೆಯೂ ಮಾಡಿದ ಅಪರಾಧಗಳನ್ನು ಕ್ಷಮಿಸು ಕರುಣಾಸಾಗರ ಮಹಾದೇವ!",
        img: SHIVA_MANASA_PORTRAITS_B64[4] || shivaImg,
      },
    ];
    const ms = manasaStanzas[stanzaIndex] || manasaStanzas[stanzaIndex % manasaStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {ms.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {ms.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={ms.img}
            alt={ms.titleEn}
            titleKn={ms.titleKn}
            subtitleKn={ms.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{ms.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8D-5f. Shivashtakam (Tab #40 — 10 Stanzas): Stanza-Meaning-Matched Shiva Forms
  if (mantraId === "shivashtakam") {
    const shivashtakaStanzas = [
      {
        titleKn: "೧. ಪ್ರಭುಂ ಪ್ರಾಣನಾಥಂ ವಿಭುಂ ವಿಶ್ವನಾಥಂ — ಜಗನ್ನಾಥನಾಥಂ ಸದಾನಂದಭಾಜಮ್",
        titleEn: "1. Prabhu Prananatha Vishwanatha of Cosmic Joy",
        attrKn: "ಪ್ರಾಣನಾಥ, ವಿಶ್ವನಾಥ, ಗೌರೀನಂದನ, ಭೂತನಾಥನಾದ ಶ್ರೀ ಶಿವ-ಶಂಕರ-ಶಂಭು-ಈಶಾನನಿಗೆ ಭಕ್ತಿಯ ಸ್ತುತಿ",
        img: SHIVASHTAKAM_PORTRAITS_B64[0] || shivaImg,
      },
      {
        titleKn: "೨. ಗಲೇ ರುಂಡಮಾಲಂ ತನೌ ಸರ್ಪಜಾಲಂ — ಮಹಾಕಾಲಕಾಲಂ ಗಣೇಶಾದಿಪಾಲಮ್",
        titleEn: "2. Mahakala-Kala Adorned with Rudraksha-Mala, Serpents & Ganesha",
        attrKn: "ಕೊರಳಲ್ಲಿ ಮಾಲೆ-ಸರ್ಪಾಭರಣ, ಮಹಾಕಾಲನಿಗೂ ಕಾಲನಾದ, ಗಣೇಶ-ಕಾರ್ತಿಕೇಯ ಪಾಲಕ ಮತ್ತು ಜಟಾಜೂಟಗಂಗಾಧರ ಶಿವ",
        img: SHIVASHTAKAM_PORTRAITS_B64[1] || shivaImg,
      },
      {
        titleKn: "೩. ಮುದಾಮಾಕರಂ ಮಂಡನಂ ಮಂಡಯಂತಂ — ಮಹಾಮಂಡಲಂ ಭಸ್ಮಭೂಷಾಧರಂ ತಮ್",
        titleEn: "3. Treasury of Bliss Adorned with Vibhuti & Golden Meru Mountain",
        attrKn: "ಆನಂದಧಾಮ, ವಿಭೂತಿಭೂಷಿತ, ಅನಾದಿ-ಅಪಾರ, ಮಹಾಮೇರು ಪರ್ವತ ಸಮಾನ ಧೈರ್ಯಮೂರ್ತಿ ಸದಾಶಿವ",
        img: SHIVASHTAKAM_PORTRAITS_B64[2] || shivaImg,
      },
      {
        titleKn: "೪. ವಟಾಧೋನಿವಾಸಂ ಮಹಾಟ್ಟಾಟ್ಟಹಾಸಂ — ಮಹಾಪಾಪನಾಶಂ ಸದಾಸುಪ್ರಕಾಶಮ್",
        titleEn: "4. Vatadhoniwasa Beneath the Sacred Banyan Tree (Dakshinamurthy)",
        attrKn: "ವಟವೃಕ್ಷದ ಕೆಳಗೆ ನೆಲೆಸಿದ ಜ್ಞಾನಮೂರ್ತಿ, ಮಹಾಪಾಪ ನಾಶಕ, ಗಿರೀಶ ಮತ್ತು ಗಣೇಶಪ್ರಿಯ ಮಹಾದೇವ",
        img: SHIVASHTAKAM_PORTRAITS_B64[3] || shivaImg,
      },
      {
        titleKn: "೫. ಗಿರೀಂದ್ರಾತ್ಮಜಾ ಸಂಗೃಹೀತಾರ್ಧದೇಹಂ — ಗಿರೌ ಸಂಸ್ಥಿತಂ ಸರ್ವದಾ ಪನ್ನಗೇಹಮ್",
        titleEn: "5. Ardhanarishwara on Kailasa Sharing Half Form with Girija",
        attrKn: "ಪರ್ವತರಾಜ ಪುತ್ರಿ ಪಾರ್ವತಿಗೆ ಅರ್ಧದೇಹ ನೀಡಿದ ಅರ್ಧನಾರೀಶ್ವರ, ಕೈಲಾಸಪರ್ವತ ನಿವಾಸಿ ಪರಬ್ರಹ್ಮ",
        img: SHIVASHTAKAM_PORTRAITS_B64[4] || shivaImg,
      },
      {
        titleKn: "೬. ಕಪಾಲಂ ತ್ರಿಶೂಲಂ ಕರಾಭ್ಯಾಂ ದಧಾನಂ — ಪದಾಂಭೋಜನಮ್ರಾಯ ಕಾಮಂ ದದಾನಮ್",
        titleEn: "6. Wielder of Kapala & Trishula Riding Nandi Bull",
        attrKn: "ಕೈಗಳಲ್ಲಿ ಕಪಾಲ-ತ್ರಿಶೂಲ ಧರಿಸಿ, ವೃಷಭಾರೂಢನಾಗಿ ಶರಣಾಗತ ಭಕ್ತರ ಕೋರಿಕೆಗಳನ್ನು ಪೂರೈಸುವ ಶಿವ",
        img: SHIVASHTAKAM_PORTRAITS_B64[5] || shivaImg,
      },
      {
        titleKn: "೭. ಶರಚ್ಚಂದ್ರಗಾತ್ರಂ ಗಣಾನಂದಪಾತ್ರಂ — ತ್ರಿನೇತ್ರಂ ಪವಿತ್ರಂ ಧನೇಶಸ್ಯ ಮಿತ್ರಮ್",
        titleEn: "7. Autumn-Moon Radiance Three-Eyed Friend of Kubera",
        attrKn: "ಶರತ್ಕಾಲದ ಚಂದ್ರನಂತೆ ಶುಭ್ರ-ಶೀತಲ ತೇಜಸ್ಸು, ತ್ರಿನೇತ್ರ, ಕುಬೇರ ಮಿತ್ರ ಮತ್ತು ಅಪರ್ಣಾಕಳತ್ರ ಪರಮೇಶ್ವರ",
        img: SHIVASHTAKAM_PORTRAITS_B64[6] || shivaImg,
      },
      {
        titleKn: "೮. ಹರಂ ಸರ್ಪಹಾರಂ ಚಿತಾಭೂವಿಹಾರಂ — ಭವಂ ವೇದಸಾರಂ ಸದಾ ನಿರ್ವಿಕಾರಮ್",
        titleEn: "8. Hara with Serpent Garland & Essence of Vedas Burning Desire",
        attrKn: "ವೇದಸಾರ, ಸದಾ ನಿರ್ವಿಕಾರ, ಅಜ್ಞಾನ-ಕಾಮವನ್ನು ಭಸ್ಮಮಾಡುವ ಸ್ಮಶಾನ-ಹೃದಯವಿಹಾರಿ ಭಗವಾನ್ ಹರ",
        img: SHIVASHTAKAM_PORTRAITS_B64[7] || shivaImg,
      },
      {
        titleKn: "೯. ಶಿವಾಷ್ಟಕ ಫಲಶ್ರುತಿಃ — ಪುತ್ರ-ಧನ-ಧಾನ್ಯ-ಭಾರ್ಯಾ ಪ್ರಾಪ್ತಿ",
        titleEn: "9. Phalashruti — Morning Devotion Bringing Family Prosperity",
        attrKn: "ಪ್ರಾತಃಕಾಲ ಎದ್ದು ಪಿನಾಕಪಾಣಿ ಶಿವನ ಈ ಶಿವಾಷ್ಟಕ ಪಠಿಸುವವರಿಗೆ ಸತ್ಸಂತತಿ, ಧನ-ಧಾನ್ಯ, ಸುಖ-ಸೌಭಾಗ್ಯ ಲಭಿಸುತ್ತದೆ",
        img: SHIVASHTAKAM_PORTRAITS_B64[8] || shivaImg,
      },
      {
        titleKn: "೧೦. ಓಂ ಪೂರ್ಣಮದಃ ಪೂರ್ಣಮಿದಂ — ಉಪನಿಷತ್ ಶಾಂತಿ ಮಂತ್ರ ದರ್ಶನ",
        titleEn: "10. Shanti Mantra — Purnamadah Infinite Brahman Realization",
        attrKn: "ಪರಬ್ರಹ್ಮವು ಅನಂತ ಪೂರ್ಣ, ಈ ವಿಶ್ವವೂ ಪೂರ್ಣ; ಪೂರ್ಣದಿಂದ ಪೂರ್ಣವೇ ಉದಿಸಿ ಶಾಂತಿ ನೆಲೆಸುವ ಅದ್ವೈತ ದರ್ಶನ",
        img: SHIVASHTAKAM_PORTRAITS_B64[9] || shivaImg,
      },
    ];
    const sv = shivashtakaStanzas[stanzaIndex] || shivashtakaStanzas[stanzaIndex % shivashtakaStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {sv.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {sv.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={sv.img}
            alt={sv.titleEn}
            titleKn={sv.titleKn}
            subtitleKn={sv.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{sv.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8D-5g. Bilvashtakam (Tab #42 — 9 Stanzas): Stanza-Meaning-Matched Bilva Archana & Sadashiva Forms
  if (mantraId === "bilvashtakam") {
    const bilvaStanzas = [
      {
        titleKn: "೧. ತ್ರಿದಳಂ ತ್ರಿಗುಣಾಕಾರಂ ತ್ರಿನೇತ್ರಂ ಚ ತ್ರಿಯಾಯುಧಮ್ — ಏಕಬಿಲ್ವಂ ಶಿವಾರ್ಪಣಮ್",
        titleEn: "1. Trifoliate Bilva Embodying Three Gunas, Three Eyes & Trishula",
        attrKn: "ಸತ್ತ್ವ-ರಜಸ್-ತಮಸ್ ತ್ರಿಗುಣ ಸ್ವರೂಪ, ತ್ರಿನೇತ್ರ ಮತ್ತು ತ್ರಿಯಾಯುಧ ಪ್ರತೀಕವಾದ ಪವಿತ್ರ ಬಿಲ್ವಪತ್ರೆಯನ್ನು ಶಿವನಿಗೆ ಸಮರ್ಪಿಸುವ ದರ್ಶನ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[1] || BILVA_SHIVALINGA_CAROUSEL_B64[0] || shivaImg,
      },
      {
        titleKn: "೨. ತ್ರಿಶಾಖೈರ್ಬಿಲ್ವಪತ್ರೈಶ್ಚ ಹ್ಯಚ್ಛಿದ್ರೈಃ ಕೋಮಲೈಶ್ಶುಭೈಃ — ಶಿವಪೂಜಾ ದರ್ಶನ",
        titleEn: "2. Worshipping Shiva with Unbroken Tender Trifoliate Bilva Leaves",
        attrKn: "ರಂಧ್ರವಿಲ್ಲದ ಕೋಮಲ ಶುಭ ಬಿಲ್ವದಳಗಳಿಂದ ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ಶಿವಲಿಂಗಕ್ಕೆ ಪೂಜೆ ಸಲ್ಲಿಸುವ ದಿವ್ಯ ದೃಶ್ಯ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[0] || shivaImg,
      },
      {
        titleKn: "೩. ಅಖಂಡಬಿಲ್ವಪತ್ರೇಣ ಪೂಜಿತೇ ನಂದಿಕೇಶ್ವರೇ — ಸರ್ವಪಾಪ ಶುದ್ಧಿ",
        titleEn: "3. Worshipping Shiva with Nandikeshwara & Unbroken Bilva",
        attrKn: "ನಂದಿಕೇಶ್ವರ ಸನ್ನಿಹಿತನಾದ ಶಿವನನ್ನು ಅಖಂಡ ಬಿಲ್ವಪತ್ರೆಯಿಂದ ಪೂಜಿಸಿದಾಗ ಸಮಸ್ತ ಪಾಪಗಳಿಂದ ಚಿತ್ತಶುದ್ಧಿ ಪ್ರಾಪ್ತಿ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[2] || BILVA_SHIVALINGA_CAROUSEL_B64[0] || shivaImg,
      },
      {
        titleKn: "೪. ಸಾಲಗ್ರಾಮಶಿಲಾಮೇಕಾಂ ಜಾತು ವಿಪ್ರಾಯ — ಸೋಮಯಜ್ಞ ಮಹಾಪುಣ್ಯ ದರ್ಶನ",
        titleEn: "4. Merit of Saligrama Dana & Great Soma Sacrifice",
        attrKn: "ಸಾಲಗ್ರಾಮ ದಾನ ಮತ್ತು ಮಹಾ ಸೋಮಯಜ್ಞ ಫಲಕ್ಕಿಂತಲೂ ಮಿಗಿಲಾದ ಏಕಬಿಲ್ವ ಶಿವಲಿಂಗಾರ್ಪಣ ಮಹಾಪುಣ್ಯ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[3] || BILVA_SHIVALINGA_CAROUSEL_B64[7] || shivaImg,
      },
      {
        titleKn: "೫. ದಂತಿಕೋಟಿಸಹಸ್ರಾಣಿ ವಾಜಪೇಯಶತಾನಿ ಚ — ಮಹಾಪುಣ್ಯ ಸದಾಶಿವಲಿಂಗ",
        titleEn: "5. Surpassing Ten Million Sacred Offerings & Sovereign Merits",
        attrKn: "ಸಾವಿರಾರು ಗಜದಾನ, ನೂರಾರು ವಾಜಪೇಯ ಯಾಗ ಹಾಗೂ ಕೋಟಿ ದಾನಗಳ ಪುಣ್ಯ ನೀಡುವ ಸುವರ್ಣಭೂಷಿತ ಶಿವಲಿಂಗ ಪೂಜೆ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[4] || BILVA_SHIVALINGA_CAROUSEL_B64[0] || shivaImg,
      },
      {
        titleKn: "೬. ಪಾರ್ವತ್ಯಾಸ್ಸ್ವೇದತೋತ್ಪನ್ನಂ ಮಹಾದೇವಸ್ಯ ಚ ಪ್ರಿಯಮ್ — ಬಿಲ್ವವೃಕ್ಷ ಉತ್ಪತ್ತಿ",
        titleEn: "6. Sacred Bilva Originating from Goddess Parvati's Devotion",
        attrKn: "ಜಗನ್ಮಾತೆ ಪಾರ್ವತೀದೇವಿಯ ತಪಸ್ಸಿನಿಂದ ಉದ್ಭವಿಸಿ ಮಹಾದೇವನಿಗೆ ಪರಮಪ್ರಿಯವಾದ ಪವಿತ್ರ ಬಿಲ್ವವೃಕ್ಷ ನಮಸ್ಕಾರ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[5] || BILVA_SHIVALINGA_CAROUSEL_B64[0] || shivaImg,
      },
      {
        titleKn: "೭. ದರ್ಶನಂ ಬಿಲ್ವವೃಕ್ಷಸ್ಯ ಸ್ಪರ್ಶನಂ ಪಾಪನಾಶನಮ್ — ವೃಕ್ಷಮೂಲ ಶಿವ ದರ್ಶನ",
        titleEn: "7. Sight & Touch of Sacred Bilva Tree Destroying All Sins",
        attrKn: "ಪವಿತ್ರ ಬಿಲ್ವವೃಕ್ಷದ ದರ್ಶನ ಮತ್ತು ಸ್ಪರ್ಶನ ಮಾತ್ರದಿಂದಲೇ ಘೋರ ಪಾಪಗಳು ಭಸ್ಮವಾಗಿ ಶಿವಸಾನ್ನಿಧ್ಯ ಪ್ರಾಪ್ತಿ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[7] || BILVA_SHIVALINGA_CAROUSEL_B64[5] || shivaImg,
      },
      {
        titleKn: "೮. ಮೂಲತೋ ಬ್ರಹ್ಮರೂಪಾಯ ಮಧ್ಯತೋ ವಿಷ್ಣುರೂಪಿಣೇ — ಅಗ್ರತಶ್ಶಿವರೂಪಾಯ",
        titleEn: "8. Brahma at Base, Vishnu at Center & Shiva at Tip of Bilva",
        attrKn: "ಬಿಲ್ವಪತ್ರೆಯ ಬುಡದಲ್ಲಿ ಬ್ರಹ್ಮ, ಮಧ್ಯದಲ್ಲಿ ಮಹಾವಿಷ್ಣು ಹಾಗೂ ಅಗ್ರದಲ್ಲಿ ಪರಮಶಿವ ನೆಲೆಸಿರುವ ತ್ರಿಮೂರ್ತಿ ಐಕ್ಯ ದರ್ಶನ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[5] || BILVA_SHIVALINGA_CAROUSEL_B64[1] || shivaImg,
      },
      {
        titleKn: "೯. ಬಿಲ್ವಾಷ್ಟಕ ಮಿದಂ ಪುಣ್ಯಂ ಯಃ ಪಠೇಚ್ಛಿವಸನ್ನಿಧೌ — ಶಿವಲೋಕ ಪ್ರಾಪ್ತಿ",
        titleEn: "9. Phalashruti — Recitation in Shiva's Presence Grants Shivaloka",
        attrKn: "ಶಿವಸನ್ನಿಧಿಯಲ್ಲಿ ಬಿಲ್ವಾಷ್ಟಕ ಪಠಿಸುವ ಭಕ್ತರು ಸರ್ವಪಾಪ ಮುಕ್ತರಾಗಿ ಪರಮ ಶಿವಲೋಕ ಸಾಯುಜ್ಯ ಪಡೆಯುತ್ತಾರೆ",
        img: BILVA_SHIVALINGA_CAROUSEL_B64[6] || BILVA_SHIVALINGA_CAROUSEL_B64[7] || shivaImg,
      },
    ];
    const bs = bilvaStanzas[stanzaIndex] || bilvaStanzas[stanzaIndex % bilvaStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {bs.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {bs.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={bs.img}
            alt={bs.titleEn}
            titleKn={bs.titleKn}
            subtitleKn={bs.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{bs.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8D-6. Aghora Mantra (Tab #14): Realistic Aghora, Ghora & Ghoratara Rudra Sadashiva (No Protruding Fangs)
  if (mantraId === "aghora-mantra") {
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ರೀ ಅಘೋರ-ಘೋರ-ಘೋರತರ ಸರ್ವತಃ ಶರ್ವ ರುದ್ರ ಸದಾಶಿವ ದರ್ಶನ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Aghora Rudra Sadashiva
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src="/assets/aistudio/Tab14_Aghora_Mantra_Stanza1_87c2af56.png"
            alt="Lord Aghora Rudra"
            titleKn="ಶ್ರೀ ಅಘೋರ-ಘೋರ-ಘೋರತರ ರುದ್ರ ಸದಾಶಿವ"
            subtitleKn="Aghora Rudra Sadashiva"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಓಂ ಅಘೋರೇಭ್ಯೋಽಥ ಘೋರೇಭ್ಯೋ ಘೋರಘೋರತರೇಭ್ಯಃ । ಸರ್ವೇಭ್ಯಃ ಸರ್ವಶರ್ವೇಭ್ಯೋ ನಮಸ್ತೇ ಅಸ್ತು ರುದ್ರರೂಪೇಭ್ಯಃ ॥
          </div>
          <div className="text-[11px] text-stone-300">
            ದಕ್ಷಿಣಾಮುಖಿ ಅಘೋರ ಬ್ರಹ್ಮ — ಭಕ್ತರಿಗೆ ಪರಮ ಶಾಂತ (ಅಘೋರ) ಮತ್ತು ಪಾಪ-ಭಯ-ರೋಗಗಳನ್ನು ದಹಿಸುವ ತೇಜೋಮಯ ರುದ್ರರೂಪಿ ಪರಮೇಶ್ವರ
          </div>
        </div>
      </div>
    );
  }

  // 8D-7. Kali Dhyana Mantra (Tab #15 — 2 Stanzas: Chaturbhuja Dakshina Kalika & 22-Syllable Mukhakamala Kalika)
  if (mantraId === "kali-dhyana-mantra") {
    const kaliStanzas = [
      {
        titleKn: "೧. ಶ್ರೀ ದಕ್ಷಿಣ ಕಾಳಿಕಾ ಧ್ಯಾನ ಸ್ವರೂಪ — ಖಡ್ಗ-ಮುಂಡ-ವರದ-ಅಭಯ ಚತುರ್ಭುಜಾ ಕಾಳೀ",
        titleEn: "1. Chaturbhuja Dakshina Kalika Dhyana",
        attrKn:
          "ಮೇಘಶ್ಯಾಮಲ ವರ್ಣಾ · ದಿಗಂಬರೀ · ನಾಲ್ಕು ಕೈಗಳಲ್ಲಿ ಖಡ್ಗ, ಅಜ್ಞಾನಾಸುರನ ಶಿರಸ್ಸು, ವರದ ಮತ್ತು ಅಭಯ ಮುದ್ರೆ ಧರಿಸಿ ಸದಾಶಿವನ ಹೃದಯದಲ್ಲಿ ನೆಲೆಸಿರುವ ಕರುಣಾಮಯಿ ತಾಯಿ",
        img: "/assets/aistudio/Tab15_Kali_dhyana_Stanza1_1377d194.png",
      },
      {
        titleKn: "೨. ದ್ವಾವಿಂಶತ್ಯಕ್ಷರೀ ಮಹಾಮಂತ್ರ ಧ್ಯಾನ — ಮುಖಕಮಲವಾಸಿನೀ ತ್ರೈಲೋಕ್ಯಮೋಹಿನೀ ಭದ್ರಕಾಳೀ",
        titleEn: "2. 22-Syllable Bija Kalika (Kleem Kreem Hoom Hreem)",
        attrKn:
          "ಕ್ಲೀಂ ಕ್ರೌಂ ಹೂಂ ಹ್ರೀಂ ಬೀಜಾಕ್ಷರ ಮಂಡಲಿತಾ · ಮುಖಕಮಲದಲ್ಲಿ ವಾಕ್ಸಿದ್ಧಿ ನೀಡಿ ಸಕಲ ರಾಜ-ಲೋಕ ವಶೀಕರಣ ಹಾಗೂ ಪರಮ ಸಿದ್ಧಿ ಕರುಣಿಸುವ ಭದ್ರಕಾಳೀ",
        img: "/assets/aistudio/Tab15_Kali_dhyana_Stanza2_96c0c098.png",
      },
    ];
    const kl =
      kaliStanzas[stanzaIndex] || kaliStanzas[stanzaIndex % kaliStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {kl.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {kl.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={kl.img}
            alt={kl.titleEn}
            titleKn={kl.titleKn}
            subtitleKn={kl.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            {kl.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 8E. Tridevi Mantra (Tab #11 — 7 Stanzas: 4 Tridevi + 2 Trailokyanayaki + Sarvamangala Mangalyay)
  if (mantraId === "tridevi-mantra") {
    if (stanzaIndex === 4 || stanzaIndex === 5) {
      const tn =
        TRAILOKYANAYAKI_STANZA_VISUALS[stanzaIndex - 4] ||
        TRAILOKYANAYAKI_STANZA_VISUALS[0];
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              {tn.nameKn} ({tn.nameSa})
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              {tn.nameEn}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={tn.img}
              alt={tn.nameEn}
              titleKn={`${tn.nameKn} (${tn.nameSa})`}
              subtitleKn={tn.nameEn}
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
            <div className="text-xs font-semibold text-amber-200">
              {tn.mantraKn}
            </div>
            <div className="text-[11px] text-stone-300">{tn.attrKn}</div>
          </div>
        </div>
      );
    }
    if (stanzaIndex === 6) {
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              ೭. ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಶಿವೇ ಸರ್ವಾರ್ಥ ಸಾಧಿಕೇ — ನಾರಾಯಣೀ ನಮೋಸ್ತುತೇ
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Sarvamangala Mangalye Shive Prayer
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={
                TRIDEVI_SHIVA_SHAKTI_B64 ||
                SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64.KAMAKSHI ||
                deviImg
              }
              alt="Sarvamangala Mangalye Shive"
              titleKn="ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಶಿವೇ ಸರ್ವಾರ್ಥ ಸಾಧಿಕೇ"
              subtitleKn="Sarvamangala Mangalye Shive Prayer"
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
            <div className="text-[11px] text-amber-200 leading-snug">
              ಶರಣ್ಯೇ ತ್ರಯಂಬಕೇ ಗೌರೀ ನಾರಾಯಣೀ ನಮೋಸ್ತುತೇ — ಶಿವ-ಶಕ್ತಿ ಸಮರ್ಪಣ ಮಂತ್ರ
            </div>
          </div>
        </div>
      );
    }
    const td =
      TRIDEVI_STANZA_VISUALS[stanzaIndex] ||
      TRIDEVI_STANZA_VISUALS[stanzaIndex % TRIDEVI_STANZA_VISUALS.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {td.nameKn} ({td.nameSa})
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {td.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={td.img}
            alt={td.nameEn}
            titleKn={`${td.nameKn} (${td.nameSa})`}
            subtitleKn={td.nameEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-semibold text-amber-200">
            {td.mantraKn}
          </div>
          <div className="text-[11px] text-stone-300">{td.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8F. Trimurti Sarvabhuteshu Stotram (Tab #18 — 8 Stanzas): Exact Deity Forms for All 8 Verses
  if (mantraId === "trimurti-sarvabhuteshu-stotram") {
    const trimurtiStanzaList = [
      {
        nameKn: "೧. ಬ್ರಹ್ಮ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಚತುರ್ಮುಖ ಶ್ರೀ ಬ್ರಹ್ಮದೇವ",
        nameEn: "1. Ya Devi Sarvabhuteshu Brahma Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಸೃಷ್ಟಿಕರ್ತ ಚತುರ್ಮುಖ ಬ್ರಹ್ಮಸ್ವರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮ ಚೈತನ್ಯ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza1_4868a49b.png",
      },
      {
        nameKn: "೨. ಸರಸ್ವತೀ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಶ್ವೇತಪದ್ಮಾಸೀನಾ ವೀಣಾಧಾರಿಣೀ ಸರಸ್ವತಿ",
        nameEn: "2. Ya Devi Sarvabhuteshu Saraswati Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ವಾಕ್, ವಿದ್ಯಾ ಮತ್ತು ಜ್ಞಾನದಾಯಿನಿ ಸರಸ್ವತಿ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ದೇವಿ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza2_68e19c73.png",
      },
      {
        nameKn: "೩. ವಿಷ್ಣು ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಶಂಖ-ಚಕ್ರ-ಗದಾಧಾರಿ ಶ್ರೀ ಮಹಾವಿಷ್ಣು",
        nameEn: "3. Ya Devi Sarvabhuteshu Vishnu Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಜಗತ್ಪಾಲಕ ನಾರಾಯಣ ಮಹಾವಿಷ್ಣು ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮಾತ್ಮ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza3_c82f97b8.png",
      },
      {
        nameKn: "೪. ಲಕ್ಷ್ಮೀ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಕಮಲಾಸೀನಾ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ",
        nameEn: "4. Ya Devi Sarvabhuteshu Lakshmi Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಸಂಪತ್ತು, ಶ್ರೀಮಂತಿಕೆ ಮತ್ತು ಸೌಭಾಗ್ಯ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಲಕ್ಷ್ಮೀದೇವಿ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza4_a5630d53.png",
      },
      {
        nameKn: "೫. ಶಿವ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಮಂಗಳಕರ ಶ್ರೀ ಪರಮಶಿವ ಮಹಾದೇವ",
        nameEn: "5. Ya Devi Sarvabhuteshu Shiva Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಕಲ್ಯಾಣಮಯ ಶಿವ-ಸದಾಶಿವ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮೇಶ್ವರ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza5_736c8d6a.png",
      },
      {
        nameKn: "೬. ಶಕ್ತಿ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಸಿಂಹವಾಹಿನೀ ಆದಿಪರಾಶಕ್ತಿ ದೇವಿ",
        nameEn: "6. Ya Devi Sarvabhuteshu Shakti Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಚೈತನ್ಯಮಯ ಮೂಲ ಆದಿಶಕ್ತಿ (ದುರ್ಗಾ-ಪಾರ್ವತೀ) ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಜಗನ್ಮಾತೆ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza6_ea2c332c.png",
      },
      {
        nameKn: "೭. ದೇಹ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಆತ್ಮ-ಚಕ್ರ ಮಂದಿರವಾಸಿನೀ ಜಗನ್ಮಾತೆ",
        nameEn: "7. Ya Devi Sarvabhuteshu Deha Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಪವಿತ್ರ ದೇಹ ಮಂದಿರ ಮತ್ತು ಕುಂಡಲಿನೀ ಚೈತನ್ಯ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ದೇವಿ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza7_3e14cf3d.png",
      },
      {
        nameKn: "೮. ಪ್ರಕೃತಿ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ವಿಶ್ವಮಯೀ ಮೂಲಪ್ರಕೃತಿ ಸ್ವರೂಪಿಣೀ ದೇವಿ",
        nameEn: "8. Ya Devi Sarvabhuteshu Prakriti Rupena Samsthita",
        attrKn: "ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಪಂಚಭೂತ ಮತ್ತು ವಿಶ್ವಪ್ರಕೃತಿ ಸ್ವರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಜಗದಂಬೆ",
        img: "/assets/aistudio/Tab18_Trimurti_Stanza8_c7947867.png",
      },
    ];
    const tm =
      trimurtiStanzaList[stanzaIndex] ||
      trimurtiStanzaList[stanzaIndex % trimurtiStanzaList.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {tm.nameKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {tm.nameEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={tm.img}
            alt={tm.nameEn}
            titleKn={tm.nameKn}
            subtitleKn={tm.nameEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-xs text-amber-200">{tm.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8H. Kalabhairavashtakam (Tab #22 — 9 Stanzas): Show Different Forms of Kalabhairava as Explained in Each Stanza
  if (mantraId === "kalabhairavashtakam") {
    const kbStanzas = [
      {
        titleKn: "೧. ದೇವರಾಜ ಸೇವ್ಯಮಾನ ಪಾವನಾಂಘ್ರಿ ಪಂಕಜಂ — ವ್ಯಾಲಯಜ್ಞಸೂತ್ರ ನಾರದಾದಿ ವಂದಿತ ಕಾಲಭೈರವ",
        titleEn: "1. Kashi-Pati Kalabhairava Revered by Indra & Narada",
        attrKn: "ಇಂದ್ರನಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಪಾದಕಮಲ · ನಾಗಯಜ್ಞೋಪವೀತ · ಚಂದ್ರಶೇಖರ · ದಿಗಂಬರ ಕಾಶೀಪುರಾಣಾಥ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[5] || ASHTABHAIRAVA_PORTRAITS_B64[3],
      },
      {
        titleKn: "೨. ಭಾನುಕೋಟಿ ಭಾಸ್ವರಂ ಭವಾಬ್ಧಿತಾರಕಂ ಪರಂ — ನೀಲಕಂಠ ತ್ರಿಲೋಚನ ಕಾಲಕಾಲ ಭೈರವ",
        titleEn: "2. Bhanukoti Bhaswara — Radiant as Ten Million Suns & Terrifying to Death",
        attrKn: "ಕೋಟಿ ಸೂರ್ಯಪ್ರಕಾಶ · ನೀಲಕಂಠ · ತ್ರಿಶೂಲದಿಂದ ತ್ರಿಭುವನಗಳನ್ನು ಧರಿಸಿದ ಅಷ್ಟಸಿದ್ಧಿದಾಯಕ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[0] || ASHTABHAIRAVA_PORTRAITS_B64[7],
      },
      {
        titleKn: "೩. ಶೂಲ-ಟಂಕ-ಪಾಶ-ದಂಡ ಪಾಣಿಮಾದಿಕಾರಣಂ — ಶ್ಯಾಮಕಾಯ ಆದಿದೇವ ಅಕ್ಷರ ಕಾಲಭೈರವ",
        titleEn: "3. Shula-Tanka-Pasha-Danda Pani — Wielder of Trident, Axe, Noose & Staff",
        attrKn: "ಕೈಗಳಲ್ಲಿ ತ್ರಿಶೂಲ, ಪರಶು, ಪಾಶ ಮತ್ತು ದಂಡ ಧರಿಸಿ ಭೀಮವಿಕ್ರಮದಿಂದ ತಾಂಡವವಾಡುವ ಶ್ಯಾಮಕಾಯ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[4] || ASHTABHAIRAVA_PORTRAITS_B64[2],
      },
      {
        titleKn: "೪. ಭುಕ್ತಿ-ಮುಕ್ತಿ ದಾಯಕಂ ಪ್ರಶಸ್ತಚಾರುವಿಗ್ರಹಂ — ಸುವರ್ಣ ಕಿಂಕಿಣೀ ಕಟಿಸೂತ್ರ ಕಾಲಭೈರವ",
        titleEn: "4. Bhukti-Mukti Dayaka — Bestower of Worldly Joy & Liberation",
        attrKn: "ಸೊಂಟದಲ್ಲಿ ಮೊಳಗುವ ಸುವರ್ಣ ಗೆಜ್ಜೆಗಳ ಕಟಿಸೂತ್ರ · ಭಕ್ತಾನುರಕ್ತ · ಸ್ಥಿರ ಐಶ್ವರ್ಯ ಮತ್ತು ಮೋಕ್ಷ ಪ್ರದಾಯಕ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[3] || ASHTABHAIRAVA_PORTRAITS_B64[1],
      },
      {
        titleKn: "೫. ಧರ್ಮಸೇತು ಪಾಲಕಂ ತ್ವಧರ್ಮಮಾರ್ಗ ನಾಶಕಂ — ಕರ್ಮಪಾಶ ಮೋಚಕ ಸ್ವರ್ಣವರ್ಣ ಶೇಷಭೂಷಣ ಭೈರವ",
        titleEn: "5. Dharmasetu Palaka — Guardian of Dharma & Breaker of Karma Bonds",
        attrKn: "ಧರ್ಮಸೇತು ರಕ್ಷಕ · ಅಧರ್ಮಮಾರ್ಗ ನಾಶಕ · ಪ್ರಾರಬ್ಧ ಕರ್ಮಪಾಶ ಬಿಡಿಸುವ ನಾಗಭೂಷಣ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[1] || ASHTABHAIRAVA_PORTRAITS_B64[4],
      },
      {
        titleKn: "೬. ರತ್ನಪಾದುಕಾ ಪ್ರಭಾಭಿರಾಮ ಪಾದಯುಗ್ಮಕಂ — ಮೃತ್ಯುದರ್ಪ ನಾಶನಂ ಕರಾಲದಂಷ್ಟ್ರ ಮೋಕ್ಷಣ ಭೈರವ",
        titleEn: "6. Ratnapaduka — Gem-Sandaled Feet Destroying the Pride of Yama",
        attrKn: "ರತ್ನಖಚಿತ ಪಾದುಕೆಗಳಿಂದ ಶೋಭಿಸುವ ಪಾದಯುಗ್ಮ · ಯಮನ ಅಹಂಕಾರ ಮುರಿದು ಮೋಕ್ಷ ನೀಡುವ ಇಷ್ಟದೈವ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[6] || ASHTABHAIRAVA_PORTRAITS_B64[5],
      },
      {
        titleKn: "೭. ಅಟ್ಟಹಾಸ ಭಿನ್ನಪದ್ಮಜಾಂಡ ಕೋಶಸಂತತಿಂ — ದೃಷ್ಟಿಪಾತ ನಷ್ಟಪಾಪ ಅಷ್ಟಸಿದ್ಧಿದಾಯಕ ಭೈರವ",
        titleEn: "7. Attahasa Bhinna-Brahmanda — Thunderous Roar & Kapala-Maladhara",
        attrKn: "ಅಟ್ಟಹಾಸ ಮಾತ್ರದಿಂದ ಬ್ರಹ್ಮಾಂಡ ಕವಚ ಭೇದಿಸಿ ಕಪಾಲಮಾಲೆ ಧರಿಸಿ ಕಟಾಕ್ಷದಿಂದಲೇ ಪಾಪ ಸುಡುವ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[7] || ASHTABHAIRAVA_PORTRAITS_B64[6],
      },
      {
        titleKn: "೮. ಭೂತಸಂಘ ನಾಯಕಂ ವಿಶಾಲಕೀರ್ತಿ ದಾಯಕಂ — ಕಾಶಿವಾಸ ಲೋಕಪುಣ್ಯಪಾಪ ಶೋಧಕಂ ವಿಭುಂ",
        titleEn: "8. Bhutasangha Nayaka — Leader of Celestial Hosts & Arbiter of Kashi",
        attrKn: "ಭೂತಗಣಗಳ ನಾಯಕ · ನೀತಿಮಾರ್ಗ ಕೋವಿದ · ಕಾಶೀಕ್ಷೇತ್ರದ ಪುಣ್ಯ-ಪಾಪ ಶೋಧಕ ಜಗತ್ಪತಿ ಕಾಲಭೈರವ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[2] || ASHTABHAIRAVA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೯. ಕಾಲಭೈರವಾಷ್ಟಕಂ ಫಲಶ್ರುತಿಃ — ಶೋಕ-ಮೋಹ-ದೈನ್ಯ-ಲೋಭ-ಕೋಪ-ತಾಪ ನಾಶನಂ",
        titleEn: "9. Phalashruti — Attaining the Supreme Abode of Sri Kalabhairava",
        attrKn: "ಜ್ಞಾನ-ಮುಕ್ತಿ ಸಾಧನವಾದ ಕಾಲಭೈರವಾಷ್ಟಕ ಪಠಣದಿಂದ ಶೋಕ, ಮೋಹ, ಬಡತನ, ಕೋಪ ನಾಶವಾಗಿ ಕಾಲಭೈರವ ಸನ್ನಿಧಿ ಪ್ರಾಪ್ತಿ",
        img: KALABHAIRAVA_ASTAKAM_PORTRAITS_B64[8] || ashtabhairavaEightFormsImg,
      },
    ];
    const kb = kbStanzas[stanzaIndex] || kbStanzas[stanzaIndex % kbStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {kb.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {kb.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={kb.img}
            alt={kb.titleEn}
            titleKn={kb.titleKn}
            subtitleKn={kb.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{kb.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8I. Bhavanyashtakam (Tab #24 — 8 Stanzas): Show Different Forms of Mother Bhavani as Explained in Each Stanza
  if (mantraId === "bhavanyashtakam") {
    const bhavaniStanzas = [
      {
        titleKn: "೧. ನ ತಾತೋ ನ ಮಾತಾ ನ ಬಂಧುರ್ನ ದಾತಾ — ಅನನ್ಯ ಶರಣ್ಯೇ ಗತಿರ್ತ್ವಂ ಭವಾನಿ",
        titleEn: "1. Supreme Mother & Father — My Sole Refuge Bhavani",
        attrKn: "ತಂದೆ, ತಾಯಿ, ಬಂಧು, ದಾತ, ಪುತ್ರ, ಸೇವಕ, ಪತ್ನಿ, ವಿದ್ಯೆ, ವೃತ್ತಿ ಯಾವುದೂ ನನಗಿಲ್ಲ — ಹೇ ಭವಾನಿ! ನೀನೊಬ್ಬಳೇ ನನ್ನ ಗತಿ",
        img: BHAVANYASHTAKAM_PORTRAITS_B64[0] || deviImg,
      },
      {
        titleKn: "೨. ಭವಾಬ್ಧಾವಪಾರೇ ಮಹಾದುಃಖಭೀರೌ — ಪ್ರಪನ್ನಃ ಪರಾಂ ಪಾಹಿ ಭೀತಿಂ ಭವಾನಿ",
        titleEn: "2. Savior Across the Boundless Ocean of Samsara Bhavani",
        attrKn: "ಅಪಾರವಾದ ಸಂಸಾರ ಸಾಗರದಲ್ಲಿ ಕಾಮ-ಲೋಭ-ಮಾಯಾಪಾಶಗಳಲ್ಲಿ ಸಿಲುಕಿದ ನನ್ನನ್ನು ಭವಭಯದಿಂದ ಪಾರುಮಾಡುವ ಕರುಣಾನೌಕೆ ಭವಾನಿ",
        img: TRAILOKYANAYAKI_PORTRAITS_B64[1] || BHAVANYASHTAKAM_PORTRAITS_B64[1],
      },
      {
        titleKn: "೩. ನ ಜಾನಾಮಿ ದಾನಂ ನ ಚ ಧ್ಯಾನಯೋಗಂ — ನ ತಂತ್ರಂ ನ ಸ್ತೋತ್ರಂ ನಮಸ್ತೇ ಭವಾನಿ",
        titleEn: "3. Accepter of Pure Childlike Surrender Beyond Rituals Bhavani",
        attrKn: "ದಾನ, ಧ್ಯಾನಯೋಗ, ತಂತ್ರ, ಸ್ತೋತ್ರ, ಮಂತ್ರ, ಪೂಜೆ, ನ್ಯಾಸ ಯಾವುದನ್ನೂ ಅರಿಯದ ಮುಗ್ಧ ಮಗುವಿಗೆ ಅಭಯ ನೀಡುವ ತಾಯಿ ಭವಾನಿ",
        img: BHAVANYASHTAKAM_PORTRAITS_B64[1] || deviImg,
      },
      {
        titleKn: "೪. ನ ಜಾನಾಮಿ ಪುಣ್ಯಂ ನ ಜಾನಾಮಿ ತೀರ್ಥಂ — ನ ಜಾನಾಮಿ ಮುಕ್ತಿಂ ಲಯಂ ವಾ ಭವಾನಿ",
        titleEn: "4. Bestower of Pure Bhakti & Mukti to the Helpless Bhavani",
        attrKn: "ಪುಣ್ಯ, ತೀರ್ಥ, ಮುಕ್ತಿ, ಲಯ, ಭಕ್ತಿ, ವ್ರತಗಳನ್ನರಿಯದ ಬಾಲಕನನ್ನು ಮಡಿಲಲ್ಲಿ ಎತ್ತಿ ಕಾಪಾಡುವ ಮಾತೃಸ್ವರೂಪಿಣಿ ಭವಾನಿ",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.SWARNAGOURI_LAMBODARA || BHAVANYASHTAKAM_PORTRAITS_B64[0],
      },
      {
        titleKn: "೫. ಕುಕರ್ಮೀ ಕುಸಂಗೀ ಕುಬುದ್ಧಿಃ ಕುದಾಸಃ — ಪ್ರಪನ್ನಶ್ಚಿರಂ ಪಾಹಿ ಮಾಂ ತ್ವಂ ಭವಾನಿ",
        titleEn: "5. Forgiver of All Transgressions (Kuputro Jayeta) Bhavani",
        attrKn: "ಕೆಟ್ಟ ಕರ್ಮ, ಕುಸಂಗ, ಕುಬುದ್ಧಿ, ಕುನೋಟಗಳಿಂದ ಕೂಡಿದವನಾದರೂ ನಿನ್ನ ಪಾದಕ್ಕೆ ಶರಣಾದವನನ್ನು ಕ್ಷಮಿಸಿ ಉದ್ಧರಿಸುವ ಜಗನ್ಮಾತೆ ಭವಾನಿ",
        img: BHAVANYASHTAKAM_PORTRAITS_B64[0] || deviImg,
      },
      {
        titleKn: "೬. ಬ್ರಹ್ಮೇಶ-ರಮೇಶ-ಸುರೇಶಾದಿ ವಂದಿತ ಪಾದಾರವಿಂದೇ — ಶರಣ್ಯೇ ಭವಾನಿ",
        titleEn: "6. Mahadevi Worshipped by Brahma, Vishnu, Shiva & Indra",
        attrKn: "ಬ್ರಹ್ಮ, ವಿಷ್ಣು, ಮಹೇಶ್ವರ, ಇಂದ್ರ, ಸೂರ್ಯ, ಚಂದ್ರಾದಿ ಸಕಲ ದೇವತೆಗಳಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಸರ್ವೇಶ್ವರಿ ಭವಾನಿ",
        img: TRIDEVI_FOUR_FORMS_GRID_B64 || BHAVANYASHTAKAM_PORTRAITS_B64[1],
      },
      {
        titleKn: "೭. ವಿವಾದೇ ವಿಷಾದೇ ಪ್ರಮಾದೇ ಪ್ರವಾಸೇ — ಜಲೇ ಚಾನಲೇ ಪರ್ವತೇ ಶತ್ರುಮಧ್ಯೇ ರಕ್ಷ ಭವಾನಿ",
        titleEn: "7. Invincible Shield in Fire, Water, Mountains & Peril Bhavani",
        attrKn: "ವಿವಾದ, ವಿಷಾದ, ಪ್ರಮಾದ, ಪ್ರವಾಸ, ಜಲ, ಅಗ್ನಿ, ಪರ್ವತ, ಕಾಡು ಮತ್ತು ಶತ್ರುಗಳ ಮಧ್ಯದಲ್ಲಿ ಸದಾ ರಕ್ಷಾಕವಚವಾಗುವ ದುರ್ಗಾ ಭವಾನಿ",
        img: AYIGIRI_NANDINI_PORTRAITS_B64[0] || BHAVANYASHTAKAM_PORTRAITS_B64[1],
      },
      {
        titleKn: "೮. ಅನಾಥೋ ದರಿದ್ರೋ ಜರಾರೋಗಯುಕ್ತೋ — ಸದಾ ಜಾಡ್ಯವಕ್ತ್ರೋ ಗತಿರ್ತ್ವಂ ಭವಾನಿ",
        titleEn: "8. Supreme Healer of Poverty, Old Age, Disease & Sorrow Bhavani",
        attrKn: "ಅನಾಥ, ದರಿದ್ರ, ಮುಪ್ಪು-ರೋಗಗಳಿಂದ ಬಳಲಿದ ದೀನನನ್ನು ತನ್ನ ಅಮೃತ ಕಟಾಕ್ಷದಿಂದ ಉದ್ಧರಿಸುವ ಶಂಕರಾರ್ಧಶರೀರಿಣಿ ಭವಾನಿ",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.ARDHANARI_MAHAGOURI || BHAVANYASHTAKAM_PORTRAITS_B64[0],
      },
    ];
    const bh = bhavaniStanzas[stanzaIndex] || bhavaniStanzas[stanzaIndex % bhavaniStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {bh.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {bh.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={bh.img}
            alt={bh.titleEn}
            titleKn={bh.titleKn}
            subtitleKn={bh.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{bh.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8J. Nirvana Shatakam (Tab #26 — 6 Stanzas): Show Different Forms of Advaita Shiva as Explained in Each Stanza
  if (mantraId === "nirvana-shatakam") {
    const nirvanaStanzas = [
      {
        titleKn: "೧. ಮನೋ-ಬುದ್ಧಿ-ಅಹಂಕಾರ-ಚಿತ್ತಾನಿ ನಾಹಂ — ಚಿದಾನಂದರೂಪಃ ಶಿವೋಽಹಂ ಶಿವೋಽಹಮ್",
        titleEn: "1. Beyond Mind, Intellect, Ego, Senses & 5 Elements — Shivoham",
        attrKn: "ನಾನು ಮನಸ್ಸು, ಬುದ್ಧಿ, ಅಹಂಕಾರ, ಚಿತ್ತವಲ್ಲ; ಕಿವಿ-ಕಣ್ಣು-ಮೂಗುಗಳಲ್ಲ; ಭೂಮಿ-ಜಲ-ಅಗ್ನಿ-ವಾಯು-ಆಕಾಶವಲ್ಲ — ಶುದ್ಧ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[0] || PANCHABRAHMA_FACE_PORTRAITS_B64[4],
      },
      {
        titleKn: "೨. ನ ಚ ಪ್ರಾಣಸಂಜ್ಞೋ ನ ವೈ ಪಂಚವಾಯುಃ — ನ ಸಪ್ತಧಾತುರ್ನ ಪಂಚಕೋಶಃ ಶಿವೋಽಹಮ್",
        titleEn: "2. Beyond the 5 Pranas, 7 Dhatus & 5 Koshas — Shivoham",
        attrKn: "ನಾನು ಪಂಚಪ್ರಾಣಗಳಲ್ಲ, ಸಪ್ತಧಾತುಗಳಲ್ಲ, ಅನ್ನಮಯಾದಿ ಪಂಚಕೋಶಗಳಲ್ಲ ಹಾಗೂ ಕರ್ಮೇಂದ್ರಿಯಗಳಲ್ಲ — ನಿತ್ಯ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[1] || PANCHABRAHMA_FACE_PORTRAITS_B64[0],
      },
      {
        titleKn: "೩. ನ ಮೇ ದ್ವೇಷರಾಗೌ ನ ಮೇ ಲೋಭಮೋಹೌ — ನ ಧರ್ಮೋ ನ ಚಾರ್ಥೋ ನ ಕಾಮೋ ನ ಮೋಕ್ಷಃ ಶಿವೋಽಹಮ್",
        titleEn: "3. Beyond Attachment, Aversion, Greed & the 4 Purusharthas — Shivoham",
        attrKn: "ನನಗೆ ರಾಗ-ದ್ವೇಷ, ಲೋಭ-ಮೋಹ, ಮದ-ಮಾತ್ಸರ್ಯಗಳಿಲ್ಲ; ಧರ್ಮ-ಅರ್ಥ-ಕಾಮ-ಮೋಕ್ಷಗಳ ಹಂಗಿಲ್ಲ — ಸ್ವಯಂಪ್ರಕಾಶ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[2] || PANCHABRAHMA_FACE_PORTRAITS_B64[1],
      },
      {
        titleKn: "೪. ನ ಪುಣ್ಯಂ ನ ಪಾಪಂ ನ ಸೌಖ್ಯಂ ನ ದುಃಖಂ — ನ ಮಂತ್ರೋ ನ ತೀರ್ಥಂ ನ ವೇದಾ ನ ಯಜ್ಞಾಃ ಶಿವೋಽಹಮ್",
        titleEn: "4. Beyond Virtue, Sin, Pleasure, Pain & Dualistic Rites — Shivoham",
        attrKn: "ನನಗೆ ಪುಣ್ಯ-ಪಾಪಗಳಿಲ್ಲ, ಸುಖ-ದುಃಖಗಳಿಲ್ಲ; ಭೋಜನ, ಭೋಕ್ತೃ ಮತ್ತು ಭೋಜ್ಯವೆಂಬ ತ್ರಿಪುಟಿಗಳಿಲ್ಲ — ಪರಮ ಸಾಕ್ಷಿ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[3] || MRITYUNJAYA_FORMS_PORTRAITS_B64[0],
      },
      {
        titleKn: "೫. ನ ಮೃತ್ಯುರ್ನ ಶಂಕಾ ನ ಮೇ ಜಾತಿಭೇದಃ — ಪಿತಾ ನೈವ ಮೇ ನೈವ ಮಾತಾ ನ ಜನ್ಮ ಶಿವೋಽಹಮ್",
        titleEn: "5. Unborn, Deathless, Casteless & Fearless Eternal Self — Shivoham",
        attrKn: "ನನಗೆ ಮೃತ್ಯುಭಯವಿಲ್ಲ, ಜಾತಿಭೇದವಿಲ್ಲ; ತಂದೆ-ತಾಯಿ-ಜನ್ಮಗಳಿಲ್ಲ, ಬಂಧು-ಮಿತ್ರ-ಗುರು-ಶಿಷ್ಯ ಭೇದವಿಲ್ಲ — ಅಜರಾಮರ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[4] || PANCHABRAHMA_FACE_PORTRAITS_B64[3],
      },
      {
        titleKn: "೬. ಅಹಂ ನಿರ್ವಿಕಲ್ಪೋ ನಿರಾಕಾರರೂಪೋ — ವಿಭುತ್ವಾಚ್ಚ ಸರ್ವತ್ರ ಸರ್ವೇಂದ್ರಿಯಾಣಾಂ ಶಿವೋಽಹಮ್",
        titleEn: "6. Nirvikalpa, Formless & All-Pervading Supreme Consciousness — Shivoham",
        attrKn: "ನಾನು ಸಂಕಲ್ಪರಹಿತ, ನಿರಾಕಾರ, ಸರ್ವವ್ಯಾಪಿ ಪರಬ್ರಹ್ಮನು; ನನಗೆ ಬಂಧನವೂ ಇಲ್ಲ ಮೋಕ್ಷವೂ ಇಲ್ಲ — ಚಿದಾನಂದರೂಪಃ ಶಿವೋಽಹಂ ಶಿವೋಽಹಮ್!",
        img: NIRVANA_SHATAKAM_PORTRAITS_B64[5] || panchamukhaShivaImg,
      },
    ];
    const ns = nirvanaStanzas[stanzaIndex] || nirvanaStanzas[stanzaIndex % nirvanaStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {ns.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {ns.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={ns.img}
            alt={ns.titleEn}
            titleKn={ns.titleKn}
            subtitleKn={ns.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{ns.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8K. Ayigiri Nandini 5 Stanzas (Tab #28) & Mahishasura Mardini 21 Stanzas (Tab #38):
  // Exact Verse-by-Verse Narrative Artworks Matching Every Stanza Meaning
  if (mantraId === "ayigiri-nandini-5-stanzas") {
    const ayigiri5 = [
      {
        titleKn: "೧. ಅಯಿಗಿರಿನಂದಿನಿ ನಂದಿತಮೇದಿನಿ — ನಂದಿನುತೆ ವಿಂಧ್ಯಶಿರೋധിನಿವಾಸಿನಿ",
        titleEn: "1. Vindhyavasini Adored by Nandi & the Worlds",
        attrKn: "ಭೂಮಂಡಲಕ್ಕೆ ಆನಂದ ನೀಡುವ ಗಿರಿಪುತ್ರಿ, ನಂದೀಶ್ವರ-ತ್ರಿಭುವನಗಳಿಂದ ಸ್ತುತಿಸಲ್ಪಟ್ಟ ವಿಂಧ್ಯಗಿರಿ ನಿವಾಸಿನಿ ಮಹಿಷಾಸುರಮರ್ದಿನಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.VINDHYA_NANDI,
      },
      {
        titleKn: "೨. ಅಯಿ ನಿಜ ಹುಂಕೃತಿ ಮಾತ್ರ ನಿರಾಕೃತ ಧೂಮ್ರವಿಲೋಚನ — ರಕ್ತಬೀಜ ವಿನಾಶಿನಿ",
        titleEn: "2. Humkara Slayer of Dhumralochana, Chanda-Munda & Raktabija",
        attrKn: "ಒಂದೇ 'ಹುಂ'ಕಾರದಿಂದ ಧೂಮ್ರಲೋಚನನನ್ನು ಭಸ್ಮಮಾಡಿ, ಚಂಡ-ಮುಂಡ-ರಕ್ತಬೀಜರನ್ನು ಸಂಹರಿಸಿದ ಉಗ್ರ ಚಂಡಿಕಾ ದೇವಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DHUMRALOCHANA_RAKTABIJA,
      },
      {
        titleKn: "೩. ಅಯಿ ಜಗದಂಬ ಮದಂಬ ಕದಂಬವನಪ್ರಿಯವಾಸಿನಿ — ಹಿಮಾಲಯ ಶಿಖರವಾಸಿನಿ",
        titleEn: "3. Kadambavana-Vasini Smiling Atop Himalaya Peak",
        attrKn: "ಕದಂಬವನದಲ್ಲಿ ವಿಹರಿಸುವ, ಮಂದಹಾಸಯುಕ್ತ ಮುಖಕಮಲದ ಹಿಮಾಲಯ ಶಿಖರವಾಸಿನಿ ಹಾಗೂ ಮಧು-ಕೈಟಭ-ಶುಂಭ-ನಿಶುಂಭ ಮರ್ದಿನಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.KADAMBA_HIMALAYA,
      },
      {
        titleKn: "೪. ಅಯಿ ಶತಖಂಡ ವಿಖಂಡಿತ ರುಂಡ — ದುರ್ಧರ-ದುರ್ಮುಖ ಮರ್ದಿನಿ",
        titleEn: "4. Crusher of Durdhara, Durmukha & Chaturanga Elephant Armies",
        attrKn: "ರಣಭೂಮಿಯಲ್ಲಿ ಶತ್ರು ಗಜ-ಸೈನ್ಯವನ್ನು ನೂರು ತುಂಡುಗಳನ್ನಾಗಿಸಿದ ಸಿಂಹವಾಹಿನಿ ದುರ್ಧರ-ದುರ್ಮುಖ ಸಂಹಾರಿಣಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DURDHARA_ELEPHANTS,
      },
      {
        titleKn: "೫. ಅಯಿ ರಣದುರ್ಮದ ಶತ್ರುವಧೋದಿತ — ಶಿವದೂತಿ-ತ್ರಿಶೂಲ ಮಹಾಭಿಷೇಕ",
        titleEn: "5. Invincible Spear-Bearer Piercing Mahishasura's Armies",
        attrKn: "ಶಿವನನ್ನೇ ದೂತನಾಗಿ ಕಳುಹಿಸಿ, ಮಹಾತ್ರಿಶೂಲ-ಶಕ್ತಿಯಿಂದ ಮಹಿಷಾಸುರನ ಸೇನೆಯನ್ನು ಸಂಹರಿಸುವ ರಣಚಂಡಿ ದುರ್ಗಾ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.SHIVADUTI_TRIDENT,
      },
    ];
    const af = ayigiri5[stanzaIndex] || ayigiri5[stanzaIndex % ayigiri5.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {af.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {af.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={af.img}
            alt={af.titleEn}
            titleKn={af.titleKn}
            subtitleKn={af.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{af.attrKn}</div>
        </div>
      </div>
    );
  }

  if (mantraId === "mahishasura-mardini-21-stanzas") {
    const mardini21 = [
      {
        titleKn: "೧. ಅಯಿ ಗಿರಿನಂದಿನಿ ನಂದಿತಮೇದಿನಿ — ವಿಂಧ್ಯಶಿರೋധിನಿವಾಸಿನೀ",
        titleEn: "1. Girinandini Praised by Nandi on Vindhya Peak",
        attrKn: "ನಂದೀಶ್ವರ-ತ್ರಿಭುವನಗಳಿಂದ ಸ್ತುತಿಸಲ್ಪಡುವ ವಿಂಧ್ಯಶಿಖರವಾಸಿನಿ ಮಹಿಷಾಸುರಮರ್ದಿನಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.VINDHYA_NANDI,
      },
      {
        titleKn: "೨. ಸುರವರವರ್ಷಿಣಿ ದುರ್ಧರಧರ್ಷಿಣಿ — ದುರ್ಮುಖಮರ್ಷಿಣಿ ಹರ್ಷರತೇ",
        titleEn: "2. Showerer of Boons & Crusher of Durdhara-Durmukha",
        attrKn: "ದೇವತೆಗಳಿಗೆ ವರಮಳೆ ಸುರಿಸಿ ದುರ್ಧರ-ದುರ್ಮುಖ ದಾನವರನ್ನು ಮರ್ದಿಸುವ ತ್ರಿಭುವನ ಪೋಷಕಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DURDHARA_ELEPHANTS,
      },
      {
        titleKn: "೩. ಅಯಿ ಜಗದಂಬ ಮದಂಬ ಕದಂಬವನಪ್ರಿಯವಾಸಿನೀ",
        titleEn: "3. Kadambavana-Vasini Smiling on the Himalaya",
        attrKn: "ಕದಂಬವನದಲ್ಲಿ ನೆಲೆಸಿರುವ ಹಾಸರತೇ ಜಗದಂಬೆ ಹಾಗೂ ಮಧು-ಕೈಟಭ-ಶುಂಭ-ನಿಶುಂಭ ಮರ್ದಿನಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.KADAMBA_HIMALAYA,
      },
      {
        titleKn: "೪. ಅಯಿ ಶತಖಂಡ ವಿಖಂಡಿತ ರುಂಡ ವಿತುಂಡಿತ ಶುಂಡ ಗಜಾಧಿಪತೇ",
        titleEn: "4. Severing Elephant Armies with Fierce Lion Companion",
        attrKn: "ಶತ್ರು ಗಜ-ಸಿಂಹ ಸೈನ್ಯಗಳನ್ನು ನೂರು ಭಾಗಗಳನ್ನಾಗಿ ಸೀಳಿದ ಗಿರಿಜಾ ಚಂಡಿಕಾ ದೇವಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DURDHARA_ELEPHANTS,
      },
      {
        titleKn: "೫. ಅಯಿ ರಣದುರ್ಮದ ಶತ್ರುವಧೋದಿತ — ಶಿವದೂತಿ ಮಹಾಶಕ್ತಿ",
        titleEn: "5. Sending Shiva as Messenger & Raising Invincible Shakti",
        attrKn: "ಮಹಾಶಿವನನ್ನೇ ದೂತನಾಗಿ ಕಳುಹಿಸಿ ದುರ್ಮದ ಶತ್ರುಗಳನ್ನು ಸಂಹರಿಸುವ ಅಜೇಯ ಶಕ್ತಿ ಸ್ವರೂಪಿಣಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.SHIVADUTI_TRIDENT,
      },
      {
        titleKn: "೬. ಅಯಿ ಶರಣಾಗತ ವೈರಿವಧೂವರ ವೀರವರಾಭಯದಾಯಕರೇ",
        titleEn: "6. Bestower of Boons, Fearlessness & Piercing Trident",
        attrKn: "ಶರಣಾಗತರಿಗೆ ವರದ-ಅಭಯ ಹಸ್ತ ಹಾಗೂ ದುಷ್ಟರ ಶಿರ ಸೀಳುವ ತೀಕ್ಷ್ಣ ತ್ರಿಶೂಲಧಾರಿಣಿ",
        img: AYIGIRI_NANDINI_PORTRAITS_B64[0] || MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.SHIVADUTI_TRIDENT,
      },
      {
        titleKn: "೭. ಅಯಿ ನಿಜ ಹುಂಕೃತಿ ಮಾತ್ರ ನಿರಾಕೃತ ಧೂಮ್ರವಿಲೋಚನ ಧೂಮಶತೇ",
        titleEn: "7. Slayer of Dhumralochana, Raktabija, Shumbha & Nishumbha",
        attrKn: "ಹುಂಕಾರದಿಂದ ಧೂಮ್ರಲೋಚನನನ್ನು ದಹಿಸಿ, ರಕ್ತಬೀಜನ ರಕ್ತಬೀಜಲತೆ ಒಣಗಿಸಿದ ಮಹಾಕಾಳಿ-ದುರ್ಗಾ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DHUMRALOCHANA_RAKTABIJA,
      },
      {
        titleKn: "೮. ಧನುರನುಷಂಗ ರಣಕ್ಷಣಸಂಗ — ಕನಕಪಿಶಂಗ ಪೃಷತ್ಕನಿಷಂಗ",
        titleEn: "8. Dancing Golden Bracelets & Golden Battle Arrows",
        attrKn: "ಕೈಗಳ ಸುವರ್ಣ ಕಂಕಣಗಳ ನರ್ತನ, ಸುವರ್ಣ ಬಾಣಗಳಿಂದ ಚತುರಂಗ ದೈತ್ಯ ಸೇನೆಯನ್ನು ಧ್ವಂಸಮಾಡುವ ವೀರಲಕ್ಷ್ಮಿ",
        img: AYIGIRI_NANDINI_PORTRAITS_B64[1] || DURGA_32_PORTRAITS_B64[1],
      },
      {
        titleKn: "೯. ಸುರಲಲನಾ ತಥತೈಯಿ ತಥೈಯಿ ಕೃತಾಭಿನಯೋದರ ನೃತ್ಯರತೇ",
        titleEn: "9. Delighting in Celestial Dance & Deep Battle Drums",
        attrKn: "ಅಪ್ಸರೆಯರ ನಾಟ್ಯ ಹಾಗೂ ದಿಮಿ-ದಿಮಿ ಮೃದಂಗ-ಶಂಖನಾದದಿಂದ ಯುದ್ಧರಂಗದಲ್ಲಿ ನರ್ತಿಸುವ ರಣಚಂಡಿ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.ANKLETS_NATARAJA,
      },
      {
        titleKn: "೧೦. ಜಯ ಜಯ ಜಪ್ಯ ಜಯೇ ಜಯಶಬ್ದ ಪರಸ್ತುತಿ ತತ್ಪರ ವಿಶ್ವನುತೇ",
        titleEn: "10. Enchanting Lord Bhutapati Shiva with Rhythmic Anklets",
        attrKn: "ವಿಶ್ವವೆಲ್ಲ ಜಯಜಯಕಾರ ಮೊಳಗಿಸಲು ಝಣಝಣ ಗೆಜ್ಜೆನಾದದಿಂದ ಭೂತಪತಿ ಶಿವನನ್ನು ಮೋಹಿಸುವ ನಟರಾಜಪ್ರಿಯೆ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.ANKLETS_NATARAJA,
      },
      {
        titleKn: "೧೧. ಅಯಿ ಸುಮನಃ ಸುಮನಃ ಸುಮನಃ — ಮನೋಹರ ಕಾಂತಿಯುತೇ",
        titleEn: "11. Full-Moon Blossom Radiance for Pure-Hearted Devotees",
        attrKn: "ಶುದ್ಧ ಹೃದಯಿ ಭಕ್ತರಿಗೆ ಶರಚ್ಚಂದ್ರನಂತೆ ಮಂಗಳಕರ ಮುಖಕಾಂತಿ ತೋರುವ ಕರುಣಾ ಸಾಗರಿ ದೇವಿ",
        img: DURGA_32_PORTRAITS_B64[0] || BHAVANYASHTAKAM_PORTRAITS_B64[0],
      },
      {
        titleKn: "೧೨. ಶ್ರಿತಜನಪಾಲನ ಶಸ್ತ್ರಭುಜಾ — ಮಲ್ಲಿಕಾಮಾಲ ವಿರಾಜಿತೇ",
        titleEn: "12. Mighty Warrior Graceful Amidst Jasmine Forest Maidens",
        attrKn: "ಮಲ್ಲಿಗೆ ಬಳ್ಳಿ-ವನದೇವತೆಯರ ನಡುವೆ ಲೀಲಾವಿನೋದದಿಂದ ಮಹಾಯೋಧರನ್ನು ಜಯಿಸುವ ಮಹಾದುರ್ಗಾ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.KADAMBA_HIMALAYA,
      },
      {
        titleKn: "೧೩. ಅವಿರಳಗಂಡ ಗಲನ್ಮದ ಮೇದುರ ಮತ್ತಮತಂಗಜ ರಾಜಪತೇ",
        titleEn: "13. Radiant as Mahalakshmi Born of the Milk Ocean",
        attrKn: "ಗಜರಾಜ ಗಂಭೀರ ನಡೆ, ತ್ರಿಭುವನ ಭೂಷಣೆ, ಕ್ಷೀರಸಾಗರೋದ್ಭವೆ ಕಮಲವಾಸಿನಿ ಶ್ರೀಮಹಾಲಕ್ಷ್ಮೀ ಸ್ವರೂಪಿಣಿ",
        img: ASHTALAKSHMI_PORTRAITS_B64.GAJA_LAKSHMI || DURGA_32_PORTRAITS_B64[0],
      },
      {
        titleKn: "೧೪. ಕಮಲದಳಾಮಲ ಕೋಮಲಕಾಂತಿ ಕಲಾಕಲಿತಾಮಲ ಭಾಲಲತೇ",
        titleEn: "14. Lotus-Petal Forehead & Swan-Like Graceful Gait",
        attrKn: "ಕಮಲದಳದಂತೆ ನಿರ್ಮಲ ಹಣೆ, ರಾಜಹಂಸದಂತೆ ಮಂದಗಮನ, ಭಕ್ತರ ಕಣ್ಣುಗಳಿಗೆ ಅಮೃತದರ್ಶನ ನೀಡುವ ತಾಯಿ",
        img: BHAVANYASHTAKAM_PORTRAITS_B64[0] || MAHALAKSHMI_GOURI_PORTRAITS_B64.SWARNAGOURI_KANAKA,
      },
      {
        titleKn: "೧೫. ಕರಮುರಳೀರವ ವೀಜಿತಕೂಜಿತ ಲಜ್ಜಿತಕೋಕಿಲ ಮಂಜುಮತೇ",
        titleEn: "15. Melodious Flute Voice Humbled the Sweet Cuckoo",
        attrKn: "ಕೋಗಿಲೆ-ವಂಶೀವಾದನವನ್ನೂ ಮೀರಿಸುವ ಮಧುರ ವಾಣಿ, ಮಲಯಪರ್ವತ-ಕಾನನ ನಿವಾಸಿನಿ ಸರಸ್ವತೀಮಯಿ ದೇವಿ",
        img: SARASWATI_VANDANA_VEENA_B64 || TRAILOKYANAYAKI_PORTRAITS_B64[0],
      },
      {
        titleKn: "೧೬. ಕನಕನಕಚ್ಛವಿ ಕನಕವಿಲಾಸಿ ಪೀತವಸನ — ಚಂದ್ರನಿಭೇ",
        titleEn: "16. Glowing in Golden Yellow Silk Attire Adored by Devas",
        attrKn: "ಚಂದ್ರನಿಗಿಂತ ಹೊಳೆಯುವ ಪೀತಾಂಬರ ರೇಷ್ಮೆ ವಸ್ತ್ರಧಾರಿಣಿ, ನಮಿಸುವ ದೇವತೆಗಳ ಕಿರೀಟ-ರತ್ನ ಕಾಂತಿಯ ಪಾದನಖಯುಕ್ತೆ",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.YELLOW_SILK_COMPASSION,
      },
      {
        titleKn: "೧೭. ವಿಜಿತ ಸಹಸ್ರಕರೈಕ ಸಹಸ್ರಕರೈಕ ಶರೈಕನುತೇ — ತಾರಕಸಂಗರ ತಾರಕಜನನಿ",
        titleEn: "17. Mother of Kartikeya Who Slew Tarakasura & Honored by Suratha",
        attrKn: "ಸಹಸ್ರ ಸೂರ್ಯತೇಜಸ್ವಿನಿ, ತಾರಕಾಸುರ ವಧಿಸಿದ ಷಣ್ಮುಖನ ತಾಯಿ, ಸುರಥ-ಸಮಾಧಿ ವೈಶ್ಯರಿಗೆ ವರನೀಡಿದ ಚಂಡಿಕಾ",
        img: NAVADURGA_SKANDAMATA_SHANMUKHA_B64 || SHAKTIPEETHA_PORTRAITS_B64[1],
      },
      {
        titleKn: "೧೮. ಪದಕಮಲಂ ಕರುಣಾನಿಲಯೇ ವರಿವಸ್ಯತಿ ಯೋಽನುದಿನಂ ಸ ಶಿವೇ",
        titleEn: "18. Daily Worshipper of Your Lotus Feet Becomes Abode of Lakshmi",
        attrKn: "ನಿನ್ನ ಪಾದಕಮಲ ಪೂಜಿಸುವವರು ನಿತ್ಯ ಶ್ರೀಮಂತಿಕೆ-ಸಂಪತ್ತಿಗೆ ಪಾತ್ರರಾಗುತ್ತಾರೆ — ಹೇ ಕರುಣಾಮಯಿ ಶಿವೇ!",
        img: MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI || MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.YELLOW_SILK_COMPASSION,
      },
      {
        titleKn: "೧೯. ಕನಕಲಸತ್ಕಲ ಸಿಂಧುಜಲೈರನುಷಿಂಚಿನುತೇ ಗುಣರಂಗಭುವಮ್",
        titleEn: "19. Sanctum Worshipped with Sacred Golden Waters (Vani & Shiva)",
        attrKn: "ಸ್ವರ್ಣಕಲಶ ಜಲದಿಂದ ನಿನ್ನ ಪೀಠ ಅಭಿಷೇಕ ಮಾಡುವವರ ಹೃದಯದಲ್ಲಿ ವಾಣಿ-ಶಿವರೊಡನೆ ನೆಲೆಸುವ ಜಗನ್ಮಾತೆ",
        img: TRIDEVI_FOUR_FORMS_GRID_B64 || MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.YELLOW_SILK_COMPASSION,
      },
      {
        titleKn: "೨೦. ತವ ವಿಮಲೇಂದುಕುಲಂ ವದನೇಂದುಮಲಂ ಸಕಲಂ ನನು ಕೂಲಯತೇ",
        titleEn: "20. Spotless Moon-Like Face Cleansing Hearts Devoted to Shiva",
        attrKn: "ಪೂರ್ಣಚಂದ್ರನಂತಹ ನಿರ್ಮಲ ಮುಖದಿಂದ ಮನದ ಮಲಿನತೆ ತೊಳೆದು ಶಿವನಾಮ ಭಕ್ತರಿಗೆ ಕೃಪೆದೋರುವ ಭವಾನಿ",
        img: BHAVANYASHTAKAM_PORTRAITS_B64[1] || MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.YELLOW_SILK_COMPASSION,
      },
      {
        titleKn: "೨೧. ಮಯಿ ದೀನದಯಾಳುತಯಾ ಕೃಪಯೈವ ತ್ವಯಾ ಭವಿತವ್ಯಮುಮೇ",
        titleEn: "21. Compassionate Mother Uma — Cool Moonlight Removing All Afflictions",
        attrKn: "ತಣ್ಣನೆಯ ಬೆಳದಿಂಗಳಂತೆ ಕಷ್ಟ-ತಾಪ ನಿವಾರಿಸಿ ಸಕಲ ಮಂಗಳ ಅನುಗ್ರಹಿಸು ತಾಯಿ ಉಮೇ — ಜಯ ಜಯ ಹೇ ಮಹಿಷಾಸುರಮರ್ದಿನಿ!",
        img: MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.YELLOW_SILK_COMPASSION,
      },
    ];
    const mf = mardini21[stanzaIndex] || mardini21[stanzaIndex % mardini21.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {mf.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {mf.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={mf.img}
            alt={mf.titleEn}
            titleKn={mf.titleKn}
            subtitleKn={mf.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{mf.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8L. Durga Dwatrimshannamavali (Tab #33 — All 32 Names of Durga Devi Mapped Across Stanzas 1..6)
  if (mantraId === "durga-dwatrimshannamavali") {
    const durga32Pool = [
      DURGA_32_PORTRAITS_B64[0],
      AYIGIRI_NANDINI_PORTRAITS_B64[0],
      DURGA_32_PORTRAITS_B64[1],
      AYIGIRI_NANDINI_PORTRAITS_B64[1],
      BHAVANYASHTAKAM_PORTRAITS_B64[0],
      BHAVANYASHTAKAM_PORTRAITS_B64[1],
      MAHALAKSHMI_GOURI_PORTRAITS_B64.VRISHABHARUDHA_MAHAGOURI,
      MAHALAKSHMI_GOURI_PORTRAITS_B64.SWARNAGOURI_KANAKA,
      SHAKTIPEETHA_PORTRAITS_B64[1],
      SHAKTIPEETHA_PORTRAITS_B64[3],
      TRIDEVI_PORTRAITS_B64[1],
      TRAILOKYANAYAKI_PORTRAITS_B64[0],
    ];
    const all32Names = [
      { n: 1, kn: "೧. ದುರ್ಗಾ", en: "1. Durga", desc: "ದುರ್ಗತಿ ನಾಶಿನಿ" },
      { n: 2, kn: "೨. ದುರ್ಗಾರ್ತಿಶಮನೀ", en: "2. Durgartishamani", desc: "ಕಷ್ಟ ಪರಿಹಾರಿಣಿ" },
      { n: 3, kn: "೩. ದುರ್ಗಾಪದ್ವಿನಿವಾರಿಣೀ", en: "3. Durgapadvinivarini", desc: "ಆಪತ್ತು ನಿವಾರಿಣಿ" },
      { n: 4, kn: "೪. ದುರ್ಗಮಚ್ಛೇದಿನೀ", en: "4. Durgamacchedini", desc: "ವಿಘ್ನ ಭೇದಿನಿ" },
      { n: 5, kn: "೫. ದುರ್ಗಸಾಧಿನೀ", en: "5. Durgasadhini", desc: "ಸಾಧನಾ ಸಿದ್ಧಿದಾ" },
      { n: 6, kn: "೬. ದುರ್ಗನಾಶಿನೀ", en: "6. Durganashini", desc: "ದುಷ್ಟಕೋಟೆ ಧ್ವಂಸಿನಿ" },
      { n: 7, kn: "೭. ದುರ್ಗತೋದ್ಧಾರಿಣೀ", en: "7. Durgatoddharini", desc: "ಸಂಕಷ್ಟ ಉದ್ಧಾರಿಣಿ" },
      { n: 8, kn: "೮. ದುರ್ಗನಿಹಂತ್ರೀ", en: "8. Durganihantri", desc: "ದುರ್ಗಾಸುರ ಸಂಹಾರಿಣಿ" },
      { n: 9, kn: "೯. ದುರ್ಗಮಾಪಹಾ", en: "9. Durgamapaha", desc: "ದುಸ್ತರ ಭಯ ಹಾರಿಣಿ" },
      { n: 10, kn: "೧೦. ದುರ್ಗಮಜ್ಞಾನದಾ", en: "10. Durgamajnanada", desc: "ಬ್ರಹ್ಮಜ್ಞಾನ ಪ್ರದಾಯಿನಿ" },
      { n: 11, kn: "೧೧. ದುರ್ಗದೈತ್ಯಲೋಕದವಾನಲಾ", en: "11. Durgadaityalokadavanala", desc: "ದೈತ್ಯಕುಲ ದಾವಾಗ್ನಿ" },
      { n: 12, kn: "೧೨. ದುರ್ಗಮಾ", en: "12. Durgama", desc: "ಅಗಮ್ಯ ಪರಾಶಕ್ತಿ" },
      { n: 13, kn: "೧೩. ದುರ್ಗಮಾಲೋಕಾ", en: "13. Durgamaloka", desc: "ದಿವ್ಯ ಜ್ಯೋತಿ ಸ್ವರೂಪಿಣಿ" },
      { n: 14, kn: "೧೪. ದುರ್ಗಮಾತ್ಮಸ್ವರೂಪಿಣೀ", en: "14. Durgamatmaswarupini", desc: "ಪರಮಾತ್ಮ ಸ್ವರೂಪಿಣಿ" },
      { n: 15, kn: "೧೫. ದುರ್ಗಮಾರ್ಗಪ್ರದಾ", en: "15. Durgamargaprada", desc: "ಮೋಕ್ಷಮಾರ್ಗ ದರ್ಶಿನಿ" },
      { n: 16, kn: "೧೬. ದುರ್ಗಮವಿದ್ಯಾ", en: "16. Durgamavidya", desc: "ಶ್ರೀವಿದ್ಯಾ ಸ್ವರೂಪಿಣಿ" },
      { n: 17, kn: "೧೭. ದುರ್ಗಮಾಶ್ರಿತಾ", en: "17. Durgamashrita", desc: "ಮಹಾತ್ಮರ ಆಶ್ರಯದಾತೆ" },
      { n: 18, kn: "೧೮. ದುರ್ಗಮಜ್ಞಾನಸಂಸ್ಥಾನಾ", en: "18. Durgamajnanasamsthana", desc: "ವೇದಾಂತ ಜ್ಞಾನನೆಲೆ" },
      { n: 19, kn: "೧೯. ದುರ್ಗಮಧ್ಯಾನಭಾಸಿನೀ", en: "19. Durgamadhyanabhasini", desc: "ಯೋಗಿಗಳ ಧ್ಯಾನಪ್ರಕಾಶಿನಿ" },
      { n: 20, kn: "೨೦. ದುರ್ಗಮೋಹಾ", en: "20. Durgamoha", desc: "ದೈತ್ಯ ವ್ಯಾಮೋಹಕಾರಿಣಿ" },
      { n: 21, kn: "೨೧. ದುರ್ಗಮಗಾ", en: "21. Durgamaga", desc: "ತಪಸ್ಸಿನಿಂದ ಲಭ್ಯಳು" },
      { n: 22, kn: "೨೨. ದುರ್ಗಮಾರ್ಥಸ್ವರೂಪಿಣೀ", en: "22. Durgamarthaswarupini", desc: "ಪರಮಾರ್ಥ ತತ್ತ್ವರೂಪಿಣಿ" },
      { n: 23, kn: "೨೩. ದುರ್ಗಮಾಸುರಸಂಹಂತ್ರೀ", en: "23. Durgamasurasamhantri", desc: "ದುರ್ಗಮಾಸುರ ಸಂಹಾರಿಣಿ" },
      { n: 24, kn: "೨೪. ದುರ್ಗಮಾಯುಧಧಾರಿಣೀ", en: "24. Durgamayudhadharini", desc: "ಅಮೋಘ ಆಯುಧಧಾರಿಣಿ" },
      { n: 25, kn: "೨೫. ದುರ್ಗಮಾಂಗೀ", en: "25. Durgamangi", desc: "ದಿವ್ಯ ತೇಜೋಮಯ ಶರೀರೇ" },
      { n: 26, kn: "೨೬. ದುರ್ಗಮತಾ", en: "26. Durgamata", desc: "ತರ್ಕಾತೀತ ಮಹಿಮಳು" },
      { n: 27, kn: "೨೭. ದುರ್ಗಮ್ಯಾ", en: "27. Durgamya", desc: "ಅನನ್ಯ ಭಕ್ತಿಗಮ್ಯಳು" },
      { n: 28, kn: "೨೮. ದುರ್ಗಮೇಶ್ವರೀ", en: "28. Durgameshwari", desc: "ಬ್ರಹ್ಮಾಂಡ ಸಾಮ್ರಾಜ್ಞಿ" },
      { n: 29, kn: "೨೯. ದುರ್ಗಭೀಮಾ", en: "29. Durgabhima", desc: "ದುಷ್ಟರಿಗೆ ಭೀಮರೂಪಿಣಿ" },
      { n: 30, kn: "೩೦. ದುರ್ಗಭಾಮಾ", en: "30. Durgabhama", desc: "ಸೌಮ್ಯ ಸೌಂದರ್ಯಲಹರಿ" },
      { n: 31, kn: "೩೧. ದುರ್ಗಭಾ", en: "31. Durgabha", desc: "ಕೋಟಿಸೂರ್ಯ ಪ್ರಭಾಮಯಿ" },
      { n: 32, kn: "೩೨. ದುರ್ಗದಾರಿಣೀ", en: "32. Durgadarini", desc: "ಸಂಸಾರಬಂಧನ ವಿದಾರಿಣಿ" },
    ];

    const ranges = [
      [0, 5],   // Stanza 1: Names 1..5
      [5, 11],  // Stanza 2: Names 6..11
      [11, 17], // Stanza 3: Names 12..17
      [17, 24], // Stanza 4: Names 18..24
      [24, 32], // Stanza 5: Names 25..32
    ];

    if (stanzaIndex >= 0 && stanzaIndex <= 4) {
      const [sIdx, eIdx] = ranges[stanzaIndex];
      const slice = all32Names.slice(sIdx, eIdx);
      return (
        <div className="w-full bg-[#1C1410] border-b border-amber-500/35 text-white overflow-hidden">
          <div className="px-4 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">
              ಶ್ಲೋಕ #{stanzaIndex + 1} · ಶ್ರೀ ದುರ್ಗಾ ದ್ವಾತ್ರಿಂಶನ್ನಾಮಾವಳಿ ದರ್ಶನ (ನಾಮಗಳು {sIdx + 1} ರಿಂದ {eIdx})
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              Durga Names {sIdx + 1}–{eIdx} of 32
            </span>
          </div>
          <div className="p-3 bg-[#140E0B] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {slice.map((item) => {
              const imgSrc = durga32Pool[(item.n - 1) % durga32Pool.length];
              return (
                <div
                  key={item.n}
                  className="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col justify-between"
                >
                  <div className="px-2.5 py-1 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-amber-300 font-serif-sacred truncate">
                      {item.kn}
                    </span>
                  </div>
                  <StanzaCardImgBox
                    src={imgSrc}
                    alt={item.en}
                    titleKn={item.kn}
                    subtitleKn={item.desc}
                    variant="compactGrid"
                  />
                  <div className="px-2 py-1.5 bg-[#1C1613] border-t border-amber-500/20 text-center">
                    <div className="text-[10px] font-semibold text-amber-200 truncate">
                      {item.en}
                    </div>
                    <div className="text-[10px] text-stone-300 truncate">
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Stanza 6 (Phalashruti)
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ಲೋಕ #೬ (ಫಲಶ್ರುತಿ) · ಶ್ರೀ ದುರ್ಗಾ ೩೨ ನಾಮಮಾಲಾ ಸಂಪೂರ್ಣ ಅಭಯ ದರ್ಶನ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            32 Names of Durga Phalashruti
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={DURGA_32_PORTRAITS_B64[1] || DURGA_32_PORTRAITS_B64[0]}
            alt="32 Names of Durga Phalashruti"
            titleKn="ಶ್ರೀ ದುರ್ಗಾ ೩೨ ನಾಮಮಾಲಾ ಸಂಪೂರ್ಣ ಅಭಯ ದರ್ಶನ"
            subtitleKn="32 Names of Durga Phalashruti"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            ದುರ್ಗಾ ದ್ವಾತ್ರಿಂಶನ್ನಾಮಮಾಲಾ ಪಠಣದಿಂದ ಶತ್ರುಭಯ, ದುರ್ಗಮ ಸಂಕಷ್ಟ ಮತ್ತು ರೋಗಗಳಿಂದ ನಿಶ್ಚಿತ ವಿಮುಕ್ತಿ
          </div>
        </div>
      </div>
    );
  }

  // 8M. Yantrodharaka Hanumat Stotram (Tab #35 — 9 Stanzas): Authentic Yantrodharaka Hanuman in Hexagonal Chakra
  if (mantraId === "yantrodharaka-hanumat-stotram") {
    const hanumanStanzas = [
      {
        titleKn: "೧. ನಮಾಮಿ ದೂತಂ ರಾಮಸ್ಯ ಸುಖದಂ ಚ ಸುರದ್ರುಮಮ್ — ಪೀನವೃತ್ತ ಮಹಾಬಾಹು ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ",
        titleEn: "1. Sri Rama-Duta & Kalpavriksha Seated in Yantrodharaka Chakra",
        attrKn: "ಶ್ರೀರಾಮಚಂದ್ರನ ದೂತ · ಕಲ್ಪವೃಕ್ಷ ಸ್ವರೂಪ · ವ್ಯಾಸತೀರ್ಥರಿಂದ ಪ್ರತಿಷ್ಠಾಪಿತ ಷಟ್ಕೋನ ಯಂತ್ರಮಧ್ಯಸ್ಥ ಪದ್ಮಾಸನ ಆಂಜನೇಯ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
      },
      {
        titleKn: "೨. ನಾನಾರತ್ನ ಸಮಾಯುಕ್ತ ಕುಂಡಲಾದಿ ವಿರಾಜಿತಮ್ — ಸದಾ ರಾಮಾಂಘ್ರಿ ಭಕ್ತ ಯಂತ್ರೋದ್ಧಾರಕ ಪ್ರಾಣದೇವರು",
        titleEn: "2. Adorned with Gem-Earrings & Absorbed in Sri Rama's Lotus Feet",
        attrKn: "ನವರತ್ನ ಕುಂಡಲಾದಿ ಆಭರಣಗಳಿಂದ ಶೋಭಿಸುವ · ಸದಾ ಶ್ರೀರಾಮ ಪಾದಧ್ಯಾನನಿರತ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[1],
      },
      {
        titleKn: "೩. ರಾಷ್ಟ್ರೌಘ ಶಮನಂ ದಿವ್ಯಂ — ಸಕಲ ಗ್ರಹ, ಭೂತ, ಪ್ರೇತ, ಪಿಶಾಚ ಮತ್ತು ರೋಗ ನಿವಾರಕ ಹನುಮಂತ",
        titleEn: "3. Destroyer of Epidemics, Planetary Afflictions & Evil Forces",
        attrKn: "ದೇಶದ ಆಪತ್ತು, ದುಷ್ಟಗ್ರಹ ಬಾಧೆ, ಭೂತ-ಪ್ರೇತ ಭಯ ಮತ್ತು ಮಹಾರೋಗಗಳನ್ನು ನಿವಾರಿಸುವ ವಜ್ರದೇಹಿ ಆಂಜನೇಯ",
        img: JAPA_DEITY_PORTRAITS_B64.RUDRATMAKA_HANUMAN || YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
      },
      {
        titleKn: "೪. ವಜ್ರದೇಹಂ ಮಹಾವೀರಂ — ಸಂಜೀವಿನಿ ಪರ್ವತೋದ್ಧಾರಕ ಪ್ರಾಣದೇವರು",
        titleEn: "4. Vajra-Deha Mahavira Bearer of Sanjeevini Mountain",
        attrKn: "ವಜ್ರದಂತೆ ಅಭೇದ್ಯ ಶರೀರ · ಸಂಜೀವಿನಿ ಪರ್ವತವನ್ನೇ ತಂದು ಪ್ರಾಣದಾನ ಮಾಡುವ ಮಹಾವೀರ ಹನುಮಂತ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
      },
      {
        titleKn: "೫. ತ್ರಿವಾರಂ ಯಃ ಪಠೇನ್ನಿತ್ಯಂ — ವಿದ್ಯಾ, ಬುದ್ಧಿ, ಯಶಸ್ಸು ಮತ್ತು ವಿಜಯ ಪ್ರದಾಯಕ ಹನುಮಂತ",
        titleEn: "5. Bestower of Supreme Intelligence, Eloquence & Victory",
        attrKn: "ಪ್ರತಿದಿನ ಮೂರು ಬಾರಿ ಪಠಿಸುವ ಭಕ್ತರಿಗೆ ಸಕಲ ವಿದ್ಯಾ, ಬುದ್ಧಿಶಕ್ತಿ, ಕೀರ್ತಿ ಮತ್ತು ಕಾರ್ಯಸಿದ್ಧಿ ನೀಡುವ ಹನುಮಂತ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[1],
      },
      {
        titleKn: "೬. ಕವಚಂ ವಾಯುಪುತ್ರಸ್ಯ — ವಾನರಮಾಲಾ ಪರಿವೃತ ಷಟ್ಕೋನ ಶ್ರೀ ಯಂತ್ರೋದ್ಧಾರಕ ಚಕ್ರ ದರ್ಶನ",
        titleEn: "6. Sacred Hexagonal Sri Yantrodharaka Chakra with Vanara-Mala Ring",
        attrKn: "ರಾಮ-ತಾರಕ ಬೀಜಾಕ್ಷರ ಹಾಗೂ ಪ್ರದಕ್ಷಿಣ ವಾನರಮಾಲೆಯಿಂದ ಆವೃತವಾದ ಹಂಪಿಯ ಚಕ್ರತೀರ್ಥ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
      },
      {
        titleKn: "೭. ಸೀತಾನ್ವೇಷಣ ತತ್ಪರಂ — ಲಂಕಾದಹನ ಮತ್ತು ಅಕ್ಷಯಕುಮಾರ ಸಂಹಾರಕ ವೀರಾಂಜನೇಯ",
        titleEn: "7. Finder of Mother Sita & Conqueror of Lanka",
        attrKn: "ಶ್ರೀ ಸೀತಾಮಾತೆಯ ಶೋಧಕ · ಸಮುದ್ರಲಂಘನ ಮಾಡಿ ಲಂಕಾದಹನಗೈದ ಅಪ್ರತಿಮ ಪರಾಕ್ರಮಿ ಹನುಮಂತ",
        img: JAPA_DEITY_PORTRAITS_B64.RUDRATMAKA_HANUMAN || YANTRODHARAKA_HANUMAN_PORTRAITS_B64[1],
      },
      {
        titleKn: "೮. ಭಕ್ತಾಭೀಷ್ಟ ಫಲಪ್ರದಂ — ಕಾರಾಗೃಹ, ಸಾಲ, ಶತ್ರು ಮತ್ತು ರಾಜಭಯ ವಿಮೋಚಕ ಹನುಮಂತ",
        titleEn: "8. Liberator from Debt, Enmity, Bondage & Fear",
        attrKn: "ಶರಣಾಗತ ಭಕ್ತರ ಸಾಲಬಾಧೆ, ಶತ್ರುಕಾಟ, ಬಂಧನ ಮತ್ತು ಭಯಗಳನ್ನು ತಕ್ಷಣವೇ ಪರಿಹರಿಸುವ ಕರುಣಾಸಾಗರ ಹನುಮಂತ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[1],
      },
      {
        titleKn: "೯. ಶ್ರೀ ವ್ಯಾಸತೀರ್ಥ ಯತಿವರ್ಯ ಕೃತ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮತ್ ಸ್ತೋತ್ರ ಫಲಶ್ರುತಿ",
        titleEn: "9. Phalashruti — Grace of Sri Vyasatirtha's Yantrodharaka Hanuman",
        attrKn: "ಶ್ರೀ ವ್ಯಾಸರಾಜ ಗುರುಸಾರ್ವಭೌಮರು ರಚಿಸಿದ ಈ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಸಕಲ ಇಷ್ಟಾರ್ಥ ಸಿದ್ಧಿ ಹಾಗೂ ಶ್ರೀರಾಮ-ಹನುಮ ಕೃಪೆ",
        img: YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
      },
    ];
    const yh = hanumanStanzas[stanzaIndex] || hanumanStanzas[stanzaIndex % hanumanStanzas.length];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {yh.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {yh.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={yh.img}
            alt={yh.titleEn}
            titleKn={yh.titleKn}
            subtitleKn={yh.titleEn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{yh.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8N-2. Barbareeka (Khatu Shyam) Gayatri Mantra (Tab #36 — 1 Stanza)
  if (mantraId === "barbareeka-gayatri-mantra") {
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            ಶ್ರೀ ವೀರ ಬರ್ಬರೀಕ (ಖಾಟು ಶ್ಯಾಮ್) ಗಾಯತ್ರೀ ಮಂತ್ರ ದರ್ಶನ — ತೀನ್ ಬಾಣ ಧಾರಿ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            Veera Barbarika (Morvi-Nandana)
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={BARBARIKA_DEITY_B64}
            alt="Veera Barbarika"
            titleKn="ಶ್ರೀ ವೀರ ಬರ್ಬರೀಕ (ಖಾಟು ಶ್ಯಾಮ್)"
            subtitleKn="Veera Barbarika (Morvi-Nandana)"
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">
            ಮೋರ್ವೀನಂದನ · ಭೀಮಪೌತ್ರ · ಕಾಮಾಖ್ಯಾ ವರಪ್ರಸಾದದ ಮೂರು ಅಮೋಘ ಬಾಣಗಳನ್ನು ಧರಿಸಿ ಸೋತವರಿಗೆ ಆಸರೆಯಾಗುವ ವೀರ ಬರ್ಬರೀಕ
          </div>
        </div>
      </div>
    );
  }

  // 8N. Shani Kavacham & Dasharatha Kritha Shani Stotram (Tab #35 — 21 Stanzas [0..20]):
  // Anatomical Body-Part Armor (0..7) + Dasharatha Shani Stotram (8..20)
  if (mantraId === "shani-kavacham-barbarika-gayatri") {
    if (stanzaIndex >= 8 && stanzaIndex <= 20) {
      const dasharathaShaniVisuals = [
        {
          titleKn: "೧. ಸರಸ್ವತೀ-ಗಣಪತಿ ಧ್ಯಾನ & ರಾಜಾ ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಾರಂಭ",
          titleEn: "1. Dasharatha Meditating on Saraswati & Vinayaka",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧",
          attrKn: "ಸರಸ್ವತೀ ದೇವಿ ಮತ್ತು ವಿನಾಯಕನನ್ನು ಧ್ಯಾನಿಸಿ ರಾಜಾ ದಶರಥನು ರಚಿಸಿದ ಪವಿತ್ರ ಶನಿ ಸ್ತೋತ್ರದ ಪ್ರಾರಂಭ",
          img: NAVAGRAHA_DEITY_PORTRAITS_B64[6] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೨. ನಮಃ ಕೃಷ್ಣಾಯ ನೀಲಾಯ ಶಿತಿಕಂಠನಿಭಾಯ ಚ",
          titleEn: "2. Dark & Blue-Lotus Radiant Shanaishchara",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೨",
          attrKn: "ನೀಲಕಂಠ ಶಿವನ ಕಾಂತಿಗೆ ಸಮನಾದ ನೀಲಮಯೂಖ ಹಾಗೂ ನೀಲೋತ್ಪಲಪ್ರಭ ಶನಿದೇವರಿಗೆ ಪ್ರಣಾಮ",
          img: SHANI_KAVACHA_PORTRAITS_B64[0] || NAVAGRAHA_DEITY_PORTRAITS_B64[6],
        },
        {
          titleKn: "೩. ನಮೋ ನಿರ್ಮಾಂಸದೇಹಾಯ ದೀರ್ಘಶ್ಮಶ್ರುಜಟಾಯ ಚ",
          titleEn: "3. Ascetic Frame, Long Beard & Wide-Eyed Shani",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೩",
          attrKn: "ತಪಸ್ವಿ ಕೃಶದೇಹ, ದೀರ್ಘಜಟೆ, ವಿಶಾಲನೇತ್ರ ಮತ್ತು ಭಯಾನಕ ತೇಜಸ್ವಿ ಶನೈಶ್ಚರ ಸ್ವರೂಪ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[0] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೪. ನಮಃ ಪರುಷಗಾತ್ರಾಯ ಸ್ಥೂಲರೋಮಾಯ ವೈ ನಮಃ",
          titleEn: "4. Austere Form Ever Absorbed in Penance",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೪",
          attrKn: "ನಿತ್ಯ ತಪಸ್ಸಿನಲ್ಲಿ ನಿರತರಾದ ಪರುಷಗಾತ್ರ, ನಿತ್ಯತೃಪ್ತ ಶನೈಶ್ಚರರಿಗೆ ವಂದನೆಗಳು",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[1] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೫. ನಮಃ ಕಾಲಾಗ್ನಿರೂಪಾಯ ಕೃತಾಂತಕ ನಮೋಽಸ್ತು ತೇ",
          titleEn: "5. Kalagni-Rupa Dispenser of Dharma & Karma",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೫",
          attrKn: "ಪ್ರಳಯಾಗ್ನಿ ಸ್ವರೂಪ ಮತ್ತು ದುರ್ನಿರೀಕ್ಷ್ಯ ತೇಜಸ್ಸುಳ್ಳ ಕೃತಾಂತಕ ಶನಿದೇವ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[2] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೬. ನಮೋ ಘೋರಾಯ ರೌದ್ರಾಯ ಭೀಷಣಾಯ ಕರಾಳಿನೇ",
          titleEn: "6. Fierce Sovereign of Cosmic Time (Sarva-Bhaksha)",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೬",
          attrKn: "ಸಮಸ್ತವನ್ನೂ ಕಾಲಚಕ್ರದಲ್ಲಿ ನಿಯಂತ್ರಿಸುವ ಘೋರ-ರೌದ್ರ ಸ್ವರೂಪದ ಶನೈಶ್ಚರ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[3] || SHANI_KAVACHA_PORTRAITS_B64[1],
        },
        {
          titleKn: "೭. ಸೂರ್ಯಪುತ್ರ ನಮಸ್ತೇಽಸ್ತು ಭಾಸ್ಕರೇ ಭಯದಾಯಕ",
          titleEn: "7. Son of Surya with Downcast Gaze",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೭",
          attrKn: "ಅಧೋದೃಷ್ಟಿ ಮತ್ತು ಶ್ಯಾಮಲ ದೇಹವುಳ್ಳ ಸೂರ್ಯಪುತ್ರ ಶನಿದೇವರಿಗೆ ನಮಸ್ಕಾರ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[4] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೮. ನಮೋ ಮಂದಗತೇ ತುಭ್ಯಂ ನಿಸ್ತ್ರಿಂಶಾಯ ನಮೋ ನಮಃ",
          titleEn: "8. Slow-Moving Yogi Wielding the Sword of Detachment",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೮",
          attrKn: "ತಪಸ್ಸಿನಿಂದ ದೇಹವನ್ನು ಶುದ್ಧೀಕರಿಸಿ ನಿತ್ಯ ಯೋಗರತರಾಗಿರುವ ಮಂದಗತಿ ಶನಿದೇವ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[5] || NAVAGRAHA_DEITY_PORTRAITS_B64[6],
        },
        {
          titleKn: "೯. ನಮಸ್ತೇ ಜ್ಞಾನನೇತ್ರಾಯ ಕಾಶ್ಯಪಾತ್ಮಜಸೂನವೇ",
          titleEn: "9. Jnananetra Shani — Bestower & Remover of Kingdoms",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೯",
          attrKn: "ಪ್ರಸನ್ನರಾದರೆ ಸಾಮ್ರಾಜ್ಯ ನೀಡುವ, ಜ್ಞಾನನೇತ್ರವುಳ್ಳ ಕಶ್ಯಪ ಪೌತ್ರ ಶನೈಶ್ಚರ",
          img: NAVAGRAHA_DEITY_PORTRAITS_B64[6] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೧೦. ದೇವಾಸುರಮನುಷ್ಯಾಶ್ಚ ಪಶುಪಕ್ಷಿಸರೀಸೃಪಾಃ",
          titleEn: "10. Universal Authority Over Devas, Asuras & All Beings",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೦",
          attrKn: "ದೇವ-ಅಸುರ-ಮಾನವ-ಪ್ರಾಣಿಗಳೆಲ್ಲವೂ ಸೌರಿಯ ಕೃಪೆ ಅಥವಾ ದೃಷ್ಟಿಗೆ ಅಧೀನವೆಂಬ ದರ್ಶನ",
          img: SHANI_KAVACHA_PORTRAITS_B64[0] || NAVAGRAHA_DEITY_PORTRAITS_B64[6],
        },
        {
          titleKn: "೧೧. ಬ್ರಹ್ಮಾ ಶಕ್ರೋ ಯಮಶ್ಚೈವ ಋಷಯಃ ಸಪ್ತತಾರಕಾಃ",
          titleEn: "11. Cosmic Gaze Reached Across Celestials & Sages",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೧",
          attrKn: "ಗ್ರಹಾಧಿಪತಿ ಶನಿಯ ಪ್ರಭಾವವು ದೇವ-ಋಷಿ-ನಕ್ಷತ್ರ ಮಂಡಲದವರೆಗೂ ವ್ಯಾಪಿಸಿದೆ",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[5] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೧೨. ದೇಶಾ ನಗರಗ್ರಾಮಾಶ್ಚ ದ್ವೀಪಾಶ್ಚೈವಾದ್ರಯಸ್ತಥಾ",
          titleEn: "12. Nations, Cities & Mountains Under Shani's Gaze",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೨",
          attrKn: "ದೇಶ-ನಗರ-ಪರ್ವತಾದಿ ಸಮಸ್ತ ಜಗತ್ತಿನ ಧರ್ಮನಿಯಂತ್ರಣ ಮಾಡುವ ಶನೈಶ್ಚರ ತೇಜಸ್ಸು",
          img: SHANI_KAVACHA_BODY_PORTRAITS_B64[4] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
        {
          titleKn: "೧೩. ಪ್ರಸಾದಂ ಕುರು ಮೇ ಸೌರೇ — ದಶರಥ ಕೃತ ಶನಿ ಸ್ತೋತ್ರ ಸಮರ್ಪಣೆ",
          titleEn: "13. Prayer for Forgiveness, Grace & Universal Welfare",
          bodyPartsKn: "ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೩",
          attrKn: "ಶರಣಾಗತನ ಅಪರಾಧಗಳನ್ನು ಕ್ಷಮಿಸಿ ಸರ್ವಭೂತಹಿತಕ್ಕಾಗಿ ಅನುಗ್ರಹಿಸು ಹೇ ಸೌರಿಯೇ!",
          img: NAVAGRAHA_DEITY_PORTRAITS_B64[6] || SHANI_KAVACHA_PORTRAITS_B64[0],
        },
      ];
      const ds = dasharathaShaniVisuals[stanzaIndex - 8] || dasharathaShaniVisuals[0];
      return (
        <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold text-amber-300 font-serif-sacred">
              {ds.titleKn}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
              {ds.titleEn}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <StanzaCardImgBox
              src={ds.img}
              alt={ds.titleEn}
              titleKn={ds.titleKn}
              subtitleKn={ds.bodyPartsKn}
            />
          </div>
          <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
            <div className="text-xs font-bold text-amber-300 font-serif-sacred">
              {ds.bodyPartsKn}
            </div>
            <div className="text-[11px] text-stone-200 leading-snug">
              {ds.attrKn}
            </div>
          </div>
        </div>
      );
    }

    const shaniKavachaStanzas = [
      {
        titleKn: "೧. ಶಿರಸ್ಸು, ಮುಖ ಮತ್ತು ಕಣ್ಣು-ಕಿವಿ ರಕ್ಷಣೆ — ಶಿರೋ ಮೇ ಶನೈಶ್ಚರಃ ಪಾತು",
        titleEn: "1. Shani Protecting Head (Shiras), Face (Mukha) & Eyes",
        bodyPartsKn: "ರಕ್ಷಾ ಅಂಗಗಳು: ಶಿರಸ್ಸು (ಶನೈಶ್ಚರ) · ಮುಖ (ದುಃಖಹರ) · ಕಣ್ಣು-ಕಿವಿ (ನೀಲವಸ್ತ್ರ)",
        attrKn: "ಕರುಣಾಮಯಿ ಶನೈಶ್ಚರನು ಶಿರಸ್ಸನ್ನು, ಆರ್ತಿನಾಶಕನು ಮುಖವನ್ನು ಮತ್ತು ನೀಲಾಂಬರನು ಕಣ್ಣು-ಕಿವಿಗಳನ್ನು ರಕ್ಷಿಸುವ ದೇಹ-ಕವಚ ದರ್ಶನ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[0] || SHANI_KAVACHA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೨. ಮೂಗು, ಕಂಠ ಮತ್ತು ಭುಜಗಳ ರಕ್ಷಣೆ — ಕೃಷ್ಣಾಂಗ-ಶಿತಿಕಂಠ-ಸುಭುಜ ಕವಚ",
        titleEn: "2. Shani Protecting Nose (Nasa), Throat (Kantha) & Arms (Bhuja)",
        bodyPartsKn: "ರಕ್ಷಾ ಅಂಗಗಳು: ನಾಸಿಕ/ಮೂಗು (ಕೃಷ್ಣಾಂಗ) · ಕಂಠ (ಶಿತಿಕಂಠ) · ಭುಜಗಳು (ಸುಭುಜ)",
        attrKn: "ಶ್ಯಾಮಲ ಕೃಷ್ಣಾಂಗನು ನಾಸಿಕವನ್ನು, ಶಿತಿಕಂಠನು ಕಂಠವನ್ನು ಮತ್ತು ನೀಲೋತ್ಪಲಪ್ರಭನು ಎರಡೂ ಭುಜಗಳನ್ನು ಕಾಯುವ ದೇಹ-ಕವಚ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[1] || SHANI_KAVACHA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೩. ಹೃದಯ, ಉದರ, ಸೊಂಟ ಮತ್ತು ತೊಡೆ ರಕ್ಷಣೆ — ಹೃದಯಂ-ಶುಷ್ಕೋದರ-ವಿಕಟ-ಘೋರರೂಪ",
        titleEn: "3. Shani Protecting Heart (Hridaya), Abdomen, Waist & Thighs",
        bodyPartsKn: "ರಕ್ಷಾ ಅಂಗಗಳು: ಹೃದಯ · ಉದರ (ಶುಷ್ಕೋದರ) · ಕಟಿ/ಸೊಂಟ (ವಿಕಟ) · ತೊಡೆಗಳು (ಘೋರರೂಪ)",
        attrKn: "ಭಕ್ತರ ಹೃದಯದಲ್ಲಿ ಪ್ರಾಣರಕ್ಷಕನಾಗಿ, ಉದರ-ಸೊಂಟ-ತೊಡೆಗಳಲ್ಲಿ ವಜ್ರಕವಚವಾಗಿ ನೆಲೆಸಿ ಬಲ-ಧೈರ್ಯ ತುಂಬುವ ಶನಿದೇವ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[2] || SHANI_KAVACHA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೪. ಮಂಡಿ, ಕಣಕಾಲು, ಹಿಮ್ಮಡಿ ಮತ್ತು ಪಾದ ರಕ್ಷಣೆ — ದೀರ್ಘ-ಮಂಗಲಪ್ರದ-ಗುಣಾಕರ-ಪಂಗುಪಾದ",
        titleEn: "4. Shani Protecting Knees (Janu), Calves, Ankles & Feet (Pada)",
        bodyPartsKn: "ರಕ್ಷಾ ಅಂಗಗಳು: ಮಂಡಿ (ದೀರ್ಘ) · ಜಂಘೆ/ಮೊಣಕಾಲು (ಮಂಗಲಪ್ರದ) · ಗುಲ್ಫ (ಗುಣಾಕರ) · ಪಾದಗಳು (ಪಂಗುಪಾದ)",
        attrKn: "ನಡೆಯುವ ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲೂ ಧರ್ಮಮಾರ್ಗದಲ್ಲಿ ಮುನ್ನಡೆಸಿ, ಪಾದ-ಮಂಡಿ-ಕಣಕಾಲುಗಳನ್ನು ಕಾಪಾಡುವ ಶನೈಶ್ಚರ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[3] || SHANI_KAVACHA_PORTRAITS_B64[1],
      },
      {
        titleKn: "೫. ಸರ್ವಾಂಗ ವಜ್ರಪಂಜರ ಶನಿ ಕವಚ — ಸರ್ವಾಂಗಂ ಕಾಲಪುತ್ರಃ ಪಾತು",
        titleEn: "5. Sarvanga Complete Body Armor Protected by Kalaputra Shani",
        bodyPartsKn: "ರಕ್ಷಾ ಅಂಗಗಳು: ಶಿರಸ್ಸಿನಿಂದ ಪಾದದವರೆಗೆ ಸಮಸ್ತ ಅಂಗಾಂಗ ಮತ್ತು ಸಪ್ತಚಕ್ರಗಳು",
        attrKn: "ಕಾಲಪುತ್ರ ಸೂರ್ಯಸುತನು ಭಕ್ತನ ಸಂಪೂರ್ಣ ಶರೀರದ ಸುತ್ತಲೂ ದಿವ್ಯ ನೀಲ ತೇಜೋಮಯ ರಕ್ಷಾಕವಚವಾಗಿ ನಿಂತ ದರ್ಶನ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[4] || SHANI_KAVACHA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೬. ದ್ವಾದಶ-ಜನ್ಮ-ದ್ವಿತೀಯ ರಾಶಿ (ಸಾಡೇಸಾತಿ) ರಕ್ಷಣೆ — ಸೂರ್ಯಪುತ್ರ ಪ್ರಸನ್ನತೆ",
        titleEn: "6. Sade Sati Protection (12th, 1st & 2nd Houses Transit)",
        bodyPartsKn: "ಗೋಚಾರ ರಕ್ಷೆ: ೧೨ನೇ (ವ್ಯಯ), ೧ನೇ (ಜನ್ಮ), ೨ನೇ (ಧನ) ಸ್ಥಾನ ಶನಿ ಪ್ರಸನ್ನತೆ",
        attrKn: "ಶನಿಯು ದ್ವಾದಶ, ಜನ್ಮ ಅಥವಾ ದ್ವಿತೀಯ ಭಾವದಲ್ಲಿದ್ದರೂ ಈ ಕವಚ ಪಠಣದಿಂದ ಯಾವುದೇ ಪೀಡೆಯಾಗದೆ ಶನಿ ಅನುಗ್ರಹ ಪ್ರಾಪ್ತಿ",
        img: SHANI_KAVACHA_BODY_PORTRAITS_B64[5] || NAVAGRAHA_DEITY_PORTRAITS_B64[6],
      },
      {
        titleKn: "೭. ಸಪ್ತಮ-ಅಷ್ಟಮ-ಕಂಟಕ ಶನಿ ಸ್ಥಾನ ರಕ್ಷಣೆ — ಸರ್ವದಾ ಪ್ರೀತಿಪೂರ್ವಕ ಅನುಗ್ರಹ",
        titleEn: "7. Ashtama & Kantaka Shani Protection (7th & 8th Houses)",
        bodyPartsKn: "ಗೋಚಾರ ರಕ್ಷೆ: ೭, ೮, ೧೨, ೧, ೨ ಭಾವಗಳಲ್ಲಿ ಸದಾ ಶುಭ-ರಕ್ಷಣೆ",
        attrKn: "ಸಪ್ತಮ ಮತ್ತು ಅಷ್ಟಮ ಸ್ಥಾನದಲ್ಲೂ ಶನಿದೇವನು ದುಃಖವನ್ನು ದೂರಮಾಡಿ ಪ್ರಸನ್ನನಾಗಿ ರಕ್ಷಣೆ ನೀಡುತ್ತಾನೆ",
        img: SHANI_KAVACHA_PORTRAITS_B64[0] || SHANI_KAVACHA_BODY_PORTRAITS_B64[5],
      },
      {
        titleKn: "೮. ಶನೈಶ್ಚರ ಕವಚ ಫಲಶ್ರುತಿಃ — ಭಯನಾಶ, ಸಂತತಿ, ಆಯುಷ್ಯ ಮತ್ತು ಐಶ್ವರ್ಯ ಪ್ರಾಪ್ತಿ",
        titleEn: "8. Shani Kavacha Phalashruti — Freedom from Anxiety & Prosperity",
        bodyPartsKn: "ಫಲಶ್ರುತಿ: ನಿತ್ಯ ಪಠಣದಿಂದ ಭಯವಿನಾಶ, ದೀರ್ಘಾಯುಷ್ಯ ಮತ್ತು ವಂಶಾಭಿವೃದ್ಧಿ",
        attrKn: "ನಿತ್ಯ ಭಕ್ತಿಯಿಂದ ಶನಿಕವಚ ಪಠಿಸುವವರು ಸಮಸ್ತ ಚಿಂತೆಗಳಿಂದ ಮುಕ್ತರಾಗಿ ಸುಖ-ಸಂಪತ್ತು-ಸಂತಾನಭಾಗ್ಯ ಪಡೆಯುತ್ತಾರೆ",
        img: NAVAGRAHA_DEITY_PORTRAITS_B64[6] || SHANI_KAVACHA_PORTRAITS_B64[0],
      },
    ];
    const sk = shaniKavachaStanzas[stanzaIndex] || shaniKavachaStanzas[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {sk.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {sk.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={sk.img}
            alt={sk.titleEn}
            titleKn={sk.titleKn}
            subtitleKn={sk.bodyPartsKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
          <div className="text-xs font-bold text-amber-300 font-serif-sacred">
            {sk.bodyPartsKn}
          </div>
          <div className="text-[11px] text-stone-200 leading-snug">
            {sk.attrKn}
          </div>
        </div>
      </div>
    );
  }

  // 8O. Sri Dattamala Mantra (Tab #50 — 3 Stanzas): Authentic Trimukha Six-Armed Lord Dattatreya Forms
  if (mantraId === "sri-dattamala-mantra") {
    const dattamalaStanzas = [
      {
        titleKn: "೧. ಶ್ರೀ ದತ್ತಮಾಲಾ ವಿನಿಯೋಗ ಮತ್ತು ಧ್ಯಾನ — ಆದಿ ಗುರು ತ್ರಿಮುಖ ದತ್ತಾತ್ರೇಯ",
        titleEn: "1. Dattamala Dhyana — Three-Faced Six-Armed Lord Dattatreya",
        attrKn: "ಶ್ರೀ ಸದಾಶಿವ ಋಷಿ, ತ್ರಿಮುಖ-ಷಡ್ಭುಜ ಶಂಖ-ಚಕ್ರ-ಗದಾ-ತ್ರಿಶೂಲ-ಡಮರು-ಕಮಂಡಲು ಧಾರಿ ಭಗವಾನ್ ಶ್ರೀ ದತ್ತಾತ್ರೇಯ ದರ್ಶನ",
        img: DATTATREYA_STANZA_PORTRAITS_B64[0] || dattatreyaHanumanImg,
      },
      {
        titleKn: "೨. ಮಹಾಮಾಲಾ ಮಂತ್ರ ಮತ್ತು ಸಿದ್ಧ ಗುರು ಸ್ವರೂಪ — ಔದುಂಬರ ವೃಕ್ಷಮೂಲ ದತ್ತಾತ್ರೇಯ",
        titleEn: "2. Siddha Dattatreya Under the Sacred Audumbara Tree",
        attrKn: "ನಾಮಸ್ಮರಣ ಮಾತ್ರದಿಂದ ಸಕಲ ಪಾಪ, ಗ್ರಹಪೀಡೆ, ಭೂತಬಾಧೆ ಹಾಗೂ ದಾರಿದ್ರ್ಯ ನಿವಾರಿಸುವ ಕರುಣಾಮಯಿ ಗುರುದತ್ತ",
        img: DATTATREYA_STANZA_PORTRAITS_B64[1] || DATTATREYA_STANZA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೩. ದತ್ತಮಾಲಾ ಫಲಶ್ರುತಿ ಮತ್ತು ಅಭಯ ವರಪ್ರದಾನ — ಕಾಮಧೇನು ಸಹಿತ ಶ್ರೀ ಗುರು ದತ್ತಾತ್ರೇಯ",
        titleEn: "3. Sri Guru Dattatreya Bestowing Siddhi, Knowledge & Protection",
        attrKn: "ನಾಲ್ಕು ವೇದರೂಪಿ ಶ್ವಾನಗಳು ಮತ್ತು ಕಾಮಧೇನುವಿನೊಡನೆ ಭಕ್ತರಿಗೆ ಬ್ರಹ್ಮಜ್ಞಾನ ಮತ್ತು ಐಶ್ವರ್ಯ ನೀಡುವ ಯೋಗಿರಾಜ ದತ್ತಾತ್ರೇಯ",
        img: DATTATREYA_STANZA_PORTRAITS_B64[2] || DATTATREYA_STANZA_PORTRAITS_B64[0],
      },
    ];
    const dm = dattamalaStanzas[stanzaIndex] || dattamalaStanzas[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {dm.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {dm.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={dm.img}
            alt={dm.titleEn}
            titleKn={dm.titleKn}
            subtitleKn={dm.attrKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{dm.attrKn}</div>
        </div>
      </div>
    );
  }

  // 8P. Navarnava & Siddha Kunjika Mantra (Tab #51 — 3 Stanzas): Chamundeshwari, Mantrarupini Bijas & Shat-Chakra Kundalini
  if (mantraId === "navarnava-siddha-kunjika-mantra") {
    const navarnavaStanzas = [
      {
        titleKn: "೧. ಶ್ರೀ ನವಾರ್ಣವ ಮೂಲಮಂತ್ರ — ಓಂ ಐಂ ಹ್ರೀಂ ಕ್ಲೀಂ ಚಾಮುಂಡಾಯೈ ವಿಚ್ಚೇ",
        titleEn: "1. Sri Navarna Moola Mantra — Goddess Chamundeshwari",
        attrKn: "ಮಹಾಕಾಳಿ (ಹ್ರೀಂ), ಮಹಾಲಕ್ಷ್ಮಿ (ಶ್ರೀಂ/ಕ್ಲೀಂ), ಮಹಾಸರಸ್ವತಿ (ಐಂ) ತ್ರಿಶಕ್ತಿ ಸಮನ್ವಿತ ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿ",
        img: NAVARNAVA_STANZA_PORTRAITS_B64[0] || deviImg,
      },
      {
        titleKn: "೨. ಸಿದ್ಧ ಕುಂಜಿಕಾ ಮಂತ್ರರೂಪಿಣೀ ದರ್ಶನ — ಐಂ-ಹ್ರೀಂ-ಕ್ಲೀಂ-ಜ್ವಲ ಬೀಜಾಕ್ಷರ ತತ್ತ್ವ",
        titleEn: "2. Siddha Kunjika Mantrarupini Devi — Luminous Bija Syllables",
        attrKn: "ಓಂ ಐಂ ಹ್ರೀಂ ಕ್ಲೀಂ ಚಾಮುಂಡಾಯೈ ವಿಚ್ಚೇ ಓಂ ಗ್ಲೌಂ ಹುಂ ಕ್ಲೀಂ ಜೂಂ ಸಃ ಜ್ವಾಲಯ ಜ್ವಾಲಯ ಜ್ವಲ ಜ್ವಲ ಪ್ರಜ್ವಲ ಪ್ರಜ್ವಲ — ಮಂತ್ರಶಕ್ತಿ ಸ್ವರೂಪಿಣಿ ದೇವಿ",
        img: NAVARNAVA_STANZA_PORTRAITS_B64[1] || NAVARNAVA_STANZA_PORTRAITS_B64[0],
      },
      {
        titleKn: "೩. ಸಿದ್ಧ ಕುಂಜಿಕಾ ಸಿದ್ಧಿ ಫಲಶ್ರುತಿ — ಷಟ್ಚಕ್ರ ಕುಂಡಲಿನೀ ಮಹಾಶಕ್ತಿ ಜಾಗೃತಿ",
        titleEn: "3. Siddha Kunjika Stotra Siddhi & Shat-Chakra Kundalini Awakening",
        attrKn: "ಸಪ್ತಶತೀ ಪಾರಾಯಣಕ್ಕೆ ಸಂಪೂರ್ಣ ಸಿದ್ಧಿ ಹಾಗೂ ಮಾರಣ-ಮೋಹನ-ವಶೀಕರಣ ಸ್ತಂಭನಾದಿ ಸಕಲ ದೋಷ ನಿವಾರಕ ಕುಂಡಲಿನೀ ಶಕ್ತಿ",
        img: NAVARNAVA_STANZA_PORTRAITS_B64[2] || NAVARNAVA_STANZA_PORTRAITS_B64[0],
      },
    ];
    const nv = navarnavaStanzas[stanzaIndex] || navarnavaStanzas[0];
    return (
      <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {nv.titleKn}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">
            {nv.titleEn}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={nv.img}
            alt={nv.titleEn}
            titleKn={nv.titleKn}
            subtitleKn={nv.attrKn}
          />
        </div>
        <div className="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
          <div className="text-[11px] text-amber-200 leading-snug">{nv.attrKn}</div>
        </div>
      </div>
    );
  }

  // 9. All Other Mantras (including Tabs #38..#54):
  // Rotate through rich category-appropriate realistic portraits per stanza so each stanza has a distinct deity form,
  // and render edge-to-edge (`object-cover object-top`) with zero black sidebars!
  const deityMeta = DEITY_VISUALS[deityCategory] || DEITY_VISUALS.ganesha;
  const getVariedStanzaImage = (): string => {
    if (mantraId === "naivedya-mantra" || mantraId === "pushpanjali-mantra") {
      const naivedyaPool = [
        NAIVEDYA_PUSHPANJALI_B64,
        ANNAPOORNESHWARI_DEVI_B64,
        SHIVA_MANASA_PORTRAITS_B64[1] || DWADASHA_LINGA_PORTRAITS_B64[8],
        SHIVA_MANASA_PORTRAITS_B64[2] || SHIVASHTAKAM_PORTRAITS_B64[4],
        JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU,
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
      ].filter(Boolean);
      return naivedyaPool[stanzaIndex % naivedyaPool.length] || NAIVEDYA_PUSHPANJALI_B64 || ANNAPOORNESHWARI_DEVI_B64;
    }

    if (mantraId === "panchacharya-arati" || mantraId === "panchasya-panchacharya") {
      const panchacharyaPool = [
        PANCHACHARYA_PANCHALINGA_B64,
        PANCHABRAHMA_FACE_PORTRAITS_B64[0],
        PANCHABRAHMA_FACE_PORTRAITS_B64[1],
        panchamukhaShivaImg,
        PANCHABRAHMA_FACE_PORTRAITS_B64[3],
        PANCHABRAHMA_FACE_PORTRAITS_B64[4],
      ].filter(Boolean);
      return panchacharyaPool[stanzaIndex % panchacharyaPool.length] || PANCHACHARYA_PANCHALINGA_B64;
    }

    if (
      mantraId === "jyoti-belugutide-vimala-paramjyoti" ||
      mantraId === "jnanapoornam-jagan-jyoti" ||
      mantraId === "jyoti-belaguve-karpooragauram" ||
      mantraId === "omkara-shivane-dayalu"
    ) {
      const jyotiShivaPool = [
        ISHTA_KAMYARTHA_BIJA_JYOTI_B64,
        SHIVA_DWADASHA_NAMA_PORTRAITS_B64.SRIMANMAHADEVA,
        LINGASHTAKAM_STANZA_PORTRAITS_B64[5],
        SHIVASHTAKAM_PORTRAITS_B64[2],
        PANCHABRAHMA_FACE_PORTRAITS_B64[4],
        DWADASHA_LINGA_PORTRAITS_B64[8],
      ].filter(Boolean);
      return jyotiShivaPool[stanzaIndex % jyotiShivaPool.length] || shivaImg;
    }

    if (mantraId === "sri-shyamala-dandakam") {
      const shyamalaPool = [
        MAHAVIDYA_DEVI_PORTRAITS_B64.MATANGI,
        SARASWATI_VANDANA_VEENA_B64,
        MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.KADAMBA_HIMALAYA,
        KHADGAMALA_AVARANA_PORTRAITS_B64[8],
        TRAILOKYANAYAKI_PORTRAITS_B64[0],
        BHAVANYASHTAKAM_PORTRAITS_B64[0],
        PRAKRITI_COSMIC_DEVI_B64,
        SHAKTIPEETHA_PORTRAITS_B64[1],
        TRIDEVI_FOUR_FORMS_GRID_B64,
      ].filter(Boolean);
      return shyamalaPool[stanzaIndex % shyamalaPool.length] || MAHAVIDYA_DEVI_PORTRAITS_B64.MATANGI || SARASWATI_VANDANA_VEENA_B64;
    }

    if (mantraId === "daily-morning-to-evening-mantras") {
      const dailyPool = [
        DWADASHA_GANESHA_PORTRAITS_B64[0],
        DWADASHA_GANESHA_PORTRAITS_B64[1],
        DWADASHA_GANESHA_PORTRAITS_B64[6],
        ASHTALAKSHMI_PORTRAITS_B64.ADI_LAKSHMI,
        PRAKRITI_COSMIC_DEVI_B64,
        NAVAGRAHA_DEITY_PORTRAITS_B64[0],
        SANKALPA_BHARATA_RIVERS_B64,
        JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU,
        ANNAPOORNESHWARI_DEVI_B64,
        SANKALPA_KALACHAKRA_PUJA_B64,
        DATTATREYA_STANZA_PORTRAITS_B64[2],
        GAYATRI_STUTI_STANZA_IMAGES_B64.s01 || JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU,
        ISHTA_KAMYARTHA_BIJA_JYOTI_B64,
      ].filter(Boolean);
      return dailyPool[stanzaIndex % dailyPool.length] || ganeshaImg;
    }

    if (mantraId === "sri-kalikashtakam") {
      const kaliPool = [
        MAHAVIDYA_DEVI_PORTRAITS_B64.KALI,
        KALI_DHYANA_MUKHAKAMALA_B64,
        MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64.DHUMRALOCHANA_RAKTABIJA,
        TRIDEVI_FOUR_FORMS_GRID_B64,
        SARASWATI_VANDANA_VEENA_B64,
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
        BHAVANYASHTAKAM_PORTRAITS_B64[0],
        NAVARNAVA_STANZA_PORTRAITS_B64[2],
        MAHAVIDYA_DEVI_PORTRAITS_B64.TARA || MAHAVIDYA_DEVI_PORTRAITS_B64.KALI,
        BHAVANYASHTAKAM_PORTRAITS_B64[1],
        SHAKTIPEETHA_PORTRAITS_B64[1],
      ].filter(Boolean);
      return kaliPool[stanzaIndex % kaliPool.length] || KALI_DHYANA_MUKHAKAMALA_B64;
    }

    if (mantraId === "chandrashekhara-ashtakam" || mantraId === "vishwanathashtakam" || mantraId === "shiva-panchakshara-stotram" || mantraId === "daridrya-dahana-shiva-stotram" || mantraId === "ardhanarishwara-stotram" || mantraId === "rudrashtakam" || mantraId === "dakshinamurthy-stotram") {
      const shivaPool = [
        DWADASHA_LINGA_PORTRAITS_B64[8],
        PANCHABRAHMA_FACE_PORTRAITS_B64[0],
        MRITYUNJAYA_FORMS_PORTRAITS_B64[1],
        SHIVA_TANDAVA_PORTRAITS_B64[0],
        PANCHABRAHMA_FACE_PORTRAITS_B64[1],
        DWADASHA_LINGA_PORTRAITS_B64[0],
        MRITYUNJAYA_FORMS_PORTRAITS_B64[0],
        PANCHABRAHMA_FACE_PORTRAITS_B64[3],
        DWADASHA_LINGA_PORTRAITS_B64[1],
        PANCHABRAHMA_FACE_PORTRAITS_B64[4],
        NIRVANA_SHATAKAM_PORTRAITS_B64[0],
        TRYAMBAKESHWARA_LINGA_B64,
      ].filter(Boolean);
      if (mantraId === "ardhanarishwara-stotram" && stanzaIndex % 2 === 0) {
        return MRITYUNJAYA_FORMS_PORTRAITS_B64[1] || MAHALAKSHMI_GOURI_PORTRAITS_B64.ARDHANARI_MAHAGOURI;
      }
      return shivaPool[stanzaIndex % shivaPool.length] || shivaImg;
    }

    if (mantraId === "sankata-nasana-ganapati-stotram" || deityCategory === "ganesha") {
      return (
        DWADASHA_GANESHA_PORTRAITS_B64[
          stanzaIndex % DWADASHA_GANESHA_PORTRAITS_B64.length
        ] || ganeshaImg
      );
    }

    if (mantraId === "kanakadhara-stotram" || deityCategory === "saraswati_lakshmi") {
      const lakshmiPool = [
        ASHTALAKSHMI_PORTRAITS_B64.DHANA_LAKSHMI,
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
        ASHTALAKSHMI_PORTRAITS_B64.GAJA_LAKSHMI,
        ASHTALAKSHMI_PORTRAITS_B64.ADI_LAKSHMI,
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SHWETAMBARA_MAHALAKSHMI,
        ASHTALAKSHMI_PORTRAITS_B64.VIJAYA_LAKSHMI,
        ASHTALAKSHMI_PORTRAITS_B64.DHANYA_LAKSHMI,
        ASHTALAKSHMI_PORTRAITS_B64.VIDYA_LAKSHMI,
      ].filter(Boolean);
      return lakshmiPool[stanzaIndex % lakshmiPool.length] || saraswatiImg;
    }

    if (mantraId === "annapoorna-stotram") {
      const annapoornaPool = [
        ANNAPOORNESHWARI_DEVI_B64,
        BHAVANYASHTAKAM_PORTRAITS_B64[0],
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SWARNAGOURI_KANAKA,
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SHANKARA_VALLABHA_GOURI,
        BHAVANYASHTAKAM_PORTRAITS_B64[1],
      ].filter(Boolean);
      return annapoornaPool[stanzaIndex % annapoornaPool.length] || deviImg;
    }

    if (mantraId === "lalita-pancharatnam" || mantraId === "argala-stotram" || mantraId === "kilaka-stotram" || mantraId === "devi-kavacham" || mantraId === "sarva-mangala-mangalye" || deityCategory === "devi") {
      const deviPool = [
        KHADGAMALA_AVARANA_PORTRAITS_B64[8],
        DURGA_32_PORTRAITS_B64[0],
        BHAVANYASHTAKAM_PORTRAITS_B64[0],
        AYIGIRI_NANDINI_PORTRAITS_B64[0],
        DURGA_32_PORTRAITS_B64[1],
        BHAVANYASHTAKAM_PORTRAITS_B64[1],
        AYIGIRI_NANDINI_PORTRAITS_B64[1],
        SHAKTIPEETHA_PORTRAITS_B64[1],
        MAHALAKSHMI_GOURI_PORTRAITS_B64.SWARNAGOURI_KANAKA,
      ].filter(Boolean);
      return deviPool[stanzaIndex % deviPool.length] || deviImg;
    }

    if (mantraId === "aditya-hridayam") {
      const suryaPool = [
        NAVAGRAHA_DEITY_PORTRAITS_B64[0],
        GAYATRI_STUTI_PORTRAITS_B64[0],
        NAVAGRAHA_DEITY_PORTRAITS_B64[4],
      ].filter(Boolean);
      return suryaPool[stanzaIndex % suryaPool.length] || navagrahaPlanetsImg;
    }

    if (mantraId === "hanuman-chalisa" || mantraId === "anjaneyashtakam") {
      const hanumanPool = [
        JAPA_DEITY_PORTRAITS_B64.RUDRATMAKA_HANUMAN,
        YANTRODHARAKA_HANUMAN_PORTRAITS_B64[0],
        YANTRODHARAKA_HANUMAN_PORTRAITS_B64[1],
        dattatreyaHanumanImg,
      ].filter(Boolean);
      return hanumanPool[stanzaIndex % hanumanPool.length] || dattatreyaHanumanImg;
    }

    if (deityCategory === "shiva") {
      const genericShivaPool = [
        PANCHABRAHMA_FACE_PORTRAITS_B64[0],
        MRITYUNJAYA_FORMS_PORTRAITS_B64[1],
        SHIVA_TANDAVA_PORTRAITS_B64[0],
        PANCHABRAHMA_FACE_PORTRAITS_B64[1],
        MRITYUNJAYA_FORMS_PORTRAITS_B64[0],
        PANCHABRAHMA_FACE_PORTRAITS_B64[3],
        PANCHABRAHMA_FACE_PORTRAITS_B64[4],
        NIRVANA_SHATAKAM_PORTRAITS_B64[0],
        TRYAMBAKESHWARA_LINGA_B64,
      ].filter(Boolean);
      return genericShivaPool[stanzaIndex % genericShivaPool.length] || shivaImg;
    }

    if (deityCategory === "dattatreya_hanuman") {
      return (
        DATTATREYA_STANZA_PORTRAITS_B64[
          stanzaIndex % DATTATREYA_STANZA_PORTRAITS_B64.length
        ] || DATTATREYA_STANZA_PORTRAITS_B64[0]
      );
    }

    if (mantraId === "vishnu-shantakaram-stotram" || mantraId === "achyutashtakam") {
      const vishnuPool = [
        JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU,
        TRIDEVI_PORTRAITS_B64[3],
        GAYATRI_STUTI_PORTRAITS_B64[5],
        GAYATRI_STUTI_PORTRAITS_B64[1],
      ].filter(Boolean);
      return vishnuPool[stanzaIndex % vishnuPool.length] || DATTATREYA_STANZA_PORTRAITS_B64[0];
    }

    return resolveMantraDeityImage(mantraId, deityCategory, customImageUrl);
  };

  const fullImgSrc = getVariedStanzaImage();

  return (
    <div className="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
      <div className="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-amber-300 font-serif-sacred">
          {deityNameKn || deityMeta.nameKn} · ಶ್ಲೋಕ #{stanzaIndex + 1}
        </span>
        <span className="text-[11px] text-amber-200/85 font-serif-sacred">
          {deityMeta.nameSa}
        </span>
      </div>
      <div className="flex-1 overflow-hidden">
        <StanzaCardImgBox
          src={fullImgSrc}
          alt={deityNameEn || deityMeta.nameEn}
          titleKn={`${deityNameKn || deityMeta.nameKn} · ಶ್ಲೋಕ #${stanzaIndex + 1}`}
          subtitleKn={deityNameEn || deityMeta.nameEn}
        />
      </div>
      <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
        <div className="text-[11px] text-stone-200 font-medium">
          {deityNameEn || deityMeta.nameEn} — ದಿವ್ಯ ದರ್ಶನ (ಶ್ಲೋಕ #{stanzaIndex + 1})
        </div>
      </div>
    </div>
  );
};

export interface AshtabhairavaVisualMeta {
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  mantraKn: string;
  directionKn: string;
  attrKn: string;
  img: string;
}

export const ASHTABHAIRAVA_STANZA_VISUALS: AshtabhairavaVisualMeta[] = [
  {
    num: 1,
    nameKn: "೧. ಶ್ರೀ ಅಸಿತಾಂಗ ಭೈರವ",
    nameSa: "१. श्री असिताङ्ग भैरवः",
    nameEn: "1. Sri Asitanga Bhairava",
    mantraKn: "ಓಂ ಅಸಿತಾಂಗ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ಪೂರ್ವ ದಿಕ್ಕು (East)",
    attrKn: "ಬ್ರಾಹ್ಮೀ ಶಕ್ತಿ ಸಹಿತ · ಹಂಸ ವಾಹನ · ತ್ರಿಶೂಲ-ಡಮರು-ಪಾಶ-ಖಡ್ಗಧಾರಿ · ಸೃಷ್ಟಿಶಕ್ತಿ ಪ್ರದಾಯಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[0] || ashtabhairavaEightFormsImg,
  },
  {
    num: 2,
    nameKn: "೨. ಶ್ರೀ ಮಹಾರುರು (ರುರು) ಭೈರವ",
    nameSa: "२. श्री महारुरु भैरवः",
    nameEn: "2. Sri Maharuru (Ruru) Bhairava",
    mantraKn: "ಓಂ ಮಹಾರುರು ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ಆಗ್ನೇಯ ದಿಕ್ಕು (Southeast)",
    attrKn: "ಮಾಹೇಶ್ವರೀ ಶಕ್ತಿ ಸಹಿತ · ವೃಷಭ (ನಂದಿ) ವಾಹನ · ಅಕ್ಷಮಾಲೆ-ಅಂಕುಶ-ವೀಣಾ-ಕಪಾಲಧಾರಿ · ಜ್ಞಾನ-ಐಶ್ವರ್ಯ ಪ್ರದಾಯಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[1] || ashtabhairavaEightFormsImg,
  },
  {
    num: 3,
    nameKn: "೩. ಶ್ರೀ ಮಹಾಚಂಡ (ಚಂಡ) ಭೈರವ",
    nameSa: "३. श्री महाचण्ड भैरवः",
    nameEn: "3. Sri Mahachanda (Chanda) Bhairava",
    mantraKn: "ಓಂ ಮಹಾಚಂಡ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ದಕ್ಷಿಣ ದಿಕ್ಕು (South)",
    attrKn: "ಕೌಮಾರೀ ಶಕ್ತಿ ಸಹಿತ · ಮಯೂರ (ನವಿಲು) ವಾಹನ · ಧನುಸ್ಸು-ಬಾಣ-ಖಡ್ಗ-ಖೇಟಕಧಾರಿ · ಶತ್ರುಭಯ ನಿವಾರಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[2] || ashtabhairavaEightFormsImg,
  },
  {
    num: 4,
    nameKn: "೪. ಶ್ರೀ ಮಹಾಕ್ರೋಧ (ಕ್ರೋಧ) ಭೈರವ",
    nameSa: "४. श्री महाक्रोध भैरवः",
    nameEn: "4. Sri Mahakrodha (Krodha) Bhairava",
    mantraKn: "ಓಂ ಮಹಾಕ್ರೋಧ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ನೈಋತ್ಯ ದಿಕ್ಕು (Southwest)",
    attrKn: "ವೈಷ್ಣವೀ ಶಕ್ತಿ ಸಹಿತ · ಗರುಡ ವಾಹನ · ಶಂಖ-ಚಕ್ರ-ಗದಾ-ಖಡ್ಗಧಾರಿ · ದುಷ್ಟನಿಗ್ರಹ ರಕ್ಷಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[3] || ashtabhairavaEightFormsImg,
  },
  {
    num: 5,
    nameKn: "೫. ಶ್ರೀ ಉನ್ಮತ್ತ ಭೈರವ",
    nameSa: "५. श्री उन्मत्त भैरवः",
    nameEn: "5. Sri Unmatta Bhairava",
    mantraKn: "ಓಂ ಉನ್ಮತ್ತ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ಪಶ್ಚಿಮ ದಿಕ್ಕು (West)",
    attrKn: "ವಾರಾಹೀ ಶಕ್ತಿ ಸಹಿತ · ಶ್ವೇತಾಶ್ವ (ಬಿಳಿಯ ಕುದುರೆ) ವಾಹನ · ಖಡ್ಗ-ಖೇಟಕ-ಪರಿಘಧಾರಿ · ವಾಕ್ಸಿದ್ಧಿ ಪ್ರದಾಯಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[4] || ashtabhairavaEightFormsImg,
  },
  {
    num: 6,
    nameKn: "೬. ಶ್ರೀ ಕಪಾಲ ಭೈರವ",
    nameSa: "६. श्री कपाल भैरवः",
    nameEn: "6. Sri Kapala Bhairava",
    mantraKn: "ಓಂ ಕಪಾಲ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ವಾಯುವ್ಯ ದಿಕ್ಕು (Northwest)",
    attrKn: "ಇಂದ್ರಾಣೀ ಶಕ್ತಿ ಸಹಿತ · ಐರಾವತ (ಆನೆ) ವಾಹನ · ತ್ರಿಶೂಲ-ಪಾಶ-ವಜ್ರ-ಕಪಾಲಧಾರಿ · ದಾರಿದ್ರ್ಯ-ಋಣ ವಿಮೋಚಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[5] || ashtabhairavaEightFormsImg,
  },
  {
    num: 7,
    nameKn: "೭. ಶ್ರೀ ಭೀಷಣ ಭೈರವ",
    nameSa: "७. श्री भीषण भैरवः",
    nameEn: "7. Sri Bhishana Bhairava",
    mantraKn: "ಓಂ ಭೀಷಣ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ಉತ್ತರ ದಿಕ್ಕು (North)",
    attrKn: "ಚಾಮುಂಡಾ ಶಕ್ತಿ ಸಹಿತ · ಸಿಂಹ ವಾಹನ · ಖಡ್ಗ-ತ್ರಿಶೂಲ-ಕಪಾಲ-ಮುಸಲಧಾರಿ · ಭೂತ-ಪ್ರೇತ-ಗ್ರಹಬಾಧೆ ನಿವಾರಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[6] || ashtabhairavaEightFormsImg,
  },
  {
    num: 8,
    nameKn: "೮. ಶ್ರೀ ಸಂಹಾರ ಭೈರವ",
    nameSa: "८. श्री संहार भैरवः",
    nameEn: "8. Sri Samhara Bhairava",
    mantraKn: "ಓಂ ಸಂಹಾರ ಭೈರವಾಯ ನಮಃ ॥",
    directionKn: "ಈಶಾನ್ಯ ದಿಕ್ಕು (Northeast)",
    attrKn: "ಮಹಾಲಕ್ಷ್ಮೀ / ಚಂಡಿಕಾ ಶಕ್ತಿ ಸಹಿತ · ಜ್ವಾಲಾಮಂಡಲ ದಶಭುಜ ಸ್ವರೂಪ · ಸಕಲ ಪಾಪ-ಕರ್ಮ ಸಂಹಾರಕ",
    img: ASHTABHAIRAVA_PORTRAITS_B64[7] || ashtabhairavaEightFormsImg,
  },
  {
    num: 9,
    nameKn: "೯. ಶ್ರೀ ವಿಶ್ವೇಶ್ವರ ಮಹಾದೇವ ಮತ್ತು ಅಷ್ಟಭೈರವ ಮಂಡಲ",
    nameSa: "९. श्री विश्वेश्वर महादेव एवं अष्टभैरव मण्डलम्",
    nameEn: "9. Lord Sri Vishweshwara & All 8 Bhairavas",
    mantraKn: "ಓಂ ನಮಸ್ತೇ ಅಸ್ತು ಭಗವನ್ ವಿಶ್ವೇಶ್ವರಾಯ ಮಹಾದೇವಾಯ ನಮಃ ॥",
    directionKn: "ಅಷ್ಟದಿಗ್ಬಂಧನ ರಕ್ಷಾ ಮಂಡಲ (All 8 Directions)",
    attrKn: "ಕಾಶೀಪತಿ ಶ್ರೀ ವಿಶ್ವೇಶ್ವರ ಸದಾಶಿವ ಮತ್ತು ಎಂಟು ದಿಕ್ಕುಗಳ ರಕ್ಷಕರಾದ ಅಷ್ಟಭೈರವರ ಸಮಗ್ರ ದರ್ಶನ",
    img: ashtabhairavaEightFormsImg,
  },
];

export const AshtabhairavaHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಅಷ್ಟಭೈರವ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of the 8 Bhairavas
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ಅಸಿತಾಂಗ ಭೈರವನಿಂದ ಸಂಹಾರ ಭೈರವನವರೆಗೆ ೮ ಭೈರವ ಸ್ವರೂಪಗಳು (ನಾಮ, ದಿಕ್ಕು ಮತ್ತು ವಾಹನ ಸಹಿತ)
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          8 Directional Guardians of Lord Shiva
        </span>
      </div>

      {/* 8 Individual Realistic Bhairava Cards with Landscape Portrait + Details Below */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {ASHTABHAIRAVA_STANZA_VISUALS.slice(0, 8).map((b) => (
          <div
            key={b.num}
            className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] text-white flex flex-col shadow-xs"
          >
            <div className="px-3 py-2 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-1 min-h-[44px]">
              <span className="text-xs font-bold text-amber-300 font-serif-sacred leading-snug">
                {b.nameKn}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">
                {b.directionKn}
              </span>
            </div>
            <div className="w-full overflow-hidden">
              <StanzaCardImgBox
                src={b.img}
                alt={b.nameEn}
                titleKn={b.nameKn}
                subtitleKn={b.directionKn}
                variant="compactGrid"
              />
            </div>
            <div className="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold text-amber-200">
                  {b.nameEn} · {b.nameSa}
                </div>
                <div className="text-[11px] text-amber-300/95 font-medium mt-0.5">
                  {b.mantraKn}
                </div>
              </div>
              <div className="text-[10px] text-stone-300 leading-snug pt-1 border-t border-stone-800">
                {b.attrKn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface DwadashaLingaMeta {
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  kshetraKn: string;
  mantraKn: string;
  attrKn: string;
  img: string;
}

export const DWADASHA_LINGA_STANZA_VISUALS: DwadashaLingaMeta[] = [
  {
    num: 1,
    nameKn: "೧. ಶ್ರೀ ಸೋಮನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "१. श्री सोमनाथ ज्योतिर्लिङ्गम्",
    nameEn: "1. Sri Somnath Jyotirlinga",
    kshetraKn: "ಸೌರಾಷ್ಟ್ರ (ಗುಜರಾತ್)",
    mantraKn: "ಸೌರಾಷ್ಟ್ರೇ ಸೋಮನಾಥಂಚ",
    attrKn: "ಚಂದ್ರದೇವನಿಂದ ಪೂಜಿಸಲ್ಪಟ್ಟ ಪ್ರಥಮ ಆದಿ ಜ್ಯೋತಿರ್ಲಿಂಗ · ಪ್ರಭಾಸ ಪಟ್ಟಣ",
    img: DWADASHA_LINGA_PORTRAITS_B64[0] || shivaImg,
  },
  {
    num: 2,
    nameKn: "೨. ಶ್ರೀ ಮಲ್ಲಿಕಾರ್ಜುನ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "२. श्री मल्लिकार्जुन ज्योतिर्लिङ्गम्",
    nameEn: "2. Sri Mallikarjuna Jyotirlinga",
    kshetraKn: "ಶ್ರೀಶೈಲ (ಆಂಧ್ರಪ್ರದೇಶ)",
    mantraKn: "ಶ್ರೀಶೈಲೇ ಮಲ್ಲಿಕಾರ್ಜುನಮ್",
    attrKn: "ದಕ್ಷಿಣ ಕೈಲಾಸ ಶ್ರೀಶೈಲ ಪರ್ವತದಲ್ಲಿ ಭ್ರಮರಾಂಬಾ ಸಮೇತ ವಿರಾಜಮಾನ ಸ್ವಯಂಭೂ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[1] || shivaImg,
  },
  {
    num: 3,
    nameKn: "೩. ಶ್ರೀ ಮಹಾಕಾಲೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "३. श्री महाकालेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "3. Sri Mahakaleshwar Jyotirlinga",
    kshetraKn: "ಉಜ್ಜಯಿನಿ (ಮಧ್ಯಪ್ರದೇಶ)",
    mantraKn: "ಉಜ್ಜಯಿನ್ಯಾಂ ಮಹಾಕಾಲಂ",
    attrKn: "ಕ್ಷಿಪ್ರಾ ನದಿ ತೀರದ ಏಕೈಕ ದಕ್ಷಿಣಾಮುಖಿ ಭಸ್ಮಾರತಿ ಸ್ವಯಂಭೂ ಮಹಾಕಾಲ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[2] || shivaImg,
  },
  {
    num: 4,
    nameKn: "೪. ಶ್ರೀ ಓಂಕಾರೇಶ್ವರ (ಅಮಲೇಶ್ವರ)",
    nameSa: "४. श्री ओंकारेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "4. Sri Omkareshwar (Amaleshwar)",
    kshetraKn: "ಓಂಕಾರ ಕ್ಷೇತ್ರ (ನರ್ಮದಾ ತೀರ)",
    mantraKn: "ಓಂಕಾರೇತ್ವಮಾಮಲೇಶ್ವರಮ್",
    attrKn: "ಪವಿತ್ರ ನರ್ಮದಾ ನದಿಯ ಓಂಕಾರ ಆಕಾರದ ದ್ವೀಪದಲ್ಲಿರುವ ದಿವ್ಯ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[3] || shivaImg,
  },
  {
    num: 5,
    nameKn: "೫. ಶ್ರೀ ವೈದ್ಯನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "५. श्री वैद्यनाथ ज्योतिर्लिङ्गम्",
    nameEn: "5. Sri Vaidyanath Jyotirlinga",
    kshetraKn: "ಪರಳಿ / ಚಿತಾಭೂಮಿ",
    mantraKn: "ಪರ್ಲ್ಯಾಂ ವೈದ್ಯನಾಥಂಚ",
    attrKn: "ಸಕಲ ರೋಗ ನಿವಾರಕ ಭವರೋಗ ವೈದ್ಯ ಭಗವಾನ್ ಶ್ರೀ ವೈದ್ಯನಾಥೇಶ್ವರ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[4] || shivaImg,
  },
  {
    num: 6,
    nameKn: "೬. ಶ್ರೀ ಭೀಮಾಶಂಕರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "६. श्री भीमाशङ्कर ज्योतिर्लिङ्गम्",
    nameEn: "6. Sri Bhimashankar Jyotirlinga",
    kshetraKn: "ಡಾಕಿನಿ / ಸಹ್ಯಾದ್ರಿ (ಮಹಾರಾಷ್ಟ್ರ)",
    mantraKn: "ಢಾಕಿನ್ಯಾಂ ಭೀಮಶಂಕರಮ್",
    attrKn: "ಭೀಮಾ ನದಿಯ ಉಗಮಸ್ಥಾನ ಸಹ್ಯಾದ್ರಿ ಗಿರಿಯಲ್ಲಿ ತ್ರಿಪುರಾಸುರ ಸಂಹಾರಕ ಸ್ವಯಂಭೂ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[5] || shivaImg,
  },
  {
    num: 7,
    nameKn: "೭. ಶ್ರೀ ರಾಮೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "७. श्री रामेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "7. Sri Rameshwaram Jyotirlinga",
    kshetraKn: "ಸೇತುಬಂಧ (ತಮಿಳುನಾಡು)",
    mantraKn: "ಸೇತುಬಂಧೇತು ರಾಮೇಶಂ",
    attrKn: "ಶ್ರೀರಾಮಚಂದ್ರನಿಂದಲೇ ಪ್ರತಿಷ್ಠಾಪಿಸಿ ಪೂಜಿಸಲ್ಪಟ್ಟ ಸೇತುಬಂಧ ರಾಮಲಿಂಗೇಶ್ವರ",
    img: DWADASHA_LINGA_PORTRAITS_B64[6] || shivaImg,
  },
  {
    num: 8,
    nameKn: "೮. ಶ್ರೀ ನಾಗೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "८. श्री नागेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "8. Sri Nageshwar Jyotirlinga",
    kshetraKn: "ದಾರುಕಾವನ (ದ್ವಾರಕಾ)",
    mantraKn: "ನಾಗೇಶಂ ದಾರುಕಾವನೇ",
    attrKn: "ನಾಗಪಾಶ ಮತ್ತು ಸಮಸ್ತ ಸರ್ಪದೋಷ-ಭಯ ನಿವಾರಕ ದಾರುಕಾವನ ನಾಗೇಶ್ವರ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[7] || shivaImg,
  },
  {
    num: 9,
    nameKn: "೯. ಶ್ರೀ ಕಾಶೀ ವಿಶ್ವೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "९. श्री काशी विश्वेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "9. Sri Kashi Vishwanath Jyotirlinga",
    kshetraKn: "ವಾರಾಣಸಿ / ಕಾಶಿ (ಉತ್ತರಪ್ರದೇಶ)",
    mantraKn: "ವಾರಣಾಶ್ಯಾಂತು ವಿಶ್ವೇಶಂ",
    attrKn: "ಗಂಗಾತೀರದ ಮೋಕ್ಷಪುರಿ ಕಾಶಿಯಲ್ಲಿ ತಾರಕಮಂತ್ರ ಬೋಧಿಸುವ ಶ್ರೀ ವಿಶ್ವನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[8] || shivaImg,
  },
  {
    num: 10,
    nameKn: "೧೦. ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "१०. श्री त्र्यम्बकेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "10. Sri Trimbakeshwar Jyotirlinga",
    kshetraKn: "ಗೌತಮೀ ಗೋದಾವರಿ ತೀರ (ನಾಸಿಕ್)",
    mantraKn: "ತ್ರಯಂಬಕಂ ಗೌತಮೀತಟೇ",
    attrKn: "ಗೌತಮ ಋಷಿಗಳ ಪ್ರಾರ್ಥನೆಯಂತೆ ಗೋದಾವರಿ ಉಗಮಸ್ಥಾನದಲ್ಲಿ ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ರುದ್ರ ತ್ರಿಮುಖ ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[9] || shivaImg,
  },
  {
    num: 11,
    nameKn: "೧೧. ಶ್ರೀ ಕೇದಾರನಾಥ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "११. श्री केदारनाथ ज्योतिर्लिङ्गम्",
    nameEn: "11. Sri Kedarnath Jyotirlinga",
    kshetraKn: "ಹಿಮಾಲಯ (ಉತ್ತರಾಖಂಡ)",
    mantraKn: "ಹಿಮಾಲಯೇತು ಕೇದಾರಂ",
    attrKn: "ಮಂದಾಕಿನಿ ನದಿ ತೀರದ ಹಿಮಾಲಯ ಶಿಖರದಲ್ಲಿ ಪಾಂಡವರಿಗೆ ದರ್ಶನವಿತ್ತ ತ್ರಿಕೋನಾಕೃತಿ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[10] || shivaImg,
  },
  {
    num: 12,
    nameKn: "೧೨. ಶ್ರೀ ಘೃಷ್ಣೇಶ್ವರ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    nameSa: "१२. श्री घृष्णेश्वर ज्योतिर्लिङ्गम्",
    nameEn: "12. Sri Grishneshwar Jyotirlinga",
    kshetraKn: "ವಿಶಾಲಕ / ಎಲ್ಲೋರಾ (ಮಹಾರಾಷ್ಟ್ರ)",
    mantraKn: "ಘೃಷ್ಣೇಶಂತು ವಿಶಾಲಕೇ",
    attrKn: "ಭಕ್ತೆ ಕುಸುಮಾಳ ಭಕ್ತಿಗೆ ಮೆಚ್ಚಿ ಪ್ರಕಟವಾದ ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಹನ್ನೆರಡನೆಯ ಶಿವಲಿಂಗ",
    img: DWADASHA_LINGA_PORTRAITS_B64[11] || shivaImg,
  },
];

export const DwadashaLingaHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಶ್ರೀ ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of All 12 Sacred Jyotirlingas
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ೧. ಸೋಮನಾಥನಿಂದ ೧೨. ಘೃಷ್ಣೇಶ್ವರನವರೆಗೆ ಭಾರತದ ೧೨ ಪವಿತ್ರ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ನೈಜ ದರ್ಶನ (ಕ್ಷೇತ್ರ ಮತ್ತು ಶ್ಲೋಕ ಸಹಿತ)
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          12 Sacred Jyotirlinga Sanctums of Lord Shiva
        </span>
      </div>

      {/* 12 Individual Realistic Jyotirlinga Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {DWADASHA_LINGA_STANZA_VISUALS.map((l) => (
          <div
            key={l.num}
            className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] text-white flex flex-col shadow-xs"
          >
            <div className="px-3 py-2 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-1 min-h-[44px]">
              <span className="text-xs font-bold text-amber-300 font-serif-sacred leading-snug">
                {l.nameKn}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">
                {l.kshetraKn}
              </span>
            </div>
            <div className="w-full overflow-hidden">
              <StanzaCardImgBox
                src={l.img}
                alt={l.nameEn}
                titleKn={l.nameKn}
                subtitleKn={l.kshetraKn}
                variant="compactGrid"
              />
            </div>
            <div className="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold text-amber-200">
                  {l.nameEn} · {l.nameSa}
                </div>
                <div className="text-[11px] text-amber-300/95 font-medium mt-0.5">
                  {l.mantraKn}
                </div>
              </div>
              <div className="text-[10px] text-stone-300 leading-snug pt-1 border-t border-stone-800">
                {l.attrKn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const JAPA_MANTRA_DEITY_LIST = [
  {
    nameKn: "೧. ಶ್ರೀ ಸದಾಶಿವ (ಪಂಚಾಕ್ಷರೀ — ಓಂ ನಮಃ ಶಿವಾಯ)",
    nameEn: "1. Lord Sadashiva (Om Namah Shivaya — 108 Japa)",
    attrKn: "ಭಸ್ಮ-ರುದ್ರಾಕ್ಷಧಾರಿ · ಕೈಲಾಸವಾಸಿ ಪರಮಶಿವ",
    img: JAPA_DEITY_PORTRAITS_B64.PANCHAKSHARI_SHIVA,
  },
  {
    nameKn: "೨. ಭಗವಾನ್ ಶ್ರೀ ತತ್ಪುರುಷ ಮಹಾದೇವ ರುದ್ರ",
    nameEn: "2. Lord Tatpurusha Mahadeva Rudra (Rudra Gayatri)",
    attrKn: "ಓಂ ತತ್ಪುರುಷಾಯ ವಿದ್ಮಹೇ ಮಹಾದೇವಾಯ ಧೀಮಹಿ",
    img: JAPA_DEITY_PORTRAITS_B64.RUDRA_GAYATRI,
  },
  {
    nameKn: "೩. ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವಿ (ನವಾರ್ಣ ಜಪ ಮಂತ್ರ)",
    nameEn: "3. Goddess Chamundeshwari (Om Aim Hreem Kleem)",
    attrKn: "ಮಹಾಕಾಳಿ-ಮಹಾಲಕ್ಷ್ಮಿ-ಮಹಾಸರಸ್ವತಿ ತ್ರಿಶಕ್ತಿ ರೂಪಿಣಿ",
    img: JAPA_DEITY_PORTRAITS_B64.CHAMUNDA_NAVARNA,
  },
  {
    nameKn: "೪. ಶ್ರೀ ಮಹಾಪ್ರತ್ಯಂಗಿರಾ (ಅಪರಾಜಿತಾ) ದೇವಿ",
    nameEn: "4. Goddess Maha Pratyangira Aparajita Devi",
    attrKn: "ಸಿಂಹಮುಖಿ · ಶತ್ರುನಿಷೂದಿನಿ · ಮಹಾರಕ್ಷಾ ದೇವತೆ",
    img: JAPA_DEITY_PORTRAITS_B64.PRATYANGIRA_APARAJITA,
  },
  {
    nameKn: "೫. ಶ್ರೀ ವರ್ಧನೀ ಶುಭಾ ದೇವಿ",
    nameEn: "5. Goddess Sri Vardhani Devi (Sarva-Vriddhikari)",
    attrKn: "ಓಂ ಶ್ರೀಂ ಹ್ರೀಂ ಕ್ಲೀಂ ವರ್ಧನ್ಯೈ ನಮಃ · ಸಕಲ ಅಭಿವೃದ್ಧಿ ದಾಯಿನಿ",
    img: JAPA_DEITY_PORTRAITS_B64.VARDHANI_SHUBHA,
  },
  {
    nameKn: "೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ವಿಷ್ಣುಪತ್ನೀ ದೇವಿ",
    nameEn: "6. Goddess Sri Mahalakshmi (Lakshmi Gayatri)",
    attrKn: "ಓಂ ಮಹಾದೇವ್ಯೈ ಚ ವಿದ್ಮಹೇ ವಿಷ್ಣುಪತ್ನ್ಯೈ ಚ ಧೀಮಹಿ",
    img: MAHALAKSHMI_GOURI_PORTRAITS_B64.SRIPEETHA_MAHALAKSHMI,
  },
  {
    nameKn: "೭. ಭಗವಾನ್ ಶ್ರೀ ನಾರಾಯಣ ವಾಸುದೇವ ಮಹಾವಿಷ್ಣು",
    nameEn: "7. Lord Sri Narayana Vasudeva Maha Vishnu",
    attrKn: "ಓಂ ನಾರಾಯಣಾಯ ವಿದ್ಮಹೇ ವಾಸುದೇವಾಯ ಧೀಮಹಿ",
    img: JAPA_DEITY_PORTRAITS_B64.NARAYANA_VISHNU,
  },
  {
    nameKn: "೮. ಶ್ರೀ ಭೈರವ ದೇವರು (ಭೈರವ ಬೀಜ ಜಪ)",
    nameEn: "8. Lord Sri Bhairava (Om Bhram Bhram Bhraum Sah)",
    attrKn: "ಕ್ಷೇತ್ರಪಾಲಕ · ಭಯನಿವಾರಕ ಶ್ರೀ ಕಾಲಭೈರವ",
    img: JAPA_DEITY_PORTRAITS_B64.MAHAKALA_BHAIRAVA,
  },
  {
    nameKn: "೯. ಶ್ರೀ ಶನೈಶ್ಚರ ಸ್ವಾಮಿ (ಶನಿ ಬೀಜ ಜಪ)",
    nameEn: "9. Lord Sri Shanaishchara (Om Pram Preem Praum Sah)",
    attrKn: "ನೀಲಾಂಜನ ಸಮಾಭಾಸ · ಸೂರ್ಯಪುತ್ರ ಶನಿದೇವ",
    img: SHANI_KAVACHA_PORTRAITS_B64[0] || navagrahaPlanetsImg,
  },
  {
    nameKn: "೧೦. ಶ್ರೀ ರುದ್ರಾತ್ಮಕ ಆಂಜನೇಯ ಸ್ವಾಮಿ",
    nameEn: "10. Lord Sri Rudratmaka Hanuman",
    attrKn: "ಓಂ ಹಂ ಹನುಮತೇ ರುದ್ರಾತ್ಮಕಾಯ ಹುಂ ಫಟ್",
    img: JAPA_DEITY_PORTRAITS_B64.RUDRATMAKA_HANUMAN,
  },
  {
    nameKn: "೧೧. ಶ್ರೀ ಮಹಾಕಾಲ ಭೈರವ ಸ್ವಾಮಿ (ಸಪ್ತಬೀಜ ಜಪ)",
    nameEn: "11. Lord Sri Mahakala Bhairava (Sapta-Bija Mantra)",
    attrKn: "ಓಂ ಹಂ ಷಂ ನಂ ಗಂ ಕಂ ಸಂ ಖಂ ಮಹಾಕಾಲ ಭೈರವಾಯ ನಮಃ",
    img: JAPA_DEITY_PORTRAITS_B64.MAHAKALA_BHAIRAVA,
  },
];

/**
 * Renders the realistic full-view Deity picture beside each of the 11 Japa Mantras
 * with zero black sidebars.
 */
export const JapaMantraAboveStanzaVisual: React.FC<{
  stanzaIndex: number;
  verseKn?: string;
  meaningKn?: string;
}> = ({
  stanzaIndex,
  verseKn,
  meaningKn,
}) => {
  const d =
    JAPA_MANTRA_DEITY_LIST[stanzaIndex] || JAPA_MANTRA_DEITY_LIST[0];

  return (
    <StanzaAnimContext.Provider
      value={{
        mantraId: "japa-mantras",
        stanzaIndex,
        deityCategory: "shiva",
        verseKn,
        meaningKn,
      }}
    >
      <div className="w-full h-full flex flex-col justify-between bg-[#140E0B] text-white overflow-hidden">
        <div className="px-3.5 py-2 bg-[#1C1410] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-amber-300 font-serif-sacred">
            {d.nameKn}
          </span>
          <span className="text-[11px] font-mono text-amber-200/90">
            {d.nameEn}
          </span>
        </div>
        <div className="relative w-full flex-1 overflow-hidden">
          <StanzaCardImgBox
            src={d.img}
            alt={d.nameEn}
            titleKn={d.nameKn}
            subtitleKn={d.nameEn}
          />
        </div>
        <div className="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
          <p className="text-[11px] text-stone-200">{d.attrKn}</p>
        </div>
      </div>
    </StanzaAnimContext.Provider>
  );
};

export interface DwadashaGaneshaMeta {
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  mantraLineKn: string;
  attrKn: string;
  img: string;
}

export const DWADASHA_GANESHA_STANZA_VISUALS: DwadashaGaneshaMeta[] = [
  {
    num: 1,
    nameKn: "೧. ಶ್ರೀ ವಕ್ರತುಂಡ ಗಣಪತಿ",
    nameSa: "१. श्री वक्रतुण्ड गणपतिः",
    nameEn: "1. Sri Vakratunda Ganapathi",
    mantraLineKn: "ಪ್ರಥಮಂ ವಕ್ರತುಂಡಂ ಚ",
    attrKn: "ಬಾಗಿದ ಸೊಂಡಿಲುಳ್ಳ ಕೆಂಪು-ಸುವರ್ಣ ವರ್ಣದ ಮಹಾಗಣಪತಿ · ಪಾಶ-ಅಂಕುಶ-ಅಭಯ-ವರದ ಹಸ್ತ · ಸಕಲ ವಿಘ್ನ ನಿವಾರಕ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[0] || ganeshaImg,
  },
  {
    num: 2,
    nameKn: "೨. ಶ್ರೀ ಏಕದಂತ ಗಣಪತಿ",
    nameSa: "२. श्री एकदन्त गणपतिः",
    nameEn: "2. Sri Ekadanta Ganapathi",
    mantraLineKn: "ಏಕದಂತಂ ದ್ವಿತೀಯಕಮ್",
    attrKn: "ಒಂದೇ ದಂತದಿಂದ ಶೋಭಿಸುವ ಶ್ಯಾಮಲ-ಸುವರ್ಣ ವರ್ಣದ ಗಣಪತಿ · ಪರಶು-ಅಕ್ಷಮಾಲೆ-ಲಡ್ಡು-ಮುರಿದ ದಂತಧಾರಿ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[1] || ganeshaImg,
  },
  {
    num: 3,
    nameKn: "೩. ಶ್ರೀ ಕೃಷ್ಣಪಿಂಗಾಕ್ಷ ಗಣಪತಿ",
    nameSa: "३. श्री कृष्णपिङ्गाक्ष गणपतिः",
    nameEn: "3. Sri Krishnapingaksha Ganapathi",
    mantraLineKn: "ತೃತೀಯಂ ಕೃಷ್ಣಪಿಂಗಾಕ್ಷಂ",
    attrKn: "ಕಪ್ಪು-ಕಂದು ತೇಜೋಮಯ ನೇತ್ರಗಳುಳ್ಳ ಗಣಪತಿ · ತ್ರಿಶೂಲ-ಶಂಖ-ಫಲ-ಗದಾಧಾರಿ · ತೀಕ್ಷ್ಣ ಜ್ಞಾನದೃಷ್ಟಿ ಪ್ರದಾಯಕ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[2] || ganeshaImg,
  },
  {
    num: 4,
    nameKn: "೪. ಶ್ರೀ ಗಜವಕ್ತ್ರ (ಗಜಕರ್ಣ) ಗಣಪತಿ",
    nameSa: "४. श्री गजवक्त्र गणपतिः",
    nameEn: "4. Sri Gajavaktra Ganapathi",
    mantraLineKn: "ಗಜವಕ್ತ್ರಂ ಚತುರ್ಥಕಮ್",
    attrKn: "ಮಂಗಳಕರ ಆನೆಯ ಮುಖ ಮತ್ತು ಚಾಮರದಂತಹ ವಿಶಾಲ ಕಿವಿಗಳುಳ್ಳ ಗಣಪತಿ · ಕಮಲ-ಪಾಶ-ಅಂಕುಶ-ಮೋದಕಧಾರಿ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[3] || ganeshaImg,
  },
  {
    num: 5,
    nameKn: "೫. ಶ್ರೀ ಲಂಬೋದರ ಗಣಪತಿ",
    nameSa: "५. श्री लम्बोदर गणपतिः",
    nameEn: "5. Sri Lambodara Ganapathi",
    mantraLineKn: "ಲಂಬೋದರಂ ಪಂಚಮಂ ಚ",
    attrKn: "ಸಮಸ್ತ ಬ್ರಹ್ಮಾಂಡಗಳನ್ನೇ ತನ್ನ ವಿಶಾಲ ಉದರದಲ್ಲಿ ಧರಿಸಿರುವ ನಾಗಯಜ್ಞೋಪವೀತಧಾರಿ ಗಣಪತಿ · ಮೋದಕಪಾತ್ರೆ ಧರಿಸಿದವನು",
    img: DWADASHA_GANESHA_PORTRAITS_B64[4] || ganeshaImg,
  },
  {
    num: 6,
    nameKn: "೬. ಶ್ರೀ ವಿಕಟ ಗಣಪತಿ",
    nameSa: "६. श्री विकट गणपतिः",
    nameEn: "6. Sri Vikata Ganapathi",
    mantraLineKn: "ಷಷ್ಠಂ ವಿಕಟಮೇವ ಚ",
    attrKn: "ಸೂರ್ಯಮಂಡಲ ತೇಜಸ್ಸಿನ ಮಯೂರವಾಹನ/ರತ್ನಸಿಂಹಾಸನಾರೂಢ ವಿಕಟ ಗಣಪತಿ · ಕಾಮಾಸುರಾದಿ ದುಷ್ಟಶಕ್ತಿ ಸಂಹಾರಕ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[5] || ganeshaImg,
  },
  {
    num: 7,
    nameKn: "೭. ಶ್ರೀ ವಿಘ್ನರಾಜ ಗಣಪತಿ",
    nameSa: "७. श्री विघ्नराज गणपतिः",
    nameEn: "7. Sri Vighnaraja Ganapathi",
    mantraLineKn: "ಸಪ್ತಮಂ ವಿಘ್ನರಾಜಂ ಚ",
    attrKn: "ಸುವರ್ಣ ಸಿಂಹಾಸನಾರೂಢನಾಗಿ ಶಂಖ-ಚಕ್ರ-ಕಮಲ-ಇಕ್ಷುಚಾಪ ಧರಿಸಿ ಸಕಲ ವಿಘ್ನಗಳನ್ನು ಆಳುವ ರಾಜಾಧಿರಾಜ ಗಣಪತಿ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[6] || ganeshaImg,
  },
  {
    num: 8,
    nameKn: "೮. ಶ್ರೀ ಧೂಮ್ರವರ್ಣ (ಧೂಮ್ರಕೇತು) ಗಣಪತಿ",
    nameSa: "८. श्री धूम्रवर्ण गणपतिः",
    nameEn: "8. Sri Dhumravarna Ganapathi",
    mantraLineKn: "ಧೂಮ್ರವರ್ಣಂ ತಥಾಷ್ಟಮಮ್",
    attrKn: "ಹೊಗೆಯ ಬಣ್ಣದ (ಧೂಮ್ರ-ನೀಲ) ಕಾಂತಿಯುಳ್ಳ ಗಣಪತಿ · ಅಹಂಕಾರ ಮತ್ತು ಕಲಿಕಾಲದ ದುಷ್ಟ ದೋಷಗಳನ್ನು ನಿವಾರಿಸುವವನು",
    img: DWADASHA_GANESHA_PORTRAITS_B64[7] || ganeshaImg,
  },
  {
    num: 9,
    nameKn: "೯. ಶ್ರೀ ಬಾಲಚಂದ್ರ (ಫಾಲಚಂದ್ರ) ಗಣಪತಿ",
    nameSa: "९. श्री बालचन्द्र गणपतिः",
    nameEn: "9. Sri Balachandra Ganapathi",
    mantraLineKn: "ನವಮಂ ಬಾಲಚಂದ್ರಂ ಚ",
    attrKn: "ಹಣೆಯ ಮೇಲೆ ಪ್ರಕಾಶಮಾನವಾದ ಬಾಲಚಂದ್ರನನ್ನು (ಅರ್ಧಚಂದ್ರ) ಧರಿಸಿ ಅಮೃತಕಿರಣಗಳನ್ನು ಸೂಸುವ ಶಾಂತ ಗಣಪತಿ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[8] || ganeshaImg,
  },
  {
    num: 10,
    nameKn: "೧೦. ಶ್ರೀ ವಿನಾಯಕ ಗಣಪತಿ",
    nameSa: "१०. श्री विनायक गणपतिः",
    nameEn: "10. Sri Vinayaka Ganapathi",
    mantraLineKn: "ದಶಮಂ ತು ವಿನಾಯಕಮ್",
    attrKn: "ಗೌರೀಪುತ್ರನಾದ ಸರ್ವಶ್ರೇಷ್ಠ ನಾಯಕ · ಸಿದ್ಧಿ-ಬುದ್ಧಿ ಪ್ರದಾಯಕ · ಭಕ್ತರನ್ನು ಸನ್ಮಾರ್ಗದಲ್ಲಿ ನಡೆಸುವ ವಿನಾಯಕ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[9] || ganeshaImg,
  },
  {
    num: 11,
    nameKn: "೧೧. ಶ್ರೀ ಗಣಪತಿ (ಗಣಾಧ್ಯಕ್ಷ)",
    nameSa: "११. श्री गणपतिः (गणाध्यक्षः)",
    nameEn: "11. Sri Ganapathi (Ganadhyaksha)",
    mantraLineKn: "ಏಕಾದಶಂ ಗಣಪತಿಂ",
    attrKn: "ಸಮಸ್ತ ದೇವಗಣಗಳ ಮತ್ತು ಪ್ರಮಥಗಣಗಳ ಅಧಿಪತಿ · ತ್ರಿಶೂಲ-ಕಮಲ-ಅಕ್ಷಮಾಲೆ-ರತ್ನಕಲಶಧಾರಿ ಮಹಾಗಣಪತಿ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[10] || ganeshaImg,
  },
  {
    num: 12,
    nameKn: "೧೨. ಶ್ರೀ ಗಜಾನನ (ವಿಮಲ ಕಮಲ ವರ್ಣಂ ಗಣಪತಿ)",
    nameSa: "१२. श्री गजाननः (विमलकमलवर्ण गणपतिः)",
    nameEn: "12. Sri Gajanana (Vimala Kamala Varnam)",
    mantraLineKn: "ದ್ವಾದಶಂ ತು ಗಜಾನನಮ್",
    attrKn: "ಶುದ್ಧ ಕಮಲವರ್ಣ, ಕರುಣಾಪೂರ್ಣ ನೇತ್ರ, ಚಂಚಲ ಕರ್ಣಯುಗ್ಮ, ಅಭಯ-ವರದ-ಪಾಶ-ಅಂಕುಶಧಾರಿ ಪೂರ್ಣಲಕ್ಷ್ಮೀ ಪ್ರಸನ್ನ ಗಜಾನನ",
    img: DWADASHA_GANESHA_PORTRAITS_B64[11] || ganeshaImg,
  },
];

export const DwadashaGaneshaHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಶ್ರೀ ದ್ವಾದಶ ಗಣಪತಿ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of All 12 Dwadasha Ganesha Forms
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ೧. ವಕ್ರತುಂಡನಿಂದ ೧೨. ಗಜಾನನನವರೆಗೆ ಮಂತ್ರದಲ್ಲಿ ವಿವರಿಸಿದ ೧೨ ಗಣಪತಿ ಸ್ವರೂಪಗಳ ನೈಜ ದರ್ಶನ
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          12 Sacred Forms of Lord Ganesha (Narada Purana)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {DWADASHA_GANESHA_STANZA_VISUALS.map((g) => (
          <div
            key={g.num}
            className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] text-white flex flex-col shadow-xs"
          >
            <div className="px-3 py-2 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-1 min-h-[44px]">
              <span className="text-xs font-bold text-amber-300 font-serif-sacred leading-snug">
                {g.nameKn}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">
                #{g.num}
              </span>
            </div>
            <div className="w-full overflow-hidden">
              <StanzaCardImgBox
                src={g.img}
                alt={g.nameEn}
                titleKn={g.nameKn}
                subtitleKn={g.nameEn}
                variant="compactGrid"
              />
            </div>
            <div className="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold text-amber-200">
                  {g.nameEn} · {g.nameSa}
                </div>
                <div className="text-[11px] text-amber-300/95 font-medium mt-0.5">
                  {g.mantraLineKn}
                </div>
              </div>
              <div className="text-[10px] text-stone-300 leading-snug pt-1 border-t border-stone-800">
                {g.attrKn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface TrideviVisualMeta {
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  mantraKn: string;
  attrKn: string;
  img: string;
}

export const TRIDEVI_STANZA_VISUALS: TrideviVisualMeta[] = [
  {
    num: 1,
    nameKn: "೧. ಶ್ರೀ ಜ್ಞಾನರೂಪಿಣೀ ಮಹಾಸರಸ್ವತೀ ದೇವಿ",
    nameSa: "१. श्री ज्ञानरूपिणी देवी",
    nameEn: "1. Sri Jnana Rupini (Supreme Wisdom Devi)",
    mantraKn: "ಓಂ ನಮೋ ದೇವೀ ಮಹಾದೇವೀ ಶಿವೇ ಕಲ್ಯಾಣೀ ಸೌಭಾಗ್ಯದಾಯಿನೀ ಜ್ಞಾನರೂಪಿಣೀ ನಮೋ ನಮಃ ॥ ೧ ॥",
    attrKn: "ಶುಭ್ರ ಶ್ವೇತ-ಸುವರ್ಣ ಪದ್ಮಾಸನಸ್ಥೆ · ವೀಣೆ, ವೇದಗ್ರಂಥ ಮತ್ತು ಸ್ಫಟಿಕಮಾಲೆ ಧರಿಸಿದ ಜ್ಞಾನಸ್ವರೂಪಿಣಿ",
    img: "/assets/aistudio/Tab12_Tridevi_Stanza1_b36d6e3a.png",
  },
  {
    num: 2,
    nameKn: "೨. ಶ್ರೀ ರುದ್ರೀ ರುದ್ರರೂಪಿಣೀ (ಶಿವ-ಶಕ್ತಿ ಪಾರ್ವತೀ ದರ್ಶನ)",
    nameSa: "२. श्री रुद्री रुद्ररूपिणी (शिव-पार्वती)",
    nameEn: "2. Sri Rudri Rudra-Rupini (Shiva & Shakti Together)",
    mantraKn: "ಓಂ ನಮೋ ದೇವೀ ಮಹಾದೇವೀ ಶಿವೇ ಕಲ್ಯಾಣೀ ಸೌಭಾಗ್ಯದಾಯಿನೀ ರುದ್ರೀ ರುದ್ರರೂಪಿಣೀ ನಮೋ ನಮಃ ॥ ೨ ॥",
    attrKn: "ಪರಮಶಿವ ಮತ್ತು ಪಾರ್ವತೀ (ಶಕ್ತಿ) ಸಹಿತ ದರ್ಶನ · ತ್ರಿಶೂಲ, ಡಮರು, ಚಂದ್ರಶೇಖರ ಹಾಗೂ ನಂದಿಯೊಂದಿಗೆ ದಿವ್ಯ ತೇಜಸ್ಸು",
    img: "/assets/aistudio/Tab12_Tridevi_Stanza2_29c68df7.png",
  },
  {
    num: 3,
    nameKn: "೩. ಶ್ರೀ ಬ್ರಾಹ್ಮೀ ಬ್ರಹ್ಮರೂಪಿಣೀ (ಚತುರ್ಮುಖ ಬ್ರಹ್ಮ-ಸರಸ್ವತೀ ದರ್ಶನ)",
    nameSa: "३. श्री ब्राह्मी ब्रह्मरूपिणी (ब्रह्मा-सरस्वती)",
    nameEn: "3. Sri Brahmi Brahma-Rupini (Brahma & Saraswati Together)",
    mantraKn: "ಓಂ ನಮೋ ದೇವೀ ಮಹಾದೇವೀ ಶಿವೇ ಕಲ್ಯಾಣೀ ಸೌಭಾಗ್ಯದಾಯಿನೀ ಬ್ರಾಹ್ಮೀ ಬ್ರಹ್ಮರೂಪಿಣೀ ನಮೋ ನಮಃ ॥ ೩ ॥",
    attrKn: "ಚತುರ್ಮುಖ ಬ್ರಹ್ಮದೇವ ಮತ್ತು ವೀಣಾಪಾಣಿ ಸರಸ್ವತೀ ಸಹಿತ ದರ್ಶನ · ಹಂಸವಾಹಿನಿ, ವೇದಪುಸ್ತಕ ಮತ್ತು ಪದ್ಮಕಲಶಧಾರಿಣಿ",
    img: "/assets/aistudio/Tab12_Tridevi_Stanza3_47c276ea.png",
  },
  {
    num: 4,
    nameKn: "೪. ಶ್ರೀ ವೈಷ್ಣವೀ ವಿಷ್ಣುರೂಪಿಣೀ (ಮಹಾವಿಷ್ಣು-ಮಹಾಲಕ್ಷ್ಮೀ ದರ್ಶನ)",
    nameSa: "४. श्री वैष्णवी विष्णुरूपिणी (विष्णु-लक्ष्मी)",
    nameEn: "4. Sri Vaishnavi Vishnu-Rupini (Vishnu & Lakshmi Together)",
    mantraKn: "ಓಂ ನಮೋ ದೇವೀ ಮಹಾದೇವೀ ಶಿವೇ ಕಲ್ಯಾಣೀ ಸೌಭಾಗ್ಯದಾಯಿನೀ ವೈಷ್ಣವೀ ವಿಷ್ಣುರೂಪಿಣೀ ನಮೋ ನಮಃ ॥ ೪ ॥",
    attrKn: "ಶ್ರೀ ಮಹಾವಿಷ್ಣು ಮತ್ತು ಮಹಾಲಕ್ಷ್ಮೀ ಸಹಿತ ದರ್ಶನ · ಶಂಖ, ಸುದರ್ಶನ ಚಕ್ರ, ಕಮಲ ಮತ್ತು ಸುವರ್ಣ ಸಮೃದ್ಧಿ ದರ್ಶನ",
    img: "/assets/aistudio/Tab12_Tridevi_Stanza4_570746e8.png",
  },
];

export const TrideviHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಶ್ರೀ ತ್ರಿದೇವೀ ಚತುರ್ವಿಧ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of the Explained Tridevi Forms
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ೧. ಜ್ಞಾನರೂಪಿಣೀ · ೨. ರುದ್ರೀ ರುದ್ರರೂಪಿಣೀ · ೩. ಬ್ರಾಹ್ಮೀ ಬ್ರಹ್ಮರೂಪಿಣೀ · ೪. ವೈಷ್ಣವೀ ವಿಷ್ಣುರೂಪಿಣೀ
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          4 Manifestations of the Divine Mother in Tridevi Mantra
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {TRIDEVI_STANZA_VISUALS.map((td) => (
          <div
            key={td.num}
            className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] text-white flex flex-col shadow-xs"
          >
            <div className="px-3 py-2 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-1 min-h-[44px]">
              <span className="text-xs font-bold text-amber-300 font-serif-sacred leading-snug">
                {td.nameKn}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">
                #{td.num}
              </span>
            </div>
            <div className="w-full overflow-hidden">
              <StanzaCardImgBox
                src={td.img}
                alt={td.nameEn}
                titleKn={td.nameKn}
                subtitleKn={td.nameEn}
                variant="compactGrid"
              />
            </div>
            <div className="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold text-amber-200">
                  {td.nameEn} · {td.nameSa}
                </div>
                <div className="text-[11px] text-amber-300/95 font-medium mt-0.5">
                  {td.mantraKn}
                </div>
              </div>
              <div className="text-[10px] text-stone-300 leading-snug pt-1 border-t border-stone-800">
                {td.attrKn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface TrailokyanayakiVisualMeta {
  num: number;
  nameKn: string;
  nameSa: string;
  nameEn: string;
  mantraKn: string;
  attrKn: string;
  img: string;
}

export const TRAILOKYANAYAKI_STANZA_VISUALS: TrailokyanayakiVisualMeta[] = [
  {
    num: 1,
    nameKn: "೧. ಅಜ್ಞಾನ ತಿಮಿರಹಂತಂ ಶುದ್ಧಜ್ಞಾನ ಪ್ರಕಾಶಿತಂ — ಶ್ರೀ ತ್ರೈಲೋಕ್ಯನಾಯಕೀ ಪುಷ್ಪ ಸಮರ್ಪಣ ಸ್ವರೂಪ",
    nameSa: "१. अज्ञानतिमिरहन्तं शुद्धज्ञानप्रकाशितं त्रैलोक्यनायकी",
    nameEn: "1. Trailokyanayaki Dispelling Ignorance & Receiving Sacred Flowers",
    mantraKn: "ಓಂ ಅಜ್ಞಾನ ತಿಮಿರಹಂತಂ । ಶುದ್ಧಜ್ಞಾನ ಪ್ರಕಾಶಿತಂ । ಸಕಲೈಶ್ವರ್ಯ ಪ್ರಸನ್ನಭವ । ಅನೇಕ ಪುಷ್ಪಂ ಸಮರ್ಪಯಾಮಿ ॥ ೧ ॥",
    attrKn: "ಅಜ್ಞಾನದ ಕತ್ತಲೆಯನ್ನು ಸೀಳಿ ಶುದ್ಧ ಜ್ಞಾನಜ್ಯೋತಿಯನ್ನು ಬೆಳಗಿಸಿ, ಸಕಲ ಐಶ್ವರ್ಯಗಳನ್ನು ಕರುಣಿಸಿ ಭಕ್ತರ ಅನೇಕ ಪುಷ್ಪಾಂಜಲಿಯನ್ನು ಸ್ವೀಕರಿಸುವ ಜಗನ್ಮಾತೆ",
    img: TRAILOKYANAYAKI_PORTRAITS_B64[0] || deviImg,
  },
  {
    num: 2,
    nameKn: "೨. ದಾಮೋದರ ಪ್ರೀಯ ದೇವೀ ತ್ರೈಲೋಕ್ಯನಾಯಕೀ — ದುಃಖಸಾಗರ ಉದ್ಧಾರಿಣೀ ಸ್ವರೂಪ",
    nameSa: "२. दामोदरप्रिया देवी त्रैलोक्यनायकी दुःखसागरोद्धारिणी",
    nameEn: "2. Damodara Priya Devi Trailokyanayaki Rescuing from Ocean of Sorrow",
    mantraKn: "ಸಕಲೈಶ್ವರ್ಯ ಪ್ರಸಾದಿಸ್ತುಃ । ದಾಮೋದರ ಪ್ರೀಯ ದೇವೀ । ನಮಃ ತ್ರೈಲೋಕ್ಯ ನಾಯಾಕೀ । ತ್ರಾಹಿಮಾಂ ದುಃಖ ಸಾಗರಾತ್ ॥ ೨ ॥",
    attrKn: "ಶ್ರೀ ದಾಮೋದರನ (ಮಹಾವಿಷ್ಣುವಿನ) ಪ್ರಿಯೆ ಹಾಗೂ ಮೂರು ಲೋಕಗಳ ಒಡತಿಯಾಗಿ ಶರಣಾಗತ ಭಕ್ತರನ್ನು ಭವ-ದುಃಖಸಾಗರದಿಂದ ಕೈಹಿಡಿದು ರಕ್ಷಿಸುವ ಕರುಣಾಮಯಿ ತಾಯಿ",
    img: TRAILOKYANAYAKI_PORTRAITS_B64[1] || deviImg,
  },
];

export const TrailokyanayakiHeroOverview: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-[#9A3412]/35 dark:border-amber-500/35 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            ಶ್ರೀ ತ್ರೈಲೋಕ್ಯನಾಯಕೀ ದಿವ್ಯ ದರ್ಶನ · Realistic Darshan of Explained Trailokyanayaki Forms
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ೧. ಶುದ್ಧಜ್ಞಾನ ಪ್ರಕಾಶಿತ ಪುಷ್ಪಾರ್ಚಿತ ದೇವಿ · ೨. ದಾಮೋದರ ಪ್ರಿಯೆ ದುಃಖಸಾಗರ ಉದ್ಧಾರಿಣೀ ತ್ರೈಲೋಕ್ಯನಾಯಕಿ
          </h3>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          Empress of the Three Worlds · Trailokyanayaki Devi
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TRAILOKYANAYAKI_STANZA_VISUALS.map((tn) => (
          <div
            key={tn.num}
            className="h-full rounded-xl overflow-hidden border border-amber-500/35 bg-[#140E0B] text-white flex flex-col shadow-xs"
          >
            <div className="px-3.5 py-2 bg-[#1C1410] border-b border-amber-500/20 flex items-center justify-between gap-2 min-h-[44px]">
              <span className="text-xs font-bold text-amber-300 font-serif-sacred leading-snug">
                {tn.nameKn}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">
                ಶ್ಲೋಕ #{tn.num}
              </span>
            </div>
            <div className="w-full overflow-hidden">
              <StanzaCardImgBox
                src={tn.img}
                alt={tn.nameEn}
                titleKn={tn.nameKn}
                subtitleKn={tn.nameEn}
                variant="compactGrid"
              />
            </div>
            <div className="p-3.5 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold text-amber-200">
                  {tn.nameEn} · {tn.nameSa}
                </div>
                <div className="text-xs text-amber-300/95 font-medium mt-1">
                  {tn.mantraKn}
                </div>
              </div>
              <div className="text-[11px] text-stone-300 leading-snug pt-1.5 border-t border-stone-800">
                {tn.attrKn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * PASSWORD-PROTECTED CUSTOM IMAGE MANAGER & MULTI-IMAGE CAROUSEL WRAPPER
 * ============================================================================ */

interface AdminMediaModalReq {
  slotKey?: string;
  slotLabel?: string;
}

const adminMediaModalListeners = new Set<(req: AdminMediaModalReq | null) => void>();

export function openCustomMediaAdminModal(
  slotKey?: string,
  slotLabel?: string
) {
  adminMediaModalListeners.forEach((fn) => fn({ slotKey, slotLabel }));
}

export function closeCustomMediaAdminModal() {
  adminMediaModalListeners.forEach((fn) => fn(null));
}

export const CustomMediaAdminModal: React.FC = () => {
  const { customMediaMap, hiddenDefaultSlots, isUnlocked } = useCustomMediaStore();
  const [req, setReq] = useState<AdminMediaModalReq | null>(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [captionInput, setCaptionInput] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [openedDate, setOpenedDate] = useState<Date>(() => new Date());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handler = (next: AdminMediaModalReq | null) => {
      setReq(next);
      setPasswordInput("");
      setAuthError("");
      setUploadStatus("");
      setUploadError("");
      if (next) {
        const d = new Date();
        setNowDate(d);
        setOpenedDate(d);
      }
    };
    adminMediaModalListeners.add(handler);
    return () => {
      adminMediaModalListeners.delete(handler);
    };
  }, []);

  useEffect(() => {
    if (!req || isUnlocked) return;
    setNowDate(new Date());
    const t = window.setInterval(() => setNowDate(new Date()), 5000);
    return () => window.clearInterval(t);
  }, [req, isUnlocked]);

  if (!req) return null;

  const liveDayNumber = String(nowDate.getDate()).padStart(2, "0");
  const liveWeekdayEn = DL_EN_WEEKDAYS[nowDate.getDay()];
  const liveWeekdayKn = DL_KN_WEEKDAYS[nowDate.getDay()];
  const liveMonthEn = DL_EN_MONTHS[nowDate.getMonth()];
  const liveMonthKn = DL_KN_MONTHS[nowDate.getMonth()];
  const liveYear = String(nowDate.getFullYear());
  const rawHours24 = nowDate.getHours();
  const liveMinutes = String(nowDate.getMinutes()).padStart(2, "0");
  const liveTime24 = `${String(rawHours24).padStart(2, "0")}:${liveMinutes}`;
  const liveTime12 = `${rawHours24 % 12 || 12}:${liveMinutes} ${
    rawHours24 >= 12 ? "PM" : "AM"
  }`;

  const slotKey = req.slotKey;
  const slotUploads: CustomMediaItem[] = slotKey
    ? customMediaMap[slotKey] || []
    : [];
  const isDefaultHidden = slotKey ? Boolean(hiddenDefaultSlots[slotKey]) : false;
  const totalUploadedCount = Object.values(customMediaMap).reduce(
    (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
    0
  );

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim() || isVerifying) return;
    setIsVerifying(true);
    setAuthError("");
    try {
      const result = await unlockAdminMedia(
        passwordInput,
        "",
        openedDate.getTime()
      );
      if (result.ok) {
        setPasswordInput("");
        await fetchCustomMediaMap().catch(() => {});
      } else {
        setAuthError(
          result.error ||
            "ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password."
        );
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleFilesSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = "";
    if (!files.length || !slotKey) return;
    setIsBusy(true);
    setUploadError("");
    setUploadStatus("");
    let added = 0;
    try {
      for (const file of files) {
        const res = await uploadCustomMediaImage({
          slotKey,
          file,
          caption: captionInput,
        });
        if (!res.ok) {
          setUploadError(res.error || "Failed to upload media");
          break;
        }
        added++;
      }
      if (added > 0) {
        setCaptionInput("");
        setUploadStatus(
          `${added} ಚಿತ್ರ/ವಿಡಿಯೋವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸರ್ವರ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ! ಎಲ್ಲಾ ಸಾಧನಗಳಲ್ಲಿಯೂ ಕಾಣಿಸುತ್ತದೆ. / Saved ${added} item(s) permanently across all devices.`
        );
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleRemoveImage = async (targetSlotKey: string, imageId: string) => {
    setIsBusy(true);
    setUploadError("");
    setUploadStatus("");
    try {
      const res = await deleteCustomMediaImage({
        slotKey: targetSlotKey,
        imageId,
      });
      if (!res.ok) {
        setUploadError(res.error || "Failed to delete media");
      } else {
        setUploadStatus(
          "ಚಿತ್ರ/ವಿಡಿಯೋವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ / Media removed from webpage."
        );
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleToggleDefaultVisibility = async (
    targetSlotKey: string,
    nextHidden: boolean
  ) => {
    setIsBusy(true);
    setUploadError("");
    setUploadStatus("");
    try {
      const res = await setDefaultSlotHidden({
        slotKey: targetSlotKey,
        hidden: nextHidden,
      });
      if (!res.ok) {
        setUploadError(res.error || "Failed to update default image visibility");
      } else {
        setUploadStatus(
          nextHidden
            ? "ಈ ಜಾಗದ ಮೂಲ ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ / Built-in image hidden for this slot."
            : "ಮೂಲ ಚಿತ್ರವನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ / Built-in default image restored."
        );
      }
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin Sacred Image & Video Manager"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={closeCustomMediaAdminModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-xl w-full p-5 sm:p-7 shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DAC6] dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#9A3412]/10 dark:bg-amber-500/10 text-[#9A3412] dark:text-amber-400 flex items-center justify-center shrink-0">
              {isUnlocked ? (
                <Unlock className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
                {isUnlocked
                  ? "ಚಿತ್ರ/ವಿಡಿಯೋ ನಿರ್ವಹಣೆ · Direct Slot Upload & Removal"
                  : "ಅಡ್ಮಿನ್ ಪಾಸ್‌ವರ್ಡ್ · Unlock Media Upload & Removal"}
              </h2>
              {req.slotLabel && (
                <p className="text-xs text-[#9A3412] dark:text-amber-400 font-medium mt-0.5">
                  ಗುರಿ / Saving directly to: {req.slotLabel}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={closeCustomMediaAdminModal}
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isUnlocked ? (
          <form onSubmit={handleUnlockSubmit} className="pt-5 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-stone-200/80 dark:bg-stone-800 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-[#9A2B1E] dark:text-amber-400" />
            </div>

            <div className="rounded-xl border border-amber-500/40 bg-[#140E0B] text-white p-3.5 shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                  <div className="text-[10px] uppercase text-amber-400/80">ದಿನಾಂಕ / Day</div>
                  <div className="text-sm font-mono font-bold text-amber-200 mt-0.5">
                    {liveDayNumber}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                  <div className="text-[10px] uppercase text-amber-400/80">ವಾರ / Weekday</div>
                  <div className="text-sm font-bold text-amber-200 mt-0.5">
                    {liveWeekdayEn}
                  </div>
                  <div className="text-[10px] text-stone-300">{liveWeekdayKn}</div>
                </div>
                <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                  <div className="text-[10px] uppercase text-amber-400/80">ಮಾಸ / Month</div>
                  <div className="text-sm font-bold text-amber-200 mt-0.5">
                    {liveMonthEn}
                  </div>
                  <div className="text-[10px] text-stone-300">{liveMonthKn}</div>
                </div>
                <div className="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                  <div className="text-[10px] uppercase text-amber-400/80">ವರ್ಷ / Year</div>
                  <div className="text-sm font-mono font-bold text-amber-200 mt-0.5">
                    {liveYear}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 p-2 rounded-lg bg-[#1F1611] border border-amber-500/20">
                  <div className="text-[10px] uppercase text-amber-400/80">ಸಮಯ / Time</div>
                  <div className="text-sm font-mono font-bold text-amber-300 mt-0.5">
                    {liveTime24}
                  </div>
                  <div className="text-[10px] font-mono text-stone-300">{liveTime12}</div>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              ಯಾವುದೇ ಟ್ಯಾಬ್ ಅಥವಾ ಶ್ಲೋಕಕ್ಕೆ ಹೊಸ ಚಿತ್ರಗಳು/ವಿಡಿಯೋಗಳನ್ನು ಸೇರಿಸಲು ಅಥವಾ ತೆಗೆದುಹಾಕಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.
              <br />
              Enter password to enable adding or removing images &amp; animations on this slot.
            </p>

            <div>
              <input
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Enter Password..."
                className="w-full px-4 py-3 text-center text-base font-mono tracking-widest rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A2B1E]"
              />
              {authError && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400 mt-2">
                  {authError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={closeCustomMediaAdminModal}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isVerifying}
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7D2218] text-white transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center gap-1.5"
              >
                {isVerifying && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>ಅನ್‌ಲಾಕ್ ಮಾಡಿ (Unlock Editing)</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-xs">
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                🔓 ಅಡ್ಮಿನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ · Admin Mode Active ({totalUploadedCount} custom items saved)
              </span>
              <button
                type="button"
                onClick={() => {
                  lockAdminMedia();
                  closeCustomMediaAdminModal();
                }}
                className="px-2.5 py-1 rounded-lg bg-stone-800 text-white hover:bg-stone-700 font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <Lock className="w-3 h-3" />
                <span>Lock Now</span>
              </button>
            </div>

            {slotKey && (
              <div className="space-y-3 p-4 rounded-xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                <div className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  ಈ ಸ್ಥಳಕ್ಕೆ ನೇರವಾಗಿ ಚಿತ್ರ ಅಥವಾ ವಿಡಿಯೋ/ಅನಿಮೇಷನ್ ಸೇರಿಸಿ · Upload Images or Videos (.mp4 / .webm):
                </div>
                <input
                  type="text"
                  value={captionInput}
                  onChange={(e) => setCaptionInput(e.target.value)}
                  placeholder="ಚಿತ್ರದ ಶೀರ್ಷಿಕೆ / Optional Caption (e.g. Sanctum Darshan)"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm"
                  multiple
                  onChange={handleFilesSelected}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isBusy ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ImagePlus className="w-4 h-4" />
                  )}
                  <span>
                    ಚಿತ್ರ / ವಿಡಿಯೋ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಉಳಿಸಿ (Choose &amp; Save directly here)
                  </span>
                </button>

                {/* Built-in Default Image Removal / Restore Option */}
                <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-stone-600 dark:text-stone-400">
                    {isDefaultHidden
                      ? "ಮೂಲ ಚಿತ್ರವನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ (Built-in image hidden)"
                      : "ಸರಿಯಾಗಿ ಬರದ ಮೂಲ ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಬಹುದು (Built-in image shown)"}
                  </span>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() =>
                      handleToggleDefaultVisibility(slotKey, !isDefaultHidden)
                    }
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                      isDefaultHidden
                        ? "bg-amber-600 hover:bg-amber-700 text-white"
                        : "bg-red-900/85 hover:bg-red-700 text-white"
                    }`}
                  >
                    {isDefaultHidden ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>ಮೂಲ ಚಿತ್ರ ಮರುಸ್ಥಾಪಿಸಿ (Restore Default)</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>ಮೂಲ ಚಿತ್ರ ತೆಗೆಯಿರಿ (Remove Default)</span>
                      </>
                    )}
                  </button>
                </div>

                {uploadStatus && (
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {uploadStatus}
                  </p>
                )}
                {uploadError && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">
                    {uploadError}
                  </p>
                )}

                {slotUploads.length > 0 && (
                  <div className="pt-2 border-t border-stone-200 dark:border-stone-800 space-y-2">
                    <div className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                      ಸೇರಿಸಲಾದ ಚಿತ್ರಗಳು ಮತ್ತು ವಿಡಿಯೋಗಳು / Added Media ({slotUploads.length}):
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {slotUploads.map((item, itemIdx) => {
                        const isItemVideo = isVideoMediaSrc(item.url);
                        return (
                          <div
                            key={item.id}
                            className="rounded-lg border border-stone-300 dark:border-stone-700 bg-[#140E0B] overflow-hidden flex flex-col"
                          >
                            <div className="h-28 flex items-center justify-center p-1.5">
                              {isItemVideo ? (
                                <video
                                  src={item.url}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="max-w-full max-h-full w-auto h-auto object-contain rounded"
                                />
                              ) : (
                                <img
                                  src={item.url}
                                  alt={item.caption || item.fileName}
                                  className="max-w-full max-h-full w-auto h-auto object-contain rounded"
                                />
                              )}
                            </div>
                            <div className="p-2 bg-[#1C1613] border-t border-stone-800 space-y-1.5">
                              <input
                                type="text"
                                defaultValue={item.caption || ""}
                                placeholder={isItemVideo ? "Video caption..." : "Image caption..."}
                                onBlur={async (e) => {
                                  const nextCap = e.target.value.trim();
                                  if (nextCap !== (item.caption || "")) {
                                    await updateCustomMediaCaption({
                                      slotKey,
                                      imageId: item.id,
                                      caption: nextCap,
                                    });
                                  }
                                }}
                                className="w-full px-2 py-1 text-[11px] rounded bg-stone-900 border border-stone-700 text-amber-100 placeholder:text-stone-500"
                              />
                              <div className="flex items-center justify-between gap-1">
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={isBusy || itemIdx === 0}
                                    onClick={async () => {
                                      setIsBusy(true);
                                      try {
                                        await reorderCustomMediaImage({
                                          slotKey,
                                          imageId: item.id,
                                          direction: "left",
                                        });
                                      } finally {
                                        setIsBusy(false);
                                      }
                                    }}
                                    className="px-1.5 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 disabled:opacity-35 cursor-pointer text-[11px]"
                                    title="Move Left / Earlier"
                                  >
                                    ←
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy || itemIdx === slotUploads.length - 1}
                                    onClick={async () => {
                                      setIsBusy(true);
                                      try {
                                        await reorderCustomMediaImage({
                                          slotKey,
                                          imageId: item.id,
                                          direction: "right",
                                        });
                                      } finally {
                                        setIsBusy(false);
                                      }
                                    }}
                                    className="px-1.5 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 disabled:opacity-35 cursor-pointer text-[11px]"
                                    title="Move Right / Later"
                                  >
                                    →
                                  </button>
                                  <span className="text-[10px] text-stone-400 font-mono ml-1">
                                    #{itemIdx + 1}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleRemoveImage(slotKey, item.id)}
                                  className="px-2 py-0.5 rounded bg-red-900/80 hover:bg-red-700 text-white cursor-pointer text-[10px] inline-flex items-center gap-1"
                                  title="ತೆಗೆದುಹಾಕಿ / Remove"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export interface BuiltInCarouselSlide {
  src: string;
  alt: string;
  titleKn: string;
  subtitleKn?: string;
}

export const SacredMediaCarouselSlot: React.FC<{
  slotKey: string;
  slotLabel: string;
  variant?: "hero" | "stanza";
  defaultCaptionKn?: string;
  hasBuiltInDefault?: boolean;
  hideEmptyShell?: boolean;
  builtInSlides?: BuiltInCarouselSlide[];
  children?: React.ReactNode;
}> = ({
  slotKey,
  slotLabel,
  variant = "stanza",
  defaultCaptionKn,
  hasBuiltInDefault = true,
  hideEmptyShell = false,
  builtInSlides,
  children,
}) => {
  const { customMediaMap, hiddenDefaultSlots, isUnlocked } = useCustomMediaStore();
  const customSlides: CustomMediaItem[] = customMediaMap[slotKey] || [];
  const isDefaultHidden =
    !hasBuiltInDefault ||
    (Boolean(hiddenDefaultSlots[slotKey]) &&
      !(slotKey.startsWith("sankalpa-mantra__stanza__") && customSlides.length === 0));
  const hasDefaultSlide = hasBuiltInDefault && !isDefaultHidden;
  const builtInCount = hasDefaultSlide
    ? builtInSlides && builtInSlides.length > 0
      ? builtInSlides.length
      : 1
    : 0;
  const totalSlides = builtInCount + customSlides.length;
  const [slideIdx, setSlideIdx] = useState(0);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [captionDraft, setCaptionDraft] = useState("");
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setSlideIdx(0);
    setIsEditingCaption(false);
  }, [slotKey]);

  useEffect(() => {
    if (totalSlides > 0 && slideIdx >= totalSlides) {
      setSlideIdx(totalSlides - 1);
    } else if (totalSlides === 0 && slideIdx !== 0) {
      setSlideIdx(0);
    }
    setIsEditingCaption(false);
  }, [totalSlides, slideIdx]);

  const isViewingDefault = hasDefaultSlide && slideIdx < builtInCount;
  const activeBuiltInSlide =
    isViewingDefault && builtInSlides && builtInSlides.length > 0
      ? builtInSlides[slideIdx] || builtInSlides[0]
      : null;
  const activeCustomIdx =
    totalSlides > 0 && !isViewingDefault ? slideIdx - builtInCount : -1;
  const activeCustom =
    activeCustomIdx >= 0 ? customSlides[activeCustomIdx] || null : null;
  const customImgRef = useRef<HTMLImageElement | null>(null);
  const customVideoRef = useRef<HTMLVideoElement | null>(null);
  const isCustomVideo = Boolean(activeCustom && isVideoMediaSrc(activeCustom.url));
  const crispCustomSrc = useCrispSacredImage(
    activeCustom && !isCustomVideo ? activeCustom.url : ""
  );

  // If this optional header banner has no images and user is in public mode, hide it completely
  if (hideEmptyShell && totalSlides === 0 && !isUnlocked) {
    return null;
  }

  const stepSlide = (delta: number) => {
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev + delta + totalSlides) % totalSlides);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    stepSlide(-1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    stepSlide(1);
  };

  const handleDeleteCurrent = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeCustom || isRemoving) return;
    setIsRemoving(true);
    try {
      await deleteCustomMediaImage({ slotKey, imageId: activeCustom.id });
    } finally {
      setIsRemoving(false);
    }
  };

  const handleReorderCurrent = async (
    e: React.MouseEvent,
    direction: "left" | "right"
  ) => {
    e.stopPropagation();
    if (!activeCustom || isRemoving) return;
    setIsRemoving(true);
    try {
      const res = await reorderCustomMediaImage({
        slotKey,
        imageId: activeCustom.id,
        direction,
      });
      if (res.ok) {
        const delta = direction === "left" ? -1 : 1;
        const nextIdx = activeCustomIdx + delta;
        if (nextIdx >= 0 && nextIdx < customSlides.length) {
          setSlideIdx((hasDefaultSlide ? 1 : 0) + nextIdx);
        }
      }
    } finally {
      setIsRemoving(false);
    }
  };

  const handleSaveInlineCaption = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeCustom || isRemoving) return;
    setIsRemoving(true);
    try {
      const res = await updateCustomMediaCaption({
        slotKey,
        imageId: activeCustom.id,
        caption: captionDraft,
      });
      if (res.ok) {
        setIsEditingCaption(false);
      }
    } finally {
      setIsRemoving(false);
    }
  };

  const handleToggleDefaultHidden = async (
    e: React.MouseEvent,
    nextHidden: boolean
  ) => {
    e.stopPropagation();
    if (isRemoving) return;
    setIsRemoving(true);
    try {
      await setDefaultSlotHidden({ slotKey, hidden: nextHidden });
    } finally {
      setIsRemoving(false);
    }
  };

  const customZoomSlides: ZoomCarouselSlide[] = customSlides.map((c) => ({
    src: c.url,
    title: c.caption || slotLabel,
    subtitle: defaultCaptionKn || slotLabel,
  }));

  const showBottomStrip = totalSlides > 1 || isUnlocked;

  return (
    <div
      tabIndex={totalSlides > 1 ? 0 : undefined}
      onKeyDown={(e) => {
        if (totalSlides <= 1) return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepSlide(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepSlide(1);
        }
      }}
      onTouchStart={(e) => {
        if (totalSlides <= 1) return;
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (totalSlides <= 1 || touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX;
        if (typeof endX === "number") {
          const dx = endX - touchStartXRef.current;
          if (Math.abs(dx) > 45) {
            stepSlide(dx < 0 ? 1 : -1);
          }
        }
        touchStartXRef.current = null;
      }}
      className="relative w-full bg-[#140E0B] focus:outline-none"
    >
      {/* Active Slide Content */}
      {totalSlides === 0 ? (
        isUnlocked ? (
          <div className="w-full py-6 px-4 flex flex-col items-center justify-center text-center gap-2.5 bg-[#140E0B] text-stone-300 border border-dashed border-amber-500/35 rounded-xl">
            <p className="text-xs font-semibold text-amber-200">
              {hasBuiltInDefault
                ? "ಮೂಲ ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ · Built-in image hidden for this slot"
                : `${slotLabel} · No header images added yet`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openCustomMediaAdminModal(slotKey, slotLabel);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>+ Add Image</span>
              </button>
              {hasBuiltInDefault && (
                <button
                  type="button"
                  disabled={isRemoving}
                  onClick={(e) => handleToggleDefaultHidden(e, false)}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-200 border border-amber-500/35 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Default</span>
                </button>
              )}
            </div>
          </div>
        ) : null
      ) : isViewingDefault && activeBuiltInSlide ? (
        <div className="w-full bg-[#140E0B] text-white overflow-hidden transition-opacity duration-200">
          <div className="w-full relative flex items-center justify-center px-3 py-3 overflow-hidden">
            <div
              className={`w-full ${
                variant === "hero"
                  ? "h-[260px] sm:h-[340px] lg:h-[420px]"
                  : "h-[230px] sm:h-[300px]"
              } flex items-center justify-center overflow-hidden`}
            >
              <img
                src={activeBuiltInSlide.src}
                alt={activeBuiltInSlide.alt}
                referrerPolicy="no-referrer"
                decoding="async"
                style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
                onClick={() => {
                  const allZoomSlides: ZoomCarouselSlide[] = [
                    ...(builtInSlides || []).map((b) => ({
                      src: b.src,
                      title: b.titleKn,
                      subtitle: b.subtitleKn || slotLabel,
                    })),
                    ...customZoomSlides,
                  ];
                  openFullPageImageZoom(
                    activeBuiltInSlide.src,
                    activeBuiltInSlide.titleKn,
                    activeBuiltInSlide.subtitleKn || slotLabel,
                    undefined,
                    null,
                    allZoomSlides.length > 1 ? allZoomSlides : undefined,
                    slideIdx
                  );
                }}
                className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded cursor-zoom-in"
              />
            </div>
          </div>
          {(activeBuiltInSlide.titleKn || activeBuiltInSlide.subtitleKn) && (
            <div className="px-4 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
              <div className="text-xs font-semibold text-amber-200 font-serif-sacred">
                {activeBuiltInSlide.titleKn}
              </div>
              {activeBuiltInSlide.subtitleKn && (
                <div className="text-[11px] text-stone-300 mt-0.5">
                  {activeBuiltInSlide.subtitleKn}
                </div>
              )}
            </div>
          )}
        </div>
      ) : isViewingDefault || !activeCustom ? (
        <div className="transition-opacity duration-200">{children}</div>
      ) : (
        <div className="w-full bg-[#140E0B] text-white overflow-hidden transition-opacity duration-200">
          <div className="w-full relative flex items-center justify-center px-3 py-3 overflow-hidden">
            <div
              className={`w-full ${
                variant === "hero"
                  ? "h-[260px] sm:h-[340px] lg:h-[420px]"
                  : "h-[230px] sm:h-[300px]"
              } flex items-center justify-center overflow-hidden`}
            >
              {isCustomVideo ? (
                <SacredAutoPlayVideo
                  onVideoNode={(node) => {
                    customVideoRef.current = node;
                  }}
                  src={activeCustom.url}
                  poster={getVideoPosterSrc(activeCustom.url)}
                  title={activeCustom.caption || slotLabel}
                  className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded"
                />
              ) : (
                <img
                  ref={customImgRef}
                  src={crispCustomSrc || activeCustom.url}
                  alt={activeCustom.caption || slotLabel}
                  decoding="async"
                  style={{ imageRendering: "high-quality" as React.CSSProperties["imageRendering"] }}
                  onClick={() =>
                    openFullPageImageZoom(
                      crispCustomSrc || activeCustom.url,
                      activeCustom.caption || slotLabel,
                      defaultCaptionKn || slotLabel,
                      undefined,
                      customImgRef.current,
                      customZoomSlides.length > 1 ? customZoomSlides : undefined,
                      activeCustomIdx >= 0 ? activeCustomIdx : 0
                    )
                  }
                  className="max-w-full max-h-full w-auto h-auto object-contain mx-auto block rounded cursor-zoom-in"
                />
              )}
            </div>

            <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openFullPageImageZoom(
                    isCustomVideo
                      ? activeCustom.url
                      : crispCustomSrc || activeCustom.url,
                    activeCustom.caption || slotLabel,
                    defaultCaptionKn || slotLabel,
                    undefined,
                    isCustomVideo ? customVideoRef.current : customImgRef.current,
                    customZoomSlides.length > 1 ? customZoomSlides : undefined,
                    activeCustomIdx >= 0 ? activeCustomIdx : 0
                  );
                }}
                title="Enlarge Image"
                className="inline-flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-semibold backdrop-blur-xs transition cursor-pointer bg-black/75 hover:bg-black/95 text-amber-200 border-amber-500/40"
              >
                <ZoomIn className="w-3 h-3" />
                <span className="hidden sm:inline">Zoom</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  requestProtectedImageDownload(
                    activeCustom.url,
                    activeCustom.caption || slotLabel
                  );
                }}
                title="Password-Protected 4K UHD Download"
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border border-amber-400/50 text-[10px] font-semibold backdrop-blur-xs transition cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>4K</span>
              </button>
            </div>
          </div>

          {activeCustom.caption && !isEditingCaption && (
            <div className="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <p className="text-xs text-amber-200 font-medium">
                {activeCustom.caption}
              </p>
            </div>
          )}

          {isUnlocked && activeCustom && isEditingCaption && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="px-3 py-2 bg-[#1C1613] border-t border-amber-500/30 flex items-center gap-2"
            >
              <input
                type="text"
                value={captionDraft}
                onChange={(e) => setCaptionDraft(e.target.value)}
                placeholder="Enter caption..."
                className="flex-1 min-w-0 px-2.5 py-1 text-xs rounded bg-stone-900 border border-amber-500/40 text-amber-100"
              />
              <button
                type="button"
                disabled={isRemoving}
                onClick={handleSaveInlineCaption}
                className="px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3 h-3" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditingCaption(false)}
                className="px-2 py-1 rounded bg-stone-700 hover:bg-stone-600 text-stone-200 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Multi-Media Carousel Controls (ONLY shown when 2+ slides exist) */}
      {totalSlides > 1 && (
        <>
          <div className="absolute top-3 left-3 z-20 px-2 py-0.5 rounded-md bg-black/75 border border-amber-500/40 text-[10px] font-mono font-bold text-amber-200 backdrop-blur-xs">
            {slideIdx + 1} / {totalSlides}
          </div>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/45 flex items-center justify-center shadow-md cursor-pointer transition-colors text-base font-bold"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/45 flex items-center justify-center shadow-md cursor-pointer transition-colors text-base font-bold"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      )}

      {/* Bottom Strip: Dots (only when 2+ slides) + STRICT Admin-Only Controls (completely hidden in public view) */}
      {showBottomStrip && (
        <div className="bg-[#120C09] border-t border-amber-500/20 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 flex-wrap">
            {totalSlides > 1 && (
              <>
                {Array.from({ length: totalSlides }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIdx(i);
                    }}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === slideIdx
                        ? "w-5 bg-amber-400"
                        : "w-2 bg-stone-600 hover:bg-amber-300/70"
                    }`}
                  />
                ))}
                <span className="text-[10px] font-mono text-amber-300/90 ml-1">
                  {slideIdx + 1} / {totalSlides}
                </span>
              </>
            )}
          </div>

          {isUnlocked && (
            <div className="flex flex-wrap items-center gap-1.5 ml-auto">
              {activeCustom && (
                <>
                  <button
                    type="button"
                    disabled={isRemoving || activeCustomIdx <= 0}
                    onClick={(e) => handleReorderCurrent(e, "left")}
                    className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 border border-stone-600 text-[10px] font-semibold cursor-pointer disabled:opacity-35"
                    title="Move Left / Earlier"
                  >
                    ← Move
                  </button>
                  <button
                    type="button"
                    disabled={isRemoving || activeCustomIdx >= customSlides.length - 1}
                    onClick={(e) => handleReorderCurrent(e, "right")}
                    className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 border border-stone-600 text-[10px] font-semibold cursor-pointer disabled:opacity-35"
                    title="Move Right / Later"
                  >
                    Move →
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCaptionDraft(activeCustom.caption || "");
                      setIsEditingCaption(true);
                    }}
                    className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 border border-stone-600 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    title="Edit Caption"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Caption</span>
                  </button>
                  <button
                    type="button"
                    disabled={isRemoving}
                    onClick={handleDeleteCurrent}
                    className="px-2 py-0.5 rounded bg-red-900/85 hover:bg-red-700 text-white border border-red-400/40 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                    title="Remove Image"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </>
              )}
              {hasBuiltInDefault && hasDefaultSlide && isViewingDefault && (
                <button
                  type="button"
                  disabled={isRemoving}
                  onClick={(e) => handleToggleDefaultHidden(e, true)}
                  className="px-2 py-0.5 rounded bg-red-900/80 hover:bg-red-700 text-white border border-red-400/40 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  title="Hide built-in default image"
                >
                  <EyeOff className="w-3 h-3" />
                  <span>Hide Default</span>
                </button>
              )}
              {hasBuiltInDefault && isDefaultHidden && totalSlides > 0 && (
                <button
                  type="button"
                  disabled={isRemoving}
                  onClick={(e) => handleToggleDefaultHidden(e, false)}
                  className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 border border-amber-500/35 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  title="Restore built-in default image"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restore Default</span>
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openCustomMediaAdminModal(slotKey, slotLabel);
                }}
                className="px-2 py-0.5 rounded bg-[#9A3412] hover:bg-[#7C2D12] text-white border border-amber-400/50 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                title="Add / manage images for this slot"
              >
                <ImagePlus className="w-3 h-3" />
                <span>+ Add Image</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

