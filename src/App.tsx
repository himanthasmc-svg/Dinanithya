import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Languages,
  BookOpen,
  Sparkles,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Lock,
  Unlock,
} from "lucide-react";
import {
  DEITY_VISUALS,
  DeityCategory,
  INITIAL_MANTRAS,
  MantraItem,
  MantraStanza,
} from "./data/mantrasData";
import {
  DEVANAGARI_LANGS,
  SUPPORTED_LANGUAGES,
  SupportedLanguageCode,
  transliterateFromKannada,
} from "./utils/indicTransliterator";
import { HcmmCodeVaultModal } from "./components/HcmmCodeVaultModal";
import {
  PanchaBrahmaHeroOverview,
  DashaMahavidyaHeroOverview,
  DashaMahavidyaBelowStanzaVisual,
  AshtabhairavaHeroOverview,
  DwadashaLingaHeroOverview,
  DwadashaGaneshaHeroOverview,
  TrideviHeroOverview,
  JapaMantraAboveStanzaVisual,
  StanzaRightVisual,
  SacredHeroImageCard,
  SacredImageZoomModal,
  SacredMediaCarouselSlot,
  CustomMediaAdminModal,
  openCustomMediaAdminModal,
  resolveMantraDeityImage,
} from "./components/StanzaVisualCard";
import { SankalpaGeneratorSection } from "./components/SankalpaGeneratorSection";
import { SacredPilgrimageMap, PilgrimageMapsProvider } from "./components/SacredPilgrimageMap";
import { getVideoPosterSrc } from "./utils/stanzaImageDownload";
import {
  customMediaSlotKey,
  fetchCustomMediaMap,
  setCustomMediaStateSnapshot,
  useCustomMediaStore,
} from "./utils/customMediaApi";
import { HIMANTH_LOGO_DATA_URI } from "./data/himanthLogoBase64";

const STORAGE_KEY = "nitya_pathana_custom_mantras_v2";

const STOTRA_HEADER_THEMES = [
  "border-rose-300 dark:border-rose-700/70 bg-gradient-to-r from-rose-50 via-amber-50/80 to-rose-50 dark:from-rose-950/60 dark:via-stone-900 dark:to-rose-950/60 text-rose-900 dark:text-rose-200",
  "border-indigo-300 dark:border-indigo-700/70 bg-gradient-to-r from-indigo-50 via-sky-50/80 to-indigo-50 dark:from-indigo-950/60 dark:via-stone-900 dark:to-indigo-950/60 text-indigo-900 dark:text-indigo-200",
  "border-amber-400 dark:border-amber-600/70 bg-gradient-to-r from-amber-50 via-orange-50/80 to-amber-50 dark:from-amber-950/60 dark:via-stone-900 dark:to-amber-950/60 text-amber-950 dark:text-amber-200",
  "border-emerald-300 dark:border-emerald-700/70 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-emerald-50 dark:from-emerald-950/60 dark:via-stone-900 dark:to-emerald-950/60 text-emerald-950 dark:text-emerald-200",
  "border-purple-300 dark:border-purple-700/70 bg-gradient-to-r from-purple-50 via-fuchsia-50/80 to-purple-50 dark:from-purple-950/60 dark:via-stone-900 dark:to-purple-950/60 text-purple-950 dark:text-purple-200",
];

function getMantraSectionBreakLabel(
  mantraId: string,
  stanzaIndex: number,
  verseKn?: string
): string | null {
  if (mantraId === "nyasa-avahana-mantra") {
    const headings = [
      "ಅ. ದಿಗ್ನ್ಯಾಸಃ · Dignyasa",
      "ಆ. ಋಷ್ಯಾದಿ ನ್ಯಾಸಃ · Rishyadi Nyasa",
      "ಇ. ಕರ ನ್ಯಾಸಃ · Kara Nyasa",
      "ಈ. ಅಂಗ ನ್ಯಾಸಃ · Anga Nyasa",
      "ಉ. ಆವಾಹನ ಮಂತ್ರಃ · Avahana Mantra",
    ];
    return headings[stanzaIndex] || null;
  }
  if (mantraId === "all-deity-gayatri-mantras") {
    const gayatris = [
      "೧. ಗಣಪತಿ ಗಾಯತ್ರಿ · Ganapathi Gayatri",
      "೨. ರುದ್ರ ಗಾಯತ್ರಿ · Rudra Gayatri",
      "೩. ಪಾರ್ವತಿ ಗಾಯತ್ರಿ · Parvati Gayatri",
      "೪. ದುರ್ಗಾ ಗಾಯತ್ರಿ · Durga Gayatri",
      "೫. ದೇವೀ ಗಾಯತ್ರಿ · Devi Gayatri",
      "೬. ಲಕ್ಷ್ಮೀ ಗಾಯತ್ರಿ · Lakshmi Gayatri",
      "೭. ನಾರಾಯಣ ಗಾಯತ್ರಿ · Narayana Gayatri",
      "೮. ಬ್ರಹ್ಮ ಗಾಯತ್ರಿ (೧) · Brahma Gayatri (1)",
      "೯. ಬ್ರಹ್ಮ ಗಾಯತ್ರಿ (೨) · Brahma Gayatri (2)",
      "೧೦. ಸರಸ್ವತಿ ಗಾಯತ್ರಿ (೧) · Saraswati Gayatri (1)",
      "೧೧. ಸರಸ್ವತಿ ಗಾಯತ್ರಿ (೨) · Saraswati Gayatri (2)",
      "೧೨. ಚಂದ್ರ ಗಾಯತ್ರಿ · Chandra Gayatri",
      "೧೩. ಅಂಬಿಕಾ (ಪಾರ್ವತಿ) ಗಾಯತ್ರಿ · Ambika (Parvati) Gayatri",
    ];
    return gayatris[stanzaIndex] || null;
  }
  if (mantraId === "naivedya-mantra") {
    const naivedyas = [
      "೧. ಮೂಲ ನೈವೇದ್ಯ ಮತ್ತು ಪ್ರಾಣಾಹುತಿ ಮಂತ್ರ · Moola Naivedya & Pranahuti Mantra",
      "೨. ಶಿವ ಮಹಾನೈವೇದ್ಯ ಮಂತ್ರ · Shiva Maha Naivedya Mantra",
      "೩. ಶಕ್ತಿ / ದೇವೀ ನೈವೇದ್ಯ ಮಂತ್ರ · Shakti / Devi Naivedya Mantra",
      "೪. ಶ್ರೀ ವಿಷ್ಣು ನೈವೇದ್ಯ ಮಂತ್ರ · Sri Vishnu Naivedya Mantra",
      "೫. ಉತ್ತರಾಪೋಶನ ಮತ್ತು ತಾಂಬೂಲ ಮಂತ್ರ · Uttaraposhana & Tambula Mantra",
    ];
    return naivedyas[stanzaIndex] || null;
  }
  if (mantraId === "navagraha-gayatri-stotram") {
    const navagrahas = [
      "೧. ಸೂರ್ಯ ಗಾಯತ್ರಿ · Surya Gayatri",
      "೨. ಚಂದ್ರ ಗಾಯತ್ರಿ · Chandra Gayatri",
      "೩. ಕುಜ (ಮಂಗಳ) ಗಾಯತ್ರಿ · Kuja (Mangala) Gayatri",
      "೪. ಬುಧ ಗಾಯತ್ರಿ · Budha Gayatri",
      "೫. ಗುರು (ಬೃಹಸ್ಪತಿ) ಗಾಯತ್ರಿ · Guru (Brihaspati) Gayatri",
      "೬. ಶುಕ್ರ ಗಾಯತ್ರಿ · Shukra Gayatri",
      "೭. ಶನಿ ಗಾಯತ್ರಿ · Shani Gayatri",
      "೮. ರಾಹು ಗಾಯತ್ರಿ · Rahu Gayatri",
      "೯. ಕೇತು ಗಾಯತ್ರಿ · Ketu Gayatri",
    ];
    return navagrahas[stanzaIndex] || null;
  }
  if (mantraId === "japa-mantras") {
    const japas = [
      "೧. ಶ್ರೀ ಸದಾಶಿವ ಪಂಚಾಕ್ಷರೀ ಮಂತ್ರ · Sri Sadashiva Panchakshari Mantra",
      "೨. ಶ್ರೀ ರುದ್ರ ಗಾಯತ್ರಿ · Sri Rudra Gayatri",
      "೩. ನವಾರ್ಣ ಚಾಮುಂಡೇಶ್ವರೀ ಮಂತ್ರ · Navarna Chamundeshwari Mantra",
      "೪. ಶ್ರೀ ಪ್ರತ್ಯಂಗಿರಾ ಗಾಯತ್ರಿ · Sri Pratyangira Gayatri",
      "೫. ಶ್ರೀ ವರ್ಧನೀ ದೇವೀ ಮಂತ್ರ · Sri Vardhani Devi Mantra",
      "೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರಿ · Sri Mahalakshmi Gayatri",
      "೭. ಶ್ರೀ ನಾರಾಯಣ ಗಾಯತ್ರಿ · Sri Narayana Gayatri",
      "೮. ಶ್ರೀ ಭೈರವ ಬೀಜ ಮಂತ್ರ · Sri Bhairava Bija Mantra",
      "೯. ಶ್ರೀ ಶನೈಶ್ಚರ ಬೀಜ ಮಂತ್ರ · Sri Shanaishchara Bija Mantra",
      "೧೦. ಶ್ರೀ ರುದ್ರಾತ್ಮಕ ಹನುಮತ್ ಮಂತ್ರ · Sri Rudratmaka Hanumat Mantra",
      "೧೧. ಶ್ರೀ ಮಹಾಕಾಲ ಭೈರವ ಮಂತ್ರ · Sri Mahakala Bhairava Mantra",
    ];
    return japas[stanzaIndex] || null;
  }
  if (mantraId === "daily-morning-to-evening-mantras") {
    if (stanzaIndex === 0) {
      return "ಪ್ರಾತಸ್ಸ್ಮರಣಸ್ತೋತ್ರಮ್ (ಶ್ರೀ ಆದಿ ಶಂಕರಾಚಾರ್ಯ ವಿರಚಿತ) · Pratah Smarana Stotram";
    }
    if (stanzaIndex === 1 || stanzaIndex === 2) {
      return null;
    }
    const dailyHeadings: Record<number, string> = {
      3: "೪. ಪ್ರಭಾತ ಕರದರ್ಶನ ಶ್ಲೋಕ · Prabhata Karadarshana Shloka",
      4: "೫. ಭೂಮಿ ಸ್ಪರ್ಶ ಶ್ಲೋಕ · Bhumi Sparsha Shloka",
      5: "೬. ಸೂರ್ಯೋದಯ ಶ್ಲೋಕ · Suryodaya Shloka",
      6: "೭. ಸ್ನಾನ ಮಂತ್ರ · Snana Mantra",
      7: "೮. ಮಂತ್ರ ಸ್ನಾನ (ಪುಂಡರೀಕಾಕ್ಷ ಸ್ಮರಣೆ) · Mantra Snana",
      8: "೯. ಭೋಜನ ಪೂರ್ವ ಶ್ಲೋಕಗಳು · Bhojana Purva Shlokas",
      9: "೧೦. ಭೋಜನಾನಂತರ ಶ್ಲೋಕ · Bhojananantara Shloka",
      10: "೧೧. ಪ್ರದಕ್ಷಿಣೆ ಮತ್ತು ನಮಸ್ಕಾರ ಮಂತ್ರ · Pradakshina & Namaskara Mantra",
      11: "೧೨. ತೀರ್ಥ ಸೇವನೆ ಮಂತ್ರ · Tirtha Sevana Mantra",
      12: "೧೩. ಸಂಧ್ಯಾ ದೀಪ ದರ್ಶನ ಶ್ಲೋಕ · Sandhya Deepa Darshana Shloka",
    };
    return dailyHeadings[stanzaIndex] || null;
  }

  if (stanzaIndex === 0) {
    if (mantraId === "sankatanashana-ganesha-stotram") {
      return "ಶ್ರೀ ಸಂಕಟನಾಶನ ಗಣೇಶ ಸ್ತೋತ್ರಮ್ · Sankatanashana Ganesha Stotram";
    }
    if (mantraId === "traiyambaka-stotram") {
      return "ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ (ತ್ರಯಂಬಕ) ಸ್ತೋತ್ರಮ್ · Tryambaka Stotram";
    }
    if (mantraId === "tridevi-mantra") {
      return "ಶ್ರೀ ತ್ರಿದೇವೀ ಮಂತ್ರ · Sri Tridevi Mantra";
    }
    if (mantraId === "kalabhairavashtakam") {
      return "ಶ್ರೀ ಕಾಲಭೈರವಾಷ್ಟಕಮ್ · Sri Kalabhairavashtakam";
    }
    if (mantraId === "pancha-brahma-mantra") {
      return "ಶ್ರೀ ಪಂಚಬ್ರಹ್ಮ ಮಂತ್ರಗಳು · Pancha Brahma Mantras";
    }
    if (mantraId === "sri-ashtalakshmi-stotram") {
      return "ಶ್ರೀ ಅಷ್ಟಲಕ್ಷ್ಮಿ ಸ್ತೋತ್ರಮ್ · Sri Ashtalakshmi Stotram";
    }
    if (mantraId === "swarnagouri-mahagouri-stotras") {
      return "ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಅಷ್ಟೋತ್ತರ ಶತನಾಮ ಸ್ತೋತ್ರಮ್ · Swarnagouri Stotram";
    }
    if (mantraId === "dasha-mahavidya-stotra") {
      return "ಶ್ರೀ ದಶಮಹಾವಿದ್ಯಾ ದಶಶ್ಲೋಕೀ ಸ್ತೋತ್ರಮ್ · Dasha Mahavidya Stotra";
    }
    if (mantraId === "ashtabhairava-namavali") {
      return "ಶ್ರೀ ಅಷ್ಟಭೈರವ ನಾಮಾವಳಿ · Ashtabhairava Namavali";
    }
    if (mantraId === "shani-kavacham-barbarika-gayatri") {
      return "ಶ್ರೀ ಶನೈಶ್ಚರ ಕವಚಮ್ · Sri Shanaishchara Kavacham";
    }
    if (mantraId === "navarnava-siddha-kunjika-mantra") {
      return "ಶ್ರೀ ನವಾರ್ಣವ ಮಹಾಮಂತ್ರ · Sri Navarnava Mahamantra";
    }
    return null;
  }

  if (mantraId === "sankatanashana-ganesha-stotram" && stanzaIndex === 8) {
    return "ಶ್ರೀ ಗಣೇಶ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ · Ganesha Shodashanama Stotram";
  }
  if (mantraId === "traiyambaka-stotram") {
    if (stanzaIndex === 1) return "ದ್ವಾದಶ ನಾಮ ಸ್ತುತಿ · Dwadasha Nama Stuti";
    if (stanzaIndex === 2) return "ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ · Maha Mrityunjaya Mantra";
  }
  if (mantraId === "tridevi-mantra") {
    if (stanzaIndex === 4) return "ತ್ರೈಲೋಕ್ಯನಾಯಕೀ ಸ್ತೋತ್ರ · Trailokyanayaki Stotra";
    if (stanzaIndex === 6) return "ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಮಂತ್ರ · Sarvamangala Mangalyay Mantra";
  }
  if (mantraId === "swarnagouri-mahagouri-stotras") {
    if (stanzaIndex === 3) return "ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್";
    if (stanzaIndex === 6) return "ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಪ್ರಾರ್ಥನಾ ಮಂತ್ರ";
    if (stanzaIndex === 9) return "ಶ್ರೀ ಮಹಾಗೌರೀ ಸ್ತೋತ್ರಮ್ · Sri Mahagouri Stotra";
  }
  if (mantraId === "dasha-mahavidya-stotra" && stanzaIndex === 12) {
    return "ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ (ಸಂಪೂರ್ಣ ೬-ಶ್ಲೋಕ ಪಾಠ) · Second Dasha Mahavidya Stotra";
  }
  if (mantraId === "ashtabhairava-namavali") {
    if (stanzaIndex === 8) return "ಶ್ರೀ ವಿಶ್ವೇಶ್ವರ ನಮಸ್ಕಾರ ಮಂತ್ರ · Sri Vishweshwara Namaskara Mantra";
    if (stanzaIndex === 9) return "ಶ್ರೀ ಕಾಲಭೈರವ ಗಾಯತ್ರಿ ಮಂತ್ರ · Sri Kalabhairava Gayatri Mantra";
  }
  if (mantraId === "shani-kavacham-barbarika-gayatri" && stanzaIndex === 8) {
    return "ಶ್ರೀ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ (ದಶರಥ ಕೃತಂ) · Dasharatha Kritha Shani Stotram";
  }
  if (mantraId === "navarnava-siddha-kunjika-mantra" && stanzaIndex === 1) {
    return "ಶ್ರೀ ಸಿದ್ಧ ಕುಂಜಿಕಾ / ದೇವೀ ಸ್ತುತಿ ಮಂತ್ರ · Siddha Kunjika Devi Stuti";
  }
  if (verseKn && /^(?:━━|══)/.test(verseKn.trim())) {
    return "ಪ್ರತ್ಯೇಕ ಮಂತ್ರ · Separate Mantra";
  }
  return null;
}

export default function App() {
  // Load initial mantras + persisted user-added mantras
  const [mantras, setMantras] = useState<MantraItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(INITIAL_MANTRAS.map((m) => m.id));
          const customOnes = parsed.filter(
            (m: MantraItem) => !existingIds.has(m.id)
          );
          return [...INITIAL_MANTRAS, ...customOnes];
        }
      }
      return INITIAL_MANTRAS;
    } catch {
      return INITIAL_MANTRAS;
    }
  });

  // Default language is Kannada ('kn') as required
  const [selectedLang, setSelectedLang] = useState<SupportedLanguageCode>("kn");
  const [deityFilter, setDeityFilter] = useState<DeityCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeMantraId, setActiveMantraId] = useState<string>(INITIAL_MANTRAS[0].id);

  // Collapsible Overall Meaning (hidden by default, elaborates below when clicked)
  const [isMeaningExpanded, setIsMeaningExpanded] = useState<boolean>(false);

  // Stanza-level collapsible meanings: hidden by default, elaborate below each stanza when clicked
  const [expandedStanzas, setExpandedStanzas] = useState<Record<string, boolean>>({});
  const [allStanzasExpanded, setAllStanzasExpanded] = useState<boolean>(false);

  const [fontScale, setFontScale] = useState<"normal" | "large" | "xlarge">("large");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [bhavaniRecension, setBhavaniRecension] = useState<"na" | "tu">("na");

  const {
    customMediaMap,
    hiddenDefaultSlots,
    isUnlocked: isMediaAdminUnlocked,
  } = useCustomMediaStore();

  // Modals (Password-Protected Admin Modal via Header Logo)
  const [isHcmmModalOpen, setIsHcmmModalOpen] = useState<boolean>(false);

  // AI On-Demand Translation state
  const [isAiTranslatingCurrent, setIsAiTranslatingCurrent] = useState<boolean>(false);
  const [aiTranslationStatus, setAiTranslationStatus] = useState<string>("");

  // Image error fallback tracking
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Google Maps Platform Demo Key daily quota banner state
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
  }, []);

  // Load persistent server custom mantras & cross-device custom images on mount
  useEffect(() => {
    let isMounted = true;
    fetch("/api/mantras-state")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !data) return;
        if (
          (data.customMediaMap && typeof data.customMediaMap === "object") ||
          (data.hiddenDefaultSlots && typeof data.hiddenDefaultSlots === "object")
        ) {
          setCustomMediaStateSnapshot(
            data.customMediaMap || {},
            data.hiddenDefaultSlots || {}
          );
        }
        const serverCustomMantras: MantraItem[] = Array.isArray(data.customMantras)
          ? data.customMantras
          : [];
        if (serverCustomMantras.length === 0) return;
        setMantras((prev) => {
          const existingIds = new Set(prev.map((m) => m.id));
          const newFromServer = serverCustomMantras.filter((m) => !existingIds.has(m.id));
          return newFromServer.length > 0 ? [...prev, ...newFromServer] : prev;
        });
      })
      .catch(() => {
        // Fallback to localStorage if offline
      });
    fetchCustomMediaMap().catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Persist custom mantras in localStorage
  useEffect(() => {
    try {
      const initialIds = new Set(INITIAL_MANTRAS.map((m) => m.id));
      const customOnes = mantras.filter((m) => !initialIds.has(m.id));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnes));
    } catch {
      // ignore quota errors
    }
  }, [mantras]);

  // Select a mantra heading tab
  const handleSelectMantraTab = (id: string) => {
    setActiveMantraId(id);
    setIsMeaningExpanded(false);
    setAllStanzasExpanded(false);
    setAiTranslationStatus("");
  };

  // Toggle individual stanza meaning elaboration below that stanza
  const toggleStanzaMeaning = (mantraId: string, stanzaIndex: number) => {
    const key = `${mantraId}__${stanzaIndex}`;
    setExpandedStanzas((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Toggle all stanza meanings for the active mantra
  const handleToggleAllStanzas = (mantra: MantraItem) => {
    const stanzas = getStanzasForMantra(mantra);
    const nextState = !allStanzasExpanded;
    setAllStanzasExpanded(nextState);
    const updated: Record<string, boolean> = { ...expandedStanzas };
    stanzas.forEach((_, idx) => {
      updated[`${mantra.id}__${idx}`] = nextState;
    });
    setExpandedStanzas(updated);
    setIsMeaningExpanded(nextState);
  };

  // Filtered mantras for the tab navigation
  const filteredMantras = useMemo(() => {
    return mantras.filter((m) => {
      const matchesDeity = deityFilter === "all" || m.deityCategory === deityFilter;
      if (!matchesDeity) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        m.titleKn.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.titleSa.toLowerCase().includes(q) ||
        m.deitySpecificNameKn.toLowerCase().includes(q) ||
        m.deitySpecificNameEn.toLowerCase().includes(q) ||
        m.kannadaText.toLowerCase().includes(q)
      );
    });
  }, [mantras, deityFilter, searchQuery]);

  const activeMantra = useMemo(() => {
    return (
      mantras.find((m) => m.id === activeMantraId) ||
      filteredMantras[0] ||
      mantras[0]
    );
  }, [mantras, activeMantraId, filteredMantras]);

  const activeDeityMeta =
    DEITY_VISUALS[activeMantra.deityCategory] || DEITY_VISUALS.ganesha;
  const activeHeroImageUrl = resolveMantraDeityImage(
    activeMantra.id,
    activeMantra.deityCategory,
    activeMantra.customImageUrl || activeDeityMeta.imageUrl
  );

  // Helper to get title in selected language for any mantra
  const getMantraTitle = (mantra: MantraItem) => {
    if (mantra.customTranslations?.[selectedLang]?.title) {
      return mantra.customTranslations[selectedLang]!.title!;
    }
    if (selectedLang === "kn" || selectedLang === "tcy") return mantra.titleKn;
    if (DEVANAGARI_LANGS.has(selectedLang)) {
      return mantra.titleSa || transliterateFromKannada(mantra.titleKn, selectedLang);
    }
    if (selectedLang === "en") return mantra.titleEn;
    return transliterateFromKannada(mantra.titleKn, selectedLang);
  };

  // Helper to get overall meaning in selected language for any mantra
  const getMantraMeaning = (mantra: MantraItem) => {
    if (mantra.customTranslations?.[selectedLang]?.meaning) {
      return mantra.customTranslations[selectedLang]!.meaning!;
    }
    if (selectedLang === "kn" || selectedLang === "tcy") return mantra.meaningKn;
    if (selectedLang === "en") return mantra.meaningEn;
    if (DEVANAGARI_LANGS.has(selectedLang)) {
      return (
        mantra.meaningHi || transliterateFromKannada(mantra.meaningKn, selectedLang)
      );
    }
    return transliterateFromKannada(mantra.meaningKn, selectedLang);
  };

  // Helper to get stanzas array for any mantra (every mantra has stanzas with verseKn, meaningKn, meaningEn)
  const getStanzasForMantra = (mantra: MantraItem): MantraStanza[] => {
    if (mantra.stanzas && mantra.stanzas.length > 0) {
      return mantra.stanzas;
    }
    const blocks = mantra.kannadaText
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    return blocks.map((block) => ({
      verseKn: block,
      meaningKn: mantra.meaningKn,
      meaningEn: mantra.meaningEn,
    }));
  };

  // Helper to format stanza verse in selected language (supports Bhavanyashtakam ನ / ತು recension)
  const getStanzaVerseInLang = (
    stanza: MantraStanza,
    mantraId?: string,
    stanzaIndex?: number
  ) => {
    let verse = stanza.verseKn;
    if (mantraId === "bhavanyashtakam" && bhavaniRecension === "tu") {
      if (stanzaIndex === 0 || stanzaIndex === 2 || stanzaIndex === 3) {
        verse = verse
          .replace(/ಬಂಧುರ್ನ/g, "ಬಂಧುರ್ತು")
          .replace(/(^|\s)ನ(?=\s)/gm, "$1ತು");
      } else if (stanzaIndex === 5) {
        verse = verse.replace(/ನ ಜಾನಾಮಿ ಚಾನ್ಯತ್/g, "ತು ಜಾನಾಮಿ ಚಾನ್ಯತ್");
      }
    }
    if (selectedLang === "kn") return verse;
    return transliterateFromKannada(verse, selectedLang);
  };

  // Helper to format optional per-stanza heading in selected language
  const getStanzaHeadingInLang = (stanza: MantraStanza) => {
    if (!stanza.headingKn) return "";
    if (selectedLang === "kn") return stanza.headingKn;
    return transliterateFromKannada(stanza.headingKn, selectedLang);
  };

  // Helper to format stanza meaning in selected language
  const getStanzaMeaningInLang = (stanza: MantraStanza) => {
    if (selectedLang === "kn" || selectedLang === "tcy") return stanza.meaningKn;
    if (selectedLang === "en") return stanza.meaningEn;
    if (DEVANAGARI_LANGS.has(selectedLang)) {
      return (
        stanza.meaningHi || transliterateFromKannada(stanza.meaningKn, selectedLang)
      );
    }
    return transliterateFromKannada(stanza.meaningKn, selectedLang);
  };

  // Handler to add a new mantra (persists to server & localStorage)
  const handleAddMantra = async (newMantra: MantraItem) => {
    setMantras((prev) => [...prev, newMantra]);
    setActiveMantraId(newMantra.id);
    setDeityFilter("all");
    setIsMeaningExpanded(true);

    try {
      await fetch("/api/mantras-custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mantra: newMantra }),
      });
    } catch {
      // Saved in localStorage as fallback
    }
  };

  // On-demand Gemini AI translation for the current mantra into the selected language
  const handleAiTranslateActiveMantra = async () => {
    if (isAiTranslatingCurrent) return;
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang);
    if (!langObj) return;

    setIsAiTranslatingCurrent(true);
    setAiTranslationStatus(`${langObj.nativeLabel} ಭಾಷೆಗೆ ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...`);
    try {
      const response = await fetch("/api/gemini/translate-single-language", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: activeMantra.titleKn,
          kannadaText: activeMantra.kannadaText,
          kannadaMeaning: activeMantra.meaningKn,
          targetLangCode: selectedLang,
          targetLangName: `${langObj.label} (${langObj.nativeLabel})`,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Translation error");
      }

      setMantras((prev) =>
        prev.map((m) => {
          if (m.id !== activeMantra.id) return m;
          return {
            ...m,
            customTranslations: {
              ...(m.customTranslations || {}),
              [selectedLang]: {
                title: data.translatedTitle || m.titleKn,
                text: data.transliteratedMantra || m.kannadaText,
                meaning: data.translatedMeaning || m.meaningKn,
              },
            },
          };
        })
      );
      setIsMeaningExpanded(true);
      setAiTranslationStatus(`${langObj.nativeLabel} ಅನುವಾದ ಪೂರ್ಣಗೊಂಡಿದೆ!`);
    } catch {
      setAiTranslationStatus(
        "ಸ್ಥಳೀಯ ಲಿಪ್ಯಂತರಣ ಸಕ್ರಿಯವಾಗಿದೆ (Local script transliteration active)"
      );
    } finally {
      setIsAiTranslatingCurrent(false);
    }
  };

  // Previous / Next mantra navigation
  const activeIndexInFiltered = filteredMantras.findIndex(
    (m) => m.id === activeMantra.id
  );
  const handlePrevMantra = () => {
    if (activeIndexInFiltered > 0) {
      handleSelectMantraTab(filteredMantras[activeIndexInFiltered - 1].id);
    }
  };
  const handleNextMantra = () => {
    if (
      activeIndexInFiltered >= 0 &&
      activeIndexInFiltered < filteredMantras.length - 1
    ) {
      handleSelectMantraTab(filteredMantras[activeIndexInFiltered + 1].id);
    }
  };

  const fontSizeClass =
    fontScale === "normal"
      ? "verse-scale-normal"
      : fontScale === "large"
      ? "verse-scale-large"
      : "verse-scale-xlarge";

  // Renders the interactive Stanzas + Click-to-Elaborate Meaning below each Stanza + Overall Meaning
  const renderMantraStanzasAndMeaning = (
    mantra: MantraItem,
    isOverallOpen: boolean,
    onToggleOverall: () => void
  ) => {
    const stanzas = getStanzasForMantra(mantra);
    const overallMeaning = getMantraMeaning(mantra);
    const customFullScript = mantra.customTranslations?.[selectedLang]?.text;

    return (
      <div className="space-y-5">
        {/* Top Heading Meaning Banner: Clickable to Elaborate Overall Mantra Meaning Right Below */}
        <div className="rounded-xl border border-[#9A3412]/30 dark:border-amber-500/30 bg-[#FBF8F3] dark:bg-stone-800/70 overflow-hidden">
          <button
            type="button"
            onClick={onToggleOverall}
            aria-expanded={isOverallOpen}
            className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#9A3412]/5 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-[#9A3412] text-white shrink-0">
                ಮಂತ್ರದ ಸಾರಾಂಶ / Meaning
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                {getMantraTitle(mantra)} — ಸಂಪೂರ್ಣ ಭಾವಾರ್ಥ ಮತ್ತು ಫಲಶ್ರುತಿ ನೋಡಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Elaborate Meaning Below)
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-amber-400 shrink-0">
              <span>{isOverallOpen ? "ಮುಚ್ಚಿ (Hide)" : "ವಿವರಿಸಿ (Elaborate)"}</span>
              {isOverallOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </button>

          {isOverallOpen && (
            <div className="px-4 sm:px-6 py-4 border-t border-[#9A3412]/20 dark:border-stone-700 bg-white dark:bg-stone-900/90 space-y-3">
              <div className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-wrap">
                {overallMeaning}
              </div>
              {selectedLang !== "en" && (
                <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-1">
                    English Meaning & Significance:
                  </p>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap">
                    {mantra.meaningEn}
                  </p>
                </div>
              )}
              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                <div>
                  <strong className="text-stone-900 dark:text-stone-100">
                    ಫಲಶ್ರುತಿ / Benefits:
                  </strong>{" "}
                  {mantra.benefitsKn} · {mantra.benefitsEn}
                </div>
                <span className="font-mono font-semibold text-[#9A3412] dark:text-amber-400">
                  ಶಿಫಾರಸು ಜಪ: {mantra.chantCountRecommendation} ಬಾರಿ
                </span>
              </div>
            </div>
          )}
        </div>

        {/* If AI custom full script was generated for non-Kannada language, show it or show stanza-by-stanza */}
        {customFullScript && selectedLang !== "kn" && (
          <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-stone-800/50 border border-amber-200 dark:border-stone-700">
            <div className="text-xs font-semibold text-[#9A3412] dark:text-amber-400 mb-2">
              AI ಅನುವಾದಿತ ಸಂಪೂರ್ಣ ಪಠ್ಯ ({selectedLang.toUpperCase()}):
            </div>
            <div
              className={`${fontSizeClass} mantra-verse-text font-medium text-stone-900 dark:text-stone-100 whitespace-pre-wrap`}
            >
              {customFullScript}
            </div>
          </div>
        )}

        {/* Sankalpa (Puja Intention) Generator exclusively inside Tab #0 */}
        {mantra.orderNumber === 0 && <SankalpaGeneratorSection compact />}

        {/* Pancha Brahma 5-Faces of Shiva Named Overview Banner */}
        {mantra.id === "pancha-brahma-mantra" && <PanchaBrahmaHeroOverview />}

        {/* Dasha Mahavidya 10 Goddesses Complete Darshan Banner */}
        {mantra.id === "dasha-mahavidya-stotra" && <DashaMahavidyaHeroOverview />}

        {/* Ashtabhairava 8 Bhairavas Realistic Darshan Banner */}
        {mantra.id === "ashtabhairava-namavali" && <AshtabhairavaHeroOverview />}

        {/* Dwadasha Jyotirlinga 12 Sacred Lingas Realistic Darshan Banner */}
        {mantra.id === "dwadasa-linga-stotram" && <DwadashaLingaHeroOverview />}

        {/* Dwadasha Ganesha 12 Sacred Forms Realistic Darshan Banner */}
        {mantra.id === "sankatanashana-ganesha-stotram" && (
          <DwadashaGaneshaHeroOverview />
        )}

        {/* Tridevi 4 Explained Forms Realistic Darshan Banner */}
        {(mantra.id === "tridevi-mantra" ||
          mantra.id === "trimurti-sarvabhuteshu-stotram") && (
          <TrideviHeroOverview />
        )}

        {/* Bhavanyashtakam Recension Toggle (ನ / ತು পাঠಭೇದ) */}
        {mantra.id === "bhavanyashtakam" && (
          <div className="rounded-xl border border-amber-400/50 dark:border-amber-600/50 bg-amber-50/70 dark:bg-stone-800/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-200">
              <strong className="text-[#9A3412] dark:text-amber-400">
                ಪಾಠಭೇದ ಆಯ್ಕೆ / Recension Toggle:
              </strong>{" "}
              <span className="text-stone-600 dark:text-stone-300">
                ಶ್ಲೋಕ ೧, ೩, ೪, ೬ ರಲ್ಲಿ <strong>“ನ”</strong> ಅಥವಾ <strong>“ತು”</strong> ಪಾಠವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ
              </span>
            </div>
            <div className="inline-flex items-center rounded-lg border border-[#9A3412]/30 bg-white dark:bg-stone-900 p-0.5">
              <button
                type="button"
                onClick={() => setBhavaniRecension("na")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  bhavaniRecension === "na"
                    ? "bg-[#9A3412] text-white shadow-2xs"
                    : "text-stone-700 dark:text-stone-300 hover:text-[#9A3412]"
                }`}
              >
                ನ ಪಾಠ (Na)
              </button>
              <button
                type="button"
                onClick={() => setBhavaniRecension("tu")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  bhavaniRecension === "tu"
                    ? "bg-[#9A3412] text-white shadow-2xs"
                    : "text-stone-700 dark:text-stone-300 hover:text-[#9A3412]"
                }`}
              >
                ತು ಪಾಠ (Tu)
              </button>
            </div>
          </div>
        )}

        {/* Stanza-by-Stanza Interactive Cards: Click any stanza to reveal its Deity Image directly below the stanza, followed by Elaborated Meaning */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
            <span>
              {mantra.id === "sankalpa-mantra" ? (
                <>
                  ಒಟ್ಟು ಶ್ಲೋಕಗಳು / Stanzas: <strong>{stanzas.length}</strong> (ಯಾವುದೇ ಶ್ಲೋಕದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದರ ಅರ್ಥ ಶ್ಲೋಕದ ಕೆಳಗೆ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ / Click any stanza to reveal its meaning below)
                </>
              ) : (
                <>
                  ಒಟ್ಟು ಶ್ಲೋಕಗಳು / Stanzas: <strong>{stanzas.length}</strong> (ಯಾವುದೇ ಶ್ಲೋಕದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದರ ಚಿತ್ರ ಮತ್ತು ಅರ್ಥ ಶ್ಲೋಕದ ಕೆಳಗೆ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ / Click any stanza to reveal its image &amp; meaning below)
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() => handleToggleAllStanzas(mantra)}
              className="px-3 py-1 rounded-lg border border-[#9A3412]/40 text-[#9A3412] dark:text-amber-400 hover:bg-[#9A3412] hover:text-white font-semibold transition-colors cursor-pointer"
            >
              {mantra.id === "sankalpa-mantra"
                ? allStanzasExpanded
                  ? "ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮುಚ್ಚಿ (Hide All Meanings ▲)"
                  : "ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ತೋರಿಸಿ (Show All Meanings ▼)"
                : allStanzasExpanded
                ? "ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ಮುಚ್ಚಿ (Hide All Meanings & Images ▲)"
                : "ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ತೋರಿಸಿ (Show All Meanings & Images ▼)"}
            </button>
          </div>

          {(() => {
            let breakCount = 0;
            const isSankalpaTab = mantra.id === "sankalpa-mantra";
            return stanzas.map((stanza, idx) => {
              const stanzaKey = `${mantra.id}__${idx}`;
              const isStanzaOpen = !!expandedStanzas[stanzaKey];
              const showStanzaImage = isStanzaOpen || isSankalpaTab;
              const stanzaHeadingDisplayed = getStanzaHeadingInLang(stanza);
              const verseDisplayed = getStanzaVerseInLang(stanza, mantra.id, idx);
              const meaningDisplayed = getStanzaMeaningInLang(stanza);

              const sectionBreakLabel = getMantraSectionBreakLabel(
                mantra.id,
                idx,
                stanza.verseKn
              );
              const breakThemeClass = sectionBreakLabel
                ? STOTRA_HEADER_THEMES[breakCount++ % STOTRA_HEADER_THEMES.length]
                : "";

              return (
                <React.Fragment key={stanzaKey}>
                  {sectionBreakLabel && (
                    <div
                      className={
                        idx === 0
                          ? "mb-3"
                          : "mt-9 pt-6 border-t-2 border-dashed border-[#9A3412]/35 dark:border-amber-500/35"
                      }
                    >
                      <div
                        className={`w-full rounded-xl border px-4 py-2.5 sm:px-5 sm:py-3 shadow-xs flex items-center justify-center text-center ${breakThemeClass}`}
                      >
                        <h4 className="text-base sm:text-xl font-bold font-serif-sacred tracking-wide leading-snug">
                          🕉️ {sectionBreakLabel}
                        </h4>
                      </div>
                    </div>
                  )}
                <div
                  className={`rounded-xl border transition-all overflow-hidden flex flex-col ${
                    isStanzaOpen
                      ? "border-[#9A3412] dark:border-amber-500/80 bg-[#FBF8F3] dark:bg-stone-800/90 shadow-xs"
                      : "border-stone-200 dark:border-stone-800 bg-[#FBF8F3]/60 dark:bg-stone-800/40 hover:border-stone-300 dark:hover:border-stone-700"
                  }`}
                >
                  {/* 1. Stanza Mantra Text First (Always Centered) */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleStanzaMeaning(mantra.id, idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleStanzaMeaning(mantra.id, idx);
                      }
                    }}
                    className="stanza-card-wrap p-3.5 sm:p-6 cursor-pointer select-text flex flex-col justify-center"
                  >
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 mb-3 pb-2 border-b border-stone-200/70 dark:border-stone-700/70">
                      <span className="text-xs font-mono font-bold text-[#9A3412] dark:text-amber-400 shrink-0">
                        {mantra.id === "japa-mantras"
                          ? `ಜಪ ಮಂತ್ರ / Japa Mantra #${idx + 1}`
                          : mantra.id === "dasha-mahavidya-stotra" && idx < 10
                          ? `ಮಹಾವಿದ್ಯಾ ಶ್ಲೋಕ / Mahavidya Stanza #${idx + 1}`
                          : `ಶ್ಲೋಕ / Stanza #${idx + 1}`}
                      </span>
                      {stanzaHeadingDisplayed && (
                        <span className="order-3 sm:order-none w-full sm:w-auto sm:flex-1 text-center font-bold text-base sm:text-xl leading-snug text-[#9A3412] dark:text-amber-300 font-serif-sacred px-1">
                          {stanzaHeadingDisplayed}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-amber-400 bg-[#9A3412]/10 dark:bg-amber-500/15 px-2.5 py-1 rounded-md shrink-0">
                        <span>
                          {isSankalpaTab
                            ? isStanzaOpen
                              ? "ಅರ್ಥ ಮುಚ್ಚಿ (Hide Meaning)"
                              : "ಅರ್ಥ ನೋಡಿ (Meaning)"
                            : isStanzaOpen
                            ? "ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ಮುಚ್ಚಿ (Hide)"
                            : "ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ನೋಡಿ (Meaning & Image)"}
                        </span>
                        {isStanzaOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>

                    <div
                      className={`${fontSizeClass} whitespace-pre-line mantra-verse-text font-medium text-stone-900 dark:text-stone-100 tracking-normal text-center`}
                    >
                      {verseDisplayed.trim()}
                    </div>
                  </div>

                  {/* 2. Deity Image Directly Below the Stanza (Always visible in Tab #00 Sankalpa Mantra; Click-to-reveal in all other tabs) */}
                  {showStanzaImage && (
                    <div className="w-full border-t border-amber-500/30 bg-[#140E0B] overflow-hidden">
                      <SacredMediaCarouselSlot
                        slotKey={customMediaSlotKey(mantra.id, idx)}
                        slotLabel={`${getMantraTitle(mantra)} · ಶ್ಲೋಕ #${idx + 1}`}
                        variant="stanza"
                        defaultCaptionKn={stanza.meaningKn}
                      >
                        {mantra.id === "dasha-mahavidya-stotra" ? (
                          <DashaMahavidyaBelowStanzaVisual
                            stanzaIndex={idx}
                            verseKn={stanza.verseKn}
                            meaningKn={stanza.meaningKn}
                          />
                        ) : mantra.id === "japa-mantras" ? (
                          <JapaMantraAboveStanzaVisual
                            stanzaIndex={idx}
                            verseKn={stanza.verseKn}
                            meaningKn={stanza.meaningKn}
                          />
                        ) : (
                          <StanzaRightVisual
                            mantraId={mantra.id}
                            stanzaIndex={idx}
                            deityCategory={mantra.deityCategory}
                            deityNameKn={mantra.deitySpecificNameKn}
                            deityNameEn={mantra.deitySpecificNameEn}
                            customImageUrl={mantra.customImageUrl}
                            verseKn={stanza.verseKn}
                            meaningKn={stanza.meaningKn}
                          />
                        )}
                      </SacredMediaCarouselSlot>
                    </div>
                  )}

                  {/* 3. Elaborated Meaning Directly Below the Image (Shown Only When Clicked) */}
                  {isStanzaOpen && (
                    <div className="px-3.5 sm:px-6 py-3.5 sm:py-4 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-700 space-y-2.5">
                      <div className="text-xs font-bold text-[#9A3412] dark:text-amber-400 uppercase tracking-wider">
                        ಶ್ಲೋಕ #{idx + 1} ಪ್ರತಿಪದಾರ್ಥ ಮತ್ತು ಭಾವಾರ್ಥ (Elaborated Meaning):
                      </div>
                      <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">
                        {meaningDisplayed.trim()}
                      </p>
                      {selectedLang !== "en" && stanza.meaningEn && (
                        <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800 whitespace-pre-line">
                          <strong className="text-stone-700 dark:text-stone-300">
                            English:{" "}
                          </strong>
                          {stanza.meaningEn.trim()}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </React.Fragment>
            );
          });
          })()}
        </div>

        {/* Interactive Realistic Google Maps Below Complete Mantras */}
        {mantra.id === "ashtadasha-shaktipeetha-stotram" && (
          <SacredPilgrimageMap type="shaktipeetha" darkMode={darkMode} />
        )}
        {mantra.id === "dwadasa-linga-stotram" && (
          <SacredPilgrimageMap type="jyotirlinga" darkMode={darkMode} />
        )}
        {mantra.id === "dwipanchashat-shaktipeetha-stotram" && (
          <SacredPilgrimageMap type="shaktipeetha52" darkMode={darkMode} />
        )}
        {mantra.id === "chausath-yogini-stotra-temples" && (
          <SacredPilgrimageMap type="yogini64" darkMode={darkMode} />
        )}
      </div>
    );
  };

  return (
    <PilgrimageMapsProvider>
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] dark:bg-stone-950 text-[#1C1613] dark:text-stone-100 transition-colors overflow-x-hidden">
      {gmpQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm flex items-center justify-between gap-4 shadow-sm"
        >
          <span className="flex-1 text-center">
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
          <button
            type="button"
            onClick={() => setGmpQuotaExceeded(false)}
            className="shrink-0 text-amber-700 hover:text-amber-900 font-medium cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}
      {/* Responsive Top Header: Clean 2-row non-overlapping mobile layout | Single-row 3-column desktop layout */}
      <header className="sticky top-0 z-30 w-full bg-[#FBF8F3]/95 dark:bg-stone-950/95 backdrop-blur-xs border-b border-stone-200 dark:border-stone-800 px-2.5 sm:px-5 py-2 sm:py-2.5">
        <div className="w-full flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-3">
          {/* Brand Wordmark: Full centered top row on Mobile | Dead Center Column on Desktop */}
          <div className="order-1 sm:order-2 sm:justify-self-center flex items-center justify-center px-1">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setDeityFilter("all");
              }}
              className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 font-serif-sacred whitespace-nowrap text-center leading-tight"
            >
              ನಿತ್ಯ ಪಠಣ · Nitya Pathana
            </a>
          </div>

          {/* Mobile Row 2 (Language Left + Theme & Logo Right) | Desktop Columns 1 & 3 via sm:contents */}
          <div className="order-2 flex items-center justify-between gap-2 sm:contents">
            {/* Left: Language Selector (+ conditional AI Translate) */}
            <div className="sm:order-1 sm:justify-self-start flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 sm:flex-initial">
              <label
                htmlFor="mainLanguageSelect"
                className="flex items-center gap-1 text-xs font-semibold text-stone-700 dark:text-stone-300 shrink-0"
              >
                <Languages className="w-4 h-4 text-[#9A3412] dark:text-amber-400" />
                <span className="hidden lg:inline">ಭಾಷೆ / Language:</span>
              </label>

              <select
                id="mainLanguageSelect"
                value={selectedLang}
                onChange={(e) =>
                  setSelectedLang(e.target.value as SupportedLanguageCode)
                }
                className="min-w-0 flex-1 sm:flex-initial sm:max-w-[185px] md:max-w-[210px] lg:max-w-none px-2 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412] cursor-pointer truncate"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeLabel} — {lang.label}
                  </option>
                ))}
              </select>

              {selectedLang !== "kn" && (
                <button
                  type="button"
                  onClick={handleAiTranslateActiveMantra}
                  disabled={isAiTranslatingCurrent}
                  className="px-2 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412] flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  title="Use Gemini AI to generate full semantic translation in this language"
                >
                  {isAiTranslatingCurrent ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9A3412]" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-[#9A3412] dark:text-amber-400" />
                  )}
                  <span className="hidden md:inline">AI Translate</span>
                </button>
              )}
            </div>

            {/* Right: Theme Toggle + Full HIMANTH Logo Admin Control Button (No Lock Icon) */}
            <div className="sm:order-3 sm:justify-self-end flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Light or Dark Reading Theme"
                className="p-1.5 sm:p-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-stone-900 cursor-pointer shrink-0"
                title="Toggle Light / Dark Sanctum Mode"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsHcmmModalOpen(true);
                }}
                aria-label="HIMANTH Admin Portal"
                className="p-0.5 sm:p-1 rounded-lg bg-white/95 dark:bg-white/95 border border-stone-200 dark:border-stone-700 hover:border-[#9A3412] shadow-2xs transition-all flex items-center justify-center shrink-0 cursor-pointer"
                title="HIMANTH"
              >
                <img
                  src={HIMANTH_LOGO_DATA_URI}
                  alt="HIMANTH"
                  className="h-10 sm:h-11 w-auto max-w-none object-contain block"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Scrollable Horizontal Mantra Heading Tabs Bar — Every Mantra is a Heading Tab */}
      <section className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-2.5 sm:px-6 lg:px-8 py-2 sm:py-2.5">
        <div className="max-w-[1440px] mx-auto space-y-1.5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-stone-500 dark:text-stone-400 text-center">
            <span className="font-semibold text-stone-700 dark:text-stone-300">
              ಮಂತ್ರ ಹೆಡಿಂಗ್ ಟ್ಯಾಬ್‌ಗಳು (Mantra Heading Tabs — Click any Mantra Heading Tab to Open &amp; Elaborate Meaning Below):
            </span>
            <span className="font-mono text-[#9A3412] dark:text-amber-400 font-bold">
              #{activeMantra.orderNumber} · {mantras.length} Total
            </span>
          </div>
          <div
            role="tablist"
            aria-label="Mantra Heading Tabs"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5"
          >
            {filteredMantras.map((item) => {
              const isSelected = item.id === activeMantra.id;
              const headingTitle = getMantraTitle(item);
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelectMantraTab(item.id)}
                  className={`px-3.5 py-2 rounded-xl border text-left transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-[#9A3412] text-white border-[#9A3412] font-bold shadow-xs"
                      : "bg-[#FBF8F3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-[#9A3412]"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? "text-amber-200" : "text-[#9A3412] dark:text-amber-400"
                    }`}
                  >
                    #{String(item.orderNumber).padStart(2, "0")}
                  </span>
                  <span className="text-xs sm:text-sm font-serif-sacred">
                    {headingTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Centered Deity Selection Bar (Moved Below Heading Tabs) */}
      <section className="border-b border-stone-200 dark:border-stone-800 bg-[#FBF8F3] dark:bg-stone-950 px-2.5 sm:px-6 lg:px-8 py-2 sm:py-2.5">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <nav className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-400">
            <button
              type="button"
              onClick={() => setDeityFilter("all")}
              className={`hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                deityFilter === "all"
                  ? "text-[#9A3412] dark:text-amber-400 border-b-2 border-[#9A3412] dark:border-amber-400 font-semibold"
                  : ""
              }`}
            >
              ಸಮಸ್ತ ಮಂತ್ರಗಳು ({mantras.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setDeityFilter("ganesha");
                const first = mantras.find((m) => m.deityCategory === "ganesha");
                if (first) handleSelectMantraTab(first.id);
              }}
              className={`hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                deityFilter === "ganesha"
                  ? "text-[#9A3412] dark:text-amber-400 border-b-2 border-[#9A3412] dark:border-amber-400 font-semibold"
                  : ""
              }`}
            >
              ಗಣಪತಿ (Ganesha)
            </button>
            <button
              type="button"
              onClick={() => {
                setDeityFilter("shiva");
                const first = mantras.find((m) => m.deityCategory === "shiva");
                if (first) handleSelectMantraTab(first.id);
              }}
              className={`hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                deityFilter === "shiva"
                  ? "text-[#9A3412] dark:text-amber-400 border-b-2 border-[#9A3412] dark:border-amber-400 font-semibold"
                  : ""
              }`}
            >
              ಶಿವ (Shiva)
            </button>
            <button
              type="button"
              onClick={() => {
                setDeityFilter("devi");
                const first = mantras.find((m) => m.deityCategory === "devi");
                if (first) handleSelectMantraTab(first.id);
              }}
              className={`hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                deityFilter === "devi"
                  ? "text-[#9A3412] dark:text-amber-400 border-b-2 border-[#9A3412] dark:border-amber-400 font-semibold"
                  : ""
              }`}
            >
              ದೇವಿ (Devi)
            </button>
            <button
              type="button"
              onClick={() => {
                setDeityFilter("saraswati_lakshmi");
                const first = mantras.find((m) => m.deityCategory === "saraswati_lakshmi");
                if (first) handleSelectMantraTab(first.id);
              }}
              className={`hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                deityFilter === "saraswati_lakshmi"
                  ? "text-[#9A3412] dark:text-amber-400 border-b-2 border-[#9A3412] dark:border-amber-400 font-semibold"
                  : ""
              }`}
            >
              ಗಾಯತ್ರಿ · ಸರಸ್ವತಿ · ಲಕ್ಷ್ಮಿ
            </button>
          </nav>
        </div>
      </section>

      {/* Main Full-Width Sacred Sanctum Workspace (Sidebar removed; Top Mantra Dropdown + Full-Width Stotras & Stanzas) */}
      <main className="max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex-1 flex flex-col gap-5">
        {/* Top Mantra Dropdown Selector + Search + Admin Image Management Bar */}
        <section className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-3 sm:p-4 shadow-2xs">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {/* Dropdown Box for Selecting Any Mantra */}
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-2">
              <label
                htmlFor="topMantraDropdown"
                className="text-xs font-bold text-[#9A3412] dark:text-amber-400 whitespace-nowrap shrink-0"
              >
                ಮಂತ್ರ ಆಯ್ಕೆ / Select Mantra ({filteredMantras.length}):
              </label>
              <select
                id="topMantraDropdown"
                aria-label="ಮಂತ್ರ ಆಯ್ಕೆ / Select Mantra"
                value={
                  filteredMantras.some((m) => m.id === activeMantra.id)
                    ? activeMantra.id
                    : filteredMantras[0]?.id || activeMantra.id
                }
                onChange={(e) => handleSelectMantraTab(e.target.value)}
                className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold font-serif-sacred rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412] cursor-pointer"
              >
                {filteredMantras.length > 0 ? (
                  filteredMantras.map((item) => (
                    <option key={item.id} value={item.id}>
                      #{String(item.orderNumber).padStart(2, "0")} · {getMantraTitle(item)} ({item.deitySpecificNameKn})
                    </option>
                  ))
                ) : (
                  <option value={activeMantra.id}>
                    ಯಾವುದೇ ಮಂತ್ರ ಕಂಡುಬಂದಿಲ್ಲ / No matches
                  </option>
                )}
              </select>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[240px] shrink-0">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ಮಂತ್ರ ಹುಡುಕಿ / Search..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
              />
            </div>

            {/* Quick Prev/Next & Admin Image Upload Lock/Unlock Button */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setDeityFilter("all");
                  }}
                  className="px-2.5 py-2 text-xs font-semibold rounded-xl border border-stone-300 dark:border-stone-700 text-[#9A3412] dark:text-amber-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={handlePrevMantra}
                disabled={activeIndexInFiltered <= 0}
                className="px-2.5 py-2 text-xs font-semibold rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNextMantra}
                disabled={
                  activeIndexInFiltered < 0 ||
                  activeIndexInFiltered >= filteredMantras.length - 1
                }
                className="px-2.5 py-2 text-xs font-semibold rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  openCustomMediaAdminModal(
                    customMediaSlotKey(activeMantra.id, "hero"),
                    `${getMantraTitle(activeMantra)} · ಮುಖ್ಯ ಚಿತ್ರ (Hero)`
                  )
                }
                className={`px-3 py-2 text-xs font-semibold rounded-xl border inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  isMediaAdminUnlocked
                    ? "bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-600"
                    : "bg-[#9A3412]/10 hover:bg-[#9A3412] text-[#9A3412] dark:text-amber-300 hover:text-white border-[#9A3412]/40"
                }`}
                title="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ/ತೆಗೆಯಿರಿ / Password-protected image upload"
              >
                {isMediaAdminUnlocked ? (
                  <Unlock className="w-3.5 h-3.5" />
                ) : (
                  <Lock className="w-3.5 h-3.5" />
                )}
                <span>
                  {isMediaAdminUnlocked
                    ? "ಚಿತ್ರ/ವಿಡಿಯೋ ನಿರ್ವಹಣೆ (Unlocked)"
                    : "ಚಿತ್ರ/ವಿಡಿಯೋ ಸೇರಿಸಿ"}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Full-Width Mantra Content Workspace */}
        <section className="w-full min-w-0 space-y-6">
          <div key={activeMantra.id} className="space-y-6 animate-mantra-reveal">
            {/* Card 1: Full Image Shown Clearly & Fully on Top + Carousel & Admin Upload + Two-Line Heading Details Below */}
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
              <div className="flex flex-col">
                {/* Top: Clear Uncropped Deity Image Carousel + Live Animated Overlay (Full-Page Zoom & Password-Protected 4K Download) */}
                <div className="w-full bg-[#140E0B] border-b border-stone-200 dark:border-stone-800 overflow-hidden">
                  <SacredMediaCarouselSlot
                    slotKey={customMediaSlotKey(activeMantra.id, "hero")}
                    slotLabel={`${getMantraTitle(activeMantra)} · ಮುಖ್ಯ ಚಿತ್ರ`}
                    variant="hero"
                    defaultCaptionKn={`${activeDeityMeta.invocationKn} — ${activeMantra.deitySpecificNameKn}`}
                  >
                    {!failedImages[activeHeroImageUrl] ? (
                      <SacredHeroImageCard
                        src={activeHeroImageUrl}
                        alt={activeMantra.deitySpecificNameEn || activeDeityMeta.nameEn}
                        titleKn={getMantraTitle(activeMantra)}
                        subtitleKn={`${activeMantra.deitySpecificNameKn} · ${activeMantra.deitySpecificNameEn}`}
                        verseKn={activeMantra.kannadaText}
                        meaningKn={getMantraMeaning(activeMantra)}
                        deityCategory={activeMantra.deityCategory}
                        mantraId={activeMantra.id}
                        onImageError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [activeHeroImageUrl]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="p-6 text-center text-amber-200 space-y-2 flex flex-col items-center justify-center">
                        <BookOpen className="w-10 h-10 mx-auto text-amber-400" />
                        <p className="font-serif-sacred text-lg font-bold">
                          {activeMantra.deitySpecificNameKn || activeDeityMeta.nameKn}
                        </p>
                        <p className="text-xs text-stone-300">
                          {activeDeityMeta.invocationKn}
                        </p>
                      </div>
                    )}
                  </SacredMediaCarouselSlot>
                    {/* Dedicated Footer Caption Bar Below Deity Image */}
                    <div className="bg-[#1A120E] border-t border-amber-500/20 px-4 py-2 text-center">
                      <p className="text-xs font-semibold text-amber-300">
                        {activeDeityMeta.invocationKn} —{" "}
                        <span className="text-stone-200 font-normal">
                          {activeMantra.deitySpecificNameKn} ({activeMantra.deitySpecificNameEn})
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Below Image: Compact Two-Line Heading Details & Navigation Controls */}
                  <div className="w-full px-4 sm:px-6 py-4 flex flex-col gap-3">
                    {/* Line 1: Tab Number, PDF Pages, Deity Name, and Main Mantra Title */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h1 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred leading-snug">
                        {getMantraTitle(activeMantra)}
                      </h1>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 font-medium">
                        <span className="text-[#9A3412] dark:text-amber-400 font-semibold">
                          ಮಂತ್ರ ಹೆಡಿಂಗ್ ಟ್ಯಾಬ್ #{activeMantra.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeMantra.pdfPages}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeMantra.deitySpecificNameKn}</span>
                      </div>
                    </div>

                    {/* Line 2: English/Sanskrit Subtitle + Prev/Next & Font Size Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/80 dark:border-stone-800">
                      <div className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium">
                        {activeMantra.titleEn} · {activeMantra.titleSa}
                        {activeMantra.authorOrSourceKn ? (
                          <span className="text-xs text-stone-500 dark:text-stone-400 ml-2">
                            ({activeMantra.authorOrSourceKn}
                            {activeMantra.authorOrSourceEn
                              ? ` · ${activeMantra.authorOrSourceEn}`
                              : ""})
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handlePrevMantra}
                            disabled={activeIndexInFiltered <= 0}
                            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>ಹಿಂದಿನ ಮಂತ್ರ (Prev)</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMantra}
                            disabled={
                              activeIndexInFiltered < 0 ||
                              activeIndexInFiltered >= filteredMantras.length - 1
                            }
                            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>ಮುಂದಿನ ಮಂತ್ರ (Next)</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Font Scale Controls */}
                        <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 p-1 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setFontScale("normal")}
                            className={`px-2 py-0.5 text-xs rounded font-medium cursor-pointer ${
                              fontScale === "normal"
                                ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs"
                                : "text-stone-600 dark:text-stone-400"
                            }`}
                          >
                            A-
                          </button>
                          <button
                            type="button"
                            onClick={() => setFontScale("large")}
                            className={`px-2 py-0.5 text-xs rounded font-medium cursor-pointer ${
                              fontScale === "large"
                                ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs"
                                : "text-stone-600 dark:text-stone-400"
                            }`}
                          >
                            A
                          </button>
                          <button
                            type="button"
                            onClick={() => setFontScale("xlarge")}
                            className={`px-2 py-0.5 text-xs rounded font-medium cursor-pointer ${
                              fontScale === "xlarge"
                                ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs"
                                : "text-stone-600 dark:text-stone-400"
                            }`}
                          >
                            A+
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Mantra Heading Tab Content + Stanzas with Click-to-Elaborate Meaning Below */}
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-3.5 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
                  <div className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <span className="font-semibold text-stone-900 dark:text-stone-100">
                      ಪಠಣ ಲಿಪಿ (Script):
                    </span>
                    <span>
                      {
                        SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)
                          ?.nativeLabel
                      }{" "}
                      (
                      {
                        SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)
                          ?.label
                      }
                      )
                    </span>
                    {aiTranslationStatus && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#9A3412] dark:text-amber-400 font-medium">
                          {aiTranslationStatus}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Expand-Collapse Overall Meaning Toggle Button */}
                    <button
                      type="button"
                      onClick={() => setIsMeaningExpanded(!isMeaningExpanded)}
                      aria-expanded={isMeaningExpanded}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                        isMeaningExpanded
                          ? "bg-[#9A3412] text-white border-[#9A3412]"
                          : "bg-white dark:bg-stone-800 text-[#9A3412] dark:text-amber-400 border-[#9A3412] dark:border-amber-500/70 hover:bg-[#9A3412]/5"
                      }`}
                    >
                      <span>
                        {isMeaningExpanded
                          ? "ಸಂಪೂರ್ಣ ಅರ್ಥ ಮುಚ್ಚಿ (Collapse Meaning)"
                          : "ಸಂಪೂರ್ಣ ಅರ್ಥ ವಿವರಿಸಿ (Elaborate Meaning)"}
                      </span>
                      {isMeaningExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {renderMantraStanzasAndMeaning(
                  activeMantra,
                  isMeaningExpanded,
                  () => setIsMeaningExpanded(!isMeaningExpanded)
                )}

                {/* Bottom Card 2 Previous / Next Tab Navigation */}
                <div className="pt-5 mt-2 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevMantra}
                    disabled={activeIndexInFiltered <= 0}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412] hover:text-[#9A3412] dark:hover:text-amber-400 disabled:opacity-40 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>ಹಿಂದಿನ ಮಂತ್ರ (Prev)</span>
                  </button>
                  <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                    #{String(activeMantra.orderNumber).padStart(2, "0")} ·{" "}
                    {activeIndexInFiltered >= 0 ? activeIndexInFiltered + 1 : 1} /{" "}
                    {filteredMantras.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMantra}
                    disabled={
                      activeIndexInFiltered < 0 ||
                      activeIndexInFiltered >= filteredMantras.length - 1
                    }
                    className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412] hover:text-[#9A3412] dark:hover:text-amber-400 disabled:opacity-40 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>ಮುಂದಿನ ಮಂತ್ರ (Next)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#F4EFE6]/60 dark:bg-stone-900/50 px-4 sm:px-8 py-6 mt-12">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-stone-600 dark:text-stone-400 text-center">
          <div>
            <span className="font-semibold text-stone-900 dark:text-stone-200">
              ನಿತ್ಯ ಪಠಣ — ಪ್ರತಿನಿತ್ಯ ಪೂಜಾ ವಿಧಿ (Nitya Pathana · {mantras.length} Complete Mantras)
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>
              ಕನ್ನಡ, ಸಂಸ್ಕೃತ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ದೈನಂದಿನ ಮಂತ್ರ ಪಠಣ
            </span>
          </div>
        </div>
      </footer>

      {/* HCMM Password-Protected Dashboard & Code Vault Modal */}
      <HcmmCodeVaultModal
        isOpen={isHcmmModalOpen}
        onClose={() => setIsHcmmModalOpen(false)}
        mantras={mantras}
        onAddMantra={handleAddMantra}
        customMediaMap={customMediaMap}
        hiddenDefaultSlots={hiddenDefaultSlots}
      />
      {/* Full-Page Zoom & Password-Protected 4K Image Download Modal */}
      <SacredImageZoomModal />
      {/* Password-Protected Custom Image Upload & Carousel Manager Modal */}
      <CustomMediaAdminModal />
    </div>
    </PilgrimageMapsProvider>
  );
}
