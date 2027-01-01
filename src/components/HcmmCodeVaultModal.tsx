import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  X,
  Lock,
  Unlock,
  Copy,
  Check,
  Download,
  Code2,
  FileCode,
  Database,
  ShieldCheck,
  Sparkles,
  PlusCircle,
  Loader2,
  FolderOpen,
  Languages,
  Globe,
} from "lucide-react";
import {
  MantraItem,
  DeityCategory,
  LanguageCode,
  DEITY_VISUALS,
  SUPPORTED_LANGUAGES,
} from "../data/mantrasData";
import { transliterateFromKannada } from "../utils/indicTransliterator";
import { STANDALONE_TAILWIND_CSS } from "../data/standaloneCss";
import { YOGINI_64_STANZA_VISUALS } from "../data/yogini64Data";
import { ASHTADASHA_18_VISUALS } from "../data/ashtadashaShaktipeethaData";
import { SHANMUKHA_STANZA_VISUALS } from "../data/shanmukhaStotrasData";
import { HIMANTH_LOGO_DATA_URI } from "../data/himanthLogoBase64";
import {
  EXTERNAL_MAIN_NAV_LINKS,
  MAIN_CATEGORY_TABS,
  type MantraOverridesMap,
  type TabAssignmentsMap,
} from "../data/navigationTabs";

import {
  NAVADURGA_NINE_BASE64,
  PANCHAMUKHA_SHIVA_BASE64,
  NAVAGRAHA_PLANETS_BASE64,
  DASHA_MAHAVIDYA_TEN_BASE64,
  MAHAVIDYA_DEVI_PORTRAITS_B64,
  ASHTALAKSHMI_EIGHT_BASE64,
  MAHALAKSHMI_SWARNAGOURI_BASE64,
  JAPA_MANTRAS_ELEVEN_BASE64,
  ASHTALAKSHMI_PORTRAITS_B64,
  MAHALAKSHMI_GOURI_PORTRAITS_B64,
  JAPA_DEITY_PORTRAITS_B64,
  KHADGAMALA_AVARANAS_1_TO_6_BASE64,
  ASHTABHAIRAVA_EIGHT_FORMS_BASE64,
  PANCHABRAHMA_FACE_PORTRAITS_B64,
  SHATANGAYAR_MRITYUNJAYA_B64,
  SHIVA_TANDAVA_PORTRAITS_B64,
  MRITYUNJAYA_FORMS_PORTRAITS_B64,
  GAYATRI_STUTI_PORTRAITS_B64,
  SHAKTIPEETHA_PORTRAITS_B64,
  NAVAGRAHA_DEITY_PORTRAITS_B64,
  DWADASHA_LINGA_1_TO_6_B64,
  DWADASHA_LINGA_7_TO_12_B64,
  DWADASHA_GANESHA_1_TO_6_B64,
  DWADASHA_GANESHA_7_TO_12_B64,
  DWADASHA_GANESHA_PORTRAITS_B64,
  TRIDEVI_FOUR_FORMS_GRID_B64,
  TRIDEVI_PORTRAITS_B64,
  TRAILOKYANAYAKI_GRID_B64,
  TRAILOKYANAYAKI_PORTRAITS_B64,
  NYASA_PORTRAITS_B64,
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
  ISHTA_KAMYARTHA_BIJA_JYOTI_B64,
  SANKALPA_JAMBUDWEEPA_HERO_B64,
  SANKALPA_BHARATA_RIVERS_B64,
  SANKALPA_KALACHAKRA_PUJA_B64,
  NAVADURGA_SKANDAMATA_SHANMUKHA_B64,
  SHIVA_DWADASHA_NAMA_PORTRAITS_B64,
  LINGASHTAKAM_STANZA_PORTRAITS_B64,
  SHANI_KAVACHA_BODY_PORTRAITS_B64,
  SHIVA_MANASA_PORTRAITS_B64,
  SHIVASHTAKAM_PORTRAITS_B64,
  BILVA_SHIVALINGA_CAROUSEL_B64,
  MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64,
  SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64,
  TRIDEVI_SHIVA_SHAKTI_B64,
  TRIDEVI_VISHNU_LAKSHMI_B64,
  PANCHACHARYA_PANCHALINGA_B64,
  NAIVEDYA_PUSHPANJALI_B64,
} from "../data/embeddedImagesBase64";
import {
  KHADGAMALA_STANZA_VISUALS,
  ASHTABHAIRAVA_STANZA_VISUALS,
  DWADASHA_LINGA_STANZA_VISUALS,
  DWADASHA_GANESHA_STANZA_VISUALS,
  TRIDEVI_STANZA_VISUALS,
  TRAILOKYANAYAKI_STANZA_VISUALS,
} from "./StanzaVisualCard";
import {
  GOTRA_OPTIONS,
  RASHI_OPTIONS,
  NAKSHATRA_OPTIONS,
  VARA_OPTIONS,
  SAMVATSARA_60_OPTIONS,
  MANVANTARA_LIST,
  PAKSHA_OPTIONS,
  TITHI_OPTIONS,
  SANKALPA_PURPOSES,
  computeTodayPanchanga,
} from "./SankalpaGeneratorSection";

import {
  SHAKTI_PEETHA_SITES,
  JYOTIRLINGA_SITES,
  SHAKTI_PEETHA_52_SITES,
  YOGINI_64_TEMPLE_SITES,
} from "../data/sacredPilgrimageSites";

import type { CustomMediaMap, HiddenDefaultSlotsMap } from "../utils/customMediaApi";

interface RawReactSourceBundle {
  appSourceRaw: string;
  stanzaVisualSourceRaw: string;
  sankalpaSourceRaw: string;
  sacredPilgrimageMapRaw: string;
  sacredPilgrimageSitesRaw: string;
  sacredPilgrimageSitesExtraRaw: string;
  mantrasPart6PilgrimageRaw: string;
  addMantraSourceRaw: string;
  transliteratorSourceRaw: string;
  embeddedImagesSourceRaw: string;
  stanzaImageDownloadRaw: string;
  customMediaApiRaw: string;
}

const loadRawReactSources = async (): Promise<RawReactSourceBundle> => {
  const safeImport = async (loader: () => Promise<{ default: string }>, label: string): Promise<string> => {
    try {
      const mod = await loader();
      return typeof mod?.default === "string" ? mod.default : "";
    } catch {
      return `// Unable to load ${label} in this preview session`;
    }
  };

  const [
    appSourceRaw,
    stanzaVisualSourceRaw,
    sankalpaSourceRaw,
    sacredPilgrimageMapRaw,
    sacredPilgrimageSitesRaw,
    sacredPilgrimageSitesExtraRaw,
    mantrasPart6PilgrimageRaw,
    addMantraSourceRaw,
    transliteratorSourceRaw,
    embeddedImagesSourceRaw,
    stanzaImageDownloadRaw,
    customMediaApiRaw,
  ] = await Promise.all([
    safeImport(() => import("../App.tsx?raw"), "src/App.tsx"),
    safeImport(() => import("./StanzaVisualCard.tsx?raw"), "src/components/StanzaVisualCard.tsx"),
    safeImport(() => import("./SankalpaGeneratorSection.tsx?raw"), "src/components/SankalpaGeneratorSection.tsx"),
    safeImport(() => import("./SacredPilgrimageMap.tsx?raw"), "src/components/SacredPilgrimageMap.tsx"),
    safeImport(() => import("../data/sacredPilgrimageSites.ts?raw"), "src/data/sacredPilgrimageSites.ts"),
    safeImport(() => import("../data/sacredPilgrimageSitesExtra.ts?raw"), "src/data/sacredPilgrimageSitesExtra.ts"),
    safeImport(() => import("../data/mantrasPart6Pilgrimage.ts?raw"), "src/data/mantrasPart6Pilgrimage.ts"),
    safeImport(() => import("./AddMantraModal.tsx?raw"), "src/components/AddMantraModal.tsx"),
    safeImport(() => import("../utils/indicTransliterator.ts?raw"), "src/utils/indicTransliterator.ts"),
    safeImport(() => import("../data/embeddedImagesBase64.ts?raw"), "src/data/embeddedImagesBase64.ts"),
    safeImport(() => import("../utils/stanzaImageDownload.ts?raw"), "src/utils/stanzaImageDownload.ts"),
    safeImport(() => import("../utils/customMediaApi.ts?raw"), "src/utils/customMediaApi.ts"),
  ]);

  return {
    appSourceRaw,
    stanzaVisualSourceRaw,
    sankalpaSourceRaw,
    sacredPilgrimageMapRaw,
    sacredPilgrimageSitesRaw,
    sacredPilgrimageSitesExtraRaw,
    mantrasPart6PilgrimageRaw,
    addMantraSourceRaw,
    transliteratorSourceRaw,
    embeddedImagesSourceRaw,
    stanzaImageDownloadRaw,
    customMediaApiRaw,
  };
};

const HOSTED_MEDIA_URL_STORAGE_KEY = "nitya_pathana_hosted_media_url_v1";
const HOSTED_PAGE_URL_STORAGE_KEY = "nitya_pathana_hosted_page_url_v1";
const DEFAULT_HOSTED_MEDIA_URL = "https://www.himanthacmm.com/nitya-media";

const normalizeMediaBaseUrl = (raw: string): string => {
  const trimmed = String(raw || "").trim();
  if (!trimmed || trimmed === "." || trimmed === "./") return ".";
  const noTrail = trimmed.replace(/\/+$/, "");
  if (/^https?:\/\//i.test(noTrail)) return noTrail;
  return `https://${noTrail.replace(/^\/+/, "")}`;
};

const normalizePageUrl = (raw: string): string => {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return DEFAULT_HOSTED_MEDIA_URL;
  if (/^https?:\/\//i.test(trimmed)) return trimmed.replace(/\/+$/, "");
  return `https://${trimmed.replace(/^\/+/, "").replace(/\/+$/, "")}`;
};

const escapeHtmlAttr = (val: string): string =>
  val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const buildWixEmbedSnippet = (pageUrl: string): string => {
  const safeUrl = escapeHtmlAttr(normalizePageUrl(pageUrl));
  return `<!DOCTYPE html>
<html lang="kn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#FBF8F3;}iframe{border:0;width:100%;height:100%;display:block;}</style>
</head>
<body>
<iframe src="${safeUrl}" title="Nitya Pathana" allow="microphone; geolocation; fullscreen; autoplay" loading="eager"></iframe>
</body>
</html>`;
};

interface HcmmCodeVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  mantras: MantraItem[];
  onAddMantra: (newMantra: MantraItem) => void;
  customMediaMap?: CustomMediaMap;
  hiddenDefaultSlots?: HiddenDefaultSlotsMap;
  mantraOverrides?: MantraOverridesMap;
  tabAssignments?: TabAssignmentsMap;
}

export const HcmmCodeVaultModal: React.FC<HcmmCodeVaultModalProps> = ({
  isOpen,
  onClose,
  mantras,
  onAddMantra,
  customMediaMap,
  hiddenDefaultSlots,
  mantraOverrides,
  tabAssignments,
}) => {
  const [passwordInput, setPasswordInput] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [authError, setAuthError] = useState("");
  const [nowDate, setNowDate] = useState<Date>(() => new Date());

  useEffect(() => {
    if (!isOpen) {
      setIsUnlocked(false);
      setPasswordInput("");
      setAuthError("");
      setCopied(false);
      setCopyFeedbackMode("none");
      setDownloadConfirmInfo("");
      setManualCopyText("");
      setPreparedCompleteDownload((prev) => {
        if (prev?.url) {
          try { URL.revokeObjectURL(prev.url); } catch {}
        }
        return null;
      });
      return;
    }
    if (isUnlocked) return;
    setNowDate(new Date());
    const timer = setInterval(() => {
      setNowDate(new Date());
    }, 5000);
    return () => clearInterval(timer);
  }, [isOpen, isUnlocked]);
  // Default to "html" so as soon as HCMM is unlocked, the full interactive website program code is immediately shown
  const [activeTab, setActiveTab] = useState<
    "html" | "dashboard" | "react" | "json"
  >("html");
  const [copied, setCopied] = useState(false);
  const [isCopyingHtml, setIsCopyingHtml] = useState(false);
  const [copyFeedbackMode, setCopyFeedbackMode] = useState<"none" | "copied" | "downloaded_notice" | "manual_copy">("none");
  const [downloadConfirmInfo, setDownloadConfirmInfo] = useState<string>("");
  const [preparedCompleteDownload, setPreparedCompleteDownload] = useState<{
    url: string;
    label: string;
  } | null>(null);
  const [manualCopyText, setManualCopyText] = useState("");
  const manualCopyTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [hostedMediaBaseUrl, setHostedMediaBaseUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(HOSTED_MEDIA_URL_STORAGE_KEY) || DEFAULT_HOSTED_MEDIA_URL;
    } catch {
      return DEFAULT_HOSTED_MEDIA_URL;
    }
  });
  const [hostedPageUrl, setHostedPageUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(HOSTED_PAGE_URL_STORAGE_KEY) || DEFAULT_HOSTED_MEDIA_URL;
    } catch {
      return DEFAULT_HOSTED_MEDIA_URL;
    }
  });
  const [hostedCopied, setHostedCopied] = useState(false);
  const [wixSnippetCopied, setWixSnippetCopied] = useState(false);
  const [isCopyingHosted, setIsCopyingHosted] = useState(false);
  const [hostedFeedback, setHostedFeedback] = useState<string>("");

  const handleHostedMediaUrlChange = (value: string) => {
    setHostedMediaBaseUrl(value);
    try {
      localStorage.setItem(HOSTED_MEDIA_URL_STORAGE_KEY, value);
    } catch {}
  };

  const handleHostedPageUrlChange = (value: string) => {
    setHostedPageUrl(value);
    try {
      localStorage.setItem(HOSTED_PAGE_URL_STORAGE_KEY, value);
    } catch {}
  };
  const [embeddedImagePack, setEmbeddedImagePack] = useState<{
    chunks: string[];
    imgCount: number;
    vidCount: number;
    totalCount: number;
    byteLength: number;
  } | null>(null);
  const [packLoadProgress, setPackLoadProgress] = useState(0);
  const [customMediaBundle, setCustomMediaBundle] = useState<{
    customMediaMap: CustomMediaMap;
    hiddenDefaultSlots: HiddenDefaultSlotsMap;
    inlineDataByUrl: Record<string, string>;
  }>(() => ({
    customMediaMap: customMediaMap || {},
    hiddenDefaultSlots: hiddenDefaultSlots || {},
    inlineDataByUrl: {},
  }));
  const [isLoadingImagePack, setIsLoadingImagePack] = useState(false);
  const [imagePackError, setImagePackError] = useState("");
  const [showRawPreview, setShowRawPreview] = useState(false);
  const [rawReactSources, setRawReactSources] = useState<RawReactSourceBundle | null>(null);

  const mountedRef = useRef(true);
  const packPromiseRef = useRef<Promise<{
    chunks: string[];
    imgCount: number;
    vidCount: number;
    totalCount: number;
    byteLength: number;
  }> | null>(null);
  const reactSourcesPromiseRef = useRef<Promise<RawReactSourceBundle> | null>(null);

  const ensureReactSourcesLoaded = (): Promise<RawReactSourceBundle> => {
    if (rawReactSources) return Promise.resolve(rawReactSources);
    if (!reactSourcesPromiseRef.current) {
      reactSourcesPromiseRef.current = loadRawReactSources().then((bundle) => {
        if (mountedRef.current) {
          setRawReactSources(bundle);
        }
        return bundle;
      });
    }
    return reactSourcesPromiseRef.current;
  };

  useEffect(() => {
    if (!isOpen || !isUnlocked || activeTab !== "react" || rawReactSources) return;
    void ensureReactSourcesLoaded();
  }, [isOpen, isUnlocked, activeTab, rawReactSources]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // HCMM Mantra Studio & Auto-Translation Dashboard State
  const [titleInput, setTitleInput] = useState("");
  const [deityCategory, setDeityCategory] = useState<DeityCategory>("devi");
  const [deitySubtitle, setDeitySubtitle] = useState("");
  const [lyricsInput, setLyricsInput] = useState("");
  const [meaningInput, setMeaningInput] = useState("");
  const [benefitsInput, setBenefitsInput] = useState("");
  const [customAudioPath, setCustomAudioPath] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationStatus, setTranslationStatus] = useState("");
  const [previewLang, setPreviewLang] = useState<LanguageCode>("sa");

  // Populated language fields from the Automatic Translation Engine
  const [populatedFields, setPopulatedFields] = useState<{
    titleKn: string;
    titleSa: string;
    titleEn: string;
    kannadaText: string;
    meaningKn: string;
    meaningEn: string;
    meaningHi: string;
    benefitsKn: string;
    benefitsEn: string;
    translations: Partial<
      Record<LanguageCode, { title?: string; text?: string; meaning?: string }>
    >;
  } | null>(null);

  const fetchLatestCustomMediaBundle = (): Promise<{
    customMediaMap: CustomMediaMap;
    hiddenDefaultSlots: HiddenDefaultSlotsMap;
    inlineDataByUrl: Record<string, string>;
  }> => {
    return fetch("/api/custom-media-bundle", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object") {
          const next = {
            customMediaMap:
              data.customMediaMap && typeof data.customMediaMap === "object"
                ? (data.customMediaMap as CustomMediaMap)
                : {},
            hiddenDefaultSlots:
              data.hiddenDefaultSlots &&
              typeof data.hiddenDefaultSlots === "object"
                ? (data.hiddenDefaultSlots as HiddenDefaultSlotsMap)
                : {},
            inlineDataByUrl:
              data.inlineDataByUrl && typeof data.inlineDataByUrl === "object"
                ? (data.inlineDataByUrl as Record<string, string>)
                : {},
          };
          if (mountedRef.current) setCustomMediaBundle(next);
          return next;
        }
        return customMediaBundle;
      })
      .catch(() => customMediaBundle);
  };

  // Fast parallel raw-text loader for all 7 crisp HD media chunks (~12-16 MB each, zero 90 MB JSON.parse/stringify pauses)
  const ensureImagePackLoaded = (): Promise<{
    chunks: string[];
    imgCount: number;
    vidCount: number;
    totalCount: number;
    byteLength: number;
  }> => {
    if (embeddedImagePack) {
      return Promise.resolve(embeddedImagePack);
    }
    if (packPromiseRef.current) {
      return packPromiseRef.current;
    }

    if (mountedRef.current) {
      setIsLoadingImagePack(true);
      setPackLoadProgress(0);
      setImagePackError("");
    }

    let completedPacks = 0;
    const fetchRawPackWithRetry = async (url: string, attempts = 3): Promise<string> => {
      let lastErr: unknown = null;
      for (let i = 0; i < attempts; i++) {
        try {
          const res = await fetch(url, { cache: "default" });
          if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
          const text = (await res.text()).trim();
          if (!text.startsWith("{") || !text.endsWith("}")) {
            throw new Error(`Invalid pack format from ${url}`);
          }
          completedPacks += 1;
          if (mountedRef.current) setPackLoadProgress(completedPacks);
          return text;
        } catch (err) {
          lastErr = err;
          if (i < attempts - 1) {
            await new Promise((r) => setTimeout(r, 700 * (i + 1)));
          }
        }
      }
      throw lastErr || new Error(`Failed loading ${url}`);
    };

    const countOccurrences = (haystack: string, needle: string): number => {
      let count = 0;
      let pos = 0;
      while (true) {
        const idx = haystack.indexOf(needle, pos);
        if (idx === -1) break;
        count += 1;
        pos = idx + needle.length;
      }
      return count;
    };

    const PACK_URLS = [
      "/hcmm-embed-images-1.json?v=352-hd840-v56",
      "/hcmm-embed-images-2.json?v=352-hd840-v56",
      "/hcmm-embed-images-3.json?v=352-hd840-v56",
      "/hcmm-embed-videos.json?v=352-hd840-v56",
    ];

    const promise = Promise.all(PACK_URLS.map((u) => fetchRawPackWithRetry(u)))
      .then((chunks) => {
        let imgCount = 0;
        let vidCount = 0;
        let byteLength = 0;
        for (let i = 0; i < chunks.length; i++) {
          const c = chunks[i];
          byteLength += c.length;
          imgCount += countOccurrences(c, '"data:image/');
          vidCount += countOccurrences(c, '"data:video/');
        }
        const pack = {
          chunks,
          imgCount,
          vidCount,
          totalCount: imgCount + vidCount,
          byteLength,
        };
        if (mountedRef.current) {
          setEmbeddedImagePack(pack);
          setPackLoadProgress(PACK_URLS.length);
          setIsLoadingImagePack(false);
        }
        return pack;
      })
      .catch((err) => {
        packPromiseRef.current = null;
        if (mountedRef.current) {
          setImagePackError("Could not load embedded HD images & videos; please click Retry.");
          setIsLoadingImagePack(false);
        }
        throw err;
      });

    packPromiseRef.current = promise;
    return promise;
  };

  // Start preloading crisp HD image & animation packs + custom media bundle once when the HIMANTH modal opens so Copy runs instantly
  useEffect(() => {
    if (!isOpen) return;
    if (!embeddedImagePack && !packPromiseRef.current) {
      ensureImagePackLoaded().catch(() => {});
    }
    fetchLatestCustomMediaBundle().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Public shared origin (never emit private ais-dev URL for external embeds)
  const getPublicShareOrigin = (): string => {
    try {
      const origin = window.location.origin;
      if (origin && origin !== "null" && origin.startsWith("http")) {
        return origin.replace("://ais-dev-", "://ais-pre-");
      }
    } catch {}
    return "https://ais-pre-bny62annzms4pqk6wgrpqt-752452092265.asia-southeast1.run.app";
  };

  // Safe JSON serialization for embedding inside HTML <script> tags
  const safeJson = (val: unknown): string => {
    return JSON.stringify(val)
      .replace(/<\//g, "<\\/")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
  };

  const buildStandaloneHtml = (
    bundleOverride?: {
      customMediaMap: CustomMediaMap;
      hiddenDefaultSlots?: HiddenDefaultSlotsMap;
      inlineDataByUrl: Record<string, string>;
    },
    options?: {
      hostedMediaBaseUrl?: string;
    }
  ): string => {
    const isHostedMode = Boolean(options?.hostedMediaBaseUrl);
    const publicOrigin = isHostedMode
      ? normalizeMediaBaseUrl(options?.hostedMediaBaseUrl || "")
      : getPublicShareOrigin();
    const activeBundle = bundleOverride || customMediaBundle;
    const activePack = isHostedMode ? {} : activeBundle?.inlineDataByUrl || {};
    const initialCustomMediaMap =
      activeBundle?.customMediaMap || customMediaMap || {};
    const rawInitialHidden =
      activeBundle?.hiddenDefaultSlots || hiddenDefaultSlots || {};
    const initialHiddenDefaultSlots: HiddenDefaultSlotsMap = {};
    for (const [slotKey, isHidden] of Object.entries(rawInitialHidden)) {
      if (!isHidden) continue;
      const customList = Array.isArray(initialCustomMediaMap[slotKey])
        ? initialCustomMediaMap[slotKey]
        : [];
      if (slotKey.startsWith("sankalpa-mantra__stanza__") && customList.length === 0) {
        continue;
      }
      initialHiddenDefaultSlots[slotKey] = true;
    }

    const serializedMantras = safeJson(mantras);
    const serializedDeities = safeJson(DEITY_VISUALS);
    const serializedMainTabs = safeJson(MAIN_CATEGORY_TABS);
    const serializedExternalNavLinks = safeJson(EXTERNAL_MAIN_NAV_LINKS);
    const serializedInitialOverrides = safeJson(mantraOverrides || {});
    const serializedInitialTabAssignments = safeJson(tabAssignments || null);
    const headerLogoSrc = HIMANTH_LOGO_DATA_URI;

    return `<!DOCTYPE html>
<html lang="kn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="nitya-pathana-build" content="v56-low-mem-multiline" />
  <title>ನಿತ್ಯ ಪಠಣ — ಪ್ರತಿನಿತ್ಯ ಪೂಜಾ ವಿಧಿ | Nitya Pathana Complete Interactive Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Noto+Sans+Gurmukhi:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Noto+Sans+Oriya:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Serif+Kannada:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
${STANDALONE_TAILWIND_CSS}
    html, body {
      overflow-x: hidden;
      max-width: 100%;
    }
    body {
      font-family: 'Noto Sans Kannada', 'Noto Sans Devanagari', 'Noto Sans Telugu', 'Noto Sans Tamil', 'Noto Sans Malayalam', 'Noto Sans Gujarati', 'Noto Sans Bengali', 'Noto Sans Oriya', 'Noto Sans Gurmukhi', 'Tunga', 'Nirmala UI', system-ui, sans-serif;
      background-color: #FBF8F3;
      color: #1C1613;
      margin: 0;
    }
    .dark body {
      background-color: #0C0A09;
      color: #F5F5F4;
    }
    h1, h2, h3, .font-serif-sacred {
      font-family: 'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif;
    }
    .stanza-card-wrap {
      container-type: inline-size;
    }
    .mantra-verse-text {
      line-height: 1.9;
      overflow-wrap: break-word;
      text-wrap: balance;
    }
    .verse-scale-normal {
      font-size: clamp(0.94rem, 0.88rem + 0.35cqi, 1.08rem);
    }
    .verse-scale-large {
      font-size: clamp(1rem, 0.92rem + 0.48cqi, 1.18rem);
    }
    .verse-scale-xlarge {
      font-size: clamp(1.08rem, 0.98rem + 0.6cqi, 1.32rem);
    }
    .verse-scale-singleline {
      font-size: clamp(0.94rem, 1.8cqi, 1.12rem);
    }
    @keyframes mantraRevealFadeIn {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes gayatriOrbitSlow {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes gayatriSunPulse {
      0%, 100% {
        opacity: 0.72;
        transform: scale(0.96);
      }
      50% {
        opacity: 1;
        transform: scale(1.06);
      }
    }
    @keyframes bijaGlowPulse {
      0%, 100% {
        opacity: 0.68;
        filter: drop-shadow(0 0 4px rgba(251, 191, 36, 0.35));
      }
      50% {
        opacity: 1;
        filter: drop-shadow(0 0 11px rgba(251, 191, 36, 0.85));
      }
    }
    @keyframes riverFlowDash {
      from {
        stroke-dashoffset: 36;
      }
      to {
        stroke-dashoffset: 0;
      }
    }
    @keyframes ringBreathPulse {
      0%, 100% {
        opacity: 0.4;
        transform: scale(0.985);
      }
      50% {
        opacity: 0.92;
        transform: scale(1.025);
      }
    }
    .animate-mantra-reveal {
      animation: mantraRevealFadeIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .animate-gayatri-orbit {
      transform-box: view-box;
      transform-origin: center;
      animation: gayatriOrbitSlow 16s linear infinite;
    }
    .animate-gayatri-sun {
      transform-box: fill-box;
      transform-origin: center;
      animation: gayatriSunPulse 3.2s ease-in-out infinite;
    }
    .animate-bija-glow {
      transform-box: fill-box;
      transform-origin: center;
      animation: bijaGlowPulse 2.6s ease-in-out infinite;
    }
    .animate-river-flow {
      stroke-dasharray: 6 6;
      animation: riverFlowDash 1.8s linear infinite;
    }
    .animate-ring-pulse {
      transform-box: fill-box;
      transform-origin: center;
      animation: ringBreathPulse 3.4s ease-in-out infinite;
    }
    .hcmm-grid-16 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
      padding: 0.625rem;
    }
    .hcmm-card2-pad {
      padding: 0.875rem;
    }
    .hcmm-stanza-pad {
      padding: 0.875rem;
    }
    .hcmm-shani-side {
      width: 100%;
      flex-shrink: 0;
    }
    .hcmm-hero-img {
      max-height: 260px;
    }
    .hcmm-stage-hero {
      position: relative;
      width: 100%;
      height: 260px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.625rem;
      overflow: hidden;
      background-color: #140E0B;
    }
    .hcmm-stage-landscape {
      position: relative;
      width: 100%;
      height: 230px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      overflow: hidden;
      background-color: #140E0B;
    }
    .hcmm-stage-default {
      position: relative;
      width: 100%;
      height: 230px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      overflow: hidden;
      background-color: #140E0B;
    }
    .hcmm-stage-compact {
      position: relative;
      width: 100%;
      height: 190px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      overflow: hidden;
      background-color: #140E0B;
    }
    .hcmm-stage-side {
      position: relative;
      width: 100%;
      height: 195px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.375rem;
      overflow: hidden;
      background-color: #0D0907;
      border-radius: 0.5rem;
      border: 1px solid rgba(245, 158, 11, 0.3);
    }
    .hcmm-media-contain {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      margin-left: auto;
      margin-right: auto;
      display: block;
      border-radius: 0.25rem;
    }
    .hcmm-grid-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 0.75rem;
      overflow: hidden;
    }
    .hcmm-grid-card-hdr {
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.375rem;
      padding: 0.5rem 0.75rem;
      background-color: #241913;
      border-bottom: 1px solid rgba(245, 158, 11, 0.2);
    }
    .hcmm-carousel-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 20;
      width: 2rem;
      height: 2rem;
      border-radius: 9999px;
      background: rgba(0, 0, 0, 0.76);
      color: #FDE68A;
      border: 1px solid rgba(245, 158, 11, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      cursor: pointer;
    }
    .hcmm-carousel-btn:hover {
      background: #9A3412;
      color: #FFFFFF;
    }
    .hcmm-carousel-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.45rem 0.75rem;
      background: #120B08;
      border-top: 1px solid rgba(245, 158, 11, 0.22);
    }
    .hcmm-top-header-inner {
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 0.75rem;
    }
    .hcmm-hdr-lang {
      order: 2;
      display: flex;
      align-items: center;
      gap: 0.375rem;
      min-width: 0;
      flex-shrink: 0;
    }
    .hcmm-hdr-center {
      order: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.65rem;
      flex: 1 1 100%;
      min-width: 0;
    }
    .hcmm-hdr-right {
      order: 3;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-shrink: 0;
    }
    @media (min-width: 768px) {
      .hcmm-top-header-inner {
        flex-wrap: nowrap;
      }
      .hcmm-hdr-lang {
        order: 1;
      }
      .hcmm-hdr-center {
        order: 2;
        flex: 1 1 auto;
      }
      .hcmm-hdr-right {
        order: 3;
      }
    }

    .hcmm-main-tabs-wrap {
      display: flex;
      flex-wrap: wrap;
      align-items: stretch;
      gap: 0.25rem;
    }
    .hcmm-sub-tabs-wrap {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.5rem;
      align-items: stretch;
    }
    @media (min-width: 640px) {
      .hcmm-sub-tabs-wrap.sub-cols-1 {
        grid-template-columns: minmax(200px, 320px);
        justify-content: start;
      }
      .hcmm-sub-tabs-wrap.sub-cols-2,
      .hcmm-sub-tabs-wrap.sub-cols-5,
      .hcmm-sub-tabs-wrap.sub-cols-6 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (min-width: 768px) {
      .hcmm-sub-tabs-wrap.sub-cols-5,
      .hcmm-sub-tabs-wrap.sub-cols-6 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    @media (min-width: 1024px) {
      .hcmm-sub-tabs-wrap.sub-cols-2 {
        grid-template-columns: repeat(2, minmax(220px, 340px));
        justify-content: start;
      }
      .hcmm-sub-tabs-wrap.sub-cols-5 {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }
      .hcmm-sub-tabs-wrap.sub-cols-6 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    @media (min-width: 1280px) {
      .hcmm-sub-tabs-wrap.sub-cols-6 {
        grid-template-columns: repeat(6, minmax(0, 1fr));
      }
    }
    .hcmm-main-tab {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: 40px;
      min-width: 0;
      padding: 0.35rem 0.45rem;
      font-size: 0.68rem;
      line-height: 1.18;
      border-radius: 0.5rem 0.5rem 0 0;
      border: 1px solid #D6D3D1;
      border-bottom: none;
      background: #F7F2E8;
      color: #292524;
      font-family: 'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif;
      font-weight: 600;
      cursor: pointer;
      white-space: normal;
      overflow-wrap: break-word;
      text-decoration: none;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .hcmm-main-tab.hcmm-main-tab-nowrap,
    .hcmm-main-tab[data-tab-id="daily-mantras"] {
      white-space: nowrap;
    }
    .hcmm-main-tab.hcmm-ext-tab {
      color: #7C2D12;
    }
    @media (min-width: 1024px) {
      .hcmm-main-tabs-wrap {
        flex-wrap: nowrap;
      }
      .hcmm-main-tab {
        min-height: 48px;
        padding: 0.35rem 0.25rem;
        font-size: 0.656rem;
        flex: 1 1 0%;
      }
      .hcmm-main-tab[data-tab-id="sankalpa"] { flex-grow: 0.8; }
      .hcmm-main-tab[data-tab-id="nyasa"] { flex-grow: 0.62; }
      .hcmm-main-tab[data-tab-id="ganapati-stotra"] { flex-grow: 1.0; }
      .hcmm-main-tab[data-tab-id="gayatri-deva-devi"] { flex-grow: 1.56; }
      .hcmm-main-tab[data-tab-id="shiva-stuti"] { flex-grow: 0.86; }
      .hcmm-main-tab[data-tab-id="devi-stuti"] { flex-grow: 0.82; }
      .hcmm-main-tab[data-tab-id="naivedya-mangalarati"] { flex-grow: 1.32; }
      .hcmm-main-tab[data-tab-id="deva-stuti"] { flex-grow: 0.8; }
      .hcmm-main-tab[data-tab-id="shanmukha-datta"] { flex-grow: 1.34; }
      .hcmm-main-tab[data-tab-id="daily-mantras"] { flex-grow: 1.42; }
      .hcmm-main-tab[data-tab-id="japas"] { flex-grow: 0.62; }
      .hcmm-main-tab[data-tab-id="omkara-shiva"] { flex-grow: 0.9; }
      .hcmm-main-tab[data-tab-id="devi-purana"] { flex-grow: 1.04; }
      .hcmm-main-tab[data-tab-id="kunjika"] { flex-grow: 0.78; }
    }
    @media (min-width: 1280px) {
      .hcmm-main-tab {
        font-size: 0.72rem;
      }
    }
    .hcmm-main-tab:hover {
      background: #FFFFFF;
      color: #9A3412;
    }
    .hcmm-main-tab.active {
      background: #9A3412;
      color: #FFFFFF;
      border-color: #9A3412;
      font-weight: 700;
      position: relative;
      z-index: 2;
    }
    html.dark .hcmm-main-tab {
      background: #292524;
      color: #E7E5E4;
      border-color: #44403C;
    }
    html.dark .hcmm-main-tab.hcmm-ext-tab {
      color: #FCD34D;
    }
    html.dark .hcmm-main-tab:hover {
      background: #44403C;
      color: #FCD34D;
    }
    html.dark .hcmm-main-tab.active {
      background: #9A3412;
      color: #FFFFFF;
      border-color: #9A3412;
    }
    .hcmm-sub-tab {
      width: 100%;
      height: 100%;
      min-height: 40px;
      min-width: 0;
      padding: 0.45rem 0.65rem;
      font-size: 0.78rem;
      line-height: 1.28;
      border-radius: 0.4rem;
      border: 1px solid #D6D3D1;
      background: #FBF8F3;
      color: #292524;
      font-family: 'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif;
      cursor: pointer;
      white-space: normal;
      overflow-wrap: break-word;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      transition: all 0.15s ease;
    }
    .hcmm-sub-tab-text {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .hcmm-sub-tab:hover {
      border-color: rgba(154, 52, 18, 0.7);
      background: #FFFBEB;
    }
    .hcmm-sub-tab.active {
      background: rgba(154, 52, 18, 0.12);
      border-color: #9A3412;
      box-shadow: 0 0 0 1px rgba(154, 52, 18, 0.25);
      color: #7C2D12;
      font-weight: 700;
    }
    html.dark .hcmm-sub-tab {
      background: #1C1917;
      color: #E7E5E4;
      border-color: #44403C;
    }
    html.dark .hcmm-sub-tab:hover {
      background: #292524;
      border-color: #F59E0B;
    }
    html.dark .hcmm-sub-tab.active {
      background: rgba(245, 158, 11, 0.2);
      border-color: #FBBF24;
      box-shadow: 0 0 0 1px rgba(251, 191, 36, 0.28);
      color: #FDE68A;
    }
    .hcmm-mpn-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.5rem;
      align-items: stretch;
    }
    .hcmm-mpn-bottom-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.625rem;
      align-items: stretch;
    }
    @media (min-width: 768px) {
      .hcmm-mpn-row {
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) minmax(0, 1fr);
      }
      .hcmm-mpn-bottom-row {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .hcmm-mpn-box {
      min-width: 0;
      padding: 0.45rem 0.7rem;
      border-radius: 0.55rem;
      border: 1px solid #D6D3D1;
      background: #FBF8F3;
      color: #1C1917;
      display: flex;
      align-items: center;
      gap: 0.45rem;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    button.hcmm-mpn-box {
      cursor: pointer;
    }
    button.hcmm-mpn-box:hover:not(:disabled) {
      border-color: #9A3412;
      background: #FFFBEB;
    }
    button.hcmm-mpn-box:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .hcmm-mpn-box.is-current {
      border-color: #9A3412;
      background: rgba(154, 52, 18, 0.1);
      flex-direction: column;
      justify-content: center;
      text-align: center;
      gap: 0.1rem;
    }
    .hcmm-mpn-kicker {
      font-size: 0.62rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #78716C;
      line-height: 1.2;
    }
    .hcmm-mpn-box.is-current .hcmm-mpn-kicker {
      color: #9A3412;
    }
    .hcmm-mpn-title {
      font-size: 0.78rem;
      font-weight: 600;
      line-height: 1.28;
      font-family: 'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      overflow-wrap: break-word;
    }
    .hcmm-mpn-box.is-current .hcmm-mpn-title {
      font-weight: 700;
      color: #7C2D12;
    }
    html.dark .hcmm-mpn-box {
      background: #292524;
      border-color: #44403C;
      color: #F5F5F4;
    }
    html.dark button.hcmm-mpn-box:hover:not(:disabled) {
      border-color: #F59E0B;
      background: #3A332F;
    }
    html.dark .hcmm-mpn-box.is-current {
      border-color: rgba(251, 191, 36, 0.8);
      background: rgba(245, 158, 11, 0.15);
    }
    html.dark .hcmm-mpn-kicker {
      color: #A8A29E;
    }
    html.dark .hcmm-mpn-box.is-current .hcmm-mpn-kicker {
      color: #FCD34D;
    }
    html.dark .hcmm-mpn-box.is-current .hcmm-mpn-title {
      color: #FEF3C7;
    }
    .hcmm-font-scale-box {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
      background: #F5F5F4;
      border: 1px solid #E7E5E4;
      border-radius: 0.55rem;
      padding: 0.25rem;
      flex-shrink: 0;
    }
    html.dark .hcmm-font-scale-box {
      background: #292524;
      border-color: #44403C;
    }
    .hcmm-dropdown-card {
      width: 100%;
      box-sizing: border-box;
      background: #FFFFFF;
      border: 1px solid #E7E5E4;
      border-radius: 1rem;
      padding: 0.75rem 0.9rem;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }
    html.dark .hcmm-dropdown-card {
      background: #1C1917;
      border-color: #292524;
    }
    .hcmm-dropdown-row {
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
      width: 100%;
    }
    .hcmm-dropdown-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      min-width: 0;
      width: 100%;
    }
    .hcmm-dropdown-label {
      font-size: 0.78rem;
      font-weight: 700;
      color: #9A3412;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      white-space: nowrap;
      flex-shrink: 0;
      line-height: 1.2;
    }
    html.dark .hcmm-dropdown-label {
      color: #FBBF24;
    }
    .hcmm-dropdown-select {
      width: 100%;
      min-width: 0;
      height: 42px;
      padding: 0 2rem 0 0.75rem;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: 'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif;
      line-height: 1.25;
      color: #1C1917;
      background-color: #FBF8F3;
      border: 1.5px solid #A8A29E;
      border-radius: 0.75rem;
      box-sizing: border-box;
      cursor: pointer;
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .hcmm-dropdown-select:hover {
      border-color: #9A3412;
    }
    .hcmm-dropdown-select:focus {
      border-color: #9A3412;
      box-shadow: 0 0 0 3px rgba(154, 52, 18, 0.16);
    }
    html.dark .hcmm-dropdown-select {
      color: #F5F5F4;
      background-color: #292524;
      border-color: #57534E;
    }
    html.dark .hcmm-dropdown-select:focus {
      border-color: #FBBF24;
      box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.18);
    }
    .hcmm-dropdown-tools {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      width: 100%;
    }
    .hcmm-dropdown-search-wrap {
      position: relative;
      width: 100%;
      min-width: 0;
    }
    .hcmm-dropdown-search {
      width: 100%;
      height: 42px;
      padding: 0 0.75rem;
      font-size: 0.8125rem;
      color: #1C1917;
      background-color: #FBF8F3;
      border: 1.5px solid #D6D3D1;
      border-radius: 0.75rem;
      box-sizing: border-box;
      outline: none;
    }
    .hcmm-dropdown-search:focus {
      border-color: #9A3412;
      box-shadow: 0 0 0 3px rgba(154, 52, 18, 0.15);
    }
    html.dark .hcmm-dropdown-search {
      color: #F5F5F4;
      background-color: #292524;
      border-color: #44403C;
    }
    .hcmm-dropdown-btns {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem;
      flex-shrink: 0;
    }
    .hcmm-dropdown-btn {
      height: 42px;
      padding: 0 0.75rem;
      font-size: 0.75rem;
      font-weight: 600;
      border-radius: 0.75rem;
      border: 1.5px solid #D6D3D1;
      background: #FFFFFF;
      color: #44403C;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
    }
    .hcmm-dropdown-btn:hover:not(:disabled) {
      background: #F5F5F4;
      border-color: rgba(154, 52, 18, 0.65);
    }
    .hcmm-dropdown-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    html.dark .hcmm-dropdown-btn {
      background: #1C1917;
      border-color: #44403C;
      color: #E7E5E4;
    }
    html.dark .hcmm-dropdown-btn:hover:not(:disabled) {
      background: #292524;
    }
    @media (min-width: 640px) {
      .hcmm-dropdown-card {
        padding: 0.85rem 1rem;
      }
      .hcmm-dropdown-group {
        flex-direction: row;
        align-items: center;
        gap: 0.65rem;
      }
      .hcmm-dropdown-select {
        flex: 1 1 auto;
      }
      .hcmm-dropdown-tools {
        flex-direction: row;
        align-items: center;
      }
      .hcmm-dropdown-search-wrap {
        flex: 1 1 auto;
      }
    }
    @media (min-width: 1024px) {
      .hcmm-dropdown-row {
        flex-direction: row;
        align-items: center;
        gap: 0.75rem;
      }
      .hcmm-dropdown-group {
        flex: 1 1 0%;
        width: auto;
      }
      .hcmm-dropdown-tools {
        width: auto;
        flex: 0 0 auto;
      }
      .hcmm-dropdown-search-wrap {
        width: 230px;
        flex: 0 0 230px;
      }
    }
    .hcmm-dot-btn {
      width: 0.6rem;
      height: 0.6rem;
      border-radius: 9999px;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .hcmm-dot-btn.active {
      width: 1.25rem;
      background: #F59E0B;
    }
    .hcmm-dot-btn:not(.active) {
      background: rgba(255, 255, 255, 0.42);
    }
    .hcmm-dot-btn:not(.active):hover {
      background: rgba(255, 255, 255, 0.78);
    }
    .hcmm-zoom-bar {
      top: 0.5rem;
      right: 0.5rem;
      max-width: calc(100% - 1rem);
      justify-content: flex-end;
    }
    .hcmm-zoom-cap {
      bottom: 0.5rem;
      left: 0.5rem;
      max-width: 90%;
    }
    @media (min-width: 640px) {
      .hcmm-grid-16 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.625rem;
        padding: 0.875rem;
      }
      .hcmm-card2-pad {
        padding: 1.5rem;
      }
      .hcmm-stanza-pad {
        padding: 1.5rem;
      }
      .hcmm-shani-side {
        width: 195px;
      }
      .hcmm-hero-img {
        max-height: 340px;
      }
      .hcmm-stage-hero {
        height: 340px;
      }
      .hcmm-stage-landscape {
        height: 300px;
      }
      .hcmm-stage-default {
        height: 280px;
      }
      .hcmm-stage-compact {
        height: 205px;
      }
      .hcmm-stage-side {
        width: 185px;
        height: 215px;
      }
      .hcmm-zoom-bar {
        top: 0.625rem;
        right: 0.625rem;
      }
      .hcmm-zoom-cap {
        bottom: 0.625rem;
        left: 0.625rem;
        max-width: 78%;
      }
    }
    @media (min-width: 1024px) {
      .hcmm-card2-pad {
        padding: 2rem;
      }
      .hcmm-shani-side {
        width: 220px;
      }
      .hcmm-hero-img {
        max-height: 400px;
      }
      .hcmm-stage-hero {
        height: 400px;
      }
      .hcmm-stage-landscape {
        height: 345px;
      }
    }
    .hcmm-stotra-divider-wrap {
      margin-top: 2rem;
      padding-top: 1.35rem;
      border-top: 2px dashed rgba(154, 52, 18, 0.35);
    }
    .hcmm-stotra-divider-first {
      margin-bottom: 0.75rem;
    }
    .hcmm-stotra-banner {
      width: 100%;
      border-radius: 0.75rem;
      border: 1px solid;
      padding: 0.7rem 1.1rem;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }
    .hcmm-stotra-banner h4 {
      margin: 0;
      font-family: 'Noto Serif Kannada', Georgia, serif;
      font-weight: 700;
      font-size: 1.05rem;
      line-height: 1.4;
      letter-spacing: 0.01em;
    }
    @media (min-width: 640px) {
      .hcmm-stotra-banner h4 {
        font-size: 1.25rem;
      }
    }
    .hcmm-stotra-banner-0 { border-color: #FDA4AF; background: linear-gradient(90deg, #FFF1F2 0%, #FFFBEB 50%, #FFF1F2 100%); color: #881337; }
    .hcmm-stotra-banner-1 { border-color: #A5B4FC; background: linear-gradient(90deg, #EEF2FF 0%, #F0F9FF 50%, #EEF2FF 100%); color: #312E81; }
    .hcmm-stotra-banner-2 { border-color: #FCD34D; background: linear-gradient(90deg, #FFFBEB 0%, #FFF7ED 50%, #FFFBEB 100%); color: #78350F; }
    .hcmm-stotra-banner-3 { border-color: #6EE7B7; background: linear-gradient(90deg, #ECFDF5 0%, #F0FDFA 50%, #ECFDF5 100%); color: #064E3B; }
    .hcmm-stotra-banner-4 { border-color: #D8B4FE; background: linear-gradient(90deg, #FAF5FF 0%, #FDF4FF 50%, #FAF5FF 100%); color: #581C87; }
    html.dark .hcmm-stotra-banner-0 { border-color: rgba(190, 18, 60, 0.7); background: linear-gradient(90deg, rgba(76, 5, 25, 0.65) 0%, #1C1917 50%, rgba(76, 5, 25, 0.65) 100%); color: #FECDD3; }
    html.dark .hcmm-stotra-banner-1 { border-color: rgba(67, 56, 202, 0.7); background: linear-gradient(90deg, rgba(30, 27, 75, 0.65) 0%, #1C1917 50%, rgba(30, 27, 75, 0.65) 100%); color: #C7D2FE; }
    html.dark .hcmm-stotra-banner-2 { border-color: rgba(217, 119, 6, 0.7); background: linear-gradient(90deg, rgba(69, 26, 3, 0.65) 0%, #1C1917 50%, rgba(69, 26, 3, 0.65) 100%); color: #FDE68A; }
    html.dark .hcmm-stotra-banner-3 { border-color: rgba(4, 120, 87, 0.7); background: linear-gradient(90deg, rgba(2, 44, 34, 0.65) 0%, #1C1917 50%, rgba(2, 44, 34, 0.65) 100%); color: #A7F3D0; }
    html.dark .hcmm-stotra-banner-4 { border-color: rgba(126, 34, 206, 0.7); background: linear-gradient(90deg, rgba(59, 7, 100, 0.65) 0%, #1C1917 50%, rgba(59, 7, 100, 0.65) 100%); color: #E9D5FF; }
    @media (prefers-reduced-motion: reduce) {
      .animate-mantra-reveal,
      .animate-gayatri-orbit,
      .animate-gayatri-sun,
      .animate-bija-glow,
      .animate-river-flow,
      .animate-ring-pulse {
        animation: none;
      }
    }
    .hidden,
    .hcmm-dropdown-btn.hidden,
    .hcmm-carousel-btn.hidden {
      display: none !important;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col bg-[#FBF8F3] dark:bg-stone-950 text-[#1C1613] dark:text-stone-100 transition-colors overflow-x-hidden">
  <div id="missingMediaPackBanner" role="alert" class="hidden w-full bg-amber-50 border-b border-amber-300 px-4 py-2.5 text-xs text-amber-950 text-center">
    <strong>Notice:</strong> Embedded media packs were stripped or truncated by the page editor. For all <strong>352 HD images &amp; 3 HD videos</strong> to appear, upload or open the complete downloaded <strong>nitya-pathana-complete-2k.html</strong> file instead of pasting into a size-limited HTML box.
  </div>
  <div id="gmpQuotaBanner" role="alert" class="hidden sticky top-0 z-50 bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-xs md:text-sm text-amber-900 flex items-center justify-between gap-4 shadow-sm">
    <span class="flex-1 text-center">Google Maps Platform quota reached. If you are the app owner, visit <a href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-amber-950 hover:text-amber-800">maps developer site</a> for instructions to update your account.</span>
    <button type="button" onclick="document.getElementById('gmpQuotaBanner').classList.add('hidden');" class="shrink-0 text-amber-700 hover:text-amber-900 font-medium cursor-pointer">Dismiss</button>
  </div>
  <!-- Single-Line Top Header: Language (Left) | Title + Voice Search Mic (Center) | Theme & HIMANTH Logo (Right) -->
  <header class="sticky top-0 z-30 w-full bg-[#FBF8F3]/95 dark:bg-stone-950/95 backdrop-blur border-b border-stone-200 dark:border-stone-800 px-2.5 sm:px-4 py-1.5 sm:py-2">
    <div class="hcmm-top-header-inner">
      <div class="hcmm-hdr-lang">
        <label for="langSelect" class="flex items-center gap-1 text-xs font-bold text-stone-700 dark:text-stone-300 shrink-0">
          <span>🌐</span>
          <span class="hidden xl:inline">ಭಾಷೆ / Language:</span>
        </label>
        <select id="langSelect" onchange="selectedLang=this.value; renderAll();" class="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412] cursor-pointer" style="max-width:215px;">
          ${SUPPORTED_LANGUAGES.map(
            (lang) =>
              `<option value="${lang.code}">${lang.labelNative} — ${lang.labelEn}</option>`
          ).join("")}
        </select>
        <span id="standaloneAdminBadge" class="hidden px-2 py-1 rounded-md bg-emerald-700 text-white text-[10.5px] font-bold whitespace-nowrap">Admin</span>
      </div>

      <div class="hcmm-hdr-center">
        <a href="#top" onclick="selectMainTab(MAIN_CATEGORY_TABS[0].id); return false;" class="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 font-serif-sacred whitespace-nowrap shrink-0 text-center" style="text-decoration:none;">
          ನಿತ್ಯ ಪಠಣ · Nitya Pathana
        </a>
      </div>

      <div class="hcmm-hdr-right">
        <button type="button" onclick="toggleDarkMode()" class="px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 cursor-pointer shrink-0" title="Toggle Light / Dark Sanctum Mode">
          🌙 / ☀️
        </button>
        <button type="button" onclick="openAdminPortalModal()" class="p-0.5 sm:p-1 rounded-lg bg-white/95 hover:bg-white border border-stone-300 dark:border-stone-600 shadow-2xs transition-transform active:scale-95 flex items-center justify-center shrink-0 cursor-pointer" title="HIMANTH" aria-label="HIMANTH Admin Portal">
          <img src="${headerLogoSrc}" alt="HIMANTH" class="h-8 sm:h-9 w-auto max-w-none object-contain block" />
        </button>
      </div>
    </div>
  </header>

  <!-- Admin-Only Control Bar (Completely hidden in normal public view) -->
  <div id="standaloneAdminBar" class="hidden w-full bg-emerald-950 text-emerald-100 border-b border-emerald-700/60 px-3 sm:px-6 py-2">
    <div class="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="font-semibold flex items-center gap-2">
        <span style="width:8px;height:8px;border-radius:9999px;background:#34D399;display:inline-block;"></span>
        <span>Admin Mode Unlocked — Edit controls visible across mantras, tabs &amp; images</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openStandaloneMantraEditor();" class="px-2.5 py-1 rounded-md bg-emerald-800 hover:bg-emerald-700 text-white font-semibold cursor-pointer border border-emerald-500/40">✎ Edit Active Mantra &amp; Tabs</button>
        <button type="button" onclick="openMainTabHeaderMediaAdmin();" class="px-2.5 py-1 rounded-md bg-amber-700 hover:bg-amber-600 text-white font-semibold cursor-pointer border border-amber-400/40">🖼️ + Main Tab Image</button>
        <button type="button" onclick="lockAdminPortal();" class="px-2.5 py-1 rounded-md bg-stone-800 hover:bg-red-800 text-stone-100 font-semibold cursor-pointer border border-stone-600">🔒 Exit Admin Mode</button>
      </div>
    </div>
  </div>

  <!-- Word / Excel-Style Two-Row Top Tab Navigation (Zero Horizontal Scrolling) -->
  <nav aria-label="Mantra Category and Sub-Tab Navigation" class="w-full bg-[#ECE5D8] dark:bg-stone-900 border-b border-stone-300 dark:border-stone-700">
    <!-- Row 1 — All Main Category Tabs + Devi Purana & Kunjika in ONE Single Line on Desktop -->
    <div class="max-w-[1440px] mx-auto px-1.5 sm:px-3 pt-1.5">
      <div id="mainTabsRow" role="tablist" aria-label="Main Category Tabs" class="hcmm-main-tabs-wrap"></div>
    </div>

    <!-- Row 2 — Full-Width Sub-Tabs Directly Below Main Tabs (Clean Mantra Names, NO # numbers, Wrapped) -->
    <div class="w-full bg-white dark:bg-stone-950 border-t-2 border-[#9A3412]">
      <div class="max-w-[1440px] mx-auto px-2 sm:px-4 py-2">
        <div id="subTabsRow" role="tablist" aria-label="Mantra Sub-Tabs" class="hcmm-sub-tabs-wrap"></div>
      </div>
    </div>
  </nav>

  <!-- Main Full-Width Sacred Sanctum Workspace (#00–#59 Dropdown + Optional Main Tab Banner + Mantra Content) -->
  <main class="max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex-1 flex flex-col gap-5 items-stretch">
    <div class="hcmm-dropdown-card">
      <div class="hcmm-dropdown-row">
        <div class="hcmm-dropdown-group">
          <label for="topMantraDropdown" class="hcmm-dropdown-label">
            <span aria-hidden="true">📜</span>
            <span>ಮಂತ್ರ ಆಯ್ಕೆ / Select Mantra (<span id="dropdownFilteredCount">${mantras.length}</span>):</span>
          </label>
          <select id="topMantraDropdown" onchange="if(this.value) selectMantraTab(this.value);" class="hcmm-dropdown-select"></select>
        </div>

        <div class="hcmm-dropdown-tools">
          <div class="hcmm-dropdown-search-wrap">
            <input id="searchInput" type="search" inputmode="search" autocomplete="off" aria-label="Search mantras by name, deity, or number (supports voice input)" oninput="renderAll();" onkeydown="if(event.key==='Enter'){event.preventDefault();jumpToStandaloneSearchMatch(this.value);}" placeholder="ಮಂತ್ರ ಹುಡುಕಿ / Search..." class="hcmm-dropdown-search" />
          </div>
          <div class="hcmm-dropdown-btns">
            <button type="button" id="topResetFilterBtn" onclick="resetFiltersAndSearch();" class="hidden hcmm-dropdown-btn">↺ ಮರುಹೊಂದಿಸಿ</button>
            <button type="button" id="topPrevMantraBtn" onclick="prevMantra();" class="hcmm-dropdown-btn">← ಹಿಂದೆ</button>
            <button type="button" id="topNextMantraBtn" onclick="nextMantra();" class="hcmm-dropdown-btn">ಮುಂದೆ →</button>
            <button type="button" id="standaloneMediaAdminBtn" onclick="handleTopAdminMediaClick();" class="hidden px-3 py-2 text-xs font-semibold rounded-xl border transition-colors items-center gap-1.5 whitespace-nowrap cursor-pointer bg-emerald-700 text-white border-emerald-600" style="height:42px;">Manage Hero Media</button>
            <button type="button" id="standaloneEditMantraBtn" onclick="openStandaloneMantraEditor();" class="hidden px-3 py-2 text-xs font-semibold rounded-xl border transition-colors items-center gap-1.5 whitespace-nowrap cursor-pointer bg-[#9A3412] text-white border-[#9A3412]" style="height:42px;">✎ Edit Mantra</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Admin-Only Unassigned Entry Notice (Hidden in normal public view) -->
    <div id="standaloneUnassignedNote" class="hidden rounded-xl border border-amber-400 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-600/50 px-4 py-2.5 flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200"></div>

    <!-- Optional Main Tab Header Carousel Slot (Hidden in public view when empty) -->
    <div id="standaloneMainTabBannerSlot"></div>

    <!-- Full-Width Sanctum Content Workspace -->
    <section id="rightMainWorkspace" class="w-full min-w-0 space-y-6"></section>
  </main>

  <!-- Footer -->
  <footer class="border-t border-stone-200 dark:border-stone-800 bg-[#F4EFE6]/60 dark:bg-stone-900/50 px-4 sm:px-8 py-6 mt-12">
    <div class="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-stone-600 dark:text-stone-400 text-center">
      <div>
        <span class="font-semibold text-stone-900 dark:text-stone-200">
          ನಿತ್ಯ ಪಠಣ — ಪ್ರತಿನಿತ್ಯ ಪೂಜಾ ವಿಧಿ (Nitya Pathana · <span id="footerTotalCount">${mantras.length}</span> Complete Mantras)
        </span>
        <span class="mx-2">·</span>
        <span>ಕನ್ನಡ, ಸಂಸ್ಕೃತ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ದೈನಂದಿನ ಮಂತ್ರ ಪಠಣ</span>
      </div>
    </div>
  </footer>

  <!-- Password-Protected HIMANTH Admin Portal & Add Mantra Studio Modal -->
  <div id="addMantraModal" onclick="if(event.target===this) closeAddModal();" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/75 backdrop-blur-xs p-4">
    <div onclick="event.stopPropagation()" class="bg-[#FBF8F3] dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
      <div class="flex items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${headerLogoSrc}" alt="HIMANTH Meditation" class="h-8 w-auto object-contain bg-white rounded-md p-0.5 border border-stone-200 shrink-0" />
          <h3 class="text-base sm:text-lg font-bold font-serif-sacred truncate">ಅಡ್ಮಿನ್ ನಿಯಂತ್ರಣ · Admin Mantra Studio</h3>
        </div>
        <button type="button" onclick="closeAddModal()" class="text-sm font-bold px-2.5 py-1 rounded hover:bg-stone-200 dark:hover:bg-stone-800 cursor-pointer">✕</button>
      </div>

      <!-- Password Lock Pane -->
      <div id="adminPortalLockPane" class="space-y-4 text-center py-2">
        <div id="adminPortalClockBox" class="rounded-xl border border-amber-500/40 bg-[#140E0B] text-white p-3.5 shadow-sm"></div>
        <p class="text-xs text-stone-600 dark:text-stone-400">ಹೊಸ ಮಂತ್ರಗಳನ್ನು ಸೇರಿಸಲು ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಬದಲಾವಣೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಅಡ್ಮಿನ್ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.<br />Enter admin password to add mantras or manage website media.</p>
        <input id="adminPortalPassInput" type="password" onkeydown="if(event.key==='Enter'){event.preventDefault(); unlockAdminPortal();}" placeholder="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Enter Admin Password..." class="w-full px-4 py-2.5 text-center text-sm font-mono tracking-widest rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]" />
        <p id="adminPortalPassErr" class="hidden text-xs font-medium text-red-600 dark:text-red-400"></p>
        <div class="flex items-center justify-center gap-3">
          <button type="button" onclick="closeAddModal()" class="px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 cursor-pointer">Cancel</button>
          <button type="button" id="adminPortalUnlockBtn" onclick="unlockAdminPortal()" class="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white cursor-pointer">ಅನ್‌ಲಾಕ್ (Unlock Admin)</button>
        </div>
      </div>

      <!-- Unlocked Admin Studio Pane -->
      <div id="adminPortalContentPane" class="hidden space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-amber-50/80 dark:bg-stone-800/70 border border-amber-300/60 dark:border-stone-700">
          <span class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">✓ Admin Session Active — Mantra &amp; Media Controls Unlocked</span>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="closeAddModal(); handleTopAdminMediaClick();" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white dark:bg-stone-900 border border-[#9A3412]/40 text-[#9A3412] dark:text-amber-300 cursor-pointer">🖼️ ಚಿತ್ರ/ವಿಡಿಯೋ ನಿರ್ವಹಣೆ</button>
            <button type="button" onclick="lockAdminPortal()" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-red-700 hover:bg-red-800 text-white cursor-pointer">ಲಾಕ್ ಮಾಡಿ (Lock)</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold mb-1">ಮಂತ್ರದ ಶೀರ್ಷಿಕೆ / Title (Kannada) *</label>
            <input id="newTitleKn" type="text" placeholder="ಉದಾ: ಶ್ರೀ ವಿಷ್ಣು ಸಹಸ್ರನಾಮ" class="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">English Title</label>
            <input id="newTitleEn" type="text" placeholder="e.g. Sri Vishnu Sahasranama" class="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">ದೇವತಾ ವಿಭಾಗ / Deity Category</label>
            <select id="newDeityCat" class="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800">
              <option value="ganesha">ಶ್ರೀ ಮಹಾಗಣಪತಿ (Ganesha)</option>
              <option value="shiva">ಶ್ರೀ ಸದಾಶಿವ (Shiva)</option>
              <option value="devi">ಶ್ರೀ ದೇವಿ (Devi)</option>
              <option value="saraswati_lakshmi">ಶ್ರೀ ಗಾಯತ್ರಿ / ಮಹಾಲಕ್ಷ್ಮಿ / ಸರಸ್ವತಿ</option>
              <option value="dattatreya_hanuman">ಶ್ರೀ ದತ್ತಾತ್ರೇಯ / ಆಂಜನೇಯ / ನವಗ್ರಹ</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">ವೆಬ್‌ಸೈಟ್ ಆಡಿಯೋ ಫೈಲ್ ಪಾತ್ / Website Audio Path</label>
            <input id="newAudioUrl" type="text" placeholder="audio/my-mantra.mp3" class="w-full px-3 py-2 text-sm font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">ಮಂತ್ರದ ಸಾಲುಗಳು / Mantra Stanzas (Separate stanzas with a blank line) *</label>
          <textarea id="newLyricsKn" rows="5" placeholder="ಮಂತ್ರದ ಪ್ರತಿ ಶ್ಲೋಕವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ..." class="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">ಮಂತ್ರದ ಭಾವಾರ್ಥ / Meaning (Kannada / English)</label>
          <textarea id="newMeaningKn" rows="3" placeholder="ಮಂತ್ರದ ಪ್ರತಿಪದಾರ್ಥ ಮತ್ತು ಭಾವಾರ್ಥ..." class="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800"></textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="closeAddModal()" class="px-4 py-2 text-xs font-semibold rounded-lg border border-stone-300 cursor-pointer">ರದ್ದುಮಾಡಿ (Cancel)</button>
          <button type="button" onclick="saveNewMantraModal()" class="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] text-white cursor-pointer">ಮಂತ್ರವನ್ನು ಉಳಿಸಿ (Save Mantra)</button>
        </div>
      </div>
    </div>
  </div>


  <!-- Fluid Non-Modal In-Place Expanding 16:9 4K Visual View (Zero Popup Chrome & Zero Center Jump) -->
  <div id="fullPageZoomModal" onclick="if(event.target===this) closeFullPageZoom();" class="fixed inset-0 z-50 w-full hidden bg-[#090605]/84 backdrop-blur-[2px] overflow-hidden overscroll-contain">
    <div id="fpZoomPanel" onclick="event.stopPropagation()" class="group aspect-video rounded-xl border border-amber-500/45 shadow-2xl overflow-hidden flex items-center justify-center relative" style="background:radial-gradient(circle at center, #241710 0%, #140E0B 60%, #090605 100%);">
      <div id="fpZoomStage" class="w-full h-full flex items-center justify-center overflow-hidden"></div>
      <div class="hcmm-zoom-bar absolute z-20 flex flex-wrap items-center gap-1.5">
        <div id="fpZoomSwitcher" class="hidden items-center gap-0.5 bg-black/75 backdrop-blur-xs border border-amber-500/40 rounded-lg p-0.5">
          <button type="button" id="fpModeImageBtn" onclick="setFullPageZoomTab('image')" class="px-2 py-1 rounded text-[11px] font-semibold cursor-pointer text-amber-200 hover:bg-stone-800/80">🖼️ ಚಿತ್ರ</button>
          <button type="button" id="fpModeAnimBtn" onclick="setFullPageZoomTab('animation')" class="px-2 py-1 rounded text-[11px] font-semibold cursor-pointer text-amber-200 hover:bg-stone-800/80">✨ ಅನಿಮೇಷನ್</button>
          <button type="button" id="fpModeBothBtn" onclick="setFullPageZoomTab('both')" class="px-2 py-1 rounded text-[11px] font-semibold cursor-pointer text-amber-200 hover:bg-stone-800/80">🔀 ಎರಡೂ</button>
        </div>
        <button type="button" id="fpZoomDownloadBtn" onclick="downloadHighResImg(fullPageZoomState.imageSrc, fullPageZoomState.title)" title="Download 4K UHD 3840x2160 (16:9) PNG" class="hidden px-2.5 py-1.5 rounded-lg bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border border-amber-400/50 backdrop-blur-xs text-[11px] font-semibold items-center gap-1 cursor-pointer shadow-md">
          <span>⬇ 4K 16:9</span>
        </button>
        <button type="button" onclick="closeFullPageZoom()" class="px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-stone-800 text-amber-200 border border-amber-400/50 backdrop-blur-xs text-xs font-bold cursor-pointer shadow-md">✕ Close</button>
      </div>
      <div class="hcmm-zoom-cap pointer-events-none absolute z-20 rounded-lg bg-black/70 backdrop-blur-xs border border-amber-500/30 px-3 py-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
        <div id="fpZoomTitle" class="text-xs font-bold text-amber-300 font-serif-sacred truncate"></div>
        <div id="fpZoomSub" class="text-[10.5px] text-stone-200/90 truncate"></div>
      </div>
    </div>
  </div>

  <!-- Password-Protected Image Download Modal (No Program Links / Zero Clues) -->
  <div id="imageDownloadLockModal" onclick="if(event.target===this) closeImageDownloadLock();" class="fixed inset-0 z-[70] hidden items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto">
    <div onclick="event.stopPropagation()" class="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl my-8">
      <div class="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DAC6] dark:border-stone-800">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#9A2B1E]/10 dark:bg-amber-500/10 text-[#9A2B1E] dark:text-amber-400 flex items-center justify-center shrink-0">🔒</div>
          <div>
            <h2 class="text-lg font-bold text-stone-900 dark:text-stone-100">ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ · Enter Password to Download Image</h2>
          </div>
        </div>
        <button type="button" onclick="closeImageDownloadLock()" class="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer font-bold">✕</button>
      </div>
      <form onsubmit="event.preventDefault(); unlockImageDownload();" class="pt-5 space-y-5 text-center">
        <div class="w-14 h-14 rounded-2xl bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center mx-auto text-2xl">🛡️</div>
        <div class="flex items-center gap-3 p-2.5 rounded-xl border border-amber-500/30 bg-[#140E0B] text-left">
          <img id="dlPreviewImg" src="" alt="" class="w-16 h-10 object-contain rounded bg-black/50 shrink-0" />
          <div class="min-w-0 flex-1">
            <div id="dlPreviewTitle" class="text-xs font-bold text-amber-200 truncate"></div>
            <div class="text-[11px] text-stone-300">4K 16:9 High-Resolution PNG</div>
          </div>
        </div>
        <div id="innerImageClockBox" class="rounded-xl border border-amber-500/40 bg-[#140E0B] text-white p-4 shadow-sm"></div>
        <div class="space-y-1">
          <p class="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">ಚಿತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.<br />Enter password to unlock and download image.</p>
        </div>
        <div>
          <input id="imgDlPassInput" type="password" placeholder="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Enter Password..." class="w-full px-4 py-3 text-center text-base font-mono tracking-widest rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A2B1E]" />
          <p id="imgDlPassErr" class="hidden text-xs font-medium text-red-600 dark:text-red-400 mt-2">ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password. Please try again.</p>
        </div>
        <div class="flex items-center justify-center gap-3">
          <button type="button" onclick="closeImageDownloadLock()" class="px-4 py-2.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer">Cancel</button>
          <button type="submit" class="px-6 py-2.5 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7D2218] text-white transition-colors cursor-pointer">ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (Unlock & Download)</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Password-Protected Custom Image Upload / Carousel Manager Modal -->
  <div id="customMediaAdminModal" onclick="if(event.target===this) closeCustomMediaAdmin();" class="fixed inset-0 z-[75] hidden items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto">
    <div onclick="event.stopPropagation()" class="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl my-8 space-y-5">
      <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E5DAC6] dark:border-stone-800">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">ಚಿತ್ರ / ವಿಡಿಯೋ ಸೇರಿಸಿ · Custom Media Manager</h3>
          <p id="mediaAdminTargetLabel" class="text-xs text-[#9A3412] dark:text-amber-400 font-semibold mt-0.5"></p>
        </div>
        <button type="button" onclick="closeCustomMediaAdmin();" class="px-2.5 py-1 rounded-lg text-sm font-bold text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer">✕</button>
      </div>

      <div id="mediaAdminLockPane" class="space-y-4 text-center">
        <div id="mediaAdminClockBox" class="rounded-xl border border-amber-500/40 bg-[#140E0B] text-white p-3.5 shadow-sm"></div>
        <p class="text-xs text-stone-600 dark:text-stone-400">ಚಿತ್ರ ಅಥವಾ ವಿಡಿಯೋ/ಅನಿಮೇಷನ್ ಸೇರಿಸಲು ಮತ್ತು ತೆಗೆಯಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.<br />Enter password to enable adding or removing images &amp; videos.</p>
        <input id="mediaAdminPassInput" type="password" onkeydown="if(event.key==='Enter'){event.preventDefault(); unlockCustomMediaAdmin();}" placeholder="ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Enter Password..." class="w-full px-4 py-2.5 text-center text-sm font-mono tracking-widest rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]" />
        <p id="mediaAdminPassErr" class="hidden text-xs font-medium text-red-600 dark:text-red-400"></p>
        <div class="flex items-center justify-center gap-3">
          <button type="button" onclick="closeCustomMediaAdmin();" class="px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 cursor-pointer">Cancel</button>
          <button type="button" id="mediaAdminUnlockBtn" onclick="unlockCustomMediaAdmin();" class="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white cursor-pointer">🔓 ಅನ್‌ಲಾಕ್ (Unlock)</button>
        </div>
      </div>

      <div id="mediaAdminManagePane" class="hidden space-y-4">
        <div class="p-3.5 rounded-xl bg-white dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-stone-800 dark:text-stone-200">ಹೊಸ ಚಿತ್ರ / ವಿಡಿಯೋ ಅನಿಮೇಷನ್ ಸೇರಿಸಿ (Direct to this slot)</span>
            <button type="button" onclick="lockStandaloneMediaAdmin();" class="text-[11px] font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer">🔒 ಲಾಕ್ ಮಾಡಿ (Lock Session)</button>
          </div>
          <input id="mediaAdminCaptionInput" type="text" placeholder="ಐಚ್ಛಿಕ ಶೀರ್ಷಿಕೆ / Optional Caption..." class="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100" />
          <label class="w-full py-3 px-4 rounded-xl border-2 border-dashed border-[#9A3412]/45 bg-[#FAF6EE] dark:bg-stone-900 hover:bg-amber-50 dark:hover:bg-stone-800 flex items-center justify-center gap-2 text-xs font-semibold text-[#9A3412] dark:text-amber-300 cursor-pointer transition-colors">
            <span>📁 ಚಿತ್ರ / ವಿಡಿಯೋ ಆಯ್ಕೆ ಮಾಡಿ (Upload Images or Animations)</span>
            <input id="mediaAdminFileInput" type="file" accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm" multiple onchange="handleStandaloneMediaFileSelect(this.files); this.value='';" class="hidden" />
          </label>
          <p id="mediaAdminStatus" class="hidden text-xs font-medium text-emerald-700 dark:text-emerald-400"></p>
        </div>

        <div id="mediaAdminDefaultRow" class="p-3 rounded-xl bg-white dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-stone-800 dark:text-stone-200">ಮೂಲ ಚಿತ್ರ / ಅನಿಮೇಷನ್ ಸ್ಥಿತಿ (Built-in Default Visual)</div>
            <div id="mediaAdminDefaultStatus" class="text-[11px] text-stone-600 dark:text-stone-400"></div>
          </div>
          <button type="button" id="mediaAdminToggleDefaultBtn" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"></button>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-bold text-stone-700 dark:text-stone-300">ಸೇರಿಸಿದ ಚಿತ್ರ / ವಿಡಿಯೋಗಳು (<span id="mediaAdminCount">0</span>)</div>
          <div id="mediaAdminList" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto"></div>
        </div>

        <div class="flex justify-end pt-2 border-t border-[#E5DAC6] dark:border-stone-800">
          <button type="button" onclick="closeCustomMediaAdmin();" class="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white cursor-pointer">ಮುಗಿದಿದೆ (Done)</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Admin-Only Mantra & Tab Assignment Editor Modal (Hidden unless Admin Mode unlocked) -->
  <div id="standaloneMantraEditorModal" onclick="if(event.target===this) closeStandaloneMantraEditor();" class="fixed inset-0 z-[80] hidden items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto">
    <div onclick="event.stopPropagation()" class="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl my-8 space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E5DAC6] dark:border-stone-800">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">Edit Mantra &amp; Main Tab Assignments</h3>
          <p id="editMantraSubtitle" class="text-xs text-[#9A3412] dark:text-amber-400 font-semibold mt-0.5"></p>
        </div>
        <button type="button" onclick="closeStandaloneMantraEditor();" class="px-2.5 py-1 rounded-lg text-sm font-bold text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer">✕</button>
      </div>
      <div class="space-y-3 text-xs">
        <div>
          <label class="font-bold block mb-1">Title (Kannada / Primary)</label>
          <input id="editMantraTitleKn" type="text" class="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="font-bold block mb-1">Title (English)</label>
            <input id="editMantraTitleEn" type="text" class="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100" />
          </div>
          <div>
            <label class="font-bold block mb-1">Title (Devanagari / Sanskrit)</label>
            <input id="editMantraTitleSa" type="text" class="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100" />
          </div>
        </div>
        <div>
          <label class="font-bold block mb-1">Overall Meaning (Kannada)</label>
          <textarea id="editMantraMeaningKn" rows="3" class="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"></textarea>
        </div>
        <div>
          <label class="font-bold block mb-1">Overall Meaning (English)</label>
          <textarea id="editMantraMeaningEn" rows="3" class="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"></textarea>
        </div>
        <div class="pt-2 border-t border-stone-200 dark:border-stone-800">
          <div class="font-bold mb-2">Assign to Main Category Tabs (check multiple for shared mantras):</div>
          <div id="editMantraTabsGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
        </div>
        <p id="editMantraStatus" class="hidden text-xs font-semibold text-emerald-700 dark:text-emerald-400"></p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5DAC6] dark:border-stone-800">
        <button type="button" onclick="resetStandaloneMantraOverride();" class="px-3 py-2 text-xs font-semibold rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer">↺ Restore Original</button>
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeStandaloneMantraEditor();" class="px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 cursor-pointer">Cancel</button>
          <button type="button" onclick="saveStandaloneMantraEditor();" class="px-5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white cursor-pointer">Save Changes</button>
        </div>
      </div>
    </div>
  </div>

  <!--HCMM_EMBEDDED_MEDIA_PACKS-->
  <script>
    const IS_HOSTED_MEDIA_MODE = ${isHostedMode ? "true" : "false"};
    const IMG_PACK = ${safeJson(activePack)};
    let HCMM_HYDRATED_MEDIA_COUNT = 0;
    (function hydrateEmbeddedMediaPacks() {
      const nodes = document.querySelectorAll('script.hcmm-media-pack[type="application/json"]');
      for (let i = 0; i < nodes.length; i++) {
        try {
          const txt = nodes[i].textContent;
          if (txt && txt.length > 2) {
            const chunk = JSON.parse(txt);
            for (const k in chunk) {
              if (Object.prototype.hasOwnProperty.call(chunk, k)) {
                IMG_PACK[k] = chunk[k];
                HCMM_HYDRATED_MEDIA_COUNT += 1;
              }
            }
          }
        } catch (err) {
          console.error('Nitya Pathana media pack chunk ' + (i + 1) + ' hydration error:', err);
        } finally {
          try { nodes[i].textContent = ''; } catch (e) {}
        }
      }
      if (!IS_HOSTED_MEDIA_MODE && HCMM_HYDRATED_MEDIA_COUNT === 0 && Object.keys(IMG_PACK).length === 0) {
        const warnEl = document.getElementById('missingMediaPackBanner');
        if (warnEl) warnEl.classList.remove('hidden');
      }
    })();
    const INITIAL_CUSTOM_MEDIA_MAP = ${safeJson(initialCustomMediaMap)};
    const INITIAL_HIDDEN_DEFAULT_SLOTS = ${safeJson(initialHiddenDefaultSlots)};
    const MAIN_CATEGORY_TABS = ${serializedMainTabs};
    const EXTERNAL_MAIN_NAV_LINKS = ${serializedExternalNavLinks};
    const INITIAL_MANTRA_OVERRIDES = ${serializedInitialOverrides};
    const INITIAL_TAB_ASSIGNMENTS = ${serializedInitialTabAssignments};
    const PUBLIC_BASE_URL = ${safeJson(publicOrigin)};
    function canReachBackendApi() {
      try {
        if (IS_HOSTED_MEDIA_MODE) return false;
        if (!PUBLIC_BASE_URL || !window.location) return false;
        if (window.location.protocol === 'file:' || window.location.origin === 'null') return false;
        const isPrivatePreviewHost = /:\\/\\/ais-(?:dev|pre)-[^/]+\\.run\\.app/i.test(PUBLIC_BASE_URL);
        if (isPrivatePreviewHost && window.location.origin !== PUBLIC_BASE_URL) return false;
        return true;
      } catch (e) { return false; }
    }
    const MEDIA_BLOB_CACHE = {};
    const VIDEO_BLOB_CACHE = MEDIA_BLOB_CACHE;
    const MEDIA_PATH_BY_URL = {};
    const VIDEO_POSTER_BY_URL = {};
    const VIDEO_HAS_AUDIO_BY_URL = {};
    function dataUriToBlobUrl(key, dataUri) {
      if (MEDIA_BLOB_CACHE[key]) return MEDIA_BLOB_CACHE[key];
      try {
        const commaIdx = dataUri.indexOf(',');
        if (commaIdx > 0 && typeof Blob !== 'undefined' && typeof URL !== 'undefined' && URL.createObjectURL) {
          const meta = dataUri.slice(5, commaIdx);
          const mime = meta.split(';')[0] || 'application/octet-stream';
          const binStr = atob(dataUri.slice(commaIdx + 1));
          const len = binStr.length;
          if (len > 0) {
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
            const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
            MEDIA_BLOB_CACHE[key] = blobUrl;
            MEDIA_PATH_BY_URL[blobUrl] = key;
            return blobUrl;
          }
        }
      } catch (e) {}
      MEDIA_BLOB_CACHE[key] = dataUri;
      MEDIA_PATH_BY_URL[dataUri] = key;
      return dataUri;
    }
    function resolveInlinePosterDataUri(posterPath) {
      if (!posterPath) return '';
      if (IMG_PACK[posterPath]) return IMG_PACK[posterPath];
      return rImg(posterPath);
    }
    function bindVideoPoster(origPath, resolvedUrl) {
      let poster = '';
      if (/SankalpaMain_image_place_6b7e77fc\\.mp4/i.test(origPath)) {
        poster = resolveInlinePosterDataUri('/deity-art/sankalpa_main_poster.jpg');
      } else if (/Tab08_Annapoorneshwari_Stanza1_45661aeb\\.mp4/i.test(origPath)) {
        poster = resolveInlinePosterDataUri('/deity-art/tab08_annapoorna_stanza1_poster.jpg');
      } else if (/TAB__06_Stanza_1(?:_clean|_ca94800b)?\\.mp4/i.test(origPath)) {
        poster = resolveInlinePosterDataUri('/deity-art/tab06_traiyambaka_stanza1_poster.jpg');
      }
      if (poster) {
        VIDEO_POSTER_BY_URL[resolvedUrl] = poster;
        const vidData = IMG_PACK[origPath];
        if (vidData) {
          VIDEO_POSTER_BY_URL[vidData] = poster;
          VIDEO_HAS_AUDIO_BY_URL[vidData] = true;
        }
      }
      VIDEO_HAS_AUDIO_BY_URL[resolvedUrl] = true;
    }
    let HCMM_HOSTED_FAIL_COUNT = 0;
    let HCMM_HOSTED_FAIL_SHOWN = false;
    function notifyMissingHostedMedia() {
      HCMM_HOSTED_FAIL_COUNT += 1;
      if (HCMM_HOSTED_FAIL_SHOWN) return;
      const warnEl = document.getElementById('missingMediaPackBanner');
      if (!warnEl) return;
      HCMM_HOSTED_FAIL_SHOWN = true;
      warnEl.textContent = '';
      const strong = document.createElement('strong');
      if (IS_HOSTED_MEDIA_MODE) {
        strong.textContent = 'Media folder not found: ';
        warnEl.appendChild(strong);
        warnEl.appendChild(
          document.createTextNode(
            'Images and videos could not load from ' +
              (PUBLIC_BASE_URL || './') +
              '. Make sure the unzipped deity-art/ and assets/ folders from nitya-pathana-media.zip are uploaded there — or use the Complete All-in-One .html (~40 MB), which embeds all 352 images & 3 videos inside one file.'
          )
        );
      } else {
        strong.textContent = 'Notice: ';
        warnEl.appendChild(strong);
        warnEl.appendChild(
          document.createTextNode(
            'Some embedded images or videos could not load. Open or upload the complete downloaded nitya-pathana-complete-2k.html file (~40 MB) directly instead of pasting into a size-limited HTML box.'
          )
        );
      }
      warnEl.classList.remove('hidden');
    }
    function handleSacredVideoError(v) {
      if (!v) return;
      const cur = v.currentSrc || v.getAttribute('src') || '';
      const origPath = v.dataset.origPath || MEDIA_PATH_BY_URL[cur] || '';
      const fallback = origPath ? (IMG_PACK[origPath] || '') : '';
      if (v.dataset.dataUriTried !== '1' && fallback && cur !== fallback) {
        v.dataset.dataUriTried = '1';
        try {
          while (v.firstChild) v.removeChild(v.firstChild);
          const poster = VIDEO_POSTER_BY_URL[fallback] || VIDEO_POSTER_BY_URL[cur];
          if (poster) v.setAttribute('poster', poster);
          v.src = fallback;
          v.load();
          if (typeof playSacredVideoEl === 'function') playSacredVideoEl(v, false);
        } catch (e) {}
        return;
      }
      if (IS_HOSTED_MEDIA_MODE || !fallback) {
        notifyMissingHostedMedia();
      }
    }
    function handleSacredImgError(img) {
      if (!img) return;
      const cur = img.currentSrc || img.getAttribute('src') || '';
      const origPath = img.dataset.origPath || MEDIA_PATH_BY_URL[cur] || '';
      const fallback = origPath ? (IMG_PACK[origPath] || '') : '';
      if (img.dataset.dataUriTried !== '1' && fallback && cur !== fallback) {
        img.dataset.dataUriTried = '1';
        img.src = fallback;
        return;
      }
      if (IS_HOSTED_MEDIA_MODE || !fallback) {
        notifyMissingHostedMedia();
      }
    }
    document.addEventListener('error', function(e) {
      const t = e && e.target;
      if (!t || !t.tagName) return;
      if (t.tagName === 'VIDEO') handleSacredVideoError(t);
      else if (t.tagName === 'IMG') handleSacredImgError(t);
    }, true);
    function rImg(v) {
      if (typeof v === 'string') {
        if (MEDIA_BLOB_CACHE[v]) {
          return MEDIA_BLOB_CACHE[v];
        }
        if (IMG_PACK[v]) {
          const packed = IMG_PACK[v];
          const resolved = dataUriToBlobUrl(v, packed);
          if (/^data:video\\//i.test(packed)) {
            bindVideoPoster(v, resolved);
          }
          return resolved;
        }
        if (v.startsWith('/deity-art/') || v.startsWith('/assets/')) {
          const absUrl = PUBLIC_BASE_URL + v;
          if (/\\.mp4(?:\\?|$)/i.test(v)) bindVideoPoster(v, absUrl);
          return absUrl;
        }
        return v;
      }
      if (Array.isArray(v)) return v.map(rImg);
      if (v && typeof v === 'object') {
        const o = {};
        for (const k in v) {
          if (Object.prototype.hasOwnProperty.call(v, k)) o[k] = rImg(v[k]);
        }
        return o;
      }
      return v;
    }
    const GOOGLE_MAPS_API_KEY = ${safeJson((import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "").trim())};
    const YOGINI_64_VISUALS = rImg(${safeJson(YOGINI_64_STANZA_VISUALS)});
    const ASHTADASHA_18_VISUALS_JS = rImg(${safeJson(ASHTADASHA_18_VISUALS)});
    const SHANMUKHA_STANZA_VISUALS_JS = rImg(${safeJson(SHANMUKHA_STANZA_VISUALS)});
    const PILGRIMAGE_CIRCUITS = ${safeJson({
      shaktipeetha: SHAKTI_PEETHA_SITES,
      jyotirlinga: JYOTIRLINGA_SITES,
      shaktipeetha52: SHAKTI_PEETHA_52_SITES,
      yogini64: YOGINI_64_TEMPLE_SITES,
    })};
    window.gm_authFailure = function() {
      var b = document.getElementById('gmpQuotaBanner');
      if (b) b.classList.remove('hidden');
    };
    (function() {
      var origErr = console.error.bind(console);
      console.error = function() {
        for (var i = 0; i < arguments.length; i++) {
          if (typeof arguments[i] === 'string' && /OverQuotaMapError|QuotaExceededError/i.test(arguments[i])) {
            var b = document.getElementById('gmpQuotaBanner');
            if (b) b.classList.remove('hidden');
            break;
          }
        }
        origErr.apply(console, arguments);
      };
    })();
    function lsGet(k, fallback) {
      try { return window.localStorage ? window.localStorage.getItem(k) : fallback; } catch (e) { return fallback; }
    }
    function lsSet(k, v) {
      try { if (window.localStorage) window.localStorage.setItem(k, v); } catch (e) {}
    }

    const DEITY_VISUALS = rImg(${serializedDeities});
    const INITIAL_MANTRAS = rImg(${serializedMantras});
    const IMG_NAVADURGA = rImg(${safeJson(NAVADURGA_NINE_BASE64)});
    const NAVADURGA_SKANDAMATA_IMG = rImg(${safeJson(NAVADURGA_SKANDAMATA_SHANMUKHA_B64)});
    const NAVADURGA_SKANDAMATA_SHANMUKHA_IMG = NAVADURGA_SKANDAMATA_IMG;
    const IMG_PANCHAMUKHA = rImg(${safeJson(PANCHAMUKHA_SHIVA_BASE64)});
    const IMG_NAVAGRAHA = rImg(${safeJson(NAVAGRAHA_PLANETS_BASE64)});
    const IMG_DASHA_MAHAVIDYA = rImg(${safeJson(DASHA_MAHAVIDYA_TEN_BASE64)});
    const IMG_ASHTALAKSHMI = rImg(${safeJson(ASHTALAKSHMI_EIGHT_BASE64)});
    const IMG_MAHALAKSHMI_GOURI = rImg(${safeJson(MAHALAKSHMI_SWARNAGOURI_BASE64)});
    const IMG_JAPA_MANTRAS = rImg(${safeJson(JAPA_MANTRAS_ELEVEN_BASE64)});
    const IMG_KHADGAMALA = rImg(${safeJson(KHADGAMALA_AVARANAS_1_TO_6_BASE64)});
    const IMG_ASHTABHAIRAVA = rImg(${safeJson(ASHTABHAIRAVA_EIGHT_FORMS_BASE64)});
    const MAHAVIDYA_PORTRAITS = rImg(${safeJson(MAHAVIDYA_DEVI_PORTRAITS_B64)});
    const ASHTALAKSHMI_PORTRAITS = rImg(${safeJson(ASHTALAKSHMI_PORTRAITS_B64)});
    const MAHALAKSHMI_GOURI_PORTRAITS = rImg(${safeJson(MAHALAKSHMI_GOURI_PORTRAITS_B64)});
    const JAPA_PORTRAITS = rImg(${safeJson(JAPA_DEITY_PORTRAITS_B64)});
    const KHADGAMALA_STANZA_VISUALS = rImg(${safeJson(KHADGAMALA_STANZA_VISUALS)});
    const ASHTABHAIRAVA_STANZA_VISUALS = rImg(${safeJson(ASHTABHAIRAVA_STANZA_VISUALS)});
    const PANCHABRAHMA_FACE_PORTRAITS = rImg(${safeJson(PANCHABRAHMA_FACE_PORTRAITS_B64)});
    const SHATANGAYAR_MRITYUNJAYA_IMG = rImg(${safeJson(SHATANGAYAR_MRITYUNJAYA_B64)});
    const SHIVA_TANDAVA_PORTRAITS = rImg(${safeJson(SHIVA_TANDAVA_PORTRAITS_B64)});
    const MRITYUNJAYA_FORMS_PORTRAITS = rImg(${safeJson(MRITYUNJAYA_FORMS_PORTRAITS_B64)});
    const GAYATRI_STUTI_PORTRAITS = rImg(${safeJson(GAYATRI_STUTI_PORTRAITS_B64)});
    const SHAKTIPEETHA_PORTRAITS = rImg(${safeJson(SHAKTIPEETHA_PORTRAITS_B64)});
    const NAVAGRAHA_DEITY_PORTRAITS = rImg(${safeJson(NAVAGRAHA_DEITY_PORTRAITS_B64)});
    const IMG_DWADASHA_1_TO_6 = rImg(${safeJson(DWADASHA_LINGA_1_TO_6_B64)});
    const IMG_DWADASHA_7_TO_12 = rImg(${safeJson(DWADASHA_LINGA_7_TO_12_B64)});
    const DWADASHA_LINGA_STANZA_VISUALS = rImg(${safeJson(DWADASHA_LINGA_STANZA_VISUALS)});
    const IMG_GANESHA_1_TO_6 = rImg(${safeJson(DWADASHA_GANESHA_1_TO_6_B64)});
    const IMG_GANESHA_7_TO_12 = rImg(${safeJson(DWADASHA_GANESHA_7_TO_12_B64)});
    const DWADASHA_GANESHA_PORTRAITS = rImg(${safeJson(DWADASHA_GANESHA_PORTRAITS_B64)});
    const DWADASHA_GANESHA_STANZA_VISUALS = rImg(${safeJson(DWADASHA_GANESHA_STANZA_VISUALS)});
    const IMG_TRIDEVI_GRID = rImg(${safeJson(TRIDEVI_FOUR_FORMS_GRID_B64)});
    const TRIDEVI_PORTRAITS = rImg(${safeJson(TRIDEVI_PORTRAITS_B64)});
    const TRIDEVI_STANZA_VISUALS = rImg(${safeJson(TRIDEVI_STANZA_VISUALS)});
    const IMG_TRAILOKYANAYAKI_GRID = rImg(${safeJson(TRAILOKYANAYAKI_GRID_B64)});
    const TRAILOKYANAYAKI_PORTRAITS = rImg(${safeJson(TRAILOKYANAYAKI_PORTRAITS_B64)});
    const TRAILOKYANAYAKI_STANZA_VISUALS = rImg(${safeJson(TRAILOKYANAYAKI_STANZA_VISUALS)});
    const NYASA_PORTRAITS = rImg(${safeJson(NYASA_PORTRAITS_B64)});
    const GAYATRI_STUTI_STANZA_IMAGES = rImg(${safeJson(GAYATRI_STUTI_STANZA_IMAGES_B64)});
    const TRYAMBAKESHWARA_LINGA_IMG = rImg(${safeJson(TRYAMBAKESHWARA_LINGA_B64)});
    const ANNAPOORNESHWARI_DEVI_IMG = rImg(${safeJson(ANNAPOORNESHWARI_DEVI_B64)});
    const ISHTA_KAMYARTHA_JYOTI_IMG = rImg(${safeJson(ISHTA_KAMYARTHA_JYOTI_B64)});
    const AGHORA_RUDRA_SERENE_IMG = rImg(${safeJson(AGHORA_RUDRA_SERENE_B64)});
    const KALI_DHYANA_MUKHAKAMALA_IMG = rImg(${safeJson(KALI_DHYANA_MUKHAKAMALA_B64)});
    const KALABHAIRAVA_ASTAKAM_PORTRAITS = rImg(${safeJson(KALABHAIRAVA_ASTAKAM_PORTRAITS_B64)});
    const BHAVANYASHTAKAM_PORTRAITS = rImg(${safeJson(BHAVANYASHTAKAM_PORTRAITS_B64)});
    const NIRVANA_SHATAKAM_PORTRAITS = rImg(${safeJson(NIRVANA_SHATAKAM_PORTRAITS_B64)});
    const AYIGIRI_NANDINI_PORTRAITS = rImg(${safeJson(AYIGIRI_NANDINI_PORTRAITS_B64)});
    const DURGA_32_PORTRAITS = rImg(${safeJson(DURGA_32_PORTRAITS_B64)});
    const YANTRODHARAKA_HANUMAN_PORTRAITS = rImg(${safeJson(YANTRODHARAKA_HANUMAN_PORTRAITS_B64)});
    const SHANI_KAVACHA_PORTRAITS = rImg(${safeJson(SHANI_KAVACHA_PORTRAITS_B64)});
    const BARBARIKA_DEITY_IMG = rImg(${safeJson(BARBARIKA_DEITY_B64)});
    const DATTATREYA_STANZA_PORTRAITS = rImg(${safeJson(DATTATREYA_STANZA_PORTRAITS_B64)});
    const NAVARNAVA_STANZA_PORTRAITS = rImg(${safeJson(NAVARNAVA_STANZA_PORTRAITS_B64)});
    const BRAHMA_CHATURMUKHA_IMG = rImg(${safeJson(BRAHMA_CHATURMUKHA_B64)});
    const SARASWATI_VANDANA_VEENA_IMG = rImg(${safeJson(SARASWATI_VANDANA_VEENA_B64)});
    const DEHA_ROOPENA_DEVI_IMG = rImg(${safeJson(DEHA_ROOPENA_DEVI_B64)});
    const PRAKRITI_COSMIC_DEVI_IMG = rImg(${safeJson(PRAKRITI_COSMIC_DEVI_B64)});
    const GAYATRI_UNIVERSE_COSMOS_IMG = rImg(${safeJson(GAYATRI_UNIVERSE_COSMOS_B64)});
    const LINGASHTAKAM_SHIVA_IMG = rImg(${safeJson(LINGASHTAKAM_SHIVA_B64)});
    const ISHTA_KAMYARTHA_BIJA_JYOTI_IMG = rImg(${safeJson(ISHTA_KAMYARTHA_BIJA_JYOTI_B64)});
    const SANKALPA_JAMBUDWEEPA_HERO_IMG = rImg(${safeJson(SANKALPA_JAMBUDWEEPA_HERO_B64)});
    const SANKALPA_BHARATA_RIVERS_IMG = rImg(${safeJson(SANKALPA_BHARATA_RIVERS_B64)});
    const SANKALPA_KALACHAKRA_PUJA_IMG = rImg(${safeJson(SANKALPA_KALACHAKRA_PUJA_B64)});
    const SHIVA_DWADASHA_NAMA_PORTRAITS = rImg(${safeJson(SHIVA_DWADASHA_NAMA_PORTRAITS_B64)});
    const LINGASHTAKAM_STANZA_PORTRAITS = rImg(${safeJson(LINGASHTAKAM_STANZA_PORTRAITS_B64)});
    const SHANI_KAVACHA_BODY_PORTRAITS = rImg(${safeJson(SHANI_KAVACHA_BODY_PORTRAITS_B64)});
    const SHIVA_MANASA_PORTRAITS = rImg(${safeJson(SHIVA_MANASA_PORTRAITS_B64)});
    const SHIVASHTAKAM_PORTRAITS = rImg(${safeJson(SHIVASHTAKAM_PORTRAITS_B64)});
    const BILVA_SHIVALINGA_CAROUSEL = rImg(${safeJson(BILVA_SHIVALINGA_CAROUSEL_B64)});
    const MAHISHASURA_MARDINI_STANZA_PORTRAITS = rImg(${safeJson(MAHISHASURA_MARDINI_STANZA_PORTRAITS_B64)});
    const SWARNAGOURI_SHODASHANAMA_PORTRAITS = rImg(${safeJson(SWARNAGOURI_SHODASHANAMA_PORTRAITS_B64)});
    const TRIDEVI_SHIVA_SHAKTI_IMG = rImg(${safeJson(TRIDEVI_SHIVA_SHAKTI_B64)});
    const TRIDEVI_VISHNU_LAKSHMI_IMG = rImg(${safeJson(TRIDEVI_VISHNU_LAKSHMI_B64)});
    const PANCHACHARYA_PANCHALINGA_IMG = rImg(${safeJson(PANCHACHARYA_PANCHALINGA_B64)});
    const NAIVEDYA_PUSHPANJALI_IMG = rImg(${safeJson(NAIVEDYA_PUSHPANJALI_B64)});
    const IMG_DEVI = rImg(${safeJson(DEITY_VISUALS.devi.imageUrl)});

    function escAttr(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    let fullPageZoomState = { mode: 'image', imageSrc: '', title: '', sub: '', animHtml: '', originRect: null };

    function captureZoomRect(el) {
      if (!el || typeof el.getBoundingClientRect !== 'function') return null;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return null;
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    }

    function isVideoMediaSrc(src) {
      if (!src) return false;
      const s = String(src).trim();
      const origPath = MEDIA_PATH_BY_URL[s];
      return /\\.(?:mp4|webm)(?:[?#]|$)/i.test(s)
        || /^data:video\\//i.test(s)
        || Boolean(VIDEO_POSTER_BY_URL[s])
        || Boolean(origPath && IMG_PACK[origPath] && /^data:video\\//i.test(IMG_PACK[origPath]));
    }
    function getVideoPosterSrc(src) {
      if (!src) return src;
      const s = String(src);
      if (VIDEO_POSTER_BY_URL[s]) return VIDEO_POSTER_BY_URL[s];
      const origPath = MEDIA_PATH_BY_URL[s] || s;
      if (/SankalpaMain_image_place_6b7e77fc\\.mp4/i.test(origPath)) return resolveInlinePosterDataUri('/deity-art/sankalpa_main_poster.jpg');
      if (/Tab08_Annapoorneshwari_Stanza1_45661aeb\\.mp4/i.test(origPath)) return resolveInlinePosterDataUri('/deity-art/tab08_annapoorna_stanza1_poster.jpg');
      if (/TAB__06_Stanza_1(?:_clean|_ca94800b)?\\.mp4/i.test(origPath)) return resolveInlinePosterDataUri('/deity-art/tab06_traiyambaka_stanza1_poster.jpg');
      if (/^data:video\\//i.test(s)) return '';
      return src;
    }

    const crispZoomCache = new Map();
    const crispZoomInFlight = new Map();
    const zoom4kCache = new Map();
    const zoom4kInFlight = new Map();

    function renderCrispUpscaledCanvasJs(img, targetLongEdge, sharpenStrength) {
      const natW = img.naturalWidth || img.width || 1280;
      const natH = img.naturalHeight || img.height || 720;
      const longEdge = Math.max(natW, natH);
      const scale = longEdge < targetLongEdge ? Math.min(4.2, targetLongEdge / longEdge) : 1;
      const outW = Math.max(1, Math.round(natW * scale));
      const outH = Math.max(1, Math.round(natH * scale));
      let srcNode = img;
      let curW = natW;
      let curH = natH;
      while (curW * 1.55 < outW && curH * 1.55 < outH) {
        const nextW = Math.min(outW, Math.round(curW * 1.55));
        const nextH = Math.min(outH, Math.round(curH * 1.55));
        const stepC = document.createElement('canvas');
        stepC.width = nextW;
        stepC.height = nextH;
        const sctx = stepC.getContext('2d');
        if (!sctx) break;
        sctx.imageSmoothingEnabled = true;
        sctx.imageSmoothingQuality = 'high';
        sctx.drawImage(srcNode, 0, 0, nextW, nextH);
        srcNode = stepC;
        curW = nextW;
        curH = nextH;
      }
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return canvas;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(srcNode, 0, 0, outW, outH);
      if ((scale > 1.03 || sharpenStrength >= 0.3) && sharpenStrength > 0 && outW * outH <= 16800000) {
        try {
          const imgData = ctx.getImageData(0, 0, outW, outH);
          const s = imgData.data;
          const out = new Uint8ClampedArray(s);
          const k = sharpenStrength;
          const cw = 1 + 4 * k;
          const stride = outW * 4;
          for (let y = 1; y < outH - 1; y++) {
            const row = y * stride;
            for (let x = 1; x < outW - 1; x++) {
              const i = row + x * 4;
              const up = i - stride, dn = i + stride, lf = i - 4, rt = i + 4;
              for (let c = 0; c < 3; c++) {
                const orig = s[i + c];
                const sharp = orig * cw - k * (s[up + c] + s[dn + c] + s[lf + c] + s[rt + c]);
                out[i + c] = Math.max(orig - 26, Math.min(orig + 26, sharp));
              }
            }
          }
          ctx.putImageData(new ImageData(out, outW, outH), 0, 0);
        } catch (err) {}
      }
      return canvas;
    }

    function enhanceZoomImageAsync(rawSrc, onReady) {
      if (!rawSrc) return;
      if (isVideoMediaSrc(rawSrc)) {
        onReady(rawSrc);
        return;
      }
      if (crispZoomCache.has(rawSrc)) {
        onReady(crispZoomCache.get(rawSrc));
        return;
      }
      if (crispZoomInFlight.has(rawSrc)) {
        crispZoomInFlight.get(rawSrc).push(onReady);
        return;
      }
      crispZoomInFlight.set(rawSrc, [onReady]);
      const flush = function(finalUrl) {
        const list = crispZoomInFlight.get(rawSrc) || [];
        crispZoomInFlight.delete(rawSrc);
        for (let i = 0; i < list.length; i++) {
          try { list[i](finalUrl); } catch (e) {}
        }
      };
      const img = new Image();
      if (!rawSrc.startsWith('data:') && !rawSrc.startsWith('blob:') && !rawSrc.startsWith('/')) img.crossOrigin = 'anonymous';
      img.onload = function() {
        try {
          const natW = img.naturalWidth || img.width || 0;
          const natH = img.naturalHeight || img.height || 0;
          if (Math.max(natW, natH) >= 780) {
            crispZoomCache.set(rawSrc, rawSrc);
            flush(rawSrc);
            return;
          }
          const c = renderCrispUpscaledCanvasJs(img, 1800, 0.38);
          const webpUrl = c.toDataURL('image/webp', 0.92);
          const url = webpUrl.startsWith('data:image/webp') ? webpUrl : c.toDataURL('image/png', 0.94);
          crispZoomCache.set(rawSrc, url);
          flush(url);
        } catch (e) {
          crispZoomCache.set(rawSrc, rawSrc);
          flush(rawSrc);
        }
      };
      img.onerror = function() {
        flush(rawSrc);
      };
      img.src = rawSrc;
    }

    function enhance4kZoomImageAsync(rawSrc, onReady) {
      if (!rawSrc) return;
      if (isVideoMediaSrc(rawSrc)) {
        onReady(rawSrc);
        return;
      }
      if (zoom4kCache.has(rawSrc)) {
        onReady(zoom4kCache.get(rawSrc));
        return;
      }
      if (zoom4kInFlight.has(rawSrc)) {
        zoom4kInFlight.get(rawSrc).push(onReady);
        return;
      }
      zoom4kInFlight.set(rawSrc, [onReady]);
      const flush = function(finalUrl) {
        const list = zoom4kInFlight.get(rawSrc) || [];
        zoom4kInFlight.delete(rawSrc);
        for (let i = 0; i < list.length; i++) {
          try { list[i](finalUrl); } catch (e) {}
        }
      };
      const img = new Image();
      if (!rawSrc.startsWith('data:') && !rawSrc.startsWith('blob:') && !rawSrc.startsWith('/')) img.crossOrigin = 'anonymous';
      img.onload = function() {
        try {
          const natW = img.naturalWidth || img.width || 0;
          const natH = img.naturalHeight || img.height || 0;
          if (Math.max(natW, natH) >= 2400) {
            zoom4kCache.set(rawSrc, rawSrc);
            flush(rawSrc);
            return;
          }
          const c = renderCrispUpscaledCanvasJs(img, 3840, 0.36);
          const webpUrl = c.toDataURL('image/webp', 0.96);
          const url = webpUrl.startsWith('data:image/webp') ? webpUrl : c.toDataURL('image/png', 0.96);
          zoom4kCache.set(rawSrc, url);
          flush(url);
        } catch (e) {
          zoom4kCache.set(rawSrc, rawSrc);
          flush(rawSrc);
        }
      };
      img.onerror = function() {
        flush(rawSrc);
      };
      img.src = rawSrc;
    }

    function enhanceInlineCardImages() {
      // Embedded HD images are already served at crisp resolution; skip redundant background canvas re-decoding on tab switches.
      // High-res Zoom and 4K UHD download still run enhanceZoomImageAsync / enhance4kZoomImageAsync on demand.
    }

    function computeStandaloneZoomMetrics(originRect) {
      const winW = window.innerWidth || 1280;
      const winH = window.innerHeight || 720;
      const docH = Math.max((document.documentElement && document.documentElement.scrollHeight) || winH, winH);
      const isTallFrame = winH > 960 && docH <= winH + 140;
      const visibleH = isTallFrame ? Math.min(820, Math.max(480, Math.round(winW * 0.5625) + 24)) : winH;
      const pad = winW < 640 ? 12 : 20;
      const maxStageH = Math.max(220, visibleH - pad);
      const maxStageW = Math.max(280, winW - pad);
      const stageW = Math.min(maxStageW, 1664, Math.round((maxStageH * 16) / 9));
      const stageH = Math.round((stageW * 9) / 16);
      const anchorX = originRect ? (originRect.left + originRect.width / 2) : (winW / 2);
      const anchorY = originRect ? (originRect.top + originRect.height / 2) : (visibleH / 2);
      const boundH = isTallFrame ? winH : visibleH;
      const panelLeft = Math.round(Math.max(8, Math.min(anchorX - stageW / 2, winW - stageW - 8)));
      const panelTop = Math.round(Math.max(8, Math.min(anchorY - stageH / 2, boundH - stageH - 8)));
      return { stageW, stageH, panelTop, panelLeft, isTallFrame };
    }

    let fpZoomCleanupTimer = 0;
    let fpZoomIsClosing = false;
    function clearPanelTransform(panel) {
      if (!panel) return;
      panel.style.transition = '';
      panel.style.transform = '';
      panel.style.opacity = '';
      panel.style.willChange = 'auto';
    }

    function applyZoomModalGeometry(runFlip) {
      const modal = document.getElementById('fullPageZoomModal');
      const panel = document.getElementById('fpZoomPanel');
      const stage = document.getElementById('fpZoomStage');
      if (!modal || !panel || !stage) return;
      const m = computeStandaloneZoomMetrics(fullPageZoomState.originRect);
      fpZoomIsClosing = false;
      modal.className = 'fixed inset-0 z-50 w-full h-full bg-[#090605]/84 backdrop-blur-[2px] overflow-hidden overscroll-contain';
      modal.style.transition = '';
      modal.style.opacity = '1';
      panel.style.position = m.isTallFrame ? 'absolute' : 'fixed';
      panel.style.top = m.panelTop + 'px';
      panel.style.left = m.panelLeft + 'px';
      panel.style.right = '';
      panel.style.marginInline = '';
      panel.style.width = m.stageW + 'px';
      panel.style.height = m.stageH + 'px';
      panel.style.maxWidth = 'calc(100vw - 16px)';
      stage.style.width = '100%';
      stage.style.height = '100%';

      if (runFlip) {
        if (fpZoomCleanupTimer) clearTimeout(fpZoomCleanupTimer);
        const onEnd = function(ev) {
          if (ev.target === panel && ev.propertyName === 'transform') {
            clearPanelTransform(panel);
            panel.removeEventListener('transitionend', onEnd);
          }
        };
        panel.addEventListener('transitionend', onEnd);
        const targetRect = panel.getBoundingClientRect();
        const origin = fullPageZoomState.originRect;
        modal.style.transition = 'none';
        modal.style.opacity = '0';
        void modal.offsetWidth;
        if (origin && targetRect.width > 0 && targetRect.height > 0) {
          const dx = (origin.left + origin.width / 2) - (targetRect.left + targetRect.width / 2);
          const dy = (origin.top + origin.height / 2) - (targetRect.top + targetRect.height / 2);
          const uniformScale = Math.max(0.18, Math.min(0.95, Math.min(origin.width / targetRect.width, origin.height / targetRect.height)));
          panel.style.willChange = 'transform, opacity';
          panel.style.transition = 'none';
          panel.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + uniformScale + ')';
          panel.style.opacity = '0.75';
          void panel.offsetWidth;
          requestAnimationFrame(function() {
            modal.style.transition = 'opacity 220ms ease-out';
            modal.style.opacity = '1';
            panel.style.transition = 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out';
            panel.style.transform = 'translate3d(0px,0px,0) scale(1)';
            panel.style.opacity = '1';
          });
          fpZoomCleanupTimer = setTimeout(function() { clearPanelTransform(panel); }, 340);
        } else {
          panel.style.willChange = 'transform, opacity';
          panel.style.transition = 'none';
          panel.style.transform = 'scale(0.94)';
          panel.style.opacity = '0.6';
          void panel.offsetWidth;
          requestAnimationFrame(function() {
            modal.style.transition = 'opacity 200ms ease-out';
            modal.style.opacity = '1';
            panel.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease-out';
            panel.style.transform = 'scale(1)';
            panel.style.opacity = '1';
          });
          fpZoomCleanupTimer = setTimeout(function() { clearPanelTransform(panel); }, 280);
        }
      }
    }

    function renderFullPageZoomStage() {
      const stage = document.getElementById('fpZoomStage');
      const switcher = document.getElementById('fpZoomSwitcher');
      const dlBtn = document.getElementById('fpZoomDownloadBtn');
      const titleEl = document.getElementById('fpZoomTitle');
      const subEl = document.getElementById('fpZoomSub');
      if (!stage) return;
      if (titleEl) titleEl.textContent = fullPageZoomState.title || 'ದಿವ್ಯ ದರ್ಶನ · 16:9 4K View';
      if (subEl) subEl.textContent = fullPageZoomState.sub || '';
      const hasImg = Boolean(fullPageZoomState.imageSrc);
      const hasAnim = Boolean(fullPageZoomState.animHtml);
      if (switcher) {
        if (hasImg && hasAnim) {
          switcher.classList.remove('hidden');
          switcher.classList.add('flex');
        } else {
          switcher.classList.add('hidden');
          switcher.classList.remove('flex');
        }
      }
      if (dlBtn) {
        if (hasImg) {
          dlBtn.classList.remove('hidden');
          dlBtn.classList.add('inline-flex');
        } else {
          dlBtn.classList.add('hidden');
          dlBtn.classList.remove('inline-flex');
        }
      }
      const mode = (fullPageZoomState.mode === 'both' && hasImg && hasAnim)
        ? 'both'
        : (fullPageZoomState.mode === 'animation' && hasAnim)
        ? 'animation'
        : (hasImg ? 'image' : 'animation');
      ['image', 'animation', 'both'].forEach(m => {
        const b = document.getElementById(m === 'image' ? 'fpModeImageBtn' : m === 'animation' ? 'fpModeAnimBtn' : 'fpModeBothBtn');
        if (b) {
          b.className = mode === m
            ? 'px-2 py-1 rounded text-[11px] font-semibold cursor-pointer bg-[#9A3412] text-white'
            : 'px-2 py-1 rounded text-[11px] font-semibold cursor-pointer text-amber-200 hover:bg-stone-800/80';
        }
      });
      const rawSrc = fullPageZoomState.imageSrc;
      const isVid = isVideoMediaSrc(rawSrc);
      const safeImgAttr = escAttr(isVid ? rawSrc : (zoom4kCache.get(rawSrc) || crispZoomCache.get(rawSrc) || rawSrc));
      const zoomOrigPathAttr = escAttr(MEDIA_PATH_BY_URL[rawSrc] || '');
      const safeTitleAttr = escAttr(fullPageZoomState.title);
      const safePosterAttr = escAttr(getVideoPosterSrc(rawSrc));
      const posterAttrHtml = safePosterAttr ? ' poster="' + safePosterAttr + '"' : '';
      const zoomHasAudio = isVid && (VIDEO_HAS_AUDIO_BY_URL[rawSrc] !== false);
      const zoomAudioBtnHtml = zoomHasAudio
        ? '<button type="button" onclick="toggleSacredVideoAudio(this, event)" title="Unmute / Mute Shloka Audio (ಶ್ಲೋಕ ಧ್ವನಿ)" class="sacred-video-audio-btn absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg cursor-pointer transition-colors bg-[#9A3412]/90 hover:bg-[#9A3412] text-amber-100 border-amber-300/60">🔇 ಶ್ಲೋಕ ಧ್ವನಿ · Unmute</button>'
        : '';
      if (mode === 'both' && hasImg && hasAnim) {
        stage.innerHTML = '<div class="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-2 p-2 items-stretch">'
          + '<div class="sacred-video-wrap relative w-full h-full rounded-lg border border-amber-500/30 overflow-hidden flex items-center justify-center">'
          + (isVid
            ? '<video id="fpZoomVideoNode" src="' + safeImgAttr + '"' + posterAttrHtml + ' data-orig-path="' + zoomOrigPathAttr + '" onerror="handleSacredVideoError(this)" autoplay loop muted playsinline controls preload="auto" class="w-full h-full object-contain select-none sacred-autoplay-video"></video>' + zoomAudioBtnHtml
            : '<img id="fpZoomImgNode" src="' + safeImgAttr + '" data-orig-path="' + zoomOrigPathAttr + '" onerror="handleSacredImgError(this)" alt="' + safeTitleAttr + '" loading="eager" decoding="async" style="image-rendering:high-quality;" class="w-full h-full object-contain select-none" />')
          + '</div>'
          + '<div class="w-full h-full bg-[#140E0B] rounded-lg border border-amber-500/30 p-1.5 flex items-center justify-center overflow-hidden fp-anim-box">' + fullPageZoomState.animHtml + '</div>'
          + '</div>';
      } else if (mode === 'animation' && hasAnim) {
        stage.innerHTML = '<div class="w-full h-full flex items-center justify-center p-2 overflow-hidden fp-anim-box">' + fullPageZoomState.animHtml + '</div>';
      } else if (hasImg && isVid) {
        stage.innerHTML = '<div title="Video Darshan" class="sacred-video-wrap relative w-full h-full flex items-center justify-center overflow-hidden bg-black">'
          + '<video id="fpZoomVideoNode" src="' + safeImgAttr + '"' + posterAttrHtml + ' data-orig-path="' + zoomOrigPathAttr + '" onerror="handleSacredVideoError(this)" autoplay loop muted playsinline controls preload="auto" class="w-full h-full object-contain select-none sacred-autoplay-video"></video>'
          + zoomAudioBtnHtml
          + '</div>';
      } else if (hasImg) {
        stage.innerHTML = '<div onclick="closeFullPageZoom()" title="Click image to smoothly restore" class="relative w-full h-full flex items-center justify-center overflow-hidden cursor-zoom-out">'
          + '<img id="fpZoomImgNode" src="' + safeImgAttr + '" alt="' + safeTitleAttr + '" loading="eager" decoding="async" style="image-rendering:high-quality;" class="w-full h-full object-contain select-none" />'
          + '</div>';
      }
      stage.querySelectorAll('.fp-anim-box svg').forEach(svg => {
        svg.setAttribute('class', 'w-full h-full max-h-full mx-auto block');
      });
      ensureAllVideosAutoplay();
      if (hasImg && rawSrc && !isVid && (mode === 'image' || mode === 'both')) {
        const expectedToken = rawSrc;
        enhance4kZoomImageAsync(rawSrc, function(crisp4kUrl) {
          if (fullPageZoomState.imageSrc === expectedToken) {
            const imgNode = document.getElementById('fpZoomImgNode');
            if (imgNode && crisp4kUrl && imgNode.src !== crisp4kUrl) imgNode.src = crisp4kUrl;
          }
        });
      }
    }

    function openFullPageModalWithState(nextState) {
      fullPageZoomState = nextState;
      renderFullPageZoomStage();
      applyZoomModalGeometry(true);
    }

    function setFullPageZoomTab(mode) {
      fullPageZoomState.mode = mode;
      renderFullPageZoomStage();
    }

    function finalizeCloseFullPageZoom() {
      fpZoomIsClosing = false;
      const modal = document.getElementById('fullPageZoomModal');
      const panel = document.getElementById('fpZoomPanel');
      clearPanelTransform(panel);
      if (modal) {
        modal.style.transition = '';
        modal.style.opacity = '';
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function closeFullPageZoom() {
      const modal = document.getElementById('fullPageZoomModal');
      const panel = document.getElementById('fpZoomPanel');
      if (!modal || modal.classList.contains('hidden') || fpZoomIsClosing) return;
      if (fpZoomCleanupTimer) { clearTimeout(fpZoomCleanupTimer); fpZoomCleanupTimer = 0; }
      const origin = fullPageZoomState.originRect;
      if (panel && origin) {
        fpZoomIsClosing = true;
        const targetRect = panel.getBoundingClientRect();
        const dx = (origin.left + origin.width / 2) - (targetRect.left + targetRect.width / 2);
        const dy = (origin.top + origin.height / 2) - (targetRect.top + targetRect.height / 2);
        const uniformScale = Math.max(0.18, Math.min(0.95, Math.min(origin.width / Math.max(1, targetRect.width), origin.height / Math.max(1, targetRect.height))));
        modal.style.transition = 'opacity 190ms ease-out';
        modal.style.opacity = '0';
        panel.style.willChange = 'transform, opacity';
        panel.style.transition = 'transform 200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 190ms ease-out';
        panel.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + uniformScale + ')';
        panel.style.opacity = '0';
        fpZoomCleanupTimer = setTimeout(finalizeCloseFullPageZoom, 205);
      } else {
        finalizeCloseFullPageZoom();
      }
    }

    window.addEventListener('resize', function() {
      const modal = document.getElementById('fullPageZoomModal');
      if (modal && !modal.classList.contains('hidden')) {
        applyZoomModalGeometry(false);
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const dlMod = document.getElementById('imageDownloadLockModal');
        if (dlMod && !dlMod.classList.contains('hidden')) {
          closeImageDownloadLock();
          return;
        }
        const edMod = document.getElementById('standaloneMantraEditorModal');
        if (edMod && !edMod.classList.contains('hidden')) {
          closeStandaloneMantraEditor();
          return;
        }
        closeFullPageZoom();
        return;
      }
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && lastActiveCarouselSlot && lastActiveCarouselTotal > 1) {
        var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        e.preventDefault();
        stepCustomCarousel(lastActiveCarouselSlot, e.key === 'ArrowLeft' ? -1 : 1, lastActiveCarouselTotal);
      }
    });

    function toggleInlineZoom(triggerEl, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (!triggerEl) return;
      const wrap = triggerEl.closest('.img-card-wrap');
      if (!wrap) return;
      const imgEl = wrap.querySelector('img[data-src], video[data-src]');
      if (!imgEl) return;
      const src = imgEl.getAttribute('data-src') || imgEl.getAttribute('src') || '';
      const title = imgEl.getAttribute('data-title') || imgEl.getAttribute('alt') || 'Deity Darshan';
      const sub = imgEl.getAttribute('data-sub') || '';
      const cardScope = wrap.closest('.visual-card-scope');
      const siblingAnim = cardScope ? cardScope.querySelector('.anim-zoom-wrap .anim-svg-stage') : null;
      const animHtml = siblingAnim ? siblingAnim.innerHTML : '';
      openFullPageModalWithState({
        mode: 'image',
        imageSrc: src,
        title: title,
        sub: sub,
        animHtml: animHtml,
        originRect: captureZoomRect(imgEl)
      });
    }

    function openAnimZoom(triggerEl, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (!triggerEl) return;
      const wrap = triggerEl.closest('.anim-zoom-wrap');
      if (!wrap) return;
      const stage = wrap.querySelector('.anim-svg-stage');
      if (!stage) return;
      const companionSrc = wrap.getAttribute('data-img-src') || '';
      const title = wrap.getAttribute('data-title') || 'Live Sacred Animation';
      const sub = wrap.getAttribute('data-sub') || '';
      openFullPageModalWithState({
        mode: 'animation',
        imageSrc: companionSrc,
        title: title,
        sub: sub,
        animHtml: stage.innerHTML,
        originRect: captureZoomRect(wrap)
      });
    }

    function animCardHtml(svgAndContentHtml, title, sub, companionSrc, extraClass) {
      return '<div onclick="openAnimZoom(this, event)" data-title="' + escAttr(title) + '" data-sub="' + escAttr(sub || '') + '" data-img-src="' + escAttr(companionSrc || '') + '" title="ಅನಿಮೇಷನ್ 16:9 ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge Animation)" class="anim-zoom-wrap relative group cursor-zoom-in ' + (extraClass || 'bg-[#110C09] border-t border-amber-500/20 px-3 py-2.5') + '">'
        + '<button type="button" onclick="openAnimZoom(this, event);" title="Enlarge Animation 16:9" class="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-md bg-black/80 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/45 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors">🔍 <span>Zoom Animation</span></button>'
        + '<div class="anim-svg-stage">' + svgAndContentHtml + '</div>'
        + '</div>';
    }

    function buildStandaloneImageTokens(d) {
      const wks = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
      const wksKn = ['ಭಾನುವಾರ','ಸೋಮವಾರ','ಮಂಗಳವಾರ','ಬುಧವಾರ','ಗುರುವಾರ','ಶುಕ್ರವಾರ','ಶನಿವಾರ'];
      const mos = ['january','february','march','april','may','june','july','august','september','october','november','december'];
      const mosKn = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];
      const dy = String(d.getDate());
      const dyp = dy.padStart(2, '0');
      const wk = wks[d.getDay()];
      const wkShort = wk.slice(0, 3);
      const wkKn = wksKn[d.getDay()];
      const mo = mos[d.getMonth()];
      const moShort = mo.slice(0, 3);
      const moKn = mosKn[d.getMonth()];
      const yr4 = String(d.getFullYear());
      const yr2 = yr4.slice(-2);

      const h24 = d.getHours();
      const mm = String(d.getMinutes()).padStart(2, '0');
      const hh24 = String(h24).padStart(2, '0');
      const h24u = String(h24);
      const h12 = (h24 % 12) || 12;
      const hh12 = String(h12).padStart(2, '0');
      const h12u = String(h12);
      const ampm = h24 >= 12 ? 'pm' : 'am';

      const timeVariants = Array.from(new Set([
        hh24 + mm,
        h24u + mm,
        hh12 + mm,
        h12u + mm,
        hh12 + mm + ampm,
        h12u + mm + ampm,
        hh24 + mm + ampm,
        h24u + mm + ampm
      ]));
      const weekVariants = [wk, wkShort, wkKn];
      const monthVariants = [mo, moShort, moKn];
      const yearVariants = [yr4, yr2];
      const dayVariants = Array.from(new Set([dy, dyp]));

      const tokens = new Set();
      for (let ti = 0; ti < timeVariants.length; ti++) {
        const tv = timeVariants[ti];
        for (let yi = 0; yi < yearVariants.length; yi++) {
          const yv = yearVariants[yi];
          for (let wi = 0; wi < weekVariants.length; wi++) {
            const wv = weekVariants[wi];
            tokens.add(wv + yv + tv);
            tokens.add(yv + wv + tv);
            tokens.add(wv + tv + yv);
          }
          for (let di = 0; di < dayVariants.length; di++) {
            const dv = dayVariants[di];
            tokens.add(dv + yv + tv);
            tokens.add(yv + dv + tv);
          }
          for (let wi = 0; wi < weekVariants.length; wi++) {
            const wv = weekVariants[wi];
            const mv = monthVariants[wi];
            tokens.add(wv + mv + yv + tv);
            for (let di = 0; di < dayVariants.length; di++) {
              const dv = dayVariants[di];
              tokens.add(dv + wv + yv + tv);
              tokens.add(wv + dv + yv + tv);
              tokens.add(dv + mv + yv + tv);
              tokens.add(mv + dv + yv + tv);
              tokens.add(dv + wv + mv + yv + tv);
              tokens.add(wv + dv + mv + yv + tv);
              tokens.add(wv + mv + dv + yv + tv);
            }
          }
        }
      }
      return Array.from(tokens);
    }

    let pendingImgDownloadReq = null;
    let imgDlClockTimer = null;
    let imgDlOpenedAt = null;

    function updateInnerImageClockBox() {
      const box = document.getElementById('innerImageClockBox');
      if (!box) return;
      const d = new Date();
      const wks = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const wksKn = ['ಭಾನುವಾರ','ಸೋಮವಾರ','ಮಂಗಳವಾರ','ಬುಧವಾರ','ಗುರುವಾರ','ಶುಕ್ರವಾರ','ಶನಿವಾರ'];
      const mos = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const mosKn = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];
      const day = String(d.getDate()).padStart(2, '0');
      const rawH = d.getHours();
      const hh = String(rawH).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const t12 = ((rawH % 12) || 12) + ':' + mm + ' ' + (rawH >= 12 ? 'PM' : 'AM');
      box.innerHTML = '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">' +
        '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ದಿನಾಂಕ / Day</div><div class="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">' + day + '</div></div>' +
        '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ವಾರ / Weekday</div><div class="text-sm sm:text-base font-bold text-amber-200 mt-0.5">' + wks[d.getDay()] + '</div><div class="text-[10px] text-stone-300">' + wksKn[d.getDay()] + '</div></div>' +
        '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ಮಾಸ / Month</div><div class="text-sm sm:text-base font-bold text-amber-200 mt-0.5">' + mos[d.getMonth()] + '</div><div class="text-[10px] text-stone-300">' + mosKn[d.getMonth()] + '</div></div>' +
        '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ವರ್ಷ / Year</div><div class="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">' + d.getFullYear() + '</div></div>' +
        '<div class="col-span-2 sm:col-span-1 p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ಸಮಯ / Time</div><div class="text-sm sm:text-base font-mono font-bold text-amber-300 mt-0.5">' + hh + ':' + mm + '</div><div class="text-[10px] font-mono text-stone-300">' + t12 + '</div></div>' +
      '</div>';
    }

    function requestProtectedImgDownload(src, title) {
      if (!src) return;
      pendingImgDownloadReq = { src: src, title: title || 'Sacred Deity Darshan' };
      imgDlOpenedAt = new Date();
      const mod = document.getElementById('imageDownloadLockModal');
      const prevImg = document.getElementById('dlPreviewImg');
      const prevTit = document.getElementById('dlPreviewTitle');
      const inp = document.getElementById('imgDlPassInput');
      const err = document.getElementById('imgDlPassErr');
      if (prevImg) { prevImg.src = getVideoPosterSrc(src) || SANKALPA_JAMBUDWEEPA_HERO_IMG || IMG_DEVI; prevImg.alt = pendingImgDownloadReq.title; }
      if (prevTit) prevTit.textContent = pendingImgDownloadReq.title;
      if (inp) inp.value = '';
      if (err) err.classList.add('hidden');
      updateInnerImageClockBox();
      if (imgDlClockTimer) clearInterval(imgDlClockTimer);
      imgDlClockTimer = setInterval(updateInnerImageClockBox, 5000);
      if (mod) {
        mod.classList.remove('hidden');
        mod.classList.add('flex');
      }
      if (inp) setTimeout(function() { try { inp.focus(); } catch (e) {} }, 40);
    }

    function closeImageDownloadLock() {
      pendingImgDownloadReq = null;
      if (imgDlClockTimer) { clearInterval(imgDlClockTimer); imgDlClockTimer = null; }
      const mod = document.getElementById('imageDownloadLockModal');
      if (mod) {
        mod.classList.add('hidden');
        mod.classList.remove('flex');
      }
    }

    function unlockImageDownload() {
      const inp = document.getElementById('imgDlPassInput');
      const err = document.getElementById('imgDlPassErr');
      const val = (inp ? inp.value : '').trim().replace(/[\\s:,._+/|·@-]/g, '').toLowerCase();
      const now = new Date();
      const candidates = [
        now,
        imgDlOpenedAt || now,
        new Date(now.getTime() - 60000),
        new Date(now.getTime() - 120000),
        new Date(now.getTime() + 60000)
      ];
      const valid = new Set();
      for (let i = 0; i < candidates.length; i++) {
        buildStandaloneImageTokens(candidates[i]).forEach(function(t) { valid.add(t); });
      }
      if (val && valid.has(val) && pendingImgDownloadReq) {
        const target = pendingImgDownloadReq;
        if (err) err.classList.add('hidden');
        closeImageDownloadLock();
        executeHighResImgDownload(target.src, target.title);
      } else {
        if (err) err.classList.remove('hidden');
      }
    }

    function executeHighResImgDownload(src, title) {
      if (!src) return;
      if (isVideoMediaSrc(src)) {
        const ext = /\\.webm(?:[?#]|$)|^data:video\\/webm/i.test(String(src)) ? '.webm' : '.mp4';
        const vidName = (String(title || 'nitya-pathana-deity').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'nitya-pathana-deity') + ext;
        const a = document.createElement('a');
        a.href = src;
        a.download = vidName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }
      const safeName = (String(title || 'nitya-pathana-deity').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'nitya-pathana-deity') + '-4K-16x9.png';
      const img = new Image();
      if (!src.startsWith('data:') && !src.startsWith('blob:') && !src.startsWith('/')) img.crossOrigin = 'anonymous';
      img.onload = function() {
        try {
          const sharpSrc = renderCrispUpscaledCanvasJs(img, 3840, 0.36);
          const outW = 3840;
          const outH = 2160;
          const sw = sharpSrc.width || img.naturalWidth || 1920;
          const sh = sharpSrc.height || img.naturalHeight || 1080;
          const canvas = document.createElement('canvas');
          canvas.width = outW;
          canvas.height = outH;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('no ctx');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          const grad = ctx.createRadialGradient(outW / 2, outH / 2, outH * 0.08, outW / 2, outH / 2, outW * 0.65);
          grad.addColorStop(0, '#241710');
          grad.addColorStop(0.55, '#140E0B');
          grad.addColorStop(1, '#090605');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, outW, outH);
          const fitScale = Math.min(outW / sw, outH / sh);
          const drawW = Math.round(sw * fitScale);
          const drawH = Math.round(sh * fitScale);
          ctx.drawImage(sharpSrc, Math.round((outW - drawW) / 2), Math.round((outH - drawH) / 2), drawW, drawH);
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png', 1.0);
          a.download = safeName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        } catch (err) {
          const a = document.createElement('a');
          a.href = src;
          a.download = safeName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
      };
      img.onerror = function() {
        const a = document.createElement('a');
        a.href = src;
        a.download = safeName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };
      img.src = src;
    }

    function downloadHighResImg(src, title) {
      requestProtectedImgDownload(src, title);
    }

    function downloadHighResFromEl(el, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (!el) return;
      requestProtectedImgDownload(el.getAttribute('data-src'), el.getAttribute('data-title'));
    }

    let _activeAnimCtx = null;

    function syncSacredAudioBtn(v) {
      if (!v) return;
      const wrap = v.closest('.sacred-video-wrap');
      const btn = wrap ? wrap.querySelector('.sacred-video-audio-btn') : null;
      if (!btn) return;
      const isMutedNow = Boolean(v.muted || v.volume === 0);
      if (isMutedNow) {
        btn.textContent = '🔇 ಶ್ಲೋಕ ಧ್ವನಿ · Unmute';
        btn.className = 'sacred-video-audio-btn absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg cursor-pointer transition-colors bg-[#9A3412]/90 hover:bg-[#9A3412] text-amber-100 border-amber-300/60';
      } else {
        btn.textContent = '🔊 Audio ON';
        btn.className = 'sacred-video-audio-btn absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg cursor-pointer transition-colors bg-emerald-800/90 hover:bg-emerald-700 text-emerald-100 border-emerald-300/60';
      }
    }

    function toggleSacredVideoAudio(btn, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      const wrap = btn ? btn.closest('.sacred-video-wrap') : null;
      const v = wrap ? wrap.querySelector('video') : null;
      if (!v) return;
      const nextMuted = !(v.muted || v.volume === 0);
      v.muted = nextMuted;
      v.defaultMuted = nextMuted;
      if (!nextMuted) {
        v.removeAttribute('muted');
        v.volume = 1;
        if (v.paused) {
          const p = v.play();
          if (p && typeof p.catch === 'function') p.catch(function() {});
        }
      } else {
        v.setAttribute('muted', '');
      }
      syncSacredAudioBtn(v);
    }

    function playSacredVideoEl(v, allowUnmute) {
      if (!v) return;
      const wrap = v.closest('.sacred-video-wrap');
      const playOverlay = wrap ? wrap.querySelector('.sacred-video-play-btn') : null;
      v.playsInline = true;
      v.loop = true;
      v.setAttribute('playsinline', '');
      if (!allowUnmute) {
        v.muted = true;
        v.defaultMuted = true;
        v.setAttribute('muted', '');
      } else {
        v.muted = false;
        v.defaultMuted = false;
        v.removeAttribute('muted');
        v.volume = 1;
      }
      syncSacredAudioBtn(v);
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(function() {
          if (playOverlay) playOverlay.classList.add('hidden');
          syncSacredAudioBtn(v);
        }).catch(function() {
          if (allowUnmute) {
            v.muted = true;
            v.defaultMuted = true;
            v.setAttribute('muted', '');
            syncSacredAudioBtn(v);
            const p2 = v.play();
            if (p2 && typeof p2.then === 'function') {
              p2.then(function() { if (playOverlay) playOverlay.classList.add('hidden'); })
                .catch(function() { if (playOverlay) playOverlay.classList.remove('hidden'); });
            }
          } else {
            if (playOverlay) playOverlay.classList.remove('hidden');
          }
        });
      }
    }

    function ensureAllVideosAutoplay() {
      const videos = document.querySelectorAll('video.sacred-autoplay-video');
      for (let i = 0; i < videos.length; i++) {
        const v = videos[i];
        if (!v || !v.isConnected) continue;
        const wrap = v.closest('.sacred-video-wrap');
        const playOverlay = wrap ? wrap.querySelector('.sacred-video-play-btn') : null;
        if (!v.dataset.sacredBound) {
          v.dataset.sacredBound = '1';
          v.addEventListener('play', function() { if (playOverlay) playOverlay.classList.add('hidden'); });
          v.addEventListener('playing', function() { if (playOverlay) playOverlay.classList.add('hidden'); });
          v.addEventListener('pause', function() { if (playOverlay) playOverlay.classList.remove('hidden'); });
          v.addEventListener('ended', function() { if (playOverlay) playOverlay.classList.remove('hidden'); });
          v.addEventListener('volumechange', function() { syncSacredAudioBtn(v); });
          v.addEventListener('error', function() { handleSacredVideoError(v); });
          v.addEventListener('canplay', function() {
            if (v.paused) playSacredVideoEl(v, false);
          });
          v.addEventListener('click', function(e) {
            if (v.paused) {
              e.preventDefault();
              playSacredVideoEl(v, true);
            }
          });
        }
        syncSacredAudioBtn(v);
        if (v.paused) {
          playSacredVideoEl(v, false);
        } else if (playOverlay) {
          playOverlay.classList.add('hidden');
        }
      }
    }

    function playSacredVideoFromBtn(btn, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      const wrap = btn ? btn.closest('.sacred-video-wrap') : null;
      const v = wrap ? wrap.querySelector('video') : null;
      playSacredVideoEl(v, true);
    }

    function imgCardHtml(src, alt, mode, subLabel, extraHtml) {
      const wrapCls = mode === 'landscape'
        ? 'hcmm-stage-landscape'
        : mode === 'compactGrid'
        ? 'hcmm-stage-compact'
        : mode === 'hero'
        ? 'hcmm-stage-hero'
        : 'hcmm-stage-default';
      const baseCls = 'hcmm-media-contain';
      const safeSrc = src || IMG_DEVI || (DEITY_VISUALS.ganesha && DEITY_VISUALS.ganesha.imageUrl) || '';
      const isVid = isVideoMediaSrc(safeSrc);
      const dispSrc = isVid ? safeSrc : (crispZoomCache.get(safeSrc) || safeSrc);
      const sAttr = escAttr(safeSrc);
      const dAttr = escAttr(dispSrc);
      const pAttr = escAttr(getVideoPosterSrc(safeSrc));
      const posterHtml = pAttr ? (' poster="' + pAttr + '"') : '';
      const tAttr = escAttr(alt || 'Deity Darshan');
      const subAttr = escAttr(subLabel || '');

      const origPathAttr = escAttr(MEDIA_PATH_BY_URL[safeSrc] || '');
      const vidHasAudio = isVid && (VIDEO_HAS_AUDIO_BY_URL[safeSrc] !== false);
      const vidAudioBtnHtml = vidHasAudio
        ? '<button type="button" onclick="toggleSacredVideoAudio(this, event)" title="Unmute / Mute Shloka Audio (ಶ್ಲೋಕ ಧ್ವನಿ ಕೇಳಿ)" class="sacred-video-audio-btn absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg cursor-pointer transition-colors bg-[#9A3412]/90 hover:bg-[#9A3412] text-amber-100 border-amber-300/60">🔇 ಶ್ಲೋಕ ಧ್ವನಿ · Unmute</button>'
        : '';

      const videoBoxHtml = '<div class="sacred-video-wrap relative w-full h-full flex items-center justify-center">'
        + '<video src="' + sAttr + '"' + posterHtml + ' autoplay loop muted playsinline controls preload="auto" data-orig-path="' + origPathAttr + '" data-src="' + sAttr + '" data-title="' + escAttr(subLabel || alt) + '" data-sub="' + subAttr + '" data-base-cls="' + baseCls + '" onerror="handleSacredVideoError(this)" title="ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ · Click Play or Unmute for Shloka Audio" class="' + baseCls + ' sacred-autoplay-video"></video>'
        + vidAudioBtnHtml
        + '<button type="button" onclick="playSacredVideoFromBtn(this, event)" title="Play Sacred Animation with Shloka Audio" class="sacred-video-play-btn absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border-2 border-amber-300/80 shadow-xl flex items-center justify-center text-xl cursor-pointer transition-transform hover:scale-105 z-10">▶</button>'
        + '</div>';

      if (mode === 'hero') {
        const heroMediaHtml = isVid
          ? videoBoxHtml
          : '<img src="' + dAttr + '" alt="' + tAttr + '" data-orig-path="' + origPathAttr + '" data-src="' + sAttr + '" data-title="' + escAttr(subLabel || alt) + '" data-sub="' + subAttr + '" data-base-cls="' + baseCls + '" onclick="toggleInlineZoom(this, event)" onerror="handleSacredImgError(this)" loading="eager" decoding="async" style="image-rendering:high-quality;" title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)" class="' + baseCls + ' inline-crisp-img cursor-zoom-in" />';
        return '<div class="w-full overflow-hidden bg-[#140E0B]">'
          + '<div class="' + wrapCls + ' img-card-wrap" data-zoomed="false" data-hero="true">'
          + heroMediaHtml
          + '<div class="absolute top-3 right-3 flex items-center gap-1.5 z-20">'
          + '<button type="button" onclick="toggleInlineZoom(this, event);" title="Enlarge to 16:9 Screen Size" class="zoom-toggle-btn inline-flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-semibold bg-black/75 hover:bg-black/95 text-amber-200 border-amber-500/40 cursor-pointer">🔍 <span class="hidden sm:inline">Zoom</span></button>'
          + '<button type="button" data-src="' + sAttr + '" data-title="' + tAttr + '" onclick="downloadHighResFromEl(this, event);" title="Password-Protected 4K UHD Download" class="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#9A3412]/90 hover:bg-[#9A3412] text-white border border-amber-400/50 text-[10px] font-semibold cursor-pointer">⬇ 4K</button>'
          + '</div>'
          + (extraHtml || '')
          + '</div>'
          + '</div>';
      }

      const stdMediaHtml = isVid
        ? videoBoxHtml
        : '<img src="' + dAttr + '" alt="' + tAttr + '" data-orig-path="' + origPathAttr + '" data-src="' + sAttr + '" data-title="' + escAttr(subLabel || alt) + '" data-sub="' + subAttr + '" data-base-cls="' + baseCls + '" onclick="toggleInlineZoom(this, event)" onerror="handleSacredImgError(this)" loading="eager" decoding="async" style="image-rendering:high-quality;" title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)" class="' + baseCls + ' inline-crisp-img cursor-zoom-in" />';

      return '<div class="relative bg-[#140E0B] flex flex-col items-stretch justify-center overflow-hidden">'
        + '<div class="' + wrapCls + ' img-card-wrap" data-zoomed="false">'
        + '<div class="relative w-full h-full flex items-center justify-center">'
        + stdMediaHtml
        + '</div>'
        + '<div class="absolute top-2.5 right-2.5 flex items-center gap-1 z-20">'
        + '<button type="button" onclick="toggleInlineZoom(this, event);" title="Enlarge to 16:9 Screen Size" class="zoom-toggle-btn px-2 py-1 rounded-md border text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors bg-black/75 hover:bg-black/95 text-amber-200 border-amber-500/40">🔍 Zoom</button>'
        + '<button type="button" data-src="' + sAttr + '" data-title="' + tAttr + '" onclick="downloadHighResFromEl(this, event);" title="Password-Protected 4K UHD Download" class="px-2 py-1 rounded-md bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/40 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors">⬇ 4K</button>'
        + '</div>'
        + (extraHtml || '')
        + '</div>'
        + '</div>';
    }
    const GOTRA_OPTIONS = ${safeJson(GOTRA_OPTIONS)};
    const RASHI_OPTIONS = ${safeJson(RASHI_OPTIONS)};
    const NAKSHATRA_OPTIONS = ${safeJson(NAKSHATRA_OPTIONS)};
    const VARA_OPTIONS = ${safeJson(VARA_OPTIONS)};
    const SAMVATSARA_60_OPTIONS = ${safeJson(SAMVATSARA_60_OPTIONS)};
    const MANVANTARA_LIST = ${safeJson(MANVANTARA_LIST)};
    const PAKSHA_OPTIONS = ${safeJson(PAKSHA_OPTIONS)};
    const TITHI_OPTIONS = ${safeJson(TITHI_OPTIONS)};
    const SANKALPA_PURPOSES = ${safeJson(SANKALPA_PURPOSES)};
    const INITIAL_PANCHANGA = ${safeJson(computeTodayPanchanga())};

    const SUPPORTED_LANGUAGES = ${safeJson(
      SUPPORTED_LANGUAGES.map((l) => ({
        code: l.code,
        label: l.labelEn,
        nativeLabel: l.labelNative,
      }))
    )};

    const NAVADURGA_STANZA_VISUALS = [
      { nameKn: '೧. ಶ್ರೀ ಶೈಲಪುತ್ರೀ ದೇವಿ', nameEn: '1. Goddess Shailaputri', mountKn: 'ವೃಷಭ ವಾಹಿನಿ · ಹಿಮವಂತನ ಪುತ್ರಿ', weaponKn: 'ತ್ರಿಶೂಲ ಮತ್ತು ಕಮಲ ಧಾರಿಣಿ', color: '#991B1B', accent: '#FBBF24' },
      { nameKn: '೨. ಶ್ರೀ ಬ್ರಹ್ಮಚಾರಿಣೀ ದೇವಿ', nameEn: '2. Goddess Brahmacharini', mountKn: 'ತಪಸ್ವಿನಿ ಸ್ವರೂಪಿಣಿ', weaponKn: 'ಜಪಮಾಲೆ ಮತ್ತು ಕಮಂಡಲು ಧಾರಿಣಿ', color: '#B45309', accent: '#FDE68A' },
      { nameKn: '೩. ಶ್ರೀ ಚಂದ್ರಘಂಟಾ ದೇವಿ', nameEn: '3. Goddess Chandraghanta', mountKn: 'ಸಿಂಹವಾಹಿನಿ · ಅರ್ಧಚಂದ್ರ ಫಾಲೇ', weaponKn: 'ದಶಭುಜಾ ಖಡ್ಗ-ಘಂಟಾ ಧಾರಿಣಿ', color: '#A16207', accent: '#FEF08A' },
      { nameKn: '೪. ಶ್ರೀ ಕೂಷ್ಮಾಂಡಾ ದೇವಿ', nameEn: '4. Goddess Kushmanda', mountKn: 'ಸಿಂಹವಾಹಿನಿ · ಸೂರ್ಯಮಂಡಲ ನಿವಾಸಿನಿ', weaponKn: 'ಅಷ್ಟಭುಜಾ ಅಮೃತಕಲಶ ಧಾರಿಣಿ', color: '#15803D', accent: '#BBF7D0' },
      { nameKn: '೫. ಶ್ರೀ ಸ್ಕಂದಮಾತಾ ದೇವಿ', nameEn: '5. Goddess Skandamata', mountKn: 'ಸಿಂಹವಾಹಿನಿ · ಕುಮಾರ ಕಾರ್ತಿಕೇಯ ಜನನಿ', weaponKn: 'ಚತುರ್ಭುಜಾ ಪದ್ಮಧಾರಿಣಿ', color: '#1D4ED8', accent: '#BFDBFE' },
      { nameKn: '೬. ಶ್ರೀ ಕಾತ್ಯಾಯನೀ ದೇವಿ', nameEn: '6. Goddess Katyayani', mountKn: 'ಸಿಂಹವಾಹಿನಿ · ಮಹಿಷಾಸುರ ಮರ್ದಿನಿ', weaponKn: 'ಚಂದ್ರಹಾಸ ಖಡ್ಗ ಮತ್ತು ಕಮಲ ಧಾರಿಣಿ', color: '#7E22CE', accent: '#E9D5FF' },
      { nameKn: '೭. ಶ್ರೀ ಕಾಲರಾತ್ರೀ ದೇವಿ', nameEn: '7. Goddess Kalaratri', mountKn: 'ಗರ್ದಭ ವಾಹಿನಿ · ಶುಭಂಕರೀ', weaponKn: 'ಖಡ್ಗ ಮತ್ತು ವಜ್ರಾಯುಧ ಧಾರಿಣಿ', color: '#1E293B', accent: '#F87171' },
      { nameKn: '೮. ಶ್ರೀ ಮಹಾಗೌರೀ ದೇವಿ', nameEn: '8. Goddess Mahagauri', mountKn: 'ಶ್ವೇತ ವೃಷಭಾರೂಢಾ · ಶಾಂತಿಸ್ವರೂಪಿಣಿ', weaponKn: 'ತ್ರಿಶೂಲ ಮತ್ತು ಡಮರು ಧಾರಿಣಿ', color: '#BE185D', accent: '#FBCFE8' },
      { nameKn: '೯. ಶ್ರೀ ಸಿದ್ಧಿದಾತ್ರೀ ದೇವಿ', nameEn: '9. Goddess Siddhidatri', mountKn: 'ಕಮಲಾಸನಾ · ಅಷ್ಟಸಿದ್ಧಿ ಪ್ರದಾಯಿನಿ', weaponKn: 'ಚಕ್ರ, ಗದಾ, ಶಂಖ, ಪದ್ಮ ಧಾರಿಣಿ', color: '#C2410C', accent: '#FED7AA' }
    ];

    const PANCHA_BRAHMA_FACES = [
      { nameKn: '೧. ಸದ್ಯೋಜಾತ ಮುಖ', nameEn: '1. Sadyojata (West Face)', directionKn: 'ಪಶ್ಚಿಮ ಮುಖ · ಪೃಥ್ವಿ ತತ್ತ್ವ', attributeKn: 'ಸೃಷ್ಟಿ ಶಕ್ತಿ · ಶ್ವೇತ ವರ್ಣ', bg: '#78350F', glow: '#FBBF24' },
      { nameKn: '೨. ವಾಮದೇವ ಮುಖ', nameEn: '2. Vamadeva (North Face)', directionKn: 'ಉತ್ತರ ಮುಖ · ಜಲ ತತ್ತ್ವ', attributeKn: 'ಸ್ಥಿತಿ ಶಕ್ತಿ · ರಕ್ತ ವರ್ಣ', bg: '#7F1D1D', glow: '#F87171' },
      { nameKn: '೩. ಅಘೋರ ಮುಖ', nameEn: '3. Aghora (South Face)', directionKn: 'ದಕ್ಷಿಣ ಮುಖ · ಅಗ್ನಿ ತತ್ತ್ವ', attributeKn: 'ಸಂಹಾರ / ಪುನಶ್ಚೇತನ ಶಕ್ತಿ · ನೀಲ ವರ್ಣ', bg: '#1E1B4B', glow: '#818CF8' },
      { nameKn: '೪. ತತ್ಪುರುಷ ಮುಖ', nameEn: '4. Tatpurusha (East Face)', directionKn: 'ಪೂರ್ವ ಮುಖ · ವಾಯು ತತ್ತ್ವ', attributeKn: 'ತಿರೋಧಾನ ಶಕ್ತಿ · ಪೀತ ವರ್ಣ', bg: '#713F12', glow: '#FACC15' },
      { nameKn: '೫. ಈಶಾನ ಮುಖ', nameEn: '5. Ishana (Upward Face)', directionKn: 'ಊರ್ಧ್ವ ಮುಖ · ಆಕಾಶ ತತ್ತ್ವ', attributeKn: 'ಅನುಗ್ರಹ ಶಕ್ತಿ · ಸ್ಫಟಿಕ ಶುಭ್ರ ವರ್ಣ', bg: '#064E3B', glow: '#34D399' }
    ];

    const NAVAGRAHA_VISUALS = [
      { nameKn: '೧. ಶ್ರೀ ಸೂರ್ಯ ಗ್ರಹ', nameEn: '1. Surya (The Sun)', deityAttrKn: 'ಸಪ್ತಾಶ್ವ ರಥಾರೂಢ · ಪದ್ಮಧಾರಿ', planetNameKn: 'ಸೂರ್ಯ ಬಿಂಬ (The Sun in Sky)', planetColor: '#F59E0B', planetSecondary: '#DC2626', hasRings: false },
      { nameKn: '೨. ಶ್ರೀ ಚಂದ್ರ ಗ್ರಹ', nameEn: '2. Chandra (The Moon)', deityAttrKn: 'ಶ್ವೇತವಸ್ತ್ರ · ದಶಾಶ್ವ ರಥಾರೂಢ', planetNameKn: 'ಪೂರ್ಣ ಚಂದ್ರ ಬಿಂಬ (Full Moon in Sky)', planetColor: '#E2E8F0', planetSecondary: '#94A3B8', hasRings: false },
      { nameKn: '೩. ಶ್ರೀ ಅಂಗಾರಕ (ಕುಜ) ಗ್ರಹ', nameEn: '3. Mangala / Kuja (Mars)', deityAttrKn: 'ರಕ್ತವರ್ಣ · ಶಕ್ತಿ-ತ್ರಿಶೂಲ ಧಾರಿ', planetNameKn: 'ಕೆಂಪು ಅಂಗಾರಕ ಗ್ರಹ (Red Planet Mars)', planetColor: '#EF4444', planetSecondary: '#991B1B', hasRings: false },
      { nameKn: '೪. ಶ್ರೀ ಬುಧ ಗ್ರಹ', nameEn: '4. Budha (Mercury)', deityAttrKn: 'ಹಸಿರು ಪ್ರಭೆ · ಸಿಂಹವಾಹನ ಖಡ್ಗಧಾರಿ', planetNameKn: 'ಬುಧ ಗ್ರಹ (Planet Mercury in Sky)', planetColor: '#10B981', planetSecondary: '#047857', hasRings: false },
      { nameKn: '೫. ಶ್ರೀ ಗುರು (ಬೃಹಸ್ಪತಿ) ಗ್ರಹ', nameEn: '5. Guru / Brihaspati (Jupiter)', deityAttrKn: 'ಸ್ವರ್ಣ ವರ್ಣ · ದೇವಗುರು ತಪಸ್ವಿ', planetNameKn: 'ಬೃಹತ್ ಗುರು ಗ್ರಹ (Banded Planet Jupiter)', planetColor: '#D97706', planetSecondary: '#92400E', hasRings: false },
      { nameKn: '೬. ಶ್ರೀ ಶುಕ್ರ ಗ್ರಹ', nameEn: '6. Shukra (Venus)', deityAttrKn: 'ಶ್ವೇತ ಕಮಲಾಸನ · ದೈತ್ಯಗುರು', planetNameKn: 'ಪ್ರಕಾಶಮಾನ ಶುಕ್ರ ಗ್ರಹ (Evening Star Venus)', planetColor: '#FDE047', planetSecondary: '#CA8A04', hasRings: false },
      { nameKn: '೭. ಶ್ರೀ ಶನೈಶ್ಚರ ಗ್ರಹ', nameEn: '7. Shani (Saturn)', deityAttrKn: 'ನೀಲಾಂಜನ ಸಮಾಭಾಸ · ಕಾಕವಾಹನ', planetNameKn: 'ಉಂಗುರದ ಶನಿ ಗ್ರಹ (Ringed Planet Saturn)', planetColor: '#60A5FA', planetSecondary: '#1E3A8A', hasRings: true },
      { nameKn: '೮. ಶ್ರೀ ರಾಹು ಗ್ರಹ', nameEn: '8. Rahu (North Lunar Node)', deityAttrKn: 'ಅರ್ಧಕಾಯ ಮಹಾವೀರ್ಯ · ಸಿಂಹಾಸನ', planetNameKn: 'ಛಾಯಾಗ್ರಹ ರಾಹು (Solar Eclipse Node in Sky)', planetColor: '#4F46E5', planetSecondary: '#111827', hasRings: false },
      { nameKn: '೯. ಶ್ರೀ ಕೇತು ಗ್ರಹ', nameEn: '9. Ketu (South Lunar Node)', deityAttrKn: 'ಚಿತ್ರವರ್ಣ ಧ್ವಜಾಕೃತಿ · ಮೋಕ್ಷಕಾರಕ', planetNameKn: 'ಧೂಮಕೇತು ಸ್ವರೂಪ (Celestial Comet Node)', planetColor: '#EC4899', planetSecondary: '#831843', hasRings: false }
    ];

    const DEVYAPARADHA_THEMES = [
      { titleKn: '೧. ಮಂತ್ರಹೀನಂ ಕ್ರಿಯಾಹೀನಂ', subtitleKn: 'ಪೂಜಾ ನ್ಯೂನತೆಗಳ ಕ್ಷಮಾಪಣೆ', en: 'Forgiveness for imperfect mantra & ritual' },
      { titleKn: '೨. ಸಹಸ್ರಂ ಅಪರಾಧಾನ್ ಮೇ', subtitleKn: 'ದಾಸನಾದ ನನ್ನನ್ನು ಕ್ಷಮಿಸು ತಾಯೇ', en: "Pardon thousands of faults, O Mother" },
      { titleKn: '೩. ಆವಾಹನಂ ನ ಜಾನಾಮಿ', subtitleKn: 'ಆವಾಹನೆ-ವಿಸರ್ಜನೆ ಅರಿಯದ ಭಕ್ತ', en: 'Unversed in invocation or worship' },
      { titleKn: '೪. ಶ್ರೀಮಾತಾ ಜಗದಂಬಿಕೆ', subtitleKn: 'ಸುರೇಂದ್ರಾದಿ ವಂದಿತೆ ಚಾಮುಂಡೇಶ್ವರಿ', en: 'Revered by Indra & all Gods' },
      { titleKn: '೫. ಸರ್ವಜ್ಞೇ ಸರ್ವವರದೇ', subtitleKn: 'ಭಕ್ತಾಭೀಷ್ಟ ಪ್ರದಾಯಿನಿ ದೇವಿ', en: 'Omniscient giver of all boons' },
      { titleKn: '೬. ವಿಧಿಹೀನಂ ಸ್ಮೃತಿಹೀನಂ', subtitleKn: 'ಶುದ್ಧ ಭಕ್ತಿಯಿಂದ ಸಮರ್ಪಣಂ', en: 'Accept what is offered with devotion' },
      { titleKn: '೭. ಅಪರಾಧ ಸಹಸ್ರಾಣಿ', subtitleKn: 'ಅನುದಿನದ ತಪ್ಪುಗಳ ಮನ್ನಣೆ', en: 'Forgive daily errors as Your servant' },
      { titleKn: '೮. ಜಗದಂಬಾ ವಿಚಿತ್ರಮತ್ರ ಕಿಂ', subtitleKn: 'ಕುಪುತ್ರೋ ಜಾಯೇತ ಕ್ವಚಿದಪಿ ಕುಮಾತಾ ನ ಭವತಿ', en: 'A mother never forsakes her child' },
      { titleKn: '೯. ಪೃಥಿವ್ಯಾಂ ಪುತ್ರಾಸ್ತೇ ಬಹವಃ', subtitleKn: 'ಸರಳ ಪುತ್ರನಾದ ನನ್ನನ್ನು ಪರಿತ್ಯಜಿಸಬೇಡ', en: 'Among many children, abandon me not' },
      { titleKn: '೧೦. ಮಾತರ್ಮೇ ಮಧುಕೈಟಭಘ್ನಿ', subtitleKn: 'ಮಹಿಷಾಸುರ ಮರ್ದಿನಿ ಜಯ ಜಯೇ', en: 'Slayer of Madhu, Kaitabha & Mahisha' },
      { titleKn: '೧೧. ಆಶ್ಚರ್ಯಮೇತನ್ನ ಹಿ ಚಂಡಿಕಾಯಾಃ', subtitleKn: 'ಚಂಡಿಕಾ ಮಾತೆಯ ಅಪಾರ ಕರುಣೆ', en: "No wonder if Chandika shows mercy" },
      { titleKn: '೧೨. ಮತ್ಸಮಃ ಪಾತಕೀ ನಾಸ್ತಿ', subtitleKn: 'ಪಾಪಘ್ನೀ ತ್ವತ್ಸಮಾ ನ ಹಿ · ಶರಣಾಗತಿ', en: 'None removes sin like You, O Mahadevi' }
    ];

    const DEVANAGARI_LANGS = new Set(['sa','hi','mr','kok','ne','mai','ks','sd','doi','brx']);
    const BLOCK_BASE = {
      kn: 0x0C80, tcy: 0x0C80,
      sa: 0x0900, hi: 0x0900, mr: 0x0900, kok: 0x0900, ne: 0x0900, mai: 0x0900, ks: 0x0900, sd: 0x0900, doi: 0x0900, brx: 0x0900,
      bn: 0x0980, as: 0x0980, mni: 0x0980,
      pa: 0x0A00,
      gu: 0x0A80,
      or: 0x0B00,
      ta: 0x0B80,
      te: 0x0C00,
      ml: 0x0D00
    };
    const KN_VOWELS = { 0x05:'a', 0x06:'ā', 0x07:'i', 0x08:'ī', 0x09:'u', 0x0A:'ū', 0x0B:'ṛ', 0x0C:'ḷ', 0x0E:'e', 0x0F:'ē', 0x10:'ai', 0x12:'o', 0x13:'ō', 0x14:'au', 0x60:'ṝ', 0x61:'ḹ' };
    const KN_MATRAS = { 0x3E:'ā', 0x3F:'i', 0x40:'ī', 0x41:'u', 0x42:'ū', 0x43:'ṛ', 0x44:'ṝ', 0x46:'e', 0x47:'ē', 0x48:'ai', 0x4A:'o', 0x4B:'ō', 0x4C:'au' };
    const KN_CONSONANTS = { 0x15:'k', 0x16:'kh', 0x17:'g', 0x18:'gh', 0x19:'ṅ', 0x1A:'c', 0x1B:'ch', 0x1C:'j', 0x1D:'jh', 0x1E:'ñ', 0x1F:'ṭ', 0x20:'ṭh', 0x21:'ḍ', 0x22:'ḍh', 0x23:'ṇ', 0x24:'t', 0x25:'th', 0x26:'d', 0x27:'dh', 0x28:'n', 0x2A:'p', 0x2B:'ph', 0x2C:'b', 0x2D:'bh', 0x2E:'m', 0x2F:'y', 0x30:'r', 0x31:'ṟ', 0x32:'l', 0x33:'ḷ', 0x35:'v', 0x36:'ś', 0x37:'ṣ', 0x38:'s', 0x39:'h' };
    const KN_DIGITS = { 0x66:'0', 0x67:'1', 0x68:'2', 0x69:'3', 0x6A:'4', 0x6B:'5', 0x6C:'6', 0x6D:'7', 0x6E:'8', 0x6F:'9' };

    function kannadaToRoman(text) {
      let out = '';
      const len = text.length;
      for (let i = 0; i < len; i++) {
        const code = text.charCodeAt(i);
        if (code >= 0x0C80 && code <= 0x0CFF) {
          const offset = code - 0x0C80;
          if (offset === 0x02) out += 'ṃ';
          else if (offset === 0x03) out += 'ḥ';
          else if (offset === 0x3D) out += "'";
          else if (KN_VOWELS[offset] !== undefined) out += KN_VOWELS[offset];
          else if (KN_CONSONANTS[offset] !== undefined) {
            const baseCons = KN_CONSONANTS[offset];
            const nextCode = i + 1 < len ? text.charCodeAt(i + 1) : 0;
            const nextOffset = nextCode >= 0x0C80 && nextCode <= 0x0CFF ? nextCode - 0x0C80 : -1;
            if (nextOffset === 0x4D) { out += baseCons; i++; }
            else if (nextOffset !== -1 && KN_MATRAS[nextOffset] !== undefined) { out += baseCons + KN_MATRAS[nextOffset]; i++; }
            else out += baseCons + 'a';
          } else if (KN_MATRAS[offset] !== undefined) out += KN_MATRAS[offset];
          else if (KN_DIGITS[offset] !== undefined) out += KN_DIGITS[offset];
        } else {
          out += text[i];
        }
      }
      return out.replace(/\\bōṃ\\b/gi, 'Oṃ').replace(/(^|\\n)([a-zāīūṛēōśṣṇṭḍ])/g, (_m, p1, p2) => p1 + p2.toUpperCase());
    }

    function transliterateFromKannada(knText, targetLang) {
      if (!knText) return '';
      if (targetLang === 'kn' || targetLang === 'tcy') return knText;
      if (targetLang === 'en') return kannadaToRoman(knText);
      const targetBase = BLOCK_BASE[targetLang];
      if (!targetBase) return knText;
      let result = '';
      for (let i = 0; i < knText.length; i++) {
        const code = knText.charCodeAt(i);
        if (code >= 0x0C80 && code <= 0x0CFF) {
          let offset = code - 0x0C80;
          if (targetBase === 0x0900 || targetBase === 0x0980 || targetBase === 0x0A00 || targetBase === 0x0A80 || targetBase === 0x0B00) {
            if (offset === 0x0E) offset = 0x0F;
            if (offset === 0x12) offset = 0x13;
            if (offset === 0x46) offset = 0x47;
            if (offset === 0x4A) offset = 0x4B;
          }
          if ((targetBase === 0x0A80 || targetBase === 0x0B00) && offset === 0x31) offset = 0x30;
          if (targetBase === 0x0980) {
            if (offset === 0x33) offset = 0x32;
            if (offset === 0x31) offset = 0x30;
            if (targetLang === 'as') {
              if (offset === 0x30) { result += '\\u09F0'; continue; }
              if (offset === 0x35) { result += '\\u09F1'; continue; }
            } else if (offset === 0x35) {
              offset = 0x2C;
            }
          }
          if (targetBase === 0x0A00) {
            if (offset === 0x31) offset = 0x30;
            if (offset === 0x37) offset = 0x36;
            if (offset === 0x3D) { result += "'"; continue; }
            if (offset === 0x0B) { result += 'ਰਿ'; continue; }
            if (offset === 0x60) { result += 'ਰੀ'; continue; }
            if (offset === 0x0C || offset === 0x61) { result += 'ਲਿ'; continue; }
            if (offset === 0x43) { result += '੍ਰਿ'; continue; }
            if (offset === 0x44) { result += '੍ਰੀ'; continue; }
          }
          if (targetBase === 0x0B80) {
            if (offset >= 0x16 && offset <= 0x18) offset = 0x15;
            if (offset === 0x1B || offset === 0x1D) offset = 0x1A;
            if (offset >= 0x20 && offset <= 0x22) offset = 0x1F;
            if (offset >= 0x25 && offset <= 0x27) offset = 0x24;
            if (offset >= 0x2B && offset <= 0x2D) offset = 0x2A;
            if (offset === 0x0B || offset === 0x43) { result += offset === 0x0B ? 'ரு' : '்ரு'; continue; }
            if (offset === 0x02) { result += 'ம்'; continue; }
          }
          result += String.fromCharCode(targetBase + offset);
        } else {
          result += knText[i];
        }
      }
      if (targetBase === 0x0900) result = result.replace(/ओं/g, 'ॐ');
      return result;
    }

    let MANTRAS = [...INITIAL_MANTRAS];
    try {
      const savedCustom = JSON.parse(localStorage.getItem('nitya_pathana_custom_mantras_v2') || '[]');
      if (Array.isArray(savedCustom) && savedCustom.length > 0) {
        const existingIds = new Set(MANTRAS.map(m => m.id));
        MANTRAS = [...MANTRAS, ...savedCustom.filter(m => !existingIds.has(m.id))];
      }
    } catch (e) {}

    let selectedLang = 'kn';
    let sankalpaLang = 'kn';
    let deityFilter = 'all';
    let activeMainTabId = MAIN_CATEGORY_TABS[0]?.id || 'sankalpa';
    let activeMantraId = MANTRAS[0]?.id || '';
    let fontScale = 'large';
    let isMeaningExpanded = false;
    let allStanzasExpanded = false;
    let expandedStanzas = {};
    let bhavaniRecension = 'na';
    let lastActiveCarouselSlot = '';
    let lastActiveCarouselTotal = 0;

    const STANDALONE_BUILD_ID = 'v56-low-mem-multiline';
    let MANTRA_OVERRIDES = Object.assign({}, INITIAL_MANTRA_OVERRIDES || {});
    let SAVED_TAB_ASSIGNMENTS = INITIAL_TAB_ASSIGNMENTS ? Object.assign({}, INITIAL_TAB_ASSIGNMENTS) : null;
    try {
      const prevBuildId = localStorage.getItem('nitya_pathana_build_id');
      if (prevBuildId !== STANDALONE_BUILD_ID) {
        // Clear stale local tab/mantra overrides from older pasted HTML versions so new updates always appear immediately
        localStorage.removeItem('nitya_pathana_mantra_overrides_v1');
        localStorage.removeItem('nitya_pathana_tab_assignments_v1');
        localStorage.setItem('nitya_pathana_build_id', STANDALONE_BUILD_ID);
      } else {
        const ov = JSON.parse(localStorage.getItem('nitya_pathana_mantra_overrides_v1') || 'null');
        if (ov && typeof ov === 'object') MANTRA_OVERRIDES = Object.assign({}, MANTRA_OVERRIDES, ov);
        const ta = JSON.parse(localStorage.getItem('nitya_pathana_tab_assignments_v1') || 'null');
        if (ta && typeof ta === 'object') SAVED_TAB_ASSIGNMENTS = ta;
      }
    } catch (e) {}

    function stripLeadingOrderMarker(rawTitle) {
      return String(rawTitle || '').replace(/^\\s*#\\s*\\d+\\s*[·.:–—-]?\\s*/, '').trim();
    }

    function getMainTabLabel(tab) {
      if (!tab) return '';
      if (selectedLang === 'en') return tab.labelEn;
      if (selectedLang === 'kn' || selectedLang === 'tcy') return tab.labelKn;
      if (selectedLang === 'sa') return tab.labelSa || transliterateFromKannada(tab.labelKn, selectedLang);
      if (DEVANAGARI_LANGS.has(selectedLang)) return tab.labelHi || tab.labelSa || transliterateFromKannada(tab.labelKn, selectedLang);
      return transliterateFromKannada(tab.labelKn, selectedLang);
    }

    function getNavBarLabels() {
      if (selectedLang === 'en') {
        return { prev: 'Previous Mantra', current: 'Present Mantra', next: 'Next Mantra', firstMantra: 'First Mantra', lastMantra: 'Last Mantra' };
      }
      if (selectedLang === 'sa') {
        return { prev: 'पूर्व मन्त्रः', current: 'वर्तमान मन्त्रः', next: 'अग्रिम मन्त्रः', firstMantra: 'प्रथम मन्त्रः', lastMantra: 'अन्तिम मन्त्रः' };
      }
      if (DEVANAGARI_LANGS.has(selectedLang)) {
        return { prev: 'पिछला मंत्र', current: 'वर्तमान मंत्र', next: 'अगला मंत्र', firstMantra: 'प्रथम मंत्र', lastMantra: 'अंतिम मंत्र' };
      }
      if (selectedLang === 'kn' || selectedLang === 'tcy') {
        return { prev: 'ಹಿಂದಿನ ಮಂತ್ರ', current: 'ಪ್ರಸ್ತುತ ಮಂತ್ರ', next: 'ಮುಂದಿನ ಮಂತ್ರ', firstMantra: 'ಮೊದಲ ಮಂತ್ರ', lastMantra: 'ಕೊನೆಯ ಮಂತ್ರ' };
      }
      return {
        prev: transliterateFromKannada('ಹಿಂದಿನ ಮಂತ್ರ', selectedLang),
        current: transliterateFromKannada('ಪ್ರಸ್ತುತ ಮಂತ್ರ', selectedLang),
        next: transliterateFromKannada('ಮುಂದಿನ ಮಂತ್ರ', selectedLang),
        firstMantra: transliterateFromKannada('ಮೊದಲ ಮಂತ್ರ', selectedLang),
        lastMantra: transliterateFromKannada('ಕೊನೆಯ ಮಂತ್ರ', selectedLang)
      };
    }

    function mainTabHeroSlotKey(tabId) {
      const safe = String(tabId || 'tab').toLowerCase().replace(/[^a-z0-9_-]/g, '-').slice(0, 64);
      return 'maintab-' + safe + '__hero';
    }

    function getEffectiveMantra(m) {
      if (!m) return m;
      const ov = MANTRA_OVERRIDES[m.id];
      if (!ov || typeof ov !== 'object') return m;
      return Object.assign({}, m, ov);
    }

    function getEffectiveMantras() {
      return MANTRAS.map(getEffectiveMantra);
    }

    function getEffectiveTabAssignments() {
      const list = getEffectiveMantras();
      const byOrder = {};
      const validIds = {};
      list.forEach(function(m) {
        byOrder[m.orderNumber] = m;
        validIds[m.id] = true;
      });
      const result = {};
      MAIN_CATEGORY_TABS.forEach(function(tab) {
        const rawSaved = SAVED_TAB_ASSIGNMENTS && Array.isArray(SAVED_TAB_ASSIGNMENTS[tab.id]) ? SAVED_TAB_ASSIGNMENTS[tab.id] : null;
        if (rawSaved) {
          const seen = {};
          const cleaned = [];
          rawSaved.forEach(function(id) {
            if (typeof id === 'string' && validIds[id] && !seen[id]) {
              seen[id] = true;
              cleaned.push(id);
            }
          });
          result[tab.id] = cleaned;
        } else {
          const ids = [];
          (tab.defaultOrderNumbers || []).forEach(function(num) {
            if (byOrder[num]) ids.push(byOrder[num].id);
          });
          result[tab.id] = ids;
        }
      });
      return result;
    }

    function findMainTabsForMantra(mantraId, assignments) {
      const matched = [];
      MAIN_CATEGORY_TABS.forEach(function(tab) {
        const arr = assignments[tab.id];
        if (Array.isArray(arr) && arr.indexOf(mantraId) !== -1) matched.push(tab.id);
      });
      return matched;
    }

    function mergeOfflineLocalMediaState() {
      try {
        const offlineRaw = JSON.parse(lsGet('nitya_pathana_offline_media_v1', '{}') || '{}');
        if (offlineRaw && typeof offlineRaw === 'object') {
          Object.keys(offlineRaw).forEach(function(k) {
            if (Array.isArray(offlineRaw[k])) CUSTOM_MEDIA_MAP[k] = offlineRaw[k];
          });
        }
        const offlineHidden = JSON.parse(lsGet('nitya_pathana_offline_hidden_defaults_v1', '{}') || '{}');
        if (offlineHidden && typeof offlineHidden === 'object') {
          let cleanedOffline = false;
          Object.keys(offlineHidden).forEach(function(k) {
            if (!offlineHidden[k]) return;
            const customList = Array.isArray(CUSTOM_MEDIA_MAP[k]) ? CUSTOM_MEDIA_MAP[k] : [];
            if (k.indexOf('sankalpa-mantra__stanza__') === 0 && customList.length === 0) {
              delete offlineHidden[k];
              delete HIDDEN_DEFAULT_SLOTS[k];
              cleanedOffline = true;
              return;
            }
            HIDDEN_DEFAULT_SLOTS[k] = true;
          });
          if (cleanedOffline) {
            lsSet('nitya_pathana_offline_hidden_defaults_v1', JSON.stringify(offlineHidden));
          }
        }
      } catch (e) {}
    }

    let CUSTOM_MEDIA_MAP = Object.assign({}, INITIAL_CUSTOM_MEDIA_MAP || {});
    let HIDDEN_DEFAULT_SLOTS = Object.assign({}, INITIAL_HIDDEN_DEFAULT_SLOTS || {});
    mergeOfflineLocalMediaState();
    let customMediaSlideIdx = {};
    let customMediaAdminToken = null;
    let mediaAdminTarget = null;
    let mediaAdminClockTimer = null;
    let mediaAdminOpenedAt = null;

    function customMediaSlotKey(mantraId, target) {
      const safeId = String(mantraId || 'mantra').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'mantra';
      return target === 'hero' ? (safeId + '__hero') : (safeId + '__stanza__' + target);
    }

    function stepCustomCarousel(slotKey, delta, totalSlides) {
      if (!slotKey || totalSlides <= 1) return;
      lastActiveCarouselSlot = slotKey;
      lastActiveCarouselTotal = totalSlides;
      const cur = Number(customMediaSlideIdx[slotKey] || 0);
      customMediaSlideIdx[slotKey] = (cur + delta + totalSlides) % totalSlides;
      renderAll();
    }

    function setCustomCarouselSlide(slotKey, idx) {
      lastActiveCarouselSlot = slotKey;
      customMediaSlideIdx[slotKey] = Math.max(0, Number(idx || 0));
      renderAll();
    }

    let carouselTouchStartX = 0;
    function onCarouselTouchStart(e) {
      if (e && e.touches && e.touches[0]) carouselTouchStartX = e.touches[0].clientX;
    }
    function onCarouselTouchEnd(e, slotKey, totalSlides) {
      if (!e || !e.changedTouches || !e.changedTouches[0] || totalSlides <= 1) return;
      const dx = e.changedTouches[0].clientX - carouselTouchStartX;
      if (Math.abs(dx) > 42) {
        stepCustomCarousel(slotKey, dx < 0 ? 1 : -1, totalSlides);
      }
    }

    function wrapCarouselSlotHtml(slotKey, slotLabel, cardMode, defaultInnerHtml, opts) {
      const options = opts || {};
      const hasBuiltInDefault = options.hasBuiltInDefault !== false;
      const hideEmptyShell = Boolean(options.hideEmptyShell);
      const builtInSlides = Array.isArray(options.builtInSlides) ? options.builtInSlides : [];
      const list = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey] : [];
      const isDefaultHidden = !hasBuiltInDefault || (Boolean(HIDDEN_DEFAULT_SLOTS[slotKey]) && !(String(slotKey || '').indexOf('sankalpa-mantra__stanza__') === 0 && list.length === 0));
      const hasDefaultSlide = hasBuiltInDefault && !isDefaultHidden;
      const builtInCount = hasDefaultSlide ? (builtInSlides.length > 0 ? builtInSlides.length : 1) : 0;
      const totalSlides = builtInCount + list.length;
      const curIdx = totalSlides === 0 ? 0 : Math.min(totalSlides - 1, Math.max(0, Number(customMediaSlideIdx[slotKey] || 0)));
      const sKeyAttr = escAttr(slotKey);
      const sLblAttr = escAttr(slotLabel || 'Deity Darshan');

      if (totalSlides === 0 && hideEmptyShell && !customMediaAdminToken) {
        return '';
      }

      if (totalSlides > 1) {
        lastActiveCarouselSlot = slotKey;
        lastActiveCarouselTotal = totalSlides;
      }

      let activeHtml = '';
      let activeCustomItem = null;
      if (totalSlides === 0) {
        activeHtml = '<div class="p-6 bg-[#140E0B] text-center text-stone-300 space-y-2.5">'
          + '<div class="text-xs font-medium text-amber-200">' + (hasBuiltInDefault ? 'Default visual hidden for this slot' : 'No images added to this header slot yet') + '</div>'
          + (customMediaAdminToken ? '<div class="flex flex-wrap items-center justify-center gap-2">'
          + (hasBuiltInDefault ? '<button type="button" data-slot-key="' + sKeyAttr + '" onclick="event.stopPropagation(); toggleStandaloneDefaultHidden(this.getAttribute(\\'data-slot-key\\'), false);" class="px-3 py-1.5 rounded-lg bg-amber-900/60 hover:bg-amber-800 text-amber-100 border border-amber-500/40 text-xs font-semibold cursor-pointer">↺ Restore Default</button>' : '')
          + '<button type="button" data-slot-key="' + sKeyAttr + '" data-slot-label="' + sLblAttr + '" onclick="event.stopPropagation(); openCustomMediaAdminFromEl(this);" class="px-3 py-1.5 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold cursor-pointer">+ Add Image</button>'
          + '</div>' : '')
          + '</div>';
      } else if (hasDefaultSlide && curIdx < builtInCount) {
        if (builtInSlides.length > 0) {
          const bSlide = builtInSlides[curIdx] || builtInSlides[0];
          activeHtml = imgCardHtml(rImg(bSlide.src), bSlide.alt || bSlide.titleKn || slotLabel, cardMode === 'hero' ? 'hero' : 'default', bSlide.titleKn || '')
            + (bSlide.titleKn || bSlide.subtitleKn ? '<div class="px-4 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center"><div class="text-xs font-semibold text-amber-200 font-serif-sacred">' + escAttr(bSlide.titleKn || '') + '</div>' + (bSlide.subtitleKn ? '<div class="text-[11px] text-stone-300 mt-0.5">' + escAttr(bSlide.subtitleKn) + '</div>' : '') + '</div>' : '');
        } else {
          activeHtml = defaultInnerHtml;
        }
      } else {
        const customIdx = curIdx - builtInCount;
        const item = list[customIdx] || list[0];
        activeCustomItem = item;
        const imgUrl = rImg(item.url);
        const cap = item.caption || (slotLabel + ' — #' + (customIdx + 1));
        activeHtml = imgCardHtml(imgUrl, cap, cardMode === 'hero' ? 'hero' : 'default', cap);
      }

      const arrowsHtml = totalSlides > 1
        ? '<button type="button" onclick="event.stopPropagation(); stepCustomCarousel(\\'' + sKeyAttr + '\\', -1, ' + totalSlides + ');" title="Previous" aria-label="Previous image" class="hcmm-carousel-btn" style="left:0.625rem;">‹</button>'
          + '<button type="button" onclick="event.stopPropagation(); stepCustomCarousel(\\'' + sKeyAttr + '\\', 1, ' + totalSlides + ');" title="Next" aria-label="Next image" class="hcmm-carousel-btn" style="right:0.625rem;">›</button>'
        : '';

      const dotsHtml = totalSlides > 1
        ? Array.from({ length: totalSlides }, function(_, i) {
            const act = i === curIdx;
            return '<button type="button" aria-label="Slide ' + (i + 1) + '" onclick="event.stopPropagation(); setCustomCarouselSlide(\\'' + sKeyAttr + '\\', ' + i + ');" class="hcmm-dot-btn ' + (act ? 'active' : '') + '"></button>';
          }).join('')
          + '<span class="text-[10.5px] font-mono text-amber-200/90 ml-1.5">' + (curIdx + 1) + ' / ' + totalSlides + '</span>'
        : '';

      let adminControlsHtml = '';
      if (customMediaAdminToken) {
        const customIdx = activeCustomItem ? (hasDefaultSlide ? curIdx - 1 : curIdx) : -1;
        let btns = '';
        if (activeCustomItem && list.length > 1) {
          btns += '<button type="button" ' + (customIdx <= 0 ? 'disabled' : '') + ' data-slot-key="' + sKeyAttr + '" data-img-id="' + escAttr(activeCustomItem.id) + '" onclick="event.stopPropagation(); reorderStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'), \\'left\\');" class="px-1.5 py-1 rounded-md bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-amber-100 text-[10.5px] font-semibold cursor-pointer">←</button>';
          btns += '<button type="button" ' + (customIdx >= list.length - 1 ? 'disabled' : '') + ' data-slot-key="' + sKeyAttr + '" data-img-id="' + escAttr(activeCustomItem.id) + '" onclick="event.stopPropagation(); reorderStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'), \\'right\\');" class="px-1.5 py-1 rounded-md bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-amber-100 text-[10.5px] font-semibold cursor-pointer">→</button>';
        }
        if (hasBuiltInDefault && hasDefaultSlide && curIdx === 0) {
          btns += '<button type="button" data-slot-key="' + sKeyAttr + '" onclick="event.stopPropagation(); toggleStandaloneDefaultHidden(this.getAttribute(\\'data-slot-key\\'), true);" class="px-2 py-1 rounded-lg bg-red-950/80 hover:bg-red-800 text-red-200 border border-red-500/40 text-[10.5px] font-semibold cursor-pointer">Hide Default</button>';
        } else if (hasBuiltInDefault && isDefaultHidden) {
          btns += '<button type="button" data-slot-key="' + sKeyAttr + '" onclick="event.stopPropagation(); toggleStandaloneDefaultHidden(this.getAttribute(\\'data-slot-key\\'), false);" class="px-2 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-800 text-amber-200 border border-amber-500/40 text-[10.5px] font-semibold cursor-pointer">↺ Restore Default</button>';
        }
        if (activeCustomItem) {
          btns += '<button type="button" data-slot-key="' + sKeyAttr + '" data-img-id="' + escAttr(activeCustomItem.id) + '" onclick="event.stopPropagation(); removeStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'));" class="px-2 py-1 rounded-lg bg-red-900/90 hover:bg-red-700 text-white text-[10.5px] font-semibold cursor-pointer">🗑 Remove</button>';
        }
        const addLbl = list.length > 0 ? ('+ Add / Manage (' + list.length + ')') : '+ Add Image';
        btns += '<button type="button" data-slot-key="' + sKeyAttr + '" data-slot-label="' + sLblAttr + '" onclick="event.stopPropagation(); openCustomMediaAdminFromEl(this);" class="px-2.5 py-1 rounded-lg border text-[10.5px] font-semibold cursor-pointer bg-[#9A3412] text-white border-amber-400/50">' + addLbl + '</button>';
        adminControlsHtml = '<div class="flex flex-wrap items-center gap-1.5">' + btns + '</div>';
      }

      const showBottomStrip = totalSlides > 1 || Boolean(customMediaAdminToken);
      const bottomBarHtml = showBottomStrip
        ? '<div class="hcmm-carousel-bar"><div class="flex flex-wrap items-center gap-1.5">' + dotsHtml + '</div>' + adminControlsHtml + '</div>'
        : '';

      return '<div class="relative w-full bg-[#140E0B]" ontouchstart="onCarouselTouchStart(event)" ontouchend="onCarouselTouchEnd(event, \\'' + sKeyAttr + '\\', ' + totalSlides + ')" onmouseenter="if(' + totalSlides + ' > 1){lastActiveCarouselSlot=\\'' + sKeyAttr + '\\'; lastActiveCarouselTotal=' + totalSlides + ';}">'
        + '<div class="relative w-full">' + activeHtml + arrowsHtml + '</div>'
        + bottomBarHtml
        + '</div>';
    }

    function computeTodayPanchangaJs(date = new Date()) {
      const refNewMoonMs = Date.UTC(2024, 0, 11, 11, 57, 0);
      const synodicMonthDays = 29.530588853;
      const siderealMonthDays = 27.321661;
      const elapsedDays = (date.getTime() - refNewMoonMs) / (1000 * 60 * 60 * 24);
      const year = date.getFullYear();
      const month = date.getMonth();
      const day = date.getDate();
      const effectiveCycleYear = month > 2 || (month === 2 && day >= 22) ? year : year - 1;
      const samvatsaraIndex = (((effectiveCycleYear - 1987) % 60) + 60) % 60;
      const samvatsaraKn = (SAMVATSARA_60_OPTIONS[samvatsaraIndex] || SAMVATSARA_60_OPTIONS[39]).kn;
      const manvantaraKn = MANVANTARA_LIST[0].kn;
      const synodicPhase = ((elapsedDays % synodicMonthDays) + synodicMonthDays) % synodicMonthDays;
      const tithiIndex30 = Math.floor((synodicPhase / synodicMonthDays) * 30);
      const isShukla = tithiIndex30 < 15;
      const pakshaKn = isShukla ? 'ಶುಕ್ಲ ಪಕ್ಷೇ' : 'ಕೃಷ್ಣ ಪಕ್ಷೇ';
      const tithiNames14 = ['ಪಾಡ್ಯ','ಬಿದಿಗೆ','ತದಿಗೆ','ಚೌತಿ','ಪಂಚಮಿ','ಷಷ್ಠಿ','ಸಪ್ತಮಿ','ಅಷ್ಟಮಿ','ನವಮಿ','ದಶಮಿ','ಏಕಾದಶಿ','ದ್ವಾದಶಿ','ತ್ರಯೋದಶಿ','ಚತುರ್ದಶಿ'];
      const withinPakshaIdx = tithiIndex30 % 15;
      const tithiKn = withinPakshaIdx === 14 ? (isShukla ? 'ಪೌರ್ಣಮಿ' : 'ಅಮಾವಾಸ್ಯೆ') : (tithiNames14[withinPakshaIdx] || 'ಪಾಡ್ಯ');
      const varaKn = (VARA_OPTIONS[date.getDay()] || VARA_OPTIONS[0]).kn;
      const refSiderealDeg = 266.0;
      const moonSiderealDeg = (((refSiderealDeg + (elapsedDays / siderealMonthDays) * 360) % 360) + 360) % 360;
      const nakIndex = Math.floor(moonSiderealDeg / (360 / 27)) % 27;
      const rashiIndex = Math.floor(moonSiderealDeg / 30) % 12;
      const nakshatraKn = (NAKSHATRA_OPTIONS[nakIndex] || NAKSHATRA_OPTIONS[0]).kn;
      const rashiKn = (RASHI_OPTIONS[rashiIndex] || RASHI_OPTIONS[0]).kn;
      return { samvatsaraKn, manvantaraKn, pakshaKn, tithiKn, varaKn, nakshatraKn, rashiKn };
    }

    const todayPanchangaInit = computeTodayPanchangaJs();
    let sankalpaState = {
      gotraKn: GOTRA_OPTIONS[0].kn,
      customGotraKn: '',
      devoteeNameKn: 'ಶ್ರೀ ಭಕ್ತ',
      samvatsaraKn: todayPanchangaInit.samvatsaraKn,
      manvantaraKn: todayPanchangaInit.manvantaraKn,
      varaKn: todayPanchangaInit.varaKn,
      rashiKn: todayPanchangaInit.rashiKn,
      nakshatraKn: todayPanchangaInit.nakshatraKn,
      pakshaKn: todayPanchangaInit.pakshaKn,
      tithiKn: todayPanchangaInit.tithiKn,
      purposeKn: 'ಸಕುಟುಂಬಸ್ಯ ಕ್ಷೇಮ-ಸ್ಥೈರ್ಯ-ವೀರ್ಯ-ವಿಜಯ-ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ'
    };
    try {
      const savedSankalpa = JSON.parse(localStorage.getItem('nitya_pathana_sankalpa_v4') || 'null');
      if (savedSankalpa && savedSankalpa.gotraKn) {
        const g = savedSankalpa.gotraKn;
        if (g.includes('ರಂಭಾಪುರಿ')) savedSankalpa.gotraKn = GOTRA_OPTIONS[0].kn;
        else if (g.includes('ಉಜ್ಜಯಿನಿ')) savedSankalpa.gotraKn = GOTRA_OPTIONS[1].kn;
        else if (g.includes('ಕೇದಾರ')) savedSankalpa.gotraKn = GOTRA_OPTIONS[2].kn;
        else if (g.includes('ಶೈಲ')) savedSankalpa.gotraKn = GOTRA_OPTIONS[3].kn;
        else if (g.includes('ಕಾಶಿ')) savedSankalpa.gotraKn = GOTRA_OPTIONS[4].kn;
        sankalpaState = { ...sankalpaState, ...savedSankalpa };
      }
    } catch (e) {}

    function updateSankalpaField(field, val) {
      sankalpaState[field] = val;
      try { localStorage.setItem('nitya_pathana_sankalpa_v4', JSON.stringify(sankalpaState)); } catch (e) {}
      renderRightWorkspace();
    }

    function autoSelectTodayPanchangaJs() {
      const fresh = computeTodayPanchangaJs();
      sankalpaState = {
        ...sankalpaState,
        samvatsaraKn: fresh.samvatsaraKn,
        manvantaraKn: fresh.manvantaraKn,
        varaKn: fresh.varaKn,
        rashiKn: fresh.rashiKn,
        nakshatraKn: fresh.nakshatraKn,
        pakshaKn: fresh.pakshaKn,
        tithiKn: fresh.tithiKn
      };
      try { localStorage.setItem('nitya_pathana_sankalpa_v4', JSON.stringify(sankalpaState)); } catch (e) {}
      renderRightWorkspace();
    }

    function getGeneratedSankalpaTexts() {
      const gotra = (sankalpaState.customGotraKn || sankalpaState.gotraKn || GOTRA_OPTIONS[0].kn).trim();
      const name = (sankalpaState.devoteeNameKn || 'ಶ್ರೀ ಭಕ್ತ').trim();
      const samvatsara = sankalpaState.samvatsaraKn || 'ಪರಾಭವ';
      const manvantara = sankalpaState.manvantaraKn || 'ವೈವಸ್ವತಮನ್ವಂತರೇ';
      const vara = sankalpaState.varaKn || (VARA_OPTIONS[new Date().getDay()] || VARA_OPTIONS[0]).kn;
      const rashi = sankalpaState.rashiKn || 'ಮೇಷ';
      const nak = sankalpaState.nakshatraKn || 'ರೋಹಿಣಿ';
      const paksha = sankalpaState.pakshaKn || 'ಶುಕ್ಲ ಪಕ್ಷೇ';
      const tithi = sankalpaState.tithiKn || 'ಪೌರ್ಣಮಿ';
      const purp = sankalpaState.purposeKn || 'ಸಕುಟುಂಬಸ್ಯ ಕ್ಷೇಮ-ಸ್ಥೈರ್ಯ-ವೀರ್ಯ-ವಿಜಯ-ಆಯುರಾರೋಗ್ಯ-ಐಶ್ವರ್ಯಾಭಿವೃದ್ಧಿ ಅರ್ಥಂ';
      const kn = \`ಓಂ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ । ಹರಿಃ ಓಂ ॥
ಆಚಮ್ಯ । ಪ್ರಾಣಾನಾಯಮ್ಯ । ದೇಶಕಾಲೌ ಸಂಕೀರ್ತ್ಯ ।
ಶುಭೇ ಶೋಭನೇ ಮುಹೂರ್ತೇ ಅದ್ಯ ಬ್ರಹ್ಮಣಃ ದ್ವಿತೀಯಪರಾರ್ಧೇ ಶ್ವೇತವರಾಹಕಲ್ಪೇ \${manvantara} ಕಲಿಯುಗೇ ಪ್ರಥಮಪಾದೇ ಜಂಬೂದ್ವೀಪೇ ಭರತವರ್ಷೇ ಭರತಖಂಡೇ ದಂಡಕಾರಣ್ಯೇ ಗೋದಾವರ್ಯಾಃ ದಕ್ಷಿಣೇ ತೀರೇ ಶಾಲಿವಾಹನ ಶಕೇ ಅಸ್ಮಿನ್ ವರ್ತಮಾನೇ ವ್ಯಾವಹಾರಿಕೇ ಚಾಂದ್ರಮಾನೇನ ಶ್ರೀ \${samvatsara} ನಾಮ ಸಂವತ್ಸರೇ, \${paksha}, \${tithi}, \${vara}, \${nak} ನಕ್ಷತ್ರ ಯುಕ್ತಾಯಾಂ ಶುಭಯೋಗ ಶುಭಕರಣ ಏವಂಗುಣ ವಿಶೇಷಣ ವಿಶಿಷ್ಟಾಯಾಂ ಶುಭತಿಥೌ —

ಮಮ ಉಪಾತ್ತ ಸಮಸ್ತ ದುರಿತಕ್ಷಯದ್ವಾರಾ ಶ್ರೀ ಪರಮೇಶ್ವರ / ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ / ಇಷ್ಟದೇವತಾ ಪ್ರೀತ್ಯರ್ಥಂ,
"\${gotra}" ಗೋತ್ರೋದ್ಭವಸ್ಯ, "\${nak}" ನಕ್ಷತ್ರೇ "\${rashi}" ರಾಶೌ ಜಾತಸ್ಯ, "\${name}" ನಾಮಧೇಯಸ್ಯ ಮಮ ಸಹಕುಟುಂಬಸ್ಯ \${purp} ನಿತ್ಯ ಪೂಜಾ-ಧ್ಯಾನ-ಸ್ತೋತ್ರ ಪಾರಾಯಣಂ ಚ ಕರಿಷ್ಯೇ ॥\`;
      return {
        kn,
        sa: transliterateFromKannada(kn, 'sa'),
        en: transliterateFromKannada(kn, 'en'),
        fields: { gotra, name, samvatsara, manvantara, vara, rashi, nak, paksha, tithi, purp }
      };
    }

    const SANKALPA_GEO_STAGES_JS = [
      { key: 'jambudweepa', phraseKn: 'ಜಂಬೂದ್ವೀಪೇ', labelEn: 'Jambudweepa & Mount Meru', descKn: 'ಲವಣ ಸಮುದ್ರಾವೃತ ಪವಿತ್ರ ಜಂಬೂದ್ವೀಪ · ಮೇರು ಪರ್ವತ ದಕ್ಷಿಣ ಭಾಗ', x: 160, y: 78, rx: 122, ry: 50, jambuX: 160, jambuY: 84, jambuRx: 108, jambuRy: 46, color: '#FBBF24', useCosmicHero: true },
      { key: 'bharata', phraseKn: 'ಭರತವರ್ಷೇ · ಭರತಖಂಡೇ', labelEn: 'Bharata Varsha & Bharata Khanda', descKn: 'ಹಿಮವತ್ ಪರ್ವತದ (ಹಿಮಾಲಯ) ದಕ್ಷಿಣದ ಪುಣ್ಯ ಭರತಭೂಮಿ', x: 158, y: 46, rx: 110, ry: 24, jambuX: 160, jambuY: 124, jambuRx: 62, jambuRy: 19, color: '#FB923C', useCosmicHero: true },
      { key: 'dandakaranya', phraseKn: 'ದಂಡಕಾರಣ್ಯೇ · ದಕ್ಷಿಣಾಪಥೇ', labelEn: 'Dandakaranya & Dakshinapatha', descKn: 'ವಿಂಧ್ಯ ಪರ್ವತದ ದಕ್ಷಿಣದ ದಂಡಕಾರಣ್ಯ · ಶ್ರೀರಾಮಕ್ಷೇತ್ರ ಪ್ರಸ್ಥಭೂಮಿ', x: 158, y: 80, rx: 64, ry: 20, jambuX: 159, jambuY: 138, jambuRx: 32, jambuRy: 11, color: '#FDE047', useCosmicHero: true },
      { key: 'rivers', phraseKn: 'ಗೋದಾವರ್ಯಾಃ · ಕೃಷ್ಣಾ-ಕಾವೇರ್ಯೋಃ', labelEn: 'Godavari, Krishna & Kaveri Rivers', descKn: 'ಗೋದಾವರಿ, ಕೃಷ್ಣಾ ಮತ್ತು ಕಾವೇರಿ ಪುಣ್ಯ ನದಿಗಳ ಮಧ್ಯದೇಶ', x: 148, y: 118, rx: 56, ry: 26, jambuX: 164, jambuY: 142, jambuRx: 36, jambuRy: 14, color: '#38BDF8', useCosmicHero: true },
      { key: 'swagrihe', phraseKn: 'ಸ್ವಗೃಹೇ', labelEn: 'Swagrihe · Sacred Home Altar', descKn: 'ಪೂಜಾ ದೀಪಗಳಿಂದ ಬೆಳಗುವ ನಮ್ಮ ಸ್ವಗೃಹದ ದೇವರ ಮಂಟಪ', x: 274, y: 142, rx: 36, ry: 24, jambuX: 108, jambuY: 144, jambuRx: 28, jambuRy: 14, color: '#34D399', useCosmicHero: true }
    ];
    let sankalpaGeoStageIdx = 0;
    let sankalpaGeoMapMode = 'jambudweepa';
    let sankalpaGeoReciting = false;
    let sankalpaGeoTimer = null;
    let sankalpaGeoRunId = 0;

    function buildSankalpaGeoSvgInner(stageIdx, displayedImgUrl, isFullPage) {
      const st = SANKALPA_GEO_STAGES_JS[stageIdx] || SANKALPA_GEO_STAGES_JS[0];
      const heroJambu = SANKALPA_JAMBUDWEEPA_HERO_IMG || (DEITY_VISUALS.ganesha).imageUrl;
      const isJambu = displayedImgUrl === heroJambu;
      const cx = isJambu ? st.jambuX : st.x;
      const cy = isJambu ? st.jambuY : st.y;
      const rx = isJambu ? st.jambuRx : st.rx;
      const ry = isJambu ? st.jambuRy : st.ry;
      const riverGlow = stageIdx === 3;
      const gradId = 'sankalpaAuraGrad_' + stageIdx + (isFullPage ? '_fp' : '');
      const riverPaths = isJambu ? (
        '<path d="M 140 135 Q 158 139 178 144" fill="none" stroke="#38BDF8" stroke-opacity="' + (riverGlow ? '0.9' : '0.28') + '" stroke-width="' + (riverGlow ? '1.6' : '0.8') + '" stroke-linecap="round">'
        + '<animate attributeName="stroke-opacity" values="' + (riverGlow ? '0.55;0.98;0.55' : '0.18;0.38;0.18') + '" dur="2s" repeatCount="indefinite" />'
        + '</path>'
        + '<path d="M 142 142 Q 160 146 184 146" fill="none" stroke="#7DD3FC" stroke-opacity="' + (riverGlow ? '0.9' : '0.28') + '" stroke-width="' + (riverGlow ? '1.5' : '0.75') + '" stroke-linecap="round">'
        + '<animate attributeName="stroke-opacity" values="' + (riverGlow ? '0.95;0.5;0.95' : '0.35;0.16;0.35') + '" dur="2.2s" repeatCount="indefinite" />'
        + '</path>'
        + '<path d="M 152 149 Q 168 148 192 140" fill="none" stroke="#38BDF8" stroke-opacity="' + (riverGlow ? '0.9' : '0.26') + '" stroke-width="' + (riverGlow ? '1.4' : '0.75') + '" stroke-linecap="round" />'
      ) : (
        '<path d="M 104 99 Q 152 103 206 116" fill="none" stroke="#38BDF8" stroke-opacity="' + (riverGlow ? '0.9' : '0.32') + '" stroke-width="' + (riverGlow ? '2.1' : '1') + '" stroke-linecap="round" />'
        + '<path d="M 102 126 Q 144 128 190 120" fill="none" stroke="#7DD3FC" stroke-opacity="' + (riverGlow ? '0.9' : '0.32') + '" stroke-width="' + (riverGlow ? '2.1' : '1') + '" stroke-linecap="round" />'
        + '<path d="M 116 146 Q 148 148 180 144" fill="none" stroke="#38BDF8" stroke-opacity="' + (riverGlow ? '0.9' : '0.32') + '" stroke-width="' + (riverGlow ? '2' : '1') + '" stroke-linecap="round" />'
      );
      const bgImgTag = isFullPage ? ('<image href="' + escAttr(displayedImgUrl) + '" x="0" y="0" width="320" height="180" preserveAspectRatio="xMidYMid meet" />') : '';
      const cls = isFullPage ? 'w-full h-full max-h-full mx-auto block pointer-events-none' : 'absolute inset-0 w-full h-full pointer-events-none';
      const rxLo = Math.max(5, rx - 2);
      const rxHi = rx + 3;
      const durHalo = sankalpaGeoReciting ? '1.6s' : '2.4s';
      const durRing = sankalpaGeoReciting ? '1.4s' : '2.1s';
      return '<svg viewBox="0 0 320 180" class="' + cls + '" role="img" aria-label="Animated Vedic Sankalpa Geography Trajectory">'
        + '<defs><radialGradient id="' + gradId + '" cx="50%" cy="50%" r="55%">'
        + '<stop offset="0%" stop-color="' + st.color + '" stop-opacity="0.34" />'
        + '<stop offset="62%" stop-color="' + st.color + '" stop-opacity="0.14" />'
        + '<stop offset="100%" stop-color="' + st.color + '" stop-opacity="0" />'
        + '</radialGradient></defs>'
        + bgImgTag
        + riverPaths
        + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx + 6) + '" ry="' + (ry + 4) + '" fill="url(#' + gradId + ')">'
        + '<animate attributeName="rx" values="' + (rx + 2) + ';' + (rx + 9) + ';' + (rx + 2) + '" dur="' + durHalo + '" repeatCount="indefinite" />'
        + '<animate attributeName="ry" values="' + (ry + 1) + ';' + (ry + 6) + ';' + (ry + 1) + '" dur="' + durHalo + '" repeatCount="indefinite" />'
        + '</ellipse>'
        + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + st.color + '" stroke-width="1.6" stroke-opacity="0.85">'
        + '<animate attributeName="stroke-opacity" values="0.4;0.95;0.4" dur="' + durRing + '" repeatCount="indefinite" />'
        + '<animate attributeName="rx" values="' + rxLo + ';' + rxHi + ';' + rxLo + '" dur="' + durHalo + '" repeatCount="indefinite" />'
        + '</ellipse>'
        + '</svg>';
    }

    function updateSankalpaGeoDom() {
      const box = document.getElementById('sankalpaGeoHost');
      if (!box) return;
      const st = SANKALPA_GEO_STAGES_JS[sankalpaGeoStageIdx] || SANKALPA_GEO_STAGES_JS[0];
      const heroJambu = SANKALPA_JAMBUDWEEPA_HERO_IMG || (DEITY_VISUALS.ganesha).imageUrl;
      const riversDakshin = SANKALPA_BHARATA_RIVERS_IMG || heroJambu;
      const disp = sankalpaGeoMapMode === 'bharata' ? riversDakshin : heroJambu;
      const imgEl = document.getElementById('sankalpaGeoMainImg');
      const overlayHost = document.getElementById('sankalpaGeoSvgOverlay');
      const descEl = document.getElementById('sankalpaGeoDesc');
      if (imgEl && imgEl.getAttribute('src') !== disp) {
        imgEl.setAttribute('src', disp);
        imgEl.setAttribute('data-src', disp);
      }
      if (imgEl) {
        imgEl.setAttribute('data-title', 'ಜಂಬೂದ್ವೀಪ · ' + st.phraseKn + ' (' + st.labelEn + ')');
        imgEl.setAttribute('data-sub', st.descKn);
      }
      if (overlayHost) {
        overlayHost.innerHTML = buildSankalpaGeoSvgInner(sankalpaGeoStageIdx, disp, false);
      }
      if (descEl) {
        descEl.innerHTML = '<span class="font-bold text-amber-300">' + st.phraseKn + ':</span> ' + st.descKn;
      }
      SANKALPA_GEO_STAGES_JS.forEach(function(item, i) {
        const b = document.getElementById('sankalpaStageBtn_' + i);
        if (b) {
          b.className = i === sankalpaGeoStageIdx
            ? 'px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer bg-[#9A3412] text-amber-100 border-amber-400 shadow-xs'
            : 'px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer bg-[#1C1410] text-stone-300 border-amber-500/25 hover:border-amber-400/60';
        }
      });
      const jBtn = document.getElementById('sankalpaModeJambuBtn');
      const bBtn = document.getElementById('sankalpaModeBharataBtn');
      if (jBtn) jBtn.className = disp === heroJambu ? 'px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer bg-amber-500 text-stone-950' : 'px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer bg-stone-800 text-amber-200';
      if (bBtn) bBtn.className = disp === riversDakshin ? 'px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer bg-amber-500 text-stone-950' : 'px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer bg-stone-800 text-amber-200';
      const recBtn = document.getElementById('sankalpaGeoReciteBtn');
      if (recBtn) {
        recBtn.textContent = sankalpaGeoReciting ? '⏹ ನಿಲ್ಲಿಸಿ (Stop)' : '🔊 ಭೂಗೋಳ ಪಠಣ (Recite & Highlight)';
        recBtn.className = sankalpaGeoReciting
          ? 'px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer bg-emerald-700 hover:bg-emerald-800 text-white'
          : 'px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer bg-[#9A3412] hover:bg-[#7C2D12] text-amber-100';
      }
      const mainRecBtn = document.getElementById('sankalpaMainReciteBtn');
      if (mainRecBtn) {
        mainRecBtn.textContent = sankalpaGeoReciting ? '⏹ ನಿಲ್ಲಿಸಿ (Stop)' : '🔊 ಸಂಕಲ್ಪ ಶ್ರವಣ (Listen & Highlight)';
        mainRecBtn.className = sankalpaGeoReciting
          ? 'px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
          : 'px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white cursor-pointer';
      }
    }

    function setSankalpaGeoStage(idx, modeOverride) {
      sankalpaGeoStageIdx = Math.max(0, Math.min(SANKALPA_GEO_STAGES_JS.length - 1, idx));
      if (modeOverride) sankalpaGeoMapMode = modeOverride;
      updateSankalpaGeoDom();
    }

    function openSankalpaGeoZoom(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      const st = SANKALPA_GEO_STAGES_JS[sankalpaGeoStageIdx] || SANKALPA_GEO_STAGES_JS[0];
      const heroJambu = SANKALPA_JAMBUDWEEPA_HERO_IMG || (DEITY_VISUALS.ganesha).imageUrl;
      const riversDakshin = SANKALPA_BHARATA_RIVERS_IMG || heroJambu;
      const disp = sankalpaGeoMapMode === 'bharata' ? riversDakshin : heroJambu;
      const imgEl = document.getElementById('sankalpaGeoMainImg');
      openFullPageModalWithState({
        mode: 'image',
        imageSrc: disp,
        title: 'ಜಂಬೂದ್ವೀಪ · ' + st.phraseKn + ' (' + st.labelEn + ')',
        sub: st.descKn,
        animHtml: buildSankalpaGeoSvgInner(sankalpaGeoStageIdx, disp, true),
        originRect: captureZoomRect(imgEl)
      });
    }

    function pickAuthenticIndicVoice(pref) {
      if (typeof window.speechSynthesis === 'undefined') return null;
      try {
        const vs = window.speechSynthesis.getVoices() || [];
        if (pref && pref !== 'en') {
          const exact = vs.find(x => x.lang && x.lang.toLowerCase().startsWith(pref));
          if (exact) return exact;
        }
        return vs.find(x => x.lang && x.lang.toLowerCase().startsWith('kn'))
          || vs.find(x => x.lang && x.lang.toLowerCase().startsWith('sa'))
          || vs.find(x => x.lang && x.lang.toLowerCase().startsWith('hi'))
          || null;
      } catch (e) { return null; }
    }

    function stopSankalpaRecitation() {
      sankalpaGeoRunId += 1;
      if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
      if (typeof window.speechSynthesis !== 'undefined') {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      sankalpaGeoReciting = false;
      updateSankalpaGeoDom();
    }

    function speakSankalpaGeoOnly() {
      if (sankalpaGeoReciting) {
        stopSankalpaRecitation();
        return;
      }
      const myRunId = ++sankalpaGeoRunId;
      const line = 'ಜಂಬೂದ್ವೀಪೇ, ಭರತವರ್ಷೇ ಭರತಖಂಡೇ, ದಕ್ಷಿಣಾಪಥೇ ದಂಡಕಾರಣ್ಯೇ ರಾಮಕ್ಷೇತ್ರೇ, ಗೋದಾವರ್ಯಾಃ ಕೃಷ್ಣಾ ಕಾವೇರ್ಯೋಃ ಮಧ್ಯದೇಶೇ, ಸ್ವಗೃಹೇ';
      sankalpaGeoReciting = true;
      sankalpaGeoStageIdx = 0;
      updateSankalpaGeoDom();
      let step = 0;
      if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
      if (typeof window.speechSynthesis !== 'undefined') {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      const chosenVoice = pickAuthenticIndicVoice('kn');
      if (chosenVoice && typeof window.speechSynthesis !== 'undefined') {
        sankalpaGeoTimer = setInterval(function() {
          if (myRunId !== sankalpaGeoRunId) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            return;
          }
          step = Math.min(SANKALPA_GEO_STAGES_JS.length - 1, step + 1);
          sankalpaGeoStageIdx = step;
          updateSankalpaGeoDom();
        }, 1850);
        const u = new SpeechSynthesisUtterance(line);
        u.voice = chosenVoice;
        u.lang = chosenVoice.lang;
        u.rate = 0.85;
        const done = function() {
          if (myRunId !== sankalpaGeoRunId) return;
          if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
          sankalpaGeoReciting = false;
          updateSankalpaGeoDom();
        };
        u.onend = done;
        u.onerror = done;
        window.speechSynthesis.speak(u);
      } else {
        // Never play foreign/English browser voices for Kannada/Sanskrit — silent visual highlight only
        sankalpaGeoTimer = setInterval(function() {
          if (myRunId !== sankalpaGeoRunId) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            return;
          }
          step += 1;
          if (step >= SANKALPA_GEO_STAGES_JS.length) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            sankalpaGeoReciting = false;
          } else {
            sankalpaGeoStageIdx = step;
          }
          updateSankalpaGeoDom();
        }, 1900);
      }
    }

    setInterval(function() {
      if (!sankalpaGeoReciting && document.getElementById('sankalpaGeoHost')) {
        sankalpaGeoStageIdx = (sankalpaGeoStageIdx + 1) % SANKALPA_GEO_STAGES_JS.length;
        updateSankalpaGeoDom();
      }
    }, 2800);

    function speakSankalpaText(lang) {
      if (sankalpaGeoReciting) {
        stopSankalpaRecitation();
        return;
      }
      const myRunId = ++sankalpaGeoRunId;
      const texts = getGeneratedSankalpaTexts();
      const txt = lang === 'sa' ? texts.sa : lang === 'en' ? texts.en : texts.kn;
      sankalpaGeoReciting = true;
      sankalpaGeoStageIdx = 0;
      updateSankalpaGeoDom();
      const idxJambu = Math.max(0, txt.search(/ಜಂಬೂ|जम्बू|Jambudwipe/i));
      const idxBharata = Math.max(idxJambu + 10, txt.search(/ಭರತವರ್ಷ|भारतवर्ष|Bharata-Varshe/i));
      const idxDanda = Math.max(idxBharata + 10, txt.search(/ದಂಡಕಾರಣ್ಯ|ದಕ್ಷಿಣಾಪಥ|दण्डकारण्ये|Dandakaranye/i));
      const idxRivers = Math.max(idxDanda + 10, txt.search(/ಗೋದಾವರ್|गोदावर्या|Godavaryah/i));
      const idxSwagrihe = Math.max(idxRivers + 12, txt.search(/ಗೋತ್ರೋದ್ಭವ|गोत्रोद्भव|Born in/i));
      if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
      if (typeof window.speechSynthesis !== 'undefined') {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      const pref = lang === 'sa' ? 'sa' : 'kn';
      const chosenVoice = pickAuthenticIndicVoice(pref);
      if (chosenVoice && typeof window.speechSynthesis !== 'undefined') {
        let gotBoundary = false;
        sankalpaGeoTimer = setInterval(function() {
          if (myRunId !== sankalpaGeoRunId) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            return;
          }
          if (!gotBoundary) {
            sankalpaGeoStageIdx = Math.min(4, sankalpaGeoStageIdx + 1);
            updateSankalpaGeoDom();
          }
        }, 2600);
        const u = new SpeechSynthesisUtterance(txt);
        u.voice = chosenVoice;
        u.lang = chosenVoice.lang;
        u.rate = 0.88;
        u.onboundary = function(ev) {
          if (myRunId !== sankalpaGeoRunId) return;
          gotBoundary = true;
          const ch = ev.charIndex || 0;
          let nxt = 0;
          if (ch >= idxSwagrihe) nxt = 4;
          else if (ch >= idxRivers) nxt = 3;
          else if (ch >= idxDanda) nxt = 2;
          else if (ch >= idxBharata) nxt = 1;
          else if (ch >= idxJambu) nxt = 0;
          if (nxt !== sankalpaGeoStageIdx) {
            sankalpaGeoStageIdx = nxt;
            updateSankalpaGeoDom();
          }
        };
        const done = function() {
          if (myRunId !== sankalpaGeoRunId) return;
          if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
          sankalpaGeoReciting = false;
          updateSankalpaGeoDom();
        };
        u.onend = done;
        u.onerror = done;
        window.speechSynthesis.speak(u);
      } else {
        // Never play foreign/English browser voices for Sankalpa — silent visual highlight only
        let step = 0;
        sankalpaGeoTimer = setInterval(function() {
          if (myRunId !== sankalpaGeoRunId) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            return;
          }
          step += 1;
          if (step > 4) {
            if (sankalpaGeoTimer) { clearInterval(sankalpaGeoTimer); sankalpaGeoTimer = null; }
            sankalpaGeoReciting = false;
          } else {
            sankalpaGeoStageIdx = step;
          }
          updateSankalpaGeoDom();
        }, 2200);
      }
    }

    function renderSankalpaHtmlBlock() {
      const texts = getGeneratedSankalpaTexts();
      const f = texts.fields;
      const blueSpan = (val) => \`<span class="text-blue-600 dark:text-sky-400 font-bold underline decoration-blue-400/60 bg-blue-50/80 dark:bg-blue-950/60 px-1.5 py-0.5 rounded-md">\${val}</span>\`;
      const tr = (val) => sankalpaLang === 'kn' ? val : transliterateFromKannada(val, sankalpaLang);

      const formattedSankalpaHtml = sankalpaLang === 'kn'
        ? \`ಓಂ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ । ಹರಿಃ ಓಂ ॥
ಆಚಮ್ಯ । ಪ್ರಾಣಾನಾಯಮ್ಯ । ದೇಶಕಾಲೌ ಸಂಕೀರ್ತ್ಯ ।
ಶುಭೇ ಶೋಭನೇ ಮುಹೂರ್ತೇ ಅದ್ಯ ಬ್ರಹ್ಮಣಃ ದ್ವಿತೀಯಪರಾರ್ಧೇ ಶ್ವೇತವರಾಹಕಲ್ಪೇ \${blueSpan(f.manvantara)} ಕಲಿಯುಗೇ ಪ್ರಥಮಪಾದೇ ಜಂಬೂದ್ವೀಪೇ ಭರತವರ್ಷೇ ಭರತಖಂಡೇ ದಂಡಕಾರಣ್ಯೇ ಗೋದಾವರ್ಯಾಃ ದಕ್ಷಿಣೇ ತೀರೇ ಶಾಲಿವಾಹನ ಶಕೇ ಅಸ್ಮಿನ್ ವರ್ತಮಾನೇ ವ್ಯಾವಹಾರಿಕೇ ಚಾಂದ್ರಮಾನೇನ ಶ್ರೀ \${blueSpan(f.samvatsara)} ನಾಮ ಸಂವತ್ಸರೇ, \${blueSpan(f.paksha)}, \${blueSpan(f.tithi)}, \${blueSpan(f.vara)}, \${blueSpan(f.nak)} ನಕ್ಷತ್ರ ಯುಕ್ತಾಯಾಂ ಶುಭಯೋಗ ಶುಭಕರಣ ಏವಂಗುಣ ವಿಶೇಷಣ ವಿಶಿಷ್ಟಾಯಾಂ ಶುಭತಿಥೌ —

ಮಮ ಉಪಾತ್ತ ಸಮಸ್ತ ದುರಿತಕ್ಷಯದ್ವಾರಾ ಶ್ರೀ ಪರಮೇಶ್ವರ / ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ / ಇಷ್ಟದೇವತಾ ಪ್ರೀತ್ಯರ್ಥಂ,
"\${blueSpan(f.gotra)}" ಗೋತ್ರೋದ್ಭವಸ್ಯ, "\${blueSpan(f.nak)}" ನಕ್ಷತ್ರೇ "\${blueSpan(f.rashi)}" ರಾಶೌ ಜಾತಸ್ಯ, "\${blueSpan(f.name)}" ನಾಮಧೇಯಸ್ಯ ಮಮ ಸಹಕುಟುಂಬಸ್ಯ \${blueSpan(f.purp)} ನಿತ್ಯ ಪೂಜಾ-ಧ್ಯಾನ-ಸ್ತೋತ್ರ ಪಾರಾಯಣಂ ಚ ಕರಿಷ್ಯೇ ॥\`
        : \`\${tr('ಓಂ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ । ಹರಿಃ ಓಂ ॥\\nಆಚಮ್ಯ । ಪ್ರಾಣಾನಾಯಮ್ಯ । ದೇಶಕಾಲೌ ಸಂಕೀರ್ತ್ಯ ।\\nಶುಭೇ ಶೋಭನೇ ಮುಹೂರ್ತೇ ಅದ್ಯ ಬ್ರಹ್ಮಣಃ ದ್ವಿತೀಯಪರಾರ್ಧೇ ಶ್ವೇತವರಾಹಕಲ್ಪೇ ')}\${blueSpan(tr(f.manvantara))}\${tr(' ಕಲಿಯುಗೇ ಪ್ರಥಮಪಾದೇ ಜಂಬೂದ್ವೀಪೇ ಭರತವರ್ಷೇ ಭರತಖಂಡೇ ದಂಡಕಾರಣ್ಯೇ ಗೋದಾವರ್ಯಾಃ ದಕ್ಷಿಣೇ ತೀರೇ ಶಾಲಿವಾಹನ ಶಕೇ ಅಸ್ಮಿನ್ ವರ್ತಮಾನೇ ವ್ಯಾವಹಾರಿಕೇ ಚಾಂದ್ರಮಾನೇನ ಶ್ರೀ ')}\${blueSpan(tr(f.samvatsara))}\${tr(' ನಾಮ ಸಂವತ್ಸರೇ, ')}\${blueSpan(tr(f.paksha))}, \${blueSpan(tr(f.tithi))}, \${blueSpan(tr(f.vara))}, \${blueSpan(tr(f.nak))}\${tr(' ನಕ್ಷತ್ರ ಯುಕ್ತಾಯಾಂ ಶುಭಯೋಗ ಶುಭಕರಣ ಏವಂಗುಣ ವಿಶೇಷಣ ವಿಶಿಷ್ಟಾಯಾಂ ಶುಭತಿಥೌ —\\n\\nಮಮ ಉಪಾತ್ತ ಸಮಸ್ತ ದುರಿತಕ್ಷಯದ್ವಾರಾ ಶ್ರೀ ಪರಮೇಶ್ವರ / ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ / ಇಷ್ಟದೇವತಾ ಪ್ರೀತ್ಯರ್ಥಂ,\\n"')}\${blueSpan(tr(f.gotra))}\${tr('" ಗೋತ್ರೋದ್ಭವಸ್ಯ, "')}\${blueSpan(tr(f.nak))}\${tr('" ನಕ್ಷತ್ರೇ "')}\${blueSpan(tr(f.rashi))}\${tr('" ರಾಶೌ ಜಾತಸ್ಯ, "')}\${blueSpan(tr(f.name))}\${tr('" ನಾಮಧೇಯಸ್ಯ ಮಮ ಸಹಕುಟುಂಬಸ್ಯ ')}\${blueSpan(tr(f.purp))}\${tr(' ನಿತ್ಯ ಪೂಜಾ-ಧ್ಯಾನ-ಸ್ತೋತ್ರ ಪಾರಾಯಣಂ ಚ ಕರಿಷ್ಯೇ ॥')}\`;

      const activePlainText = sankalpaLang === 'sa' ? texts.sa : sankalpaLang === 'en' ? texts.en : texts.kn;

      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-[#FBF8F3] via-amber-50/40 to-[#F4EFE6] dark:from-stone-900 dark:via-stone-900/90 dark:to-stone-950 p-4 sm:p-5 space-y-4 shadow-xs">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">✨ ಪೂಜಾ ಸಂಕಲ್ಪ ಜನರೇಟರ್ · Sankalpa (Puja Intention) Generator</h3>
                <span class="px-2 py-0.5 text-[11px] font-mono font-bold rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">ಇಂದಿನ ಪಂಚಾಂಗ ಸ್ವಯಂ ಆಯ್ಕೆಯಾಗಿದೆ · Auto-Selected 60-Manvantara/Samvatsara, Vara, Rashi, Nakshatra, Paksha & Tithi</span>
              </div>
              <p class="text-xs text-stone-600 dark:text-stone-400">ನಿಮ್ಮ ಗೋತ್ರ (ಪಂಚಪೀಠ / ವೇದ ಗೋತ್ರ), ಹೆಸರು, ೬೦ ಸಂವತ್ಸರ/ಮನ್ವಂತರ, ವಾರ, ರಾಶಿ ಮತ್ತು ನಕ್ಷತ್ರ ಆಯ್ಕೆಮಾಡಿ (ಆಯ್ಕೆಮಾಡಿದ ವಿವರಗಳು ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ)</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800">
                <span class="text-xs font-bold text-stone-700 dark:text-stone-300">ಭಾಷೆ / Language:</span>
                <select onchange="sankalpaLang = this.value; renderRightWorkspace();" class="text-xs font-bold text-[#9A3412] dark:text-amber-400 bg-transparent focus:outline-none cursor-pointer">
                  <option value="kn" \${sankalpaLang === 'kn' ? 'selected' : ''}>ಕನ್ನಡ (Kannada)</option>
                  <option value="sa" \${sankalpaLang === 'sa' ? 'selected' : ''}>संस्कृतम् (Sanskrit)</option>
                  <option value="en" \${sankalpaLang === 'en' ? 'selected' : ''}>English</option>
                </select>
              </div>
              <button type="button" onclick="autoSelectTodayPanchangaJs()" class="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[#9A3412]/40 bg-[#9A3412]/10 text-[#9A3412] dark:text-amber-300 cursor-pointer">ಇಂದಿನ ಪಂಚಾಂಗ ಸ್ವಯಂ ಆಯ್ಕೆ (Auto Today)</button>
              <button id="sankalpaMainReciteBtn" type="button" onclick="speakSankalpaText(sankalpaLang)" class="px-3 py-1.5 text-xs font-semibold rounded-lg text-white cursor-pointer \${sankalpaGeoReciting ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-[#9A3412] hover:bg-[#7C2D12]'}">\${sankalpaGeoReciting ? '⏹ ನಿಲ್ಲಿಸಿ (Stop)' : '🔊 ಸಂಕಲ್ಪ ಶ್ರವಣ (Listen & Highlight)'}</button>
              <button type="button" onclick="navigator.clipboard?.writeText(\${JSON.stringify(activePlainText)})" class="px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 cursor-pointer">📋 Copy</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೧. ಗೋತ್ರ (ಪಂಚಪೀಠ / ವೇದ ಗೋತ್ರ)</label>
              <select onchange="updateSankalpaField('gotraKn', this.value)" class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold">
                \${GOTRA_OPTIONS.map(g => \`<option value="\${g.kn}" \${sankalpaState.gotraKn === g.kn ? 'selected' : ''}>\${g.kn} (\${g.sa})</option>\`).join('')}
              </select>
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೨. ಭಕ್ತರ ಹೆಸರು / Devotee Name</label>
              <input type="text" value="\${sankalpaState.devoteeNameKn}" onchange="updateSankalpaField('devoteeNameKn', this.value)" placeholder="ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ..." class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold" />
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೩. ೬೦ ಸಂವತ್ಸರ / ಮನ್ವಂತರ (60 Cycle · Auto)</label>
              <select onchange="updateSankalpaField('samvatsaraKn', this.value)" class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold">
                \${SAMVATSARA_60_OPTIONS.map(s => \`<option value="\${s.kn}" \${sankalpaState.samvatsaraKn === s.kn ? 'selected' : ''}>\${s.num}. \${s.kn} (\${s.en})</option>\`).join('')}
              </select>
              <select onchange="updateSankalpaField('manvantaraKn', this.value)" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-blue-200 dark:border-sky-800 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-400 font-bold">
                \${MANVANTARA_LIST.map(m => \`<option value="\${m.kn}" \${sankalpaState.manvantaraKn === m.kn ? 'selected' : ''}>ಮನ್ವಂತರ: \${m.kn} (\${m.en})</option>\`).join('')}
              </select>
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೪. ಇಂದಿನ ವಾರ ಮತ್ತು ಸಂಕಲ್ಪ ಉದ್ದೇಶ (Vara & Purpose)</label>
              <select onchange="updateSankalpaField('varaKn', this.value)" class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold">
                \${VARA_OPTIONS.map(v => \`<option value="\${v.kn}" \${sankalpaState.varaKn === v.kn ? 'selected' : ''}>ವಾರ: \${v.kn} (\${v.en})</option>\`).join('')}
              </select>
              <select onchange="updateSankalpaField('purposeKn', this.value)" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-blue-200 dark:border-sky-800 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-400 font-bold">
                \${SANKALPA_PURPOSES.map(p => \`<option value="\${p.kn}" \${sankalpaState.purposeKn === p.kn ? 'selected' : ''}>\${p.kn}</option>\`).join('')}
              </select>
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೫. ನಕ್ಷತ್ರ (27) ಮತ್ತು ರಾಶಿ (12)</label>
              <select onchange="updateSankalpaField('nakshatraKn', this.value)" class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold">
                \${NAKSHATRA_OPTIONS.map((n, i) => \`<option value="\${n.kn}" \${sankalpaState.nakshatraKn === n.kn ? 'selected' : ''}>\${i + 1}. \${n.kn} ನಕ್ಷತ್ರ (\${n.en})</option>\`).join('')}
              </select>
              <select onchange="updateSankalpaField('rashiKn', this.value)" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-blue-200 dark:border-sky-800 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-400 font-bold">
                \${RASHI_OPTIONS.map(r => \`<option value="\${r.kn}" \${sankalpaState.rashiKn === r.kn ? 'selected' : ''}>ರಾಶಿ: \${r.kn} (\${r.en})</option>\`).join('')}
              </select>
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-stone-700 dark:text-stone-300">೬. ಪಕ್ಷ ಮತ್ತು ತಿಥಿ / Paksha & Tithi</label>
              <select onchange="updateSankalpaField('pakshaKn', this.value)" class="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-blue-300 dark:border-sky-800 bg-white dark:bg-stone-800 text-blue-700 dark:text-sky-400 font-bold">
                \${PAKSHA_OPTIONS.map(p => \`<option value="\${p.kn}" \${sankalpaState.pakshaKn === p.kn ? 'selected' : ''}>\${p.kn}</option>\`).join('')}
              </select>
              <select onchange="updateSankalpaField('tithiKn', this.value)" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-blue-200 dark:border-sky-800 bg-white/80 dark:bg-stone-800/80 text-blue-700 dark:text-sky-400 font-bold">
                \${TITHI_OPTIONS.map(t => \`<option value="\${t}" \${sankalpaState.tithiKn === t ? 'selected' : ''}>ತಿಥಿ: \${t}</option>\`).join('')}
              </select>
            </div>
          </div>

          <div class="rounded-xl border border-[#9A3412]/30 bg-white dark:bg-stone-900 p-4 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-bold text-[#9A3412] dark:text-amber-400">
                \${sankalpaLang === 'kn' ? 'ಕನ್ನಡ ಸಂಕಲ್ಪ ಮಂತ್ರ (Kannada Ritual Sankalpa):' : sankalpaLang === 'sa' ? 'संस्कृत संकल्प मन्त्रः (Sanskrit Devanagari Sankalpa):' : 'English (IAST) Ritual Sankalpa:'}
              </div>
              <span class="text-[11px] font-semibold text-blue-600 dark:text-sky-400">ನೀಲಿ ಬಣ್ಣ = ಆಯ್ಕೆಮಾಡಿದ ವೈಯಕ್ತಿಕ ಮತ್ತು ಪಂಚಾಂಗ ವಿವರಗಳು (Edited details in Blue)</span>
            </div>
            <p class="text-sm sm:text-base leading-relaxed text-stone-900 dark:text-stone-100 whitespace-pre-wrap font-medium mantra-verse-text">\${formattedSankalpaHtml}</p>
          </div>
        </div>
      \`;
    }

    function normalizeStandaloneVoiceQuery(raw) {
      return String(raw || '')
        .toLowerCase()
        .replace(/[#.,!?;:'"“”‘’।|()[\\]{}]+/g, ' ')
        .replace(/\\b(mantra|stotra|stotram|number|no|open|show|go to|search|find)\\b/g, ' ')
        .replace(/\\s+/g, ' ')
        .trim();
    }

    function getFilteredMantras() {
      const list = getEffectiveMantras();
      const rawQ = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
      if (!rawQ) return list;
      const cleaned = normalizeStandaloneVoiceQuery(rawQ);
      const numMatch = rawQ.match(/(?:^|#|\\s)(\\d{1,2})(?:\\s|$|[.,!?])/);
      const targetNum = numMatch ? parseInt(numMatch[1], 10) : null;
      const terms = cleaned.split(/\\s+/).filter(function(t) { return t.length >= 2; });
      return list.filter(m => {
        if (targetNum !== null && m.orderNumber === targetNum) return true;
        const hay = (m.titleKn + ' ' + m.titleEn + ' ' + (m.titleSa || '') + ' ' + m.deitySpecificNameKn + ' ' + m.deitySpecificNameEn + ' ' + m.kannadaText).toLowerCase();
        if (hay.indexOf(rawQ) !== -1 || (cleaned && hay.indexOf(cleaned) !== -1)) return true;
        if (String(m.orderNumber).padStart(2, '0').indexOf(cleaned || rawQ) !== -1) return true;
        return terms.length > 0 && terms.every(function(t) { return hay.indexOf(t) !== -1; });
      });
    }

    function getMantraTitle(m) {
      if (m.customTranslations?.[selectedLang]?.title) return m.customTranslations[selectedLang].title;
      if (selectedLang === 'kn' || selectedLang === 'tcy') return m.titleKn;
      if (DEVANAGARI_LANGS.has(selectedLang)) return m.titleSa || transliterateFromKannada(m.titleKn, selectedLang);
      if (selectedLang === 'en') return m.titleEn;
      return transliterateFromKannada(m.titleKn, selectedLang);
    }

    function getMantraMeaning(m) {
      if (m.customTranslations?.[selectedLang]?.meaning) return m.customTranslations[selectedLang].meaning;
      if (selectedLang === 'kn' || selectedLang === 'tcy') return m.meaningKn;
      if (selectedLang === 'en') return m.meaningEn;
      if (DEVANAGARI_LANGS.has(selectedLang)) return m.meaningHi || transliterateFromKannada(m.meaningKn, selectedLang);
      return transliterateFromKannada(m.meaningKn, selectedLang);
    }

    function getStanzasForMantra(m) {
      if (m.stanzas && m.stanzas.length > 0) return m.stanzas;
      return m.kannadaText.split(/\\n\\s*\\n/).map(b => b.trim()).filter(Boolean).map(b => ({
        verseKn: b,
        meaningKn: m.meaningKn,
        meaningEn: m.meaningEn
      }));
    }

    function renderPanchaBrahmaHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 text-white p-5 sm:p-6 space-y-4">
          <div class="rounded-xl overflow-hidden border border-amber-400/30 bg-[#1C1410] flex flex-col">
            \${imgCardHtml(IMG_PANCHAMUKHA, 'Lord Panchamukha Sadashiva', 'landscape', 'ಶ್ರೀ ಪಂಚಮುಖ ಸದಾಶಿವ')}
            <div class="bg-[#1C1410] border-t border-amber-500/30 p-3 text-center">
              <p class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ಪಂಚಮುಖ ಸದಾಶಿವ (ಪಂಚಬ್ರಹ್ಮ ಸ್ವರೂಪ)</p>
              <p class="text-[11px] text-stone-300">೧. ಸದ್ಯೋಜಾತ · ೨. ವಾಮದೇವ · ೩. ಅಘೋರ · ೪. ತತ್ಪುರುಷ · ೫. ಈಶಾನ</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-stretch">
            \${PANCHA_BRAHMA_FACES.map((f, fIdx) => \`
              <div class="hcmm-grid-card border border-amber-500/30 bg-[#1C1410] text-center">
                \${imgCardHtml(PANCHABRAHMA_FACE_PORTRAITS[fIdx] || IMG_PANCHAMUKHA, f.nameEn, 'compactGrid', f.nameKn)}
                <div class="p-2 space-y-0.5 bg-[#1C1613] border-t border-amber-500/20 flex-1">
                  <div class="text-xs font-bold text-amber-300 font-serif-sacred">\${f.nameKn}</div>
                  <div class="text-[10px] text-stone-300">\${f.directionKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    const DASHA_MAHAVIDYA_META = {
      KALI: { nameKn: '೧. ಶ್ರೀ ಕಾಳೀ ಮಹಾವಿದ್ಯಾ', nameEn: '1. Goddess Kali', attrKn: 'ಆದಿಶಕ್ತಿ · ಕಾಲಮಹಾಭಯ ವಿನಾಶಿನಿ', img: MAHAVIDYA_PORTRAITS.KALI },
      TARA: { nameKn: '೨. ಶ್ರೀ ತಾರಾ ಮಹಾವಿದ್ಯಾ', nameEn: '2. Goddess Tara', attrKn: 'ನೀಲಸರಸ್ವತೀ · ವಿಕಟ ಸಂಕಟ ಹಾರಿಣಿ', img: MAHAVIDYA_PORTRAITS.TARA },
      SHODASHI: { nameKn: '೩. ಶ್ರೀ ಷೋಡಶೀ (ತ್ರಿಪುರಸುಂದರೀ)', nameEn: '3. Goddess Shodashi', attrKn: 'ಶ್ರೀವಿದ್ಯಾ ರಾಜರಾಜೇಶ್ವರಿ', img: MAHAVIDYA_PORTRAITS.SHODASHI },
      BHUVANESHWARI: { nameKn: '೪. ಶ್ರೀ ಭುವನೇಶ್ವರೀ ಮಹಾವಿದ್ಯಾ', nameEn: '4. Goddess Bhuvaneshwari', attrKn: 'ಮೂಲಪ್ರಕೃತಿ ಜಗದಂಬಿಕೆ', img: MAHAVIDYA_PORTRAITS.BHUVANESHWARI },
      BHAIRAVI: { nameKn: '೫. ಶ್ರೀ ತ್ರಿಪುರ ಭೈರವೀ', nameEn: '5. Goddess Tripura Bhairavi', attrKn: 'ತೇಜೋಮಯೀ ಕುಂಡಲಿನೀ ಶಕ್ತಿ', img: MAHAVIDYA_PORTRAITS.BHAIRAVI },
      CHHINNAMASTA: { nameKn: '೬. ಶ್ರೀ ಛಿನ್ನಮಸ್ತಾ ಮಹಾವಿದ್ಯಾ', nameEn: '6. Goddess Chhinnamasta', attrKn: 'ವಜ್ರವೈರೋಚನೀ · ಖಡ್ಗಹಸ್ತಾ', img: MAHAVIDYA_PORTRAITS.CHHINNAMASTA },
      DHUMAVATI: { nameKn: '೭. ಶ್ರೀ ಧೂಮಾವತೀ ಮಹಾವಿದ್ಯಾ', nameEn: '7. Goddess Dhumavati', attrKn: 'ಜ್ಯೇಷ್ಠಾ · ವೈರಾಗ್ಯ ಪ್ರದಾಯಿನಿ', img: MAHAVIDYA_PORTRAITS.DHUMAVATI },
      BAGALAMUKHI: { nameKn: '೮. ಶ್ರೀ ಬಗಲಾಮುಖೀ ಮಹಾವಿದ್ಯಾ', nameEn: '8. Goddess Bagalamukhi', attrKn: 'ಪೀತಾಂಬರಾ · ದುಷ್ಟಬುದ್ಧಿ ವಿನಾಶಿನೀ', img: MAHAVIDYA_PORTRAITS.BAGALAMUKHI },
      MATANGI: { nameKn: '೯. ಶ್ರೀ ಮಾತಂಗೀ ಮಹಾವಿದ್ಯಾ', nameEn: '9. Goddess Matangi', attrKn: 'ರಾಜಮಾತಂಗೇಶ್ವರಿ · ಸಂಗೀತ-ವಿದ್ಯಾ ದೇವಿ', img: MAHAVIDYA_PORTRAITS.MATANGI },
      KAMALA: { nameKn: '೧೦. ಶ್ರೀ ಕಮಲಾತ್ಮಿಕಾ ಮಹಾವಿದ್ಯಾ', nameEn: '10. Goddess Kamalatmika', attrKn: 'ಅಂಬುಜವಾಸಿನೀ · ಸಕಲೈಶ್ವರ್ಯ ಪ್ರದಾಯಿನಿ', img: MAHAVIDYA_PORTRAITS.KAMALA }
    };

    const DASHA_MAHAVIDYA_STANZA_MAP = [
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೧ · ಶ್ರೀ ಮಹಾಕಾಳೀ ದೇವಿ (1. Goddess Mahakali)', keys: ['KALI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೨ · ಶ್ರೀ ತಾರಾ ದೇವಿ / ಮಹಾನೀಲಸರಸ್ವತೀ (2. Goddess Tara)', keys: ['TARA'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೩ · ಶ್ರೀ ಷೋಡಶೀ ತ್ರಿಪುರಸುಂದರೀ (3. Goddess Shodashi Tripurasundari)', keys: ['SHODASHI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೪ · ಶ್ರೀ ಭುವನೇಶ್ವರೀ ದೇವಿ (4. Goddess Bhuvaneshwari)', keys: ['BHUVANESHWARI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೫ · ಶ್ರೀ ತ್ರಿಪುರಾ ಭೈರವೀ ದೇವಿ (5. Goddess Tripura Bhairavi)', keys: ['BHAIRAVI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೬ · ಶ್ರೀ ಛಿನ್ನಮಸ್ತಾ ಭಗವತೀ (6. Goddess Chhinnamasta)', keys: ['CHHINNAMASTA'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೭ · ಶ್ರೀ ಧೂಮಾವತೀ ದೇವಿ (7. Goddess Dhumavati)', keys: ['DHUMAVATI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೮ · ಶ್ರೀ ಬಗಲಾಮುಖೀ / ಪೀತಾಂಬರಾ ದೇವಿ (8. Goddess Bagalamukhi)', keys: ['BAGALAMUKHI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೯ · ಶ್ರೀ ರಾಜಮಾತಂಗೀ ದೇವಿ (9. Goddess Raja Matangi)', keys: ['MATANGI'] },
      { titleKn: 'ಮಹಾವಿದ್ಯಾ #೧೦ · ಶ್ರೀ ಕಮಲಾತ್ಮಿಕಾ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ (10. Goddess Kamalatmika)', keys: ['KAMALA'] },
      { titleKn: 'ಶ್ಲೋಕ ೧೧ · ದಶಮಹಾವಿದ್ಯಾ ಏಕತ್ವ ತತ್ತ್ವ ಮತ್ತು ಶರಣಾಗತಿ ದರ್ಶನ', keys: [], showFullMandala: true },
      { titleKn: 'ಶ್ಲೋಕ ೧೨ (ಫಲಶ್ರುತಿ) · ಸಂಪೂರ್ಣ ದಶಮಹಾವಿದ್ಯಾ ದರ್ಶನ ಮಂಡಲ', keys: [], showFullMandala: true },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೧ · ಶ್ರೀ ಕಾಳೀ ಮತ್ತು ಶ್ರೀ ತಾರಾ ದೇವಿ', keys: ['KALI', 'TARA'] },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೨ · ಶ್ರೀ ಷೋಡಶೀ ತ್ರಿಪುರಸುಂದರೀ ಮತ್ತು ಶ್ರೀ ಭುವನೇಶ್ವರೀ', keys: ['SHODASHI', 'BHUVANESHWARI'] },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೩ · ಛಿನ್ನಮಸ್ತಾ, ಭೈರವೀ ಮತ್ತು ಧೂಮಾವತೀ', keys: ['CHHINNAMASTA', 'BHAIRAVI', 'DHUMAVATI'] },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೪ · ಬಗಲಾಮುಖೀ, ಮಾತಂಗೀ ಮತ್ತು ಕಮಲಾತ್ಮಿಕಾ', keys: ['BAGALAMUKHI', 'MATANGI', 'KAMALA'] },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೫ · ದಶಮಹಾವಿದ್ಯಾ ಏಕತ್ವ ಮಂಡಲ', keys: [], showFullMandala: true },
      { titleKn: 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ #೬ · ಶರಣಾಗತಿ ಮತ್ತು ಭಕ್ತಿ ಪ್ರಾರ್ಥನೆ', keys: [], showFullMandala: true }
    ];

    const ASHTALAKSHMI_STANZA_LIST = [
      { nameKn: '೧. ಶ್ರೀ ಆದಿಲಕ್ಷ್ಮಿ', nameEn: '1. Sri Adi Lakshmi', attrKn: 'ಸುಮನಸ ವಂದಿತ ಸುಂದರಿ ಮಾಧವಿ · ಮೋಕ್ಷಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.ADI_LAKSHMI },
      { nameKn: '೨. ಶ್ರೀ ಧಾನ್ಯಲಕ್ಷ್ಮಿ', nameEn: '2. Sri Dhanya Lakshmi', attrKn: 'ಕಲಿ ಕಲ್ಮಷ ನಾಶಿನಿ · ಸಮೃದ್ಧ ಧಾನ್ಯ ಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.DHANYA_LAKSHMI },
      { nameKn: '೩. ಶ್ರೀ ಧೈರ್ಯಲಕ್ಷ್ಮಿ', nameEn: '3. Sri Dhairya Lakshmi', attrKn: 'ಜಯವರವರ್ಷಿಣಿ ವೈಷ್ಣವಿ · ಭವಭಯಹಾರಿಣಿ', img: ASHTALAKSHMI_PORTRAITS.DHAIRYA_LAKSHMI },
      { nameKn: '೪. ಶ್ರೀ ಗಜಲಕ್ಷ್ಮಿ', nameEn: '4. Sri Gaja Lakshmi', attrKn: 'ರಥಗಜ ತುರಗ ಪದಾತಿ ಸಮಾವೃತ · ರಾಜಯೋಗ ಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.GAJA_LAKSHMI },
      { nameKn: '೫. ಶ್ರೀ ಸಂತಾನಲಕ್ಷ್ಮಿ', nameEn: '5. Sri Santana Lakshmi', attrKn: 'ಅಯಿಖಗ ವಾಹಿನಿ ಮೋಹಿನಿ ಚಕ್ರಿಣಿ · ಸತ್ಸಂತಾನ ಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.SANTANA_LAKSHMI },
      { nameKn: '೬. ಶ್ರೀ ವಿಜಯಲಕ್ಷ್ಮಿ', nameEn: '6. Sri Vijaya Lakshmi', attrKn: 'ಜಯ ಕಮಲಾಸಿನಿ ಸದ್ಗತಿ ದಾಯಿನಿ · ಸರ್ವಕಾರ್ಯ ಜಯಪ್ರದಾ', img: ASHTALAKSHMI_PORTRAITS.VIJAYA_LAKSHMI },
      { nameKn: '೭. ಶ್ರೀ ವಿದ್ಯಾಲಕ್ಷ್ಮಿ', nameEn: '7. Sri Vidya Lakshmi', attrKn: 'ಪ್ರಣತ ಸುರೇಶ್ವರಿ ಭಾರತಿ ಭಾರ್ಗವಿ · ಸಕಲ ವಿದ್ಯಾ ಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.VIDYA_LAKSHMI },
      { nameKn: '೮. ಶ್ರೀ ಧನಲಕ್ಷ್ಮಿ', nameEn: '8. Sri Dhana Lakshmi', attrKn: 'ಧಿಮಿಧಿಮಿ ಧಿಂಧಿಮಿ ದುಂದುಭಿ ನಾದ · ಸುವರ್ಣ ವೃಷ್ಟಿ ಪ್ರದಾಯಿನಿ', img: ASHTALAKSHMI_PORTRAITS.DHANA_LAKSHMI },
      { nameKn: '೯. ಶ್ರೀ ಅಷ್ಟಲಕ್ಷ್ಮಿ ಫಲಶ್ರುತಿ ದರ್ಶನ', nameEn: '9. Complete Ashta Lakshmi Darshan', attrKn: 'ಅಷ್ಟಲಕ್ಷ್ಮೀ ನಮಸ್ತುಭ್ಯಂ ವರದೇ ಕಾಮರೂಪಿಣಿ', img: IMG_ASHTALAKSHMI }
    ];

    const MAHALAKSHMYASHTAKAM_STANZA_LIST = [
      { nameKn: '೧. ಶ್ರೀಪೀಠೇ ಸುರಪೂಜಿತೇ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ', nameEn: '1. Sripeetha Surapujite Mahalakshmi', attrKn: 'ಶಂಖ-ಚಕ್ರ-ಗದಾ ಹಸ್ತೇ ಮಹಾಲಕ್ಷ್ಮಿ ನಮೋಸ್ತುತೇ', img: MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI },
      { nameKn: '೨. ಗರುಡಾರೂಢೇ ಕೋಲಾಸುರ ಭಯಂಕರಿ', nameEn: '2. Garudarudha Mahalakshmi (Riding Garuda)', attrKn: 'ಗರುಡವಾಹನಾರೂಢೇ · ಸರ್ವಪಾಪಹರೇ ದೇವಿ ಮಹಾಲಕ್ಷ್ಮಿ', img: MAHALAKSHMI_GOURI_PORTRAITS.GARUDARUDHA_MAHALAKSHMI },
      { nameKn: '೩. ಸರ್ವಜ್ಞೇ ಸರ್ವವರದೇ ಸರ್ವದುಃಖಹರೇ ಮಹಾಲಕ್ಷ್ಮಿ', nameEn: '3. Sarvajne Sarvavarade Mahalakshmi', attrKn: 'ಸರ್ವದುಷ್ಟ ಭಯಂಕರಿ · ಸರ್ವದುಃಖ ನಿವಾರಿಣಿ', img: ASHTALAKSHMI_PORTRAITS.DHAIRYA_LAKSHMI },
      { nameKn: '೪. ಸಿದ್ಧಿಬುದ್ಧಿಪ್ರದೇ ಭುಕ್ತಿಮುಕ್ತಿ ಪ್ರದಾಯಿನಿ', nameEn: '4. Siddhi-Buddhi & Bhukti-Mukti Mahalakshmi', attrKn: 'ಮಂತ್ರಮೂರ್ತೇ ಸದಾ ದೇವಿ ಮಹಾಲಕ್ಷ್ಮಿ ನಮೋಸ್ತುತೇ', img: ASHTALAKSHMI_PORTRAITS.VIDYA_LAKSHMI },
      { nameKn: '೫. ಆದ್ಯಂತರಹಿತೇ ಆದ್ಯಶಕ್ತಿ ಮಹೇಶ್ವರಿ', nameEn: '5. Adyashakti Yogaje Mahalakshmi', attrKn: 'ಯೋಗಜೇ ಯೋಗಸಂಭೂತೇ ಮಹಾಲಕ್ಷ್ಮಿ ನಮೋಸ್ತುತೇ', img: ASHTALAKSHMI_PORTRAITS.ADI_LAKSHMI },
      { nameKn: '೬. ಸ್ಥೂಲಸೂಕ್ಷ್ಮ ಮಹಾರೌದ್ರೇ ಮಹಾಶಕ್ತಿ ಮಹೋದರೇ', nameEn: '6. Mahashakti Mahodare Mahalakshmi', attrKn: 'ಮಹಾಪಾಪ ಹರೇ ದೇವಿ ಮಹಾಲಕ್ಷ್ಮಿ ನಮೋಸ್ತುತೇ', img: ASHTALAKSHMI_PORTRAITS.VIJAYA_LAKSHMI },
      { nameKn: '೭. ಪದ್ಮಾಸನಸ್ಥಿತೇ ಪರಬ್ರಹ್ಮಸ್ವರೂಪಿಣಿ', nameEn: '7. Padmasanasthite Parabrahma Mahalakshmi', attrKn: 'ಪರಮೇಶಿ ಜಗನ್ಮಾತರ್ ಮಹಾಲಕ್ಷ್ಮಿ ನಮೋಸ್ತುತೇ', img: ASHTALAKSHMI_PORTRAITS.GAJA_LAKSHMI },
      { nameKn: '೮. ಶ್ವೇತಾಂಬರಧರೇ ನಾನಾಲಂಕಾರ ಭೂಷಿತೇ', nameEn: '8. Shwetambaradhare Jaganmata Mahalakshmi', attrKn: 'ಶುಭ್ರ ಶ್ವೇತವಸ್ತ್ರ ಹಾಗೂ ರತ್ನಾಭರಣ ಭೂಷಿತೆ', img: MAHALAKSHMI_GOURI_PORTRAITS.SHWETAMBARA_MAHALAKSHMI },
      { nameKn: '೯. ಸರ್ವಸಿದ್ಧಿ ಮತ್ತು ರಾಜವೈಭವ ಪ್ರದಾಯಿನಿ', nameEn: '9. Phalashruti — Royal Prosperity & Siddhi', attrKn: 'ಮಹಾಲಕ್ಷ್ಮ್ಯಷ್ಟಕ ಫಲಶ್ರುತಿ — ೧', img: ASHTALAKSHMI_PORTRAITS.DHANA_LAKSHMI },
      { nameKn: '೧೦. ಮಹಾಪಾಪ ವಿನಾಶಿನಿ · ಧನಧಾನ್ಯ ಸಮನ್ವಿತಾ', nameEn: '10. Phalashruti — Abundance of Wealth & Grain', attrKn: 'ಮಹಾಲಕ್ಷ್ಮ್ಯಷ್ಟಕ ಫಲಶ್ರುತಿ — ೨', img: ASHTALAKSHMI_PORTRAITS.DHANYA_LAKSHMI },
      { nameKn: '೧೧. ಪ್ರಸನ್ನ ವರದಾ ಶುಭಾ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ (ವಿಷ್ಣುವಲ್ಲಭೆ)', nameEn: '11. Phalashruti — Ever-Gracious Vishnu-Vallabha Mahalakshmi', attrKn: 'ತ್ರಿಕಾಲ ಪಠಣ ಫಲಶ್ರುತಿ — ವಿಷ್ಣುವಕ್ಷಃಸ್ಥಲವಾಸಿನಿ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮಿ', img: TRIDEVI_VISHNU_LAKSHMI_IMG || MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI }
    ];

    const SWARNAGOURI_SHODASHA_16 = [
      { n: 1, nameKn: '೧. ಶ್ರೀ ಗೌರೀ', nameEn: '1. Gouri', meaningKn: 'ಶುದ್ಧ ಶ್ವೇತ-ಸುವರ್ಣ ವರ್ಣೆಯ ತಾಯಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.GOURI },
      { n: 2, nameKn: '೨. ಶ್ರೀ ಕಾಮಾಕ್ಷೀ', nameEn: '2. Kamakshi', meaningKn: 'ಕರುಣಾ ಕಟಾಕ್ಷದ ಕಾಂಚಿ ಕಾಮಾಕ್ಷಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.KAMAKSHI },
      { n: 3, nameKn: '೩. ಶ್ರೀ ಉಮಾ', nameEn: '3. Uma', meaningKn: 'ತಪಸ್ವಿನಿ ಬ್ರಹ್ಮವಿದ್ಯಾ ಸ್ವರೂಪಿಣಿ ಉಮಾ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.UMA },
      { n: 4, nameKn: '೪. ಶ್ರೀ ಶಿವಾ', nameEn: '4. Shivaa', meaningKn: 'ಶಿವಸಹಿತ ಶುಭದಾಯಿನಿ ಶಿವಾ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SHIVAA },
      { n: 5, nameKn: '೫. ಶ್ರೀ ಪಾರ್ವತೀ', nameEn: '5. Parvati', meaningKn: 'ಹಿಮವತ್ಪರ್ವತ ಪುತ್ರಿ ಪಾರ್ವತಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.PARVATI },
      { n: 6, nameKn: '೬. ಶ್ರೀ ಚಂಡಿಕಾ', nameEn: '6. Chandika', meaningKn: 'ದುಷ್ಟ ದಾನವ ಸಂಹಾರಿಣಿ ಚಂಡಿಕಾ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.CHANDIKA },
      { n: 7, nameKn: '೭. ಶ್ರೀ ಅಂಬಿಕಾ', nameEn: '7. Ambika', meaningKn: 'ಸಕಲ ಲೋಕಗಳ ಮಾತೃಸ್ವರೂಪಿಣಿ ಅಂಬಿಕಾ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.AMBIKA },
      { n: 8, nameKn: '೮. ಶ್ರೀ ಲಲಿತಾ', nameEn: '8. Lalita', meaningKn: 'ಶ್ರೀಚಕ್ರ ನಿವಾಸಿನಿ ಲಲಿತಾ ಮಹಾತ್ರಿಪುರಸುಂದರಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.LALITA },
      { n: 9, nameKn: '೯. ಶ್ರೀ ಭವಾನೀ', nameEn: '9. Bhavani', meaningKn: 'ಭವಸಾಗರ ತಾರಿಣಿ ಕರುಣಾಮಯಿ ಭವಾನಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.BHAVANI },
      { n: 10, nameKn: '೧೦. ಶ್ರೀ ಸರ್ವಾಣೀ', nameEn: '10. Sarvani', meaningKn: 'ಸರ್ವಮಂಗಲ ವರಪ್ರದಾಯಿನಿ ಸರ್ವಾಣಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SARVANI },
      { n: 11, nameKn: '೧೧. ಶ್ರೀ ಕಾತ್ಯಾಯನೀ', nameEn: '11. Katyayani', meaningKn: 'ಸಿಂಹವಾಹಿನೀ ಸುಮಂಗಲ್ಯ ವರದಾ ಕಾತ್ಯಾಯನಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.KATYAYANI },
      { n: 12, nameKn: '೧೨. ಶ್ರೀ ಜಗನ್ಮಯೀ', nameEn: '12. Jaganmayi', meaningKn: 'ವಿಶ್ವವ್ಯಾಪಿನಿ ಜಗದಾಧಾರ ಜಗನ್ಮಯಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.JAGANMAYI },
      { n: 13, nameKn: '೧೩. ಶ್ರೀ ಮೃಡಾನೀ', nameEn: '13. Mridani', meaningKn: 'ಅನ್ನಪೂರ್ಣಾ-ದಯಾಸಾಗರ ಶ್ರೀ ಮೃಡಾನಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.MRIDANI },
      { n: 14, nameKn: '೧೪. ಶ್ರೀ ಹೈಮವತೀ', nameEn: '14. Haimavati', meaningKn: 'ಸ್ವರ್ಣಕಾಂತಿ ಹಿಮವತ್ಕನ್ಯಾ ಹೈಮವತಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.HAIMAVATI },
      { n: 15, nameKn: '೧೫. ಶ್ರೀ ಶೈಲಜಾ', nameEn: '15. Shailaja', meaningKn: 'ವೃಷಭಾರೂಢ ಗಿರಿಜಾ ಶ್ರೀ ಶೈಲಜಾ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SHAILAJA },
      { n: 16, nameKn: '೧೬. ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ', nameEn: '16. Swarnagouri', meaningKn: 'ಷೋಡಶ ಕಲಾಸಂಪನ್ನ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಮಹಾದೇವಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SWARNAGOURI }
    ];

    const SWARNAGOURI_STANZA_LIST = [
      { nameKn: '೧. ಕನಕವರ್ಣಾಭಾ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ದೇವಿ', nameEn: '1. Kanakavarnabha Sri Swarnagouri', attrKn: 'ಸರ್ವಾಭರಣಭೂಷಿತಾ · ಪದ್ಮಾಸನಸ್ಥಾ ಸುವರ್ಣಕಾಂತಿ ವರದಾ ಗೌರೀ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.GOURI },
      { nameKn: '೨. ಸರ್ವಮಂಗಲಮಾಂಗಲ್ಯೇ ತ್ರಯಂಬಕೇ ಕಾಮಾಕ್ಷೀ ಗೌರೀ', nameEn: '2. Sarvamangala Tryambake Gouri', attrKn: 'ಸರ್ವಾರ್ಥಸಾಧಿಕೇ ಶರಣ್ಯೇ ಕಾಮಾಕ್ಷೀ ನಾರಾಯಣೀ ನಮೋಽಸ್ತು ತೇ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.KAMAKSHI },
      { nameKn: '೩. ಗಿರಿಜೇ ಶಂಕರಪ್ರಿಯೇ ಹೈಮವತೀ ಸ್ವರ್ಣಗೌರೀ', nameEn: '3. Girije Shankarapriye Swarnagouri', attrKn: 'ಸರ್ವಲೋಕೇಶಿ ಹಿಮಗಿರಿ ಪುತ್ರಿ ಉಮಾ ಸ್ವರ್ಣಗೌರೀ ನಮೋಽಸ್ತು ತೇ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.HAIMAVATI },
      { nameKn: '೪. ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ (೧–೧೨ ಸ್ವರೂಪಗಳು)', nameEn: '4. Swarnagouri Shodashanama (Names 1–12)', attrKn: 'ಗೌರೀ ಕಾಮಾಕ್ಷೀ ಉಮಾ ಶಿವಾ ಪಾರ್ವತೀ ಚಂಡಿಕಾ ಅಂಬಿಕಾ ಲಲಿತಾ ಭವಾನೀ ಸರ್ವಾಣೀ ಕಾತ್ಯಾಯನೀ ಜಗನ್ಮಯೀ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.JAGANMAYI },
      { nameKn: '೫. ಮೃಡಾನೀ ಹೈಮವತೀ ಶೈಲಜಾ ಸ್ವರ್ಣಗೌರೀ (೧೩–೧೬)', nameEn: '5. Swarnagouri Shodashanama (Names 13–16)', attrKn: 'ಮೃಡಾನೀ ಹೈಮವತೀ ಶೈಲಜಾ ಸ್ವರ್ಣಗೌರೀ — ಷೋಡಶನಾಮ ಸ್ಮರಣ ಮಹಿಮೆ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.MRIDANI },
      { nameKn: '೬. ಅಖಂಡ ಸೌಭಾಗ್ಯ ಮತ್ತು ಪುತ್ರಪೌತ್ರ ಪ್ರದಾಯಿನಿ ಅಂಬಿಕಾ', nameEn: '6. Bestower of Unbroken Saubhagya & Progeny', attrKn: 'ಷೋಡಶನಾಮ ಸ್ತೋತ್ರ ಫಲಶ್ರುತಿ — ಸುಮಂಗಲ್ಯ, ಸಂತತಿ, ಐಶ್ವರ್ಯ ಮತ್ತು ಸೌಖ್ಯ ಪ್ರದಾಯಿನಿ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.AMBIKA },
      { nameKn: '೭. ಹಿಮಾದ್ರಿತನಯಾ ಲಂಬೋದರ ಜನನೀ ಪಾರ್ವತೀ ಗೌರೀ', nameEn: '7. Mother Gouri with Baby Ganesha (Lambodara Janani)', attrKn: 'ಹಿಮವತ್ಪರ್ವತ ತನಯೆ ಬಾಲಗಣಪತಿಯ ತಾಯಿ ಶ್ರೀ ಪಾರ್ವತೀ-ಸ್ವರ್ಣಗೌರೀ ಆವಾಹನಮ್', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.PARVATI },
      { nameKn: '೮. ಸೌಭಾಗ್ಯ-ಆರೋಗ್ಯ-ಜಯ-ಯಶೋ ಪ್ರದಾಯಿನಿ ಲಲಿತಾ ಗೌರೀ', nameEn: '8. Bestower of Health, Victory & Radiance', attrKn: 'ದೇಹಿ ಸೌಭಾಗ್ಯಮಾರೋಗ್ಯಂ ದೇಹಿ ಮೇ ಪರಮಂ ಸುಖಮ್ — ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಪ್ರಾರ್ಥನೆ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.LALITA },
      { nameKn: '೯. ಸುಮಂಗಲೀ ಪತಿಪುತ್ರ ಸಮಾಯುಕ್ತ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ', nameEn: '9. Blessing Family Unity & Eternal Auspiciousness', attrKn: 'ಅಖಂಡ ಸೌಭಾಗ್ಯ-ಸುಮಂಗಲ್ಯಾನುಗ್ರಹ ಸ್ವರ್ಣಗೌರೀ ದೇವಿ — ಸ್ತೋತ್ರ ಸಮರ್ಪಣೆ', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SWARNAGOURI },
      { nameKn: '೧೦. ಶಂಕರಾರ್ಧಶರೀರಿಣಿ ಅರ್ಧನಾರೀಶ್ವರೀ ಮಹಾಗೌರೀ', nameEn: '10. Shankarardhasharirini Ardhanarishwara Mahagouri', attrKn: 'ಶಂಕರನ ಅರ್ಧಶರೀರದಂತಿರುವ ಸರ್ವಲೋಕೇಶಿ ಜಗನ್ಮಾತೆ ಶ್ರೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೧', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SHIVAA },
      { nameKn: '೧೧. ಸರ್ವಸಂಪತ್ಪ್ರದಾಯಿನಿ ವೃಷಭಾರೂಢಾ ಮಹಾಗೌರೀ', nameEn: '11. Sarvasampat-Pradayini Sri Mahagouri', attrKn: 'ಭಕ್ತರ ಸಕಲ ಅಭೀಷ್ಟ ಮತ್ತು ಸಂಪತ್ತು ಕರುಣಿಸುವ ಶ್ವೇತವೃಷಭಾರೂಢಾ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೨', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SHAILAJA },
      { nameKn: '೧೨. ಭವಾನಿ ಭವಪತ್ನಿ ಭವಾಬ್ಧಿ-ಉತ್ತಾರಣಿ ಶಿವೇ', nameEn: '12. Bhavani Bhavapatni Sri Mahagouri', attrKn: 'ಸಂಸಾರ ಸಾಗರದಿಂದ ದಾಟಿಸುವ ಭವಪತ್ನಿ ಭವಾನೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೩', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.BHAVANI },
      { nameKn: '೧೩. ಶಂಕರಪ್ರಾಣದಯಿತೇ ಸೌಭಾಗ್ಯ-ಸಂತತಿ ಪ್ರದಾಯಿನಿ ಉಮಾ', nameEn: '13. Shankarapranadayite Giver of Saubhagya & Progeny', attrKn: 'ಶಂಕರನ ಪ್ರಾಣಪ್ರಿಯೆ, ಸೌಭಾಗ್ಯ ಮತ್ತು ಸತ್ಸಂತತಿ ನೀಡುವ ಉಮಾ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೪', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.UMA },
      { nameKn: '೧೪. ಹಿಮವದ್ಗಿರಿಕನ್ಯಾ ಶಂಕರವಲ್ಲಭೇ ಕಾತ್ಯಾಯನೀ ಮಹಾಗೌರೀ', nameEn: '14. Himavadgirikanya Shankara-Vallabha Gouri', attrKn: 'ಹಿಮಗಿರಿ ಕನ್ಯಕೆ ಸದಾ ನಿತ್ಯಮಂಗಲ ನೀಡುವ ಕಾತ್ಯಾಯನೀ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೫', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.KATYAYANI },
      { nameKn: '೧೫. ದುರ್ಗತಿಹಾರಿಣಿ ಸನ್ಮತಿಪ್ರದಾಯಿನಿ ಚಂಡಿಕಾ ಮಹಾಗೌರೀ', nameEn: '15. Durgati-Harini Sanmati-Pradayini Mahagouri', attrKn: 'ಸಕಲ ದುರ್ಗತಿ ದೂರೀಕರಿಸಿ ಸನ್ಮತಿ ಮತ್ತು ಅಖಂಡ ಸೌಭಾಗ್ಯ ನೀಡುವ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೬', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.CHANDIKA },
      { nameKn: '೧೬. ಪ್ರಾತಃಸ್ಮರಣೀಯ ಸರ್ವಾಣೀ ಮಹಾಗೌರೀ ಫಲಶ್ರುತಿ', nameEn: '16. Sri Mahagouri Stotra Phalashruti Darshan', attrKn: 'ಪ್ರಾತಃಕಾಲ ಪಠಿಸುವವರಿಗೆ ಸಕಲ ಸಂಪತ್ಸಮೃದ್ಧಿ ಮತ್ತು ಮೋಕ್ಷ ನೀಡುವ ಮಹಾಗೌರೀ — ಶ್ಲೋಕ ೭', img: SWARNAGOURI_SHODASHANAMA_PORTRAITS.SARVANI }
    ];

    const JAPA_MANTRA_DEITY_LIST = [
      { nameKn: '೧. ಶ್ರೀ ಸದಾಶಿವ (ಪಂಚಾಕ್ಷರೀ — ಓಂ ನಮಃ ಶಿವಾಯ)', nameEn: '1. Lord Sadashiva (Om Namah Shivaya — 108 Japa)', attrKn: 'ಭಸ್ಮ-ರುದ್ರಾಕ್ಷಧಾರಿ · ಕೈಲಾಸವಾಸಿ ಪರಮಶಿವ', img: JAPA_PORTRAITS.PANCHAKSHARI_SHIVA },
      { nameKn: '೨. ಭಗವಾನ್ ಶ್ರೀ ತತ್ಪುರುಷ ಮಹಾದೇವ ರುದ್ರ', nameEn: '2. Lord Tatpurusha Mahadeva Rudra (Rudra Gayatri)', attrKn: 'ಓಂ ತತ್ಪುರುಷಾಯ ವಿದ್ಮಹೇ ಮಹಾದೇವಾಯ ಧೀಮಹಿ', img: JAPA_PORTRAITS.RUDRA_GAYATRI },
      { nameKn: '೩. ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರೀ ದೇವಿ (ನವಾರ್ಣ ಜಪ ಮಂತ್ರ)', nameEn: '3. Goddess Chamundeshwari (Om Aim Hreem Kleem)', attrKn: 'ಮಹಾಕಾಳಿ-ಮಹಾಲಕ್ಷ್ಮಿ-ಮಹಾಸರಸ್ವತಿ ತ್ರಿಶಕ್ತಿ ರೂಪಿಣಿ', img: JAPA_PORTRAITS.CHAMUNDA_NAVARNA },
      { nameKn: '೪. ಶ್ರೀ ಮಹಾಪ್ರತ್ಯಂಗಿರಾ (ಅಪರಾಜಿತಾ) ದೇವಿ', nameEn: '4. Goddess Maha Pratyangira Aparajita Devi', attrKn: 'ಸಿಂಹಮುಖಿ · ಶತ್ರುನಿಷೂದಿನಿ · ಮಹಾರಕ್ಷಾ ದೇವತೆ', img: JAPA_PORTRAITS.PRATYANGIRA_APARAJITA },
      { nameKn: '೫. ಶ್ರೀ ವರ್ಧನೀ ಶುಭಾ ದೇವಿ', nameEn: '5. Goddess Sri Vardhani Devi (Sarva-Vriddhikari)', attrKn: 'ಓಂ ಶ್ರೀಂ ಹ್ರೀಂ ಕ್ಲೀಂ ವರ್ಧನ್ಯೈ ನಮಃ · ಸಕಲ ಅಭಿವೃದ್ಧಿ ದಾಯಿನಿ', img: JAPA_PORTRAITS.VARDHANI_SHUBHA },
      { nameKn: '೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ವಿಷ್ಣುಪತ್ನೀ ದೇವಿ', nameEn: '6. Goddess Sri Mahalakshmi (Lakshmi Gayatri)', attrKn: 'ಓಂ ಮಹಾದೇವ್ಯೈ ಚ ವಿದ್ಮಹೇ ವಿಷ್ಣುಪತ್ನ್ಯೈ ಚ ಧೀಮಹಿ', img: MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI },
      { nameKn: '೭. ಭಗವಾನ್ ಶ್ರೀ ನಾರಾಯಣ ವಾಸುದೇವ ಮಹಾವಿಷ್ಣು', nameEn: '7. Lord Sri Narayana Vasudeva Maha Vishnu', attrKn: 'ಓಂ ನಾರಾಯಣಾಯ ವಿದ್ಮಹೇ ವಾಸುದೇವಾಯ ಧೀಮಹಿ', img: JAPA_PORTRAITS.NARAYANA_VISHNU },
      { nameKn: '೮. ಶ್ರೀ ಭೈರವ ದೇವರು (ಭೈರವ ಬೀಜ ಜಪ)', nameEn: '8. Lord Sri Bhairava (Om Bhram Bhram Bhraum Sah)', attrKn: 'ಕ್ಷೇತ್ರಪಾಲಕ · ಭಯನಿವಾರಕ ಶ್ರೀ ಕಾಲಭೈರವ', img: JAPA_PORTRAITS.MAHAKALA_BHAIRAVA },
      { nameKn: '೯. ಶ್ರೀ ಶನೈಶ್ಚರ ಸ್ವಾಮಿ (ಶನಿ ಬೀಜ ಜಪ)', nameEn: '9. Lord Sri Shanaishchara (Om Pram Preem Praum Sah)', attrKn: 'ನೀಲಾಂಜನ ಸಮಾಭಾಸ · ಸೂರ್ಯಪುತ್ರ ಶನಿದೇವ', img: SHANI_KAVACHA_PORTRAITS[0] || IMG_NAVAGRAHA },
      { nameKn: '೧೦. ಶ್ರೀ ರುದ್ರಾತ್ಮಕ ಆಂಜನೇಯ ಸ್ವಾಮಿ', nameEn: '10. Lord Sri Rudratmaka Hanuman', attrKn: 'ಓಂ ಹಂ ಹನುಮತೇ ರುದ್ರಾತ್ಮಕಾಯ ಹುಂ ಫಟ್', img: JAPA_PORTRAITS.RUDRATMAKA_HANUMAN },
      { nameKn: '೧೧. ಶ್ರೀ ಮಹಾಕಾಲ ಭೈರವ ಸ್ವಾಮಿ (ಸಪ್ತಬೀಜ ಜಪ)', nameEn: '11. Lord Sri Mahakala Bhairava (Sapta-Bija Mantra)', attrKn: 'ಓಂ ಹಂ ಷಂ ನಂ ಗಂ ಕಂ ಸಂ ಖಂ ಮಹಾಕಾಲ ಭೈರವಾಯ ನಮಃ', img: JAPA_PORTRAITS.MAHAKALA_BHAIRAVA }
    ];

    function resolveMantraDeityImage(mantraId, deityCat, customUrl) {
      if (mantraId === 'sankalpa-mantra') return rImg('/assets/aistudio/SankalpaMain_image_place_6b7e77fc.mp4');
      if (mantraId === 'saraswati-vandana-mantra') return rImg('/assets/aistudio/tab09_saraswati_stanza1_64b209ca.png');
      if (mantraId === 'sri-dattamala-mantra') return DATTATREYA_STANZA_PORTRAITS[0] || (DEITY_VISUALS.dattatreya_hanuman).imageUrl;
      if (mantraId === 'navarnava-siddha-kunjika-mantra') return JAPA_PORTRAITS.CHAMUNDA_NAVARNA || NAVARNAVA_STANZA_PORTRAITS[1] || IMG_DEVI;
      if (mantraId === 'navagraha-peedahara-stotram') return NAVAGRAHA_DEITY_PORTRAITS[0] || IMG_NAVAGRAHA;
      if (mantraId === 'nyasa-avahana-mantra') return NYASA_PORTRAITS[0] || (DEITY_VISUALS.ganesha).imageUrl;
      if (mantraId === 'traiyambaka-stotram') return rImg('/assets/aistudio/Tab__06_main_Image_d2b6a4b3.png');
      if (mantraId === 'annapoorneshwari-mantra') return rImg('/assets/aistudio/Tab08_make_this_the_main_image_in_the_tab_8a9d0717.png');
      if (mantraId === 'ishta-kamyartha-mantra') return rImg('/assets/aistudio/Tab11_ishtakamarthya__Main_Image_f0aa30fa.png');
      if (mantraId === 'aghora-mantra') return rImg('/assets/aistudio/Tab14_Aghora_Mantra_Main_Image_a5aa856f.png');
      if (mantraId === 'kali-dhyana-mantra') return rImg('/assets/aistudio/Tab15_Kali_dhyana_Main_Image_6d3404a8.png');
      if (mantraId === 'kalabhairavashtakam') return KALABHAIRAVA_ASTAKAM_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'bhavanyashtakam') return BHAVANYASHTAKAM_PORTRAITS[0] || IMG_DEVI;
      if (mantraId === 'nirvana-shatakam') return NIRVANA_SHATAKAM_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'ayigiri-nandini-5-stanzas' || mantraId === 'mahishasura-mardini-21-stanzas') return AYIGIRI_NANDINI_PORTRAITS[0] || IMG_DEVI;
      if (mantraId === 'durga-dwatrimshannamavali') return DURGA_32_PORTRAITS[0] || IMG_NAVADURGA;
      if (mantraId === 'yantrodharaka-hanumat-stotram') return YANTRODHARAKA_HANUMAN_PORTRAITS[0] || (DEITY_VISUALS.dattatreya_hanuman).imageUrl;
      if (mantraId === 'shani-kavacham-barbarika-gayatri') return SHANI_KAVACHA_PORTRAITS[0] || BARBARIKA_DEITY_IMG;
      if (mantraId === 'barbareeka-gayatri-mantra') return BARBARIKA_DEITY_IMG;
      if (mantraId === 'sankatanashana-ganesha-stotram') return IMG_GANESHA_1_TO_6 || (DEITY_VISUALS.ganesha).imageUrl;
      if (mantraId === 'ganapathi-vimala-kamala-varnam') return DWADASHA_GANESHA_PORTRAITS[11] || (DEITY_VISUALS.ganesha).imageUrl;
      if (mantraId === 'tridevi-mantra' || mantraId === 'trimurti-sarvabhuteshu-stotram') return IMG_TRIDEVI_GRID || IMG_DEVI;
      if (mantraId === 'dwadasa-linga-stotram') return IMG_DWADASHA_1_TO_6;
      if (mantraId === 'lingashtakam') return LINGASHTAKAM_STANZA_PORTRAITS[0] || LINGASHTAKAM_SHIVA_IMG || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'shiva-manasa-stotram') return SHIVA_MANASA_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'shivashtakam') return SHIVASHTAKAM_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'bilvashtakam') return BILVA_SHIVALINGA_CAROUSEL[0] || DWADASHA_LINGA_STANZA_VISUALS[8].img || LINGASHTAKAM_STANZA_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'shiva-tandava-stotram') return SHIVA_TANDAVA_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'maha-mrityunjaya-stotra-markandeya') return MRITYUNJAYA_FORMS_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'sri-gayatri-stuti') return GAYATRI_STUTI_STANZA_IMAGES.s02 || GAYATRI_STUTI_PORTRAITS[3] || (DEITY_VISUALS.saraswati_lakshmi).imageUrl;
      if (mantraId === 'gayatri-mantra' || mantraId === 'gayatri-mantra-moola') return GAYATRI_UNIVERSE_COSMOS_IMG || GAYATRI_STUTI_PORTRAITS[3] || (DEITY_VISUALS.saraswati_lakshmi).imageUrl;
      if (mantraId === 'lakshmi-gayatri-mantra') return rImg('/assets/aistudio/Tab07-_Lakshmi_gayatri_Staza_place_990d3148.png');
      if (mantraId === 'sri-shyamala-dandakam') return MAHAVIDYA_PORTRAITS.MATANGI || SARASWATI_VANDANA_VEENA_IMG || (DEITY_VISUALS.saraswati_lakshmi).imageUrl;
      if (mantraId === 'sri-kalikashtakam') return MAHAVIDYA_PORTRAITS.KALI || KALI_DHYANA_MUKHAKAMALA_IMG || IMG_DEVI;
      if (mantraId === 'ashtadasha-shaktipeetha-stotram') return SHAKTIPEETHA_PORTRAITS[1] || IMG_DEVI;
      if (mantraId === 'chausath-yogini-stotra-temples') return rImg('/deity-art/yogini_temple_mandala.jpg');
      if (mantraId === 'sri-shanmukha-subrahmanya-stotram') return rImg('/deity-art/shanmukha_01_six_faces_hero.jpg');
      if (customUrl) return customUrl;
      if (mantraId === 'ashtabhairava-namavali') return IMG_ASHTABHAIRAVA;
      if (mantraId === 'sri-devi-khadgamala-stotram') return IMG_KHADGAMALA;
      if (mantraId === 'navadurga-stotram') return IMG_NAVADURGA;
      if (mantraId === 'pancha-brahma-mantra') return IMG_PANCHAMUKHA;
      if (mantraId === 'panchacharya-arati' || mantraId === 'panchasya-panchacharya') return PANCHACHARYA_PANCHALINGA_IMG || IMG_PANCHAMUKHA;
      if (mantraId === 'naivedya-mantra' || mantraId === 'pushpanjali-mantra') return NAIVEDYA_PUSHPANJALI_IMG || ANNAPOORNESHWARI_DEVI_IMG || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'jyoti-belugutide-vimala-paramjyoti' || mantraId === 'jnanapoornam-jagan-jyoti' || mantraId === 'jyoti-belaguve-karpooragauram') return ISHTA_KAMYARTHA_BIJA_JYOTI_IMG || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'omkara-shivane-dayalu') return SHIVA_DWADASHA_NAMA_PORTRAITS.SRIMANMAHADEVA || (DEITY_VISUALS.shiva).imageUrl;
      if (mantraId === 'devyaparadha-kshamapana-stotram') return BHAVANYASHTAKAM_PORTRAITS[0] || SHAKTIPEETHA_PORTRAITS[1] || IMG_DEVI;
      if (mantraId === 'annapoorna-stotram') return ANNAPOORNESHWARI_DEVI_IMG || IMG_DEVI;
      if (mantraId === 'kanakadhara-stotram') return ASHTALAKSHMI_PORTRAITS.DHANA_LAKSHMI || (DEITY_VISUALS.saraswati_lakshmi).imageUrl;
      if (mantraId === 'sankata-nasana-ganapati-stotram') return IMG_GANESHA_1_TO_6 || (DEITY_VISUALS.ganesha).imageUrl;
      if (mantraId === 'aditya-hridayam') return NAVAGRAHA_DEITY_PORTRAITS[0] || IMG_NAVAGRAHA;
      if (mantraId === 'hanuman-chalisa' || mantraId === 'anjaneyashtakam') return YANTRODHARAKA_HANUMAN_PORTRAITS[0] || (DEITY_VISUALS.dattatreya_hanuman).imageUrl;
      if (mantraId === 'vishnu-shantakaram-stotram' || mantraId === 'achyutashtakam') return JAPA_PORTRAITS.NARAYANA_VISHNU || (DEITY_VISUALS.dattatreya_hanuman).imageUrl;
      if (mantraId === 'navagraha-gayatri-stotram') return IMG_NAVAGRAHA;
      if (mantraId === 'dasha-mahavidya-stotra') return IMG_DASHA_MAHAVIDYA;
      if (mantraId === 'sri-ashtalakshmi-stotram') return IMG_ASHTALAKSHMI;
      if (mantraId === 'sri-mahalakshmyashtakam') return MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI;
      if (mantraId === 'swarnagouri-mahagouri-stotras') return SWARNAGOURI_SHODASHANAMA_PORTRAITS.SWARNAGOURI || IMG_MAHALAKSHMI_GOURI;
      if (mantraId === 'japa-mantras') return IMG_JAPA_MANTRAS;
      return (DEITY_VISUALS[deityCat] || DEITY_VISUALS.ganesha).imageUrl;
    }

    function renderJapaMantraAboveStanza(idx) {
      const d = JAPA_MANTRA_DEITY_LIST[idx] || JAPA_MANTRA_DEITY_LIST[0];
      return \`
        <div class="w-full bg-[#1C1410] text-white overflow-hidden">
          <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${d.nameKn}</span>
            <span class="text-[11px] font-mono text-amber-200/90">\${d.nameEn}</span>
          </div>
          \${imgCardHtml(d.img, d.nameEn, 'default', d.nameKn)}
          <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
            <p class="text-[11px] text-stone-200">\${d.attrKn}</p>
          </div>
        </div>
      \`;
    }

    function renderDashaMahavidyaHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="rounded-xl overflow-hidden border border-amber-400/30 bg-[#1C1410]">
            \${imgCardHtml(IMG_DASHA_MAHAVIDYA, 'Dasha Mahavidya Ten Goddesses', 'landscape', 'ದಶ ಮಹಾವಿದ್ಯಾ')}
            <div class="w-full px-3 py-2 bg-[#1C1613] border-t border-stone-800 text-center">
              <p class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ದಶ ಮಹಾವಿದ್ಯಾ ದೇವಿಯರ ಸಂಪೂರ್ಣ ದರ್ಶನ · 10 Supreme Wisdom Goddesses (Landscape View)</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
            \${Object.values(DASHA_MAHAVIDYA_META).map(d => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                \${imgCardHtml(d.img, d.nameEn, 'compactGrid', d.nameKn)}
                <div class="p-3 bg-[#1C1613] border-t border-amber-500/25 text-center space-y-0.5 flex-1">
                  <div class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">\${d.nameKn}</div>
                  <div class="text-[11px] text-amber-100/90">\${d.nameEn}</div>
                  <div class="text-[11px] text-stone-300">\${d.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderAshtabhairavaHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="border-b border-stone-800 pb-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">ಅಷ್ಟಭೈರವ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of the 8 Bhairavas</div>
            <h3 class="text-base sm:text-lg font-bold font-serif-sacred text-amber-200">ಅಸಿತಾಂಗ ಭೈರವನಿಂದ ಸಂಹಾರ ಭೈರವನವರೆಗೆ ೮ ಭೈರವ ಸ್ವರೂಪಗಳು (ನಾಮ, ದಿಕ್ಕು ಮತ್ತು ವಾಹನ ಸಹಿತ)</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            \${ASHTABHAIRAVA_STANZA_VISUALS.slice(0, 8).map(b => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                <div class="hcmm-grid-card-hdr">
                  <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${b.nameKn}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">\${b.directionKn}</span>
                </div>
                \${imgCardHtml(b.img, b.nameEn, 'compactGrid', b.nameKn)}
                <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1">
                  <div class="text-[11px] font-semibold text-amber-200">\${b.nameEn}</div>
                  <div class="text-[11px] text-amber-300 font-medium">\${b.mantraKn}</div>
                  <div class="text-[10px] text-stone-300 pt-1 border-t border-stone-800">\${b.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderDwadashaLingaHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="border-b border-stone-800 pb-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಸಂಪೂರ್ಣ ದರ್ಶನ · Complete Gallery of All 12 Sacred Jyotirlingas</div>
            <h3 class="text-base sm:text-lg font-bold font-serif-sacred text-amber-200">೧. ಸೋಮನಾಥನಿಂದ ೧೨. ಘೃಷ್ಣೇಶ್ವರನವರೆಗೆ ಭಾರತದ ೧೨ ಪವಿತ್ರ ಜ್ಯೋತಿರ್ಲಿಂಗ ಕ್ಷೇತ್ರಗಳ ನೈಜ ದರ್ಶನ</h3>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
            <div class="hcmm-grid-card border border-amber-400/30 bg-[#1C1410]">
              \${imgCardHtml(IMG_DWADASHA_1_TO_6, 'Jyotirlingas 1 to 6', 'landscape', '೧–೬ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು')}
              <p class="text-[11px] text-center text-amber-200 font-semibold px-3 py-2 border-t border-stone-800">೧–೬ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು: ಸೋಮನಾಥ · ಮಲ್ಲಿಕಾರ್ಜುನ · ಮಹಾಕಾಲೇಶ್ವರ · ಓಂಕಾರೇಶ್ವರ · ವೈದ್ಯನಾಥ · ಭೀಮಾಶಂಕರ</p>
            </div>
            <div class="hcmm-grid-card border border-amber-400/30 bg-[#1C1410]">
              \${imgCardHtml(IMG_DWADASHA_7_TO_12, 'Jyotirlingas 7 to 12', 'landscape', '೭–೧೨ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು')}
              <p class="text-[11px] text-center text-amber-200 font-semibold px-3 py-2 border-t border-stone-800">೭–೧೨ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು: ರಾಮೇಶ್ವರ · ನಾಗೇಶ್ವರ · ಕಾಶೀ ವಿಶ್ವನಾಥ · ತ್ರಯಂಬಕೇಶ್ವರ · ಕೇದಾರನಾಥ · ಘೃಷ್ಣೇಶ್ವರ</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-stretch">
            \${DWADASHA_LINGA_STANZA_VISUALS.map(l => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                <div class="hcmm-grid-card-hdr">
                  <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${l.nameKn}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">\${l.kshetraKn}</span>
                </div>
                \${imgCardHtml(l.img, l.nameEn, 'compactGrid', l.nameKn)}
                <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1">
                  <div class="text-[11px] font-semibold text-amber-200">\${l.nameEn}</div>
                  <div class="text-[11px] text-amber-300 font-medium">\${l.mantraKn || ''}</div>
                  <div class="text-[10px] text-stone-300 pt-1 border-t border-stone-800">\${l.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderDwadashaGaneshaHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="border-b border-stone-800 pb-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">ಶ್ರೀ ದ್ವಾದಶ ಗಣಪತಿ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of All 12 Dwadasha Ganesha Forms</div>
            <h3 class="text-base sm:text-lg font-bold font-serif-sacred text-amber-200">೧. ವಕ್ರತುಂಡನಿಂದ ೧೨. ಗಜಾನನನವರೆಗೆ ಮಂತ್ರದಲ್ಲಿ ವಿವರಿಸಿದ ೧೨ ಗಣಪತಿ ಸ್ವರೂಪಗಳ ನೈಜ ದರ್ಶನ</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            \${DWADASHA_GANESHA_STANZA_VISUALS.map(g => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                <div class="hcmm-grid-card-hdr">
                  <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${g.nameKn}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">#\${g.num}</span>
                </div>
                \${imgCardHtml(g.img, g.nameEn, 'compactGrid', g.nameKn)}
                <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1">
                  <div class="text-[11px] font-semibold text-amber-200">\${g.nameEn} · \${g.nameSa}</div>
                  <div class="text-[11px] text-amber-300 font-medium">\${g.mantraLineKn}</div>
                  <div class="text-[10px] text-stone-300 pt-1 border-t border-stone-800">\${g.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderTrideviHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="border-b border-stone-800 pb-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">ಶ್ರೀ ತ್ರಿದೇವೀ ಚತುರ್ವಿಧ ದಿವ್ಯ ದರ್ಶನ · Realistic Gallery of the Explained Tridevi Forms</div>
            <h3 class="text-base sm:text-lg font-bold font-serif-sacred text-amber-200">೧. ಜ್ಞಾನರೂಪಿಣೀ · ೨. ರುದ್ರೀ ರುದ್ರರೂಪಿಣೀ · ೩. ಬ್ರಾಹ್ಮೀ ಬ್ರಹ್ಮರೂಪಿಣೀ · ೪. ವೈಷ್ಣವೀ ವಿಷ್ಣುರೂಪಿಣೀ</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            \${TRIDEVI_STANZA_VISUALS.map(td => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                <div class="hcmm-grid-card-hdr">
                  <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${td.nameKn}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">#\${td.num}</span>
                </div>
                \${imgCardHtml(td.img, td.nameEn, 'compactGrid', td.nameKn)}
                <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1">
                  <div class="text-[11px] font-semibold text-amber-200">\${td.nameEn} · \${td.nameSa}</div>
                  <div class="text-[11px] text-amber-300 font-medium">\${td.mantraKn}</div>
                  <div class="text-[10px] text-stone-300 pt-1 border-t border-stone-800">\${td.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderTrailokyanayakiHeroOverview() {
      return \`
        <div class="rounded-2xl border border-amber-500/40 bg-stone-950 text-white p-4 sm:p-6 space-y-4">
          <div class="border-b border-stone-800 pb-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">ಶ್ರೀ ತ್ರೈಲೋಕ್ಯನಾಯಕೀ ದಿವ್ಯ ದರ್ಶನ · Realistic Darshan of Explained Trailokyanayaki Forms</div>
            <h3 class="text-base sm:text-lg font-bold font-serif-sacred text-amber-200">೧. ಶುದ್ಧಜ್ಞಾನ ಪ್ರಕಾಶಿತ ಪುಷ್ಪಾರ್ಚಿತ ದೇವಿ · ೨. ದಾಮೋದರ ಪ್ರಿಯೆ ದುಃಖಸಾಗರ ಉದ್ಧಾರಿಣೀ ತ್ರೈಲೋಕ್ಯನಾಯಕಿ</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            \${TRAILOKYANAYAKI_STANZA_VISUALS.map(tn => \`
              <div class="hcmm-grid-card border border-amber-500/35 bg-[#1C1410] text-white">
                <div class="hcmm-grid-card-hdr">
                  <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${tn.nameKn}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-medium shrink-0">ಶ್ಲೋಕ #\${tn.num}</span>
                </div>
                \${imgCardHtml(tn.img, tn.nameEn, 'default', tn.nameKn)}
                <div class="p-3.5 bg-[#1C1613] border-t border-amber-500/20 space-y-1 flex-1">
                  <div class="text-[11px] font-semibold text-amber-200">\${tn.nameEn} · \${tn.nameSa}</div>
                  <div class="text-xs text-amber-300 font-medium mt-1">\${tn.mantraKn}</div>
                  <div class="text-[11px] text-stone-300 pt-1.5 border-t border-stone-800">\${tn.attrKn}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \`;
    }

    function renderDashaMahavidyaBelowStanza(idx) {
      const cfg = DASHA_MAHAVIDYA_STANZA_MAP[idx] || DASHA_MAHAVIDYA_STANZA_MAP[DASHA_MAHAVIDYA_STANZA_MAP.length - 1];
      const devis = (cfg.keys || []).map(k => DASHA_MAHAVIDYA_META[k]).filter(Boolean);
      return \`
        <div class="w-full h-full border-b border-amber-500/30 bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
            <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">\${cfg.titleKn}</span>
          </div>
          \${cfg.showFullMandala ? imgCardHtml(IMG_DASHA_MAHAVIDYA, cfg.titleKn, 'landscape', cfg.titleKn) : ''}
          \${devis.length === 1 ? devis.map(d => \`
            <div class="flex flex-col flex-1 justify-between">
              \${imgCardHtml(d.img, d.nameEn, 'default', d.nameKn)}
              <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                <div class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">\${d.nameKn}</div>
                <div class="text-[11px] text-stone-300">\${d.nameEn} · \${d.attrKn}</div>
              </div>
            </div>
          \`).join('') : ''}
          \${devis.length > 1 ? \`
            <div class="grid \${devis.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'} gap-2 p-2 bg-[#140E0B]">
              \${devis.map(d => \`
                <div class="rounded-lg border border-amber-500/30 bg-[#1C1613] overflow-hidden flex flex-col justify-between">
                  \${imgCardHtml(d.img, d.nameEn, 'compactGrid', d.nameKn)}
                  <div class="px-2.5 py-2 border-t border-amber-500/20 text-center">
                    <div class="text-[11px] font-bold text-amber-300 font-serif-sacred">\${d.nameKn}</div>
                    <div class="text-[10px] text-stone-300 truncate">\${d.nameEn}</div>
                  </div>
                </div>
              \`).join('')}
            </div>
          \` : ''}
        </div>
      \`;
    }

    function renderSriChakraSvg(activeAvarana) {
      const isAct = (av) => activeAvarana === av || activeAvarana === 0;
      return \`
        <svg viewBox="0 0 260 260" class="w-full max-w-[230px] h-auto mx-auto drop-shadow-[0_0_12px_rgba(245,158,11,0.35)]">
          <defs>
            <radialGradient id="sriChakraBgStandalone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#451A03" />
              <stop offset="100%" stop-color="#1C100B" />
            </radialGradient>
          </defs>
          <rect width="260" height="260" rx="14" fill="url(#sriChakraBgStandalone)" />
          <g stroke="\${isAct(1) ? '#FBBF24' : '#9A3412'}" stroke-width="\${isAct(1) ? '2.6' : '1.2'}" fill="\${isAct(1) ? 'rgba(251,191,36,0.12)' : 'none'}">
            <rect x="16" y="16" width="228" height="228" rx="3" />
            <rect x="24" y="24" width="212" height="212" rx="2" />
            <rect x="32" y="32" width="196" height="196" rx="2" />
          </g>
          <circle cx="130" cy="130" r="90" stroke="\${isAct(2) ? '#FBBF24' : '#B45309'}" stroke-width="\${isAct(2) ? '2.8' : '1.2'}" fill="\${isAct(2) ? 'rgba(251,191,36,0.16)' : 'none'}" />
          <circle cx="130" cy="130" r="76" stroke="\${isAct(3) ? '#FBBF24' : '#D97706'}" stroke-width="\${isAct(3) ? '2.8' : '1.2'}" fill="\${isAct(3) ? 'rgba(251,191,36,0.16)' : 'none'}" />
          <polygon points="130,58 194,168 66,168" stroke="\${isAct(4) ? '#FDE047' : '#D97706'}" stroke-width="\${isAct(4) ? '2.6' : '1.1'}" fill="\${isAct(4) ? 'rgba(253,224,71,0.15)' : 'none'}" />
          <polygon points="130,202 194,92 66,92" stroke="\${isAct(4) ? '#FDE047' : '#D97706'}" stroke-width="\${isAct(4) ? '2.6' : '1.1'}" fill="none" />
          <polygon points="130,72 182,160 78,160" stroke="\${isAct(5) ? '#FDE047' : '#F59E0B'}" stroke-width="\${isAct(5) ? '2.6' : '1.1'}" fill="\${isAct(5) ? 'rgba(251,191,36,0.16)' : 'none'}" />
          <polygon points="130,188 182,100 78,100" stroke="\${isAct(5) ? '#FDE047' : '#F59E0B'}" stroke-width="\${isAct(5) ? '2.6' : '1.1'}" fill="none" />
          <polygon points="130,86 170,152 90,152" stroke="\${isAct(6) ? '#FEF08A' : '#F59E0B'}" stroke-width="\${isAct(6) ? '2.6' : '1.1'}" fill="\${isAct(6) ? 'rgba(254,240,138,0.18)' : 'none'}" />
          <polygon points="130,174 170,108 90,108" stroke="\${isAct(6) ? '#FEF08A' : '#F59E0B'}" stroke-width="\${isAct(6) ? '2.6' : '1.1'}" fill="none" />
          <polygon points="130,98 158,145 102,145" stroke="\${isAct(7) ? '#FEF08A' : '#FBBF24'}" stroke-width="\${isAct(7) ? '2.6' : '1.2'}" fill="\${isAct(7) ? 'rgba(254,240,138,0.2)' : 'none'}" />
          <polygon points="130,162 158,115 102,115" stroke="\${isAct(7) ? '#FEF08A' : '#FBBF24'}" stroke-width="\${isAct(7) ? '2.6' : '1.2'}" fill="none" />
          <polygon points="130,110 146,139 114,139" stroke="\${isAct(8) ? '#FFFFFF' : '#FDE047'}" stroke-width="\${isAct(8) ? '2.8' : '1.5'}" fill="\${isAct(8) ? 'rgba(254,240,138,0.3)' : 'none'}" />
          <circle cx="130" cy="129" r="\${isAct(9) ? '6.5' : '4.5'}" fill="\${isAct(9) ? '#EF4444' : '#F59E0B'}" stroke="#FEF08A" stroke-width="1.8" />
        </svg>
      \`;
    }

    function renderStanzaRightVisual(mantra, idx) {
      const mantraId = mantra.id;
      if (mantraId === 'dasha-mahavidya-stotra' || mantraId === 'japa-mantras') {
        return '';
      }
      if (mantraId === 'pancha-brahma-mantra') {
        const f = PANCHA_BRAHMA_FACES[idx] || PANCHA_BRAHMA_FACES[0];
        const faceImg = PANCHABRAHMA_FACE_PORTRAITS[idx] || IMG_PANCHAMUKHA;
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${f.nameKn} — \${f.directionKn}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${f.nameEn}</span>
            </div>
            \${imgCardHtml(faceImg, f.nameEn, 'default', f.nameKn)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <div class="text-xs font-semibold text-amber-200">\${f.attributeKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'navadurga-stotram') {
        const nd = NAVADURGA_STANZA_VISUALS[idx] || NAVADURGA_STANZA_VISUALS[NAVADURGA_STANZA_VISUALS.length - 1];
        const ndMap = [
          MAHALAKSHMI_GOURI_PORTRAITS.VRISHABHARUDHA_MAHAGOURI,
          GAYATRI_STUTI_PORTRAITS[0],
          DURGA_32_PORTRAITS[0] || IMG_NAVADURGA,
          AYIGIRI_NANDINI_PORTRAITS[0] || IMG_NAVADURGA,
          NAVADURGA_SKANDAMATA_IMG,
          AYIGIRI_NANDINI_PORTRAITS[1] || IMG_NAVADURGA,
          MAHAVIDYA_PORTRAITS.KALI || IMG_NAVADURGA,
          MAHALAKSHMI_GOURI_PORTRAITS.VRISHABHARUDHA_MAHAGOURI,
          DURGA_32_PORTRAITS[1] || IMG_NAVADURGA,
          IMG_NAVADURGA
        ];
        const ndImg = ndMap[idx] || IMG_NAVADURGA;
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${nd ? nd.nameKn : 'ನವದುರ್ಗಾ ದರ್ಶನ'}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${nd ? nd.nameEn : 'Navadurga'}</span>
            </div>
            \${imgCardHtml(ndImg, nd ? nd.nameEn : 'Navadurga', 'default', nd ? nd.nameKn : 'ನವದುರ್ಗಾ')}
            \${nd ? \`
              <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
                <div class="text-xs font-semibold text-amber-200">\${nd.mountKn}</div>
                <div class="text-[11px] text-stone-300">\${nd.weaponKn}</div>
              </div>
            \` : ''}
          </div>
        \`;
      }
      if (mantraId === 'navagraha-gayatri-stotram' || mantraId === 'navagraha-peedahara-stotram') {
        const g = NAVAGRAHA_VISUALS[idx % NAVAGRAHA_VISUALS.length] || NAVAGRAHA_VISUALS[0];
        const grahaImg = NAVAGRAHA_DEITY_PORTRAITS[idx % NAVAGRAHA_DEITY_PORTRAITS.length] || IMG_NAVAGRAHA;
        const grahaAttr = escAttr(grahaImg);
        const grahaAlt = escAttr(g.nameEn);
        const grahaKn = escAttr(g.nameKn);
        const grahaDisp = escAttr(crispZoomCache.get(grahaImg) || grahaImg);
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${g.nameKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${g.nameEn}</span>
            </div>
            \${imgCardHtml(grahaImg, g.nameEn, 'default', g.nameKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5 text-center">
              <div class="text-xs font-bold text-amber-300 font-serif-sacred">\${g.planetNameKn}</div>
              <div class="text-[11px] text-amber-200 leading-snug">\${g.deityAttrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'chausath-yogini-stotra-temples') {
        const yv = YOGINI_64_VISUALS[idx] || YOGINI_64_VISUALS[0];
        const yBadge = yv.number ? ('ಯೋಗಿನೀ #' + yv.number) : '೬೪ ಯೋಗಿನೀ';
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred truncate">\${yv.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">\${yBadge}</span>
            </div>
            \${imgCardHtml(rImg(yv.img), yv.titleEn, 'default', yv.titleKn)}
            <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 space-y-0.5">
              <div class="text-[11px] font-semibold text-amber-200">\${yv.titleEn}</div>
              <div class="text-[11px] text-stone-300">\${yv.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'ashtadasha-shaktipeetha-stotram') {
        if (idx >= 6) {
          const pv = ASHTADASHA_18_VISUALS_JS[idx - 6] || ASHTADASHA_18_VISUALS_JS[0];
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred truncate">\${pv.titleKn}</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">Peetha #\${pv.num}/18</span>
              </div>
              \${imgCardHtml(rImg(pv.img), pv.titleEn, 'default', pv.titleKn)}
              <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 space-y-0.5">
                <div class="text-[11px] font-semibold text-amber-200">\${pv.titleEn}</div>
                <div class="text-[11px] text-amber-300/90">\${pv.locationKn}</div>
                <div class="text-[11px] text-stone-300">\${pv.attrKn}</div>
              </div>
            </div>
          \`;
        }
        const p1 = SHAKTIPEETHA_PORTRAITS[Math.min(8, idx * 2)] || IMG_DEVI;
        const p2 = idx < 4 ? (SHAKTIPEETHA_PORTRAITS[idx * 2 + 1] || p1) : (SHAKTIPEETHA_PORTRAITS[8] || p1);
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಅಷ್ಟಾದಶ ಶಕ್ತಿಪೀಠ ದೇವಿಯರ ದರ್ಶನ · ಶ್ಲೋಕ #\${idx + 1}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Ashtadasha Shaktipeetha Devis</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#140E0B]">
              \${imgCardHtml(p1, 'Shaktipeetha Devi 1', 'compactGrid', 'ಶಕ್ತಿಪೀಠ ದೇವಿ ೧')}
              \${imgCardHtml(p2, 'Shaktipeetha Devi 2', 'compactGrid', 'ಶಕ್ತಿಪೀಠ ದೇವಿ ೨')}
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-shanmukha-subrahmanya-stotram') {
        const sv = SHANMUKHA_STANZA_VISUALS_JS[idx] || SHANMUKHA_STANZA_VISUALS_JS[0];
        const sBadge = idx < 8 ? ('Part I · ' + (idx + 1) + '/8') : ('Part II · ' + (idx - 7) + '/6');
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred truncate">\${sv.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold shrink-0">\${sBadge}</span>
            </div>
            \${imgCardHtml(rImg(sv.img), sv.titleEn, 'default', sv.titleKn)}
            <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 space-y-0.5">
              <div class="text-[11px] font-semibold text-amber-200">\${sv.titleEn}</div>
              <div class="text-[11px] text-amber-300/90">\${sv.partKn}</div>
              <div class="text-[11px] text-stone-300">\${sv.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'dwadasa-linga-stotram') {
        if (idx < 3) {
          const group = DWADASHA_LINGA_STANZA_VISUALS.slice(idx * 4, idx * 4 + 4);
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">ಶ್ಲೋಕ #\${idx + 1} ರಲ್ಲಿ ವರ್ಣಿತ ೪ ದಿವ್ಯ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ನೈಜ ದರ್ಶನ (\${idx * 4 + 1} ರಿಂದ \${idx * 4 + 4})</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Jyotirlingas \${idx * 4 + 1}–\${idx * 4 + 4}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-3.5 bg-[#140E0B]">
                \${group.map(l => \`
                  <div class="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col">
                    <div class="px-3 py-1.5 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
                      <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${l.nameKn}</span>
                      <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#9A3412] text-amber-100">\${l.kshetraKn}</span>
                    </div>
                    \${imgCardHtml(l.img, l.nameEn, 'compactGrid', l.nameKn)}
                    <div class="p-2.5 bg-[#1C1613] border-t border-amber-500/20 text-center space-y-0.5">
                      <div class="text-[11px] font-semibold text-amber-200">\${l.nameEn} · \${l.nameSa || ''}</div>
                      <div class="text-[11px] text-amber-300">\${l.mantraKn || ''}</div>
                      <div class="text-[10px] text-stone-300">\${l.attrKn}</div>
                    </div>
                  </div>
                \`).join('')}
              </div>
            </div>
          \`;
        }
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
              <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗ ಫಲಶ್ರುತಿ — ಎಲ್ಲಾ ೧೨ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಸಂಪೂರ್ಣ ದರ್ಶನ</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">All 12 Jyotirlingas Darshan</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 bg-[#140E0B]">
              \${DWADASHA_LINGA_STANZA_VISUALS.map(l => \`
                <div class="rounded-lg overflow-hidden border border-amber-500/30 bg-[#1C1410] text-center">
                  \${imgCardHtml(l.img, l.nameEn, 'compactGrid', l.nameKn)}
                  <div class="p-1.5 bg-[#1C1613] border-t border-amber-500/20">
                    <div class="text-[11px] font-bold text-amber-300 truncate">\${l.nameKn}</div>
                    <div class="text-[9px] text-stone-300 truncate">\${l.kshetraKn}</div>
                  </div>
                </div>
              \`).join('')}
            </div>
          </div>
        \`;
      }
      if (mantraId === 'shiva-tandava-stotram') {
        const shivaFallback = (DEITY_VISUALS.shiva).imageUrl;
        const tandavaStanzaMeta = [
          {
            titleKn: "೧. ಜಟಾಟವೀ ಗಂಗಾಪ್ರವಾಹ · ಡಮಡ್ಡಮಡ್ ನಿನಾದ ಚಂಡತಾಂಡವ ನಟರಾಜ",
            titleEn: "1. Chanda Tandava to the Resonance of Damaru & Cascading Ganga",
            attrKn: "ಜಟೆಯಿಂದ ಹರಿಯುವ ಗಂಗೆ · ಕಂಠದಲ್ಲಿ ಸರ್ಪಮಾಲೆ · ಡಮರುಗದ ಡಮಡ್ಡಮಡ್ ನಾದದೊಂದಿಗೆ ಚಂಡತಾಂಡವ ನೃತ್ಯ",
            img: SHIVA_TANDAVA_PORTRAITS[0] || shivaFallback
          },
          {
            titleKn: "೨. ಜಟಾಕಟಾಹ ಸಂಭ್ರಮ ಭ್ರಮನ್ನಿಲಿಂಪನಿರ್ಝರೀ · ಕಿಶೋರಚಂದ್ರಶೇಖರ ತಾಂಡವ",
            titleEn: "2. Whirling Celestial Ganga & Blazing Forehead Fire Tandava",
            attrKn: "ಜಟಾಮಂಡಲದಲ್ಲಿ ಚಿಮ್ಮುವ ದೇವಗಂಗೆಯ ಅಲೆಗಳು · ಹಣೆಯಲ್ಲಿ ಧಗದ್ಧಗನೆ ಉರಿಯುವ ನೇತ್ರಾಗ್ನಿ · ಎಳೆಯ ಚಂದ್ರಶೇಖರ",
            img: SHIVA_TANDAVA_PORTRAITS[1] || shivaFallback
          },
          {
            titleKn: "೩. ಧರಾಧರೇಂದ್ರನಂದಿನೀ ವಿಲಾಸಬಂಧು · ಕೃಪಾಕಟಾಕ್ಷ ದಿಗಂಬರ ತಾಂಡವ",
            titleEn: "3. Blissful Tandava Rejoicing with Girija Parvati & Warding Calamities",
            attrKn: "ಪರ್ವತರಾಜ ಪುತ್ರಿ ಪಾರ್ವತಿಯ ಸೌಂದರ್ಯದಿಂದ ಆನಂದಿತ ಮನಸ್ಸು · ಕೃಪಾಕಟಾಕ್ಷದಿಂದ ಘೋರ ಆಪತ್ತು ನಿವಾರಿಸುವ ತಾಂಡವೇಶ್ವರ",
            img: SHIVA_TANDAVA_PORTRAITS[6] || SHIVA_TANDAVA_PORTRAITS[0] || shivaFallback
          },
          {
            titleKn: "೪. ಜಟಾಭುಜಂಗ ಫಣಾಮಣಿ ಪ್ರಭಾ · ಭೂತಭರ್ತೃ ಆನಂದ ತಾಂಡವ",
            titleEn: "4. Radiant Serpent-Jewel Effulgence & Gajasura-Clad Tandava",
            attrKn: "ಜಟೆಯ ಸರ್ಪಗಳ ಹೆಡೆಯ ಮಣಿಗಳ ಕುಂಕುಮ ಕಾಂತಿಯಿಂದ ದಿಕ್ಕುಗಳನ್ನು ಬೆಳಗಿಸುವ ಭೂತನಾಥ ಶಿವ ತಾಂಡವ",
            img: SHIVA_TANDAVA_PORTRAITS[9] || SHIVA_TANDAVA_PORTRAITS[2] || shivaFallback
          },
          {
            titleKn: "೫. ಸಹಸ್ರಲೋಚನಾದಿ ದೇವವಂದಿತ · ಚಕೋರಬಂಧುಶೇಖರ ತಾಂಡವ",
            titleEn: "5. Moon-Crowned Nataraja Revered by Indra & Celestials",
            attrKn: "ದೇವೇಂದ್ರಾದಿ ದೇವತೆಗಳ ಶಿರಸ್ಸಿನ ಹೂವುಗಳ ಪರಾಗದಿಂದ ಶೋಭಿಸುವ ಪಾದಪೀಠ · ಸರ್ಪರಾಜ ಜಟಾಜೂಟಧಾರಿ",
            img: SHIVA_TANDAVA_PORTRAITS[14] || SHIVA_TANDAVA_PORTRAITS[2] || shivaFallback
          },
          {
            titleKn: "೬. ಲಲಾಟಚತ್ವರ ಜ್ವಲದ್ಧನಂಜಯ · ಮಹಾಕಪಾಲಿ ಚಂದ್ರಶೇಖರ ತಾಂಡವ",
            titleEn: "6. Mahakapali Tandava Consuming Kama in Forehead Fire",
            attrKn: "ಹಣೆಯ ಅಗ್ನಿಕಿಡಿಗಳಿಂದ ಮನ್ಮಥನನ್ನು ಭಸ್ಮಮಾಡಿದ ಮಹಾಕಪಾಲಿ · ಅಮೃತಕಿರಣ ಚಂದ್ರರೇಖಾ ವಿರಾಜಿತ ಜಟಾಮಂಡಲ",
            img: SHIVA_TANDAVA_PORTRAITS[11] || SHIVA_TANDAVA_PORTRAITS[1] || shivaFallback
          },
          {
            titleKn: "೭. ಕರಾಲಫಾಲಪಟ್ಟಿಕಾ ಧಗದ್ಧಗಜ್ಜ್ವಲತ್ · ತ್ರಿಲೋಚನ ಕಲಾಶಿಲ್ಪಿ ತಾಂಡವ",
            titleEn: "7. Three-Eyed Cosmic Artist & Fierce Flame Tandava",
            attrKn: "ಧಗ-ಧಗನೆ ಉರಿಯುವ ಹಣೆಯ ಅಗ್ನಿ · ಪಾರ್ವತೀ ಪ್ರಿಯ ಏಕೈಕ ವಿಶ್ವಶಿಲ್ಪಿ ಮುಕ್ಕಣ್ಣ ತಾಂಡವ ಶಿವ",
            img: SHIVA_TANDAVA_PORTRAITS[8] || SHIVA_TANDAVA_PORTRAITS[0] || shivaFallback
          },
          {
            titleKn: "೮. ನವೀನಮೇಘಮಂಡಲೀ ನೀಲಕಂಠ · ಜಗದ್ಧುರಂಧರ ಗಂಗಾಧರ ತಾಂಡವ",
            titleEn: "8. Nilakantha Bearer of the Universe & Celestial Ganga",
            attrKn: "ಹೊಸ ಮೋಡಗಳಂತೆ ಶ್ಯಾಮಲವಾದ ನೀಲಕಂಠ · ದೇವಗಂಗೆ ಮತ್ತು ಚಂದ್ರಕಲೆ ಧರಿಸಿದ ಜಗದ್ಧುರಂಧರ ತಾಂಡವ",
            img: SHIVA_TANDAVA_PORTRAITS[3] || SHIVA_TANDAVA_PORTRAITS[1] || shivaFallback
          },
          {
            titleKn: "೯. ಪ್ರಫುಲ್ಲನೀಲಪಂಕಜ ಕಂಧರ · ಸ್ಮರಚ್ಛಿದಂ ಪುರಚ್ಛಿದಂ ಅಂತಕಚ್ಛಿದಂ ತಾಂಡವ",
            titleEn: "9. Conqueror of Tripura, Kama, Gajasura, Andhaka & Yama",
            attrKn: "ನೀಲಕಮಲ ಕಾಂತಿಯ ಕಂಠ · ಮನ್ಮಥ, ತ್ರಿಪುರ, ಭವಬಂಧನ, ದಕ್ಷಯಜ್ಞ, ಗಜಾಸುರ, ಅಂಧಕಾಸುರ ಮತ್ತು ಕಾಲನ ಸಂಹಾರಕ",
            img: SHIVA_TANDAVA_PORTRAITS[7] || SHIVA_TANDAVA_PORTRAITS[0] || shivaFallback
          },
          {
            titleKn: "೧೦. ಸರ್ವಮಂಗಳಾ ಕಲಾಕದಂಬ ಮಂಜರೀ · ಸ್ಮರಾಂತಕಂ ಪುರಾಂತಕಂ ಅಂತಕಾಂತಕಂ ತಾಂಡವ",
            titleEn: "10. Antakantaka Supreme Destroyer of Death & Savorer of Grace",
            attrKn: "ಸರ್ವಮಂಗಳೆ ಪಾರ್ವತಿಯ ಕಲಾಮಂಜರಿಯ ಮಕರಂದ ಸವಿಯುವ ದುಂಬಿ · ಸ್ಮರಾಂತಕ, ಪುರಾಂತಕ, ಅಂತಕಾಂತಕ ಮಹಾದೇವ",
            img: TRIDEVI_SHIVA_SHAKTI_IMG || SHIVA_TANDAVA_PORTRAITS[2] || shivaFallback
          },
          {
            titleKn: "೧೧. ಧಿಮಿದ್ಧಿಮಿದ್ಧಿಮಿ ಧ್ವನನ್ಮೃದಂಗ ತುಂಗಮಂಗಳ · ಪ್ರಚಂಡ ತಾಂಡವಃ ಶಿವಃ",
            titleEn: "11. Prachanda Tandava to the 'Dhimi-Dhimi-Dhimi' Rhythm of Mridanga Drums",
            attrKn: "ನಂದಿ ಮತ್ತು ಪ್ರಮಥ ಗಣಗಳ 'ಧಿಮಿ-ಧಿಮಿ-ಧಿಮಿ' ಮೃದಂಗ ನಾದದ ತಾಳಕ್ಕೆ ಪ್ರಚಂಡ ತಾಂಡವವಾಡುವ ಶಿವನಿಗೆ ಜಯವಾಗಲಿ!",
            img: SHIVA_TANDAVA_PORTRAITS[4] || SHIVA_TANDAVA_PORTRAITS[1] || shivaFallback
          },
          {
            titleKn: "೧೨. ಸಮತ್ವ ಯೋಗ ಸದಾಶಿವ ತಾಂಡವ ದರ್ಶನ",
            titleEn: "12. Equanimity in Sadashiva Tandava Meditation",
            attrKn: "ಕಲ್ಲು-ಹಾಸಿಗೆ, ಹಾವು-ಮುತ್ತಿನಹಾರ, ರತ್ನ-ಮಣ್ಣು, ಮಿತ್ರ-ಶತ್ರು ಮತ್ತು ಪ್ರಜೆ-ಚಕ್ರವರ್ತಿಯಲ್ಲಿ ಸಮಭಾವದ ಸದಾಶಿವ ಭಜನೆ",
            img: SHIVA_TANDAVA_PORTRAITS[10] || SHIVA_TANDAVA_PORTRAITS[0] || shivaFallback
          },
          {
            titleKn: "೧೩. ಗಂಗಾತೀರ ನಿಕುಂಜ ಕೋಟರೇ 'ಶಿವೇತಿ' ಮಂತ್ರ ಜಪ ತಾಂಡವ ದರ್ಶನ",
            titleEn: "13. Eternal Bliss Chanting 'Shiva' Beside the Celestial Ganga",
            attrKn: "ಗಂಗಾತೀರದ ಗುಹೆಯಲ್ಲಿ ಕೈಮುಗಿದು ಭ್ರೂಮಧ್ಯದಲ್ಲಿ ದೃಷ್ಟಿ ನೆಟ್ಟು 'ಶಿವ' ಮಂತ್ರೋಚ್ಚಾರಣೆಯ ಪರಮಾನಂದ",
            img: SHIVA_TANDAVA_PORTRAITS[13] || SHIVA_TANDAVA_PORTRAITS[2] || shivaFallback
          },
          {
            titleKn: "೧೪. ಉತ್ತಮೋತ್ತಮ ಶಿವತಾಂಡವ ಸ್ತವ ಸ್ಮರಣೆ · ಸುಶಂಕರ ಚಿಂತನ",
            titleEn: "14. Supreme Purity & Devotion to Guru Shankara",
            attrKn: "ಶಿವತಾಂಡವ ಸ್ತೋತ್ರದ ನಿತ್ಯ ಪಠಣದಿಂದ ಚಿತ್ತಶುದ್ಧಿ, ಗುರುಭಕ್ತಿ ಮತ್ತು ಅಜ್ಞಾನ ಮೋಹ ನಿವಾರಣೆ",
            img: SHIVA_TANDAVA_PORTRAITS[12] || SHIVA_TANDAVA_PORTRAITS[15] || shivaFallback
          },
          {
            titleKn: "೧೫. ಪೂಜಾವಸಾನ ಸಮಯೇ ದಶವಕ್ತ್ರಗೀತಂ · ರಾವಣ ವೀಣಾ ಶಿವತಾಂಡವ ಫಲಶ್ರುತಿ",
            titleEn: "15. Pradosha Recitation of Ravana's Hymn Bestowing Enduring Prosperity",
            attrKn: "ಪ್ರದೋಷ ಕಾಲದಲ್ಲಿ ದಶಕಂಠ ರಾವಣ ಗಾನಮಾಡಿದ ಶಿವತಾಂಡವ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಸ್ಥಿರ ಮಹಾಲಕ್ಷ್ಮೀ ಮತ್ತು ಶಂಭು ಕೃಪೆ",
            img: SHIVA_TANDAVA_PORTRAITS[5] || SHIVA_TANDAVA_PORTRAITS[2] || shivaFallback
          }
        ];
        const td = tandavaStanzaMeta[idx] || tandavaStanzaMeta[idx % tandavaStanzaMeta.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${td.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${td.titleEn}</span>
            </div>
            \${imgCardHtml(td.img, td.titleEn, 'default', td.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200/95 font-medium leading-snug">\${td.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-gayatri-stuti') {
        const gsList = [
          { t: 'ಶ್ಲೋಕ #೧ · ನಾರದ-ನಾರಾಯಣ ಸಂವಾದ', e: 'Stanza #1 · Narada & Narayana Samvada', img: GAYATRI_STUTI_STANZA_IMAGES.s01 },
          { t: 'ಶ್ಲೋಕ #೨ · ಆದಿಶಕ್ತಿ ಜಗನ್ಮಾತಾ ಶ್ರೀ ಸಂಧ್ಯಾ ಅಂಬಿಕಾ', e: 'Stanza #2 · Adishakti Sri Sandhya Ambika', img: GAYATRI_STUTI_STANZA_IMAGES.s02 },
          { t: 'ಶ್ಲೋಕ #೩ · ಬ್ರಾಹ್ಮೀ (ರಕ್ತಾ) · ವೈಷ್ಣವೀ (ಶ್ವೇತಾ) · ರೌದ್ರೀ (ಸಿತೇತರಾ)', e: 'Stanza #3 · Sandhya, Gayatri, Savitri & Saraswati', img: GAYATRI_STUTI_STANZA_IMAGES.s03 },
          { t: 'ಶ್ಲೋಕ #೪ · ತ್ರಿಕಾಲ ಸಂಧ್ಯಾ (ಪ್ರಾತರ್ಬಾಲಾ · ಯೌವನಸ್ಥಾ · ವೃದ್ಧಾ)', e: 'Stanza #4 · Dawn Bala, Noon Youth & Dusk Wisdom', img: GAYATRI_STUTI_STANZA_IMAGES.s04 },
          { t: 'ಶ್ಲೋಕ #೫ · ಹಂಸಸ್ಥಾ · ಗರುಡಾರೂಢಾ · ವೃಷಭವಾಹಿನೀ ಋಗ್ವೇದಾಧ್ಯಾಯಿನೀ', e: 'Stanza #5 · Swan, Garuda, Bull & Rigveda', img: GAYATRI_STUTI_STANZA_IMAGES.s05 },
          { t: 'ಶ್ಲೋಕ #೬ · ಅಂತರಿಕ್ಷೇ ಯಜುರ್ವೇದ ಪಠಣ ಹಾಗೂ ಸಾಮವೇದ ಗಾನ', e: 'Stanza #6 · Mid-Sky Yajurveda & Samaveda', img: GAYATRI_STUTI_STANZA_IMAGES.s06 },
          { t: 'ಶ್ಲೋಕ #೭ · ರುದ್ರಲೋಕ · ವಿಷ್ಣುಲೋಕ · ಬ್ರಹ್ಮಲೋಕಗಳಲ್ಲಿ ಅನುಗ್ರಹಕಾರಿಣಿ', e: 'Stanza #7 · Blessing Across Trimurti Lokas', img: GAYATRI_STUTI_STANZA_IMAGES.s07 },
          { t: 'ಶ್ಲೋಕ #೮ · ಸಪ್ತರ್ಷಿಪ್ರೀತಿ ಜನನೀ · ಶಿವ-ಶಕ್ತಿ ಕೃಪಾಸಮುದ್ಭವಾ', e: 'Stanza #8 · Mother Beloved of the Seven Sages', img: GAYATRI_STUTI_STANZA_IMAGES.s08 },
          { t: 'ಶ್ಲೋಕ #೯ · ಆನಂದಜನನೀ ದುರ್ಗಾ — ದಶವಿಧ ವರೇಣ್ಯಾ ವರದಾ', e: 'Stanza #9 · Tenfold Praised Anandajanani Durga', img: GAYATRI_STUTI_STANZA_IMAGES.s09 },
          { t: 'ಶ್ಲೋಕ #೧೦ · ವಾರಾಹೀ · ನೀಲಗಂಗಾ · ಭೋಗಮೋಕ್ಷದಾ ಸಂಧ್ಯಾ', e: 'Stanza #10 · Varahi & Sacred River Nilaganga', img: GAYATRI_STUTI_STANZA_IMAGES.s10 },
          { t: 'ಶ್ಲೋಕ #೧೧ · ಭೂಲೋಕ ಭಾಗೀರಥೀ · ಪಾತಾಳ ಭೋಗವತೀ · ತ್ರಿಲೋಕವಾಸಿನೀ', e: 'Stanza #11 · Bhagirathi, Mandakini & Bhogavati', img: GAYATRI_STUTI_STANZA_IMAGES.s11 },
          { t: 'ಶ್ಲೋಕ #೧೨ · ಭೂರ್ಲೋಕ ಧರಿತ್ರೀ · ಭುವರ್ಲೋಕ ವಾಯುಶಕ್ತಿ · ಸ್ವರ್ಲೋಕ ತೇಜೋನಿಧಿ', e: 'Stanza #12 · Earth, Prana & Solar Radiance', img: GAYATRI_STUTI_STANZA_IMAGES.s12 },
          { t: 'ಶ್ಲೋಕ #೧೩ · ಮಹರ್ಲೋಕ · ಜನಲೋಕ · ತಪೋಲೋಕ · ಸತ್ಯವಾಕ್', e: 'Stanza #13 · Four Higher Celestial Realms', img: GAYATRI_STUTI_STANZA_IMAGES.s13 },
          { t: 'ಶ್ಲೋಕ #೧೪ · ಕಮಲಾ · ಗಾಯತ್ರೀ · ಅರ್ಧಾಂಗಿ ಗೌರೀ', e: 'Stanza #14 · Kamala, Gayatri & Harardhanga Gouri', img: GAYATRI_STUTI_STANZA_IMAGES.s14 },
          { t: 'ಶ್ಲೋಕ #೧೫ · ಮಹತ್ತತ್ತ್ವ · ಮೂಲಪ್ರಕೃತಿ · ತ್ರಿಗುಣ ಸಾಮ್ಯಾವಸ್ಥಾ', e: 'Stanza #15 · Mula Prakriti & Triguna Harmony', img: GAYATRI_STUTI_STANZA_IMAGES.s15 },
          { t: 'ಶ್ಲೋಕ #೧೬ · ಇಚ್ಛಾ · ಕ್ರಿಯಾ · ಜ್ಞಾನ ತ್ರಿಶಕ್ತಿದಾ', e: 'Stanza #16 · Para-Shakti Bestowing Three Shaktis', img: GAYATRI_STUTI_STANZA_IMAGES.s16 },
          { t: 'ಶ್ಲೋಕ #೧೭ · ಗಂಗಾ · ಯಮುನಾ · ಸರಸ್ವತೀ · ಸಿಂಧು ನದೀರೂಪಿಣೀ', e: 'Stanza #17 · Sacred Rivers of Bharat', img: GAYATRI_STUTI_STANZA_IMAGES.s17 },
          { t: 'ಶ್ಲೋಕ #೧೮ · ಗೋದಾವರೀ · ಕಾವೇರೀ · ಚಂದ್ರಭಾಗಾ ಪವಿತ್ರ ನದಿಗಳು', e: 'Stanza #18 · Godavari, Kaveri & Saraswati Streams', img: GAYATRI_STUTI_PORTRAITS[4] || GAYATRI_STUTI_STANZA_IMAGES.s17 },
          { t: 'ಶ್ಲೋಕ #೧೯ · ಯೋಗದೇಹದ ಇಡಾ-ಪಿಂಗಳಾ-ಸುಷುಮ್ನಾ ನಾಡಿಗಳು', e: 'Stanza #19 · Subtle Channels Ida, Pingala & Sushumna', img: GAYATRI_STUTI_STANZA_IMAGES.s19 },
          { t: 'ಶ್ಲೋಕ #೨೦ · ದಶ ಪ್ರಾಣವಾಹಿನೀ ನಾಡಿಗಳು', e: 'Stanza #20 · Ten Pranavahini Subtle Nadis', img: GAYATRI_STUTI_PORTRAITS[3] || GAYATRI_STUTI_STANZA_IMAGES.s19 },
          { t: 'ಶ್ಲೋಕ #೨೧ · ಹೃತ್ಪದ್ಮಸ್ಥಾ ಪ್ರಾಣಶಕ್ತಿ ಮತ್ತು ಕಂಠಸ್ಥಾ ಸ್ವಪ್ನನಾಯಿಕಾ', e: 'Stanza #21 · Heart-Lotus Prana-Shakti & Throat Center', img: GAYATRI_STUTI_STANZA_IMAGES.s21 },
          { t: 'ಶ್ಲೋಕ #೨೨ · ಬಿಂದುಮಾಲಿನೀ · ಮೂಲಾಧಾರ ಕುಂಡಲಿನೀ ಶಕ್ತಿ', e: 'Stanza #22 · Coiled Kundalini Ascending to Sahasrara', img: GAYATRI_STUTI_STANZA_IMAGES.s22 },
          { t: 'ಶ್ಲೋಕ #೨೩ · ಶಿಖಾಗ್ರೇ ಮನೋನ್ಮನೀ — ಜಗತೀತ್ರಯ ರೂಪಿಣೀ', e: 'Stanza #23 · Manonmani Pervading the Three Worlds', img: GAYATRI_STUTI_PORTRAITS[2] || GAYATRI_STUTI_STANZA_IMAGES.s22 },
          { t: 'ಶ್ಲೋಕ #೨೪ · ಸರ್ವವ್ಯಾಪಿನೀ ಶ್ರೀ ಸಂಧ್ಯಾ ಮಹಾದೇವಿ', e: 'Stanza #24 · All That Is, Is You O Mahadevi Sandhya', img: GAYATRI_STUTI_STANZA_IMAGES.s25 },
          { t: 'ಶ್ಲೋಕ #೨೫ · ಸಂಧ್ಯಾಕಾಲ ಪಠಣ — ಮಹಾಪಾಪ ನಾಶ & ಮಹಾಸಿದ್ಧಿ', e: 'Stanza #25 · Destroys Sins & Grants Siddhi', img: GAYATRI_STUTI_PORTRAITS[1] || GAYATRI_STUTI_STANZA_IMAGES.s25 },
          { t: 'ಶ್ಲೋಕ #೨೬ · ಸತ್ಪುತ್ರ · ಧನ · ಸರ್ವತೀರ್ಥ-ತಪೋ-ದಾನ ಫಲ', e: 'Stanza #26 · Blesses Progeny, Wealth & Yajna Fruit', img: GAYATRI_STUTI_PORTRAITS[5] || GAYATRI_STUTI_STANZA_IMAGES.s25 },
          { t: 'ಶ್ಲೋಕ #೨೭ · ಸ್ನಾನಕಾಲ ಪಠಣ ಫಲಶ್ರುತಿ — ಭೋಗ ಮತ್ತು ಮೋಕ್ಷ', e: 'Stanza #27 · Reciting at Bath Bestows Moksha', img: GAYATRI_STUTI_STANZA_IMAGES.s25 },
          { t: 'ಶ್ಲೋಕ #೨೮ · ತ್ರಿವೇಣೀ ಸಂಧ್ಯಾ-ಸ್ನಾನದ ಪೂರ್ಣ ಪುಣ್ಯಫಲ', e: 'Stanza #28 · Sacred Twilight Bath Confluence Merit', img: GAYATRI_STUTI_PORTRAITS[0] || GAYATRI_STUTI_STANZA_IMAGES.s17 },
          { t: 'ಶ್ಲೋಕ #೨೯ · ನಾರದ-ನಾರಾಯಣ ಸಂವಾದ ಅಮೃತ ಫಲಶ್ರುತಿ', e: 'Stanza #29 · Celestial Nectar of Gayatri Stuti', img: GAYATRI_STUTI_STANZA_IMAGES.s01 }
        ];
        const gItem = gsList[idx] || gsList[idx % gsList.length];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${gItem.t}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${gItem.e}</span>
            </div>
            \${imgCardHtml(gItem.img, gItem.e, 'default', gItem.t)}
          </div>
        \`;
      }
      if (mantraId === 'all-deity-gayatri-mantras') {
        const dgList = [
          { t: '೧. ಶ್ರೀ ಗಣೇಶ ಗಾಯತ್ರೀ — ಏಕದಂತ ವಕ್ರತುಂಡ ಮಹಾಗಣಪತಿ', e: '1. Ganesha Gayatri — Ekadanta Vakratunda', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza1_26158f91.png') },
          { t: '೨. ಶ್ರೀ ರುದ್ರ ಗಾಯತ್ರೀ — ಭಗವಾನ್ ತತ್ಪುರುಷ ಮಹಾದೇವ', e: '2. Rudra Gayatri — Tatpurusha & Shivapriya Uma', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza2_5e585981.png') },
          { t: '೩. ಶ್ರೀ ಪಾರ್ವತೀ (ಗಿರಿಜಾ) ಗಾಯತ್ರೀ — ಗಿರಿಜಾ ಮಹಾದೇವ', e: '3. Parvati Gayatri — Girija & Mahadeva', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza3_9a88c429.png') },
          { t: '೪. ಶ್ರೀ ದುರ್ಗಾ ಗಾಯತ್ರೀ — ಕನ್ಯಾಕುಮಾರಿ ಕಾತ್ಯಾಯನೀ ದೇವಿ', e: '4. Durga Gayatri — Katyayani Kanyakumari', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza4_fbcc17f4.png') },
          { t: '೫. ಶ್ರೀ ದೇವೀ ಗಾಯತ್ರೀ — ಇಷ್ಟ ಕಾಮ್ಯಾರ್ಥ ಜ್ಞಾನವೈರಾಗ್ಯ ಶಕ್ತಿ', e: '5. Devi Gayatri — Ishta Kamyartha & Jnana-Vairagya', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza5_07d6813a.png') },
          { t: '೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ — ವಿಷ್ಣುಪತ್ನೀ ಮಹಾಲಕ್ಷ್ಮಿ', e: '6. Mahalakshmi Gayatri — Vishnupatni Lakshmi', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza6_fd3f90ed.png') },
          { t: '೭. ಶ್ರೀ ನಾರಾಯಣ ಗಾಯತ್ರೀ — ವಾಸುದೇವ ಮಹಾವಿಷ್ಣು', e: '7. Narayana Gayatri — Vasudeva Vishnu', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza7_05933b44.png') },
          { t: '೮. ಶ್ರೀ ಬ್ರಹ್ಮ ಗಾಯತ್ರೀ (೧) — ಸೃಷ್ಟಿಕರ್ತ ಚತುರ್ಮುಖ ಬ್ರಹ್ಮ', e: '8. Brahma Gayatri (1) — Creator Chaturmukha Brahma', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza8_ef22d574.png') },
          { t: '೯. ಶ್ರೀ ಬ್ರಹ್ಮ ಗಾಯತ್ರೀ (೨) — ವೇದಾತ್ಮನಃ ಹಿರಣ್ಯಗರ್ಭ', e: '9. Brahma Gayatri (2) — Veda-Atman Hiranyagarbha', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza9_87ee22d1.png') },
          { t: '೧೦. ಶ್ರೀ ಸರಸ್ವತೀ ಗಾಯತ್ರೀ (೧) — ವೀಣಾಧಾರಿಣೀ ವಿದ್ಯಾಪ್ರದಾಯಿನಿ', e: '10. Saraswati Gayatri (1) — Veenadharini Saraswati', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza10_a5afdbab.png') },
          { t: '೧೧. ಶ್ರೀ ಸರಸ್ವತೀ ಗಾಯತ್ರೀ (೨) — ವಾಗ್ದೇವೀ ಕಾಮರಾಜ ಸ್ವರೂಪಿಣಿ', e: '11. Saraswati Gayatri (2) — Vagdevi Saraswati', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza11_584f6c3e.png') },
          { t: '೧೨. ಶ್ರೀ ಚಂದ್ರ ಗಾಯತ್ರೀ — ಕ್ಷೀರಪುತ್ರ ಅಮೃತಮಯ ಚಂದ್ರದೇವ', e: '12. Chandra Gayatri — Nectar-Rayed Moon Deity', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza12_9bfa5d42.png') },
          { t: '೧೩. ಶ್ರೀ ಅಂಬಿಕಾ (ಪಾರ್ವತಿ) ಗಾಯತ್ರೀ — ಶಿವಪತ್ನೀ ಜಗನ್ಮಾತೆ ಪಾರ್ವತೀ', e: '13. Ambika (Parvati) Gayatri — Consort of Shiva', img: rImg('/assets/aistudio/Tab10_devatha_gayatri__stanza13_8d99990d.png') }
        ];
        const dg = dgList[idx] || dgList[idx % dgList.length];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${dg.t}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${dg.e}</span>
            </div>
            \${imgCardHtml(dg.img, dg.e, 'default', dg.t)}
          </div>
        \`;
      }
      if (mantraId === 'maha-mrityunjaya-stotra-markandeya') {
        if (idx === 26) {
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-4 py-2.5 bg-gradient-to-r from-[#9A3412] via-[#7C2D12] to-[#1C1410] border-b border-amber-400/30 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs sm:text-sm font-bold text-amber-200 font-serif-sacred">೨೭. ಓಂ ಶತಾಂಗಾಯರ್ ಮಂತ್ರಃ · ಶ್ರೀ ಮಹಾಭೈರವ ಮೃತ್ಯುಂಜಯ ವಿಶೇಷ ದರ್ಶನ</span>
                <span class="text-[11px] font-mono px-2.5 py-0.5 rounded bg-black/40 text-amber-300 font-bold">Shatangayar Mantra — 100-Year Longevity Shield</span>
              </div>
              \${imgCardHtml(rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza27_465071d0.png'), 'Shatangayar Mantra Maha-Bhairava Mrityunjaya', 'landscape', 'ಓಂ ಶತಾಂಗಾಯರ್ ಮಂತ್ರಃ')}
              <div class="p-3.5 bg-[#1C1613] border-t border-amber-500/30 text-center space-y-1">
                <div class="text-xs font-bold text-amber-300">ಓಂ ಹ್ರೀಂ ಕಾಲಭೈರವ ಮಮ ಸರ್ವಾರಿಷ್ಟ ನಿವಾರಯ ನಿವಾರಯ ಶತಾಂಗಾಯುಷ್ಯಂ ಕುರು ಕುರು ಸ್ವಾಹಾ ॥</div>
                <div class="text-[11px] text-stone-200">ಋಷಿ: ವಾಮದೇವ · ಛಂದಸ್ಸು: ಪಂಕ್ತಿಃ · ದೇವತೆ: ಸದಾಶಿವ ಮಹಾಭೈರವ ಮೃತ್ಯುಂಜಯ · ಫಲ: ಸರ್ವಾರಿಷ್ಟ ನಿವಾರಣೆ ಮತ್ತು ಶತಮಾನದ ಪೂರ್ಣಾಯುಷ್ಯ</div>
              </div>
            </div>
          \`;
        }
        const mrityunjayaStanzaMeta = [
          { titleKn: '೧. ಶ್ರೀ ಮೃತ್ಯುಂಜಯ ಮಂತ್ರ ಧ್ಯಾನ — ಓಂ ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ', titleEn: '1. Trayambaka Mantra Rishi & Devata Dhyana', attrKn: 'ಕಹೋಲ ಋಷಿಃ · ಶ್ರೀ ಮೃತ್ಯುಂಜಯ ಸದಾಶಿವೋ ದೇವತಾ · ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ ಸುಗಂಧಿಂ ಪುಷ್ಟಿವರ್ಧನಮ್ ಶ್ಲೋಕ ನ್ಯಾಸ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza1_2be5b89f.png') },
          { titleKn: '೨. ಅಮೃತ ಮೃತ್ಯುಂಜಯ ಧ್ಯಾನಂ — ಚಂದ್ರಾರ್ಕಾಗ್ನಿ ವಿಲೋಚನ ಅಮೃತಕಲಶ ಅಭಿಷೇಕ ಶಿವ', titleEn: '2. Amrita Mrityunjaya Dhyana — Pouring Nectar from Golden Kalashas', attrKn: 'ಅಂಭೋಜಯುಗ್ಮಾಸನಸ್ಥ · ಎರಡು ಕೈಗಳ ಚಿನ್ನದ ಕಲಶಗಳಿಂದ ತನ್ನ ಶಿರಸ್ಸಿಗೆ ಅಮೃತಾಭಿಷೇಕ ಮಾಡಿಕೊಳ್ಳುವ ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ ತ್ರಿನೇತ್ರ ಮೃತ್ಯುಂಜಯ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza2_b9887625.png') },
          { titleKn: '೩. ರುದ್ರಂ ಪಶುಪತಿಂ ಸ್ಥಾಣುಂ ನೀಲಕಂಠಮುಮಾಪತಿಮ್ — ಪ್ರಣಾಮ ಶ್ಲೋಕ', titleEn: '3. Rudra, Pashupati, Sthanu, Nilakantha & Umapati', attrKn: 'ದುಃಖನಿವಾರಕ ರುದ್ರ, ಜೀವರಕ್ಷಕ ಪಶುಪತಿ, ಅಚಲ ಸ್ಥಾಣು, ಹಾಲಾಹಲ ಧರಿಸಿದ ನೀಲಕಂಠ ಮತ್ತು ಉಮಾಪತಿ ಶಿರಸಾ ನಮಾಮಿ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza3_40c47e1c.png') },
          { titleKn: '೪. ಕಾಲಂ ಕಾಲೇನ ಸಂಭಕ್ಷ್ಯ — ಕಾಲಸಂಹಾರಕ ತ್ರೈಲೋಕ್ಯರಕ್ಷಕ ಸದಾಶಿವ', titleEn: '4. Kalasamhara Sadashiva — Devourer of Death & Protector of Three Worlds', attrKn: 'ತನ್ನ ಕಾಲಶಕ್ತಿಯಿಂದ ಮೃತ್ಯುವನ್ನೇ ನುಂಗಿ ಮೂರು ಲೋಕಗಳನ್ನು ರಕ್ಷಿಸುವ ಸದಾಶಿವ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza4_6439763d.png') },
          { titleKn: '೫. ಮಹಾದೇವಂ ಮಹಾತ್ಮಾನಂ — ವಿರೂಪಾಕ್ಷ ತ್ರಿಲೋಚನ ಪರಮೇಶ್ವರ', titleEn: '5. Mahadeva Virupaksha — Three-Eyed Omniscient Lord', attrKn: 'ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿಗಳೆಂಬ ಮೂರು ಕಣ್ಣುಗಳಿಂದ ಕಾಲಾತೀತ ತೇಜಸ್ಸು ಬೀರುವ ವಿರೂಪಾಕ್ಷ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza5_b20f3384.png') },
          { titleKn: '೬. ವಾಮದೇವಂ ಮಹಾದೇವಂ ಲೋಕನಾಥಂ ಜಗದ್ಗುರುಮ್', titleEn: '6. Vamadeva Jagadguru — Compassionate World-Teacher Freeing from Yama\\'s Noose', attrKn: 'ಕಾಲಪಾಶದ ಬಂಧನದಿಂದ ಭಕ್ತರನ್ನು ಬಿಡಿಸುವ ಕರುಣಾಮಯಿ ವಾಮದೇವ ಜಗದ್ಗುರು', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza6_118ebc48.png') },
          { titleKn: '೭. ಸಂಸಾರಾರ್ಣವ ನಿಸ್ತಾರಕ — ವೃಷಭಧ್ವಜ ಪಶುಪತಿ', titleEn: '7. Vrishabhadhwaja — Savior Across the Ocean of Samsara', attrKn: 'ಧರ್ಮಸ್ವರೂಪ ವೃಷಭಧ್ವಜನಾದ ಮತ್ತು ಪಾಪಗಳನ್ನು ದಹಿಸುವ ಮೃತ್ಯುಂಜಯ ಮಹಾದೇವ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza7_fc009cb8.png') },
          { titleKn: '೮. ಗಂಗಾಧರಂ ಮಹಾದೇವಂ ಸರ್ವಾಭರಣಭೂಷಿತಮ್', titleEn: '8. Gangadhara — Bearer of Celestial Ganga & Divine Ornaments', attrKn: 'ಜಟಾಮಂಡಲದಲ್ಲಿ ಪವಿತ್ರ ಗಂಗೆಯನ್ನು ಧರಿಸಿ ಸಕಲ ದೈವೀ ಆಭರಣಗಳಿಂದ ಶೋಭಿಸುವ ಶಂಕರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza8_0ffd7b36.png') },
          { titleKn: '೯. ಆನಂದಮಯ ಅಜರ-ಅಮರ ಪರಮಾತ್ಮ ಶಿವ', titleEn: '9. Immortal Self-Luminous Blissful Paramatma Shiva', attrKn: 'ಮುಪ್ಪು-ಮರಣಗಳಿಲ್ಲದ ಅಜರಾಮರ ಆತ್ಮಸ್ವರೂಪ ಪರಮೇಶ್ವರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza9_e22a9633.png') },
          { titleKn: '೧೦. ಇಂದುವಿಂಬ ಜಟಾಜೂಟಂ — ಚಂದ್ರಮೌಳಿ ತ್ರ್ಯಕ್ಷ ಮಹೇಶ್ವರ', titleEn: '10. Indubimba Jatajuta — Crescent Moon in Matted Locks', attrKn: 'ಜಟಾಜೂಟದಲ್ಲಿ ಅಮೃತಮಯ ಚಂದ್ರಬಿಂಬವನ್ನು ಧರಿಸಿದ ಮುಕ್ಕಣ್ಣ ಮಹೇಶ್ವರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza10_cc2ddc0f.png') },
          { titleKn: '೧೧. ಭಸ್ಮಾನುಲಿಪ್ತ ಸರ್ವಾಂಗಂ ನಾಗಾಭರಣ ಭೂಷಿತಮ್', titleEn: '11. Bhasmoddhulita & Nagabharana — Ash-Anointed & Serpent-Adorned', attrKn: 'ಸರ್ವಾಂಗದಲ್ಲಿ ವಿಭೂತಿ ಭಸ್ಮ ಮತ್ತು ಸರ್ಪಗಳನ್ನೇ ಆಭರಣವಾಗಿ ಧರಿಸಿದ ಅಷ್ಟಮೂರ್ತಿ ಶಿವ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza11_a18dcfc7.png') },
          { titleKn: '೧೨. ಅಕ್ಷಮಾಲಾಧರಂ ರುದ್ರಂ — ಪರಶು-ಮೃಗ-ವರದ-ಅಭಯ ಹಸ್ತ ಮೃತ್ಯುಂಜಯ', titleEn: '12. Akshamaladhara Rudra — Holding Rudraksha, Axe, Deer & Abhaya', attrKn: 'ರುದ್ರಾಕ್ಷ ಮಾಲೆ, ಪರಶು, ಜಿಂಕೆ, ವರದ ಮತ್ತು ಅಭಯ ಮುದ್ರೆ ಧರಿಸಿದ ಮೃತ್ಯುಂಜಯ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza12_011e0e68.png') },
          { titleKn: '೧೩. ಅರ್ಧನಾರೀಶ್ವರಂ ದೇವಂ ಪಾರ್ವತೀಪ್ರಾಣನಾಯಕಮ್', titleEn: '13. Ardhanarishwara — Half-Shiva Half-Parvati Unity', attrKn: 'ಶಿವ-ಶಕ್ತಿಯರ ಅಭೇದ ಸ್ವರೂಪವಾದ ಅರ್ಧನಾರೀಶ್ವರ ಮತ್ತು ಪಾರ್ವತೀ ಪ್ರಾಣನಾಯಕ ಭವೇಶ್ವರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza13_9837f9bf.png') },
          { titleKn: '೧೪. ಪ್ರಳಯಾಗ್ನಿ ಸಮಪ್ರಭಂ — ಅಂಧಕಾಸುರ ಮರ್ದನ ಶಿವ', titleEn: '14. Pralayagni Samaprabha — Vanquisher of Andhakasura', attrKn: 'ಪ್ರಳಯಕಾಲದ ಅಗ್ನಿಯಂತೆ ತೇಜೋಮಯನಾದ ಅಂಧಕಾಸುರ ಸಂಹಾರಕ ಪರಮೇಶ್ವರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza14_8c888a94.png') },
          { titleKn: '೧೫. ವ್ಯೋಮಕೇಶಂ ವಿರೂಪಾಕ್ಷಂ ಚಂದ್ರಾರ್ಧಕೃತಶೇಖರಮ್', titleEn: '15. Vyomakesha Chandrashekhara — Sky-Locked & Trident-Bearing', attrKn: 'ಆಕಾಶವನ್ನೇ ಕೇಶರಾಶಿಯನ್ನಾಗಿ ಹೊಂದಿದ ವ್ಯೋಮಕೇಶ · ಶೂಲಪಾಣಿ ಪಿನಾಕಧಾರಿ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza15_a3da8f71.png') },
          { titleKn: '೧೬. ಶರಣಾಗತ ವತ್ಸಲಂ — ಭಕ್ತರಕ್ಷಕ ಆಶುತೋಷ ಮಹಾದೇವ', titleEn: '16. Sharanagata Vatsala — Compassionate Protector of Devotees', attrKn: 'ಮೃತ್ಯುಭಯದಿಂದ ನಡುಗಿ ಶರಣು ಬಂದ ಭಕ್ತರಿಗೆ ತಕ್ಷಣ ಅಭಯ ನೀಡುವ ಆಶುತೋಷ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza16_152c4188.png') },
          { titleKn: '೧೭. ಕೇಯೂರ-ಹಾರ-ಕಂಕಣ ಭೂಷಿತ ಸೌಮ್ಯ ಶಂಕರ', titleEn: '17. Gracious Shankara Adorned with Divine Armlets & Garlands', attrKn: 'ಕೇಯೂರ, ಹಾರ, ಕಂಕಣಗಳಿಂದ ಅಲಂಕೃತನಾದ ಸೌಮ್ಯ ವರದಾಯಕ ಶಂಕರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza17_cae9fcf4.png') },
          { titleKn: '೧೮. ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ಇಂದ್ರಾದಿ ಸಕಲ ದೇವವಂದಿತ ಮೃತ್ಯುಂಜಯ', titleEn: '18. Supreme Lord Revered by Brahma, Vishnu & Indra', attrKn: 'ಬ್ರಹ್ಮ, ವಿಷ್ಣು, ಇಂದ್ರಾದಿ ದೇವತೆಗಳಿಂದ ವಂದಿಸಲ್ಪಡುವ ಸರ್ವೇಶ್ವರ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza18_95f79b3a.png') },
          { titleKn: '೧೯. ತ್ರಿಗುಣಾತೀತ ನಿರ್ಗುಣ ಪರಬ್ರಹ್ಮ ಸದಾಶಿವ', titleEn: '19. Trigunatita Nirguna Parabrahma Sadashiva', attrKn: 'ಸತ್ತ್ವ-ರಜಸ್ಸು-ತಮಸ್ಸುಗಳನ್ನು ಮೀರಿದ ಓಂಕಾರ ಸ್ವರೂಪ ಪರಬ್ರಹ್ಮ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza19_582879a1.png') },
          { titleKn: '೨೦. ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ-ವಾಯು-ಆಕಾಶ ಅಷ್ಟಮೂರ್ತಿ ವಿಶ್ವರೂಪ ಶಿವ', titleEn: '20. Ashtamurti Vishwarupa Shiva Pervading the Cosmos', attrKn: 'ಸೂರ್ಯ, ಚಂದ್ರ, ಅಗ್ನಿ, ವಾಯು, ಜಲ, ಭೂಮಿ, ಆಕಾಶ ಮತ್ತು ಆತ್ಮಸ್ವರೂಪ ಅಷ್ಟಮೂರ್ತಿ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza20_facd52be.png') },
          { titleKn: '೨೧. ಶೂಲಪಾಣಿಂ ಪಿನಾಕಿನಂ — ಸರ್ವರೋಗ ಮತ್ತು ಅಪಮೃತ್ಯು ನಿವಾರಕ', titleEn: '21. Shulapani Pinakin — Healer of All Ailments & Untimely Death', attrKn: 'ತ್ರಿಶೂಲ ಮತ್ತು ಪಿನಾಕ ಧನುಸ್ಸು ಧರಿಸಿ ಭಕ್ತರ ಸಕಲ ರೋಗ ಹಾಗೂ ಅಪಮೃತ್ಯು ನಾಶಪಡಿಸುವ ಶಿವ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza21_f5d9a60c.png') },
          { titleKn: '೨೨. ಕೈಲಾಸ ಗಿರಿನಿವಾಸೀ — ಪ್ರಮಥಗಣ ನಾಯಕ ನಂದಿವಾಹನ', titleEn: '22. Lord of Mount Kailasha & Leader of Pramatha Ganas', attrKn: 'ಕೈಲಾಸ ಪರ್ವತದಲ್ಲಿ ಪಾರ್ವತೀ ಸಮೇತನಾಗಿ ವಿರಾಜಿಸುವ ಪ್ರಮಥಗಣಾಧಿಪತಿ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza22_11ac3e4e.png') },
          { titleKn: '೨೩. ತಾಪತ್ರಯ ನಿವಾರಕ — ವೈದ್ಯನಾಥ ಭವರೋಗ ಹರ', titleEn: '23. Vaidyanatha — Remover of Threefold Afflictions', attrKn: 'ಆಧ್ಯಾತ್ಮಿಕ, ಆದಿಭೌತಿಕ ಮತ್ತು ಆದಿದೈವಿಕ ತಾಪತ್ರಯಗಳನ್ನು ಕಳೆಯುವ ಭವರೋಗ ವೈದ್ಯ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza23_f3e03562.png') },
          { titleKn: '೨೪. ಮಾರ್ಕಂಡೇಯ ಮಹರ್ಷಿ ಪ್ರಾಣರಕ್ಷಕ ಮೃತ್ಯುಂಜಯ ದರ್ಶನ', titleEn: '24. Savior of Young Sage Markandeya Embracing the Shiva Linga', attrKn: 'ಶಿವಲಿಂಗವನ್ನು ಅಪ್ಪಿಕೊಂಡ ಭಕ್ತ ಮಾರ್ಕಂಡೇಯನನ್ನು ಯಮಪಾಶದಿಂದ ರಕ್ಷಿಸಿ ಚಿರಂಜೀವಿಯನ್ನಾಗಿ ಮಾಡಿದ ಮೃತ್ಯುಂಜಯ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza24_6568a181.png') },
          { titleKn: '೨೫. ಮೃತ್ಯುಂಜಯ ಸ್ತೋತ್ರ ಪಠಣ ಫಲಶ್ರುತಿ — ದೀರ್ಘಾಯುಷ್ಯ ಮತ್ತು ಆರೋಗ್ಯ', titleEn: '25. Phalashruti — Longevity, Health & Freedom from Fear of Death', attrKn: 'ಮಾರ್ಕಂಡೇಯ ವಿರಚಿತ ಮೃತ್ಯುಂಜಯ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಅಪಮೃತ್ಯು ಭಯ ನಿವಾರಣೆ ಮತ್ತು ಪೂರ್ಣಾಯುಷ್ಯ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza25_5e3a767d.png') },
          { titleKn: '೨೬. ಶ್ರೀ ಸಾಂಬ ಸದಾಶಿವಾಯ ನಮಃ — ಮಂಗಳ ಸಮರ್ಪಣೆ', titleEn: '26. Sri Samba Sadashivaya Namah — Auspicious Dedication', attrKn: 'ಉಮಾಮಹೇಶ್ವರ ಶ್ರೀ ಸಾಂಬ ಸದಾಶಿವನ ಪಾದಾರವಿಂದಗಳಿಗೆ ಭಕ್ತಿಯ ಸಮರ್ಪಣೆ', img: rImg('/assets/aistudio/Tab19_Mahamrutyunjaya_Stanza26_a12b63c8.png') }
        ];
        const mr = mrityunjayaStanzaMeta[idx] || mrityunjayaStanzaMeta[0];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${mr.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${mr.titleEn}</span>
            </div>
            \${imgCardHtml(mr.img, mr.titleEn, 'default', mr.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200/95 font-medium leading-snug">\${mr.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'ashtabhairava-namavali') {
        if (idx === 9) {
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">೧೦. ಶ್ರೀ ಕಾಲಭೈರವ (ಕಾಲಕಾಲ-ಕಾಲಾತೀತ) ಗಾಯತ್ರೀ ಮಂತ್ರ ದರ್ಶನ</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Sri Kalabhairava Gayatri</span>
              </div>
              \${imgCardHtml(KALABHAIRAVA_ASTAKAM_PORTRAITS[0] || ASHTABHAIRAVA_STANZA_VISUALS[7].img, 'Sri Kalabhairava Gayatri', 'default', 'ಶ್ರೀ ಕಾಲಭೈರವ ಗಾಯತ್ರೀ')}
              <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
                <div class="text-[11px] text-amber-200 leading-snug">ಓಂ ಕಾಲಕಾಲಾಯ ವಿದ್ಮಹೇ ಕಾಲಾತೀತಾಯ ಧೀಮಹಿ ತನ್ನೋ ಕಾಲಭೈರವಃ ಪ್ರಚೋದಯಾತ್ — ಗ್ರಹ-ಕಾಲ ದೋಷ ನಿವಾರಕ ಮಹಾಭೈರವ</div>
              </div>
            </div>
          \`;
        }
        const b = ASHTABHAIRAVA_STANZA_VISUALS[idx] || ASHTABHAIRAVA_STANZA_VISUALS[0];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${b.nameKn} (\${b.nameSa})</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${b.directionKn} · \${b.nameEn}</span>
            </div>
            \${imgCardHtml(b.img, b.nameEn, 'default', b.nameKn)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <div class="text-xs font-semibold text-amber-200">\${b.mantraKn}</div>
              <div class="text-[11px] text-stone-300">\${b.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-devi-khadgamala-stotram') {
        const av = KHADGAMALA_STANZA_VISUALS[idx] || KHADGAMALA_STANZA_VISUALS[KHADGAMALA_STANZA_VISUALS.length - 1];
        return \`
          <div class="visual-card-scope w-full bg-[#1C1410] border-b border-amber-500/35 text-white overflow-hidden">
            <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">\${av.titleKn}</span>
              <span class="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${av.titleEn}</span>
            </div>
            \${imgCardHtml(av.img, av.titleEn, 'landscape', av.titleKn)}
            <div class="p-3 sm:px-4 bg-[#16100C] border-t border-amber-500/25 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div class="md:col-span-3 flex flex-col items-center justify-center space-y-1.5">
                <div class="text-[10px] font-bold text-amber-300 text-center font-serif-sacred">
                  ಶ್ರೀಚಕ್ರ \${av.avaranaNum ? '(ಆವರಣ #' + av.avaranaNum + ')' : '(ನವಾವರಣ)'}
                </div>
                \${animCardHtml(renderSriChakraSvg(av.avaranaNum || 0), av.titleKn + ' · ಶ್ರೀಚಕ್ರ ಯಂತ್ರ', av.chakreshwariKn + ' · ' + av.yoginiKn, av.img, 'w-full max-w-[140px] mx-auto rounded-lg p-1.5 bg-[#0D0907]/70 border border-amber-500/25')}
                \${av.mudraShaktiKn ? \`<div class="text-[9px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-500/30 text-center">\${av.mudraShaktiKn}</div>\` : ''}
              </div>
              <div class="md:col-span-9 space-y-1.5">
                <div class="flex flex-wrap items-baseline justify-between gap-1.5 border-b border-amber-500/20 pb-1">
                  <div class="text-xs font-bold text-amber-300 font-serif-sacred">\${av.chakreshwariKn}</div>
                  <div class="text-[11px] font-semibold text-amber-200">\${av.yoginiKn}</div>
                </div>
                <p class="text-[11px] text-stone-300 leading-snug">\${av.devisSummaryKn}</p>
                \${Array.isArray(av.allDevisListKn) ? \`
                  <div class="space-y-1 pt-1">
                    \${av.allDevisListKn.map(line => \`<div class="text-[11px] text-stone-100 bg-black/25 px-2.5 py-1 rounded border border-amber-500/20 leading-relaxed font-serif-sacred">\${line}</div>\`).join('')}
                  </div>
                \` : ''}
              </div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-ashtalakshmi-stotram') {
        const d = ASHTALAKSHMI_STANZA_LIST[idx] || ASHTALAKSHMI_STANZA_LIST[0];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            \${imgCardHtml(d.img, d.nameEn, 'default', d.nameKn)}
            <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-0.5 text-center">
              <div class="text-xs font-bold text-amber-300 font-serif-sacred">\${d.nameKn} · \${d.nameEn}</div>
              <div class="text-[11px] text-stone-300">\${d.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-mahalakshmyashtakam') {
        const d = MAHALAKSHMYASHTAKAM_STANZA_LIST[idx] || MAHALAKSHMYASHTAKAM_STANZA_LIST[0];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            \${imgCardHtml(d.img, d.nameEn, 'default', d.nameKn)}
            <div class="p-3 bg-[#1C1613] border-t border-amber-500/20 space-y-0.5 text-center">
              <div class="text-xs font-bold text-amber-300 font-serif-sacred">\${d.nameKn} · \${d.nameEn}</div>
              <div class="text-[11px] text-stone-300">\${d.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'swarnagouri-mahagouri-stotras') {
        if (idx === 3) {
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-3.5 py-2.5 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ ೧೬ ದಿವ್ಯ ಸ್ವರೂಪಗಳು — Shodasha Nama 16 Unique Forms</span>
                <span class="text-[10px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">16 Swarna Gouri Portraits · Click to 4K Zoom</span>
              </div>
              <div class="hcmm-grid-16 bg-[#140E0B]">
                \${SWARNAGOURI_SHODASHA_16.map(item => \`
                  <div class="rounded-lg overflow-hidden border border-amber-500/30 bg-[#1C1613] flex flex-col justify-between">
                    \${imgCardHtml(item.img, item.nameEn, 'compactGrid', item.nameKn + ' · ' + item.meaningKn)}
                    <div class="px-2 py-1.5 border-t border-amber-500/20 bg-[#211814]">
                      <div class="text-[11px] font-bold text-amber-300 font-serif-sacred truncate">\${item.nameKn}</div>
                      <div class="text-[10px] text-stone-300 truncate">\${item.meaningKn}</div>
                    </div>
                  </div>
                \`).join('')}
              </div>
              <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25 text-[11px] text-amber-200 leading-snug">
                ಗೌರೀ, ಕಾಮಾಕ್ಷೀ, ಉಮಾ, ಶಿವಾ, ಪಾರ್ವತೀ, ಚಂಡಿಕಾ, ಅಂಬಿಕಾ, ಲಲಿತಾ, ಭವಾನೀ, ಸರ್ವಾಣೀ, ಕಾತ್ಯಾಯನೀ, ಜಗನ್ಮಯೀ, ಮೃಡಾನೀ, ಹೈಮವತೀ, ಶೈಲಜಾ ಹಾಗೂ ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ — ೧೬ ವಿಭಿನ್ನ ದಿವ್ಯ ಸ್ವರೂಪಗಳ ದರ್ಶನ
              </div>
            </div>
          \`;
        }
        const d = SWARNAGOURI_STANZA_LIST[idx] || SWARNAGOURI_STANZA_LIST[0];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${d.nameKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${d.nameEn}</span>
            </div>
            \${imgCardHtml(d.img, d.nameEn, 'default', d.nameKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-xs text-amber-200/95 font-medium">\${d.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sankatanashana-ganesha-stotram') {
        if (idx === 0) {
          const g = DWADASHA_GANESHA_STANZA_VISUALS[9];
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ಲೋಕ #೧ · ಗೌರೀಪುತ್ರ ಶ್ರೀ ವಿನಾಯಕ ನಮನ</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Gauriputra Sri Vinayaka</span>
              </div>
              \${imgCardHtml(g.img, g.nameEn, 'default', g.nameKn)}
              <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
                <div class="text-xs text-amber-200">\${g.attrKn}</div>
              </div>
            </div>
          \`;
        }
        if (idx >= 1 && idx <= 3) {
          const startIdx = (idx - 1) * 4;
          const group = DWADASHA_GANESHA_STANZA_VISUALS.slice(startIdx, startIdx + 4);
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ಲೋಕ #\${idx + 1} · ದ್ವಾದಶ ಗಣಪತಿ ನಾಮಗಳು (\${startIdx + 1}–\${startIdx + 4})</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Dwadasha Ganesha \${startIdx + 1}–\${startIdx + 4}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 bg-[#140E0B]">
                \${group.map(g => \`
                  <div class="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col">
                    <div class="px-2.5 py-1.5 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
                      <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${g.nameKn}</span>
                    </div>
                    \${imgCardHtml(g.img, g.nameEn, 'compactGrid', g.nameKn)}
                    <div class="p-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
                      <div class="text-[11px] font-semibold text-amber-200">\${g.mantraLineKn}</div>
                      <div class="text-[10px] text-stone-300">\${g.attrKn}</div>
                    </div>
                  </div>
                \`).join('')}
              </div>
            </div>
          \`;
        }
        if (idx === 8 || idx === 9) {
          const compositeImg = idx === 8 ? IMG_GANESHA_1_TO_6 : IMG_GANESHA_7_TO_12;
          const titleKn = idx === 8 ? 'ಗಣಪತಿ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ (ಶ್ಲೋಕ #೧)' : 'ಗಣಪತಿ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ (ಶ್ಲೋಕ #೨)';
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${titleKn}</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Ganapathi Shodashanama</span>
              </div>
              \${imgCardHtml(compositeImg || (DEITY_VISUALS.ganesha).imageUrl, titleKn, 'default', titleKn)}
            </div>
          \`;
        }
        if (idx >= 10) {
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ದ್ವಾದಶ ಮತ್ತು ಷೋಡಶ ಗಣಪತಿ ಸಮಗ್ರ ದರ್ಶನ</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">12 Dwadasha Ganesha Forms</span>
              </div>
              \${imgCardHtml(IMG_GANESHA_1_TO_6 || (DEITY_VISUALS.ganesha).imageUrl, '12 Dwadasha Ganesha Forms', 'default', 'ದ್ವಾದಶ ಗಣಪತಿ')}
            </div>
          \`;
        }
        const g = DWADASHA_GANESHA_STANZA_VISUALS[idx] || DWADASHA_GANESHA_STANZA_VISUALS[0];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${g.nameKn} · ಶ್ಲೋಕ #\${idx + 1}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${g.nameEn}</span>
            </div>
            \${imgCardHtml(g.img, g.nameEn, 'default', g.nameKn)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <div class="text-xs text-amber-200">\${g.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'ganapathi-vimala-kamala-varnam') {
        const g = DWADASHA_GANESHA_STANZA_VISUALS[11];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ವಿಮಲ ಕಮಲ ವರ್ಣಂ ಪೂರ್ಣ ಲಕ್ಷ್ಮೀ ಪ್ರಸನ್ನಂ ಮಹಾಗಣಪತಿ</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Vimala Kamala Varnam Ganapathi</span>
            </div>
            \${imgCardHtml(g.img, g.nameEn, 'default', g.nameKn)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <div class="text-xs text-amber-200">\${g.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'nyasa-avahana-mantra') {
        const nyasaList = [
          { t: '೧. ಅ. ದಿಗ್ನ್ಯಾಸಃ — ಪೂರ್ವಾಭಿಮುಖವಾಗಿ ದಶದಿಕ್ಕುಗಳ ದಿಗ್ನ್ಯಾಸ ಮಂಡಲ', e: '1. Dignyasa — Sealing 10 Directions (Facing East)', img: NYASA_PORTRAITS[0] },
          { t: '೨. ಆ. ಋಷ್ಯಾದಿ ನ್ಯಾಸಃ — ತ್ರಿಪುರಾಂತಕ ಋಷಿ · ಶ್ರೀ ದುರ್ಗೀ ದೇವತಾ', e: '2. Rishyadi Nyasa — Sage, Metre & Presiding Deity', img: NYASA_PORTRAITS[1] },
          { t: '೩. ಇ. ಕರ ನ್ಯಾಸಃ — ಹೆಬ್ಬೆರಳಿನಿಂದ ತೋರುಬೆರಳು ಹಾಗೂ ಎಲ್ಲಾ ಬೆರಳುಗಳ ಸ್ಪರ್ಶ', e: '3. Kara Nyasa — Thumb & Fingers Bija Consecration', img: NYASA_PORTRAITS[2] },
          { t: '೪. ಈ. ಅಂಗ ನ್ಯಾಸಃ — ದೇಹದ ೬ ಶಕ್ತಿಕೇಂದ್ರಗಳ ಪ್ರಜ್ವಲನ ಮತ್ತು ದಿಗ್ಬಂಧ', e: '4. Anga Nyasa — Glowing Power Points & Armor', img: NYASA_PORTRAITS[3] },
          { t: '೫. ಉ. ಆವಾಹನ ಮಂತ್ರಃ — ಪೂಜಾಪೀಠ ಮತ್ತು ಕಲಶದಲ್ಲಿ ದೇವರ ಸ್ವಾಗತ', e: '5. Avahana Mantra — Welcoming the God to Altar', img: NYASA_PORTRAITS[4] }
        ];
        const ny = nyasaList[idx] || nyasaList[idx % nyasaList.length];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${ny.t}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${ny.e}</span>
            </div>
            \${imgCardHtml(ny.img, ny.e, 'default', ny.t)}
          </div>
        \`;
      }
      if (mantraId === 'tridevi-mantra') {
        if (idx === 4 || idx === 5) {
          const tn = TRAILOKYANAYAKI_STANZA_VISUALS[(idx - 4) % TRAILOKYANAYAKI_STANZA_VISUALS.length];
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${tn.nameKn}</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${tn.nameEn}</span>
              </div>
              \${imgCardHtml(tn.img, tn.nameEn, 'default', tn.nameKn)}
              <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
                <div class="text-xs font-semibold text-amber-200">\${tn.mantraKn}</div>
                <div class="text-[11px] text-stone-300">\${tn.attrKn}</div>
              </div>
            </div>
          \`;
        }
        if (idx === 6) {
          const smImg = TRIDEVI_SHIVA_SHAKTI_IMG || SWARNAGOURI_SHODASHANAMA_PORTRAITS.KAMAKSHI || IMG_DEVI;
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಶಿವೇ ಸರ್ವಾರ್ಥ ಸಾಧಿಕೇ — ನಾರಾಯಣೀ ನಮೋಸ್ತುತೇ</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Sarvamangala Mangalye</span>
              </div>
              \${imgCardHtml(smImg, 'Sarvamangala Mangalye', 'default', 'ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ')}
              <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
                <div class="text-[11px] text-stone-300">ಶರಣ್ಯೇ ತ್ರಯಂಬಕೇ ಗೌರೀ ನಾರಾಯಣೀ ನಮೋಸ್ತುತೇ — ಶಿವ-ಶಕ್ತಿ ಸಮರ್ಪಣ ಮಂತ್ರ</div>
              </div>
            </div>
          \`;
        }
        const td = TRIDEVI_STANZA_VISUALS[idx % TRIDEVI_STANZA_VISUALS.length];
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${td.nameKn} (\${td.nameSa})</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${td.nameEn}</span>
            </div>
            \${imgCardHtml(td.img, td.nameEn, 'default', td.nameKn)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/20 text-center">
              <div class="text-xs font-semibold text-amber-200">\${td.mantraKn}</div>
              <div class="text-[11px] text-stone-300">\${td.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'trimurti-sarvabhuteshu-stotram') {
        const trimurtiStanzaList = [
          {
            nameKn: '೧. ಬ್ರಹ್ಮ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಚತುರ್ಮುಖ ಶ್ರೀ ಬ್ರಹ್ಮದೇವ',
            nameEn: '1. Ya Devi Sarvabhuteshu Brahma Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಸೃಷ್ಟಿಕರ್ತ ಚತುರ್ಮುಖ ಬ್ರಹ್ಮಸ್ವರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮ ಚೈತನ್ಯ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza1_4868a49b.png')
          },
          {
            nameKn: '೨. ಸರಸ್ವತೀ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಶ್ವೇತಪದ್ಮಾಸೀನಾ ವೀಣಾಧಾರಿಣೀ ಸರಸ್ವತಿ',
            nameEn: '2. Ya Devi Sarvabhuteshu Saraswati Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ವಾಕ್, ವಿದ್ಯಾ ಮತ್ತು ಜ್ಞಾನದಾಯಿನಿ ಸರಸ್ವತಿ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ದೇವಿ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza2_68e19c73.png')
          },
          {
            nameKn: '೩. ವಿಷ್ಣು ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಶಂಖ-ಚಕ್ರ-ಗದಾಧಾರಿ ಶ್ರೀ ಮಹಾವಿಷ್ಣು',
            nameEn: '3. Ya Devi Sarvabhuteshu Vishnu Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಜಗತ್ಪಾಲಕ ನಾರಾಯಣ ಮಹಾವಿಷ್ಣು ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮಾತ್ಮ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza3_c82f97b8.png')
          },
          {
            nameKn: '೪. ಲಕ್ಷ್ಮೀ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಕಮಲಾಸೀನಾ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ',
            nameEn: '4. Ya Devi Sarvabhuteshu Lakshmi Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಸಂಪತ್ತು, ಶ್ರೀಮಂತಿಕೆ ಮತ್ತು ಸೌಭಾಗ್ಯ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಲಕ್ಷ್ಮೀದೇವಿ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza4_a5630d53.png')
          },
          {
            nameKn: '೫. ಶಿವ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಮಂಗಳಕರ ಶ್ರೀ ಪರಮಶಿವ ಮಹಾದೇವ',
            nameEn: '5. Ya Devi Sarvabhuteshu Shiva Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಕಲ್ಯಾಣಮಯ ಶಿವ-ಸದಾಶಿವ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಪರಮೇಶ್ವರ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza5_736c8d6a.png')
          },
          {
            nameKn: '೬. ಶಕ್ತಿ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಸಿಂಹವಾಹಿನೀ ಆದಿಪರಾಶಕ್ತಿ ದೇವಿ',
            nameEn: '6. Ya Devi Sarvabhuteshu Shakti Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಚೈತನ್ಯಮಯ ಮೂಲ ಆದಿಶಕ್ತಿ (ದುರ್ಗಾ-ಪಾರ್ವತೀ) ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಜಗನ್ಮಾತೆ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza6_ea2c332c.png')
          },
          {
            nameKn: '೭. ದೇಹ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ಆತ್ಮ-ಚಕ್ರ ಮಂದಿರವಾಸಿನೀ ಜಗನ್ಮಾತೆ',
            nameEn: '7. Ya Devi Sarvabhuteshu Deha Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಪವಿತ್ರ ದೇಹ ಮಂದಿರ ಮತ್ತು ಕುಂಡಲಿನೀ ಚೈತನ್ಯ ರೂಪದಿಂದ ನೆಲೆಸಿರುವ ದೇವಿ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza7_3e14cf3d.png')
          },
          {
            nameKn: '೮. ಪ್ರಕೃತಿ ರೂಪೇಣ ಸಂಸ್ಥಿತಾ — ವಿಶ್ವಮಯೀ ಮೂಲಪ್ರಕೃತಿ ಸ್ವರೂಪಿಣೀ ದೇವಿ',
            nameEn: '8. Ya Devi Sarvabhuteshu Prakriti Rupena Samsthita',
            attrKn: 'ಸಮಸ್ತ ಜೀವರಾಶಿಗಳಲ್ಲಿ ಪಂಚಭೂತ ಮತ್ತು ವಿಶ್ವಪ್ರಕೃತಿ ಸ್ವರೂಪದಿಂದ ನೆಲೆಸಿರುವ ಜಗದಂಬೆ',
            img: rImg('/assets/aistudio/Tab18_Trimurti_Stanza8_c7947867.png')
          }
        ];
        const tm = trimurtiStanzaList[idx] || trimurtiStanzaList[idx % trimurtiStanzaList.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${tm.nameKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${tm.nameEn}</span>
            </div>
            \${imgCardHtml(tm.img, tm.nameEn, 'default', tm.nameKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-xs text-amber-200">\${tm.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sankalpa-mantra') {
        if (idx === 0) {
          const st = SANKALPA_GEO_STAGES_JS[sankalpaGeoStageIdx] || SANKALPA_GEO_STAGES_JS[0];
          const heroJambu = SANKALPA_JAMBUDWEEPA_HERO_IMG || (DEITY_VISUALS.ganesha).imageUrl;
          const riversDakshin = SANKALPA_BHARATA_RIVERS_IMG || heroJambu;
          const disp = sankalpaGeoMapMode === 'bharata' ? riversDakshin : heroJambu;
          const pillsHtml = SANKALPA_GEO_STAGES_JS.map((item, sIdx) => {
            const act = sIdx === sankalpaGeoStageIdx;
            return \`<button id="sankalpaStageBtn_\${sIdx}" type="button" onclick="setSankalpaGeoStage(\${sIdx}, null)" class="px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer \${act ? 'bg-[#9A3412] text-amber-100 border-amber-400 shadow-xs' : 'bg-[#1C1410] text-stone-300 border-amber-500/25 hover:border-amber-400/60'}">\${sIdx + 1}. \${item.phraseKn}</button>\`;
          }).join('');
          return \`
            <div id="sankalpaGeoHost" class="visual-card-scope w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಜಂಬೂದ್ವೀಪ · ಭರತವರ್ಷ · ದಂಡಕಾರಣ್ಯ · ದಕ್ಷಿಣಾಪಥ — ವೈದಿಕ ಭೂಗೋಳ ದರ್ಶನ</span>
                <button id="sankalpaGeoReciteBtn" type="button" onclick="speakSankalpaGeoOnly()" class="px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer \${sankalpaGeoReciting ? 'bg-emerald-700 text-white' : 'bg-[#9A3412] hover:bg-[#7C2D12] text-amber-100'}">\${sankalpaGeoReciting ? '⏹ ನಿಲ್ಲಿಸಿ' : '🔊 ಭೂಗೋಳ ಪಠಣ (Recite & Highlight)'}</button>
              </div>
              <div class="relative bg-[#140E0B] p-1.5 sm:p-2">
                <div class="img-card-wrap relative w-full aspect-video rounded-lg overflow-hidden border border-amber-500/30">
                  <img id="sankalpaGeoMainImg" src="\${escAttr(disp)}" alt="Jambudweepa Bharata Varsha Dandakaranya Dakshinapatha Sacred Vedic Geography" data-src="\${escAttr(disp)}" data-title="\${escAttr('ಜಂಬೂದ್ವೀಪ · ' + st.phraseKn + ' (' + st.labelEn + ')')}" data-sub="\${escAttr(st.descKn)}" onclick="openSankalpaGeoZoom(event)" loading="eager" decoding="async" style="image-rendering:high-quality;" title="16:9 4K ದರ್ಶನಕ್ಕೆ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Enlarge to 16:9 Screen Size)" class="w-full h-full object-contain cursor-zoom-in block" />
                  <div id="sankalpaGeoSvgOverlay" class="pointer-events-none">\${buildSankalpaGeoSvgInner(sankalpaGeoStageIdx, disp, false)}</div>
                  <div class="absolute top-2 right-2 flex items-center gap-1 z-10">
                    <button type="button" onclick="openSankalpaGeoZoom(event)" title="Enlarge to 16:9 Screen Size" class="px-2 py-1 rounded-md border text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer bg-black/75 hover:bg-black text-amber-200 border-amber-500/40">🔍 Zoom</button>
                    <button type="button" onclick="downloadHighResImg(document.getElementById('sankalpaGeoMainImg')?.getAttribute('src'), 'sankalpa-vedic-geography')" title="Download 4K UHD 16:9 PNG" class="px-2 py-1 rounded-md bg-black/75 hover:bg-[#9A3412] text-amber-200 hover:text-white border border-amber-500/40 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer">⬇ 4K</button>
                  </div>
                </div>
              </div>
              <div class="px-3 py-2 bg-[#120C09] border-t border-amber-500/20 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <div class="flex flex-wrap items-center gap-1">\${pillsHtml}</div>
                  <div class="flex items-center gap-1">
                    <button id="sankalpaModeJambuBtn" type="button" onclick="setSankalpaGeoStage(0, 'jambudweepa')" class="px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer \${disp === heroJambu ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-amber-200'}">ಜಂಬೂದ್ವೀಪ</button>
                    <button id="sankalpaModeBharataBtn" type="button" onclick="setSankalpaGeoStage(sankalpaGeoStageIdx === 0 ? 1 : sankalpaGeoStageIdx, 'bharata')" class="px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer \${disp === riversDakshin ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-amber-200'}">ಭರತವರ್ಷ-ನದಿಗಳು</button>
                  </div>
                </div>
                <div id="sankalpaGeoDesc" class="text-[11px] text-amber-200 leading-snug"><span class="font-bold text-amber-300">\${st.phraseKn}:</span> \${st.descKn}</div>
              </div>
            </div>
          \`;
        }
        const kalaImg = SANKALPA_KALACHAKRA_PUJA_IMG || SANKALPA_JAMBUDWEEPA_HERO_IMG || (DEITY_VISUALS.ganesha).imageUrl;
        const rashiSpokes = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => {
          const rad = (deg * Math.PI) / 180;
          const x1 = (160 + Math.cos(rad) * 26).toFixed(1);
          const y1 = (82 + Math.sin(rad) * 26).toFixed(1);
          const x2 = (160 + Math.cos(rad) * 58).toFixed(1);
          const y2 = (82 + Math.sin(rad) * 58).toFixed(1);
          return \`<line x1="\${x1}" y1="\${y1}" x2="\${x2}" y2="\${y2}" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="1.1" /><circle cx="\${x2}" cy="\${y2}" r="3.4" fill="#FEF08A" />\`;
        }).join('');
        const kalaSvgHtml = \`
          <svg viewBox="0 0 320 175" class="w-full max-w-[330px] h-auto mx-auto block" role="img" aria-label="Animated Vedic Kalachakra Wheel with 12 Rashis and Central Sankalpa Flame">
            <defs>
              <radialGradient id="kalaCoreGradStandalone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.95" />
                <stop offset="55%" stop-color="#D97706" stop-opacity="0.45" />
                <stop offset="100%" stop-color="#7C2D12" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="82" r="68" fill="url(#kalaCoreGradStandalone)" class="animate-gayatri-sun" />
            <g>
              <animateTransform attributeName="transform" type="rotate" from="0 160 82" to="360 160 82" dur="18s" repeatCount="indefinite" />
              <circle cx="160" cy="82" r="58" fill="none" stroke="#F59E0B" stroke-opacity="0.6" stroke-width="1.3" />
              <circle cx="160" cy="82" r="42" fill="none" stroke="#FDE047" stroke-opacity="0.5" stroke-width="1.1" />
              \${rashiSpokes}
            </g>
            <circle cx="160" cy="82" r="24" fill="#9A3412" stroke="#FDE047" stroke-width="1.6" class="animate-bija-glow" />
            <text x="160" y="85.5" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="bold">ಕಾಲಚಕ್ರ</text>
            <text x="160" y="162" text-anchor="middle" fill="#FDE68A" font-size="8.5" font-weight="bold">ಸಂವತ್ಸರ · ಆಯನ · ಋತು · ಮಾಸ · ತಿಥಿ · ನಕ್ಷತ್ರ · ಗೋತ್ರ-ನಾಮ ಫಲಪ್ರಾಪ್ತಿ</text>
          </svg>
        \`;
        return \`
          <div class="visual-card-scope w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಪಂಚಾಂಗ ಕಾಲಚಕ್ರ ಮತ್ತು ಸ್ವಗೃಹ ಪೂಜಾ ಸಂಕಲ್ಪ</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Animated Kalachakra Wheel</span>
            </div>
            \${imgCardHtml(kalaImg, 'Vedic Kalachakra Wheel Blessing Home Puja Altar Swagrihe', 'default', 'ಶಾಲಿವಾಹನ ಶಕ ಕಾಲಚಕ್ರ · ಗೋತ್ರ-ನಾಮ ಸಂಕಲ್ಪ')}
            \${animCardHtml(kalaSvgHtml, 'ಪಂಚಾಂಗ ಕಾಲಚಕ್ರ · 12 Rashis Animated Wheel', 'Samvatsara · Ayana · Ritu · Masa · Tithi · Nakshatra · Gotra-Nama', kalaImg)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">ಪಂಚಾಂಗ ಕಾಲಗಣನೆ ಮತ್ತು ಗೋತ್ರ-ನಾಮ ಸ್ಮರಣೆಯಿಂದ ಕುಟುಂಬ ಕ್ಷೇಮ-ಆರೋಗ್ಯ-ಐಶ್ವರ್ಯ ಸಂಕಲ್ಪ ಸಿದ್ಧಿ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'ishta-kamyartha-mantra') {
        const bijaImg = rImg('/assets/aistudio/Tab11_ishtakamarthya__Main_Image_f0aa30fa.png');
        const bijaNodes = [
          { sym: 'ಓಂ', ang: -90 }, { sym: 'ಹ್ರೀಂ', ang: -45 },
          { sym: 'ಶ್ರೀಂ', ang: 0 }, { sym: 'ಕ್ರೌಂ', ang: 45 },
          { sym: 'ಕ್ಷಿ', ang: 90 }, { sym: 'ಐಂ', ang: 135 },
          { sym: 'ಹ್ರಾಂ', ang: 180 }, { sym: 'ಹಂ', ang: 225 }
        ];
        const bijaSvgHtml = \`
          <svg viewBox="0 0 320 185" class="w-full max-w-[320px] h-auto mx-auto block" role="img" aria-label="Animated 8 Bija Mantra Pranava Jyoti Mandala">
            <defs>
              <radialGradient id="bijaCoreGradStandalone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.95" />
                <stop offset="55%" stop-color="#F59E0B" stop-opacity="0.55" />
                <stop offset="100%" stop-color="#7C2D12" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="92" r="76" fill="url(#bijaCoreGradStandalone)" class="animate-bija-glow" />
            <g>
              <animateTransform attributeName="transform" type="rotate" from="0 160 92" to="360 160 92" dur="18s" repeatCount="indefinite" />
              <circle cx="160" cy="92" r="64" fill="none" stroke="#F59E0B" stroke-opacity="0.55" stroke-width="1.3" />
              \${bijaNodes.map(b => {
                const rad = (b.ang * Math.PI) / 180;
                const x = (160 + Math.cos(rad) * 64).toFixed(1);
                const y = (92 + Math.sin(rad) * 64).toFixed(1);
                const yTxt = (parseFloat(y) + 3).toFixed(1);
                return \`<g><line x1="160" y1="92" x2="\${x}" y2="\${y}" stroke="#FBBF24" stroke-opacity="0.45" stroke-width="1.1" /><circle cx="\${x}" cy="\${y}" r="13" fill="#2A1810" stroke="#FBBF24" stroke-width="1.3" /><text x="\${x}" y="\${yTxt}" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="bold">\${b.sym}</text></g>\`;
              }).join('')}
            </g>
            <circle cx="160" cy="92" r="24" fill="#9A3412" stroke="#FDE047" stroke-width="1.8" />
            <text x="160" y="96" text-anchor="middle" fill="#FEF08A" font-size="14" font-weight="bold">ಪ್ರಣವ</text>
          </svg>
          <div class="text-[11px] text-amber-200/95 text-center leading-snug mt-1">'ಓಂ'ಕಾರವೇ ಪ್ರಣವ ಜ್ಯೋತಿ · 'ಹ್ರೀಂ'ಕಾರವೇ ಮಾಯಾ ಬೀಜ · 'ಶ್ರೀಂ'ಕಾರವೇ ಶಕ್ತಿಯ ಉಗಮ · 'ಕ್ರೌಂ'ಕಾರವೇ ಕೀಲಕ · 'ಕ್ಷಿ'ಕಾರದಿಂದ ಸದ್ಬುದ್ಧಿಯ ಉದಯ · 'ಐಂ ಹ್ರಾಂ ಹಂ'</div>
        \`;
        return \`
          <div class="visual-card-scope w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಸಿದ್ಧಿ ದರ್ಶನ (Animated 8-Bija Mandala)</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Pranava Jyoti Siddhi</span>
            </div>
            \${imgCardHtml(bijaImg, 'Ishta Kamyartha Pranava Jyoti', 'default', 'ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಸಿದ್ಧಿ ಮಂಡಲ')}
            \${animCardHtml(bijaSvgHtml, 'ಪ್ರಣವ ಜ್ಯೋತಿ ಅಷ್ಟ-ಬೀಜಾಕ್ಷರ ಮಂಡಲ (Animated 8-Bija Mandala)', 'ಓಂ · ಹ್ರೀಂ · ಶ್ರೀಂ · ಕ್ರೌಂ · ಕ್ಷಿ · ಐಂ · ಹ್ರಾಂ · ಹಂ', bijaImg, 'bg-[#120C09] border-t border-amber-500/20 px-3 py-2.5')}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-stone-300 text-center">ಆತ್ಮಜ್ಯೋತಿಯನ್ನು ಬೆಳಗಿಸಿ ಸಕಲ ಧರ್ಮಬದ್ಧ ಇಷ್ಟಕಾಮ್ಯಾರ್ಥಗಳನ್ನು ನೆರವೇರಿಸುವ ದಿವ್ಯ ಮಂತ್ರ ದರ್ಶನ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'gayatri-mantra-moola' || mantraId === 'gayatri-mantra') {
        const gayatriImg = GAYATRI_UNIVERSE_COSMOS_IMG || GAYATRI_STUTI_PORTRAITS[3];
        const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => {
          const r = (deg * Math.PI) / 180;
          return \`<line x1="\${(160 + Math.cos(r) * 26).toFixed(1)}" y1="\${(84 + Math.sin(r) * 26).toFixed(1)}" x2="\${(160 + Math.cos(r) * 76).toFixed(1)}" y2="\${(84 + Math.sin(r) * 76).toFixed(1)}" stroke="#FDE047" stroke-opacity="0.45" stroke-width="1.2" />\`;
        }).join('');
        const gayatriSvgHtml = \`
          <svg viewBox="0 0 320 175" class="w-full max-w-[320px] h-auto mx-auto block" role="img" aria-label="Animated Cosmic Gayatri Mantra Three Worlds and Savitur Radiance">
            <defs>
              <radialGradient id="savitrCoreStandalone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FEF08A" />
                <stop offset="45%" stop-color="#F59E0B" stop-opacity="0.85" />
                <stop offset="100%" stop-color="#7C2D12" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="84" r="74" fill="none" stroke="#FBBF24" stroke-opacity="0.38" stroke-width="1.2" class="animate-ring-pulse" />
            <circle cx="160" cy="84" r="54" fill="none" stroke="#FB923C" stroke-opacity="0.5" stroke-width="1.2" />
            <circle cx="160" cy="84" r="35" fill="none" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.2" />
            <g><animateTransform attributeName="transform" type="rotate" from="0 160 84" to="360 160 84" dur="16s" repeatCount="indefinite" />\${rays}</g>
            <circle cx="160" cy="84" r="24" fill="url(#savitrCoreStandalone)" class="animate-gayatri-sun"><animate attributeName="r" values="22;27;22" dur="2.8s" repeatCount="indefinite" /></circle>
            <text x="160" y="88" text-anchor="middle" fill="#FEF08A" font-size="13" font-weight="bold">ಓಂ · ತತ್</text>
            <text x="160" y="16" text-anchor="middle" fill="#FDE68A" font-size="8.5" font-weight="bold">ಸುವಃ (ಸ್ವರ್ಲೋಕ · ಆತ್ಮಪ್ರಕಾಶ)</text>
            <text x="52" y="87" text-anchor="middle" fill="#FDBA74" font-size="8.5" font-weight="bold">ಭುವಃ (ಪ್ರಾಣ)</text>
            <text x="268" y="87" text-anchor="middle" fill="#7DD3FC" font-size="8.5" font-weight="bold">ಭೂಃ (ಭೂಮಿ)</text>
            <text x="160" y="165" text-anchor="middle" fill="#FCD34D" font-size="9" font-weight="bold">ಧಿಯೋ ಯೋ ನಃ ಪ್ರಚೋದಯಾತ್ — ಸದ್ಬುದ್ಧಿ ಪ್ರಕಾಶ</text>
          </svg>
        \`;
        return \`
          <div class="visual-card-scope w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ · Cosmic Universe Gayatri Animation</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Rigveda 3.62.10 · Bhuh · Bhuvah · Suvah</span>
            </div>
            \${imgCardHtml(gayatriImg, 'Cosmic Universe Gayatri Savitur Radiance', 'default', 'ಶ್ರೀ ಗಾಯತ್ರೀ ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ')}
            \${animCardHtml(gayatriSvgHtml, 'ಸವಿತೃ ಬ್ರಹ್ಮಾಂಡ ದರ್ಶನ (Cosmic Gayatri 3-Worlds Animation)', 'ಭೂಃ · ಭುವಃ · ಸುವಃ — ಸದ್ಬುದ್ಧಿ ಪ್ರಕಾಶ', gayatriImg)}
            <div class="px-3.5 py-2 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">ಮೂರು ಲೋಕಗಳನ್ನು ಬೆಳಗುವ ಸವಿತೃ ತೇಜಸ್ಸು ನಮ್ಮೆಲ್ಲರ ಬುದ್ಧಿಯನ್ನು ಸನ್ಮಾರ್ಗದಲ್ಲಿ ಪ್ರೇರೇಪಿಸಲಿ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'saraswati-vandana-mantra') {
        const saraswatiFrames = [
          {
            titleKn: '೧. ಸರಸ್ವತಿ ನಮಸ್ತುಭ್ಯಂ ವರದೇ ಕಾಮರೂಪಿಣಿ — ವಿದ್ಯಾರಂಭ ಸಿದ್ಧಿ ದರ್ಶನ',
            titleEn: '1. Saraswati Namastubhyam · Vidyarambha',
            attrKn: 'ಶ್ವೇತಪದ್ಮಾಸೀನಳಾಗಿ ವೀಣೆ ಹಿಡಿದು ವಿದ್ಯಾರಂಭ ಮಾಡುವ ಭಕ್ತರಿಗೆ ಸಕಲ ಸಿದ್ಧಿ ಕರುಣಿಸುವ ತಾಯಿ ಶಾರದಾ ಸರಸ್ವತಿ',
            img: rImg('/assets/aistudio/tab09_saraswati_stanza1_64b209ca.png')
          },
          {
            titleKn: '೨. ಯಾ ಕುಂದೇಂದು ತುಷಾರಹಾರಧವಳಾ — ಶುಭ್ರವಸ್ತ್ರಾವೃತಾ ವೀಣಾವರದಂಡಮಂಡಿತಕರಾ',
            titleEn: '2. Ya Kundendu Tushara Hara Dhavala',
            attrKn: 'ಮಲ್ಲಿಗೆ, ಚಂದ್ರ, ಹಿಮದಂತೆ ಶುಭ್ರಳಾಗಿ ಬ್ರಹ್ಮ-ವಿಷ್ಣು-ಶಂಕರರಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಜ್ಞಾನದೇವಿ ಮಹಾಸರಸ್ವತಿ',
            img: rImg('/assets/aistudio/Tab09_saraswati__staza02_f775b689.png')
          }
        ];
        const sf = saraswatiFrames[idx % saraswatiFrames.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${sf.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${sf.titleEn}</span>
            </div>
            \${imgCardHtml(sf.img, sf.titleEn, 'default', sf.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${sf.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'lingashtakam') {
        const lingaStanzas = [
          { titleKn: '೧. ಬ್ರಹ್ಮಮುರಾರಿ ಸುರಾರ್ಚಿತ ಲಿಂಗಂ — ನಿರ್ಮಲಭಾಸಿತ ಶೋಭಿತ ಲಿಂಗಮ್', titleEn: '1. Worshipped by Brahma, Vishnu & All Devas', attrKn: 'ಬ್ರಹ್ಮ, ಮಹಾವಿಷ್ಣು ಮತ್ತು ಸಮಸ್ತ ದೇವತೆಗಳಿಂದ ಪೂಜಿತ, ಜನ್ಮ-ದುಃಖ ನಾಶಕ ನಿರ್ಮಲ ಸದಾಶಿವಲಿಂಗ ದರ್ಶನ', img: LINGASHTAKAM_STANZA_PORTRAITS[0] || LINGASHTAKAM_SHIVA_IMG },
          { titleKn: '೨. ದೇವಮುನಿ ಪ್ರವರಾರ್ಚಿತ ಲಿಂಗಂ — ಕಾಮದಹನ ಕರುಣಾಕರ ಲಿಂಗಮ್', titleEn: '2. Revered by Sages & Destroyer of Ravan\\'s Pride', attrKn: 'ದೇವರ್ಷಿ-ಮುನಿಗಳಿಂದ ಅರ್ಚಿತ, ಕಾಮದಹನ ಮತ್ತು ರಾವಣನ ದರ್ಪವನ್ನು ಮುರಿದ ಕರುಣಾಕರ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[1] },
          { titleKn: '೩. ಸರ್ವಸುಗಂಧಿ ಸುಲೇಪಿತ ಲಿಂಗಂ — ಬುದ್ಧಿವಿವರ್ಧನ ಕಾರಣ ಲಿಂಗಮ್', titleEn: '3. Anointed with Fragrant Sandalwood — Siddha-Surasura Archita', attrKn: 'ದಿವ್ಯ ಸುಗಂಧ ದ್ರವ್ಯ-ಶ್ರೀಗಂಧ ಲೇಪಿತ, ಸಿದ್ಧ-ಸುರಾಸುರ ವಂದಿತ ಮತ್ತು ಬುದ್ಧಿಶಕ್ತಿ ವರ್ಧಿಸುವ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[2] },
          { titleKn: '೪. ಕನಕ-ಮಹಾಮಣಿ ಭೂಷಿತ ಲಿಂಗಂ — ಫಣಿಪತಿ ವೇಷ್ಟಿತ ಶೋಭಿತ ಲಿಂಗಮ್', titleEn: '4. Adorned with Gold, Gems & Vasuki Serpent', attrKn: 'ಸುವರ್ಣ-ನವರತ್ನ ಭೂಷಿತ, ನಾಗರಾಜ ವಾಸುಕಿ ಸುತ್ತುವರಿದ ಹಾಗೂ ದಕ್ಷಯಜ್ಞ ನಾಶಕ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[3] },
          { titleKn: '೫. ಕುಂಕುಮ-ಚಂದನ ಲೇಪಿತ ಲಿಂಗಂ — ಪಂಕಜಹಾರ ಸುಶೋಭಿತ ಲಿಂಗಮ್', titleEn: '5. Smeared with Kumkuma-Chandana & Lotus Garlands', attrKn: 'ಕುಂಕುಮ-ಚಂದನ ಲೇಪಿತ, ಕಮಲ ಪುಷ್ಪಮಾಲೆ ಶೋಭಿತ ಹಾಗೂ ಸಂಚಿತ ಪಾಪಗಳನ್ನು ನಾಶಮಾಡುವ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[4] },
          { titleKn: '೬. ದೇವಗಣಾರ್ಚಿತ ಸೇವಿತ ಲಿಂಗಂ — ಭಾವೈರ್ಭಕ್ತಿಭಿರೇವ ಚ ಲಿಂಗಮ್', titleEn: '6. Shining Like Ten Million Suns & Worshipped with Pure Bhakti', attrKn: 'ಕೋಟಿ ಸೂರ್ಯಪ್ರಭೆಯಂತೆ ಪ್ರಜ್ವಲಿಸುವ, ಕೇವಲ ಶುದ್ಧ ಭಾವ-ಭಕ್ತಿಯಿಂದ ಸೇವಿಸಲ್ಪಡುವ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[5] },
          { titleKn: '೭. ಅಷ್ಟದಳೋಪರಿವೇಷ್ಟಿತ ಲಿಂಗಂ — ಸರ್ವಸಮುದ್ಭವ ಕಾರಣ ಲಿಂಗಮ್', titleEn: '7. Enshrined on Eight-Petaled Lotus & Destroyer of Eight Poverties', attrKn: 'ಅಷ್ಟದಳ ಕಮಲದ ಮೇಲೆ ವಿರಾಜಮಾನ, ಅಷ್ಟದಾರಿದ್ರ್ಯ ವಿನಾಶಕ ಮತ್ತು ಸೃಷ್ಟಿ-ಮೂಲ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[6] },
          { titleKn: '೮. ಸುರಗುರು-ಸುರವರ ಪೂಜಿತ ಲಿಂಗಂ — ಸುರವನಪುಷ್ಪ ಸದಾರ್ಚಿತ ಲಿಂಗಮ್', titleEn: '8. Worshipped with Celestial Parijata Blossoms', attrKn: 'ಬೃಹಸ್ಪತಿ-ಇಂದ್ರಾದಿ ದೇವತೆಗಳಿಂದ ಕಲ್ಪವೃಕ್ಷ-ಪಾರಿಜಾತ ಪುಷ್ಪಗಳಿಂದ ನಿತ್ಯಪೂಜಿತ ಪರಮಪದ ಸದಾಶಿವಲಿಂಗ', img: LINGASHTAKAM_STANZA_PORTRAITS[7] },
          { titleKn: '೯. ಲಿಂಗಾಷ್ಟಕ ಫಲಶ್ರುತಿಃ — ಶಿವಲೋಕಮವಾಪ್ನೋತಿ ಶಿವೇನ ಸಹ ಮೋದತೇ', titleEn: '9. Phalashruti — Attaining Shivaloka & Eternal Bliss with Shiva', attrKn: 'ಶಿವಸನ್ನಿಧಿಯಲ್ಲಿ ಈ ಲಿಂಗಾಷ್ಟಕ ಪಠಿಸುವ ಭಕ್ತರು ಪರಮ ಶಿವಲೋಕವನ್ನು ಸೇರಿ ಸದಾಶಿವನೊಡನೆ ಆನಂದಿಸುತ್ತಾರೆ', img: LINGASHTAKAM_STANZA_PORTRAITS[8] }
        ];
        const ls = lingaStanzas[idx] || lingaStanzas[idx % lingaStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${ls.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${ls.titleEn}</span>
            </div>
            \${imgCardHtml(ls.img, ls.titleEn, 'default', ls.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${ls.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'shiva-manasa-stotram') {
        const manasaStanzas = [
          { titleKn: '೧. ರತ್ನೈಃ ಕಲ್ಪಿತಮಾಸನಂ ಹಿಮಜಲೈಃ ಸ್ನಾನಂ — ಮಾನಸ ಪೂಜಾ ಸಿಂಹಾಸನ ಮತ್ತು ಅಭಿಷೇಕ', titleEn: '1. Jeweled Throne, Himajala Bath, Silk & Bilva Leaves', attrKn: 'ರತ್ನಸಿಂಹಾಸನ, ಹಿಮಜಲ ಸ್ನಾನ, ದಿವ್ಯ ವಸ್ತ್ರ-ಆಭರಣ, ಶ್ರೀಗಂಧ, ಕಸ್ತೂರಿ ಮತ್ತು ಬಿಲ್ವಪತ್ರೆಗಳಿಂದ ಹೃದಯದಲ್ಲಿ ಮಾನಸ ಪೂಜೆ', img: SHIVA_MANASA_PORTRAITS[0] },
          { titleKn: '೨. ಸೌವರ್ಣೇ ನವರತ್ನಖಂಡರಚಿತೇ ಪಾತ್ರೇ — ನೈವೇದ್ಯ ಮತ್ತು ಪಂಚಾಮೃತಾರ್ಪಣೆ', titleEn: '2. Golden Navaratna Vessel Payasam & Panchamrita Naivedya', attrKn: 'ನವರತ್ನಖಚಿತ ಸ್ವರ್ಣಪಾತ್ರೆಯಲ್ಲಿ ತುಪ್ಪ-ಪಾಯಸ, ಪಂಚಭಕ್ಷ್ಯ, ದಿವ್ಯ ಪಾನೀಯ, ಕರ್ಪೂರ ಹಾಗೂ ತಾಂಬೂಲದ ಮಾನಸ ಸಮರ್ಪಣೆ', img: SHIVA_MANASA_PORTRAITS[1] },
          { titleKn: '೩. ಛತ್ರಂ ಚಾಮರಯೋರ್ಯುಗಂ ವ್ಯಜನಕಂ — ಷೋಡಶೋಪಚಾರ ನೃತ್ಯ-ಗೀತ-ಸ್ತುತಿ', titleEn: '3. Royal Umbrella, Chamara Whisks, Mirror, Veena & Dance', attrKn: 'ಶ್ವೇತಛತ್ರ, ಚಾಮರ, ದರ್ಪಣ, ವೀಣೆ-ಮೃದಂಗ-ಶಂಖನಾದ, ಸಾಷ್ಟಾಂಗ ನಮಸ್ಕಾರ ಮತ್ತು ಭಕ್ತಿಯ ನೃತ್ಯ ಸಮರ್ಪಣೆ', img: SHIVA_MANASA_PORTRAITS[2] },
          { titleKn: '೪. ಆತ್ಮಾ ತ್ವಂ ಗಿರಿಜಾ ಮತಿಃ ಸಹಚರಾಃ ಪ್ರಾಣಾಃ — ದೇಹವೇ ದೇವಾಲಯ ಪ್ರಾರ್ಥನೆ', titleEn: '4. Atma Tvam Girija Matih — Body as Shiva\\'s Sacred Temple', attrKn: 'ನನ್ನ ಆತ್ಮವೇ ನೀನು, ಬುದ್ಧಿಯೇ ಪಾರ್ವತಿ, ಪ್ರಾಣಗಳೇ ಗಣಗಳು, ಶರೀರವೇ ಮಂದಿರ — ನನ್ನ ಪ್ರತಿ ಕರ್ಮವೂ ನಿನ್ನ ಪೂಜೆಯಾಗಲಿ ಶಂಭೋ!', img: SHIVA_MANASA_PORTRAITS[3] },
          { titleKn: '೫. ಕರಚರಣಕೃತಂ ವಾಕ್ಕಾಯಜಂ — ಕರುಣಾಕರ ಶಿವ ಕ್ಷಮಾಪಣಾ ಸ್ತೋತ್ರ', titleEn: '5. Karacharana Kritam — Forgiveness & Surrender to Karunasagara Shiva', attrKn: 'ಕೈ-ಕಾಲು, ಮಾತು, ದೇಹ, ಕಿವಿ-ಕಣ್ಣು-ಮನಸ್ಸಿನಿಂದ ತಿಳಿದೂ ತಿಳಿಯದೆಯೂ ಮಾಡಿದ ಅಪರಾಧಗಳನ್ನು ಕ್ಷಮಿಸು ಕರುಣಾಸಾಗರ ಮಹಾದೇವ!', img: SHIVA_MANASA_PORTRAITS[4] }
        ];
        const ms = manasaStanzas[idx] || manasaStanzas[idx % manasaStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${ms.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${ms.titleEn}</span>
            </div>
            \${imgCardHtml(ms.img, ms.titleEn, 'default', ms.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${ms.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'shivashtakam') {
        const shivashtakaStanzas = [
          { titleKn: '೧. ಪ್ರಭುಂ ಪ್ರಾಣನಾಥಂ ವಿಭುಂ ವಿಶ್ವನಾಥಂ — ಜಗನ್ನಾಥನಾಥಂ ಸದಾನಂದಭಾಜಮ್', titleEn: '1. Prabhu Prananatha Vishwanatha of Cosmic Joy', attrKn: 'ಪ್ರಾಣನಾಥ, ವಿಶ್ವನಾಥ, ಗೌರೀನಂದನ, ಭೂತನಾಥನಾದ ಶ್ರೀ ಶಿವ-ಶಂಕರ-ಶಂಭು-ಈಶಾನನಿಗೆ ಭಕ್ತಿಯ ಸ್ತುತಿ', img: SHIVASHTAKAM_PORTRAITS[0] },
          { titleKn: '೨. ಗಲೇ ರುಂಡಮಾಲಂ ತನೌ ಸರ್ಪಜಾಲಂ — ಮಹಾಕಾಲಕಾಲಂ ಗಣೇಶಾದಿಪಾಲಮ್', titleEn: '2. Mahakala-Kala Adorned with Rudraksha-Mala, Serpents & Ganesha', attrKn: 'ಕೊರಳಲ್ಲಿ ಮಾಲೆ-ಸರ್ಪಾಭರಣ, ಮಹಾಕಾಲನಿಗೂ ಕಾಲನಾದ, ಗಣೇಶ-ಕಾರ್ತಿಕೇಯ ಪಾಲಕ ಮತ್ತು ಜಟಾಜೂಟಗಂಗಾಧರ ಶಿವ', img: SHIVASHTAKAM_PORTRAITS[1] },
          { titleKn: '೩. ಮುದಾಮಾಕರಂ ಮಂಡನಂ ಮಂಡಯಂತಂ — ಮಹಾಮಂಡಲಂ ಭಸ್ಮಭೂಷಾಧರಂ ತಮ್', titleEn: '3. Treasury of Bliss Adorned with Vibhuti & Golden Meru Mountain', attrKn: 'ಆನಂದಧಾಮ, ವಿಭೂತಿಭೂಷಿತ, ಅನಾದಿ-ಅಪಾರ, ಮಹಾಮೇರು ಪರ್ವತ ಸಮಾನ ಧೈರ್ಯಮೂರ್ತಿ ಸದಾಶಿವ', img: SHIVASHTAKAM_PORTRAITS[2] },
          { titleKn: '೪. ವಟಾಧೋನಿವಾಸಂ ಮಹಾಟ್ಟಾಟ್ಟಹಾಸಂ — ಮಹಾಪಾಪನಾಶಂ ಸದಾಸುಪ್ರಕಾಶಮ್', titleEn: '4. Vatadhoniwasa Beneath the Sacred Banyan Tree (Dakshinamurthy)', attrKn: 'ವಟವೃಕ್ಷದ ಕೆಳಗೆ ನೆಲೆಸಿದ ಜ್ಞಾನಮೂರ್ತಿ, ಮಹಾಪಾಪ ನಾಶಕ, ಗಿರೀಶ ಮತ್ತು ಗಣೇಶಪ್ರಿಯ ಮಹಾದೇವ', img: SHIVASHTAKAM_PORTRAITS[3] },
          { titleKn: '೫. ಗಿರೀಂದ್ರಾತ್ಮಜಾ ಸಂಗೃಹೀತಾರ್ಧದೇಹಂ — ಗಿರೌ ಸಂಸ್ಥಿತಂ ಸರ್ವದಾ ಪನ್ನಗೇಹಮ್', titleEn: '5. Ardhanarishwara on Kailasa Sharing Half Form with Girija', attrKn: 'ಪರ್ವತರಾಜ ಪುತ್ರಿ ಪಾರ್ವತಿಗೆ ಅರ್ಧದೇಹ ನೀಡಿದ ಅರ್ಧನಾರೀಶ್ವರ, ಕೈಲಾಸಪರ್ವತ ನಿವಾಸಿ ಪರಬ್ರಹ್ಮ', img: SHIVASHTAKAM_PORTRAITS[4] },
          { titleKn: '೬. ಕಪಾಲಂ ತ್ರಿಶೂಲಂ ಕರಾಭ್ಯಾಂ ದಧಾನಂ — ಪದಾಂಭೋಜನಮ್ರಾಯ ಕಾಮಂ ದದಾನಮ್', titleEn: '6. Wielder of Kapala & Trishula Riding Nandi Bull', attrKn: 'ಕೈಗಳಲ್ಲಿ ಕಪಾಲ-ತ್ರಿಶೂಲ ಧರಿಸಿ, ವೃಷಭಾರೂಢನಾಗಿ ಶರಣಾಗತ ಭಕ್ತರ ಕೋರಿಕೆಗಳನ್ನು ಪೂರೈಸುವ ಶಿವ', img: SHIVASHTAKAM_PORTRAITS[5] },
          { titleKn: '೭. ಶರಚ್ಚಂದ್ರಗಾತ್ರಂ ಗಣಾನಂದಪಾತ್ರಂ — ತ್ರಿನೇತ್ರಂ ಪವಿತ್ರಂ ಧನೇಶಸ್ಯ ಮಿತ್ರಮ್', titleEn: '7. Autumn-Moon Radiance Three-Eyed Friend of Kubera', attrKn: 'ಶರತ್ಕಾಲದ ಚಂದ್ರನಂತೆ ಶುಭ್ರ-ಶೀತಲ ತೇಜಸ್ಸು, ತ್ರಿನೇತ್ರ, ಕುಬೇರ ಮಿತ್ರ ಮತ್ತು ಅಪರ್ಣಾಕಳತ್ರ ಪರಮೇಶ್ವರ', img: SHIVASHTAKAM_PORTRAITS[6] },
          { titleKn: '೮. ಹರಂ ಸರ್ಪಹಾರಂ ಚಿತಾಭೂವಿಹಾರಂ — ಭವಂ ವೇದಸಾರಂ ಸದಾ ನಿರ್ವಿಕಾರಮ್', titleEn: '8. Hara with Serpent Garland & Essence of Vedas Burning Desire', attrKn: 'ವೇದಸಾರ, ಸದಾ ನಿರ್ವಿಕಾರ, ಅಜ್ಞಾನ-ಕಾಮವನ್ನು ಭಸ್ಮಮಾಡುವ ಸ್ಮಶಾನ-ಹೃದಯವಿಹಾರಿ ಭಗವಾನ್ ಹರ', img: SHIVASHTAKAM_PORTRAITS[7] },
          { titleKn: '೯. ಶಿವಾಷ್ಟಕ ಫಲಶ್ರುತಿಃ — ಪುತ್ರ-ಧನ-ಧಾನ್ಯ-ಭಾರ್ಯಾ ಪ್ರಾಪ್ತಿ', titleEn: '9. Phalashruti — Morning Devotion Bringing Family Prosperity', attrKn: 'ಪ್ರಾತಃಕಾಲ ಎದ್ದು ಪಿನಾಕಪಾಣಿ ಶಿವನ ಈ ಶಿವಾಷ್ಟಕ ಪಠಿಸುವವರಿಗೆ ಸತ್ಸಂತತಿ, ಧನ-ಧಾನ್ಯ, ಸುಖ-ಸೌಭಾಗ್ಯ ಲಭಿಸುತ್ತದೆ', img: SHIVASHTAKAM_PORTRAITS[8] },
          { titleKn: '೧೦. ಓಂ ಪೂರ್ಣಮದಃ ಪೂರ್ಣಮಿದಂ — ಉಪನಿಷತ್ ಶಾಂತಿ ಮಂತ್ರ ದರ್ಶನ', titleEn: '10. Shanti Mantra — Purnamadah Infinite Brahman Realization', attrKn: 'ಪರಬ್ರಹ್ಮವು ಅನಂತ ಪೂರ್ಣ, ಈ ವಿಶ್ವವೂ ಪೂರ್ಣ; ಪೂರ್ಣದಿಂದ ಪೂರ್ಣವೇ ಉದಿಸಿ ಶಾಂತಿ ನೆಲೆಸುವ ಅದ್ವೈತ ದರ್ಶನ', img: SHIVASHTAKAM_PORTRAITS[9] }
        ];
        const sv = shivashtakaStanzas[idx] || shivashtakaStanzas[idx % shivashtakaStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${sv.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${sv.titleEn}</span>
            </div>
            \${imgCardHtml(sv.img, sv.titleEn, 'default', sv.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${sv.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'bilvashtakam') {
        const bilvaStanzas = [
          { titleKn: '೧. ತ್ರಿದಳಂ ತ್ರಿಗುಣಾಕಾರಂ ತ್ರಿನೇತ್ರಂ ಚ ತ್ರಿಯಾಯುಧಮ್ — ಏಕಬಿಲ್ವಂ ಶಿವಾರ್ಪಣಮ್', titleEn: '1. Trifoliate Bilva Embodying Three Gunas, Three Eyes & Trishula', attrKn: 'ಸತ್ತ್ವ-ರಜಸ್-ತಮಸ್ ತ್ರಿಗುಣ ಸ್ವರೂಪ, ತ್ರಿನೇತ್ರ ಮತ್ತು ತ್ರಿಯಾಯುಧ ಪ್ರತೀಕವಾದ ಪವಿತ್ರ ಬಿಲ್ವಪತ್ರೆಯನ್ನು ಶಿವನಿಗೆ ಸಮರ್ಪಿಸುವ ದರ್ಶನ', img: BILVA_SHIVALINGA_CAROUSEL[1] || BILVA_SHIVALINGA_CAROUSEL[0] },
          { titleKn: '೨. ತ್ರಿಶಾಖೈರ್ಬಿಲ್ವಪತ್ರೈಶ್ಚ ಹ್ಯಚ್ಛಿದ್ರೈಃ ಕೋಮಲೈಶ್ಶುಭೈಃ — ಶಿವಪೂಜಾ ದರ್ಶನ', titleEn: '2. Worshipping Shiva with Unbroken Tender Trifoliate Bilva Leaves', attrKn: 'ರಂಧ್ರವಿಲ್ಲದ ಕೋಮಲ ಶುಭ ಬಿಲ್ವದಳಗಳಿಂದ ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ಶಿವಲಿಂಗಕ್ಕೆ ಪೂಜೆ ಸಲ್ಲಿಸುವ ದಿವ್ಯ ದೃಶ್ಯ', img: BILVA_SHIVALINGA_CAROUSEL[0] },
          { titleKn: '೩. ಅಖಂಡಬಿಲ್ವಪತ್ರೇಣ ಪೂಜಿತೇ ನಂದಿಕೇಶ್ವರೇ — ಸರ್ವಪಾಪ ಶುದ್ಧಿ', titleEn: '3. Worshipping Shiva with Nandikeshwara & Unbroken Bilva', attrKn: 'ನಂದಿಕೇಶ್ವರ ಸನ್ನಿಹಿತನಾದ ಶಿವನನ್ನು ಅಖಂಡ ಬಿಲ್ವಪತ್ರೆಯಿಂದ ಪೂಜಿಸಿದಾಗ ಸಮಸ್ತ ಪಾಪಗಳಿಂದ ಚಿತ್ತಶುದ್ಧಿ ಪ್ರಾಪ್ತಿ', img: BILVA_SHIVALINGA_CAROUSEL[2] || BILVA_SHIVALINGA_CAROUSEL[0] },
          { titleKn: '೪. ಸಾಲಗ್ರಾಮಶಿಲಾಮೇಕಾಂ ಜಾತು ವಿಪ್ರಾಯ — ಸೋಮಯಜ್ಞ ಮಹಾಪುಣ್ಯ ದರ್ಶನ', titleEn: '4. Merit of Saligrama Dana & Great Soma Sacrifice', attrKn: 'ಸಾಲಗ್ರಾಮ ದಾನ ಮತ್ತು ಮಹಾ ಸೋಮಯಜ್ಞ ಫಲಕ್ಕಿಂತಲೂ ಮಿಗಿಲಾದ ಏಕಬಿಲ್ವ ಶಿವಲಿಂಗಾರ್ಪಣ ಮಹಾಪುಣ್ಯ', img: BILVA_SHIVALINGA_CAROUSEL[3] || BILVA_SHIVALINGA_CAROUSEL[7] },
          { titleKn: '೫. ದಂತಿಕೋಟಿಸಹಸ್ರಾಣಿ ವಾಜಪೇಯಶತಾನಿ ಚ — ಮಹಾಪುಣ್ಯ ಸದಾಶಿವಲಿಂಗ', titleEn: '5. Surpassing Ten Million Sacred Offerings & Sovereign Merits', attrKn: 'ಸಾವಿರಾರು ಗಜದಾನ, ನೂರಾರು ವಾಜಪೇಯ ಯಾಗ ಹಾಗೂ ಕೋಟಿ ದಾನಗಳ ಪುಣ್ಯ ನೀಡುವ ಸುವರ್ಣಭೂಷಿತ ಶಿವಲಿಂಗ ಪೂಜೆ', img: BILVA_SHIVALINGA_CAROUSEL[4] || BILVA_SHIVALINGA_CAROUSEL[0] },
          { titleKn: '೬. ಪಾರ್ವತ್ಯಾಸ್ಸ್ವೇದತೋತ್ಪನ್ನಂ ಮಹಾದೇವಸ್ಯ ಚ ಪ್ರಿಯಮ್ — ಬಿಲ್ವವೃಕ್ಷ ಉತ್ಪತ್ತಿ', titleEn: '6. Sacred Bilva Originating from Goddess Parvati\\'s Devotion', attrKn: 'ಜಗನ್ಮಾತೆ ಪಾರ್ವತೀದೇವಿಯ ತಪಸ್ಸಿನಿಂದ ಉದ್ಭವಿಸಿ ಮಹಾದೇವನಿಗೆ ಪರಮಪ್ರಿಯವಾದ ಪವಿತ್ರ ಬಿಲ್ವವೃಕ್ಷ ನಮಸ್ಕಾರ', img: BILVA_SHIVALINGA_CAROUSEL[5] || BILVA_SHIVALINGA_CAROUSEL[0] },
          { titleKn: '೭. ದರ್ಶನಂ ಬಿಲ್ವವೃಕ್ಷಸ್ಯ ಸ್ಪರ್ಶನಂ ಪಾಪನಾಶನಮ್ — ವೃಕ್ಷಮೂಲ ಶಿವ ದರ್ಶನ', titleEn: '7. Sight & Touch of Sacred Bilva Tree Destroying All Sins', attrKn: 'ಪವಿತ್ರ ಬಿಲ್ವವೃಕ್ಷದ ದರ್ಶನ ಮತ್ತು ಸ್ಪರ್ಶನ ಮಾತ್ರದಿಂದಲೇ ಘೋರ ಪಾಪಗಳು ಭಸ್ಮವಾಗಿ ಶಿವಸಾನ್ನಿಧ್ಯ ಪ್ರಾಪ್ತಿ', img: BILVA_SHIVALINGA_CAROUSEL[7] || BILVA_SHIVALINGA_CAROUSEL[5] },
          { titleKn: '೮. ಮೂಲತೋ ಬ್ರಹ್ಮರೂಪಾಯ ಮಧ್ಯತೋ ವಿಷ್ಣುರೂಪಿಣೇ — ಅಗ್ರತಶ್ಶಿವರೂಪಾಯ', titleEn: '8. Brahma at Base, Vishnu at Center & Shiva at Tip of Bilva', attrKn: 'ಬಿಲ್ವಪತ್ರೆಯ ಬುಡದಲ್ಲಿ ಬ್ರಹ್ಮ, ಮಧ್ಯದಲ್ಲಿ ಮಹಾವಿಷ್ಣು ಹಾಗೂ ಅಗ್ರದಲ್ಲಿ ಪರಮಶಿವ ನೆಲೆಸಿರುವ ತ್ರಿಮೂರ್ತಿ ಐಕ್ಯ ದರ್ಶನ', img: BILVA_SHIVALINGA_CAROUSEL[5] || BILVA_SHIVALINGA_CAROUSEL[1] },
          { titleKn: '೯. ಬಿಲ್ವಾಷ್ಟಕ ಮಿದಂ ಪುಣ್ಯಂ ಯಃ ಪಠೇಚ್ಛಿವಸನ್ನಿಧೌ — ಶಿವಲೋಕ ಪ್ರಾಪ್ತಿ', titleEn: '9. Phalashruti — Recitation in Shiva\\'s Presence Grants Shivaloka', attrKn: 'ಶಿವಸನ್ನಿಧಿಯಲ್ಲಿ ಬಿಲ್ವಾಷ್ಟಕ ಪಠಿಸುವ ಭಕ್ತರು ಸರ್ವಪಾಪ ಮುಕ್ತರಾಗಿ ಪರಮ ಶಿವಲೋಕ ಸಾಯುಜ್ಯ ಪಡೆಯುತ್ತಾರೆ', img: BILVA_SHIVALINGA_CAROUSEL[6] || BILVA_SHIVALINGA_CAROUSEL[7] }
        ];
        const bs = bilvaStanzas[idx] || bilvaStanzas[idx % bilvaStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${bs.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${bs.titleEn}</span>
            </div>
            \${imgCardHtml(bs.img, bs.titleEn, 'default', bs.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${bs.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'aghora-mantra') {
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ಅಘೋರ-ಘೋರ-ಘೋರತರ ರುದ್ರ ಸದಾಶಿವ ದರ್ಶನ</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Aghora Rudra Sadashiva</span>
            </div>
            \${imgCardHtml(rImg('/assets/aistudio/Tab14_Aghora_Mantra_Stanza1_87c2af56.png'), 'Aghora Rudra', 'default', 'ಅಘೋರ ರುದ್ರ')}
          </div>
        \`;
      }
      if (mantraId === 'kali-dhyana-mantra') {
        const kImg = idx === 1 ? rImg('/assets/aistudio/Tab15_Kali_dhyana_Stanza2_96c0c098.png') : rImg('/assets/aistudio/Tab15_Kali_dhyana_Stanza1_1377d194.png');
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ದಕ್ಷಿಣ ಕಾಳಿಕಾ ಧ್ಯಾನ · ಶ್ಲೋಕ #\${idx + 1}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">Kalika Dhyana #\${idx + 1}</span>
            </div>
            \${imgCardHtml(kImg, 'Kali Dhyana', 'default', 'ದಕ್ಷಿಣ ಕಾಳಿಕಾ ಧ್ಯಾನ')}
          </div>
        \`;
      }
      if (mantraId === 'kalabhairavashtakam') {
        const kbStanzas = [
          { titleKn: '೧. ದೇವರಾಜ ಸೇವ್ಯಮಾನ ಪಾವನಾಂಘ್ರಿ ಪಂಕಜಂ — ವ್ಯಾಲಯಜ್ಞಸೂತ್ರ ನಾರದಾದಿ ವಂದಿತ ಕಾಲಭೈರವ', titleEn: '1. Kashi-Pati Kalabhairava Revered by Indra & Narada', attrKn: 'ಇಂದ್ರನಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಪಾದಕಮಲ · ನಾಗಯಜ್ಞೋಪವೀತ · ಚಂದ್ರಶೇಖರ · ದಿಗಂಬರ ಕಾಶೀಪುರಾಣಾಥ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[5] || ASHTABHAIRAVA_STANZA_VISUALS[3].img },
          { titleKn: '೨. ಭಾನುಕೋಟಿ ಭಾಸ್ವರಂ ಭವಾಬ್ಧಿತಾರಕಂ ಪರಂ — ನೀಲಕಂಠ ತ್ರಿಲೋಚನ ಕಾಲಕಾಲ ಭೈರವ', titleEn: '2. Bhanukoti Bhaswara — Radiant as Ten Million Suns & Terrifying to Death', attrKn: 'ಕೋಟಿ ಸೂರ್ಯಪ್ರಕಾಶ · ನೀಲಕಂಠ · ತ್ರಿಶೂಲದಿಂದ ತ್ರಿಭುವನಗಳನ್ನು ಧರಿಸಿದ ಅಷ್ಟಸಿದ್ಧಿದಾಯಕ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[0] || ASHTABHAIRAVA_STANZA_VISUALS[7].img },
          { titleKn: '೩. ಶೂಲ-ಟಂಕ-ಪಾಶ-ದಂಡ ಪಾಣಿಮಾದಿಕಾರಣಂ — ಶ್ಯಾಮಕಾಯ ಆದಿದೇವ ಅಕ್ಷರ ಕಾಲಭೈರವ', titleEn: '3. Shula-Tanka-Pasha-Danda Pani — Wielder of Trident, Axe, Noose & Staff', attrKn: 'ಕೈಗಳಲ್ಲಿ ತ್ರಿಶೂಲ, ಪರಶು, ಪಾಶ ಮತ್ತು ದಂಡ ಧರಿಸಿ ಭೀಮವಿಕ್ರಮದಿಂದ ತಾಂಡವವಾಡುವ ಶ್ಯಾಮಕಾಯ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[4] || ASHTABHAIRAVA_STANZA_VISUALS[2].img },
          { titleKn: '೪. ಭುಕ್ತಿ-ಮುಕ್ತಿ ದಾಯಕಂ ಪ್ರಶಸ್ತಚಾರುವಿಗ್ರಹಂ — ಸುವರ್ಣ ಕಿಂಕಿಣೀ ಕಟಿಸೂತ್ರ ಕಾಲಭೈರವ', titleEn: '4. Bhukti-Mukti Dayaka — Bestower of Worldly Joy & Liberation', attrKn: 'ಸೊಂಟದಲ್ಲಿ ಮೊಳಗುವ ಸುವರ್ಣ ಗೆಜ್ಜೆಗಳ ಕಟಿಸೂತ್ರ · ಭಕ್ತಾನುರಕ್ತ · ಸ್ಥಿರ ಐಶ್ವರ್ಯ ಮತ್ತು ಮೋಕ್ಷ ಪ್ರದಾಯಕ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[3] || ASHTABHAIRAVA_STANZA_VISUALS[1].img },
          { titleKn: '೫. ಧರ್ಮಸೇತು ಪಾಲಕಂ ತ್ವಧರ್ಮಮಾರ್ಗ ನಾಶಕಂ — ಕರ್ಮಪಾಶ ಮೋಚಕ ಸ್ವರ್ಣವರ್ಣ ಶೇಷಭೂಷಣ ಭೈರವ', titleEn: '5. Dharmasetu Palaka — Guardian of Dharma & Breaker of Karma Bonds', attrKn: 'ಧರ್ಮಸೇತು ರಕ್ಷಕ · ಅಧರ್ಮಮಾರ್ಗ ನಾಶಕ · ಪ್ರಾರಬ್ಧ ಕರ್ಮಪಾಶ ಬಿಡಿಸುವ ನಾಗಭೂಷಣ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[1] || ASHTABHAIRAVA_STANZA_VISUALS[4].img },
          { titleKn: '೬. ರತ್ನಪಾದುಕಾ ಪ್ರಭಾಭಿರಾಮ ಪಾದಯುಗ್ಮಕಂ — ಮೃತ್ಯುದರ್ಪ ನಾಶನಂ ಕರಾಲದಂಷ್ಟ್ರ ಮೋಕ್ಷಣ ಭೈರವ', titleEn: '6. Ratnapaduka — Gem-Sandaled Feet Destroying the Pride of Yama', attrKn: 'ರತ್ನಖಚಿತ ಪಾದುಕೆಗಳಿಂದ ಶೋಭಿಸುವ ಪಾದಯುಗ್ಮ · ಯಮನ ಅಹಂಕಾರ ಮುರಿದು ಮೋಕ್ಷ ನೀಡುವ ಇಷ್ಟದೈವ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[6] || ASHTABHAIRAVA_STANZA_VISUALS[5].img },
          { titleKn: '೭. ಅಟ್ಟಹಾಸ ಭಿನ್ನಪದ್ಮಜಾಂಡ ಕೋಶಸಂತತಿಂ — ದೃಷ್ಟಿಪಾತ ನಷ್ಟಪಾಪ ಅಷ್ಟಸಿದ್ಧಿದಾಯಕ ಭೈರವ', titleEn: '7. Attahasa Bhinna-Brahmanda — Thunderous Roar & Kapala-Maladhara', attrKn: 'ಅಟ್ಟಹಾಸ ಮಾತ್ರದಿಂದ ಬ್ರಹ್ಮಾಂಡ ಕವಚ ಭೇದಿಸಿ ಕಪಾಲಮಾಲೆ ಧರಿಸಿ ಕಟಾಕ್ಷದಿಂದಲೇ ಪಾಪ ಸುಡುವ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[7] || ASHTABHAIRAVA_STANZA_VISUALS[6].img },
          { titleKn: '೮. ಭೂತಸಂಘ ನಾಯಕಂ ವಿಶಾಲಕೀರ್ತಿ ದಾಯಕಂ — ಕಾಶಿವಾಸ ಲೋಕಪುಣ್ಯಪಾಪ ಶೋಧಕಂ ವಿಭುಂ', titleEn: '8. Bhutasangha Nayaka — Leader of Celestial Hosts & Arbiter of Kashi', attrKn: 'ಭೂತಗಣಗಳ ನಾಯಕ · ನೀತಿಮಾರ್ಗ ಕೋವಿದ · ಕಾಶೀಕ್ಷೇತ್ರದ ಪುಣ್ಯ-ಪಾಪ ಶೋಧಕ ಜಗತ್ಪತಿ ಕಾಲಭೈರವ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[2] || ASHTABHAIRAVA_STANZA_VISUALS[0].img },
          { titleKn: '೯. ಕಾಲಭೈರವಾಷ್ಟಕಂ ಫಲಶ್ರುತಿಃ — ಶೋಕ-ಮೋಹ-ದೈನ್ಯ-ಲೋಭ-ಕೋಪ-ತಾಪ ನಾಶನಂ', titleEn: '9. Phalashruti — Attaining the Supreme Abode of Sri Kalabhairava', attrKn: 'ಜ್ಞಾನ-ಮುಕ್ತಿ ಸಾಧನವಾದ ಕಾಲಭೈರವಾಷ್ಟಕ ಪಠಣದಿಂದ ಶೋಕ, ಮೋಹ, ಬಡತನ, ಕೋಪ ನಾಶವಾಗಿ ಕಾಲಭೈರವ ಸನ್ನಿಧಿ ಪ್ರಾಪ್ತಿ', img: KALABHAIRAVA_ASTAKAM_PORTRAITS[8] || IMG_ASHTABHAIRAVA }
        ];
        const kb = kbStanzas[idx] || kbStanzas[idx % kbStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${kb.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${kb.titleEn}</span>
            </div>
            \${imgCardHtml(kb.img, kb.titleEn, 'default', kb.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${kb.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'bhavanyashtakam') {
        const bhavaniStanzas = [
          { titleKn: '೧. ನ ತಾತೋ ನ ಮಾತಾ ನ ಬಂಧುರ್ನ ದಾತಾ — ಅನನ್ಯ ಶರಣ್ಯೇ ಗತಿರ್ತ್ವಂ ಭವಾನಿ', titleEn: '1. Supreme Mother & Father — My Sole Refuge Bhavani', attrKn: 'ತಂದೆ, ತಾಯಿ, ಬಂಧು, ದಾತ, ಪುತ್ರ, ಸೇವಕ, ಪತ್ನಿ, ವಿದ್ಯೆ, ವೃತ್ತಿ ಯಾವುದೂ ನನಗಿಲ್ಲ — ಹೇ ಭವಾನಿ! ನೀನೊಬ್ಬಳೇ ನನ್ನ ಗತಿ', img: BHAVANYASHTAKAM_PORTRAITS[0] || IMG_DEVI },
          { titleKn: '೨. ಭವಾಬ್ಧಾವಪಾರೇ ಮಹಾದುಃಖಭೀರೌ — ಪ್ರಪನ್ನಃ ಪರಾಂ ಪಾಹಿ ಭೀತಿಂ ಭವಾನಿ', titleEn: '2. Savior Across the Boundless Ocean of Samsara Bhavani', attrKn: 'ಅಪಾರವಾದ ಸಂಸಾರ ಸಾಗರದಲ್ಲಿ ಕಾಮ-ಲೋಭ-ಮಾಯಾಪಾಶಗಳಲ್ಲಿ ಸಿಲುಕಿದ ನನ್ನನ್ನು ಭವಭಯದಿಂದ ಪಾರುಮಾಡುವ ಕರುಣಾನೌಕೆ ಭವಾನಿ', img: TRAILOKYANAYAKI_PORTRAITS[1] || BHAVANYASHTAKAM_PORTRAITS[1] },
          { titleKn: '೩. ನ ಜಾನಾಮಿ ದಾನಂ ನ ಚ ಧ್ಯಾನಯೋಗಂ — ನ ತಂತ್ರಂ ನ ಸ್ತೋತ್ರಂ ನಮಸ್ತೇ ಭವಾನಿ', titleEn: '3. Accepter of Pure Childlike Surrender Beyond Rituals Bhavani', attrKn: 'ದಾನ, ಧ್ಯಾನಯೋಗ, ತಂತ್ರ, ಸ್ತೋತ್ರ, ಮಂತ್ರ, ಪೂಜೆ, ನ್ಯಾಸ ಯಾವುದನ್ನೂ ಅರಿಯದ ಮುಗ್ಧ ಮಗುವಿಗೆ ಅಭಯ ನೀಡುವ ತಾಯಿ ಭವಾನಿ', img: BHAVANYASHTAKAM_PORTRAITS[1] || IMG_DEVI },
          { titleKn: '೪. ನ ಜಾನಾಮಿ ಪುಣ್ಯಂ ನ ಜಾನಾಮಿ ತೀರ್ಥಂ — ನ ಜಾನಾಮಿ ಮುಕ್ತಿಂ ಲಯಂ ವಾ ಭವಾನಿ', titleEn: '4. Bestower of Pure Bhakti & Mukti to the Helpless Bhavani', attrKn: 'ಪುಣ್ಯ, ತೀರ್ಥ, ಮುಕ್ತಿ, ಲಯ, ಭಕ್ತಿ, ವ್ರತಗಳನ್ನರಿಯದ ಬಾಲಕನನ್ನು ಮಡಿಲಲ್ಲಿ ಎತ್ತಿ ಕಾಪಾಡುವ ಮಾತೃಸ್ವರೂಪಿಣಿ ಭವಾನಿ', img: MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_LAMBODARA || BHAVANYASHTAKAM_PORTRAITS[0] },
          { titleKn: '೫. ಕುಕರ್ಮೀ ಕುಸಂಗೀ ಕುಬುದ್ಧಿಃ ಕುದಾಸಃ — ಪ್ರಪನ್ನಶ್ಚಿರಂ ಪಾಹಿ ಮಾಂ ತ್ವಂ ಭವಾನಿ', titleEn: '5. Forgiver of All Transgressions (Kuputro Jayeta) Bhavani', attrKn: 'ಕೆಟ್ಟ ಕರ್ಮ, ಕುಸಂಗ, ಕುಬುದ್ಧಿ, ಕುನೋಟಗಳಿಂದ ಕೂಡಿದವನಾದರೂ ನಿನ್ನ ಪಾದಕ್ಕೆ ಶರಣಾದವನನ್ನು ಕ್ಷಮಿಸಿ ಉದ್ಧರಿಸುವ ಜಗನ್ಮಾತೆ ಭವಾನಿ', img: BHAVANYASHTAKAM_PORTRAITS[0] || IMG_DEVI },
          { titleKn: '೬. ಬ್ರಹ್ಮೇಶ-ರಮೇಶ-ಸುರೇಶಾದಿ ವಂದಿತ ಪಾದಾರವಿಂದೇ — ಶರಣ್ಯೇ ಭವಾನಿ', titleEn: '6. Mahadevi Worshipped by Brahma, Vishnu, Shiva & Indra', attrKn: 'ಬ್ರಹ್ಮ, ವಿಷ್ಣು, ಮಹೇಶ್ವರ, ಇಂದ್ರ, ಸೂರ್ಯ, ಚಂದ್ರಾದಿ ಸಕಲ ದೇವತೆಗಳಿಂದ ಪೂಜಿಸಲ್ಪಡುವ ಸರ್ವೇಶ್ವರಿ ಭವಾನಿ', img: IMG_TRIDEVI_GRID || BHAVANYASHTAKAM_PORTRAITS[1] },
          { titleKn: '೭. ವಿವಾದೇ ವಿಷಾದೇ ಪ್ರಮಾದೇ ಪ್ರವಾಸೇ — ಜಲೇ ಚಾನಲೇ ಪರ್ವತೇ ಶತ್ರುಮಧ್ಯೇ ರಕ್ಷ ಭವಾನಿ', titleEn: '7. Invincible Shield in Fire, Water, Mountains & Peril Bhavani', attrKn: 'ವಿವಾದ, ವಿಷಾದ, ಪ್ರಮಾದ, ಪ್ರವಾಸ, ಜಲ, ಅಗ್ನಿ, ಪರ್ವತ, ಕಾಡು ಮತ್ತು ಶತ್ರುಗಳ ಮಧ್ಯದಲ್ಲಿ ಸದಾ ರಕ್ಷಾಕವಚವಾಗುವ ದುರ್ಗಾ ಭವಾನಿ', img: AYIGIRI_NANDINI_PORTRAITS[0] || BHAVANYASHTAKAM_PORTRAITS[1] },
          { titleKn: '೮. ಅನಾಥೋ ದರಿದ್ರೋ ಜರಾರೋಗಯುಕ್ತೋ — ಸದಾ ಜಾಡ್ಯವಕ್ತ್ರೋ ಗತಿರ್ತ್ವಂ ಭವಾನಿ', titleEn: '8. Supreme Healer of Poverty, Old Age, Disease & Sorrow Bhavani', attrKn: 'ಅನಾಥ, ದರಿದ್ರ, ಮುಪ್ಪು-ರೋಗಗಳಿಂದ ಬಳಲಿದ ದೀನನನ್ನು ತನ್ನ ಅಮೃತ ಕಟಾಕ್ಷದಿಂದ ಉದ್ಧರಿಸುವ ಶಂಕರಾರ್ಧಶರೀರಿಣಿ ಭವಾನಿ', img: MAHALAKSHMI_GOURI_PORTRAITS.ARDHANARI_MAHAGOURI || BHAVANYASHTAKAM_PORTRAITS[0] }
        ];
        const bh = bhavaniStanzas[idx] || bhavaniStanzas[idx % bhavaniStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${bh.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${bh.titleEn}</span>
            </div>
            \${imgCardHtml(bh.img, bh.titleEn, 'default', bh.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${bh.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'nirvana-shatakam') {
        const nirvanaStanzas = [
          { titleKn: '೧. ಮನೋ-ಬುದ್ಧಿ-ಅಹಂಕಾರ-ಚಿತ್ತಾನಿ ನಾಹಂ — ಚಿದಾನಂದರೂಪಃ ಶಿವೋಽಹಂ ಶಿವೋಽಹಮ್', titleEn: '1. Beyond Mind, Intellect, Ego, Senses & 5 Elements — Shivoham', attrKn: 'ನಾನು ಮನಸ್ಸು, ಬುದ್ಧಿ, ಅಹಂಕಾರ, ಚಿತ್ತವಲ್ಲ; ಕಿವಿ-ಕಣ್ಣು-ಮೂಗುಗಳಲ್ಲ; ಭೂಮಿ-ಜಲ-ಅಗ್ನಿ-ವಾಯು-ಆಕಾಶವಲ್ಲ — ಶುದ್ಧ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!', img: NIRVANA_SHATAKAM_PORTRAITS[0] || PANCHABRAHMA_FACE_PORTRAITS[4] },
          { titleKn: '೨. ನ ಚ ಪ್ರಾಣಸಂಜ್ಞೋ ನ ವೈ ಪಂಚವಾಯುಃ — ನ ಸಪ್ತಧಾತುರ್ನ ಪಂಚಕೋಶಃ ಶಿವೋಽಹಮ್', titleEn: '2. Beyond the 5 Pranas, 7 Dhatus & 5 Koshas — Shivoham', attrKn: 'ನಾನು ಪಂಚಪ್ರಾಣಗಳಲ್ಲ, ಸಪ್ತಧಾತುಗಳಲ್ಲ, ಅನ್ನಮಯಾದಿ ಪಂಚಕೋಶಗಳಲ್ಲ ಹಾಗೂ ಕರ್ಮೇಂದ್ರಿಯಗಳಲ್ಲ — ನಿತ್ಯ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!', img: NIRVANA_SHATAKAM_PORTRAITS[1] || PANCHABRAHMA_FACE_PORTRAITS[0] },
          { titleKn: '೩. ನ ಮೇ ದ್ವೇಷರಾಗೌ ನ ಮೇ ಲೋಭಮೋಹೌ — ನ ಧರ್ಮೋ ನ ಚಾರ್ಥೋ ನ ಕಾಮೋ ನ ಮೋಕ್ಷಃ ಶಿವೋಽಹಮ್', titleEn: '3. Beyond Attachment, Aversion, Greed & the 4 Purusharthas — Shivoham', attrKn: 'ನನಗೆ ರಾಗ-ದ್ವೇಷ, ಲೋಭ-ಮೋಹ, ಮದ-ಮಾತ್ಸರ್ಯಗಳಿಲ್ಲ; ಧರ್ಮ-ಅರ್ಥ-ಕಾಮ-ಮೋಕ್ಷಗಳ ಹಂಗಿಲ್ಲ — ಸ್ವಯಂಪ್ರಕಾಶ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!', img: NIRVANA_SHATAKAM_PORTRAITS[2] || PANCHABRAHMA_FACE_PORTRAITS[1] },
          { titleKn: '೪. ನ ಪುಣ್ಯಂ ನ ಪಾಪಂ ನ ಸೌಖ್ಯಂ ನ ದುಃಖಂ — ನ ಮಂತ್ರೋ ನ ತೀರ್ಥಂ ನ ವೇದಾ ನ ಯಜ್ಞಾಃ ಶಿವೋಽಹಮ್', titleEn: '4. Beyond Virtue, Sin, Pleasure, Pain & Dualistic Rites — Shivoham', attrKn: 'ನನಗೆ ಪುಣ್ಯ-ಪಾಪಗಳಿಲ್ಲ, ಸುಖ-ದುಃಖಗಳಿಲ್ಲ; ಭೋಜನ, ಭೋಕ್ತೃ ಮತ್ತು ಭೋಜ್ಯವೆಂಬ ತ್ರಿಪುಟಿಗಳಿಲ್ಲ — ಪರಮ ಸಾಕ್ಷಿ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!', img: NIRVANA_SHATAKAM_PORTRAITS[3] || MRITYUNJAYA_FORMS_PORTRAITS[0] },
          { titleKn: '೫. ನ ಮೃತ್ಯುರ್ನ ಶಂಕಾ ನ ಮೇ ಜಾತಿಭೇದಃ — ಪಿತಾ ನೈವ ಮೇ ನೈವ ಮಾತಾ ನ ಜನ್ಮ ಶಿವೋಽಹಮ್', titleEn: '5. Unborn, Deathless, Casteless & Fearless Eternal Self — Shivoham', attrKn: 'ನನಗೆ ಮೃತ್ಯುಭಯವಿಲ್ಲ, ಜಾತಿಭೇದವಿಲ್ಲ; ತಂದೆ-ತಾಯಿ-ಜನ್ಮಗಳಿಲ್ಲ, ಬಂಧು-ಮಿತ್ರ-ಗುರು-ಶಿಷ್ಯ ಭೇದವಿಲ್ಲ — ಅಜರಾಮರ ಚಿದಾನಂದ ಶಿವಸ್ವರೂಪನು!', img: NIRVANA_SHATAKAM_PORTRAITS[4] || PANCHABRAHMA_FACE_PORTRAITS[3] },
          { titleKn: '೬. ಅಹಂ ನಿರ್ವಿಕಲ್ಪೋ ನಿರಾಕಾರರೂಪೋ — ವಿಭುತ್ವಾಚ್ಚ ಸರ್ವತ್ರ ಸರ್ವೇಂದ್ರಿಯಾಣಾಂ ಶಿವೋಽಹಮ್', titleEn: '6. Nirvikalpa, Formless & All-Pervading Supreme Consciousness — Shivoham', attrKn: 'ನಾನು ಸಂಕಲ್ಪರಹಿತ, ನಿರಾಕಾರ, ಸರ್ವವ್ಯಾಪಿ ಪರಬ್ರಹ್ಮನು; ನನಗೆ ಬಂಧನವೂ ಇಲ್ಲ ಮೋಕ್ಷವೂ ಇಲ್ಲ — ಚಿದಾನಂದರೂಪಃ ಶಿವೋಽಹಂ ಶಿವೋಽಹಮ್!', img: NIRVANA_SHATAKAM_PORTRAITS[5] || IMG_PANCHAMUKHA }
        ];
        const ns = nirvanaStanzas[idx] || nirvanaStanzas[idx % nirvanaStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${ns.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${ns.titleEn}</span>
            </div>
            \${imgCardHtml(ns.img, ns.titleEn, 'default', ns.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${ns.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'ayigiri-nandini-5-stanzas') {
        const ayigiri5 = [
          { titleKn: '೧. ಅಯಿಗಿರಿನಂದಿನಿ ನಂದಿತಮೇದಿನಿ — ನಂದಿನುತೆ ವಿಂಧ್ಯಶಿರೋಧಿನಿವಾಸಿನಿ', titleEn: '1. Vindhyavasini Adored by Nandi & the Worlds', attrKn: 'ಭೂಮಂಡಲಕ್ಕೆ ಆನಂದ ನೀಡುವ ಗಿರಿಪುತ್ರಿ, ನಂದೀಶ್ವರ-ತ್ರಿಭುವನಗಳಿಂದ ಸ್ತುತಿಸಲ್ಪಟ್ಟ ವಿಂಧ್ಯಗಿರಿ ನಿವಾಸಿನಿ ಮಹಿಷಾಸುರಮರ್ದಿನಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.VINDHYA_NANDI },
          { titleKn: '೨. ಅಯಿ ನಿಜ ಹುಂಕೃತಿ ಮಾತ್ರ ನಿರಾಕೃತ ಧೂಮ್ರವಿಲೋಚನ — ರಕ್ತಬೀಜ ವಿನಾಶಿನಿ', titleEn: '2. Humkara Slayer of Dhumralochana, Chanda-Munda & Raktabija', attrKn: 'ಒಂದೇ ಹುಂಕಾರದಿಂದ ಧೂಮ್ರಲೋಚನನನ್ನು ಭಸ್ಮಮಾಡಿ, ಚಂಡ-ಮುಂಡ-ರಕ್ತಬೀಜರನ್ನು ಸಂಹರಿಸಿದ ಉಗ್ರ ಚಂಡಿಕಾ ದೇವಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.DHUMRALOCHANA_RAKTABIJA },
          { titleKn: '೩. ಅಯಿ ಜಗದಂಬ ಮದಂಬ ಕದಂಬವನಪ್ರಿಯವಾಸಿನಿ — ಹಿಮಾಲಯ ಶಿಖರವಾಸಿನಿ', titleEn: '3. Kadambavana-Vasini Smiling Atop Himalaya Peak', attrKn: 'ಕದಂಬವನದಲ್ಲಿ ವಿಹರಿಸುವ, ಮಂದಹಾಸಯುಕ್ತ ಮುಖಕಮಲದ ಹಿಮಾಲಯ ಶಿಖರವಾಸಿನಿ ಹಾಗೂ ಮಧು-ಕೈಟಭ-ಶುಂಭ-ನಿಶುಂಭ ಮರ್ದಿನಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.KADAMBA_HIMALAYA },
          { titleKn: '೪. ಅಯಿ ಶತಖಂಡ ವಿಖಂಡಿತ ರುಂಡ — ದುರ್ಧರ-ದುರ್ಮುಖ ಮರ್ದಿನಿ', titleEn: '4. Crusher of Durdhara, Durmukha & Chaturanga Elephant Armies', attrKn: 'ರಣಭೂಮಿಯಲ್ಲಿ ಶತ್ರು ಗಜ-ಸೈನ್ಯವನ್ನು ನೂರು ತುಂಡುಗಳನ್ನಾಗಿಸಿದ ಸಿಂಹವಾಹಿನಿ ದುರ್ಧರ-ದುರ್ಮುಖ ಸಂಹಾರಿಣಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.DURDHARA_ELEPHANTS },
          { titleKn: '೫. ಅಯಿ ರಣದುರ್ಮದ ಶತ್ರುವಧೋದಿತ — ಶಿವದೂತಿ-ತ್ರಿಶೂಲ ಮಹಾಭಿಷೇಕ', titleEn: '5. Invincible Spear-Bearer Piercing Mahishasura\\'s Armies', attrKn: 'ಶಿವನನ್ನೇ ದೂತನಾಗಿ ಕಳುಹಿಸಿ, ಮಹಾತ್ರಿಶೂಲ-ಶಕ್ತಿಯಿಂದ ಮಹಿಷಾಸುರನ ಸೇನೆಯನ್ನು ಸಂಹರಿಸುವ ರಣಚಂಡಿ ದುರ್ಗಾ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.SHIVADUTI_TRIDENT }
        ];
        const af = ayigiri5[idx] || ayigiri5[idx % ayigiri5.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${af.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${af.titleEn}</span>
            </div>
            \${imgCardHtml(af.img, af.titleEn, 'default', af.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${af.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'mahishasura-mardini-21-stanzas') {
        const mardini21 = [
          { titleKn: '೧. ಅಯಿ ಗಿರಿನಂದಿನಿ ನಂದಿತಮೇದಿನಿ — ವಿಂಧ್ಯಶಿರೋಧಿನಿವಾಸಿನೀ', titleEn: '1. Girinandini Praised by Nandi on Vindhya Peak', attrKn: 'ನಂದೀಶ್ವರ-ತ್ರಿಭುವನಗಳಿಂದ ಸ್ತುತಿಸಲ್ಪಡುವ ವಿಂಧ್ಯಶಿಖರವಾಸಿನಿ ಮಹಿಷಾಸುರಮರ್ದಿನಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.VINDHYA_NANDI },
          { titleKn: '೨. ಸುರವರವರ್ಷಿಣಿ ದುರ್ಧರಧರ್ಷಿಣಿ — ದುರ್ಮುಖಮರ್ಷಿಣಿ ಹರ್ಷರತೇ', titleEn: '2. Showerer of Boons & Crusher of Durdhara-Durmukha', attrKn: 'ದೇವತೆಗಳಿಗೆ ವರಮಳೆ ಸುರಿಸಿ ದುರ್ಧರ-ದುರ್ಮುಖ ದಾನವರನ್ನು ಮರ್ದಿಸುವ ತ್ರಿಭುವನ ಪೋಷಕಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.DURDHARA_ELEPHANTS },
          { titleKn: '೩. ಅಯಿ ಜಗದಂಬ ಮದಂಬ ಕದಂಬವನಪ್ರಿಯವಾಸಿನೀ', titleEn: '3. Kadambavana-Vasini Smiling on the Himalaya', attrKn: 'ಕದಂಬವನದಲ್ಲಿ ನೆಲೆಸಿರುವ ಹಾಸರತೇ ಜಗದಂಬೆ ಹಾಗೂ ಮಧು-ಕೈಟಭ-ಶುಂಭ-ನಿಶುಂಭ ಮರ್ದಿನಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.KADAMBA_HIMALAYA },
          { titleKn: '೪. ಅಯಿ ಶತಖಂಡ ವಿಖಂಡಿತ ರುಂಡ ವಿತುಂಡಿತ ಶುಂಡ ಗಜಾಧಿಪತೇ', titleEn: '4. Severing Elephant Armies with Fierce Lion Companion', attrKn: 'ಶತ್ರು ಗಜ-ಸಿಂಹ ಸೈನ್ಯಗಳನ್ನು ನೂರು ಭಾಗಗಳನ್ನಾಗಿ ಸೀಳಿದ ಗಿರಿಜಾ ಚಂಡಿಕಾ ದೇವಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.DURDHARA_ELEPHANTS },
          { titleKn: '೫. ಅಯಿ ರಣದುರ್ಮದ ಶತ್ರುವಧೋದಿತ — ಶಿವದೂತಿ ಮಹಾಶಕ್ತಿ', titleEn: '5. Sending Shiva as Messenger & Raising Invincible Shakti', attrKn: 'ಮಹಾಶಿವನನ್ನೇ ದೂತನಾಗಿ ಕಳುಹಿಸಿ ದುರ್ಮದ ಶತ್ರುಗಳನ್ನು ಸಂಹರಿಸುವ ಅಜೇಯ ಶಕ್ತಿ ಸ್ವರೂಪಿಣಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.SHIVADUTI_TRIDENT },
          { titleKn: '೬. ಅಯಿ ಶರಣಾಗತ ವೈರಿವಧೂವರ ವೀರವರಾಭಯದಾಯಕರೇ', titleEn: '6. Bestower of Boons, Fearlessness & Piercing Trident', attrKn: 'ಶರಣಾಗತರಿಗೆ ವರದ-ಅಭಯ ಹಸ್ತ ಹಾಗೂ ದುಷ್ಟರ ಶಿರ ಸೀಳುವ ತೀಕ್ಷ್ಣ ತ್ರಿಶೂಲಧಾರಿಣಿ', img: AYIGIRI_NANDINI_PORTRAITS[0] || MAHISHASURA_MARDINI_STANZA_PORTRAITS.SHIVADUTI_TRIDENT },
          { titleKn: '೭. ಅಯಿ ನಿಜ ಹುಂಕೃತಿ ಮಾತ್ರ ನಿರಾಕೃತ ಧೂಮ್ರವಿಲೋಚನ ಧೂಮಶತೇ', titleEn: '7. Slayer of Dhumralochana, Raktabija, Shumbha & Nishumbha', attrKn: 'ಹುಂಕಾರದಿಂದ ಧೂಮ್ರಲೋಚನನನ್ನು ದಹಿಸಿ, ರಕ್ತಬೀಜನ ರಕ್ತಬೀಜಲತೆ ಒಣಗಿಸಿದ ಮಹಾಕಾಳಿ-ದುರ್ಗಾ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.DHUMRALOCHANA_RAKTABIJA },
          { titleKn: '೮. ಧನುರನುಷಂಗ ರಣಕ್ಷಣಸಂಗ — ಕನಕಪಿಶಂಗ ಪೃಷತ್ಕನಿಷಂಗ', titleEn: '8. Dancing Golden Bracelets & Golden Battle Arrows', attrKn: 'ಕೈಗಳ ಸುವರ್ಣ ಕಂಕಣಗಳ ನರ್ತನ, ಸುವರ್ಣ ಬಾಣಗಳಿಂದ ಚತುರಂಗ ದೈತ್ಯ ಸೇನೆಯನ್ನು ಧ್ವಂಸಮಾಡುವ ವೀರಲಕ್ಷ್ಮಿ', img: AYIGIRI_NANDINI_PORTRAITS[1] || DURGA_32_PORTRAITS[1] },
          { titleKn: '೯. ಸುರಲಲನಾ ತಥತೈಯಿ ತಥೈಯಿ ಕೃತಾಭಿನಯೋದರ ನೃತ್ಯರತೇ', titleEn: '9. Delighting in Celestial Dance & Deep Battle Drums', attrKn: 'ಅಪ್ಸರೆಯರ ನಾಟ್ಯ ಹಾಗೂ ದಿಮಿ-ದಿಮಿ ಮೃದಂಗ-ಶಂಖನಾದದಿಂದ ಯುದ್ಧರಂಗದಲ್ಲಿ ನರ್ತಿಸುವ ರಣಚಂಡಿ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.ANKLETS_NATARAJA },
          { titleKn: '೧೦. ಜಯ ಜಯ ಜಪ್ಯ ಜಯೇ ಜಯಶಬ್ದ ಪರಸ್ತುತಿ ತತ್ಪರ ವಿಶ್ವನುತೇ', titleEn: '10. Enchanting Lord Bhutapati Shiva with Rhythmic Anklets', attrKn: 'ವಿಶ್ವವೆಲ್ಲ ಜಯಜಯಕಾರ ಮೊಳಗಿಸಲು ಝಣಝಣ ಗೆಜ್ಜೆನಾದದಿಂದ ಭೂತಪತಿ ಶಿವನನ್ನು ಮೋಹಿಸುವ ನಟರಾಜಪ್ರಿಯೆ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.ANKLETS_NATARAJA },
          { titleKn: '೧೧. ಅಯಿ ಸುಮನಃ ಸುಮನಃ ಸುಮನಃ — ಮನೋಹರ ಕಾಂತಿಯುತೇ', titleEn: '11. Full-Moon Blossom Radiance for Pure-Hearted Devotees', attrKn: 'ಶುದ್ಧ ಹೃದಯಿ ಭಕ್ತರಿಗೆ ಶರಚ್ಚಂದ್ರನಂತೆ ಮಂಗಳಕರ ಮುಖಕಾಂತಿ ತೋರುವ ಕರುಣಾ ಸಾಗರಿ ದೇವಿ', img: DURGA_32_PORTRAITS[0] || BHAVANYASHTAKAM_PORTRAITS[0] },
          { titleKn: '೧೨. ಶ್ರಿತಜನಪಾಲನ ಶಸ್ತ್ರಭುಜಾ — ಮಲ್ಲಿಕಾಮಾಲ ವಿರಾಜಿತೇ', titleEn: '12. Mighty Warrior Graceful Amidst Jasmine Forest Maidens', attrKn: 'ಮಲ್ಲಿಗೆ ಬಳ್ಳಿ-ವನದೇವತೆಯರ ನಡುವೆ ಲೀಲಾವಿನೋದದಿಂದ ಮಹಾಯೋಧರನ್ನು ಜಯಿಸುವ ಮಹಾದುರ್ಗಾ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.KADAMBA_HIMALAYA },
          { titleKn: '೧೩. ಅವಿರಳಗಂಡ ಗಲನ್ಮದ ಮೇದುರ ಮತ್ತಮತಂಗಜ ರಾಜಪತೇ', titleEn: '13. Radiant as Mahalakshmi Born of the Milk Ocean', attrKn: 'ಗಜರಾಜ ಗಂಭೀರ ನಡೆ, ತ್ರಿಭುವನ ಭೂಷಣೆ, ಕ್ಷೀರಸಾಗರೋದ್ಭವೆ ಕಮಲವಾಸಿನಿ ಶ್ರೀಮಹಾಲಕ್ಷ್ಮೀ ಸ್ವರೂಪಿಣಿ', img: ASHTALAKSHMI_PORTRAITS.GAJA_LAKSHMI || DURGA_32_PORTRAITS[0] },
          { titleKn: '೧೪. ಕಮಲದಳಾಮಲ ಕೋಮಲಕಾಂತಿ ಕಲಾಕಲಿತಾಮಲ ಭಾಲಲತೇ', titleEn: '14. Lotus-Petal Forehead & Swan-Like Graceful Gait', attrKn: 'ಕಮಲದಳದಂತೆ ನಿರ್ಮಲ ಹಣೆ, ರಾಜಹಂಸದಂತೆ ಮಂದಗಮನ, ಭಕ್ತರ ಕಣ್ಣುಗಳಿಗೆ ಅಮೃತದರ್ಶನ ನೀಡುವ ತಾಯಿ', img: BHAVANYASHTAKAM_PORTRAITS[0] || MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_KANAKA },
          { titleKn: '೧೫. ಕರಮುರಳೀರವ ವೀಜಿತಕೂಜಿತ ಲಜ್ಜಿತಕೋಕಿಲ ಮಂಜುಮತೇ', titleEn: '15. Melodious Flute Voice Humbled the Sweet Cuckoo', attrKn: 'ಕೋಗಿಲೆ-ವಂಶೀವಾದನವನ್ನೂ ಮೀರಿಸುವ ಮಧುರ ವಾಣಿ, ಮಲಯಪರ್ವತ-ಕಾನನ ನಿವಾಸಿನಿ ಸರಸ್ವತೀಮಯಿ ದೇವಿ', img: SARASWATI_VANDANA_VEENA_IMG || TRAILOKYANAYAKI_PORTRAITS[0] },
          { titleKn: '೧೬. ಕನಕನಕಚ್ಛವಿ ಕನಕವಿಲಾಸಿ ಪೀತವಸನ — ಚಂದ್ರನಿಭೇ', titleEn: '16. Glowing in Golden Yellow Silk Attire Adored by Devas', attrKn: 'ಚಂದ್ರನಿಗಿಂತ ಹೊಳೆಯುವ ಪೀತಾಂಬರ ರೇಷ್ಮೆ ವಸ್ತ್ರಧಾರಿಣಿ, ನಮಿಸುವ ದೇವತೆಗಳ ಕಿರೀಟ-ರತ್ನ ಕಾಂತಿಯ ಪಾದನಖಯುಕ್ತೆ', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.YELLOW_SILK_COMPASSION },
          { titleKn: '೧೭. ವಿಜಿತ ಸಹಸ್ರಕರೈಕ ಸಹಸ್ರಕರೈಕ ಶರೈಕನುತೇ — ತಾರಕಸಂಗರ ತಾರಕಜನನಿ', titleEn: '17. Mother of Kartikeya Who Slew Tarakasura & Honored by Suratha', attrKn: 'ಸಹಸ್ರ ಸೂರ್ಯತೇಜಸ್ವಿನಿ, ತಾರಕಾಸುರ ವಧಿಸಿದ ಷಣ್ಮುಖನ ತಾಯಿ, ಸುರಥ-ಸಮಾಧಿ ವೈಶ್ಯರಿಗೆ ವರನೀಡಿದ ಚಂಡಿಕಾ', img: NAVADURGA_SKANDAMATA_SHANMUKHA_IMG || SHAKTIPEETHA_PORTRAITS[1] },
          { titleKn: '೧೮. ಪದಕಮಲಂ ಕರುಣಾನಿಲಯೇ ವರಿವಸ್ಯತಿ ಯೋಽನುದಿನಂ ಸ ಶಿವೇ', titleEn: '18. Daily Worshipper of Your Lotus Feet Becomes Abode of Lakshmi', attrKn: 'ನಿನ್ನ ಪಾದಕಮಲ ಪೂಜಿಸುವವರು ನಿತ್ಯ ಶ್ರೀಮಂತಿಕೆ-ಸಂಪತ್ತಿಗೆ ಪಾತ್ರರಾಗುತ್ತಾರೆ — ಹೇ ಕರುಣಾಮಯಿ ಶಿವೇ!', img: MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI || MAHISHASURA_MARDINI_STANZA_PORTRAITS.YELLOW_SILK_COMPASSION },
          { titleKn: '೧೯. ಕನಕಲಸತ್ಕಲ ಸಿಂಧುಜಲೈರನುಷಿಂಚಿನುತೇ ಗುಣರಂಗಭುವಮ್', titleEn: '19. Sanctum Worshipped with Sacred Golden Waters (Vani & Shiva)', attrKn: 'ಸ್ವರ್ಣಕಲಶ ಜಲದಿಂದ ನಿನ್ನ ಪೀಠ ಅಭಿಷೇಕ ಮಾಡುವವರ ಹೃದಯದಲ್ಲಿ ವಾಣಿ-ಶಿವರೊಡನೆ ನೆಲೆಸುವ ಜಗನ್ಮಾತೆ', img: IMG_TRIDEVI_GRID || MAHISHASURA_MARDINI_STANZA_PORTRAITS.YELLOW_SILK_COMPASSION },
          { titleKn: '೨೦. ತವ ವಿಮಲೇಂದುಕುಲಂ ವದನೇಂದುಮಲಂ ಸಕಲಂ ನನು ಕೂಲಯತೇ', titleEn: '20. Spotless Moon-Like Face Cleansing Hearts Devoted to Shiva', attrKn: 'ಪೂರ್ಣಚಂದ್ರನಂತಹ ನಿರ್ಮಲ ಮುಖದಿಂದ ಮನದ ಮಲಿನತೆ ತೊಳೆದು ಶಿವನಾಮ ಭಕ್ತರಿಗೆ ಕೃಪೆದೋರುವ ಭವಾನಿ', img: BHAVANYASHTAKAM_PORTRAITS[1] || MAHISHASURA_MARDINI_STANZA_PORTRAITS.YELLOW_SILK_COMPASSION },
          { titleKn: '೨೧. ಮಯಿ ದೀನದಯಾಳುತಯಾ ಕೃಪಯೈವ ತ್ವಯಾ ಭವಿತವ್ಯಮುಮೇ', titleEn: '21. Compassionate Mother Uma — Cool Moonlight Removing All Afflictions', attrKn: 'ತಣ್ಣನೆಯ ಬೆಳದಿಂಗಳಂತೆ ಕಷ್ಟ-ತಾಪ ನಿವಾರಿಸಿ ಸಕಲ ಮಂಗಳ ಅನುಗ್ರಹಿಸು ತಾಯಿ ಉಮೇ — ಜಯ ಜಯ ಹೇ ಮಹಿಷಾಸುರಮರ್ದಿನಿ!', img: MAHISHASURA_MARDINI_STANZA_PORTRAITS.YELLOW_SILK_COMPASSION }
        ];
        const mf = mardini21[idx] || mardini21[idx % mardini21.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${mf.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${mf.titleEn}</span>
            </div>
            \${imgCardHtml(mf.img, mf.titleEn, 'default', mf.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${mf.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'durga-dwatrimshannamavali') {
        const durga32Pool = [
          DURGA_32_PORTRAITS[0], AYIGIRI_NANDINI_PORTRAITS[0], DURGA_32_PORTRAITS[1], AYIGIRI_NANDINI_PORTRAITS[1],
          BHAVANYASHTAKAM_PORTRAITS[0], BHAVANYASHTAKAM_PORTRAITS[1], MAHALAKSHMI_GOURI_PORTRAITS.VRISHABHARUDHA_MAHAGOURI,
          MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_KANAKA, SHAKTIPEETHA_PORTRAITS[1], SHAKTIPEETHA_PORTRAITS[3],
          TRIDEVI_PORTRAITS[1], TRAILOKYANAYAKI_PORTRAITS[0]
        ].filter(Boolean);
        const all32Names = [
          { n: 1, kn: '೧. ದುರ್ಗಾ', en: '1. Durga', desc: 'ದುರ್ಗತಿ ನಾಶಿನಿ' },
          { n: 2, kn: '೨. ದುರ್ಗಾರ್ತಿಶಮನೀ', en: '2. Durgartishamani', desc: 'ಕಷ್ಟ ಪರಿಹಾರಿಣಿ' },
          { n: 3, kn: '೩. ದುರ್ಗಾಪದ್ವಿನಿವಾರಿಣೀ', en: '3. Durgapadvinivarini', desc: 'ಆಪತ್ತು ನಿವಾರಿಣಿ' },
          { n: 4, kn: '೪. ದುರ್ಗಮಚ್ಛೇದಿನೀ', en: '4. Durgamacchedini', desc: 'ವಿಘ್ನ ಭೇದಿನಿ' },
          { n: 5, kn: '೫. ದುರ್ಗಸಾಧಿನೀ', en: '5. Durgasadhini', desc: 'ಸಾಧನಾ ಸಿದ್ಧಿದಾ' },
          { n: 6, kn: '೬. ದುರ್ಗನಾಶಿನೀ', en: '6. Durganashini', desc: 'ದುಷ್ಟಕೋಟೆ ಧ್ವಂಸಿನಿ' },
          { n: 7, kn: '೭. ದುರ್ಗತೋದ್ಧಾರಿಣೀ', en: '7. Durgatoddharini', desc: 'ಸಂಕಷ್ಟ ಉದ್ಧಾರಿಣಿ' },
          { n: 8, kn: '೮. ದುರ್ಗನಿಹಂತ್ರೀ', en: '8. Durganihantri', desc: 'ದುರ್ಗಾಸುರ ಸಂಹಾರಿಣಿ' },
          { n: 9, kn: '೯. ದುರ್ಗಮಾಪಹಾ', en: '9. Durgamapaha', desc: 'ದುಸ್ತರ ಭಯ ಹಾರಿಣಿ' },
          { n: 10, kn: '೧೦. ದುರ್ಗಮಜ್ಞಾನದಾ', en: '10. Durgamajnanada', desc: 'ಬ್ರಹ್ಮಜ್ಞಾನ ಪ್ರದಾಯಿನಿ' },
          { n: 11, kn: '೧೧. ದುರ್ಗದೈತ್ಯಲೋಕದವಾನಲಾ', en: '11. Durgadaityalokadavanala', desc: 'ದೈತ್ಯಕುಲ ದಾವಾಗ್ನಿ' },
          { n: 12, kn: '೧೨. ದುರ್ಗಮಾ', en: '12. Durgama', desc: 'ಅಗಮ್ಯ ಪರಾಶಕ್ತಿ' },
          { n: 13, kn: '೧೩. ದುರ್ಗಮಾಲೋಕಾ', en: '13. Durgamaloka', desc: 'ದಿವ್ಯ ಜ್ಯೋತಿ ಸ್ವರೂಪಿಣಿ' },
          { n: 14, kn: '೧೪. ದುರ್ಗಮಾತ್ಮಸ್ವರೂಪಿಣೀ', en: '14. Durgamatmaswarupini', desc: 'ಪರಮಾತ್ಮ ಸ್ವರೂಪಿಣಿ' },
          { n: 15, kn: '೧೫. ದುರ್ಗಮಾರ್ಗಪ್ರದಾ', en: '15. Durgamargaprada', desc: 'ಮೋಕ್ಷಮಾರ್ಗ ದರ್ಶಿನಿ' },
          { n: 16, kn: '೧೬. ದುರ್ಗಮವಿದ್ಯಾ', en: '16. Durgamavidya', desc: 'ಶ್ರೀವಿದ್ಯಾ ಸ್ವರೂಪಿಣಿ' },
          { n: 17, kn: '೧೭. ದುರ್ಗಮಾಶ್ರಿತಾ', en: '17. Durgamashrita', desc: 'ಮಹಾತ್ಮರ ಆಶ್ರಯದಾತೆ' },
          { n: 18, kn: '೧೮. ದುರ್ಗಮಜ್ಞಾನಸಂಸ್ಥಾನಾ', en: '18. Durgamajnanasamsthana', desc: 'ವೇದಾಂತ ಜ್ಞಾನನೆಲೆ' },
          { n: 19, kn: '೧೯. ದುರ್ಗಮಧ್ಯಾನಭಾಸಿನೀ', en: '19. Durgamadhyanabhasini', desc: 'ಯೋಗಿಗಳ ಧ್ಯಾನಪ್ರಕಾಶಿನಿ' },
          { n: 20, kn: '೨೦. ದುರ್ಗಮೋಹಾ', en: '20. Durgamoha', desc: 'ದೈತ್ಯ ವ್ಯಾಮೋಹಕಾರಿಣಿ' },
          { n: 21, kn: '೨೧. ದುರ್ಗಮಗಾ', en: '21. Durgamaga', desc: 'ತಪಸ್ಸಿನಿಂದ ಲಭ್ಯಳು' },
          { n: 22, kn: '೨೨. ದುರ್ಗಮಾರ್ಥಸ್ವರೂಪಿಣೀ', en: '22. Durgamarthaswarupini', desc: 'ಪರಮಾರ್ಥ ತತ್ತ್ವರೂಪಿಣಿ' },
          { n: 23, kn: '೨೩. ದುರ್ಗಮಾಸುರಸಂಹಂತ್ರೀ', en: '23. Durgamasurasamhantri', desc: 'ದುರ್ಗಮಾಸುರ ಸಂಹಾರಿಣಿ' },
          { n: 24, kn: '೨೪. ದುರ್ಗಮಾಯುಧಧಾರಿಣೀ', en: '24. Durgamayudhadharini', desc: 'ಅಮೋಘ ಆಯುಧಧಾರಿಣಿ' },
          { n: 25, kn: '೨೫. ದುರ್ಗಮಾಂಗೀ', en: '25. Durgamangi', desc: 'ದಿವ್ಯ ತೇಜೋಮಯ ಶರೀರೇ' },
          { n: 26, kn: '೨೬. ದುರ್ಗಮತಾ', en: '26. Durgamata', desc: 'ತರ್ಕಾತೀತ ಮಹಿಮಳು' },
          { n: 27, kn: '೨೭. ದುರ್ಗಮ್ಯಾ', en: '27. Durgamya', desc: 'ಅನನ್ಯ ಭಕ್ತಿಗಮ್ಯಳು' },
          { n: 28, kn: '೨೮. ದುರ್ಗಮೇಶ್ವರೀ', en: '28. Durgameshwari', desc: 'ಬ್ರಹ್ಮಾಂಡ ಸಾಮ್ರಾಜ್ಞಿ' },
          { n: 29, kn: '೨೯. ದುರ್ಗಭೀಮಾ', en: '29. Durgabhima', desc: 'ದುಷ್ಟರಿಗೆ ಭೀಮರೂಪಿಣಿ' },
          { n: 30, kn: '೩೦. ದುರ್ಗಭಾಮಾ', en: '30. Durgabhama', desc: 'ಸೌಮ್ಯ ಸೌಂದರ್ಯಲಹರಿ' },
          { n: 31, kn: '೩೧. ದುರ್ಗಭಾ', en: '31. Durgabha', desc: 'ಕೋಟಿಸೂರ್ಯ ಪ್ರಭಾಮಯಿ' },
          { n: 32, kn: '೩೨. ದುರ್ಗದಾರಿಣೀ', en: '32. Durgadarini', desc: 'ಸಂಸಾರಬಂಧನ ವಿದಾರಿಣಿ' }
        ];
        const ranges = [[0, 5], [5, 11], [11, 17], [17, 24], [24, 32]];
        if (idx >= 0 && idx <= 4) {
          const [sIdx, eIdx] = ranges[idx];
          const slice = all32Names.slice(sIdx, eIdx);
          return \`
            <div class="w-full bg-[#1C1410] border-b border-amber-500/35 text-white overflow-hidden">
              <div class="px-4 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">ಶ್ಲೋಕ #\${idx + 1} · ಶ್ರೀ ದುರ್ಗಾ ದ್ವಾತ್ರಿಂಶನ್ನಾಮಾವಳಿ ದರ್ಶನ (ನಾಮಗಳು \${sIdx + 1} ರಿಂದ \${eIdx})</span>
                <span class="text-[11px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Durga Names \${sIdx + 1}–\${eIdx} of 32</span>
              </div>
              <div class="p-3 bg-[#140E0B] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                \${slice.map(item => \`
                  <div class="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col justify-between">
                    <div class="px-2.5 py-1 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
                      <span class="text-[11px] font-bold text-amber-300 font-serif-sacred truncate">\${item.kn}</span>
                    </div>
                    \${imgCardHtml(durga32Pool[(item.n - 1) % durga32Pool.length] || IMG_DEVI, item.en, 'compactGrid', item.kn)}
                    <div class="px-2 py-1.5 bg-[#1C1613] border-t border-amber-500/20 text-center">
                      <div class="text-[10px] font-semibold text-amber-200 truncate">\${item.en}</div>
                      <div class="text-[10px] text-stone-300 truncate">\${item.desc}</div>
                    </div>
                  </div>
                \`).join('')}
              </div>
            </div>
          \`;
        }
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ಲೋಕ #೬ (ಫಲಶ್ರುತಿ) · ಶ್ರೀ ದುರ್ಗಾ ೩೨ ನಾಮಮಾಲಾ ಸಂಪೂರ್ಣ ಅಭಯ ದರ್ಶನ</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">32 Names of Durga Phalashruti</span>
            </div>
            \${imgCardHtml(DURGA_32_PORTRAITS[1] || DURGA_32_PORTRAITS[0] || IMG_DEVI, '32 Names of Durga Phalashruti', 'default', 'ದುರ್ಗಾ ೩೨ ನಾಮಮಾಲಾ')}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">ದುರ್ಗಾ ದ್ವಾತ್ರಿಂಶನ್ನಾಮಮಾಲಾ ಪಠಣದಿಂದ ಶತ್ರುಭಯ, ದುರ್ಗಮ ಸಂಕಷ್ಟ ಮತ್ತು ರೋಗಗಳಿಂದ ನಿಶ್ಚಿತ ವಿಮುಕ್ತಿ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'yantrodharaka-hanumat-stotram') {
        const hanumanStanzas = [
          { titleKn: '೧. ನಮಾಮಿ ದೂತಂ ರಾಮಸ್ಯ ಸುಖದಂ ಚ ಸುರದ್ರುಮಮ್ — ಪೀನವೃತ್ತ ಮಹಾಬಾಹು ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ', titleEn: '1. Sri Rama-Duta & Kalpavriksha Seated in Yantrodharaka Chakra', attrKn: 'ಶ್ರೀರಾಮಚಂದ್ರನ ದೂತ · ಕಲ್ಪವೃಕ್ಷ ಸ್ವರೂಪ · ವ್ಯಾಸತೀರ್ಥರಿಂದ ಪ್ರತಿಷ್ಠಾಪಿತ ಷಟ್ಕೋನ ಯಂತ್ರಮಧ್ಯಸ್ಥ ಪದ್ಮಾಸನ ಆಂಜನೇಯ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[0] },
          { titleKn: '೨. ನಾನಾರತ್ನ ಸಮಾಯುಕ್ತ ಕುಂಡಲಾದಿ ವಿರಾಜಿತಮ್ — ಸದಾ ರಾಮಾಂಘ್ರಿ ಭಕ್ತ ಯಂತ್ರೋದ್ಧಾರಕ ಪ್ರಾಣದೇವರು', titleEn: '2. Adorned with Gem-Earrings & Absorbed in Sri Rama\\'s Lotus Feet', attrKn: 'ನವರತ್ನ ಕುಂಡಲಾದಿ ಆಭರಣಗಳಿಂದ ಶೋಭಿಸುವ · ಸದಾ ಶ್ರೀರಾಮ ಪಾದಧ್ಯಾನನಿರತ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[1] },
          { titleKn: '೩. ರಾಷ್ಟ್ರೌಘ ಶಮನಂ ದಿವ್ಯಂ — ಸಕಲ ಗ್ರಹ, ಭೂತ, ಪ್ರೇತ, ಪಿಶಾಚ ಮತ್ತು ರೋಗ ನಿವಾರಕ ಹನುಮಂತ', titleEn: '3. Destroyer of Epidemics, Planetary Afflictions & Evil Forces', attrKn: 'ದೇಶದ ಆಪತ್ತು, ದುಷ್ಟಗ್ರಹ ಬಾಧೆ, ಭೂತ-ಪ್ರೇತ ಭಯ ಮತ್ತು ಮಹಾರೋಗಗಳನ್ನು ನಿವಾರಿಸುವ ವಜ್ರದೇಹಿ ಆಂಜನೇಯ', img: JAPA_PORTRAITS.RUDRATMAKA_HANUMAN || YANTRODHARAKA_HANUMAN_PORTRAITS[0] },
          { titleKn: '೪. ವಜ್ರದೇಹಂ ಮಹಾವೀರಂ — ಸಂಜೀವಿನಿ ಪರ್ವತೋದ್ಧಾರಕ ಪ್ರಾಣದೇವರು', titleEn: '4. Vajra-Deha Mahavira Bearer of Sanjeevini Mountain', attrKn: 'ವಜ್ರದಂತೆ ಅಭೇದ್ಯ ಶರೀರ · ಸಂಜೀವಿನಿ ಪರ್ವತವನ್ನೇ ತಂದು ಪ್ರಾಣದಾನ ಮಾಡುವ ಮಹಾವೀರ ಹನುಮಂತ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[0] },
          { titleKn: '೫. ತ್ರಿವಾರಂ ಯಃ ಪಠೇನ್ನಿತ್ಯಂ — ವಿದ್ಯಾ, ಬುದ್ಧಿ, ಯಶಸ್ಸು ಮತ್ತು ವಿಜಯ ಪ್ರದಾಯಕ ಹನುಮಂತ', titleEn: '5. Bestower of Supreme Intelligence, Eloquence & Victory', attrKn: 'ಪ್ರತಿದಿನ ಮೂರು ಬಾರಿ ಪಠಿಸುವ ಭಕ್ತರಿಗೆ ಸಕಲ ವಿದ್ಯಾ, ಬುದ್ಧಿಶಕ್ತಿ, ಕೀರ್ತಿ ಮತ್ತು ಕಾರ್ಯಸಿದ್ಧಿ ನೀಡುವ ಹನುಮಂತ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[1] },
          { titleKn: '೬. ಕವಚಂ ವಾಯುಪುತ್ರಸ್ಯ — ವಾನರಮಾಲಾ ಪರಿವೃತ ಷಟ್ಕೋನ ಶ್ರೀ ಯಂತ್ರೋದ್ಧಾರಕ ಚಕ್ರ ದರ್ಶನ', titleEn: '6. Sacred Hexagonal Sri Yantrodharaka Chakra with Vanara-Mala Ring', attrKn: 'ರಾಮ-ತಾರಕ ಬೀಜಾಕ್ಷರ ಹಾಗೂ ಪ್ರದಕ್ಷಿಣ ವಾನರಮಾಲೆಯಿಂದ ಆವೃತವಾದ ಹಂಪಿಯ ಚಕ್ರತೀರ್ಥ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮಂತ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[0] },
          { titleKn: '೭. ಸೀತಾನ್ವೇಷಣ ತತ್ಪರಂ — ಲಂಕಾದಹನ ಮತ್ತು ಅಕ್ಷಯಕುಮಾರ ಸಂಹಾರಕ ವೀರಾಂಜನೇಯ', titleEn: '7. Finder of Mother Sita & Conqueror of Lanka', attrKn: 'ಶ್ರೀ ಸೀತಾಮಾತೆಯ ಶೋಧಕ · ಸಮುದ್ರಲಂಘನ ಮಾಡಿ ಲಂಕಾದಹನಗೈದ ಅಪ್ರತಿಮ ಪರಾಕ್ರಮಿ ಹನುಮಂತ', img: JAPA_PORTRAITS.RUDRATMAKA_HANUMAN || YANTRODHARAKA_HANUMAN_PORTRAITS[1] },
          { titleKn: '೮. ಭಕ್ತಾಭೀಷ್ಟ ಫಲಪ್ರದಂ — ಕಾರಾಗೃಹ, ಸಾಲ, ಶತ್ರು ಮತ್ತು ರಾಜಭಯ ವಿಮೋಚಕ ಹನುಮಂತ', titleEn: '8. Liberator from Debt, Enmity, Bondage & Fear', attrKn: 'ಶರಣಾಗತ ಭಕ್ತರ ಸಾಲಬಾಧೆ, ಶತ್ರುಕಾಟ, ಬಂಧನ ಮತ್ತು ಭಯಗಳನ್ನು ತಕ್ಷಣವೇ ಪರಿಹರಿಸುವ ಕರುಣಾಸಾಗರ ಹನುಮಂತ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[1] },
          { titleKn: '೯. ಶ್ರೀ ವ್ಯಾಸತೀರ್ಥ ಯತಿವರ್ಯ ಕೃತ ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮತ್ ಸ್ತೋತ್ರ ಫಲಶ್ರುತಿ', titleEn: '9. Phalashruti — Grace of Sri Vyasatirtha\\'s Yantrodharaka Hanuman', attrKn: 'ಶ್ರೀ ವ್ಯಾಸರಾಜ ಗುರುಸಾರ್ವಭೌಮರು ರಚಿಸಿದ ಈ ಸ್ತೋತ್ರ ಪಠಣದಿಂದ ಸಕಲ ಇಷ್ಟಾರ್ಥ ಸಿದ್ಧಿ ಹಾಗೂ ಶ್ರೀರಾಮ-ಹನುಮ ಕೃಪೆ', img: YANTRODHARAKA_HANUMAN_PORTRAITS[0] }
        ];
        const yh = hanumanStanzas[idx] || hanumanStanzas[idx % hanumanStanzas.length];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${yh.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${yh.titleEn}</span>
            </div>
            \${imgCardHtml(yh.img, yh.titleEn, 'default', yh.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">\${yh.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'shani-kavacham-barbarika-gayatri') {
        if (idx >= 8 && idx <= 20) {
          const dasharathaShaniVisuals = [
            { titleKn: '೧. ಸರಸ್ವತೀ-ಗಣಪತಿ ಧ್ಯಾನ & ರಾಜಾ ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಾರಂಭ', titleEn: '1. Dasharatha Meditating on Saraswati & Vinayaka', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧', attrKn: 'ಸರಸ್ವತೀ ದೇವಿ ಮತ್ತು ವಿನಾಯಕನನ್ನು ಧ್ಯಾನಿಸಿ ರಾಜಾ ದಶರಥನು ರಚಿಸಿದ ಪವಿತ್ರ ಶನಿ ಸ್ತೋತ್ರದ ಪ್ರಾರಂಭ', img: NAVAGRAHA_DEITY_PORTRAITS[6] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೨. ನಮಃ ಕೃಷ್ಣಾಯ ನೀಲಾಯ ಶಿತಿಕಂಠನಿಭಾಯ ಚ', titleEn: '2. Dark & Blue-Lotus Radiant Shanaishchara', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೨', attrKn: 'ನೀಲಕಂಠ ಶಿವನ ಕಾಂತಿಗೆ ಸಮನಾದ ನೀಲಮಯೂಖ ಹಾಗೂ ನೀಲೋತ್ಪಲಪ್ರಭ ಶನಿದೇವರಿಗೆ ಪ್ರಣಾಮ', img: SHANI_KAVACHA_PORTRAITS[0] || NAVAGRAHA_DEITY_PORTRAITS[6] },
            { titleKn: '೩. ನಮೋ ನಿರ್ಮಾಂಸದೇಹಾಯ ದೀರ್ಘಶ್ಮಶ್ರುಜಟಾಯ ಚ', titleEn: '3. Ascetic Frame, Long Beard & Wide-Eyed Shani', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೩', attrKn: 'ತಪಸ್ವಿ ಕೃಶದೇಹ, ದೀರ್ಘಜಟೆ, ವಿಶಾಲನೇತ್ರ ಮತ್ತು ಭಯಾನಕ ತೇಜಸ್ವಿ ಶನೈಶ್ಚರ ಸ್ವರೂಪ', img: SHANI_KAVACHA_BODY_PORTRAITS[0] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೪. ನಮಃ ಪರುಷಗಾತ್ರಾಯ ಸ್ಥೂಲರೋಮಾಯ ವೈ ನಮಃ', titleEn: '4. Austere Form Ever Absorbed in Penance', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೪', attrKn: 'ನಿತ್ಯ ತಪಸ್ಸಿನಲ್ಲಿ ನಿರತರಾದ ಪರುಷಗಾತ್ರ, ನಿತ್ಯತೃಪ್ತ ಶನೈಶ್ಚರರಿಗೆ ವಂದನೆಗಳು', img: SHANI_KAVACHA_BODY_PORTRAITS[1] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೫. ನಮಃ ಕಾಲಾಗ್ನಿರೂಪಾಯ ಕೃತಾಂತಕ ನಮೋಽಸ್ತು ತೇ', titleEn: '5. Kalagni-Rupa Dispenser of Dharma & Karma', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೫', attrKn: 'ಪ್ರಳಯಾಗ್ನಿ ಸ್ವರೂಪ ಮತ್ತು ದುರ್ನಿರೀಕ್ಷ್ಯ ತೇಜಸ್ಸುಳ್ಳ ಕೃತಾಂತಕ ಶನಿದೇವ', img: SHANI_KAVACHA_BODY_PORTRAITS[2] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೬. ನಮೋ ಘೋರಾಯ ರೌದ್ರಾಯ ಭೀಷಣಾಯ ಕರಾಳಿನೇ', titleEn: '6. Fierce Sovereign of Cosmic Time (Sarva-Bhaksha)', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೬', attrKn: 'ಸಮಸ್ತವನ್ನೂ ಕಾಲಚಕ್ರದಲ್ಲಿ ನಿಯಂತ್ರಿಸುವ ಘೋರ-ರೌದ್ರ ಸ್ವರೂಪದ ಶನೈಶ್ಚರ', img: SHANI_KAVACHA_BODY_PORTRAITS[3] || SHANI_KAVACHA_PORTRAITS[1] },
            { titleKn: '೭. ಸೂರ್ಯಪುತ್ರ ನಮಸ್ತೇಽಸ್ತು ಭಾಸ್ಕರೇ ಭಯದಾಯಕ', titleEn: '7. Son of Surya with Downcast Gaze', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೭', attrKn: 'ಅಧೋದೃಷ್ಟಿ ಮತ್ತು ಶ್ಯಾಮಲ ದೇಹವುಳ್ಳ ಸೂರ್ಯಪುತ್ರ ಶನಿದೇವರಿಗೆ ನಮಸ್ಕಾರ', img: SHANI_KAVACHA_BODY_PORTRAITS[4] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೮. ನಮೋ ಮಂದಗತೇ ತುಭ್ಯಂ ನಿಸ್ತ್ರಿಂಶಾಯ ನಮೋ ನಮಃ', titleEn: '8. Slow-Moving Yogi Wielding the Sword of Detachment', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೮', attrKn: 'ತಪಸ್ಸಿನಿಂದ ದೇಹವನ್ನು ಶುದ್ಧೀಕರಿಸಿ ನಿತ್ಯ ಯೋಗರತರಾಗಿರುವ ಮಂದಗತಿ ಶನಿದೇವ', img: SHANI_KAVACHA_BODY_PORTRAITS[5] || NAVAGRAHA_DEITY_PORTRAITS[6] },
            { titleKn: '೯. ನಮಸ್ತೇ ಜ್ಞಾನನೇತ್ರಾಯ ಕಾಶ್ಯಪಾತ್ಮಜಸೂನವೇ', titleEn: '9. Jnananetra Shani — Bestower & Remover of Kingdoms', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೯', attrKn: 'ಪ್ರಸನ್ನರಾದರೆ ಸಾಮ್ರಾಜ್ಯ ನೀಡುವ, ಜ್ಞಾನನೇತ್ರವುಳ್ಳ ಕಶ್ಯಪ ಪೌತ್ರ ಶನೈಶ್ಚರ', img: NAVAGRAHA_DEITY_PORTRAITS[6] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೧೦. ದೇವಾಸುರಮನುಷ್ಯಾಶ್ಚ ಪಶುಪಕ್ಷಿಸರೀಸೃಪಾಃ', titleEn: '10. Universal Authority Over Devas, Asuras & All Beings', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೦', attrKn: 'ದೇವ-ಅಸುರ-ಮಾನವ-ಪ್ರಾಣಿಗಳೆಲ್ಲವೂ ಸೌರಿಯ ಕೃಪೆ ಅಥವಾ ದೃಷ್ಟಿಗೆ ಅಧೀನವೆಂಬ ದರ್ಶನ', img: SHANI_KAVACHA_PORTRAITS[0] || NAVAGRAHA_DEITY_PORTRAITS[6] },
            { titleKn: '೧೧. ಬ್ರಹ್ಮಾ ಶಕ್ರೋ ಯಮಶ್ಚೈವ ಋಷಯಃ ಸಪ್ತತಾರಕಾಃ', titleEn: '11. Cosmic Gaze Reached Across Celestials & Sages', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೧', attrKn: 'ಗ್ರಹಾಧಿಪತಿ ಶನಿಯ ಪ್ರಭಾವವು ದೇವ-ಋಷಿ-ನಕ್ಷತ್ರ ಮಂಡಲದವರೆಗೂ ವ್ಯಾಪಿಸಿದೆ', img: SHANI_KAVACHA_BODY_PORTRAITS[5] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೧೨. ದೇಶಾ ನಗರಗ್ರಾಮಾಶ್ಚ ದ್ವೀಪಾಶ್ಚೈವಾದ್ರಯಸ್ತಥಾ', titleEn: '12. Nations, Cities & Mountains Under Shani\\'s Gaze', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೨', attrKn: 'ದೇಶ-ನಗರ-ಪರ್ವತಾದಿ ಸಮಸ್ತ ಜಗತ್ತಿನ ಧರ್ಮನಿಯಂತ್ರಣ ಮಾಡುವ ಶನೈಶ್ಚರ ತೇಜಸ್ಸು', img: SHANI_KAVACHA_BODY_PORTRAITS[4] || SHANI_KAVACHA_PORTRAITS[0] },
            { titleKn: '೧೩. ಪ್ರಸಾದಂ ಕುರು ಮೇ ಸೌರೇ — ದಶರಥ ಕೃತ ಶನಿ ಸ್ತೋತ್ರ ಸಮರ್ಪಣೆ', titleEn: '13. Prayer for Forgiveness, Grace & Universal Welfare', bodyPartsKn: 'ದಶರಥ ಕೃತ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ · ಶ್ಲೋಕ ೧೩', attrKn: 'ಶರಣಾಗತನ ಅಪರಾಧಗಳನ್ನು ಕ್ಷಮಿಸಿ ಸರ್ವಭೂತಹಿತಕ್ಕಾಗಿ ಅನುಗ್ರಹಿಸು ಹೇ ಸೌರಿಯೇ!', img: NAVAGRAHA_DEITY_PORTRAITS[6] || SHANI_KAVACHA_PORTRAITS[0] }
          ];
          const ds = dasharathaShaniVisuals[idx - 8] || dasharathaShaniVisuals[0];
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${ds.titleKn}</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${ds.titleEn}</span>
              </div>
              \${imgCardHtml(ds.img, ds.titleEn, 'default', ds.titleKn)}
              <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
                <div class="text-[11px] font-bold text-amber-300 font-serif-sacred">\${ds.bodyPartsKn}</div>
                <div class="text-[11px] text-stone-200 leading-snug">\${ds.attrKn}</div>
              </div>
            </div>
          \`;
        }
        const shaniKavachaStanzas = [
          { titleKn: '೧. ಶಿರಸ್ಸು, ಮುಖ ಮತ್ತು ಕಣ್ಣು-ಕಿವಿ ರಕ್ಷಣೆ — ಶಿರೋ ಮೇ ಶನೈಶ್ಚರಃ ಪಾತು', titleEn: '1. Shani Protecting Head (Shiras), Face (Mukha) & Eyes', bodyPartsKn: 'ರಕ್ಷಾ ಅಂಗಗಳು: ಶಿರಸ್ಸು (ಶನೈಶ್ಚರ) · ಮುಖ (ದುಃಖಹರ) · ಕಣ್ಣು-ಕಿವಿ (ನೀಲವಸ್ತ್ರ)', attrKn: 'ಕರುಣಾಮಯಿ ಶನೈಶ್ಚರನು ಶಿರಸ್ಸನ್ನು, ಆರ್ತಿನಾಶಕನು ಮುಖವನ್ನು ಮತ್ತು ನೀಲಾಂಬರನು ಕಣ್ಣು-ಕಿವಿಗಳನ್ನು ರಕ್ಷಿಸುವ ದೇಹ-ಕವಚ ದರ್ಶನ', img: SHANI_KAVACHA_BODY_PORTRAITS[0] || SHANI_KAVACHA_PORTRAITS[0] },
          { titleKn: '೨. ಮೂಗು, ಕಂಠ ಮತ್ತು ಭುಜಗಳ ರಕ್ಷಣೆ — ಕೃಷ್ಣಾಂಗ-ಶಿತಿಕಂಠ-ಸುಭುಜ ಕವಚ', titleEn: '2. Shani Protecting Nose (Nasa), Throat (Kantha) & Arms (Bhuja)', bodyPartsKn: 'ರಕ್ಷಾ ಅಂಗಗಳು: ನಾಸಿಕ/ಮೂಗು (ಕೃಷ್ಣಾಂಗ) · ಕಂಠ (ಶಿತಿಕಂಠ) · ಭುಜಗಳು (ಸುಭುಜ)', attrKn: 'ಶ್ಯಾಮಲ ಕೃಷ್ಣಾಂಗನು ನಾಸಿಕವನ್ನು, ಶಿತಿಕಂಠನು ಕಂಠವನ್ನು ಮತ್ತು ನೀಲೋತ್ಪಲಪ್ರಭನು ಎರಡೂ ಭುಜಗಳನ್ನು ಕಾಯುವ ದೇಹ-ಕವಚ', img: SHANI_KAVACHA_BODY_PORTRAITS[1] || SHANI_KAVACHA_PORTRAITS[0] },
          { titleKn: '೩. ಹೃದಯ, ಉದರ, ಸೊಂಟ ಮತ್ತು ತೊಡೆ ರಕ್ಷಣೆ — ಹೃದಯಂ-ಶುಷ್ಕೋದರ-ವಿಕಟ-ಘೋರರೂಪ', titleEn: '3. Shani Protecting Heart (Hridaya), Abdomen, Waist & Thighs', bodyPartsKn: 'ರಕ್ಷಾ ಅಂಗಗಳು: ಹೃದಯ · ಉದರ (ಶುಷ್ಕೋದರ) · ಕಟಿ/ಸೊಂಟ (ವಿಕಟ) · ತೊಡೆಗಳು (ಘೋರರೂಪ)', attrKn: 'ಭಕ್ತರ ಹೃದಯದಲ್ಲಿ ಪ್ರಾಣರಕ್ಷಕನಾಗಿ, ಉದರ-ಸೊಂಟ-ತೊಡೆಗಳಲ್ಲಿ ವಜ್ರಕವಚವಾಗಿ ನೆಲೆಸಿ ಬಲ-ಧೈರ್ಯ ತುಂಬುವ ಶನಿದೇವ', img: SHANI_KAVACHA_BODY_PORTRAITS[2] || SHANI_KAVACHA_PORTRAITS[0] },
          { titleKn: '೪. ಮಂಡಿ, ಕಣಕಾಲು, ಹಿಮ್ಮಡಿ ಮತ್ತು ಪಾದ ರಕ್ಷಣೆ — ದೀರ್ಘ-ಮಂಗಲಪ್ರದ-ಗುಣಾಕರ-ಪಂಗುಪಾದ', titleEn: '4. Shani Protecting Knees (Janu), Calves, Ankles & Feet (Pada)', bodyPartsKn: 'ರಕ್ಷಾ ಅಂಗಗಳು: ಮಂಡಿ (ದೀರ್ಘ) · ಜಂಘೆ/ಮೊಣಕಾಲು (ಮಂಗಲಪ್ರದ) · ಗುಲ್ಫ (ಗುಣಾಕರ) · ಪಾದಗಳು (ಪಂಗುಪಾದ)', attrKn: 'ನಡೆಯುವ ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲೂ ಧರ್ಮಮಾರ್ಗದಲ್ಲಿ ಮುನ್ನಡೆಸಿ, ಪಾದ-ಮಂಡಿ-ಕಣಕಾಲುಗಳನ್ನು ಕಾಪಾಡುವ ಶನೈಶ್ಚರ', img: SHANI_KAVACHA_BODY_PORTRAITS[3] || SHANI_KAVACHA_PORTRAITS[1] },
          { titleKn: '೫. ಸರ್ವಾಂಗ ವಜ್ರಪಂಜರ ಶನಿ ಕವಚ — ಸರ್ವಾಂಗಂ ಕಾಲಪುತ್ರಃ ಪಾತು', titleEn: '5. Sarvanga Complete Body Armor Protected by Kalaputra Shani', bodyPartsKn: 'ರಕ್ಷಾ ಅಂಗಗಳು: ಶಿರಸ್ಸಿನಿಂದ ಪಾದದವರೆಗೆ ಸಮಸ್ತ ಅಂಗಾಂಗ ಮತ್ತು ಸಪ್ತಚಕ್ರಗಳು', attrKn: 'ಕಾಲಪುತ್ರ ಸೂರ್ಯಸುತನು ಭಕ್ತನ ಸಂಪೂರ್ಣ ಶರೀರದ ಸುತ್ತಲೂ ದಿವ್ಯ ನೀಲ ತೇಜೋಮಯ ರಕ್ಷಾಕವಚವಾಗಿ ನಿಂತ ದರ್ಶನ', img: SHANI_KAVACHA_BODY_PORTRAITS[4] || SHANI_KAVACHA_PORTRAITS[0] },
          { titleKn: '೬. ದ್ವಾದಶ-ಜನ್ಮ-ದ್ವಿತೀಯ ರಾಶಿ (ಸಾಡೇಸಾತಿ) ರಕ್ಷಣೆ — ಸೂರ್ಯಪುತ್ರ ಪ್ರಸನ್ನತೆ', titleEn: '6. Sade Sati Protection (12th, 1st & 2nd Houses Transit)', bodyPartsKn: 'ಗೋಚಾರ ರಕ್ಷೆ: ೧೨ನೇ (ವ್ಯಯ), ೧ನೇ (ಜನ್ಮ), ೨ನೇ (ಧನ) ಸ್ಥಾನ ಶನಿ ಪ್ರಸನ್ನತೆ', attrKn: 'ಶನಿಯು ದ್ವಾದಶ, ಜನ್ಮ ಅಥವಾ ದ್ವಿತೀಯ ಭಾವದಲ್ಲಿದ್ದರೂ ಈ ಕವಚ ಪಠಣದಿಂದ ಯಾವುದೇ ಪೀಡೆಯಾಗದೆ ಶನಿ ಅನುಗ್ರಹ ಪ್ರಾಪ್ತಿ', img: SHANI_KAVACHA_BODY_PORTRAITS[5] || NAVAGRAHA_DEITY_PORTRAITS[6] },
          { titleKn: '೭. ಸಪ್ತಮ-ಅಷ್ಟಮ-ಕಂಟಕ ಶನಿ ಸ್ಥಾನ ರಕ್ಷಣೆ — ಸರ್ವದಾ ಪ್ರೀತಿಪೂರ್ವಕ ಅನುಗ್ರಹ', titleEn: '7. Ashtama & Kantaka Shani Protection (7th & 8th Houses)', bodyPartsKn: 'ಗೋಚಾರ ರಕ್ಷೆ: ೭, ೮, ೧೨, ೧, ೨ ಭಾವಗಳಲ್ಲಿ ಸದಾ ಶುಭ-ರಕ್ಷಣೆ', attrKn: 'ಸಪ್ತಮ ಮತ್ತು ಅಷ್ಟಮ ಸ್ಥಾನದಲ್ಲೂ ಶನಿದೇವನು ದುಃಖವನ್ನು ದೂರಮಾಡಿ ಪ್ರಸನ್ನನಾಗಿ ರಕ್ಷಣೆ ನೀಡುತ್ತಾನೆ', img: SHANI_KAVACHA_PORTRAITS[0] || SHANI_KAVACHA_BODY_PORTRAITS[5] },
          { titleKn: '೮. ಶನೈಶ್ಚರ ಕವಚ ಫಲಶ್ರುತಿಃ — ಭಯನಾಶ, ಸಂತತಿ, ಆಯುಷ್ಯ ಮತ್ತು ಐಶ್ವರ್ಯ ಪ್ರಾಪ್ತಿ', titleEn: '8. Shani Kavacha Phalashruti — Freedom from Anxiety & Prosperity', bodyPartsKn: 'ಫಲಶ್ರುತಿ: ನಿತ್ಯ ಪಠಣದಿಂದ ಭಯವಿನಾಶ, ದೀರ್ಘಾಯುಷ್ಯ ಮತ್ತು ವಂಶಾಭಿವೃದ್ಧಿ', attrKn: 'ನಿತ್ಯ ಭಕ್ತಿಯಿಂದ ಶನಿಕವಚ ಪಠಿಸುವವರು ಸಮಸ್ತ ಚಿಂತೆಗಳಿಂದ ಮುಕ್ತರಾಗಿ ಸುಖ-ಸಂಪತ್ತು-ಸಂತಾನಭಾಗ್ಯ ಪಡೆಯುತ್ತಾರೆ', img: NAVAGRAHA_DEITY_PORTRAITS[6] || SHANI_KAVACHA_PORTRAITS[0] }
        ];
        const sk = shaniKavachaStanzas[idx] || shaniKavachaStanzas[0];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${sk.titleKn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${sk.titleEn}</span>
            </div>
            \${imgCardHtml(sk.img, sk.titleEn, 'default', sk.titleKn)}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
              <div class="text-[11px] font-bold text-amber-300 font-serif-sacred">\${sk.bodyPartsKn}</div>
              <div class="text-[11px] text-stone-200 leading-snug">\${sk.attrKn}</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'barbareeka-gayatri-mantra') {
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ವೀರ ಬರ್ಬರೀಕ (ಖಾಟು ಶ್ಯಾಮ್) ಗಾಯತ್ರೀ ಮಂತ್ರ ದರ್ಶನ — ತೀನ್ ಬಾಣ ಧಾರಿ</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Veera Barbarika (Morvi-Nandana)</span>
            </div>
            \${imgCardHtml(BARBARIKA_DEITY_IMG, 'Veera Barbarika', 'default', 'ಶ್ರೀ ವೀರ ಬರ್ಬರೀಕ (ಖಾಟು ಶ್ಯಾಮ್)')}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
              <div class="text-[11px] text-amber-200 leading-snug">ಮೋರ್ವೀನಂದನ · ಭೀಮಪೌತ್ರ · ಕಾಮಾಖ್ಯಾ ವರಪ್ರಸಾದದ ಮೂರು ಅಮೋಘ ಬಾಣಗಳನ್ನು ಧರಿಸಿ ಸೋತವರಿಗೆ ಆಸರೆಯಾಗುವ ವೀರ ಬರ್ಬರೀಕ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'devyaparadha-kshamapana-stotram') {
        const dp = DEVYAPARADHA_THEMES[idx % DEVYAPARADHA_THEMES.length];
        const dpPool = [IMG_DEVI, IMG_NAVADURGA, (DEITY_VISUALS.saraswati_lakshmi).imageUrl, MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_KANAKA, (DEITY_VISUALS.ganesha).imageUrl, (DEITY_VISUALS.shiva).imageUrl].filter(Boolean);
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${dp.titleKn}</span>
              <span class="text-[11px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100">\${dp.subtitleKn}</span>
            </div>
            \${imgCardHtml(dpPool[idx % dpPool.length], dp.en, 'default', dp.titleKn)}
          </div>
        \`;
      }
      if (mantraId === 'traiyambaka-stotram') {
        if (idx === 1) {
          const shivaDwadashaForms = [
            { nameKn: '೧. ಶ್ರೀ ಭಗವನ್', nameEn: '1. Sri Bhagavan', descKn: 'ಷಡ್ಗುಣೈಶ್ವರ್ಯ ಸಂಪನ್ನನಾದ ಸರ್ವಶ್ರೇಷ್ಠ ಪರಮೇಶ್ವರ ಶಿವ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.BHAGAVAN },
            { nameKn: '೨. ಶ್ರೀ ವಿಶ್ವೇಶ್ವರಾಯ', nameEn: '2. Sri Vishweshwara', descKn: 'ಸಕಲ ಬ್ರಹ್ಮಾಂಡದ ಅಧಿಪತಿಯಾದ ಕಾಶೀ ವಿಶ್ವನಾಥ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.VISHWESHWARA },
            { nameKn: '೩. ಶ್ರೀ ಮಹಾದೇವಾಯ', nameEn: '3. Sri Mahadeva (Adiyogi)', descKn: 'ಕೈಲಾಸ ಪರ್ವತದ ಮೇಲೆ ಧ್ಯಾನಮಗ್ನನಾದ ಆದಿಯೋಗಿ ಮಹಾದೇವ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.MAHADEVA },
            { nameKn: '೪. ಶ್ರೀ ತ್ರಯಂಬಕಾಯ', nameEn: '4. Sri Tryambaka', descKn: 'ಸೂರ್ಯ-ಚಂದ್ರ-ಅಗ್ನಿ ತ್ರಿನೇತ್ರಧಾರಿ ಮುಕ್ಕಣ್ಣ ತ್ರಯಂಬಕೇಶ್ವರ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.TRYAMBAKA },
            { nameKn: '೫. ಶ್ರೀ ತ್ರಿಪುರಾಂತಕಾಯ', nameEn: '5. Sri Tripurantaka', descKn: 'ಮೇರು ಧನುಸ್ಸು ಹಿಡಿದು ತ್ರಿಪುರಗಳನ್ನು ಸಂಹರಿಸಿದ ದಿವ್ಯ ರಥಾರೂಢ ಶಿವ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.TRIPURANTAKA },
            { nameKn: '೬. ಶ್ರೀ ತ್ರಿಕಾಗ್ನಿಕಾಲಾಯ', nameEn: '6. Sri Trikagnikala', descKn: 'ಗಾರ್ಹಪತ್ಯ-ಆಹವನೀಯ-ದಕ್ಷಿಣಾಗ್ನಿ ಹಾಗೂ ಮಹಾಕಾಲಚಕ್ರ ನಿಯಾಮಕ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.TRIKAGNIKALA },
            { nameKn: '೭. ಶ್ರೀ ಕಾಲಾಗ್ನಿರುದ್ರಾಯ', nameEn: '7. Sri Kalagnirudra', descKn: 'ಪ್ರಳಯಾಗ್ನಿಯಂತೆ ಅಜ್ಞಾನ-ಪಾಪಗಳನ್ನು ಭಸ್ಮ ಮಾಡುವ ತೇಜೋಮಯ ರುದ್ರ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.KALAGNIRUDRA },
            { nameKn: '೮. ಶ್ರೀ ನೀಲಕಂಠಾಯ', nameEn: '8. Sri Neelakantha', descKn: 'ಸಮುದ್ರಮಥನದ ಹಾಲಾಹಲ ವಿಷವನ್ನು ಕಂಠದಲ್ಲಿ ಧರಿಸಿದ ಕರುಣಾಮಯಿ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.NEELAKANTHA },
            { nameKn: '೯. ಶ್ರೀ ಮೃತ್ಯುಂಜಯಾಯ', nameEn: '9. Sri Mrityunjaya', descKn: 'ಅಮೃತ ಕಲಶಧಾರಿಯಾಗಿ ಮೃತ್ಯು ಭಯ ನೀಗಿಸುವ ಮಹಾಮೃತ್ಯುಂಜಯ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.MRITYUNJAYA },
            { nameKn: '೧೦. ಶ್ರೀ ಸರ್ವೇಶ್ವರಾಯ', nameEn: '10. Sri Sarveshwara', descKn: 'ಸಕಲ ಚರಾಚರ ಜೀವಿಗಳಿಗೆ ಮತ್ತು ದೇವತೆಗಳಿಗೆ ಸರ್ವೋತ್ತಮ ಪ್ರಭು', img: SHIVA_DWADASHA_NAMA_PORTRAITS.SARVESHWARA },
            { nameKn: '೧೧. ಶ್ರೀ ಸದಾಶಿವಾಯ', nameEn: '11. Sri Sadashiva', descKn: 'ಪಂಚಬ್ರಹ್ಮ ಪಂಚಮುಖ ಸ್ವರೂಪಿ ನಿತ್ಯ ಮಂಗಳಕರ ಸದಾಶಿವ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.SADASHIVA },
            { nameKn: '೧೨. ಶ್ರೀಮನ್ಮಹಾದೇವಾಯ ನಮಃ', nameEn: '12. Sri Srimanmahadeva', descKn: 'ಪಾರ್ವತಿ-ನಂದಿ ಸಹಿತ ಸಕಲ ಶಕ್ತಿ-ಸೌಭಾಗ್ಯ ಶೋಭಿತ ಮಹಾದೇವ', img: SHIVA_DWADASHA_NAMA_PORTRAITS.SRIMANMAHADEVA }
          ];
          return \`
            <div class="w-full bg-[#1C1410] text-white overflow-hidden">
              <div class="px-4 py-2.5 bg-[#241913] border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-bold text-amber-300 font-serif-sacred">ದ್ವಾದಶ ನಾಮ ಸ್ತುತಿ — ಪರಮಶಿವನ ೧೨ ದಿವ್ಯ ಸ್ವರೂಪಗಳ ನೈಜ ದರ್ಶನ</span>
                <span class="text-[11px] px-2.5 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Dwadasha Nama Stuti · All 12 Sacred Forms of Lord Shiva</span>
              </div>
              <div class="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 bg-[#120C09]">
                \${shivaDwadashaForms.map(f => \`
                  <div class="rounded-xl overflow-hidden border border-amber-500/35 bg-[#1C1410] flex flex-col justify-between">
                    <div class="px-3 py-1.5 bg-[#241913] border-b border-amber-500/20">
                      <div class="text-xs font-bold text-amber-300 font-serif-sacred truncate">\${f.nameKn}</div>
                    </div>
                    \${imgCardHtml(f.img, f.nameEn, 'compactGrid', f.nameKn)}
                    <div class="px-3 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center space-y-0.5">
                      <div class="text-[11px] font-semibold text-amber-200">\${f.nameEn}</div>
                      <div class="text-[10px] text-stone-300 leading-snug">\${f.descKn}</div>
                    </div>
                  </div>
                \`).join('')}
              </div>
            </div>
          \`;
        }
        if (idx === 0) {
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ (ಸಂಪುಟಿತ ದಿವ್ಯ ದರ್ಶನ ವಿಡಿಯೋ)</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Samputita Mahamrityunjaya Mantra</span>
              </div>
              \${imgCardHtml(rImg('/assets/aistudio/TAB__06_Stanza_1_clean.mp4'), 'Samputita Mahamrityunjaya Mantra Video', 'default', 'ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ')}
              <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
                <div class="text-xs font-bold text-amber-300 font-serif-sacred">ತ್ರಯಂಬಕಂ ಯಜಾಮಹೇ ಸುಗಂಧಿಂ ಪುಷ್ಟಿವರ್ಧನಮ್ · ಉರ್ವಾರುಕಮಿವ ಬಂಧನಾನ್ಮೃತ್ಯೋರ್ಮುಕ್ಷೀಯ ಮಾಽಮೃತಾತ್</div>
                <div class="text-[11px] text-stone-300">ಮೃತ್ಯು ಭಯ ನಿವಾರಿಸಿ ಅಮೃತತ್ವ ಮತ್ತು ದೀರ್ಘಾಯುಷ್ಯವನ್ನು ಕರುಣಿಸುವ ಸಂಪುಟಿತ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ ದರ್ಶನ</div>
              </div>
            </div>
          \`;
        }
        if (idx === 2) {
          return \`
            <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
              <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಮೃತ್ಯುಂಜಯಾಯ ರುದ್ರಾಯ ನೀಲಕಂಠಾಯ ಶಂಭವೇ — ಅಮೃತೇಶ್ವರ ಮಂತ್ರ</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Mrityunjaya Rudra Nilakantha</span>
              </div>
              \${imgCardHtml(MRITYUNJAYA_FORMS_PORTRAITS[0] || (DEITY_VISUALS.shiva).imageUrl, 'Mrityunjaya Rudra Nilakantha', 'default', 'ಮೃತ್ಯುಂಜಯಾಯ ರುದ್ರಾಯ')}
              <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25">
                <div class="text-[11px] text-amber-200 leading-snug">ಮೃತ್ಯುಂಜಯ, ರುದ್ರ, ನೀಲಕಂಠ, ಶಂಭು, ಅಮೃತೇಶ್ವರ, ಸರ್ವ ಮತ್ತು ಮಹಾದೇವಾಯ ನಮಃ</div>
              </div>
            </div>
          \`;
        }
        return \`
          <div class="w-full bg-[#1C1410] text-white overflow-hidden">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಶಿವಲಿಂಗ · ಶ್ಲೋಕ #\${idx + 1}</span>
            </div>
            \${imgCardHtml(rImg('/assets/aistudio/Tab__06_main_Image_d2b6a4b3.png'), 'Tryambakeshwara Linga', 'default', 'ಶ್ರೀ ತ್ರಯಂಬಕೇಶ್ವರ ಶಿವಲಿಂಗ')}
          </div>
        \`;
      }
      if (mantraId === 'lakshmi-gayatri-mantra') {
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ ದರ್ಶನ</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Lakshmi Gayatri Devi</span>
            </div>
            \${imgCardHtml(rImg('/assets/aistudio/Tab07-_Lakshmi_gayatri_Staza_place_990d3148.png'), 'Goddess Sri Mahalakshmi Gayatri', 'default', 'ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರೀ ದೇವಿ')}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
              <div class="text-xs font-bold text-amber-300 font-serif-sacred">ಮಹಾಲಕ್ಷ್ಮೀ ಚ ವಿದ್ಮಹೇ । ವಿಷ್ಣು ಪತ್ನೀ ಚ ಧೀಮಹೇ । ತನ್ನೋ ಲಕ್ಷ್ಮಿಃ ಪ್ರಚೋದಯಾತ್ ॥</div>
              <div class="text-[11px] text-stone-300">ಅಷ್ಟೈಶ್ವರ್ಯ ಮತ್ತು ಸಕಲ ಸೌಭಾಗ್ಯಗಳನ್ನು ಪ್ರೇರೇಪಿಸುವ ವಿಷ್ಣುಪತ್ನಿ ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ದೇವಿ ದರ್ಶನ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'annapoorneshwari-mantra') {
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">ಕಾಶೀಪುರಾಧೀಶ್ವರೀ ಶ್ರೀ ಅನ್ನಪೂರ್ಣೇಶ್ವರೀ ದೇವಿ ದರ್ಶನ</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">Goddess Sri Annapoorneshwari</span>
            </div>
            \${imgCardHtml(rImg('/assets/aistudio/Tab08_Annapoorneshwari_Stanza1_45661aeb.mp4'), 'Goddess Sri Annapoorneshwari', 'default', 'ಕಾಶೀಪುರಾಧೀಶ್ವರೀ ಶ್ರೀ ಅನ್ನಪೂರ್ಣೇಶ್ವರೀ ದೇವಿ')}
            <div class="px-3.5 py-2.5 bg-[#1C1613] border-t border-amber-500/25 space-y-0.5">
              <div class="text-xs font-bold text-amber-300 font-serif-sacred">ನಿತ್ಯಾನಂದಕರೀ ವರಾಭಯಕರೀ ಸೌಂದರ್ಯರತ್ನಾಕರೀ · ನಿರ್ಧೂತಾಖಿಲಘೋರಪಾವನಕರೀ ಪ್ರತ್ಯಕ್ಷಮಾಹೇಶ್ವರೀ</div>
              <div class="text-[11px] text-stone-300">ಸುವರ್ಣ ಅಕ್ಷಯಪಾತ್ರೆ ಮತ್ತು ರತ್ನದ ಸೌಟು ಹಿಡಿದು ಸಾಕ್ಷಾತ್ ಶಂಕರನಿಗೇ ಭಿಕ್ಷೆ ನೀಡಿ ಜಗತ್ತಿಗೆ ಅನ್ನ-ಜ್ಞಾನ-ವೈರಾಗ್ಯ ಕರುಣಿಸುವ ತಾಯಿ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'sri-dattamala-mantra') {
        const dattamalaMeta = [
          { kn: '೧. ಜಪಮಾಲಾ-ಕಮಂಡಲು-ತ್ರಿಶೂಲ-ಡಮರುಧಾರಿ ತ್ರಿಮೂರ್ತಿ ಶ್ರೀ ದತ್ತಾತ್ರೇಯ', en: '1. Trimurti Sri Dattatreya (Atrimuni Putra)' },
          { kn: '೨. ಅನಸೂಯಾ-ಅತ್ರಿ ನಂದನ ಯೋಗಿರಾಜ ದತ್ತಾತ್ರೇಯ — ಆಸನಸ್ಥ ಸಿದ್ಧ ದರ್ಶನ', en: '2. Sri Dattatreya Yogiraja (Kamadhenu & Four Vedas)' },
          { kn: '೩. ಭೂತ-ಪ್ರೇತ-ಪಿಶಾಚ ಬಾಧಾ ನಿವಾರಕ ಮಹಾಸಿದ್ಧ ಶ್ರೀ ದತ್ತಾತ್ರೇಯ', en: '3. Sri Datta Mahasiddha (Protection & Liberation)' }
        ];
        const dm = dattamalaMeta[idx] || dattamalaMeta[0];
        const dImg = DATTATREYA_STANZA_PORTRAITS[idx % DATTATREYA_STANZA_PORTRAITS.length] || DATTATREYA_STANZA_PORTRAITS[0];
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${dm.kn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${dm.en}</span>
            </div>
            \${imgCardHtml(dImg, dm.en, 'default', dm.kn)}
            <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
              <div class="text-[11px] text-amber-200 font-medium">ದಿಗಂಬರಾ ದಿಗಂಬರಾ ಶ್ರೀಪಾದ ವಲ್ಲಭ ದಿಗಂಬರಾ · ಶ್ರೀ ಗುರು ದತ್ತಾತ್ರೇಯ</div>
            </div>
          </div>
        \`;
      }
      if (mantraId === 'navarnava-siddha-kunjika-mantra') {
        const navMeta = [
          { kn: '೧. ನವಾರ್ಣವ ಮಹಾಮಂತ್ರ — ಓಂ ಐಂ ಹ್ರೀಂ ಕ್ಲೀಂ ಚಾಮುಂಡಾಯೈ ವಿಚ್ಚೇ (ಚಾಮುಂಡೇಶ್ವರಿ)', en: '1. Navarnava Mahamantra (Sri Chamundeshwari)' },
          { kn: '೨. ಸಿದ್ಧ ಕುಂಜಿಕಾ ಸ್ತೋತ್ರಂ — ಮಂತ್ರರೂಪಿಣಿ ಜ್ವಾಲಾಮುಖಿ ಮಹಾಶಕ್ತಿ ದರ್ಶನ', en: '2. Siddha Kunjika Stotram (Mantrarupini Devi)' },
          { kn: '೩. ಕುಂಡಲಿನಿ-ಷಟ್ಚಕ್ರ ಜಾಗೃತಿ ಹಾಗೂ ಅಜ್ಞಾತ್ಮಕ ಬೀಜಮಂತ್ರ ಸಿದ್ಧಿ ದರ್ಶನ', en: '3. Kundalini & Shatchakra Siddhi Devi' }
        ];
        const nm = navMeta[idx] || navMeta[0];
        const navImg = NAVARNAVA_STANZA_PORTRAITS[idx] || JAPA_PORTRAITS.CHAMUNDA_NAVARNA;
        return \`
          <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-1.5">
              <span class="text-xs font-bold text-amber-300 font-serif-sacred">\${nm.kn}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#9A3412] text-amber-100 font-semibold">\${nm.en}</span>
            </div>
            \${imgCardHtml(navImg, nm.en, 'default', nm.kn)}
            <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
              <div class="text-[11px] text-amber-200 font-medium">ಸರ್ವಮಂತ್ರಮಯೀ ದೇವೀ ಸಿದ್ಧ ಕುಂಜಿಕಾ ಮಹಾಸ್ತೋತ್ರಂ</div>
            </div>
          </div>
        \`;
      }

      // Tabs #38..#56 & All Other Mantras: Match specific pools from StanzaVisualCard.tsx
      let pool = [];
      if (mantraId === 'naivedya-mantra' || mantraId === 'pushpanjali-mantra') {
        pool = [NAIVEDYA_PUSHPANJALI_IMG, ANNAPOORNESHWARI_DEVI_IMG, SHIVA_MANASA_PORTRAITS[1] || DWADASHA_LINGA_STANZA_VISUALS[8].img, SHIVA_MANASA_PORTRAITS[2] || SHIVASHTAKAM_PORTRAITS[4], JAPA_PORTRAITS.NARAYANA_VISHNU, MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI].filter(Boolean);
      } else if (mantraId === 'panchacharya-arati' || mantraId === 'panchasya-panchacharya') {
        pool = [PANCHACHARYA_PANCHALINGA_IMG, PANCHABRAHMA_FACE_PORTRAITS[0], PANCHABRAHMA_FACE_PORTRAITS[1], IMG_PANCHAMUKHA, PANCHABRAHMA_FACE_PORTRAITS[3], PANCHABRAHMA_FACE_PORTRAITS[4]].filter(Boolean);
      } else if (['jyoti-belugutide-vimala-paramjyoti', 'jnanapoornam-jagan-jyoti', 'jyoti-belaguve-karpooragauram', 'omkara-shivane-dayalu'].includes(mantraId)) {
        pool = [ISHTA_KAMYARTHA_BIJA_JYOTI_IMG, SHIVA_DWADASHA_NAMA_PORTRAITS.SRIMANMAHADEVA, LINGASHTAKAM_STANZA_PORTRAITS[5], SHIVASHTAKAM_PORTRAITS[2], PANCHABRAHMA_FACE_PORTRAITS[4], DWADASHA_LINGA_STANZA_VISUALS[8].img].filter(Boolean);
      } else if (mantraId === 'sri-shyamala-dandakam') {
        pool = [MAHAVIDYA_PORTRAITS.MATANGI, SARASWATI_VANDANA_VEENA_IMG, MAHISHASURA_MARDINI_STANZA_PORTRAITS.KADAMBA_HIMALAYA, KHADGAMALA_STANZA_VISUALS[9].img, TRAILOKYANAYAKI_PORTRAITS[0], BHAVANYASHTAKAM_PORTRAITS[0], PRAKRITI_COSMIC_DEVI_IMG, SHAKTIPEETHA_PORTRAITS[1], IMG_TRIDEVI_GRID].filter(Boolean);
      } else if (mantraId === 'daily-morning-to-evening-mantras') {
        pool = [DWADASHA_GANESHA_PORTRAITS[0], DWADASHA_GANESHA_PORTRAITS[1], DWADASHA_GANESHA_PORTRAITS[6], ASHTALAKSHMI_PORTRAITS.ADI_LAKSHMI, PRAKRITI_COSMIC_DEVI_IMG, NAVAGRAHA_DEITY_PORTRAITS[0], SANKALPA_BHARATA_RIVERS_IMG, JAPA_PORTRAITS.NARAYANA_VISHNU, ANNAPOORNESHWARI_DEVI_IMG, SANKALPA_KALACHAKRA_PUJA_IMG, DATTATREYA_STANZA_PORTRAITS[2], GAYATRI_STUTI_STANZA_IMAGES.s01 || JAPA_PORTRAITS.NARAYANA_VISHNU, ISHTA_KAMYARTHA_BIJA_JYOTI_IMG].filter(Boolean);
      } else if (mantraId === 'sri-kalikashtakam') {
        pool = [MAHAVIDYA_PORTRAITS.KALI, KALI_DHYANA_MUKHAKAMALA_IMG, MAHISHASURA_MARDINI_STANZA_PORTRAITS.DHUMRALOCHANA_RAKTABIJA, IMG_TRIDEVI_GRID, SARASWATI_VANDANA_VEENA_IMG, MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI, BHAVANYASHTAKAM_PORTRAITS[0], NAVARNAVA_STANZA_PORTRAITS[2], MAHAVIDYA_PORTRAITS.TARA || MAHAVIDYA_PORTRAITS.KALI, BHAVANYASHTAKAM_PORTRAITS[1], SHAKTIPEETHA_PORTRAITS[1]].filter(Boolean);
      } else if (['chandrashekhara-ashtakam', 'vishwanathashtakam', 'shiva-panchakshara-stotram', 'daridrya-dahana-shiva-stotram', 'ardhanarishwara-stotram', 'rudrashtakam', 'dakshinamurthy-stotram'].includes(mantraId)) {
        pool = [DWADASHA_LINGA_STANZA_VISUALS[8].img, PANCHABRAHMA_FACE_PORTRAITS[0], MRITYUNJAYA_FORMS_PORTRAITS[1], SHIVA_TANDAVA_PORTRAITS[0], PANCHABRAHMA_FACE_PORTRAITS[1], DWADASHA_LINGA_STANZA_VISUALS[0].img, MRITYUNJAYA_FORMS_PORTRAITS[0], PANCHABRAHMA_FACE_PORTRAITS[3], DWADASHA_LINGA_STANZA_VISUALS[1].img, PANCHABRAHMA_FACE_PORTRAITS[4], NIRVANA_SHATAKAM_PORTRAITS[0], TRYAMBAKESHWARA_LINGA_IMG].filter(Boolean);
        if (mantraId === 'ardhanarishwara-stotram' && idx % 2 === 0) {
          pool = [MRITYUNJAYA_FORMS_PORTRAITS[1] || MAHALAKSHMI_GOURI_PORTRAITS.ARDHANARI_MAHAGOURI];
        }
      } else if (mantraId === 'sankata-nasana-ganapati-stotram' || mantra.deityCategory === 'ganesha') {
        pool = DWADASHA_GANESHA_PORTRAITS;
      } else if (mantraId === 'kanakadhara-stotram' || mantra.deityCategory === 'saraswati_lakshmi') {
        pool = [ASHTALAKSHMI_PORTRAITS.DHANA_LAKSHMI, MAHALAKSHMI_GOURI_PORTRAITS.SRIPEETHA_MAHALAKSHMI, ASHTALAKSHMI_PORTRAITS.GAJA_LAKSHMI, ASHTALAKSHMI_PORTRAITS.ADI_LAKSHMI, MAHALAKSHMI_GOURI_PORTRAITS.SHWETAMBARA_MAHALAKSHMI, ASHTALAKSHMI_PORTRAITS.VIJAYA_LAKSHMI, ASHTALAKSHMI_PORTRAITS.DHANYA_LAKSHMI, ASHTALAKSHMI_PORTRAITS.VIDYA_LAKSHMI].filter(Boolean);
      } else if (mantraId === 'annapoorna-stotram') {
        pool = [ANNAPOORNESHWARI_DEVI_IMG, BHAVANYASHTAKAM_PORTRAITS[0], MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_KANAKA, MAHALAKSHMI_GOURI_PORTRAITS.SHANKARA_VALLABHA_GOURI, BHAVANYASHTAKAM_PORTRAITS[1]].filter(Boolean);
      } else if (mantraId === 'aditya-hridayam') {
        pool = [NAVAGRAHA_DEITY_PORTRAITS[0], GAYATRI_STUTI_PORTRAITS[0], NAVAGRAHA_DEITY_PORTRAITS[4]].filter(Boolean);
      } else if (mantraId === 'vishnu-shantakaram-stotram' || mantraId === 'achyutashtakam') {
        pool = [JAPA_PORTRAITS.NARAYANA_VISHNU, TRIDEVI_PORTRAITS[3], GAYATRI_STUTI_PORTRAITS[5], GAYATRI_STUTI_PORTRAITS[1]].filter(Boolean);
      } else if (mantraId === 'hanuman-chalisa' || mantraId === 'anjaneyashtakam') {
        pool = [JAPA_PORTRAITS.RUDRATMAKA_HANUMAN, YANTRODHARAKA_HANUMAN_PORTRAITS[0], YANTRODHARAKA_HANUMAN_PORTRAITS[1], (DEITY_VISUALS.dattatreya_hanuman).imageUrl].filter(Boolean);
      } else if (mantra.deityCategory === 'shiva') {
        pool = [PANCHABRAHMA_FACE_PORTRAITS[0], MRITYUNJAYA_FORMS_PORTRAITS[1], SHIVA_TANDAVA_PORTRAITS[0], PANCHABRAHMA_FACE_PORTRAITS[1], MRITYUNJAYA_FORMS_PORTRAITS[0], PANCHABRAHMA_FACE_PORTRAITS[3], PANCHABRAHMA_FACE_PORTRAITS[4], NIRVANA_SHATAKAM_PORTRAITS[0], TRYAMBAKESHWARA_LINGA_IMG].filter(Boolean);
      } else if (mantra.deityCategory === 'devi' || ['lalita-pancharatnam', 'argala-stotram', 'kilaka-stotram', 'devi-kavacham', 'sarva-mangala-mangalye'].includes(mantraId)) {
        pool = [KHADGAMALA_STANZA_VISUALS[9].img, DURGA_32_PORTRAITS[0], BHAVANYASHTAKAM_PORTRAITS[0], AYIGIRI_NANDINI_PORTRAITS[0], DURGA_32_PORTRAITS[1], BHAVANYASHTAKAM_PORTRAITS[1], AYIGIRI_NANDINI_PORTRAITS[1], SHAKTIPEETHA_PORTRAITS[1], MAHALAKSHMI_GOURI_PORTRAITS.SWARNAGOURI_KANAKA].filter(Boolean);
      } else {
        pool = DATTATREYA_STANZA_PORTRAITS.filter(Boolean);
      }
      const imgUrl = (pool.length ? pool[idx % pool.length] : null) || resolveMantraDeityImage(mantra.id, mantra.deityCategory, mantra.customImageUrl);
      return \`
        <div class="w-full h-full bg-[#1C1410] text-white overflow-hidden flex flex-col justify-between">
          <div class="px-3.5 py-2 bg-[#241913] border-b border-amber-500/20 flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-amber-300 font-serif-sacred truncate">\${mantra.deitySpecificNameKn} · ಶ್ಲೋಕ #\${idx + 1}</span>
            <span class="text-[11px] text-amber-200/85 font-serif-sacred shrink-0">\${(DEITY_VISUALS[mantra.deityCategory] || DEITY_VISUALS.ganesha).nameSa}</span>
          </div>
          \${imgCardHtml(imgUrl, mantra.deitySpecificNameEn, 'default', mantra.deitySpecificNameKn)}
          <div class="px-3.5 py-2 bg-[#1A120E] border-t border-amber-500/20 text-center">
            <div class="text-[11px] text-stone-200 font-medium">\${mantra.deitySpecificNameEn} — ದಿವ್ಯ ದರ್ಶನ (ಶ್ಲೋಕ #\${idx + 1})</div>
          </div>
        </div>
      \`;
    }

    function getMantraSectionBreakLabel(mantraId, stanzaIndex, verseKn) {
      if (mantraId === 'nyasa-avahana-mantra') {
        const headings = [
          'ಅ. ದಿಗ್ನ್ಯಾಸಃ · Dignyasa',
          'ಆ. ಋಷ್ಯಾದಿ ನ್ಯಾಸಃ · Rishyadi Nyasa',
          'ಇ. ಕರ ನ್ಯಾಸಃ · Kara Nyasa',
          'ಈ. ಅಂಗ ನ್ಯಾಸಃ · Anga Nyasa',
          'ಉ. ಆವಾಹನ ಮಂತ್ರಃ · Avahana Mantra'
        ];
        return headings[stanzaIndex] || null;
      }
      if (mantraId === 'all-deity-gayatri-mantras') {
        const gayatris = [
          '೧. ಗಣಪತಿ ಗಾಯತ್ರಿ · Ganapathi Gayatri',
          '೨. ರುದ್ರ ಗಾಯತ್ರಿ · Rudra Gayatri',
          '೩. ಪಾರ್ವತಿ ಗಾಯತ್ರಿ · Parvati Gayatri',
          '೪. ದುರ್ಗಾ ಗಾಯತ್ರಿ · Durga Gayatri',
          '೫. ದೇವೀ ಗಾಯತ್ರಿ · Devi Gayatri',
          '೬. ಲಕ್ಷ್ಮೀ ಗಾಯತ್ರಿ · Lakshmi Gayatri',
          '೭. ನಾರಾಯಣ ಗಾಯತ್ರಿ · Narayana Gayatri',
          '೮. ಬ್ರಹ್ಮ ಗಾಯತ್ರಿ (೧) · Brahma Gayatri (1)',
          '೯. ಬ್ರಹ್ಮ ಗಾಯತ್ರಿ (೨) · Brahma Gayatri (2)',
          '೧೦. ಸರಸ್ವತಿ ಗಾಯತ್ರಿ (೧) · Saraswati Gayatri (1)',
          '೧೧. ಸರಸ್ವತಿ ಗಾಯತ್ರಿ (೨) · Saraswati Gayatri (2)',
          '೧೨. ಚಂದ್ರ ಗಾಯತ್ರಿ · Chandra Gayatri',
          '೧೩. ಅಂಬಿಕಾ (ಪಾರ್ವತಿ) ಗಾಯತ್ರಿ · Ambika (Parvati) Gayatri'
        ];
        return gayatris[stanzaIndex] || null;
      }
      if (mantraId === 'naivedya-mantra') {
        const naivedyas = [
          '೧. ಮೂಲ ನೈವೇದ್ಯ ಮತ್ತು ಪ್ರಾಣಾಹುತಿ ಮಂತ್ರ · Moola Naivedya & Pranahuti Mantra',
          '೨. ಶಿವ ಮಹಾನೈವೇದ್ಯ ಮಂತ್ರ · Shiva Maha Naivedya Mantra',
          '೩. ಶಕ್ತಿ / ದೇವೀ ನೈವೇದ್ಯ ಮಂತ್ರ · Shakti / Devi Naivedya Mantra',
          '೪. ಶ್ರೀ ವಿಷ್ಣು ನೈವೇದ್ಯ ಮಂತ್ರ · Sri Vishnu Naivedya Mantra',
          '೫. ಉತ್ತರಾಪೋಶನ ಮತ್ತು ತಾಂಬೂಲ ಮಂತ್ರ · Uttaraposhana & Tambula Mantra'
        ];
        return naivedyas[stanzaIndex] || null;
      }
      if (mantraId === 'navagraha-gayatri-stotram') {
        const navagrahas = [
          '೧. ಸೂರ್ಯ ಗಾಯತ್ರಿ · Surya Gayatri',
          '೨. ಚಂದ್ರ ಗಾಯತ್ರಿ · Chandra Gayatri',
          '೩. ಕುಜ (ಮಂಗಳ) ಗಾಯತ್ರಿ · Kuja (Mangala) Gayatri',
          '೪. ಬುಧ ಗಾಯತ್ರಿ · Budha Gayatri',
          '೫. ಗುರು (ಬೃಹಸ್ಪತಿ) ಗಾಯತ್ರಿ · Guru (Brihaspati) Gayatri',
          '೬. ಶುಕ್ರ ಗಾಯತ್ರಿ · Shukra Gayatri',
          '೭. ಶನಿ ಗಾಯತ್ರಿ · Shani Gayatri',
          '೮. ರಾಹು ಗಾಯತ್ರಿ · Rahu Gayatri',
          '೯. ಕೇತು ಗಾಯತ್ರಿ · Ketu Gayatri'
        ];
        return navagrahas[stanzaIndex] || null;
      }
      if (mantraId === 'japa-mantras') {
        const japas = [
          '೧. ಶ್ರೀ ಸದಾಶಿವ ಪಂಚಾಕ್ಷರೀ ಮಂತ್ರ · Sri Sadashiva Panchakshari Mantra',
          '೨. ಶ್ರೀ ರುದ್ರ ಗಾಯತ್ರಿ · Sri Rudra Gayatri',
          '೩. ನವಾರ್ಣ ಚಾಮುಂಡೇಶ್ವರೀ ಮಂತ್ರ · Navarna Chamundeshwari Mantra',
          '೪. ಶ್ರೀ ಪ್ರತ್ಯಂಗಿರಾ ಗಾಯತ್ರಿ · Sri Pratyangira Gayatri',
          '೫. ಶ್ರೀ ವರ್ಧನೀ ದೇವೀ ಮಂತ್ರ · Sri Vardhani Devi Mantra',
          '೬. ಶ್ರೀ ಮಹಾಲಕ್ಷ್ಮೀ ಗಾಯತ್ರಿ · Sri Mahalakshmi Gayatri',
          '೭. ಶ್ರೀ ನಾರಾಯಣ ಗಾಯತ್ರಿ · Sri Narayana Gayatri',
          '೮. ಶ್ರೀ ಭೈರವ ಬೀಜ ಮಂತ್ರ · Sri Bhairava Bija Mantra',
          '೯. ಶ್ರೀ ಶನೈಶ್ಚರ ಬೀಜ ಮಂತ್ರ · Sri Shanaishchara Bija Mantra',
          '೧೦. ಶ್ರೀ ರುದ್ರಾತ್ಮಕ ಹನುಮತ್ ಮಂತ್ರ · Sri Rudratmaka Hanumat Mantra',
          '೧೧. ಶ್ರೀ ಮಹಾಕಾಲ ಭೈರವ ಮಂತ್ರ · Sri Mahakala Bhairava Mantra'
        ];
        return japas[stanzaIndex] || null;
      }
      if (mantraId === 'daily-morning-to-evening-mantras') {
        if (stanzaIndex === 0) return 'ಪ್ರಾತಸ್ಸ್ಮರಣಸ್ತೋತ್ರಮ್ (ಶ್ರೀ ಆದಿ ಶಂಕರಾಚಾರ್ಯ ವಿರಚಿತ) · Pratah Smarana Stotram';
        if (stanzaIndex === 1 || stanzaIndex === 2) return null;
        const dailyHeadings = {
          3: '೪. ಪ್ರಭಾತ ಕರದರ್ಶನ ಶ್ಲೋಕ · Prabhata Karadarshana Shloka',
          4: '೫. ಭೂಮಿ ಸ್ಪರ್ಶ ಶ್ಲೋಕ · Bhumi Sparsha Shloka',
          5: '೬. ಸೂರ್ಯೋದಯ ಶ್ಲೋಕ · Suryodaya Shloka',
          6: '೭. ಸ್ನಾನ ಮಂತ್ರ · Snana Mantra',
          7: '೮. ಮಂತ್ರ ಸ್ನಾನ (ಪುಂಡರೀಕಾಕ್ಷ ಸ್ಮರಣೆ) · Mantra Snana',
          8: '೯. ಭೋಜನ ಪೂರ್ವ ಶ್ಲೋಕಗಳು · Bhojana Purva Shlokas',
          9: '೧೦. ಭೋಜನಾನಂತರ ಶ್ಲೋಕ · Bhojananantara Shloka',
          10: '೧೧. ಪ್ರದಕ್ಷಿಣೆ ಮತ್ತು ನಮಸ್ಕಾರ ಮಂತ್ರ · Pradakshina & Namaskara Mantra',
          11: '೧೨. ತೀರ್ಥ ಸೇವನೆ ಮಂತ್ರ · Tirtha Sevana Mantra',
          12: '೧೩. ಸಂಧ್ಯಾ ದೀಪ ದರ್ಶನ ಶ್ಲೋಕ · Sandhya Deepa Darshana Shloka'
        };
        return dailyHeadings[stanzaIndex] || null;
      }

      if (stanzaIndex === 0) {
        if (mantraId === 'sankatanashana-ganesha-stotram') return 'ಶ್ರೀ ಸಂಕಟನಾಶನ ಗಣೇಶ ಸ್ತೋತ್ರಮ್ · Sankatanashana Ganesha Stotram';
        if (mantraId === 'traiyambaka-stotram') return 'ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ (ತ್ರಯಂಬಕ) ಸ್ತೋತ್ರಮ್ · Tryambaka Stotram';
        if (mantraId === 'tridevi-mantra') return 'ಶ್ರೀ ತ್ರಿದೇವೀ ಮಂತ್ರ · Sri Tridevi Mantra';
        if (mantraId === 'kalabhairavashtakam') return 'ಶ್ರೀ ಕಾಲಭೈರವಾಷ್ಟಕಮ್ · Sri Kalabhairavashtakam';
        if (mantraId === 'pancha-brahma-mantra') return 'ಶ್ರೀ ಪಂಚಬ್ರಹ್ಮ ಮಂತ್ರಗಳು · Pancha Brahma Mantras';
        if (mantraId === 'sri-ashtalakshmi-stotram') return 'ಶ್ರೀ ಅಷ್ಟಲಕ್ಷ್ಮಿ ಸ್ತೋತ್ರಮ್ · Sri Ashtalakshmi Stotram';
        if (mantraId === 'swarnagouri-mahagouri-stotras') return 'ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಅಷ್ಟೋತ್ತರ ಶತನಾಮ ಸ್ತೋತ್ರಮ್ · Swarnagouri Stotram';
        if (mantraId === 'dasha-mahavidya-stotra') return 'ಶ್ರೀ ದಶಮಹಾವಿದ್ಯಾ ದಶಶ್ಲೋಕೀ ಸ್ತೋತ್ರಮ್ · Dasha Mahavidya Stotra';
        if (mantraId === 'ashtabhairava-namavali') return 'ಶ್ರೀ ಅಷ್ಟಭೈರವ ನಾಮಾವಳಿ · Ashtabhairava Namavali';
        if (mantraId === 'shani-kavacham-barbarika-gayatri') return 'ಶ್ರೀ ಶನೈಶ್ಚರ ಕವಚಮ್ · Sri Shanaishchara Kavacham';
        if (mantraId === 'navarnava-siddha-kunjika-mantra') return 'ಶ್ರೀ ನವಾರ್ಣವ ಮಹಾಮಂತ್ರ · Sri Navarnava Mahamantra';
        return null;
      }
      if (mantraId === 'sankatanashana-ganesha-stotram' && stanzaIndex === 8) {
        return 'ಶ್ರೀ ಗಣೇಶ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್ · Ganesha Shodashanama Stotram';
      }
      if (mantraId === 'traiyambaka-stotram') {
        if (stanzaIndex === 1) return 'ದ್ವಾದಶ ನಾಮ ಸ್ತುತಿ · Dwadasha Nama Stuti';
        if (stanzaIndex === 2) return 'ಶ್ರೀ ಮಹಾಮೃತ್ಯುಂಜಯ ಮಂತ್ರ · Maha Mrityunjaya Mantra';
      }
      if (mantraId === 'tridevi-mantra') {
        if (stanzaIndex === 4) return 'ತ್ರೈಲೋಕ್ಯನಾಯಕೀ ಸ್ತೋತ್ರ · Trailokyanayaki Stotra';
        if (stanzaIndex === 6) return 'ಸರ್ವಮಂಗಲ ಮಾಂಗಲ್ಯೇ ಮಂತ್ರ · Sarvamangala Mangalyay Mantra';
      }
      if (mantraId === 'swarnagouri-mahagouri-stotras') {
        if (stanzaIndex === 3) return 'ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಷೋಡಶನಾಮ ಸ್ತೋತ್ರಮ್';
        if (stanzaIndex === 6) return 'ಶ್ರೀ ಸ್ವರ್ಣಗೌರೀ ಪ್ರಾರ್ಥನಾ ಮಂತ್ರ';
        if (stanzaIndex === 9) return 'ಶ್ರೀ ಮಹಾಗೌರೀ ಸ್ತೋತ್ರಮ್ · Sri Mahagouri Stotra';
      }
      if (mantraId === 'dasha-mahavidya-stotra' && stanzaIndex === 12) {
        return 'ದಶ ಮಹಾ ವಿದ್ಯಾ ಸ್ತೋತ್ರ (ಸಂಪೂರ್ಣ ೬-ಶ್ಲೋಕ ಪಾಠ) · Second Dasha Mahavidya Stotra';
      }
      if (mantraId === 'ashtabhairava-namavali') {
        if (stanzaIndex === 8) return 'ಶ್ರೀ ವಿಶ್ವೇಶ್ವರ ನಮಸ್ಕಾರ ಮಂತ್ರ · Sri Vishweshwara Namaskara Mantra';
        if (stanzaIndex === 9) return 'ಶ್ರೀ ಕಾಲಭೈರವ ಗಾಯತ್ರಿ ಮಂತ್ರ · Sri Kalabhairava Gayatri Mantra';
      }
      if (mantraId === 'shani-kavacham-barbarika-gayatri' && stanzaIndex === 8) {
        return 'ಶ್ರೀ ಶನೈಶ್ಚರ ಸ್ತೋತ್ರಂ (ದಶರಥ ಕೃತಂ) · Dasharatha Kritha Shani Stotram';
      }
      if (mantraId === 'navarnava-siddha-kunjika-mantra' && stanzaIndex === 1) {
        return 'ಶ್ರೀ ಸಿದ್ಧ ಕುಂಜಿಕಾ / ದೇವೀ ಸ್ತುತಿ ಮಂತ್ರ · Siddha Kunjika Devi Stuti';
      }
      if (verseKn && /^(?:━━|══)/.test(String(verseKn).trim())) {
        return 'ಪ್ರತ್ಯೇಕ ಮಂತ್ರ · Separate Mantra';
      }
      return null;
    }

    function renderMantraStanzasAndMeaning(m, isOverallOpen, toggleOverallFnStr) {
      const stanzas = getStanzasForMantra(m);
      const overallMeaning = getMantraMeaning(m);
      const fontSizeClass = fontScale === 'normal' ? 'verse-scale-normal' : fontScale === 'large' ? 'verse-scale-large' : 'verse-scale-xlarge';

      return \`
        <div class="space-y-5">
          <!-- Top Heading Meaning Banner -->
          <div class="rounded-xl border border-[#9A3412]/30 dark:border-amber-500/30 bg-[#FBF8F3] dark:bg-stone-800/70 overflow-hidden">
            <button type="button" onclick="\${toggleOverallFnStr}" class="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#9A3412]/5 transition-colors cursor-pointer">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="px-2.5 py-0.5 text-xs font-bold rounded-md bg-[#9A3412] text-white shrink-0">ಮಂತ್ರದ ಸಾರಾಂಶ / Meaning</span>
                <span class="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">\${getMantraTitle(m)} — ಸಂಪೂರ್ಣ ಭಾವಾರ್ಥ ಮತ್ತು ಫಲಶ್ರುತಿ ನೋಡಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ (Click to Elaborate Meaning Below)</span>
              </div>
              <span class="text-xs font-semibold text-[#9A3412] dark:text-amber-400 shrink-0">\${isOverallOpen ? 'ಮುಚ್ಚಿ (Hide ▲)' : 'ವಿವರಿಸಿ (Elaborate ▼)'}</span>
            </button>
            \${isOverallOpen ? \`
              <div class="px-4 sm:px-6 py-4 border-t border-[#9A3412]/20 dark:border-stone-700 bg-white dark:bg-stone-900/90 space-y-3">
                <div class="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-wrap">\${overallMeaning}</div>
                \${selectedLang !== 'en' ? \`
                  <div class="pt-3 border-t border-stone-200 dark:border-stone-800">
                    <p class="text-xs font-semibold text-stone-500 mb-1">English Meaning & Significance:</p>
                    <p class="text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap">\${m.meaningEn}</p>
                  </div>
                \` : ''}
                <div class="pt-3 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                  <div><strong class="text-stone-900 dark:text-stone-100">ಫಲಶ್ರುತಿ / Benefits:</strong> \${m.benefitsKn} · \${m.benefitsEn}</div>
                  <span class="font-mono font-semibold text-[#9A3412] dark:text-amber-400">ಶಿಫಾರಸು ಜಪ: \${m.chantCountRecommendation} ಬಾರಿ</span>
                </div>
              </div>
            \` : ''}
          </div>

          \${m.orderNumber === 0 ? renderSankalpaHtmlBlock() : ''}
          \${m.id === 'pancha-brahma-mantra' ? renderPanchaBrahmaHeroOverview() : ''}
          \${m.id === 'dasha-mahavidya-stotra' ? renderDashaMahavidyaHeroOverview() : ''}
          \${m.id === 'ashtabhairava-namavali' ? renderAshtabhairavaHeroOverview() : ''}
          \${m.id === 'dwadasa-linga-stotram' ? renderDwadashaLingaHeroOverview() : ''}
          \${m.id === 'sankatanashana-ganesha-stotram' ? renderDwadashaGaneshaHeroOverview() : ''}
          \${(m.id === 'tridevi-mantra' || m.id === 'trimurti-sarvabhuteshu-stotram') ? renderTrideviHeroOverview() : ''}
          \${m.id === 'bhavanyashtakam' ? \`
            <div class="rounded-xl border border-amber-400/50 dark:border-amber-600/50 bg-amber-50/70 dark:bg-stone-800/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div class="text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-200">
                <strong class="text-[#9A3412] dark:text-amber-400">ಪಾಠಭೇದ ಆಯ್ಕೆ / Recension Toggle:</strong>
                <span class="text-stone-600 dark:text-stone-300"> ಶ್ಲೋಕ ೧, ೩, ೪, ೬ ರಲ್ಲಿ <strong>“ನ”</strong> ಅಥವಾ <strong>“ತು”</strong> ಪಾಠವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ</span>
              </div>
              <div class="inline-flex items-center rounded-lg border border-[#9A3412]/30 bg-white dark:bg-stone-900 p-0.5">
                <button type="button" onclick="bhavaniRecension='na'; renderRightWorkspace();" class="px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer \${bhavaniRecension === 'na' ? 'bg-[#9A3412] text-white shadow-2xs' : 'text-stone-700 dark:text-stone-300 hover:text-[#9A3412]'}">ನ ಪಾಠ (Na)</button>
                <button type="button" onclick="bhavaniRecension='tu'; renderRightWorkspace();" class="px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer \${bhavaniRecension === 'tu' ? 'bg-[#9A3412] text-white shadow-2xs' : 'text-stone-700 dark:text-stone-300 hover:text-[#9A3412]'}">ತು ಪಾಠ (Tu)</button>
              </div>
            </div>
          \` : ''}

          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
              <span>\${m.id === 'sankalpa-mantra'
                ? 'ಒಟ್ಟು ಶ್ಲೋಕಗಳು / Stanzas: <strong>' + stanzas.length + '</strong> (ಯಾವುದೇ ಶ್ಲೋಕದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದರ ಅರ್ಥ ಶ್ಲೋಕದ ಕೆಳಗೆ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ / Click any stanza to reveal its meaning below)'
                : 'ಒಟ್ಟು ಶ್ಲೋಕಗಳು / Stanzas: <strong>' + stanzas.length + '</strong> (ಯಾವುದೇ ಶ್ಲೋಕದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದರ ಚಿತ್ರ ಮತ್ತು ಅರ್ಥ ಶ್ಲೋಕದ ಕೆಳಗೆ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ / Click any stanza to reveal its image &amp; meaning below)'}</span>
              <button type="button" onclick="toggleAllStanzasForMantra('\${m.id}', \${stanzas.length})" class="px-3 py-1 rounded-lg border border-[#9A3412]/40 text-[#9A3412] dark:text-amber-400 hover:bg-[#9A3412] hover:text-white font-semibold transition-colors cursor-pointer">
                \${m.id === 'sankalpa-mantra'
                  ? (allStanzasExpanded ? 'ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮುಚ್ಚಿ (Hide All Meanings ▲)' : 'ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ತೋರಿಸಿ (Show All Meanings ▼)')
                  : (allStanzasExpanded ? 'ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ಮುಚ್ಚಿ (Hide All Meanings & Images ▲)' : 'ಎಲ್ಲಾ ಶ್ಲೋಕಗಳ ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ತೋರಿಸಿ (Show All Meanings & Images ▼)')}
              </button>
            </div>

            \${(() => {
              let stotraBreakCount = 0;
              const isSankalpaTab = m.id === 'sankalpa-mantra';
              return stanzas.map((st, idx) => {
                const key = m.id + '__' + idx;
                const isOpen = !!expandedStanzas[key];
                const showStanzaImage = isOpen || isSankalpaTab;
                let rawVerseKn = st.verseKn || '';
                if (m.id === 'bhavanyashtakam' && bhavaniRecension === 'tu') {
                  if (idx === 0 || idx === 2 || idx === 3) {
                    rawVerseKn = rawVerseKn.replace(/ಬಂಧುರ್ನ/g, 'ಬಂಧುರ್ತು').replace(/(^|\\s)ನ(?=\\s)/gm, '$1ತು');
                  } else if (idx === 5) {
                    rawVerseKn = rawVerseKn.replace(/ನ ಜಾನಾಮಿ ಚಾನ್ಯತ್/g, 'ತು ಜಾನಾಮಿ ಚಾನ್ಯತ್');
                  }
                }
                const stanzaHeadingDisplayed = st.headingKn ? ((selectedLang === 'kn' || selectedLang === 'tcy') ? st.headingKn : transliterateFromKannada(st.headingKn, selectedLang)).trim() : '';
                const verseDisplayed = ((selectedLang === 'kn' || selectedLang === 'tcy') ? rawVerseKn : transliterateFromKannada(rawVerseKn, selectedLang)).trim();
                const meaningDisplayed = ((selectedLang === 'kn' || selectedLang === 'tcy') ? st.meaningKn : selectedLang === 'en' ? st.meaningEn : DEVANAGARI_LANGS.has(selectedLang) ? (st.meaningHi || transliterateFromKannada(st.meaningKn, selectedLang)) : transliterateFromKannada(st.meaningKn, selectedLang)).trim();

                let visualBlock = '';
                if (showStanzaImage) {
                  _activeAnimCtx = { titleKn: getMantraTitle(m), verseKn: st.verseKn || '', meaningKn: st.meaningKn || '' };
                  visualBlock = m.id === 'dasha-mahavidya-stotra'
                    ? renderDashaMahavidyaBelowStanza(idx)
                    : m.id === 'japa-mantras'
                    ? renderJapaMantraAboveStanza(idx)
                    : renderStanzaRightVisual(m, idx);
                  _activeAnimCtx = null;
                }

                const stanzaHeadingHtml = stanzaHeadingDisplayed
                  ? '<span class="order-3 sm:order-none w-full sm:w-auto sm:flex-1 text-center font-bold text-base sm:text-xl leading-snug text-[#9A3412] dark:text-amber-300 font-serif-sacred px-1">' + escAttr(stanzaHeadingDisplayed) + '</span>'
                  : '';

                const stanzaHeaderAndTextHtml = \`
                  <div onclick="expandedStanzas['\${key}'] = !expandedStanzas['\${key}']; renderRightWorkspace();" class="stanza-card-wrap hcmm-stanza-pad cursor-pointer select-text flex flex-col justify-center">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 mb-3 pb-2 border-b border-stone-200/70 dark:border-stone-700/70">
                      <span class="text-xs font-mono font-bold text-[#9A3412] dark:text-amber-400 shrink-0">\${m.id === 'japa-mantras' ? 'ಜಪ ಮಂತ್ರ / Japa Mantra #' + (idx + 1) : m.id === 'dasha-mahavidya-stotra' && idx < 10 ? 'ಮಹಾವಿದ್ಯಾ ಶ್ಲೋಕ / Mahavidya Stanza #' + (idx + 1) : 'ಶ್ಲೋಕ / Stanza #' + (idx + 1)}</span>
                      \${stanzaHeadingHtml}
                      <span class="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-amber-400 bg-[#9A3412]/10 dark:bg-amber-500/15 px-2.5 py-1 rounded-md shrink-0">
                        \${isSankalpaTab
                          ? (isOpen ? 'ಅರ್ಥ ಮುಚ್ಚಿ (Hide Meaning ▲)' : 'ಅರ್ಥ ನೋಡಿ (Meaning ▼)')
                          : (isOpen ? 'ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ಮುಚ್ಚಿ (Hide ▲)' : 'ಅರ್ಥ ಮತ್ತು ಚಿತ್ರ ನೋಡಿ (Meaning & Image ▼)')}
                      </span>
                    </div>
                    <div class="\${fontSizeClass} whitespace-pre-line mantra-verse-text font-medium text-stone-900 dark:text-stone-100 tracking-normal text-center">\${verseDisplayed}</div>
                  </div>
                \`;

                const stanzaSlotKey = customMediaSlotKey(m.id, idx);
                const stanzaSlotLabel = getMantraTitle(m) + ' — ಶ್ಲೋಕ #' + (idx + 1);
                const wrappedVisualHtml = showStanzaImage
                  ? wrapCarouselSlotHtml(stanzaSlotKey, stanzaSlotLabel, 'default', visualBlock)
                  : '';

                const imageBelowHtml = showStanzaImage
                  ? '<div class="w-full border-t border-amber-500/30 bg-[#140E0B] overflow-hidden">' + wrappedVisualHtml + '</div>'
                  : '';

                const meaningBelowHtml = isOpen ? \`
                  <div class="px-4 sm:px-6 py-4 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-700 space-y-2.5 animate-mantra-reveal">
                    <div class="text-xs font-bold text-[#9A3412] dark:text-amber-400 uppercase tracking-wider">ಶ್ಲೋಕ #\${idx + 1} ಪ್ರತಿಪದಾರ್ಥ ಮತ್ತು ಭಾವಾರ್ಥ (Elaborated Meaning):</div>
                    <p class="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">\${meaningDisplayed}</p>
                    \${selectedLang !== 'en' && st.meaningEn ? \`
                      <p class="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800 whitespace-pre-line">
                        <strong class="text-stone-700 dark:text-stone-300">English: </strong>\${st.meaningEn.trim()}
                      </p>
                    \` : ''}
                  </div>
                \` : '';

                const sectionBreakLabel = getMantraSectionBreakLabel(m.id, idx, st.verseKn);
                const breakThemeNum = sectionBreakLabel ? (stotraBreakCount++ % 5) : 0;
                const breakHtml = sectionBreakLabel ? \`
                  <div class="\${idx === 0 ? 'hcmm-stotra-divider-first' : 'hcmm-stotra-divider-wrap'}">
                    <div class="hcmm-stotra-banner hcmm-stotra-banner-\${breakThemeNum}">
                      <h4>🕉️ \${escAttr(sectionBreakLabel)}</h4>
                    </div>
                  </div>
                \` : '';

                return breakHtml + \`
                  <div class="rounded-xl border transition-all overflow-hidden flex flex-col \${isOpen ? 'border-[#9A3412] dark:border-amber-500/80 bg-[#FBF8F3] dark:bg-stone-800/90 shadow-xs' : 'border-stone-200 dark:border-stone-800 bg-[#FBF8F3]/60 dark:bg-stone-800/40'}">
                    \${stanzaHeaderAndTextHtml}
                    \${imageBelowHtml}
                    \${meaningBelowHtml}
                  </div>
                \`;
              }).join('');
            })()}
          </div>
          \${renderPilgrimageMapSectionHtml(m.id)}
        </div>
      \`;
    }

    function toggleAllStanzasForMantra(mantraId, len) {
      allStanzasExpanded = !allStanzasExpanded;
      for (let i = 0; i < len; i++) {
        expandedStanzas[mantraId + '__' + i] = allStanzasExpanded;
      }
      isMeaningExpanded = allStanzasExpanded;
      renderRightWorkspace();
    }

    function renderRightWorkspace() {
      const filtered = getFilteredMantras();
      const allEffective = getEffectiveMantras();
      const activeMantra = allEffective.find(m => m.id === activeMantraId) || filtered[0] || allEffective[0];
      if (!activeMantra) return;
      const activeDeityMeta = DEITY_VISUALS[activeMantra.deityCategory] || DEITY_VISUALS.ganesha;
      const activeHeroImageUrl = resolveMantraDeityImage(activeMantra.id, activeMantra.deityCategory, activeMantra.customImageUrl);
      const activeIndexInFiltered = filtered.findIndex(m => m.id === activeMantra.id);
      const prevMantraItem = activeIndexInFiltered > 0 ? filtered[activeIndexInFiltered - 1] : null;
      const nextMantraItem = activeIndexInFiltered >= 0 && activeIndexInFiltered < filtered.length - 1 ? filtered[activeIndexInFiltered + 1] : null;
      const navLabels = getNavBarLabels();
      const prevTitleClean = prevMantraItem ? stripLeadingOrderMarker(getMantraTitle(prevMantraItem)) : navLabels.firstMantra;
      const curTitleClean = stripLeadingOrderMarker(getMantraTitle(activeMantra));
      const nextTitleClean = nextMantraItem ? stripLeadingOrderMarker(getMantraTitle(nextMantraItem)) : navLabels.lastMantra;
      const container = document.getElementById('rightMainWorkspace');

      const langObj = SUPPORTED_LANGUAGES.find(l => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];

      _activeAnimCtx = { deityCategory: activeMantra.deityCategory, titleKn: getMantraTitle(activeMantra), verseKn: activeMantra.kannadaText || '', meaningKn: getMantraMeaning(activeMantra) || '' };
      const baseHeroCardHtml = imgCardHtml(activeHeroImageUrl, activeDeityMeta.nameEn, 'hero', getMantraTitle(activeMantra));
      _activeAnimCtx = null;
      const heroSlotKey = customMediaSlotKey(activeMantra.id, 'hero');
      const heroBuiltInSlides = activeMantra.id === 'bilvashtakam' ? [
        { src: BILVA_SHIVALINGA_CAROUSEL[0], alt: 'Sacred Shivalinga adorned with fresh green Bilva leaves', titleKn: 'ಏಕಬಿಲ್ವಂ ಶಿವಾರ್ಪಣಮ್ — ಬಿಲ್ವಪತ್ರಾಲಂಕೃತ ಶ್ರೀ ಶಿವಲಿಂಗ ದರ್ಶನ', subtitleKn: 'Sacred Shivalinga adorned with fresh unbroken Bilva leaves & brass deepams' },
        { src: BILVA_SHIVALINGA_CAROUSEL[1], alt: 'Dew-covered tender trifoliate Bilva leaf on Shivalinga', titleKn: 'ತ್ರಿದಳಂ ತ್ರಿಗುಣಾಕಾರಂ ತ್ರಿನೇತ್ರಂ ಚ ತ್ರಿಯಾಯುಧಮ್', subtitleKn: 'Fresh unbroken trifoliate Bilva leaf embodying Three Gunas, Three Eyes & Trishula' },
        { src: BILVA_SHIVALINGA_CAROUSEL[2], alt: 'Stone Nandikeshwara statue facing a Bilva-covered Shivalinga', titleKn: 'ಅಖಂಡಬಿಲ್ವಪತ್ರೇಣ ಪೂಜಿತೇ ನಂದಿಕೇಶ್ವರೇ — ಸರ್ವಪಾಪ ಶುದ್ಧಿ', subtitleKn: 'Nandikeshwara before the Bilva-adorned Shivalinga symbolizing purification of all sins' },
        { src: BILVA_SHIVALINGA_CAROUSEL[3], alt: 'Saligrama stone, Soma yajna fire altar and Bilva-draped Shivalinga', titleKn: 'ಸಾಲಗ್ರಾಮಶಿಲಾಮೇಕಾಂ — ಸೋಮಯಜ್ಞ ಮಹಾಪುಣ್ಯ ದರ್ಶನ', subtitleKn: 'Saligrama dana & Soma sacrifice merit reflected beside the Bilva-adorned Shivalinga' },
        { src: BILVA_SHIVALINGA_CAROUSEL[4], alt: 'Grand brass lamps, lotus offerings and Bilva-crowned Shivalinga', titleKn: 'ದಂತಿಕೋಟಿಸಹಸ್ರಾಣಿ ವಾಜಪೇಯಶತಾನಿ ಚ — ಮಹಾಪುಣ್ಯ ಪೂಜೆ', subtitleKn: 'Sovereign temple offerings around the sacred Bilva-crowned Shivalinga' },
        { src: BILVA_SHIVALINGA_CAROUSEL[5], alt: 'Ancient sacred Bilva tree arching over a Shivalinga', titleKn: 'ಮೂಲತೋ ಬ್ರಹ್ಮರೂಪಾಯ ಮಧ್ಯತೋ ವಿಷ್ಣುರೂಪಿಣೇ ಅಗ್ರತಶ್ಶಿವರೂಪಾಯ', subtitleKn: 'Sacred Bilva tree — Brahma at base, Vishnu at center & Shiva at tip' },
        { src: BILVA_SHIVALINGA_CAROUSEL[6], alt: 'Mount Kailasa behind a lotus-altar Bilva Shivalinga', titleKn: 'ಬಿಲ್ವಾಷ್ಟಕ ಮಿದಂ ಪುಣ್ಯಂ — ಶಿವಲೋಕ ಪ್ರಾಪ್ತಿ', subtitleKn: 'Sacred Kailasa sunrise behind the Bilva Shivalinga granting serene Shivaloka peace' },
        { src: BILVA_SHIVALINGA_CAROUSEL[7], alt: 'Kalasha abhisheka over Bilva-covered Shivalinga', titleKn: 'ದರ್ಶನಂ ಬಿಲ್ವವೃಕ್ಷಸ್ಯ ಸ್ಪರ್ಶನಂ ಪಾಪನಾಶನಮ್', subtitleKn: 'Sacred abhisheka flowing over unbroken Bilva leaves upon the Shivalinga' }
      ] : [];
      const heroCardHtml = wrapCarouselSlotHtml(heroSlotKey, getMantraTitle(activeMantra) + ' — ಮುಖ್ಯ ದರ್ಶನ (Hero)', 'hero', baseHeroCardHtml, { builtInSlides: heroBuiltInSlides });

      container.innerHTML = \`
        <div class="space-y-6 animate-mantra-reveal">
          <!-- Card 1: Full Image Shown Clearly & Fully on Top + Two-Line Heading Details Below -->
          <div class="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
            <div class="flex flex-col">
              <div class="w-full bg-[#140E0B] border-b border-stone-200 dark:border-stone-800 overflow-hidden">
                \${heroCardHtml}
                <div class="bg-[#1A120E] border-t border-amber-500/20 px-4 py-2 text-center">
                  <p class="text-xs font-semibold text-amber-300">\${activeDeityMeta.invocationKn} — <span class="text-stone-200 font-normal">\${activeMantra.deitySpecificNameKn} (\${activeMantra.deitySpecificNameEn})</span></p>
                </div>
              </div>

              <div class="w-full px-4 sm:px-6 py-4 flex flex-col gap-3">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 class="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred leading-snug">\${getMantraTitle(activeMantra)}</h1>
                  <div class="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 font-medium">
                    <span class="text-[#9A3412] dark:text-amber-400 font-semibold">ಮಂತ್ರ ಹೆಡಿಂಗ್ ಟ್ಯಾಬ್ #\${activeMantra.orderNumber}</span>
                    <span>·</span>
                    <span>\${activeMantra.pdfPages}</span>
                    <span>·</span>
                    <span>\${activeMantra.deitySpecificNameKn}</span>
                  </div>
                </div>

                <div class="flex flex-col gap-2.5 pt-2 border-t border-stone-200/80 dark:border-stone-800">
                  <div class="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium">
                    \${activeMantra.titleEn} · \${activeMantra.titleSa || ''}
                    \${activeMantra.authorOrSourceKn ? \`<span class="text-xs text-stone-500 dark:text-stone-400 ml-2">(\${activeMantra.authorOrSourceKn}\${activeMantra.authorOrSourceEn ? ' · ' + activeMantra.authorOrSourceEn : ''})</span>\` : ''}
                  </div>

                  <div class="hcmm-mpn-row">
                    <button type="button" onclick="prevMantra()" \${!prevMantraItem ? 'disabled' : ''} title="\${escAttr(prevTitleClean)}" class="hcmm-mpn-box" style="text-align:left;">
                      <span style="color:#9A3412;font-weight:700;flex-shrink:0;">‹</span>
                      <div style="min-width:0;flex:1;">
                        <div class="hcmm-mpn-kicker">\${escAttr(navLabels.prev)}</div>
                        <div class="hcmm-mpn-title">\${escAttr(prevTitleClean)}</div>
                      </div>
                    </button>

                    <div class="hcmm-font-scale-box">
                      <button type="button" onclick="fontScale='normal'; renderRightWorkspace();" class="px-2 py-1 text-xs rounded font-medium cursor-pointer \${fontScale==='normal' ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs' : 'text-stone-600'}">A-</button>
                      <button type="button" onclick="fontScale='large'; renderRightWorkspace();" class="px-2 py-1 text-xs rounded font-medium cursor-pointer \${fontScale==='large' ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs' : 'text-stone-600'}">A</button>
                      <button type="button" onclick="fontScale='xlarge'; renderRightWorkspace();" class="px-2 py-1 text-xs rounded font-medium cursor-pointer \${fontScale==='xlarge' ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs' : 'text-stone-600'}">A+</button>
                    </div>

                    <div title="\${escAttr(curTitleClean)}" class="hcmm-mpn-box is-current">
                      <div class="hcmm-mpn-kicker">\${escAttr(navLabels.current)}</div>
                      <div class="hcmm-mpn-title">\${escAttr(curTitleClean)}</div>
                    </div>

                    <button type="button" onclick="nextMantra()" \${!nextMantraItem ? 'disabled' : ''} title="\${escAttr(nextTitleClean)}" class="hcmm-mpn-box" style="text-align:right;justify-content:flex-end;">
                      <div style="min-width:0;flex:1;">
                        <div class="hcmm-mpn-kicker">\${escAttr(navLabels.next)}</div>
                        <div class="hcmm-mpn-title">\${escAttr(nextTitleClean)}</div>
                      </div>
                      <span style="color:#9A3412;font-weight:700;flex-shrink:0;">›</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <!-- Card 2: Mantra Heading Tab Content + Stanzas with Click-to-Elaborate Meaning Below -->
        <div class="hcmm-card2-pad bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
            <div class="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
              <span class="font-semibold text-stone-900 dark:text-stone-100">ಪಠಣ ಲಿಪಿ (Script):</span>
              <span>\${langObj.nativeLabel} (\${langObj.label})</span>
            </div>

            <div class="flex flex-wrap items-center gap-2.5">
              <button type="button" onclick="isMeaningExpanded = !isMeaningExpanded; renderRightWorkspace();" class="px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer \${isMeaningExpanded ? 'bg-[#9A3412] text-white border-[#9A3412]' : 'bg-white dark:bg-stone-800 text-[#9A3412] dark:text-amber-400 border-[#9A3412]'}">
                \${isMeaningExpanded ? 'ಸಂಪೂರ್ಣ ಅರ್ಥ ಮುಚ್ಚಿ (Collapse Meaning ▲)' : 'ಸಂಪೂರ್ಣ ಅರ್ಥ ವಿವರಿಸಿ (Elaborate Meaning ▼)'}
              </button>
            </div>
          </div>

          \${renderMantraStanzasAndMeaning(activeMantra, isMeaningExpanded, 'isMeaningExpanded = !isMeaningExpanded; renderRightWorkspace();')}

          <div class="pt-5 mt-2 border-t border-stone-200 dark:border-stone-800 hcmm-mpn-bottom-row">
            <button type="button" onclick="prevMantra()" \${!prevMantraItem ? 'disabled' : ''} class="hcmm-mpn-box" style="text-align:left;">
              <span style="color:#9A3412;font-weight:700;flex-shrink:0;">‹</span>
              <div style="min-width:0;flex:1;">
                <div class="hcmm-mpn-kicker">\${escAttr(navLabels.prev)}</div>
                <div class="hcmm-mpn-title">\${escAttr(prevTitleClean)}</div>
              </div>
            </button>
            <div class="hcmm-mpn-box is-current">
              <div class="hcmm-mpn-kicker">\${escAttr(navLabels.current)} · #\${String(activeMantra.orderNumber).padStart(2, '0')} (\${activeIndexInFiltered >= 0 ? activeIndexInFiltered + 1 : 1}/\${filtered.length})</div>
              <div class="hcmm-mpn-title">\${escAttr(curTitleClean)}</div>
            </div>
            <button type="button" onclick="nextMantra()" \${!nextMantraItem ? 'disabled' : ''} class="hcmm-mpn-box" style="text-align:right;justify-content:flex-end;">
              <div style="min-width:0;flex:1;">
                <div class="hcmm-mpn-kicker">\${escAttr(navLabels.next)}</div>
                <div class="hcmm-mpn-title">\${escAttr(nextTitleClean)}</div>
              </div>
              <span style="color:#9A3412;font-weight:700;flex-shrink:0;">›</span>
            </button>
          </div>
        </div>
        </div>
      \`;
      requestAnimationFrame(function() {
        enhanceInlineCardImages();
        ensureAllVideosAutoplay();
        mountActivePilgrimageMap(activeMantra.id);
      });
    }

    function selectMainTab(tabId) {
      activeMainTabId = tabId;
      const assignments = getEffectiveTabAssignments();
      const ids = assignments[tabId] || [];
      if (ids.length > 0) activeMantraId = ids[0];
      isMeaningExpanded = false;
      allStanzasExpanded = false;
      renderAll();
    }

    function selectMantraTab(id) {
      activeMantraId = id;
      const assignments = getEffectiveTabAssignments();
      const curList = assignments[activeMainTabId] || [];
      if (curList.indexOf(id) === -1) {
        const matched = findMainTabsForMantra(id, assignments);
        if (matched.length > 0) activeMainTabId = matched[0];
      }
      isMeaningExpanded = false;
      allStanzasExpanded = false;
      renderAll();
    }

    function openMainTabHeaderMediaAdmin() {
      if (!customMediaAdminToken) return;
      const tab = MAIN_CATEGORY_TABS.find(t => t.id === activeMainTabId) || MAIN_CATEGORY_TABS[0];
      openCustomMediaAdmin(mainTabHeroSlotKey(tab.id), getMainTabLabel(tab) + ' — Header Banner Images');
    }

    function openStandaloneMantraEditor() {
      if (!customMediaAdminToken) return;
      const activeMantra = getEffectiveMantras().find(m => m.id === activeMantraId) || getEffectiveMantras()[0];
      if (!activeMantra) return;
      const mod = document.getElementById('standaloneMantraEditorModal');
      if (!mod) return;
      document.getElementById('editMantraSubtitle').textContent = '#' + String(activeMantra.orderNumber).padStart(2, '0') + ' · ' + activeMantra.titleKn;
      document.getElementById('editMantraTitleKn').value = activeMantra.titleKn || '';
      document.getElementById('editMantraTitleEn').value = activeMantra.titleEn || '';
      document.getElementById('editMantraTitleSa').value = activeMantra.titleSa || '';
      document.getElementById('editMantraMeaningKn').value = activeMantra.meaningKn || '';
      document.getElementById('editMantraMeaningEn').value = activeMantra.meaningEn || '';
      const stEl = document.getElementById('editMantraStatus');
      if (stEl) { stEl.classList.add('hidden'); stEl.textContent = ''; }
      const assignments = getEffectiveTabAssignments();
      const grid = document.getElementById('editMantraTabsGrid');
      if (grid) {
        grid.innerHTML = MAIN_CATEGORY_TABS.map(function(tab) {
          const checked = Array.isArray(assignments[tab.id]) && assignments[tab.id].indexOf(activeMantra.id) !== -1;
          return '<label class="flex items-center gap-2 p-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 cursor-pointer">'
            + '<input type="checkbox" class="edit-mantra-tab-cb" value="' + escAttr(tab.id) + '" ' + (checked ? 'checked' : '') + ' />'
            + '<span class="font-semibold">' + escAttr(getMainTabLabel(tab)) + '</span>'
            + '</label>';
        }).join('');
      }
      mod.classList.remove('hidden');
      mod.classList.add('flex');
    }

    function closeStandaloneMantraEditor() {
      const mod = document.getElementById('standaloneMantraEditorModal');
      if (!mod) return;
      mod.classList.add('hidden');
      mod.classList.remove('flex');
    }

    async function saveStandaloneMantraEditor() {
      if (!customMediaAdminToken) return;
      const activeMantra = getEffectiveMantras().find(m => m.id === activeMantraId);
      if (!activeMantra) return;
      const ov = {
        titleKn: document.getElementById('editMantraTitleKn').value.trim(),
        titleEn: document.getElementById('editMantraTitleEn').value.trim(),
        titleSa: document.getElementById('editMantraTitleSa').value.trim(),
        meaningKn: document.getElementById('editMantraMeaningKn').value.trim(),
        meaningEn: document.getElementById('editMantraMeaningEn').value.trim(),
        updatedAt: new Date().toISOString()
      };
      MANTRA_OVERRIDES[activeMantra.id] = Object.assign({}, MANTRA_OVERRIDES[activeMantra.id] || {}, ov);
      const assignments = getEffectiveTabAssignments();
      const cbs = document.querySelectorAll('.edit-mantra-tab-cb');
      cbs.forEach(function(cb) {
        const tid = cb.value;
        const arr = Array.isArray(assignments[tid]) ? assignments[tid].slice() : [];
        const idx = arr.indexOf(activeMantra.id);
        if (cb.checked && idx === -1) arr.push(activeMantra.id);
        if (!cb.checked && idx !== -1) arr.splice(idx, 1);
        assignments[tid] = arr;
      });
      SAVED_TAB_ASSIGNMENTS = assignments;
      try {
        localStorage.setItem('nitya_pathana_mantra_overrides_v1', JSON.stringify(MANTRA_OVERRIDES));
        localStorage.setItem('nitya_pathana_tab_assignments_v1', JSON.stringify(SAVED_TAB_ASSIGNMENTS));
      } catch (e) {}
      if (canReachBackendApi() && customMediaAdminToken !== 'offline-local-session') {
        try {
          await fetch(PUBLIC_BASE_URL + '/api/mantras-override', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + customMediaAdminToken },
            body: JSON.stringify({ mantraId: activeMantra.id, override: MANTRA_OVERRIDES[activeMantra.id] })
          });
          await fetch(PUBLIC_BASE_URL + '/api/tab-assignments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + customMediaAdminToken },
            body: JSON.stringify({ tabAssignments: SAVED_TAB_ASSIGNMENTS })
          });
        } catch (e) {}
      }
      renderAll();
      const stEl = document.getElementById('editMantraStatus');
      if (stEl) { stEl.textContent = 'Saved! Shared tabs stay automatically synced.'; stEl.classList.remove('hidden'); }
    }

    async function resetStandaloneMantraOverride() {
      if (!customMediaAdminToken) return;
      delete MANTRA_OVERRIDES[activeMantraId];
      try {
        localStorage.setItem('nitya_pathana_mantra_overrides_v1', JSON.stringify(MANTRA_OVERRIDES));
      } catch (e) {}
      if (canReachBackendApi() && customMediaAdminToken !== 'offline-local-session') {
        try {
          await fetch(PUBLIC_BASE_URL + '/api/mantras-override', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + customMediaAdminToken },
            body: JSON.stringify({ mantraId: activeMantraId, override: null })
          });
        } catch (e) {}
      }
      closeStandaloneMantraEditor();
      renderAll();
    }

    function prevMantra() {
      const filtered = getFilteredMantras();
      const idx = filtered.findIndex(m => m.id === activeMantraId);
      if (idx > 0) selectMantraTab(filtered[idx - 1].id);
    }

    function nextMantra() {
      const filtered = getFilteredMantras();
      const idx = filtered.findIndex(m => m.id === activeMantraId);
      if (idx >= 0 && idx < filtered.length - 1) selectMantraTab(filtered[idx + 1].id);
    }

    function setDeityFilter(cat) {
      deityFilter = cat;
      selectMainTab(MAIN_CATEGORY_TABS[0].id);
    }

    function toggleDarkMode() {
      document.documentElement.classList.toggle('dark');
    }

    let adminPortalOpenedAt = null;
    let adminPortalClockTimer = null;
    let adminPortalUnlocked = false;

    function updateAdminPortalClockBox() {
      const box = document.getElementById('adminPortalClockBox');
      if (!box) return;
      const d = new Date();
      const wks = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const wksKn = ['ಭಾನುವಾರ','ಸೋಮವಾರ','ಮಂಗಳವಾರ','ಬುಧವಾರ','ಗುರುವಾರ','ಶುಕ್ರವಾರ','ಶನಿವಾರ'];
      const mos = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const mosKn = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];
      const day = String(d.getDate()).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      box.innerHTML = '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ದಿನಾಂಕ / Day</div><div class="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">' + day + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ವಾರ / Weekday</div><div class="text-sm sm:text-base font-bold text-amber-200 mt-0.5">' + wks[d.getDay()] + '</div><div class="text-[10px] text-stone-300">' + wksKn[d.getDay()] + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ಮಾಸ / Month</div><div class="text-sm sm:text-base font-bold text-amber-200 mt-0.5">' + mos[d.getMonth()] + '</div><div class="text-[10px] text-stone-300">' + mosKn[d.getMonth()] + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ವರ್ಷ / Year</div><div class="text-sm sm:text-base font-mono font-bold text-amber-200 mt-0.5">' + d.getFullYear() + '</div></div>'
        + '<div class="col-span-2 sm:col-span-1 p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase tracking-wider text-amber-400/80">ಸಮಯ / Time (24h)</div><div class="text-sm sm:text-base font-mono font-bold text-amber-300 mt-0.5">' + hh + ':' + mm + '</div></div>'
        + '</div>';
    }

    function renderAdminPortalModalBody() {
      const lockPane = document.getElementById('adminPortalLockPane');
      const contentPane = document.getElementById('adminPortalContentPane');
      if (!lockPane || !contentPane) return;
      if (!adminPortalUnlocked || !customMediaAdminToken) {
        lockPane.classList.remove('hidden');
        contentPane.classList.add('hidden');
        updateAdminPortalClockBox();
        if (adminPortalClockTimer) clearInterval(adminPortalClockTimer);
        adminPortalClockTimer = setInterval(updateAdminPortalClockBox, 5000);
        return;
      }
      lockPane.classList.add('hidden');
      contentPane.classList.remove('hidden');
      if (adminPortalClockTimer) { clearInterval(adminPortalClockTimer); adminPortalClockTimer = null; }
    }

    function openAdminPortalModal() {
      adminPortalOpenedAt = new Date();
      adminPortalUnlocked = false;
      const errEl = document.getElementById('adminPortalPassErr');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      const inp = document.getElementById('adminPortalPassInput');
      if (inp) inp.value = '';
      const el = document.getElementById('addMantraModal');
      if (!el) return;
      el.classList.remove('hidden');
      el.classList.add('flex');
      renderAdminPortalModalBody();
      if (inp) setTimeout(function() { inp.focus(); }, 60);
    }

    function openAddModal() {
      openAdminPortalModal();
    }

    function closeAddModal() {
      adminPortalUnlocked = false;
      if (adminPortalClockTimer) { clearInterval(adminPortalClockTimer); adminPortalClockTimer = null; }
      const el = document.getElementById('addMantraModal');
      if (!el) return;
      el.classList.add('hidden');
      el.classList.remove('flex');
    }

    async function unlockAdminPortal() {
      const inp = document.getElementById('adminPortalPassInput');
      const errEl = document.getElementById('adminPortalPassErr');
      const btn = document.getElementById('adminPortalUnlockBtn');
      const rawPass = (inp ? inp.value : '').trim();
      if (!rawPass) {
        if (errEl) { errEl.textContent = 'ದಯವಿಟ್ಟು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Please enter password.'; errEl.classList.remove('hidden'); }
        return;
      }
      if (btn) btn.disabled = true;
      try {
        const norm = rawPass.replace(/[\\s:,._+/|·@-]/g, '').toLowerCase();
        const now = new Date();
        const candidates = [
          now,
          adminPortalOpenedAt || now,
          new Date(now.getTime() - 60000),
          new Date(now.getTime() - 120000),
          new Date(now.getTime() - 180000),
          new Date(now.getTime() + 60000),
          new Date(now.getTime() + 120000)
        ];
        const valid = new Set();
        for (let i = 0; i < candidates.length; i++) {
          buildStandaloneImageTokens(candidates[i]).forEach(function(t) { valid.add(t); });
        }
        if (!canReachBackendApi()) {
          if (!valid.has(norm)) throw new Error('ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.');
          customMediaAdminToken = 'offline-local-session';
        } else {
          let serverToken = null;
          try {
            const res = await fetch(PUBLIC_BASE_URL + '/api/admin/unlock', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                password: rawPass,
                tzOffsetMinutes: new Date().getTimezoneOffset(),
                openedAtMs: adminPortalOpenedAt ? adminPortalOpenedAt.getTime() : undefined
              })
            });
            const data = await res.json().catch(function() { return {}; });
            if (res.ok && data && data.token) serverToken = data.token;
          } catch (netErr) {}
          if (serverToken) {
            customMediaAdminToken = serverToken;
          } else if (valid.has(norm)) {
            customMediaAdminToken = 'offline-local-session';
          } else {
            throw new Error('ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.');
          }
        }
        adminPortalUnlocked = true;
        if (inp) inp.value = '';
        if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
        renderAdminPortalModalBody();
        renderAll();
      } catch (e) {
        if (errEl) {
          errEl.textContent = (e && e.message) ? e.message : 'ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.';
          errEl.classList.remove('hidden');
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function lockAdminPortal() {
      adminPortalUnlocked = false;
      customMediaAdminToken = '';
      renderAdminPortalModalBody();
      renderAll();
    }

    function saveNewMantraModal() {
      if (!customMediaAdminToken) {
        renderAdminPortalModalBody();
        return;
      }
      const titleKn = document.getElementById('newTitleKn').value.trim();
      const titleEn = document.getElementById('newTitleEn').value.trim() || kannadaToRoman(titleKn);
      const deityCategory = document.getElementById('newDeityCat').value;
      const customAudioUrl = document.getElementById('newAudioUrl').value.trim() || undefined;
      const kannadaText = document.getElementById('newLyricsKn').value.trim();
      const meaningKn = document.getElementById('newMeaningKn').value.trim() || 'ಪವಿತ್ರ ನಿತ್ಯ ಪಠಣ ಮಂತ್ರದ ಭಾವಾರ್ಥ.';
      if (!titleKn || !kannadaText) return;

      const blocks = kannadaText.split(/\\n\\s*\\n/).map(s => s.trim()).filter(Boolean);
      const stanzas = blocks.map(b => ({ verseKn: b, meaningKn, meaningEn: meaningKn }));
      const newM = {
        id: 'custom-' + Date.now(),
        orderNumber: MANTRAS.length,
        pdfPages: 'Custom',
        deityCategory,
        deitySpecificNameKn: DEITY_VISUALS[deityCategory]?.nameKn || 'ದೇವತಾ ಪ್ರಾರ್ಥನೆ',
        deitySpecificNameEn: DEITY_VISUALS[deityCategory]?.nameEn || 'Divine Prayer',
        titleKn,
        titleSa: transliterateFromKannada(titleKn, 'sa'),
        titleEn,
        kannadaText,
        stanzas,
        meaningKn,
        meaningEn: meaningKn,
        benefitsKn: 'ನಿತ್ಯ ಪಠಣದಿಂದ ಮನಃಶಾಂತಿ ಮತ್ತು ದೈವಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.',
        benefitsEn: 'Daily chanting bestows peace and divine blessings.',
        chantCountRecommendation: 3,
        customAudioUrl
      };
      MANTRAS.push(newM);
      try {
        const saved = JSON.parse(localStorage.getItem('nitya_pathana_custom_mantras_v2') || '[]');
        saved.push(newM);
        localStorage.setItem('nitya_pathana_custom_mantras_v2', JSON.stringify(saved));
      } catch (e) {}
      activeMantraId = newM.id;
      closeAddModal();
      renderAll();
    }


    function resetFiltersAndSearch() {
      const sInp = document.getElementById('searchInput');
      if (sInp) sInp.value = '';
      deityFilter = 'all';
      if (MANTRAS.length > 0) activeMantraId = MANTRAS[0].id;
      renderAll();
    }

    function updateMediaAdminClockBox() {
      const box = document.getElementById('mediaAdminClockBox');
      if (!box) return;
      const d = new Date();
      const wks = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const wksKn = ['ಭಾನುವಾರ','ಸೋಮವಾರ','ಮಂಗಳವಾರ','ಬುಧವಾರ','ಗುರುವಾರ','ಶುಕ್ರವಾರ','ಶನಿವಾರ'];
      const mos = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const mosKn = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];
      const day = String(d.getDate()).padStart(2, '0');
      const rawH = d.getHours();
      const hh = String(rawH).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const t12 = ((rawH % 12) || 12) + ':' + mm + ' ' + (rawH >= 12 ? 'PM' : 'AM');
      box.innerHTML = '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase text-amber-400/80">ದಿನಾಂಕ / Day</div><div class="text-sm font-mono font-bold text-amber-200 mt-0.5">' + day + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase text-amber-400/80">ವಾರ / Weekday</div><div class="text-sm font-bold text-amber-200 mt-0.5">' + wks[d.getDay()] + '</div><div class="text-[10px] text-stone-300">' + wksKn[d.getDay()] + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase text-amber-400/80">ಮಾಸ / Month</div><div class="text-sm font-bold text-amber-200 mt-0.5">' + mos[d.getMonth()] + '</div><div class="text-[10px] text-stone-300">' + mosKn[d.getMonth()] + '</div></div>'
        + '<div class="p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase text-amber-400/80">ವರ್ಷ / Year</div><div class="text-sm font-mono font-bold text-amber-200 mt-0.5">' + d.getFullYear() + '</div></div>'
        + '<div class="col-span-2 sm:col-span-1 p-2 rounded-lg bg-[#1F1611] border border-amber-500/20"><div class="text-[10px] uppercase text-amber-400/80">ಸಮಯ / Time</div><div class="text-sm font-mono font-bold text-amber-300 mt-0.5">' + hh + ':' + mm + '</div><div class="text-[10px] font-mono text-stone-300">' + t12 + '</div></div>'
        + '</div>';
    }

    function openCustomMediaAdminFromEl(el) {
      if (!el) return;
      openCustomMediaAdmin(el.getAttribute('data-slot-key'), el.getAttribute('data-slot-label'));
    }

    function handleTopAdminMediaClick() {
      const filtered = getFilteredMantras();
      const activeMantra = MANTRAS.find(m => m.id === activeMantraId) || filtered[0] || MANTRAS[0];
      if (!activeMantra) return;
      openCustomMediaAdmin(customMediaSlotKey(activeMantra.id, 'hero'), getMantraTitle(activeMantra) + ' — ಮುಖ್ಯ ದರ್ಶನ (Hero)');
    }

    function openCustomMediaAdmin(slotKey, label) {
      mediaAdminTarget = { slotKey: slotKey, label: label || slotKey };
      mediaAdminOpenedAt = new Date();
      const mod = document.getElementById('customMediaAdminModal');
      const lblEl = document.getElementById('mediaAdminTargetLabel');
      const errEl = document.getElementById('mediaAdminPassErr');
      const stEl = document.getElementById('mediaAdminStatus');
      if (lblEl) lblEl.textContent = 'ಗುರಿ / Saving directly to: ' + mediaAdminTarget.label;
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      if (stEl) { stEl.classList.add('hidden'); stEl.textContent = ''; }
      renderCustomMediaAdminModalBody();
      if (mod) {
        mod.classList.remove('hidden');
        mod.classList.add('flex');
      }
      if (!customMediaAdminToken) {
        updateMediaAdminClockBox();
        if (mediaAdminClockTimer) clearInterval(mediaAdminClockTimer);
        mediaAdminClockTimer = setInterval(updateMediaAdminClockBox, 5000);
        const inp = document.getElementById('mediaAdminPassInput');
        if (inp) setTimeout(function() { try { inp.focus(); } catch (e) {} }, 40);
      }
    }

    function closeCustomMediaAdmin() {
      if (mediaAdminClockTimer) { clearInterval(mediaAdminClockTimer); mediaAdminClockTimer = null; }
      const mod = document.getElementById('customMediaAdminModal');
      if (mod) {
        mod.classList.add('hidden');
        mod.classList.remove('flex');
      }
    }

    function lockStandaloneMediaAdmin() {
      customMediaAdminToken = null;
      renderCustomMediaAdminModalBody();
      updateMediaAdminClockBox();
      if (mediaAdminClockTimer) clearInterval(mediaAdminClockTimer);
      mediaAdminClockTimer = setInterval(updateMediaAdminClockBox, 5000);
      renderAll();
    }

    function renderCustomMediaAdminModalBody() {
      const lockPane = document.getElementById('mediaAdminLockPane');
      const managePane = document.getElementById('mediaAdminManagePane');
      if (!lockPane || !managePane) return;
      if (!customMediaAdminToken) {
        lockPane.classList.remove('hidden');
        managePane.classList.add('hidden');
        return;
      }
      lockPane.classList.add('hidden');
      managePane.classList.remove('hidden');
      if (mediaAdminClockTimer) { clearInterval(mediaAdminClockTimer); mediaAdminClockTimer = null; }
      const slotKey = mediaAdminTarget ? mediaAdminTarget.slotKey : '';
      const items = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey] : [];
      const isDefaultHidden = Boolean(HIDDEN_DEFAULT_SLOTS[slotKey]);
      const defStatusEl = document.getElementById('mediaAdminDefaultStatus');
      const defBtnEl = document.getElementById('mediaAdminToggleDefaultBtn');
      if (defStatusEl) {
        defStatusEl.textContent = isDefaultHidden
          ? 'ಪ್ರಸ್ತುತ ಮರೆಮಾಡಲಾಗಿದೆ (Currently hidden from website view)'
          : 'ಪ್ರಸ್ತುತ ವೆಬ್‌ಪುಟದಲ್ಲಿ ಕಾಣಿಸುತ್ತಿದೆ (Visible as slide #1)';
      }
      if (defBtnEl) {
        if (isDefaultHidden) {
          defBtnEl.textContent = '↺ ಮೂಲ ಮರುಸ್ಥಾಪಿಸಿ (Restore Default)';
          defBtnEl.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer bg-amber-600 hover:bg-amber-700 text-white';
        } else {
          defBtnEl.textContent = '👁️‍🗨️ ಮೂಲ ತೆಗೆಯಿರಿ / ಮರೆಮಾಡಿ (Remove Default)';
          defBtnEl.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer bg-red-800/90 hover:bg-red-700 text-white';
        }
        defBtnEl.onclick = function() {
          toggleStandaloneDefaultHidden(slotKey, !isDefaultHidden);
        };
      }
      const countEl = document.getElementById('mediaAdminCount');
      const listEl = document.getElementById('mediaAdminList');
      if (countEl) countEl.textContent = String(items.length);
      if (listEl) {
        if (items.length === 0) {
          listEl.innerHTML = '<div class="col-span-full p-4 rounded-xl border border-stone-200 dark:border-stone-800 text-center text-xs text-stone-500">ಈ ಜಾಗದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಚಿತ್ರ/ವಿಡಿಯೋಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ. / No custom media uploaded yet for this slot.</div>';
        } else {
          listEl.innerHTML = items.map(function(it, i) {
            const rawUrl = rImg(it.url);
            const u = escAttr(rawUrl);
            const cap = escAttr(it.caption || ('ಚಿತ್ರ #' + (i + 1)));
            const isVid = isVideoMediaSrc(rawUrl) || /^data:video\\//i.test(String(it.url || ''));
            const thumbHtml = isVid
              ? '<video src="' + u + '" muted playsinline preload="metadata" class="max-h-full max-w-full object-contain"></video>'
              : '<img src="' + u + '" alt="' + cap + '" class="max-h-full max-w-full object-contain" />';
            return '<div class="rounded-xl overflow-hidden border border-amber-500/30 bg-[#140E0B] text-white flex flex-col">'
              + '<div class="h-28 p-1.5 flex items-center justify-center bg-[#0D0907]">' + thumbHtml + '</div>'
              + '<div class="p-2 bg-[#1C1410] border-t border-amber-500/20 space-y-1.5">'
              + '<input type="text" value="' + cap + '" data-slot-key="' + escAttr(slotKey) + '" data-img-id="' + escAttr(it.id) + '" onblur="updateStandaloneMediaCaption(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'), this.value);" placeholder="Caption..." class="w-full px-2 py-1 text-[11px] rounded bg-stone-900 text-amber-100 border border-stone-700" />'
              + '<div class="flex items-center justify-between gap-1.5">'
              + '<div class="flex items-center gap-1">'
              + '<button type="button" ' + (i <= 0 ? 'disabled' : '') + ' data-slot-key="' + escAttr(slotKey) + '" data-img-id="' + escAttr(it.id) + '" onclick="reorderStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'), \\'left\\');" class="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-amber-100 text-[10px] font-semibold cursor-pointer">←</button>'
              + '<button type="button" ' + (i >= items.length - 1 ? 'disabled' : '') + ' data-slot-key="' + escAttr(slotKey) + '" data-img-id="' + escAttr(it.id) + '" onclick="reorderStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'), \\'right\\');" class="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-amber-100 text-[10px] font-semibold cursor-pointer">→</button>'
              + '</div>'
              + '<button type="button" data-slot-key="' + escAttr(slotKey) + '" data-img-id="' + escAttr(it.id) + '" onclick="removeStandaloneMediaImage(this.getAttribute(\\'data-slot-key\\'), this.getAttribute(\\'data-img-id\\'));" class="px-2 py-0.5 rounded bg-red-800/90 hover:bg-red-700 text-white text-[10px] font-semibold shrink-0 cursor-pointer">🗑 Remove</button>'
              + '</div></div>'
              + '</div>';
          }).join('');
        }
      }
    }

    async function reorderStandaloneMediaImage(slotKey, imageId, direction) {
      if (!customMediaAdminToken || !slotKey || !imageId) return;
      const list = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey].slice() : [];
      const idx = list.findIndex(function(it) { return it.id === imageId; });
      if (idx === -1) return;
      const nextIdx = direction === 'left' ? idx - 1 : idx + 1;
      if (nextIdx < 0 || nextIdx >= list.length) return;
      const tmp = list[idx]; list[idx] = list[nextIdx]; list[nextIdx] = tmp;
      CUSTOM_MEDIA_MAP[slotKey] = list;
      lsSet('nitya_pathana_offline_media_v1', JSON.stringify(CUSTOM_MEDIA_MAP));
      if (canReachBackendApi() && customMediaAdminToken !== 'offline-local-session') {
        try {
          const res = await fetch(PUBLIC_BASE_URL + '/api/custom-media/reorder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + customMediaAdminToken },
            body: JSON.stringify({ slotKey: slotKey, imageId: imageId, direction: direction })
          });
          const data = await res.json().catch(function() { return {}; });
          if (res.ok && data.customMediaMap) CUSTOM_MEDIA_MAP = data.customMediaMap;
        } catch (e) {}
      }
      renderCustomMediaAdminModalBody();
      renderAll();
    }

    async function updateStandaloneMediaCaption(slotKey, imageId, caption) {
      if (!customMediaAdminToken || !slotKey || !imageId) return;
      const list = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey].slice() : [];
      const idx = list.findIndex(function(it) { return it.id === imageId; });
      if (idx === -1) return;
      list[idx] = Object.assign({}, list[idx], { caption: String(caption || '').trim().slice(0, 220) });
      CUSTOM_MEDIA_MAP[slotKey] = list;
      lsSet('nitya_pathana_offline_media_v1', JSON.stringify(CUSTOM_MEDIA_MAP));
      if (canReachBackendApi() && customMediaAdminToken !== 'offline-local-session') {
        try {
          const res = await fetch(PUBLIC_BASE_URL + '/api/custom-media/caption', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + customMediaAdminToken },
            body: JSON.stringify({ slotKey: slotKey, imageId: imageId, caption: list[idx].caption })
          });
          const data = await res.json().catch(function() { return {}; });
          if (res.ok && data.customMediaMap) CUSTOM_MEDIA_MAP = data.customMediaMap;
        } catch (e) {}
      }
      renderAll();
    }

    async function unlockCustomMediaAdmin() {
      const inp = document.getElementById('mediaAdminPassInput');
      const errEl = document.getElementById('mediaAdminPassErr');
      const btn = document.getElementById('mediaAdminUnlockBtn');
      const rawPass = (inp ? inp.value : '').trim();
      if (!rawPass) {
        if (errEl) { errEl.textContent = 'ದಯವಿಟ್ಟು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ / Please enter password.'; errEl.classList.remove('hidden'); }
        return;
      }
      if (btn) btn.disabled = true;
      try {
        const norm = rawPass.replace(/[\\s:,._+/|·@-]/g, '').toLowerCase();
        const now = new Date();
        const candidates = [
          now,
          mediaAdminOpenedAt || now,
          new Date(now.getTime() - 60000),
          new Date(now.getTime() - 120000),
          new Date(now.getTime() - 180000),
          new Date(now.getTime() + 60000),
          new Date(now.getTime() + 120000)
        ];
        const valid = new Set();
        for (let i = 0; i < candidates.length; i++) {
          buildStandaloneImageTokens(candidates[i]).forEach(function(t) { valid.add(t); });
        }

        if (!canReachBackendApi()) {
          if (!valid.has(norm)) throw new Error('ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.');
          customMediaAdminToken = 'offline-local-session';
        } else {
          let serverToken = null;
          try {
            const res = await fetch(PUBLIC_BASE_URL + '/api/admin/unlock', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                password: rawPass,
                tzOffsetMinutes: new Date().getTimezoneOffset(),
                openedAtMs: mediaAdminOpenedAt ? mediaAdminOpenedAt.getTime() : undefined
              })
            });
            const data = await res.json().catch(function() { return {}; });
            if (res.ok && data && data.token) {
              serverToken = data.token;
            }
          } catch (netErr) {}

          if (serverToken) {
            customMediaAdminToken = serverToken;
          } else if (valid.has(norm)) {
            customMediaAdminToken = 'offline-local-session';
          } else {
            throw new Error('ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.');
          }
        }
        if (inp) inp.value = '';
        if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
        renderCustomMediaAdminModalBody();
        renderAll();
      } catch (e) {
        if (errEl) {
          errEl.textContent = (e && e.message) ? e.message : 'ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.';
          errEl.classList.remove('hidden');
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function downscaleImageFileToDataUrl(file) {
      return new Promise(function(resolve, reject) {
        const reader = new FileReader();
        reader.onerror = function() { reject(new Error('Could not read file')); };
        reader.onload = function() {
          const rawUrl = String(reader.result || '');
          if ((file.type && file.type.indexOf('video/') === 0) || file.type === 'image/gif' || file.size <= 7500000) {
            resolve(rawUrl);
            return;
          }
          const img = new Image();
          img.onload = function() {
            const maxEdge = 2400;
            const scale = Math.max(img.width, img.height) > maxEdge ? maxEdge / Math.max(img.width, img.height) : 1;
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * scale));
            c.height = Math.max(1, Math.round(img.height * scale));
            const ctx = c.getContext('2d');
            if (!ctx) { resolve(rawUrl); return; }
            ctx.drawImage(img, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/webp', 0.9));
          };
          img.onerror = function() { resolve(rawUrl); };
          img.src = rawUrl;
        };
        reader.readAsDataURL(file);
      });
    }

    async function handleStandaloneMediaFileSelect(fileList) {
      if (!mediaAdminTarget || !customMediaAdminToken || !fileList || fileList.length === 0) return;
      const stEl = document.getElementById('mediaAdminStatus');
      const capInp = document.getElementById('mediaAdminCaptionInput');
      const caption = capInp ? capInp.value.trim() : '';
      const slotKey = mediaAdminTarget.slotKey;
      const files = Array.from(fileList);
      if (stEl) {
        stEl.className = 'text-xs font-medium text-amber-700 dark:text-amber-300';
        stEl.textContent = '⏳ ಚಿತ್ರ / ವಿಡಿಯೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ / Uploading ' + files.length + ' file(s)...';
      }
      try {
        for (let i = 0; i < files.length; i++) {
          const f = files[i];
          const isVidFile = (f.type && f.type.indexOf('video/') === 0) || /\\.(?:mp4|webm)$/i.test(f.name);
          if (isVidFile && f.size > 30 * 1024 * 1024) {
            throw new Error('ವಿಡಿಯೋ ಫೈಲ್ ಗಾತ್ರ 30MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು / Video file must be under 30MB.');
          }
          const dataUrl = await downscaleImageFileToDataUrl(f);
          const isLocalMode = customMediaAdminToken === 'offline-local-session' || !canReachBackendApi();
          let savedRemotely = false;
          if (!isLocalMode) {
            try {
              const res = await fetch(PUBLIC_BASE_URL + '/api/custom-media', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': 'Bearer ' + customMediaAdminToken
                },
                body: JSON.stringify({ slotKey: slotKey, base64DataUrl: dataUrl, caption: caption || f.name.replace(/\\.[^.]+$/, '') })
              });
              const data = await res.json().catch(function() { return {}; });
              if (res.status === 401) {
                customMediaAdminToken = null;
                renderCustomMediaAdminModalBody();
                throw new Error('ಅಧಿವೇಶನದ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಪುನಃ ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Session expired.');
              }
              if (res.ok && data.customMediaMap) {
                CUSTOM_MEDIA_MAP = data.customMediaMap;
                savedRemotely = true;
              }
            } catch (uploadNetErr) {
              if (uploadNetErr && /Session expired/.test(String(uploadNetErr.message || ''))) throw uploadNetErr;
            }
          }
          if (!savedRemotely) {
            const existing = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey] : [];
            CUSTOM_MEDIA_MAP[slotKey] = existing.concat([{ id: 'local-' + Date.now() + '-' + i, url: dataUrl, caption: caption || f.name.replace(/\\.[^.]+$/, ''), uploadedAt: Date.now() }]);
            lsSet('nitya_pathana_offline_media_v1', JSON.stringify(CUSTOM_MEDIA_MAP));
          }
        }
        const listLen = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey].length : 0;
        const hasDefaultNow = !Boolean(HIDDEN_DEFAULT_SLOTS[slotKey]);
        customMediaSlideIdx[slotKey] = Math.max(0, (hasDefaultNow ? 1 : 0) + listLen - 1);
        if (capInp) capInp.value = '';
        if (stEl) {
          stEl.className = 'text-xs font-medium text-emerald-700 dark:text-emerald-400';
          stEl.textContent = '✅ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ / Uploaded & saved directly to this slot!';
        }
        renderCustomMediaAdminModalBody();
        renderRightWorkspace();
      } catch (e) {
        if (stEl) {
          stEl.className = 'text-xs font-medium text-red-600 dark:text-red-400';
          stEl.textContent = (e && e.message) ? e.message : 'Upload failed';
        }
      }
    }

    async function toggleStandaloneDefaultHidden(slotKey, hidden) {
      if (!slotKey || !customMediaAdminToken) return;
      try {
        const isLocalMode = customMediaAdminToken === 'offline-local-session' || !canReachBackendApi();
        let savedRemotely = false;
        if (!isLocalMode) {
          try {
            const res = await fetch(PUBLIC_BASE_URL + '/api/default-media-visibility', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + customMediaAdminToken
              },
              body: JSON.stringify({ slotKey: slotKey, hidden: Boolean(hidden) })
            });
            const data = await res.json().catch(function() { return {}; });
            if (res.status === 401) {
              customMediaAdminToken = null;
              renderCustomMediaAdminModalBody();
              return;
            }
            if (res.ok && data.hiddenDefaultSlots && typeof data.hiddenDefaultSlots === 'object') {
              HIDDEN_DEFAULT_SLOTS = data.hiddenDefaultSlots;
              savedRemotely = true;
            }
          } catch (e) {}
        }
        if (!savedRemotely) {
          if (hidden) HIDDEN_DEFAULT_SLOTS[slotKey] = true;
          else delete HIDDEN_DEFAULT_SLOTS[slotKey];
          lsSet('nitya_pathana_offline_hidden_defaults_v1', JSON.stringify(HIDDEN_DEFAULT_SLOTS));
        }
        customMediaSlideIdx[slotKey] = 0;
        renderCustomMediaAdminModalBody();
        renderRightWorkspace();
      } catch (e) {}
    }

    async function removeStandaloneMediaImage(slotKey, imageId) {
      if (!slotKey || !imageId || !customMediaAdminToken) return;
      try {
        const isLocalMode = customMediaAdminToken === 'offline-local-session' || !canReachBackendApi();
        let savedRemotely = false;
        if (!isLocalMode && !String(imageId).startsWith('local-')) {
          try {
            const res = await fetch(PUBLIC_BASE_URL + '/api/custom-media', {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + customMediaAdminToken
              },
              body: JSON.stringify({ slotKey: slotKey, imageId: imageId })
            });
            const data = await res.json().catch(function() { return {}; });
            if (res.status === 401) {
              customMediaAdminToken = null;
              renderCustomMediaAdminModalBody();
              return;
            }
            if (res.ok && data.customMediaMap) {
              CUSTOM_MEDIA_MAP = data.customMediaMap;
              savedRemotely = true;
            }
          } catch (e) {}
        }
        if (!savedRemotely) {
          const list = Array.isArray(CUSTOM_MEDIA_MAP[slotKey]) ? CUSTOM_MEDIA_MAP[slotKey] : [];
          const next = list.filter(function(it) { return it.id !== imageId; });
          if (next.length > 0) CUSTOM_MEDIA_MAP[slotKey] = next;
          else delete CUSTOM_MEDIA_MAP[slotKey];
          lsSet('nitya_pathana_offline_media_v1', JSON.stringify(CUSTOM_MEDIA_MAP));
        }
        customMediaSlideIdx[slotKey] = 0;
        renderCustomMediaAdminModalBody();
        renderRightWorkspace();
      } catch (e) {}
    }

    function jumpToStandaloneSearchMatch(val) {
      const rawQ = String(val || '').toLowerCase().trim();
      if (!rawQ) return;
      const allEff = getEffectiveMantras();
      let matched = null;
      const numMatch = rawQ.match(/(?:^|#|\\s)(\\d{1,2})(?:\\s|$|[.,!?])/);
      if (numMatch) {
        const num = parseInt(numMatch[1], 10);
        matched = allEff.find(function(m) { return m.orderNumber === num; });
      }
      if (!matched) {
        const q = normalizeStandaloneVoiceQuery(val) || rawQ;
        matched = allEff.find(function(m) {
          return m.titleKn.toLowerCase().indexOf(q) !== -1 ||
            m.titleEn.toLowerCase().indexOf(q) !== -1 ||
            String(m.titleSa || '').toLowerCase().indexOf(q) !== -1 ||
            m.deitySpecificNameKn.toLowerCase().indexOf(q) !== -1 ||
            m.deitySpecificNameEn.toLowerCase().indexOf(q) !== -1;
        });
        if (!matched) {
          const words = q.split(/\\s+/).filter(function(w) { return w.length >= 2; });
          if (words.length > 0) {
            matched = allEff.find(function(m) {
              const hay = (m.titleKn + ' ' + m.titleEn + ' ' + (m.titleSa || '') + ' ' + m.deitySpecificNameKn + ' ' + m.deitySpecificNameEn + ' ' + m.kannadaText).toLowerCase();
              return words.some(function(w) { return hay.indexOf(w) !== -1; });
            });
          }
        }
      }
      if (matched) selectMantraTab(matched.id);
    }

    function renderAll() {
      const filtered = getFilteredMantras();
      const allEffective = getEffectiveMantras();
      const byId = {};
      allEffective.forEach(function(m) { byId[m.id] = m; });
      const assignments = getEffectiveTabAssignments();
      const activeMainTab = MAIN_CATEGORY_TABS.find(function(t) { return t.id === activeMainTabId; }) || MAIN_CATEGORY_TABS[0];
      const activeSubIds = assignments[activeMainTab.id] || [];
      const activeSubMantras = activeSubIds.map(function(id) { return byId[id]; }).filter(Boolean);
      const activeMantra = byId[activeMantraId] || activeSubMantras[0] || filtered[0] || allEffective[0];
      if (activeMantra) activeMantraId = activeMantra.id;
      const activeIdx = activeMantra ? filtered.findIndex(function(m) { return m.id === activeMantra.id; }) : -1;

      const footerCountEl = document.getElementById('footerTotalCount');
      if (footerCountEl) footerCountEl.textContent = allEffective.length;
      const dropCountEl = document.getElementById('dropdownFilteredCount');
      if (dropCountEl) dropCountEl.textContent = filtered.length;

      // Show/Hide ALL Admin-Only Controls Strictly Based on Unlock State
      const isAdm = Boolean(customMediaAdminToken);
      const adminBar = document.getElementById('standaloneAdminBar');
      const adminBadge = document.getElementById('standaloneAdminBadge');
      const adminHeroBtn = document.getElementById('standaloneMediaAdminBtn');
      const adminEditBtn = document.getElementById('standaloneEditMantraBtn');
      if (adminBar) { adminBar.classList.toggle('hidden', !isAdm); }
      if (adminBadge) { adminBadge.classList.toggle('hidden', !isAdm); }
      if (adminHeroBtn) { adminHeroBtn.classList.toggle('hidden', !isAdm); adminHeroBtn.classList.toggle('inline-flex', isAdm); }
      if (adminEditBtn) { adminEditBtn.classList.toggle('hidden', !isAdm); adminEditBtn.classList.toggle('inline-flex', isAdm); }

      // Row 1 — All Main Category Tabs + Devi Purana & Kunjika in ONE Single Line on Desktop (No Wrap, No Horizontal Scroll)
      const mainRow = document.getElementById('mainTabsRow');
      if (mainRow) {
        const catHtml = MAIN_CATEGORY_TABS.map(function(tab) {
          const act = tab.id === activeMainTab.id;
          const tabLbl = getMainTabLabel(tab);
          return '<button type="button" role="tab" data-tab-id="' + escAttr(tab.id) + '" title="' + escAttr(tabLbl) + '" aria-selected="' + act + '" onclick="selectMainTab(\\'' + escAttr(tab.id) + '\\');" class="hcmm-main-tab' + (tab.id === 'daily-mantras' ? ' hcmm-main-tab-nowrap' : '') + (act ? ' active' : '') + '">' + escAttr(tabLbl) + '</button>';
        }).join('');
        const extHtml = EXTERNAL_MAIN_NAV_LINKS.map(function(ext) {
          const extLbl = getMainTabLabel(ext);
          return '<a href="' + escAttr(ext.href) + '" target="_blank" rel="noopener noreferrer" data-tab-id="' + escAttr(ext.id) + '" title="' + escAttr(extLbl + ' — ' + ext.title) + '" class="hcmm-main-tab hcmm-main-tab-nowrap hcmm-ext-tab">' + escAttr(extLbl) + '</a>';
        }).join('');
        mainRow.innerHTML = catHtml + extHtml;
      }

      // Row 2 — Properly Arranged Uniform Grid of Sub-Tabs Directly Below Main Tabs (Selected Language, NO # numbers, Zero horizontal scroll)
      const subRow = document.getElementById('subTabsRow');
      if (subRow) {
        subRow.classList.remove('sub-cols-1', 'sub-cols-2', 'sub-cols-5', 'sub-cols-6');
        const cnt = activeSubMantras.length;
        subRow.classList.add(cnt <= 1 ? 'sub-cols-1' : cnt === 2 ? 'sub-cols-2' : cnt <= 5 ? 'sub-cols-5' : 'sub-cols-6');
        if (cnt > 0) {
          subRow.innerHTML = activeSubMantras.map(function(item) {
            const act = activeMantra && item.id === activeMantra.id;
            const cleanTitle = stripLeadingOrderMarker(getMantraTitle(item));
            return '<button type="button" role="tab" title="' + escAttr(cleanTitle) + '" aria-selected="' + act + '" onclick="selectMantraTab(\\'' + escAttr(item.id) + '\\');" class="hcmm-sub-tab' + (act ? ' active' : '') + '"><span class="hcmm-sub-tab-text">' + escAttr(cleanTitle) + '</span></button>';
          }).join('');
        } else {
          subRow.innerHTML = '<span class="text-xs text-stone-500 py-1 px-2">No mantras currently assigned to this category.</span>';
        }
      }

      // Optional Main Tab Header Banner Carousel Slot (Hidden in public mode when empty)
      const bannerHost = document.getElementById('standaloneMainTabBannerSlot');
      if (bannerHost) {
        const bannerHtml = wrapCarouselSlotHtml(mainTabHeroSlotKey(activeMainTab.id), getMainTabLabel(activeMainTab) + ' — Header Banner', 'hero', '', { hasBuiltInDefault: false, hideEmptyShell: true });
        bannerHost.innerHTML = bannerHtml;
      }

      // Admin-Only Unassigned Entry Notice
      const unassignedEl = document.getElementById('standaloneUnassignedNote');
      if (unassignedEl && activeMantra) {
        const assignedTabs = findMainTabsForMantra(activeMantra.id, assignments);
        if (isAdm && assignedTabs.length === 0) {
          unassignedEl.classList.remove('hidden');
          unassignedEl.classList.add('flex');
          unassignedEl.innerHTML = '<span>Admin note: This entry (#' + String(activeMantra.orderNumber).padStart(2, '0') + ') is not currently assigned to any Main Tab. It stays accessible in the dropdown.</span>'
            + '<button type="button" onclick="openStandaloneMantraEditor();" class="px-2.5 py-1 rounded-md bg-amber-700 hover:bg-amber-800 text-white font-semibold cursor-pointer">Assign to Main Tab</button>';
        } else {
          unassignedEl.classList.add('hidden');
          unassignedEl.classList.remove('flex');
          unassignedEl.innerHTML = '';
        }
      }

      // Existing #00–#59 Dropdown (Two-way synced with Main Tabs & Sub-Tabs)
      const dropdownEl = document.getElementById('topMantraDropdown');
      if (dropdownEl) {
        if (filtered.length === 0) {
          dropdownEl.innerHTML = '<option value="">ಯಾವುದೇ ಮಂತ್ರ ಕಂಡುಬಂದಿಲ್ಲ / No matching mantras</option>';
        } else {
          dropdownEl.innerHTML = filtered.map(function(item) {
            const sel = activeMantra && item.id === activeMantra.id ? ' selected' : '';
            return '<option value="' + escAttr(item.id) + '"' + sel + '>#' + String(item.orderNumber).padStart(2, '0') + ' · ' + escAttr(getMantraTitle(item)) + ' (' + escAttr(item.deitySpecificNameKn) + ')</option>';
          }).join('');
          if (activeMantra) dropdownEl.value = activeMantra.id;
        }
      }

      const resetBtn = document.getElementById('topResetFilterBtn');
      const sInpVal = (document.getElementById('searchInput')?.value || '').trim();
      if (resetBtn) {
        if (sInpVal) resetBtn.classList.remove('hidden');
        else resetBtn.classList.add('hidden');
      }

      const topPrevBtn = document.getElementById('topPrevMantraBtn');
      const topNextBtn = document.getElementById('topNextMantraBtn');
      if (topPrevBtn) topPrevBtn.disabled = activeIdx <= 0;
      if (topNextBtn) topNextBtn.disabled = activeIdx < 0 || activeIdx >= filtered.length - 1;

      const langSelectEl = document.getElementById('langSelect');
      if (langSelectEl) langSelectEl.value = selectedLang;

      renderRightWorkspace();
    }

    async function hydrateLiveCustomMediaFromServer() {
      if (typeof window === 'undefined' || !canReachBackendApi()) return;
      try {
        const res = await fetch(PUBLIC_BASE_URL + '/api/custom-media', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        let changed = false;
        if (data && data.customMediaMap && typeof data.customMediaMap === 'object') {
          CUSTOM_MEDIA_MAP = data.customMediaMap;
          changed = true;
        }
        if (data && data.hiddenDefaultSlots && typeof data.hiddenDefaultSlots === 'object') {
          const nextHidden = {};
          Object.keys(data.hiddenDefaultSlots).forEach(function(k) {
            if (!data.hiddenDefaultSlots[k]) return;
            const customList = Array.isArray(CUSTOM_MEDIA_MAP[k]) ? CUSTOM_MEDIA_MAP[k] : [];
            if (k.indexOf('sankalpa-mantra__stanza__') === 0 && customList.length === 0) return;
            nextHidden[k] = true;
          });
          HIDDEN_DEFAULT_SLOTS = nextHidden;
          changed = true;
        }
        if (changed) {
          mergeOfflineLocalMediaState();
          renderRightWorkspace();
        }
      } catch (e) {}
    }

    // =========================================================================
    // INTERACTIVE REALISTIC GOOGLE MAPS FOR PILGRIMAGE CIRCUITS
    // (18 Shakti Peethas, 12 Jyotirlingas, 52 Shakti Peethas, 64 Yogini Temples)
    // =========================================================================
    const PILGRIMAGE_MAP_GEO_PREFIX = 'nitya_pathana_gmp_geo_v3_';
    const PILGRIMAGE_MAP_GEO_LEGACY_PREFIX = 'nitya_pathana_gmp_geo_v2_';
    const PILGRIMAGE_MAP_GEO_TTL_MS = 14 * 24 * 60 * 60 * 1000;
    const pilgrimageState = {
      activeType: null,
      mapTypeId: 'terrain',
      regionFilter: 'all',
      selectedSiteId: null,
      resolvedMap: {},
      mapInstance: null,
      infoWindow: null,
      markersBySiteId: {},
      userLocation: null,
      userMarker: null,
      loaderPromise: null,
      libs: null,
      mountSessionId: 0,
      isResolving: false,
      quotaHit: false,
      lastError: ''
    };

    function computePilgrimageDistanceKm(a, b) {
      if (!a || !b) return null;
      var R = 6371;
      var toRad = function(deg) { return (deg * Math.PI) / 180; };
      var dLat = toRad(b.lat - a.lat);
      var dLng = toRad(b.lng - a.lng);
      var sinLat = Math.sin(dLat / 2);
      var sinLng = Math.sin(dLng / 2);
      var h = sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
      return Math.round(2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
    }

    function getPilgrimageTypeForMantra(mantraId) {
      if (mantraId === 'ashtadasha-shaktipeetha-stotram') return 'shaktipeetha';
      if (mantraId === 'dwadasa-linga-stotram') return 'jyotirlinga';
      if (mantraId === 'dwipanchashat-shaktipeetha-stotram') return 'shaktipeetha52';
      if (mantraId === 'chausath-yogini-stotra-temples') return 'yogini64';
      return null;
    }

    function getPilgrimageMeta(type) {
      if (type === 'shaktipeetha') {
        return {
          headingKn: 'ಅಷ್ಟಾದಶ ಮಹಾ ಶಕ್ತಿಪೀಠಗಳ ನೈಜ ಭೂಪಟ (೧೮ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳು)',
          headingEn: 'Interactive Map of the 18 Maha Shakti Peethas',
          subtitle: 'ನಕ್ಷೆಯಲ್ಲಿರುವ ಯಾವುದೇ ಸಂಖ್ಯೆಯ ಮೇಲೆ ಅಥವಾ ಕೆಳಗಿನ ಪಟ್ಟಿಯಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಆ ದೇವಿಯ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ವಿವರ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ.',
          listTitle: '೧೮ ಶಕ್ತಿಪೀಠಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ:',
          bannerStyle: 'background:linear-gradient(90deg,#7C2D12,#9A3412,#B45309);',
          pinColor: '#9A3412'
        };
      }
      if (type === 'shaktipeetha52') {
        return {
          headingKn: '೫೨ ಶಕ್ತಿಪೀಠಗಳ ಸಂಪೂರ್ಣ ನೈಜ ಭೂಪಟ (ದ್ವಿಪಂಚಾಶತ್ ಮಹಾಪೀಠಗಳು)',
          headingEn: 'Interactive Map of All 52 Sacred Shakti Peethas',
          subtitle: 'ಭಾರತ, ನೇಪಾಳ, ಬಾಂಗ್ಲಾದೇಶ, ಪಾಕಿಸ್ತಾನ, ಶ್ರೀಲಂಕಾ ಮತ್ತು ಟಿಬೆಟ್‌ನಾದ್ಯಂತ ನೆಲೆಸಿರುವ ೫೨ ಶಕ್ತಿಪೀಠಗಳ ನಿಖರ ಸ್ಥಳ, ಸತೀ ಅಂಗ, ಶಕ್ತಿ ಮತ್ತು ಭೈರವ ವಿವರ.',
          listTitle: '೫೨ ಶಕ್ತಿಪೀಠಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ:',
          bannerStyle: 'background:linear-gradient(90deg,#881337,#9A3412,#B45309);',
          pinColor: '#B91C1C'
        };
      }
      if (type === 'yogini64') {
        return {
          headingKn: 'ಭಾರತದ ೬೪ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ನೈಜ ಭೂಪಟ (ಚೌಸಠ್ ಯೋಗಿನೀ ಕ್ಷೇತ್ರಗಳು)',
          headingEn: 'Interactive Map of India Historic 64 Yogini Temples',
          subtitle: 'ಮಿತಾವಳಿ, ಭೇಡಾಘಾಟ್, ಖಜುರಾಹೋ, ಹೀರಾಪುರ, ರಾಣಿಪುರ-ಝರಿಯಾಲ್, ವಾರಾಣಸಿ, ಉಜ್ಜಯಿನಿ ಮುಂತಾದ ಪ್ರಮುಖ ಚೌಸಠ್ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ವಿವರ.',
          listTitle: 'ಪ್ರಮುಖ ೬೪ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ:',
          bannerStyle: 'background:linear-gradient(90deg,#4C1D95,#6D28D9,#9A3412);',
          pinColor: '#6D28D9'
        };
      }
      return {
        headingKn: 'ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ನೈಜ ಭೂಪಟ (೧೨ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳು)',
        headingEn: 'Interactive Map of the 12 Sacred Jyotirlingas',
        subtitle: 'ನಕ್ಷೆಯಲ್ಲಿರುವ ಯಾವುದೇ ಸಂಖ್ಯೆಯ ಮೇಲೆ ಅಥವಾ ಕೆಳಗಿನ ಪಟ್ಟಿಯಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಆ ಜ್ಯೋತಿರ್ಲಿಂಗದ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ವಿವರ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ.',
        listTitle: '೧೨ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ:',
        bannerStyle: 'background:linear-gradient(90deg,#7C2D12,#9A3412,#B45309);',
        pinColor: '#7C2D12'
      };
    }

    function normalizeGeoKey(str) {
      return String(str || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    }

    function pilgrimageCacheKey(site) {
      var token = normalizeGeoKey(site.canonicalKey || site.placeQuery);
      return PILGRIMAGE_MAP_GEO_PREFIX + token;
    }

    function pilgrimageLegacyCacheKeys(site) {
      var list = [];
      if (site.canonicalKey) {
        list.push(PILGRIMAGE_MAP_GEO_PREFIX + 'canon_' + normalizeGeoKey(site.canonicalKey));
      }
      list.push(PILGRIMAGE_MAP_GEO_LEGACY_PREFIX + normalizeGeoKey(site.placeQuery));
      return list;
    }

    function readPilgrimageGeoCache(site) {
      try {
        var primary = pilgrimageCacheKey(site);
        var keys = [primary].concat(pilgrimageLegacyCacheKeys(site));
        for (var i = 0; i < keys.length; i++) {
          var raw = localStorage.getItem(keys[i]);
          if (!raw) continue;
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed.lat === 'number' && typeof parsed.lng === 'number' && !isNaN(parsed.lat) && !isNaN(parsed.lng) && (Date.now() - parsed.cachedAt) < PILGRIMAGE_MAP_GEO_TTL_MS) {
            var entry = { placeId: typeof parsed.placeId === 'string' ? parsed.placeId : '', lat: parsed.lat, lng: parsed.lng, cachedAt: parsed.cachedAt };
            if (i > 0) {
              try { localStorage.setItem(primary, JSON.stringify(entry)); } catch (e2) {}
            }
            return entry;
          }
        }
      } catch (e) {}
      return null;
    }

    function writePilgrimageGeoCache(site, entry) {
      try {
        localStorage.setItem(pilgrimageCacheKey(site), JSON.stringify(entry));
      } catch (e) {}
    }

    function getRegionCodeForSite(site) {
      var text = (String(site.stateOrCountryEn || '') + ' ' + String(site.kshetraEn || '') + ' ' + String(site.placeQuery || '')).toLowerCase();
      if (text.indexOf('sri lanka') >= 0 || text.indexOf('trincomalee') >= 0) return 'lk';
      if (text.indexOf('nepal') >= 0 || text.indexOf('kathmandu') >= 0 || text.indexOf('muktinath') >= 0 || text.indexOf('pokhara') >= 0) return 'np';
      if (text.indexOf('bangladesh') >= 0 || text.indexOf('dhaka') >= 0 || text.indexOf('sylhet') >= 0 || text.indexOf('chittagong') >= 0 || text.indexOf('barisal') >= 0 || text.indexOf('satkhira') >= 0 || text.indexOf('bogra') >= 0) return 'bd';
      if (text.indexOf('pakistan') >= 0 || text.indexOf('balochistan') >= 0 || text.indexOf('karachi') >= 0 || text.indexOf('neelum') >= 0 || text.indexOf('sharda peeth') >= 0) return 'pk';
      if (text.indexOf('tibet') >= 0 || text.indexOf('manasarovar') >= 0 || text.indexOf('kashmir') >= 0) return undefined;
      if (text.indexOf('india') >= 0) return 'in';
      return undefined;
    }

    function buildSearchQueriesForSite(site) {
      var list = [];
      function pushUnique(q) {
        var clean = String(q || '').replace(/\\s+/g, ' ').trim();
        if (!clean) return;
        for (var i = 0; i < list.length; i++) {
          if (list[i].toLowerCase() === clean.toLowerCase()) return;
        }
        list.push(clean);
      }
      pushUnique(site.placeQuery);
      if (site.fallbackPlaceQuery) pushUnique(site.fallbackPlaceQuery);
      var kshetraClean = String(site.kshetraEn || '').replace(/\\([^)]*\\)/g, ' ').replace(/\\s+/g, ' ').trim();
      var kshetraFull = String(site.kshetraEn || '').replace(/[()]/g, ' ').replace(/\\s+/g, ' ').trim();
      var stateClean = String(site.stateOrCountryEn || '').replace(/\\([^)]*\\)/g, ' ').replace(/\\s+/g, ' ').trim();
      if (kshetraClean && stateClean) pushUnique(kshetraClean + ', ' + stateClean);
      if (kshetraFull && stateClean) pushUnique(kshetraFull + ', ' + stateClean);
      return list;
    }

    function getVisiblePilgrimageSites(type) {
      var list = PILGRIMAGE_CIRCUITS[type] || [];
      if (type !== 'shaktipeetha52' || pilgrimageState.regionFilter === 'all') return list;
      return list.filter(function(s) { return s.region === pilgrimageState.regionFilter; });
    }

    function buildPilgrimageMapsLink(site, resolved) {
      var q = encodeURIComponent(site.placeQuery || (site.deityEn + ' ' + site.kshetraEn));
      if (pilgrimageState.userLocation && resolved) {
        var dirUrl = 'https://www.google.com/maps/dir/?api=1&origin=' + pilgrimageState.userLocation.lat + ',' + pilgrimageState.userLocation.lng + '&destination=' + q;
        if (resolved.placeId) dirUrl += '&destination_place_id=' + encodeURIComponent(resolved.placeId);
        return dirUrl;
      }
      if (resolved && resolved.googleMapsURI) return resolved.googleMapsURI;
      if (resolved && resolved.placeId) {
        return 'https://www.google.com/maps/search/?api=1&query=' + q + '&query_place_id=' + encodeURIComponent(resolved.placeId);
      }
      return 'https://www.google.com/maps/search/?api=1&query=' + q;
    }

    function renderPilgrimageMapSectionHtml(mantraId) {
      var type = getPilgrimageTypeForMantra(mantraId);
      if (!type) return '';
      var meta = getPilgrimageMeta(type);
      var allSites = PILGRIMAGE_CIRCUITS[type] || [];
      var regionBar = '';
      if (type === 'shaktipeetha52') {
        var regions = [
          ['all', 'ಎಲ್ಲಾ ೫೨ (All 52)'],
          ['north', 'ಉತ್ತರ & ಹಿಮಾಲಯ'],
          ['east', 'ಪೂರ್ವ & ಬಂಗಾಳ-ಅಸ್ಸಾಂ'],
          ['west', 'ಪಶ್ಚಿಮ & ಮಧ್ಯ ಭಾರತ'],
          ['south', 'ದಕ್ಷಿಣ ಭಾರತ'],
          ['subcontinent', 'ನೇಪಾಳ / ಬಾಂಗ್ಲಾ / ಲಂಕಾ / ಟಿಬೆಟ್ / ಪಾಕ್']
        ];
        regionBar = '<div id="pilgrimageRegionBar" class="px-4 py-2.5 bg-stone-50 dark:bg-stone-900/90 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-1.5 text-xs">' +
          '<span class="font-bold text-stone-700 dark:text-stone-300 mr-1">ಪ್ರದೇಶ ಆಯ್ಕೆ (Region):</span>' +
          regions.map(function(r) {
            var active = pilgrimageState.regionFilter === r[0];
            return '<button type="button" onclick="setPilgrimageRegionFilter(\\'' + r[0] + '\\')" class="px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ' +
              (active ? 'bg-[#9A3412] text-white border-[#9A3412]' : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700') +
              '">' + r[1] + '</button>';
          }).join('') +
        '</div>';
      }

      return '<section id="sacredPilgrimageMapSection" data-map-type="' + type + '" class="mt-8 rounded-2xl border-2 border-[#9A3412]/35 dark:border-amber-500/40 bg-white dark:bg-stone-900 shadow-sm overflow-hidden">' +
        '<div style="' + meta.bannerStyle + '" class="px-4 sm:px-6 py-4 text-white">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div class="space-y-1">' +
              '<h3 class="text-lg sm:text-xl font-bold font-serif-sacred tracking-wide">🧭 ' + escAttr(meta.headingKn) + '</h3>' +
              '<p class="text-xs sm:text-sm text-amber-100 font-medium">' + escAttr(meta.headingEn) + ' · ' + escAttr(meta.subtitle) + '</p>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-1.5 text-xs">' +
              '<button type="button" onclick="setPilgrimageMapType(\\'terrain\\')" class="px-2.5 py-1 rounded-md font-semibold cursor-pointer ' + (pilgrimageState.mapTypeId === 'terrain' ? 'bg-amber-400 text-stone-950' : 'bg-black/25 text-amber-100 border border-white/20') + '">ಭೂಪಟ (Terrain)</button>' +
              '<button type="button" onclick="setPilgrimageMapType(\\'hybrid\\')" class="px-2.5 py-1 rounded-md font-semibold cursor-pointer ' + (pilgrimageState.mapTypeId === 'hybrid' ? 'bg-amber-400 text-stone-950' : 'bg-black/25 text-amber-100 border border-white/20') + '">ಉಪಗ್ರಹ (Satellite)</button>' +
              '<button type="button" onclick="setPilgrimageMapType(\\'roadmap\\')" class="px-2.5 py-1 rounded-md font-semibold cursor-pointer ' + (pilgrimageState.mapTypeId === 'roadmap' ? 'bg-amber-400 text-stone-950' : 'bg-black/25 text-amber-100 border border-white/20') + '">ನಕ್ಷೆ (Map)</button>' +
              '<button type="button" id="pilgrimageLocateMeBtn" onclick="locateUserOnPilgrimageMap()" class="px-2.5 py-1 rounded-md font-semibold cursor-pointer bg-blue-600/90 hover:bg-blue-600 border border-blue-200/40 text-white">📍 ' + (pilgrimageState.userLocation ? 'ನನ್ನ ಸ್ಥಳ ✓ (Located)' : 'ನನ್ನ ಸ್ಥಳ (My Location)') + '</button>' +
              '<button type="button" id="pilgrimageClearLocBtn" onclick="clearUserLocationOnPilgrimageMap()" class="' + (pilgrimageState.userLocation ? '' : 'hidden ') + 'px-2 py-1 rounded-md font-semibold cursor-pointer bg-black/30 hover:bg-black/45 border border-white/25 text-amber-100" title="Clear My Location">✕</button>' +
              '<button type="button" onclick="resetPilgrimageMapView()" class="px-2.5 py-1 rounded-md font-semibold cursor-pointer bg-white/15 border border-white/25 text-white">↺ ಎಲ್ಲಾ ' + allSites.length + ' (Show All)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        regionBar +
        '<div id="pilgrimageUserLocNotice" class="hidden px-4 py-2 text-xs bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border-b border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2"></div>' +
        '<div id="pilgrimageMapStatusBar" class="hidden px-4 py-2 text-xs bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-b border-stone-200 dark:border-stone-700 flex flex-wrap items-center justify-between gap-2"></div>' +
        '<div id="pilgrimageGoogleMapCanvas" style="width:100%;height:480px;" class="w-full bg-stone-100 dark:bg-stone-950"></div>' +
        '<div id="pilgrimageDetailPanel" class="hidden"></div>' +
        '<div class="p-4 sm:p-5 bg-stone-50/80 dark:bg-stone-950/60 border-t border-stone-200 dark:border-stone-800 space-y-3">' +
          '<div class="text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200">✨ ' + escAttr(meta.listTitle) + '</div>' +
          '<div id="pilgrimageDirectoryGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2" style="max-height:420px;overflow-y:auto;"></div>' +
        '</div>' +
      '</section>';
    }

    function ensureGoogleMapsLibrariesLoaded() {
      var apiKey = (typeof window !== 'undefined' && window.NITYA_PATHANA_MAPS_API_KEY) || GOOGLE_MAPS_API_KEY || '';
      if (!apiKey) return Promise.reject(new Error('NO_API_KEY'));
      if (pilgrimageState.libs) return Promise.resolve(pilgrimageState.libs);
      if (pilgrimageState.loaderPromise) return pilgrimageState.loaderPromise;

      pilgrimageState.loaderPromise = new Promise(function(resolve, reject) {
        try {
          if (!(window.google && window.google.maps && window.google.maps.importLibrary)) {
            (function(g) {
              var h, a, k, p = 'The Google Maps JavaScript API', c = 'google', l = 'importLibrary', q = '__ib__', m = document, b = window;
              b = b[c] || (b[c] = {});
              var d = b.maps || (b.maps = {}), r = new Set(), e = new URLSearchParams();
              var u = function() {
                return h || (h = new Promise(function(f, n) {
                  a = m.createElement('script');
                  e.set('libraries', Array.from(r).join(','));
                  for (k in g) e.set(k.replace(/[A-Z]/g, function(t) { return '_' + t[0].toLowerCase(); }), g[k]);
                  e.set('callback', c + '.maps.' + q);
                  a.src = 'https://maps.' + c + 'apis.com/maps/api/js?' + e;
                  d[q] = f;
                  a.onerror = function() { h = n(new Error(p + ' could not load.')); };
                  m.head.append(a);
                }));
              };
              if (!d[l]) d[l] = function(f) { r.add(f); return u().then(function() { return d[l](f); }); };
            })({ key: apiKey, v: 'weekly', language: 'en', region: 'IN' });
          }

          Promise.all([
            window.google.maps.importLibrary('maps'),
            window.google.maps.importLibrary('marker'),
            window.google.maps.importLibrary('places'),
            window.google.maps.importLibrary('core')
          ]).then(function(arr) {
            pilgrimageState.libs = { maps: arr[0], marker: arr[1], places: arr[2], core: arr[3] };
            resolve(pilgrimageState.libs);
          }).catch(function(err) {
            pilgrimageState.loaderPromise = null;
            reject(err);
          });
        } catch (err) {
          pilgrimageState.loaderPromise = null;
          reject(err);
        }
      });
      return pilgrimageState.loaderPromise;
    }

    function renderPilgrimageStatusBar(type) {
      var statusBar = document.getElementById('pilgrimageMapStatusBar');
      if (!statusBar) return;
      var allSites = PILGRIMAGE_CIRCUITS[type] || [];
      var resolvedCount = allSites.filter(function(s) { return !!pilgrimageState.resolvedMap[s.id]; }).length;
      var missingCount = Math.max(0, allSites.length - resolvedCount);

      if (pilgrimageState.isResolving) {
        statusBar.classList.remove('hidden');
        statusBar.innerHTML = '<span>Google Maps ಮೂಲಕ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳ ನಿಖರ ಸ್ಥಳಗಳನ್ನು ಗುರುತಿಸಲಾಗುತ್ತಿದೆ... (Locating shrines on Google Maps)</span><span class="font-mono font-bold">' + resolvedCount + '/' + allSites.length + '</span>';
        return;
      }

      if (missingCount > 0) {
        statusBar.classList.remove('hidden');
        var errNote = pilgrimageState.quotaHit
          ? 'Google Maps ಸೇವಾ ಮಿತಿ ತಲುಪಿದೆ. '
          : (resolvedCount === 0 && pilgrimageState.lastError ? '(' + escAttr(pilgrimageState.lastError) + ') ' : '');
        statusBar.innerHTML =
          '<span>' + errNote + 'ನಕ್ಷೆಯಲ್ಲಿ ' + resolvedCount + '/' + allSites.length + ' ಕ್ಷೇತ್ರಗಳು ಗುರುತಿಸಲ್ಪಟ್ಟಿವೆ (' + missingCount + ' ಬಾಕಿ ಇವೆ).</span>' +
          '<button type="button" onclick="retryPilgrimageMissing()" class="px-2.5 py-1 rounded-md bg-[#9A3412] hover:bg-[#7C2D12] text-white font-semibold cursor-pointer">↺ ಬಾಕಿ ಕ್ಷೇತ್ರಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ (Retry Missing ' + missingCount + ')</button>';
        return;
      }

      statusBar.classList.add('hidden');
      statusBar.innerHTML = '';
    }

    function renderPilgrimageDirectory() {
      var grid = document.getElementById('pilgrimageDirectoryGrid');
      if (!grid || !pilgrimageState.activeType) return;
      var sites = getVisiblePilgrimageSites(pilgrimageState.activeType);
      grid.innerHTML = sites.map(function(site) {
        var active = pilgrimageState.selectedSiteId === site.id;
        return '<button type="button" onclick="selectPilgrimageSite(\\'' + site.id + '\\')" class="text-left rounded-xl border px-3 py-2.5 transition-all flex items-start gap-2.5 cursor-pointer ' +
          (active ? 'border-[#9A3412] bg-[#9A3412] text-white shadow-sm' : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200') + '">' +
          '<span class="w-6 h-6 rounded-full font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ' +
            (active ? 'bg-amber-300 text-stone-950' : 'bg-[#9A3412]/12 dark:bg-amber-500/20 text-[#9A3412] dark:text-amber-300') + '">' + site.number + '</span>' +
          '<div class="min-w-0 flex-1">' +
            '<div class="text-xs sm:text-sm font-bold leading-snug truncate">' + escAttr(site.deityKn) + '</div>' +
            '<div class="text-[11px] leading-snug truncate ' + (active ? 'text-amber-100' : 'text-stone-500 dark:text-stone-400') + '">' + escAttr(site.kshetraKn) + ' · ' + escAttr(site.stateOrCountryKn) + '</div>' +
          '</div>' +
        '</button>';
      }).join('');
    }

    function renderPilgrimageDetailPanel() {
      var panel = document.getElementById('pilgrimageDetailPanel');
      if (!panel || !pilgrimageState.activeType) return;
      var list = PILGRIMAGE_CIRCUITS[pilgrimageState.activeType] || [];
      var site = list.find(function(s) { return s.id === pilgrimageState.selectedSiteId; });
      if (!site) {
        panel.className = 'hidden';
        panel.innerHTML = '';
        return;
      }
      var resolved = pilgrimageState.resolvedMap[site.id] || null;
      var meta = getPilgrimageMeta(pilgrimageState.activeType);
      var mapsUrl = buildPilgrimageMapsLink(site, resolved);
      var distKm = (pilgrimageState.userLocation && resolved) ? computePilgrimageDistanceKm(pilgrimageState.userLocation, resolved) : null;
      panel.className = 'p-4 sm:p-6 bg-[#FBF8F3] dark:bg-stone-800/80 border-t-2 border-[#9A3412]/40 dark:border-amber-500/40 space-y-3';
      panel.innerHTML =
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div class="flex items-start gap-3">' +
            '<div style="background:' + meta.pinColor + ';" class="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-base flex items-center justify-center shrink-0">' + site.number + '</div>' +
            '<div>' +
              '<h4 class="text-base sm:text-lg font-bold text-[#9A3412] dark:text-amber-300 font-serif-sacred">' + escAttr(site.deityKn) + ' <span class="text-stone-700 dark:text-stone-300 font-sans text-sm font-semibold">— ' + escAttr(site.deityEn) + '</span></h4>' +
              '<div class="text-xs sm:text-sm text-stone-700 dark:text-stone-300 font-medium mt-0.5">📍 ' + escAttr(site.kshetraKn) + ', ' + escAttr(site.stateOrCountryKn) + ' · ' + escAttr(site.kshetraEn) + ', ' + escAttr(site.stateOrCountryEn) + '</div>' +
            '</div>' +
          '</div>' +
          '<a href="' + escAttr(mapsUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0">' + (distKm !== null ? ('ದಾರಿ ನೋಡಿ (~' + distKm.toLocaleString() + ' km) ↗') : 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ ↗') + '</a>' +
        '</div>' +
        (site.extraBadgeKn ? '<div class="rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-700/60 px-3.5 py-2 text-xs sm:text-sm text-purple-950 dark:text-purple-200 font-semibold">' + escAttr(site.extraBadgeKn) + (site.extraBadgeEn ? '<span class="block text-xs font-normal mt-0.5">' + escAttr(site.extraBadgeEn) + '</span>' : '') + '</div>' : '') +
        '<div class="rounded-xl bg-amber-50/90 dark:bg-stone-900 border border-amber-300/60 px-3.5 py-2 text-xs sm:text-sm"><strong class="text-[#9A3412] dark:text-amber-300">ಶ್ಲೋಕ #' + site.stanzaNumber + ':</strong> “' + escAttr(site.verseExcerptKn) + '”</div>' +
        '<p class="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-100">' + escAttr(site.sacredDetailKn) + '</p>' +
        '<p class="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-200 dark:border-stone-700"><strong>Details: </strong>' + escAttr(site.sacredDetailEn) + '</p>' +
        (resolved && resolved.formattedAddress ? '<p class="text-xs text-stone-500 dark:text-stone-400"><strong>Verified Temple Location: </strong>' + escAttr((resolved.displayName ? resolved.displayName + ', ' : '') + resolved.formattedAddress) + '</p>' : '');
    }

    function openPilgrimageInfoWindowForSite(site) {
      if (!pilgrimageState.mapInstance || !pilgrimageState.infoWindow) return;
      var resolved = pilgrimageState.resolvedMap[site.id];
      if (!resolved) return;
      var meta = getPilgrimageMeta(pilgrimageState.activeType);
      var mapsUrl = buildPilgrimageMapsLink(site, resolved);
      var distKm = pilgrimageState.userLocation ? computePilgrimageDistanceKm(pilgrimageState.userLocation, resolved) : null;
      var html = '<div style="max-width:290px;font-family:sans-serif;color:#1c1917;line-height:1.45;">' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">' +
          '<span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:9999px;background:' + meta.pinColor + ';color:#fff;font-size:12px;font-weight:700;flex-shrink:0;">' + site.number + '</span>' +
          '<div><div style="font-weight:700;font-size:13px;color:#9A3412;">' + escAttr(site.deityKn) + '</div><div style="font-size:11px;color:#57534e;">' + escAttr(site.deityEn) + '</div></div>' +
        '</div>' +
        (site.extraBadgeKn ? '<div style="font-size:11px;background:#faf5ff;border:1px solid #e9d5ff;color:#581c87;padding:4px 7px;border-radius:6px;margin-bottom:5px;font-weight:600;">' + escAttr(site.extraBadgeKn) + '</div>' : '') +
        '<div style="font-size:11px;background:#fffbeb;border:1px solid #fde68a;color:#78350f;padding:4px 7px;border-radius:6px;margin-bottom:5px;">“' + escAttr(site.verseExcerptKn) + '” · ಶ್ಲೋಕ #' + site.stanzaNumber + '</div>' +
        '<div style="font-size:12px;margin-bottom:4px;"><strong>ಕ್ಷೇತ್ರ:</strong> ' + escAttr(site.kshetraKn) + ', ' + escAttr(site.stateOrCountryKn) + '</div>' +
        '<div style="font-size:12px;margin-bottom:6px;">' + escAttr(site.sacredDetailKn) + '</div>' +
        (resolved.formattedAddress ? '<div style="font-size:11px;color:#78716c;margin-bottom:6px;">📍 ' + escAttr(resolved.formattedAddress) + '</div>' : '') +
        (distKm !== null ? '<div style="font-size:11px;background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af;padding:4px 7px;border-radius:6px;margin-bottom:6px;font-weight:600;">🧭 ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ಅಂದಾಜು ದೂರ: ~' + distKm.toLocaleString() + ' km</div>' : '') +
        '<a href="' + escAttr(mapsUrl) + '" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:700;color:#9A3412;text-decoration:underline;">' + (pilgrimageState.userLocation ? 'ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ದಾರಿ ನೋಡಿ (Directions) ↗' : 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ ↗') + '</a>' +
      '</div>';
      pilgrimageState.infoWindow.setContent(html);
      var marker = pilgrimageState.markersBySiteId[site.id];
      if (marker) {
        pilgrimageState.infoWindow.open({ map: pilgrimageState.mapInstance, anchor: marker });
      } else {
        pilgrimageState.infoWindow.setPosition({ lat: resolved.lat, lng: resolved.lng });
        pilgrimageState.infoWindow.open(pilgrimageState.mapInstance);
      }
    }

    function createPilgrimagePinElement(site, isSelected, type) {
      var meta = getPilgrimageMeta(type);
      var bg = isSelected ? '#F59E0B' : meta.pinColor;
      var border = isSelected ? '#FEF3C7' : '#FFFFFF';
      var size = type === 'shaktipeetha52' ? 28 : 32;
      var wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;cursor:pointer;transform:' + (isSelected ? 'scale(1.25)' : 'scale(1)') + ';transition:transform 0.15s ease;';
      var circle = document.createElement('div');
      circle.textContent = String(site.number);
      circle.style.cssText = 'width:' + size + 'px;height:' + size + 'px;border-radius:9999px;background:' + bg + ';border:2px solid ' + border + ';color:#fff;font-family:monospace;font-size:' + (size === 28 ? 11 : 12) + 'px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,0.35);';
      var tail = document.createElement('div');
      tail.style.cssText = 'width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid ' + bg + ';margin-top:-1px;';
      wrap.appendChild(circle);
      wrap.appendChild(tail);
      return wrap;
    }

    function createUserLocationPinElement() {
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;';
      var halo = document.createElement('div');
      halo.style.cssText = 'position:absolute;width:24px;height:24px;border-radius:9999px;background:rgba(37,99,235,0.28);';
      var dot = document.createElement('div');
      dot.style.cssText = 'position:relative;width:14px;height:14px;border-radius:9999px;background:#2563EB;border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);';
      wrap.appendChild(halo);
      wrap.appendChild(dot);
      return wrap;
    }

    function syncUserLocationMarker() {
      if (pilgrimageState.userMarker) {
        try { pilgrimageState.userMarker.map = null; } catch (e) {}
        pilgrimageState.userMarker = null;
      }
      if (!pilgrimageState.mapInstance || !pilgrimageState.libs || !pilgrimageState.userLocation) return;
      var AdvancedMarkerElement = pilgrimageState.libs.marker.AdvancedMarkerElement;
      var pinEl = createUserLocationPinElement();
      var marker = new AdvancedMarkerElement({
        map: pilgrimageState.mapInstance,
        position: pilgrimageState.userLocation,
        title: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳ (Your Current Location)',
        zIndex: 2000
      });
      if (typeof marker.append === 'function') marker.append(pinEl);
      else marker.content = pinEl;
      pilgrimageState.userMarker = marker;
    }

    function updateUserLocationButtonsUi(noticeMsg) {
      var locBtn = document.getElementById('pilgrimageLocateMeBtn');
      var clrBtn = document.getElementById('pilgrimageClearLocBtn');
      var notice = document.getElementById('pilgrimageUserLocNotice');
      if (locBtn) {
        locBtn.textContent = pilgrimageState.userLocation ? '📍 ನನ್ನ ಸ್ಥಳ ✓ (Located)' : '📍 ನನ್ನ ಸ್ಥಳ (My Location)';
      }
      if (clrBtn) {
        if (pilgrimageState.userLocation) clrBtn.classList.remove('hidden');
        else clrBtn.classList.add('hidden');
      }
      if (notice) {
        if (noticeMsg) {
          notice.classList.remove('hidden');
          notice.innerHTML = '<span>📍 ' + escAttr(noticeMsg) + '</span><button type="button" onclick="this.parentNode.classList.add(\\'hidden\\');" class="font-bold cursor-pointer">✕</button>';
        } else {
          notice.classList.add('hidden');
          notice.innerHTML = '';
        }
      }
    }

    function locateUserOnPilgrimageMap() {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        updateUserLocationButtonsUi('Location access is unavailable in this browser.');
        return;
      }
      var locBtn = document.getElementById('pilgrimageLocateMeBtn');
      if (locBtn) locBtn.textContent = '⏳ Locating...';
      navigator.geolocation.getCurrentPosition(
        function(pos) {
          pilgrimageState.userLocation = {
            lat: Number(pos.coords.latitude.toFixed(6)),
            lng: Number(pos.coords.longitude.toFixed(6))
          };
          updateUserLocationButtonsUi('');
          syncUserLocationMarker();
          if (pilgrimageState.mapInstance) {
            pilgrimageState.mapInstance.panTo(pilgrimageState.userLocation);
            if ((pilgrimageState.mapInstance.getZoom() || 5) < 9) {
              pilgrimageState.mapInstance.setZoom(10);
            }
          }
          renderPilgrimageDetailPanel();
        },
        function(err) {
          updateUserLocationButtonsUi(
            err && err.code === 1
              ? 'Location permission denied. Allow location access in your browser to show your position on Google Maps.'
              : 'Unable to determine your current location right now.'
          );
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }

    function clearUserLocationOnPilgrimageMap() {
      pilgrimageState.userLocation = null;
      syncUserLocationMarker();
      updateUserLocationButtonsUi('');
      renderPilgrimageDetailPanel();
    }

    function syncPilgrimageMarkers() {
      if (!pilgrimageState.mapInstance || !pilgrimageState.libs || !pilgrimageState.activeType) return;
      var AdvancedMarkerElement = pilgrimageState.libs.marker.AdvancedMarkerElement;
      Object.keys(pilgrimageState.markersBySiteId).forEach(function(k) {
        try { pilgrimageState.markersBySiteId[k].map = null; } catch (e) {}
      });
      pilgrimageState.markersBySiteId = {};

      var visible = getVisiblePilgrimageSites(pilgrimageState.activeType);
      visible.forEach(function(site) {
        var resolved = pilgrimageState.resolvedMap[site.id];
        if (!resolved) return;
        var isSelected = pilgrimageState.selectedSiteId === site.id;
        var pinEl = createPilgrimagePinElement(site, isSelected, pilgrimageState.activeType);
        var marker = new AdvancedMarkerElement({
          map: pilgrimageState.mapInstance,
          position: { lat: resolved.lat, lng: resolved.lng },
          title: site.number + '. ' + site.deityEn + ' — ' + site.kshetraEn,
          zIndex: isSelected ? 1000 : site.number
        });
        if (typeof marker.append === 'function') marker.append(pinEl);
        else marker.content = pinEl;
        marker.addListener('click', function() {
          selectPilgrimageSite(site.id);
        });
        pilgrimageState.markersBySiteId[site.id] = marker;
      });
      syncUserLocationMarker();
    }

    function fitPilgrimageMapBounds() {
      if (!pilgrimageState.mapInstance || !pilgrimageState.libs || !pilgrimageState.activeType) return;
      var visible = getVisiblePilgrimageSites(pilgrimageState.activeType);
      var bounds = new pilgrimageState.libs.core.LatLngBounds();
      var count = 0;
      visible.forEach(function(site) {
        var resolved = pilgrimageState.resolvedMap[site.id];
        if (resolved) {
          bounds.extend({ lat: resolved.lat, lng: resolved.lng });
          count++;
        }
      });
      if (count > 0) {
        pilgrimageState.mapInstance.fitBounds(bounds, { top: 44, right: 36, bottom: 44, left: 36 });
      }
    }

    async function resolveSinglePilgrimagePlace(site) {
      if (!pilgrimageState.libs || !pilgrimageState.libs.places) return null;
      var cached = readPilgrimageGeoCache(site);
      if (cached) {
        return { placeId: cached.placeId, lat: cached.lat, lng: cached.lng };
      }
      var Place = pilgrimageState.libs.places.Place;
      var queries = buildSearchQueriesForSite(site);
      var regionCode = getRegionCodeForSite(site);
      for (var i = 0; i < queries.length; i++) {
        try {
          var req = {
            textQuery: queries[i],
            fields: ['id', 'location'],
            maxResultCount: 1
          };
          if (regionCode && i === 0) req.region = regionCode;
          var resp = await Place.searchByText(req);
          var place = resp && resp.places && resp.places[0];
          if (place && place.location) {
            var lat = typeof place.location.lat === 'function' ? place.location.lat() : place.location.lat;
            var lng = typeof place.location.lng === 'function' ? place.location.lng() : place.location.lng;
            if (typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng)) {
              var resolvedId = typeof place.id === 'string' ? place.id : '';
              writePilgrimageGeoCache(site, { placeId: resolvedId, lat: lat, lng: lng, cachedAt: Date.now() });
              return { placeId: resolvedId, lat: lat, lng: lng };
            }
          }
        } catch (err) {
          var msg = err && err.message ? err.message : String(err || '');
          if (/429|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|QuotaExceeded/i.test(msg)) {
            pilgrimageState.quotaHit = true;
            var b = document.getElementById('gmpQuotaBanner');
            if (b) b.classList.remove('hidden');
            var qErr = new Error(msg);
            qErr.isQuota = true;
            throw qErr;
          }
          if (!pilgrimageState.lastError && msg) {
            pilgrimageState.lastError = msg;
          }
        }
      }
      return null;
    }

    async function resolveMissingPilgrimageSites(type, sessionId) {
      var allSites = PILGRIMAGE_CIRCUITS[type] || [];
      var toFetch = [];
      allSites.forEach(function(site) {
        if (pilgrimageState.resolvedMap[site.id]) return;
        var cached = readPilgrimageGeoCache(site);
        if (cached) {
          pilgrimageState.resolvedMap[site.id] = { placeId: cached.placeId, lat: cached.lat, lng: cached.lng };
        } else {
          toFetch.push(site);
        }
      });

      syncPilgrimageMarkers();
      if (toFetch.length === 0) {
        pilgrimageState.isResolving = false;
        pilgrimageState.lastError = '';
        renderPilgrimageStatusBar(type);
        fitPilgrimageMapBounds();
        return;
      }

      pilgrimageState.isResolving = true;
      pilgrimageState.quotaHit = false;
      pilgrimageState.lastError = '';
      renderPilgrimageStatusBar(type);

      var BATCH_SIZE = 2;
      var fittedFirstPin = false;
      for (var i = 0; i < toFetch.length; i += BATCH_SIZE) {
        if (pilgrimageState.mountSessionId !== sessionId || pilgrimageState.activeType !== type) {
          return;
        }
        var batch = toFetch.slice(i, i + BATCH_SIZE);
        var quotaTriggered = false;
        var settled = await Promise.all(batch.map(function(s) {
          return resolveSinglePilgrimagePlace(s).then(
            function(info) { return { site: s, info: info, isQuota: false }; },
            function(err) { return { site: s, info: null, isQuota: !!(err && err.isQuota) }; }
          );
        }));

        if (pilgrimageState.mountSessionId !== sessionId || pilgrimageState.activeType !== type) {
          return;
        }

        var newlyResolved = 0;
        settled.forEach(function(item) {
          if (item.info) {
            pilgrimageState.resolvedMap[item.site.id] = item.info;
            newlyResolved++;
          }
          if (item.isQuota) quotaTriggered = true;
        });

        syncPilgrimageMarkers();
        renderPilgrimageStatusBar(type);
        if (!fittedFirstPin && newlyResolved > 0) {
          fittedFirstPin = true;
          fitPilgrimageMapBounds();
        }
        if (quotaTriggered) break;
        if (i + BATCH_SIZE < toFetch.length) {
          await new Promise(function(r) { setTimeout(r, 220); });
        }
      }

      if (pilgrimageState.mountSessionId !== sessionId || pilgrimageState.activeType !== type) {
        return;
      }
      pilgrimageState.isResolving = false;
      renderPilgrimageStatusBar(type);
      fitPilgrimageMapBounds();
    }

    function retryPilgrimageMissing() {
      if (!pilgrimageState.activeType || !pilgrimageState.libs || pilgrimageState.isResolving) return;
      pilgrimageState.mountSessionId += 1;
      resolveMissingPilgrimageSites(pilgrimageState.activeType, pilgrimageState.mountSessionId);
    }

    async function selectPilgrimageSite(siteId) {
      pilgrimageState.selectedSiteId = siteId;
      renderPilgrimageDirectory();
      renderPilgrimageDetailPanel();
      var list = PILGRIMAGE_CIRCUITS[pilgrimageState.activeType] || [];
      var site = list.find(function(s) { return s.id === siteId; });
      if (!site) return;
      if (!pilgrimageState.resolvedMap[siteId] && pilgrimageState.libs) {
        try {
          var info = await resolveSinglePilgrimagePlace(site);
          if (info) {
            pilgrimageState.resolvedMap[siteId] = info;
            renderPilgrimageStatusBar(pilgrimageState.activeType);
          }
        } catch (e) {}
      }
      var resolved = pilgrimageState.resolvedMap[siteId];
      syncPilgrimageMarkers();
      if (resolved && pilgrimageState.mapInstance) {
        pilgrimageState.mapInstance.panTo({ lat: resolved.lat, lng: resolved.lng });
        if ((pilgrimageState.mapInstance.getZoom() || 5) < 9) {
          pilgrimageState.mapInstance.setZoom(10);
        }
        openPilgrimageInfoWindowForSite(site);
        if (!resolved.formattedAddress && resolved.placeId && pilgrimageState.libs && pilgrimageState.libs.places) {
          try {
            var p = new pilgrimageState.libs.places.Place({ id: resolved.placeId });
            await p.fetchFields({ fields: ['displayName', 'formattedAddress', 'googleMapsURI'] });
            resolved.displayName = p.displayName || resolved.displayName;
            resolved.formattedAddress = p.formattedAddress || resolved.formattedAddress;
            resolved.googleMapsURI = p.googleMapsURI || resolved.googleMapsURI;
            renderPilgrimageDetailPanel();
            if (pilgrimageState.selectedSiteId === siteId) openPilgrimageInfoWindowForSite(site);
          } catch (e) {}
        }
      }
    }

    function setPilgrimageMapType(mode) {
      pilgrimageState.mapTypeId = mode;
      if (pilgrimageState.mapInstance) {
        pilgrimageState.mapInstance.setMapTypeId(mode);
      }
    }

    function setPilgrimageRegionFilter(region) {
      pilgrimageState.regionFilter = region;
      pilgrimageState.selectedSiteId = null;
      if (pilgrimageState.infoWindow) pilgrimageState.infoWindow.close();
      var bar = document.getElementById('pilgrimageRegionBar');
      if (bar) {
        var btns = bar.querySelectorAll('button');
        btns.forEach(function(btn) {
          var isAct = btn.getAttribute('onclick') && btn.getAttribute('onclick').indexOf("'" + region + "'") >= 0;
          btn.className = 'px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ' +
            (isAct ? 'bg-[#9A3412] text-white border-[#9A3412]' : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700');
        });
      }
      renderPilgrimageDirectory();
      renderPilgrimageDetailPanel();
      syncPilgrimageMarkers();
      fitPilgrimageMapBounds();
    }

    function resetPilgrimageMapView() {
      pilgrimageState.selectedSiteId = null;
      if (pilgrimageState.infoWindow) pilgrimageState.infoWindow.close();
      if (pilgrimageState.activeType === 'shaktipeetha52') {
        setPilgrimageRegionFilter('all');
        return;
      }
      renderPilgrimageDirectory();
      renderPilgrimageDetailPanel();
      syncPilgrimageMarkers();
      fitPilgrimageMapBounds();
    }

    async function mountActivePilgrimageMap(mantraId) {
      var type = getPilgrimageTypeForMantra(mantraId);
      pilgrimageState.mountSessionId += 1;
      var sessionId = pilgrimageState.mountSessionId;

      if (!type) {
        pilgrimageState.activeType = null;
        pilgrimageState.mapInstance = null;
        pilgrimageState.isResolving = false;
        return;
      }
      var canvas = document.getElementById('pilgrimageGoogleMapCanvas');
      if (!canvas) return;
      if (pilgrimageState.activeType !== type) {
        pilgrimageState.activeType = type;
        pilgrimageState.selectedSiteId = null;
        pilgrimageState.regionFilter = 'all';
        pilgrimageState.quotaHit = false;
      }
      renderPilgrimageDirectory();
      renderPilgrimageDetailPanel();

      try {
        var libs = await ensureGoogleMapsLibrariesLoaded();
        if (pilgrimageState.mountSessionId !== sessionId || pilgrimageState.activeType !== type) return;
        var freshCanvas = document.getElementById('pilgrimageGoogleMapCanvas');
        if (!freshCanvas) return;
        var MapCtor = libs.maps.Map;
        var InfoWindowCtor = libs.maps.InfoWindow;
        pilgrimageState.mapInstance = new MapCtor(freshCanvas, {
          center: { lat: 22.5, lng: 80.5 },
          zoom: 4.5,
          mapId: 'DEMO_MAP_ID',
          mapTypeId: pilgrimageState.mapTypeId,
          gestureHandling: 'cooperative',
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: true,
          zoomControl: true,
          internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio']
        });
        pilgrimageState.infoWindow = new InfoWindowCtor({ maxWidth: 320 });

        await resolveMissingPilgrimageSites(type, sessionId);
      } catch (err) {
        var errCanvas = document.getElementById('pilgrimageGoogleMapCanvas');
        if (errCanvas) {
          errCanvas.innerHTML = '<div class="w-full h-full flex flex-col items-center justify-center p-6 text-center text-stone-600 dark:text-stone-400 space-y-2">' +
            '<div class="text-2xl">🗺️</div>' +
            '<p class="text-sm font-semibold">ಕೆಳಗಿನ ಪಟ್ಟಿಯಲ್ಲಿ ಯಾವುದೇ ಪವಿತ್ರ ಕ್ಷೇತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಸಂಪೂರ್ಣ ವಿವರ ಮತ್ತು Google Maps ದಾರಿ ನೋಡಿ.</p>' +
            '<p class="text-xs max-w-md">Select any sacred shrine in the list below to read its complete details and open its exact temple location in Google Maps.</p>' +
          '</div>';
        }
      }
    }

    function enableSourceProtection() {
      try {
        document.addEventListener('contextmenu', function(e) {
          var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
          if (tag === 'INPUT' || tag === 'TEXTAREA') return;
          e.preventDefault();
        });
        document.addEventListener('keydown', function(e) {
          var key = (e.key || '').toLowerCase();
          var mod = e.ctrlKey || e.metaKey;
          if (e.key === 'F12' || (mod && (key === 'u' || key === 's')) || (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))) {
            e.preventDefault();
            e.stopPropagation();
            return false;
          }
        }, true);
      } catch (e) {}
    }

    function bootPortal() {
      try {
        enableSourceProtection();
        renderAll();
      } catch (err) {
        console.error('Nitya Pathana boot error:', err);
        var host = document.getElementById('rightMainWorkspace');
        if (host) {
          host.innerHTML = '<div class="p-6 rounded-xl border border-amber-400 bg-white text-center text-sm text-stone-800 space-y-2">'
            + '<div class="font-bold text-[#9A3412]">ನಿತ್ಯ ಪಠಣ ಲೋಡ್ ಆಗುತ್ತಿದೆ — ದಯವಿಟ್ಟು ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ (Please refresh)</div>'
            + '<div class="text-xs text-stone-500">' + String(err && err.message ? err.message : err) + '</div>'
            + '</div>';
        }
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootPortal);
    } else {
      bootPortal();
    }
  </script>
</body>
</html>`;
  };

  // Lightweight structural HTML shell in memory; pre-serialized 2K media JSON is spliced in ~5ms on Copy/Download with zero UI freeze
  const standaloneHtmlCode = useMemo(() => {
    if (!isOpen || !isUnlocked || activeTab !== "html") return "";
    return buildStandaloneHtml();
  }, [mantras, isOpen, isUnlocked, activeTab, customMediaBundle, hiddenDefaultSlots, mantraOverrides, tabAssignments]);

  const countTextLines = (s: string): number => {
    if (!s) return 0;
    let count = 1;
    let pos = -1;
    while ((pos = s.indexOf("\n", pos + 1)) !== -1) count++;
    return count;
  };

  const standaloneHtmlLineCount = useMemo(() => countTextLines(standaloneHtmlCode), [standaloneHtmlCode]);

  const assembleCompleteHtmlParts = (
    pack: { chunks: string[]; imgCount: number; vidCount: number; totalCount: number; byteLength: number },
    bundle?: {
      customMediaMap: CustomMediaMap;
      hiddenDefaultSlots?: HiddenDefaultSlotsMap;
      inlineDataByUrl: Record<string, string>;
    }
  ): { parts: string[]; totalBytes: number; lineCount: number } => {
    const usingCachedShell = !(bundle && bundle !== customMediaBundle) && Boolean(standaloneHtmlCode);
    const shell = usingCachedShell ? standaloneHtmlCode : buildStandaloneHtml(bundle);
    const baseLines = usingCachedShell ? standaloneHtmlLineCount : countTextLines(shell);
    const marker = "<!--HCMM_EMBEDDED_MEDIA_PACKS-->";
    const idx = shell.indexOf(marker);
    if (idx < 0) {
      return { parts: [shell], totalBytes: shell.length, lineCount: baseLines };
    }
    const parts: string[] = [shell.slice(0, idx)];
    let totalBytes = parts[0].length;
    let addedLines = 0;
    for (let i = 0; i < pack.chunks.length; i++) {
      // Split each ~10 MB single-line JSON pack into one entry per line so code editors & parsers never choke
      const multilineChunk = pack.chunks[i].replace(/,"\//g, ',\n"/');
      addedLines += countTextLines(multilineChunk);
      const openTag = `<script type="application/json" class="hcmm-media-pack">\n`;
      const closeTag = `\n</script>\n  `;
      parts.push(openTag, multilineChunk, closeTag);
      totalBytes += openTag.length + multilineChunk.length + closeTag.length;
    }
    const tail = shell.slice(idx + marker.length);
    parts.push(tail);
    totalBytes += tail.length;
    const lineCount = baseLines + addedLines + pack.chunks.length * 2;
    return { parts, totalBytes, lineCount };
  };

  const estimatedEmbeddedPackBytes = embeddedImagePack ? embeddedImagePack.byteLength : 0;

  const jsonExportCode = useMemo(() => {
    if (!isOpen || !isUnlocked || activeTab !== "json") return "";
    return JSON.stringify(mantras, null, 2);
  }, [mantras, isOpen, isUnlocked, activeTab]);

  const jsonExportLineCount = useMemo(() => countTextLines(jsonExportCode), [jsonExportCode]);

  // Complete literal React + TypeScript source code of the entire application
  const buildReactSourceSummary = (sources: RawReactSourceBundle | null) => {
    if (!sources) {
      return "// Loading complete React + TypeScript source files...";
    }
    return `/**
 * ============================================================================
 * NITYA PATHANA (ನಿತ್ಯ ಪಠಣ) — COMPLETE INTERACTIVE REACT + TYPESCRIPT SOURCE CODE
 * Password Unlocked via: HCMM
 * Total Mantras Loaded: ${mantras.length}
 * ============================================================================
 */

/* ============================================================================
 * FILE 1: src/App.tsx (Main Interactive Workspace, Heading Tabs, Stanzas & Meanings)
 * ============================================================================ */
${sources.appSourceRaw}

/* ============================================================================
 * FILE 2: src/components/SankalpaGeneratorSection.tsx (Dynamic Puja Sankalpa Generator in Kannada & Sanskrit — Tab #0)
 * ============================================================================ */
${sources.sankalpaSourceRaw}

/* ============================================================================
 * FILE 3: src/components/StanzaVisualCard.tsx (Deity Artwork Cards & In-Place Zoom)
 * ============================================================================ */
${sources.stanzaVisualSourceRaw}

/* ============================================================================
 * FILE 4: src/components/AddMantraModal.tsx (Add Mantra & Auto-Translation Modal)
 * ============================================================================ */
${sources.addMantraSourceRaw}

/* ============================================================================
 * FILE 5: src/utils/indicTransliterator.ts (9-Language Indic & Roman IAST Transliteration Engine)
 * ============================================================================ */
${sources.transliteratorSourceRaw}

/* ============================================================================
 * FILE 6: src/utils/stanzaImageDownload.ts (Password-Protected 4K UHD 16:9 PNG Exporter & Crisp Upscaler)
 * ============================================================================ */
${sources.stanzaImageDownloadRaw}

/* ============================================================================
 * FILE 7: src/data/embeddedImagesBase64.ts (Complete Deity & Stanza Artwork Index)
 * ============================================================================ */
${sources.embeddedImagesSourceRaw}

/* ============================================================================
 * FILE 8: src/components/SacredPilgrimageMap.tsx (Interactive Google Maps for 18/52 Shakti Peethas, 12 Jyotirlingas & 64 Yogini Temples)
 * ============================================================================ */
${sources.sacredPilgrimageMapRaw}

/* ============================================================================
 * FILE 9: src/data/sacredPilgrimageSites.ts & sacredPilgrimageSitesExtra.ts (Pilgrimage Circuits Metadata)
 * ============================================================================ */
${sources.sacredPilgrimageSitesRaw}

${sources.sacredPilgrimageSitesExtraRaw}

/* ============================================================================
 * FILE 10: src/data/mantrasPart6Pilgrimage.ts (52 Shakti Peethas Mantra & 64 Yogini Temples/Mantras Tabs)
 * ============================================================================ */
${sources.mantrasPart6PilgrimageRaw}

/* ============================================================================
 * FILE 11: src/utils/customMediaApi.ts (Cross-Device Password-Gated Custom Image Manager)
 * ============================================================================ */
${sources.customMediaApiRaw}

/* ============================================================================
 * FILE 12: src/data/mantrasData.ts (All ${mantras.length} Unabridged Mantras & Stanza-by-Stanza Meanings)
 * ============================================================================ */
export const MANTRAS_DATA = ${JSON.stringify(mantras, null, 2)};
`;
  };

  const reactSourceSummaryCode = useMemo(() => {
    if (!isOpen || !isUnlocked || activeTab !== "react") return "";
    return buildReactSourceSummary(rawReactSources);
  }, [mantras, isOpen, isUnlocked, activeTab, rawReactSources]);

  const reactSourceLineCount = useMemo(() => countTextLines(reactSourceSummaryCode), [reactSourceSummaryCode]);
  const manualCopyLineCount = useMemo(() => countTextLines(manualCopyText), [manualCopyText]);

  // Synchronous ClipboardEvent fallback (requires BOTH event interception AND execCommand success — never falsely reports copied)
  const copyViaEventSync = (text: string): boolean => {
    let copiedViaEvent = false;
    const onCopy = (e: ClipboardEvent) => {
      if (e.clipboardData) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.clipboardData.setData("text/plain", text);
        copiedViaEvent = true;
      }
    };
    const span = document.createElement("span");
    span.textContent = " ";
    span.style.position = "fixed";
    span.style.top = "-9999px";
    span.style.left = "-9999px";
    span.style.opacity = "0";
    document.body.appendChild(span);
    const sel = window.getSelection();
    const prevRanges: Range[] = [];
    if (sel) {
      for (let i = 0; i < sel.rangeCount; i++) {
        try {
          prevRanges.push(sel.getRangeAt(i));
        } catch {}
      }
      sel.removeAllRanges();
      const range = document.createRange();
      range.selectNodeContents(span);
      sel.addRange(range);
    }
    document.addEventListener("copy", onCopy, true);
    try {
      const ok = document.execCommand("copy");
      return Boolean(copiedViaEvent && ok);
    } catch {
      return false;
    } finally {
      document.removeEventListener("copy", onCopy, true);
      if (sel) {
        sel.removeAllRanges();
        prevRanges.forEach((r) => {
          try {
            sel.addRange(r);
          } catch {}
        });
      }
      try {
        document.body.removeChild(span);
      } catch {}
    }
  };

  const verifyClipboardIfPermitted = async (expectedLength: number): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.readText === "function") {
        const readBack = await navigator.clipboard.readText();
        if (typeof readBack === "string" && readBack.length > 0 && readBack.length !== expectedLength) {
          return false;
        }
      }
    } catch {
      // Clipboard read permission not granted; trust verified write status
    }
    return true;
  };

  const copyTextWithFallback = async (text: string) => {
    // 1. Synchronous ClipboardEvent copy FIRST — preserves click gesture inside AI Studio preview iframes without async expiry
    if (copyViaEventSync(text)) {
      const verified = await verifyClipboardIfPermitted(text.length);
      if (verified) return true;
    }
    // 2. Async Clipboard API fallback (works cleanly in standalone/full tabs outside restricted iframes)
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        const verified = await verifyClipboardIfPermitted(text.length);
        if (verified) return true;
      }
    } catch {}
    // 3. Only use hidden textarea for small texts (<2 MB) so large HTML never freezes the browser tab
    if (text.length < 2_000_000) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch {}
    }
    return false;
  };

  const triggerBlobDownload = (
    content: string | string[],
    filenameOverride?: string,
    mimeOverride?: string,
    keepUrlAlive?: boolean
  ): string => {
    const filename =
      filenameOverride ||
      (activeTab === "html"
        ? "nitya-pathana-complete-2k.html"
        : activeTab === "react"
        ? "nitya-pathana-full-react-source.tsx"
        : "nitya-pathana-mantras.json");
    const mime =
      mimeOverride ||
      (activeTab === "html"
        ? "text/html;charset=utf-8"
        : activeTab === "react"
        ? "text/typescript;charset=utf-8"
        : "application/json;charset=utf-8");

    const blob = new Blob(Array.isArray(content) ? content : [content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (!keepUrlAlive) {
      setTimeout(() => {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      }, 60000);
    }
    return url;
  };

  const buildHostedHtmlPayload = async () => {
    const cleanBase = normalizeMediaBaseUrl(hostedMediaBaseUrl);
    const bundle = await fetchLatestCustomMediaBundle().catch(() => customMediaBundle);
    const html = buildStandaloneHtml(bundle, { hostedMediaBaseUrl: cleanBase });
    const kb = Math.max(1, Math.round(html.length / 1024));
    const lines = countTextLines(html).toLocaleString();
    return {
      html,
      cleanBase,
      stats: `${kb.toLocaleString()} KB · ${lines} lines · Build v56-low-mem-multiline · Media URL: ${cleanBase}`,
    };
  };

  const handleCopyHostedHtml = async () => {
    setHostedFeedback("");
    setManualCopyText("");
    setCopyFeedbackMode("none");
    setIsCopyingHosted(true);
    try {
      const { html, cleanBase, stats } = await buildHostedHtmlPayload();
      handleHostedMediaUrlChange(cleanBase);
      const ok = await copyTextWithFallback(html);
      if (ok) {
        setHostedCopied(true);
        setHostedFeedback(`✅ Fast Hosted HTML Copied! (${stats}). Paste it straight into your website builder HTML box.`);
        setTimeout(() => setHostedCopied(false), 4500);
      } else {
        setManualCopyText(html);
        setCopyFeedbackMode("manual_copy");
        setHostedFeedback(`Press Ctrl+C inside the box below to copy (${stats}).`);
        setTimeout(() => {
          if (manualCopyTextareaRef.current) {
            manualCopyTextareaRef.current.focus();
            manualCopyTextareaRef.current.select();
          }
        }, 60);
      }
    } catch {
      setHostedFeedback("Could not generate the hosted HTML right now. Please try again.");
    } finally {
      setIsCopyingHosted(false);
    }
  };

  const handleDownloadHostedHtml = () => {
    setHostedFeedback("");
    try {
      const cleanBase = normalizeMediaBaseUrl(hostedMediaBaseUrl);
      const html = buildStandaloneHtml(customMediaBundle, { hostedMediaBaseUrl: cleanBase });
      const kb = Math.max(1, Math.round(html.length / 1024));
      const lines = countTextLines(html).toLocaleString();
      const stats = `${kb.toLocaleString()} KB · ${lines} lines · Build v56-low-mem-multiline · Media URL: ${cleanBase}`;
      handleHostedMediaUrlChange(cleanBase);
      triggerBlobDownload(html, "nitya-pathana-hosted-fast.html", "text/html;charset=utf-8");
      setHostedFeedback(`📥 Downloaded nitya-pathana-hosted-fast.html (${stats}).`);
    } catch {
      setHostedFeedback("Could not download the hosted HTML right now. Please try again.");
    }
  };

  const handleDownloadRelativeIndexHtml = () => {
    setHostedFeedback("");
    try {
      const html = buildStandaloneHtml(customMediaBundle, { hostedMediaBaseUrl: "." });
      const mb = (html.length / (1024 * 1024)).toFixed(2);
      const lines = countTextLines(html).toLocaleString();
      triggerBlobDownload(html, "index.html", "text/html;charset=utf-8");
      setHostedFeedback(
        `📥 Downloaded index.html (${mb} MB · ${lines} lines · relative ./ paths). Place index.html inside the unzipped nitya-pathana-media folder alongside deity-art/ and assets/, then upload that folder once.`
      );
    } catch {
      setHostedFeedback("Could not generate index.html right now. Please try again.");
    }
  };

  const handleCopyWixEmbedSnippet = async () => {
    setHostedFeedback("");
    setManualCopyText("");
    setCopyFeedbackMode("none");
    const cleanUrl = normalizePageUrl(hostedPageUrl);
    handleHostedPageUrlChange(cleanUrl);
    const snippet = buildWixEmbedSnippet(cleanUrl);
    const ok = await copyTextWithFallback(snippet);
    if (ok) {
      setWixSnippetCopied(true);
      setHostedFeedback(
        `✅ Copied Tiny Wix Embed Code (${snippet.length} bytes) pointing to ${cleanUrl}. Paste it into Wix Studio #html1 → Enter Code.`
      );
      setTimeout(() => setWixSnippetCopied(false), 4500);
    } else {
      setManualCopyText(snippet);
      setCopyFeedbackMode("manual_copy");
      setHostedFeedback(`Press Ctrl+C inside the box below to copy the tiny ${snippet.length}-byte Wix embed code.`);
      setTimeout(() => {
        if (manualCopyTextareaRef.current) {
          manualCopyTextareaRef.current.focus();
          manualCopyTextareaRef.current.select();
        }
      }, 60);
    }
  };

  if (!isOpen) return null;

  const EN_WEEKDAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const KN_WEEKDAYS = [
    "ಭಾನುವಾರ",
    "ಸೋಮವಾರ",
    "ಮಂಗಳವಾರ",
    "ಬುಧವಾರ",
    "ಗುರುವಾರ",
    "ಶುಕ್ರವಾರ",
    "ಶನಿವಾರ",
  ];
  const EN_MONTHS = [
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
  const KN_MONTHS = [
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

  const buildValidTokensForDate = (d: Date): string[] => {
    const dayNum = String(d.getDate());
    const dayPadded = dayNum.padStart(2, "0");
    const wkEn = EN_WEEKDAYS[d.getDay()].toLowerCase();
    const wkShort = wkEn.slice(0, 3);
    const wkKn = KN_WEEKDAYS[d.getDay()];
    const moEn = EN_MONTHS[d.getMonth()].toLowerCase();
    const moShort = moEn.slice(0, 3);
    const moKn = KN_MONTHS[d.getMonth()];
    const yr4 = String(d.getFullYear());
    const yr2 = yr4.slice(-2);

    const h24 = d.getHours();
    const mm = String(d.getMinutes()).padStart(2, "0");
    const hh24 = String(h24).padStart(2, "0");
    const h24u = String(h24);
    const h12 = h24 % 12 || 12;
    const hh12 = String(h12).padStart(2, "0");
    const h12u = String(h12);
    const ampm = h24 >= 12 ? "pm" : "am";

    const timeVariants = Array.from(
      new Set([
        `${hh24}${mm}`,
        `${h24u}${mm}`,
        `${hh12}${mm}`,
        `${h12u}${mm}`,
        `${hh12}${mm}${ampm}`,
        `${h12u}${mm}${ampm}`,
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
  };

  const liveDayNumber = String(nowDate.getDate()).padStart(2, "0");
  const liveWeekdayEn = EN_WEEKDAYS[nowDate.getDay()];
  const liveWeekdayKn = KN_WEEKDAYS[nowDate.getDay()];
  const liveMonthEn = EN_MONTHS[nowDate.getMonth()];
  const liveMonthKn = KN_MONTHS[nowDate.getMonth()];
  const liveYear = String(nowDate.getFullYear());
  const rawHours24 = nowDate.getHours();
  const liveHours24 = String(rawHours24).padStart(2, "0");
  const liveMinutes24 = String(nowDate.getMinutes()).padStart(2, "0");
  const liveTime24 = `${liveHours24}:${liveMinutes24}`;
  const liveTime12 = `${rawHours24 % 12 || 12}:${liveMinutes24} ${
    rawHours24 >= 12 ? "PM" : "AM"
  }`;

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedInput = passwordInput
      .trim()
      .replace(/[\s:,._+/|·@-]/g, "")
      .toLowerCase();

    const currentNow = new Date();
    const candidateDates = [
      currentNow,
      nowDate,
      new Date(currentNow.getTime() - 60000),
      new Date(currentNow.getTime() - 120000),
      new Date(currentNow.getTime() + 60000),
    ];
    const validTokens = new Set<string>();
    for (const cd of candidateDates) {
      for (const tok of buildValidTokensForDate(cd)) {
        validTokens.add(tok);
      }
    }

    if (normalizedInput && validTokens.has(normalizedInput)) {
      setIsUnlocked(true);
      setAuthError("");
    } else {
      setAuthError(
        "ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password. Please try again."
      );
    }
  };

  // Run Automatic Translation Engine inside HCMM Dashboard
  const handleAutoTranslateInDashboard = async () => {
    if (!titleInput.trim() || !lyricsInput.trim()) {
      setTranslationStatus(
        "ದಯವಿಟ್ಟು ಮಂತ್ರದ ಹೆಸರು ಮತ್ತು ಸಾಲುಗಳನ್ನು ನಮೂದಿಸಿ / Please enter mantra title and lyrics first."
      );
      return;
    }

    setIsTranslating(true);
    setTranslationStatus(
      "ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದ ಇಂಜಿನ್ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ... / Running Automatic Translation Engine across all Indian languages..."
    );

    const deityMeta = DEITY_VISUALS[deityCategory];

    try {
      const response = await fetch("/api/gemini/translate-mantra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: titleInput.trim(),
          deityName: deitySubtitle.trim() || deityMeta.nameKn,
          mantraText: lyricsInput.trim(),
          meaningText: meaningInput.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("API fallback");
      }

      const data = await response.json();
      const knText = data.kannadaText || lyricsInput.trim();
      const knMeaning =
        data.meaningKn ||
        meaningInput.trim() ||
        "ಪವಿತ್ರ ನಿತ್ಯ ಪಠಣ ಮಂತ್ರದ ಭಾವಾರ್ಥ.";
      const enMeaning =
        data.meaningEn ||
        meaningInput.trim() ||
        "Sacred devotional mantra meaning.";
      const hiMeaning = data.meaningHi || knMeaning;

      const translations: Partial<
        Record<LanguageCode, { title?: string; text?: string; meaning?: string }>
      > = {
        kn: {
          title: data.titleKn || titleInput.trim(),
          text: knText,
          meaning: knMeaning,
        },
        sa: {
          title:
            data.titleSa || transliterateFromKannada(titleInput.trim(), "sa"),
          text: data.sanskritText || transliterateFromKannada(knText, "sa"),
          meaning: hiMeaning,
        },
        hi: {
          title:
            data.titleSa || transliterateFromKannada(titleInput.trim(), "hi"),
          text: data.hindiText || transliterateFromKannada(knText, "hi"),
          meaning: hiMeaning,
        },
        en: {
          title: data.titleEn || titleInput.trim(),
          text:
            data.englishTransliteration ||
            transliterateFromKannada(knText, "en"),
          meaning: enMeaning,
        },
        te: {
          title: transliterateFromKannada(
            data.titleKn || titleInput.trim(),
            "te"
          ),
          text: data.teluguText || transliterateFromKannada(knText, "te"),
          meaning: transliterateFromKannada(knMeaning, "te"),
        },
        ta: {
          title: transliterateFromKannada(
            data.titleKn || titleInput.trim(),
            "ta"
          ),
          text: data.tamilText || transliterateFromKannada(knText, "ta"),
          meaning: transliterateFromKannada(knMeaning, "ta"),
        },
        ml: {
          title: transliterateFromKannada(
            data.titleKn || titleInput.trim(),
            "ml"
          ),
          text: data.malayalamText || transliterateFromKannada(knText, "ml"),
          meaning: transliterateFromKannada(knMeaning, "ml"),
        },
        mr: {
          title:
            data.titleSa || transliterateFromKannada(titleInput.trim(), "mr"),
          text: data.marathiText || transliterateFromKannada(knText, "mr"),
          meaning: hiMeaning,
        },
        gu: {
          title: transliterateFromKannada(
            data.titleKn || titleInput.trim(),
            "gu"
          ),
          text: transliterateFromKannada(knText, "gu"),
          meaning: transliterateFromKannada(knMeaning, "gu"),
        },
      };

      SUPPORTED_LANGUAGES.forEach((l) => {
        if (!translations[l.code]) {
          translations[l.code] = {
            title: transliterateFromKannada(
              data.titleKn || titleInput.trim(),
              l.code
            ),
            text: transliterateFromKannada(knText, l.code),
            meaning: transliterateFromKannada(knMeaning, l.code),
          };
        }
      });

      setPopulatedFields({
        titleKn: data.titleKn || titleInput.trim(),
        titleSa:
          data.titleSa || transliterateFromKannada(titleInput.trim(), "sa"),
        titleEn: data.titleEn || titleInput.trim(),
        kannadaText: knText,
        meaningKn: knMeaning,
        meaningEn: enMeaning,
        meaningHi: hiMeaning,
        benefitsKn:
          data.benefitsKn ||
          benefitsInput.trim() ||
          "ನಿತ್ಯ ಪಠಣದಿಂದ ಮನಃಶಾಂತಿ ಮತ್ತು ದೈವಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
        benefitsEn:
          data.benefitsEn ||
          "Daily chanting bestows peace, protection, and divine blessings.",
        translations,
      });

      setTranslationStatus(
        "ಎಲ್ಲಾ ಭಾಷೆಗಳಿಗೆ ಅನುವಾದ ಪೂರ್ಣಗೊಂಡಿದೆ! ಕೆಳಗೆ ಪರಿಶೀಲಿಸಿ ಉಳಿಸಿ. / All languages populated!"
      );
    } catch {
      const knText = lyricsInput.trim();
      const knMeaning =
        meaningInput.trim() || "ಪವಿತ್ರ ನಿತ್ಯ ಪಠಣ ಮಂತ್ರದ ಭಾವಾರ್ಥ.";
      const translations: Partial<
        Record<LanguageCode, { title?: string; text?: string; meaning?: string }>
      > = {};

      SUPPORTED_LANGUAGES.forEach((l) => {
        translations[l.code] = {
          title: transliterateFromKannada(titleInput.trim(), l.code),
          text: transliterateFromKannada(knText, l.code),
          meaning: transliterateFromKannada(knMeaning, l.code),
        };
      });

      setPopulatedFields({
        titleKn: titleInput.trim(),
        titleSa: transliterateFromKannada(titleInput.trim(), "sa"),
        titleEn: transliterateFromKannada(titleInput.trim(), "en"),
        kannadaText: knText,
        meaningKn: knMeaning,
        meaningEn: knMeaning,
        meaningHi: transliterateFromKannada(knMeaning, "hi"),
        benefitsKn:
          benefitsInput.trim() ||
          "ನಿತ್ಯ ಪಠಣದಿಂದ ಮನಃಶಾಂತಿ ಮತ್ತು ದೈವಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
        benefitsEn: "Daily chanting bestows peace and divine blessings.",
        translations,
      });
      setTranslationStatus(
        "ಲಿಪ್ಯಂತರಣ ಪೂರ್ಣಗೊಂಡಿದೆ! ಕೆಳಗೆ ಪರಿಶೀಲಿಸಿ ಉಳಿಸಿ. / Multi-script fields populated!"
      );
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSaveFromDashboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || !lyricsInput.trim()) return;

    const deityMeta = DEITY_VISUALS[deityCategory];
    const knText = populatedFields?.kannadaText || lyricsInput.trim();
    const knMeaning =
      populatedFields?.meaningKn ||
      meaningInput.trim() ||
      "ಪವಿತ್ರ ನಿತ್ಯ ಪಠಣ ಮಂತ್ರದ ಭಾವಾರ್ಥ.";
    const enMeaning =
      populatedFields?.meaningEn ||
      meaningInput.trim() ||
      "Sacred devotional mantra meaning.";

    const rawBlocks = knText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const meaningBlocks = knMeaning
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const stanzas = rawBlocks.map((block, i) => ({
      verseKn: block,
      meaningKn: meaningBlocks[i] || knMeaning,
      meaningEn: enMeaning,
    }));

    const newItem: MantraItem = {
      id: `hcmm-mantra-${Date.now()}`,
      orderNumber: mantras.length + 1,
      pdfPages: "HCMM ಸೇರ್ಪಡೆ / Custom",
      deityCategory,
      deitySpecificNameKn: deitySubtitle.trim() || deityMeta.nameKn,
      deitySpecificNameEn: deitySubtitle.trim() || deityMeta.nameEn,
      titleKn: populatedFields?.titleKn || titleInput.trim(),
      titleSa:
        populatedFields?.titleSa ||
        transliterateFromKannada(titleInput.trim(), "sa"),
      titleEn:
        populatedFields?.titleEn ||
        transliterateFromKannada(titleInput.trim(), "en"),
      authorOrSourceKn: "HCMM ಮಂತ್ರ ಸ್ಟುಡಿಯೋ ಸೇರ್ಪಡೆ",
      authorOrSourceEn: "Added via HCMM Dashboard",
      stanzas,
      kannadaText: knText,
      meaningKn: knMeaning,
      meaningEn: enMeaning,
      meaningHi:
        populatedFields?.meaningHi ||
        transliterateFromKannada(knMeaning, "hi"),
      benefitsKn:
        populatedFields?.benefitsKn ||
        benefitsInput.trim() ||
        "ನಿತ್ಯ ಪಠಣದಿಂದ ಮನಃಶಾಂತಿ ಮತ್ತು ದೈವಾನುಗ್ರಹ ಲಭಿಸುತ್ತದೆ.",
      benefitsEn:
        populatedFields?.benefitsEn ||
        "Daily chanting bestows peace and divine blessings.",
      chantCountRecommendation: 3,
      customAudioUrl: customAudioPath.trim()
        ? customAudioPath.trim().startsWith("/") ||
          customAudioPath.trim().startsWith("http")
          ? customAudioPath.trim()
          : `/${customAudioPath.trim()}`
        : undefined,
      customTranslations: populatedFields?.translations,
    };

    onAddMantra(newItem);
    setTitleInput("");
    setDeitySubtitle("");
    setLyricsInput("");
    setMeaningInput("");
    setBenefitsInput("");
    setCustomAudioPath("");
    setPopulatedFields(null);
    setTranslationStatus(
      "ಮಂತ್ರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ! ಹೊಸ ಶೀರ್ಷಿಕೆ ಟ್ಯಾಬ್ ಸಿದ್ಧವಾಗಿದೆ. / Mantra saved and added as a new tab!"
    );
  };

  const getCurrentCode = () => {
    if (activeTab === "html") return standaloneHtmlCode;
    if (activeTab === "react") return reactSourceSummaryCode;
    return jsonExportCode;
  };


  const handleCopyCode = async () => {
    setManualCopyText("");
    setCopyFeedbackMode("none");
    setDownloadConfirmInfo("");
    setIsCopyingHtml(true);
    try {
      let textToCopy = getCurrentCode();
      let htmlParts: string[] | null = null;
      let verifiedStats = "";
      if (activeTab === "html") {
        try {
          let pack = embeddedImagePack;
          let bundle = customMediaBundle;
          if (!pack) {
            const loaded = await Promise.all([
              ensureImagePackLoaded(),
              fetchLatestCustomMediaBundle(),
            ]);
            pack = loaded[0];
            bundle = loaded[1];
          }
          if (!pack || pack.imgCount < 300 || pack.vidCount < 3) {
            packPromiseRef.current = null;
            setEmbeddedImagePack(null);
            setImagePackError(`Only ${pack?.imgCount ?? 0} images and ${pack?.vidCount ?? 0} videos loaded. Please click Retry Loading Images & Videos.`);
            return;
          }
          const assembled = assembleCompleteHtmlParts(pack, bundle);
          htmlParts = assembled.parts;
          textToCopy = assembled.parts.join("");
          const mb = (assembled.totalBytes / (1024 * 1024)).toFixed(1);
          const lines = assembled.lineCount.toLocaleString();
          verifiedStats = `${mb} MB · ${lines} lines · Build v56-low-mem-multiline · ${pack.imgCount} Crisp HD Images + ${pack.vidCount} HD Videos Embedded`;
        } catch {
          setImagePackError("Could not load embedded HD images & animation videos. Please click Retry and try again.");
          return;
        }
      } else if (activeTab === "react") {
        const sources = await ensureReactSourcesLoaded();
        textToCopy = buildReactSourceSummary(sources);
      }

      const ok = await copyTextWithFallback(textToCopy);
      if (ok) {
        setCopyFeedbackMode("copied");
        if (verifiedStats) setDownloadConfirmInfo(verifiedStats);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
        }, 4500);
      } else if (textToCopy.length >= 2_000_000) {
        const url = triggerBlobDownload(htmlParts || textToCopy, "nitya-pathana-complete-2k.html", "text/html;charset=utf-8", true);
        if (verifiedStats) {
          savePreparedCompleteDownload(url, verifiedStats);
          setDownloadConfirmInfo(verifiedStats);
        }
        setCopyFeedbackMode("downloaded_notice");
        setCopied(false);
      } else {
        setManualCopyText(textToCopy);
        setCopyFeedbackMode("manual_copy");
        if (verifiedStats) setDownloadConfirmInfo(verifiedStats);
        setCopied(false);
        setTimeout(() => {
          if (manualCopyTextareaRef.current) {
            manualCopyTextareaRef.current.focus();
            manualCopyTextareaRef.current.select();
          }
        }, 60);
      }
    } finally {
      setIsCopyingHtml(false);
    }
  };

  const savePreparedCompleteDownload = (url: string, label: string) => {
    setPreparedCompleteDownload((prev) => {
      if (prev?.url && prev.url !== url) {
        try { URL.revokeObjectURL(prev.url); } catch {}
      }
      return { url, label };
    });
  };

  const handleDownloadFile = async () => {
    setDownloadConfirmInfo("");
    if (activeTab === "html" && embeddedImagePack) {
      // Synchronous path preserves browser user-click gesture inside iframes!
      if (embeddedImagePack.imgCount < 300 || embeddedImagePack.vidCount < 3) {
        packPromiseRef.current = null;
        setEmbeddedImagePack(null);
        setImagePackError(`Only ${embeddedImagePack.imgCount} images and ${embeddedImagePack.vidCount} videos loaded. Please click Retry Loading Images & Videos.`);
        return;
      }
      const assembled = assembleCompleteHtmlParts(embeddedImagePack, customMediaBundle);
      const mb = (assembled.totalBytes / (1024 * 1024)).toFixed(1);
      const lines = assembled.lineCount.toLocaleString();
      const label = `${mb} MB · ${lines} lines · ${embeddedImagePack.imgCount} Crisp HD Images + ${embeddedImagePack.vidCount} HD Videos Embedded`;
      const url = triggerBlobDownload(assembled.parts, "nitya-pathana-complete-2k.html", "text/html;charset=utf-8", true);
      savePreparedCompleteDownload(url, label);
      setDownloadConfirmInfo(label);
      return;
    }
    setIsCopyingHtml(true);
    try {
      let content: string | string[] = getCurrentCode();
      if (activeTab === "html") {
        try {
          const [pack, bundle] = await Promise.all([
            ensureImagePackLoaded(),
            fetchLatestCustomMediaBundle(),
          ]);
          if (!pack || pack.imgCount < 300 || pack.vidCount < 3) {
            packPromiseRef.current = null;
            setEmbeddedImagePack(null);
            setImagePackError(`Only ${pack?.imgCount ?? 0} images and ${pack?.vidCount ?? 0} videos loaded. Please click Retry Loading Images & Videos.`);
            return;
          }
          const assembled = assembleCompleteHtmlParts(pack, bundle);
          content = assembled.parts;
          const mb = (assembled.totalBytes / (1024 * 1024)).toFixed(1);
          const lines = assembled.lineCount.toLocaleString();
          const label = `${mb} MB · ${lines} lines · ${pack.imgCount} Crisp HD Images + ${pack.vidCount} HD Videos Embedded`;
          const url = triggerBlobDownload(content, "nitya-pathana-complete-2k.html", "text/html;charset=utf-8", true);
          savePreparedCompleteDownload(url, label);
          setDownloadConfirmInfo(label);
          return;
        } catch {
          setImagePackError("Could not load embedded images & animations. Please click Retry and try again.");
          return;
        }
      } else if (activeTab === "react") {
        const sources = await ensureReactSourcesLoaded();
        content = buildReactSourceSummary(sources);
      }
      triggerBlobDownload(content);
    } finally {
      setIsCopyingHtml(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-800 rounded-2xl max-w-6xl w-full p-6 sm:p-8 shadow-2xl my-8 max-h-[92vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DAC6] dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-white border border-[#D8CBB3] dark:border-stone-700 flex items-center justify-center shrink-0">
              <img
                src={HIMANTH_LOGO_DATA_URI}
                alt="HIMANTH"
                className="h-9 sm:h-10 w-auto max-w-none object-contain block"
              />
            </div>
            <div>
              <p className="text-xs font-medium text-[#9A2B1E] dark:text-amber-400">
                HIMANTH · Full Interactive Program Code Vault &amp; Mantra Studio
              </p>
              <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {isUnlocked
                  ? "ಸಂಪೂರ್ಣ ಇಂಟರಾಕ್ಟಿವ್ ವೆಬ್‌ಸೈಟ್ ಪ್ರೋಗ್ರಾಂ ಕೋಡ್ · Full Interactive Program Code & Studio"
                  : "ಕೋಡ್ ಆಕ್ಸೆಸ್ · Enter Password to Unlock Full Program Code"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => {
                  setIsUnlocked(false);
                  setPasswordInput("");
                  setAuthError("");
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#9A2B1E]/35 text-[#9A2B1E] dark:text-amber-300 hover:bg-[#9A2B1E] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                title="Lock Admin Vault"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Locked State: Password Form */}
        {!isUnlocked ? (
          <form
            onSubmit={handleVerifyPassword}
            className="py-8 max-w-lg mx-auto space-y-5 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7 text-[#9A2B1E] dark:text-amber-400" />
            </div>

            {/* Live Day, Weekday Name, Month Name, 4-Digit Year & 24-Hour Time Display */}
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
                    ಸಮಯ / Time (24h)
                  </div>
                  <div className="text-sm sm:text-base font-mono font-bold text-amber-300 mt-0.5">
                    {liveTime24}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                Protected Full Interactive Program Code & Dashboard
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                ಸಂಪೂರ್ಣ ಇಂಟರಾಕ್ಟಿವ್ ಪ್ರೋಗ್ರಾಂ ಕೋಡ್ ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.
                <br />
                Enter the password to unlock the complete interactive program code.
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
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold rounded-lg bg-[#9A2B1E] hover:bg-[#7D2218] text-white transition-colors cursor-pointer"
              >
                ಸಂಪೂರ್ಣ ಪ್ರೋಗ್ರಾಂ ಕೋಡ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (Unlock)
              </button>
            </div>
          </form>
        ) : (
          /* Unlocked State: Full Interactive Program Code + Dashboard */
          <div className="mt-5 space-y-5">
            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-200/80 dark:bg-stone-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab("html")}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "html"
                      ? "bg-[#9A2B1E] text-white shadow-xs"
                      : "text-stone-700 dark:text-stone-300 hover:text-stone-900"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>1. Complete Interactive Website HTML (Full Preview Program)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("react")}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "react"
                      ? "bg-[#9A2B1E] text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>2. Full React + TypeScript Source Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("dashboard")}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "dashboard"
                      ? "bg-[#9A2B1E] text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>3. ಮಂತ್ರ ಸೇರ್ಪಡೆ ಮತ್ತು ಅನುವಾದ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ (Mantra Studio)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("json")}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "json"
                      ? "bg-[#9A2B1E] text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>4. All Mantras JSON ({mantras.length})</span>
                </button>
              </div>

              {activeTab !== "dashboard" && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    disabled={(activeTab === "html" && isLoadingImagePack) || isCopyingHtml}
                    className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#9A2B1E] bg-[#9A2B1E]/10 dark:bg-amber-500/15 text-[#9A2B1E] dark:text-amber-300 hover:bg-[#9A2B1E] hover:text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>
                          {activeTab === "html"
                            ? `ಕಾಪಿ ಆಗಿದೆ! (Copied Full HTML — ${embeddedImagePack ? embeddedImagePack.imgCount : 352} Images + ${embeddedImagePack ? embeddedImagePack.vidCount : 3} Videos)`
                            : "ಕಾಪಿ ಆಗಿದೆ! (Copied Full Code!)"}
                        </span>
                      </>
                    ) : copyFeedbackMode === "downloaded_notice" && activeTab === "html" ? (
                      <>
                        <Download className="w-3.5 h-3.5 text-amber-700" />
                        <span>Saved Complete HD .html (Open in Notepad → Ctrl+A → Ctrl+C)</span>
                      </>
                    ) : isCopyingHtml || (activeTab === "html" && isLoadingImagePack) ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>
                          {activeTab === "html" && isLoadingImagePack
                            ? `Loading Crisp HD Images & Videos (${packLoadProgress}/4)...`
                            : "Copying Complete HD HTML..."}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>
                          {activeTab === "html"
                            ? `Copy Complete Offline HTML (${embeddedImagePack ? embeddedImagePack.imgCount : 352} Images + ${embeddedImagePack ? embeddedImagePack.vidCount : 3} Videos)`
                            : "ಸಂಪೂರ್ಣ ಕೋಡ್ ಕಾಪಿ ಮಾಡಿ (Copy Full Code)"}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadFile}
                    disabled={(activeTab === "html" && isLoadingImagePack) || isCopyingHtml}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#9A2B1E] hover:bg-[#7D2218] text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {activeTab === "html" && isLoadingImagePack ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Loading Crisp HD Media ({packLoadProgress}/4)...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {activeTab === "html"
                            ? `Download Complete HD .html (${embeddedImagePack ? embeddedImagePack.imgCount : 352} Images + ${embeddedImagePack ? embeddedImagePack.vidCount : 3} Videos)`
                            : "ಡೌನ್‌ಲೋಡ್ (Download File)"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* TAB 3: HCMM Mantra Input & Auto-Translation Dashboard */}
            {activeTab === "dashboard" ? (
              <form
                onSubmit={handleSaveFromDashboard}
                className="bg-white dark:bg-stone-950 border border-[#E5DAC6] dark:border-stone-800 rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                      ಹೊಸ ಮಂತ್ರ ಸೇರ್ಪಡೆ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಭಾಷಾ ಅನುವಾದ ಇಂಜಿನ್ · HCMM Mantra Studio
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400">
                      ಮಂತ್ರದ ಶೀರ್ಷಿಕೆ, ಸಾಲುಗಳು ಮತ್ತು ಅರ್ಥವನ್ನು ನಮೂದಿಸಿ &ldquo;Auto-Translate to All Languages&rdquo; ಕ್ಲಿಕ್ ಮಾಡಿ.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoTranslateInDashboard}
                    disabled={isTranslating}
                    className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 cursor-pointer disabled:opacity-60 shadow-xs"
                  >
                    {isTranslating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Languages className="w-4 h-4" />
                    )}
                    <span>
                      ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಎಲ್ಲಾ ಭಾಷೆಗಳಿಗೆ ಅನುವಾದಿಸಿ (Auto-Translate Engine)
                    </span>
                  </button>
                </div>

                {translationStatus && (
                  <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs font-medium text-amber-900 dark:text-amber-200">
                    {translationStatus}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      ಮಂತ್ರದ ಶೀರ್ಷಿಕೆ / Mantra Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                      placeholder="ಉದಾ: ಶ್ರೀ ದುರ್ಗಾ ಸೂಕ್ತಂ / Sri Durga Suktam"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      ದೇವತಾ ವಿಭಾಗ / Deity Portrait *
                    </label>
                    <select
                      value={deityCategory}
                      onChange={(e) =>
                        setDeityCategory(e.target.value as DeityCategory)
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    >
                      <option value="ganesha">
                        ಶ್ರೀ ಮಹಾಗಣಪತಿ (Lord Ganesha)
                      </option>
                      <option value="shiva">
                        ಶ್ರೀ ಮೃತ್ಯುಂಜಯ ಸದಾಶಿವ (Lord Shiva)
                      </option>
                      <option value="devi">
                        ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿ / ಲಲಿತಾ ದೇವಿ (Goddess Devi)
                      </option>
                      <option value="saraswati_lakshmi">
                        ಶ್ರೀ ಗಾಯತ್ರೀ / ಮಹಾಲಕ್ಷ್ಮೀ / ಸರಸ್ವತಿ
                      </option>
                      <option value="dattatreya_hanuman">
                        ಶ್ರೀ ದತ್ತಾತ್ರೇಯ / ಆಂಜನೇಯ / ನವಗ್ರಹ
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      ವೆಬ್‌ಸೈಟ್ ಆಡಿಯೋ ಫೈಲ್ ಪಾತ್ / Audio Path (Optional)
                    </label>
                    <div className="relative">
                      <FolderOpen className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={customAudioPath}
                        onChange={(e) => setCustomAudioPath(e.target.value)}
                        placeholder="audio/mantra.mp3"
                        className="w-full pl-8 pr-3 py-2 text-sm font-mono rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      ಮಂತ್ರದ ಸಾಲುಗಳು / Mantra Lyrics (ಕನ್ನಡ, ಸಂಸ್ಕೃತ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ) *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={lyricsInput}
                      onChange={(e) => setLyricsInput(e.target.value)}
                      placeholder="ಮಂತ್ರದ ಪ್ರತಿ ಶ್ಲೋಕವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100 leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      ಮಂತ್ರದ ಅರ್ಥ / Stanza Meaning (ಅನುವಾದ ಇಂಜಿನ್ ಸ್ವಯಂ ಭರ್ತಿ ಮಾಡುತ್ತದೆ)
                    </label>
                    <textarea
                      rows={5}
                      value={meaningInput}
                      onChange={(e) => setMeaningInput(e.target.value)}
                      placeholder="ಮಂತ್ರದ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಭಾವಾರ್ಥ (ಖಾಲಿ ಬಿಟ್ಟರೆ AI ಇಂಜಿನ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚಿಸುತ್ತದೆ)..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100 leading-relaxed"
                    />
                  </div>
                </div>

                {/* Populated Multi-Language Fields Inspector */}
                {populatedFields && (
                  <div className="p-4 rounded-xl bg-[#FAF6EE] dark:bg-stone-900 border border-amber-300 dark:border-amber-800/70 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#9A2B1E] dark:text-amber-400">
                        ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಭರ್ತಿಯಾದ ಭಾಷಾ ಕ್ಷೇತ್ರಗಳು · Auto-Populated Language Fields:
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {SUPPORTED_LANGUAGES.map((lang) => (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => setPreviewLang(lang.code)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer ${
                              previewLang === lang.code
                                ? "bg-[#9A2B1E] text-white"
                                : "bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-300 dark:border-stone-700"
                            }`}
                          >
                            {lang.labelNative}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-1">
                          {previewLang.toUpperCase()} Lyrics / Script:
                        </label>
                        <textarea
                          rows={4}
                          value={
                            populatedFields.translations[previewLang]?.text || ""
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            setPopulatedFields((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    translations: {
                                      ...prev.translations,
                                      [previewLang]: {
                                        ...prev.translations[previewLang],
                                        text: val,
                                      },
                                    },
                                  }
                                : prev
                            );
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-1">
                          {previewLang.toUpperCase()} Meaning:
                        </label>
                        <textarea
                          rows={4}
                          value={
                            populatedFields.translations[previewLang]?.meaning ||
                            ""
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            setPopulatedFields((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    translations: {
                                      ...prev.translations,
                                      [previewLang]: {
                                        ...prev.translations[previewLang],
                                        meaning: val,
                                      },
                                    },
                                  }
                                : prev
                            );
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold rounded-xl bg-[#9A2B1E] hover:bg-[#7D2218] text-white flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>
                      ಮಂತ್ರವನ್ನು ಸೇರಿಸಿ ಮತ್ತು ಶೀರ್ಷಿಕೆ ಟ್ಯಾಬ್ ರಚಿಸಿ (Save Mantra Tab)
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              /* TABS 1, 2, 4: Complete Program Status & Non-Truncating Safe Viewer */
              (() => {
                const fullCode = getCurrentCode();
                const embeddedImgCount =
                  (embeddedImagePack ? embeddedImagePack.imgCount : 0) +
                  Object.keys(customMediaBundle.inlineDataByUrl || {}).length;
                const embeddedVidCount = embeddedImagePack ? embeddedImagePack.vidCount : 0;
                const embeddedCount = embeddedImgCount + embeddedVidCount;
                const customUploadedCount = Object.values(
                  customMediaBundle.customMediaMap || {}
                ).reduce((acc, arr) => acc + (arr ? arr.length : 0), 0);
                const MAX_PREVIEW_CHARS = 12000;
                const isTruncated = fullCode.length > MAX_PREVIEW_CHARS;
                const previewBase =
                  activeTab === "html" && embeddedCount > 0
                    ? fullCode.replace(
                        "const IMG_PACK = {};",
                        `const IMG_PACK = { /* All ${embeddedImgCount} original crisp HD images & ${embeddedVidCount} original HD animation videos (~39 MB) are injected cleanly on Copy/Download */ };`
                      )
                    : fullCode;
                const previewText = isTruncated
                  ? previewBase.slice(0, MAX_PREVIEW_CHARS)
                  : previewBase;
                return (
                  <div className="space-y-3">
                    <div className="p-4 sm:p-5 rounded-xl bg-amber-50 dark:bg-stone-800/80 border-2 border-amber-400/90 dark:border-amber-600/70 space-y-3 text-xs text-stone-800 dark:text-stone-200">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <strong className="text-sm block text-amber-950 dark:text-amber-200">
                            {activeTab === "html"
                              ? "★ Complete All-in-One Program HTML — Everything Included in One File (Build v56):"
                              : activeTab === "react"
                              ? "ಸಂಪೂರ್ಣ React + TypeScript ಪ್ರೋಗ್ರಾಂ ಕೋಡ್ (Full React Application Source Code):"
                              : `ಎಲ್ಲಾ ${mantras.length} ಮಂತ್ರಗಳ JSON ಡೇಟಾ (Complete ${mantras.length} Mantras JSON Dataset):`}
                          </strong>
                          {activeTab === "html" && (
                            <span className="text-[11px] text-stone-700 dark:text-stone-300 block leading-relaxed">
                              Just like before: <strong>one single self-contained HTML program (~40 MB)</strong> with <strong>ALL {embeddedImgCount > 0 ? embeddedImgCount : 352} images &amp; ALL {embeddedVidCount > 0 ? embeddedVidCount : 3} videos with audio already baked inside</strong>, plus <strong>Dinada Mantragalu</strong>, localized <strong>Devi Purana</strong> &amp; <strong>Kunjika</strong>, and all {mantras.length} mantras. <strong>You do NOT need to upload images or videos to each page or stanza.</strong>
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {activeTab === "html" && (
                            <span
                              className={`font-mono text-[11px] px-2.5 py-1 rounded border ${
                                isLoadingImagePack
                                  ? "bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200"
                                  : embeddedCount > 0
                                  ? "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-400 text-emerald-900 dark:text-emerald-200 font-bold"
                                  : "bg-red-100 border-red-300 text-red-900"
                              }`}
                            >
                              {isLoadingImagePack
                                ? `⏳ Loading all 352 crisp HD images & 3 HD videos (${packLoadProgress}/4)...`
                                : embeddedCount > 0
                                ? `✅ Ready (v56): ${embeddedImgCount} HD Images & ${embeddedVidCount} HD Videos${customUploadedCount > 0 ? ` (+${customUploadedCount} Custom)` : ""} Embedded`
                                : imagePackError || "⚠️ Image Pack Pending"}
                            </span>
                          )}
                          {activeTab === "html" && imagePackError && !isLoadingImagePack && (
                            <button
                              type="button"
                              onClick={() => {
                                packPromiseRef.current = null;
                                ensureImagePackLoaded().catch(() => {});
                              }}
                              className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#9A2B1E] text-white cursor-pointer"
                            >
                              Retry Loading Images &amp; Videos
                            </button>
                          )}
                          <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 font-bold">
                            {(() => {
                              const lineCount =
                                activeTab === "html"
                                  ? standaloneHtmlLineCount
                                  : activeTab === "react"
                                  ? reactSourceLineCount
                                  : jsonExportLineCount;
                              const totalChars =
                                activeTab === "html"
                                  ? fullCode.length + estimatedEmbeddedPackBytes
                                  : fullCode.length;
                              return `${lineCount.toLocaleString()} lines · ${totalChars.toLocaleString()} chars (~${
                                totalChars >= 1024 * 1024
                                  ? `${(totalChars / (1024 * 1024)).toFixed(1)} MB`
                                  : `${Math.max(1, Math.round(totalChars / 1024))} KB`
                              })`;
                            })()}
                          </span>
                        </div>
                      </div>

                      {activeTab === "html" && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            disabled={isLoadingImagePack || isCopyingHtml}
                            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#9A2B1E] hover:bg-[#7D2218] text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-xs"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>
                              Copy Complete Full HTML ({embeddedImgCount > 0 ? embeddedImgCount : 352} Images + {embeddedVidCount > 0 ? embeddedVidCount : 3} Videos Included)
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={handleDownloadFile}
                            disabled={isLoadingImagePack || isCopyingHtml}
                            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#9A2B1E] bg-white dark:bg-stone-900 text-[#9A2B1E] dark:text-amber-300 hover:bg-[#9A2B1E] hover:text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>
                              Download Complete .html (~40 MB)
                            </span>
                          </button>
                        </div>
                      )}

                      {downloadConfirmInfo && copyFeedbackMode === "copied" && (
                        <div className="p-3 rounded-lg bg-emerald-100/95 dark:bg-emerald-950/70 border border-emerald-400 text-xs text-emerald-950 dark:text-emerald-100">
                          <strong>✅ Copied Complete Self-Contained HTML:</strong> {downloadConfirmInfo}. Every image and video is embedded directly inside the copied code. If your website editor ignores a ~40 MB clipboard paste, use <strong>Download Complete .html</strong> instead.
                        </div>
                      )}

                      {downloadConfirmInfo && copyFeedbackMode === "downloaded_notice" && (
                        <div className="p-3 rounded-lg bg-amber-100/95 dark:bg-amber-950/70 border border-amber-400 text-xs text-amber-950 dark:text-amber-100 flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong>📥 Complete File Ready (All 352 Images &amp; 3 Videos Included):</strong> {downloadConfirmInfo}. Open the downloaded <code className="font-mono">nitya-pathana-complete-2k.html</code> in Notepad (or TextEdit), press <strong>Ctrl+A → Ctrl+C</strong>, or open the file directly in your browser.
                          </span>
                          {preparedCompleteDownload?.url && (
                            <a
                              href={preparedCompleteDownload.url}
                              download="nitya-pathana-complete-2k.html"
                              className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Direct Save: nitya-pathana-complete-2k.html</span>
                            </a>
                          )}
                        </div>
                      )}

                      {downloadConfirmInfo && copyFeedbackMode === "none" && (
                        <div className="p-3 rounded-lg bg-emerald-100/95 dark:bg-emerald-950/70 border border-emerald-400 text-xs text-emerald-950 dark:text-emerald-100 flex flex-wrap items-center justify-between gap-2">
                          <span><strong>✅ Complete Original 2K HD HTML Ready:</strong> {downloadConfirmInfo}</span>
                          {preparedCompleteDownload?.url && (
                            <a
                              href={preparedCompleteDownload.url}
                              download="nitya-pathana-complete-2k.html"
                              className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Direct Save: nitya-pathana-complete-2k.html</span>
                            </a>
                          )}
                        </div>
                      )}

                      {copyFeedbackMode === "manual_copy" && manualCopyText && (
                        <div className="p-3 rounded-lg bg-amber-100/90 dark:bg-amber-950/60 border border-amber-400 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-amber-950 dark:text-amber-200">
                              Press Ctrl+C (or Cmd+C) inside the selected box below to copy the complete {manualCopyLineCount.toLocaleString()}-line HTML ({downloadConfirmInfo || "All 352 Original 2K HD Images & 3 HD Videos Embedded"}):
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  if (manualCopyTextareaRef.current) {
                                    manualCopyTextareaRef.current.focus();
                                    manualCopyTextareaRef.current.select();
                                  }
                                }}
                                className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#9A2B1E] text-white cursor-pointer"
                              >
                                Select All
                              </button>
                              <button
                                type="button"
                                onClick={() => triggerBlobDownload(manualCopyText)}
                                className="px-2.5 py-1 text-[11px] font-semibold rounded border border-[#9A2B1E] text-[#9A2B1E] bg-white cursor-pointer"
                              >
                                Download 2K .html
                              </button>
                            </div>
                          </div>
                          <textarea
                            ref={manualCopyTextareaRef}
                            readOnly
                            value={manualCopyText}
                            rows={4}
                            onFocus={(e) => e.currentTarget.select()}
                            className="w-full p-2 text-[11px] font-mono rounded-lg border border-amber-400 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] font-medium text-stone-600 dark:text-stone-400">
                          ✅ Full Native 2K HD Clarity: includes ALL {embeddedImgCount > 0 ? embeddedImgCount : 352} studio-crisp images, ALL {embeddedVidCount > 0 ? embeddedVidCount : 3} HD 24fps animation videos &amp; interactive Vite Google Maps with My Location inside one file.
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowRawPreview((v) => !v)}
                          className="text-[11px] font-semibold underline text-[#9A2B1E] dark:text-amber-400 cursor-pointer"
                        >
                          {showRawPreview ? "ಕೋಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಮರೆಮಾಡಿ (Hide Preview)" : "ಕೋಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ ನೋಡಿ (Inspect Code Snippet)"}
                        </button>
                      </div>
                    </div>

                    {activeTab === "html" && (
                      <details className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-400/60 dark:border-emerald-700/60 text-xs text-stone-800 dark:text-stone-200">
                        <summary className="px-4 py-3 font-semibold text-emerald-950 dark:text-emerald-200 cursor-pointer flex flex-wrap items-center justify-between gap-2 select-none">
                          <span className="inline-flex items-center gap-1.5">
                            <Globe className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                            <span>Optional: Separate Wix Studio Hosting (only if your website builder blocks pasting a ~40 MB file)</span>
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white dark:bg-stone-900 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200">
                            Expand
                          </span>
                        </summary>
                        <div className="px-4 pb-4 pt-1 space-y-3.5 border-t border-emerald-300/60 dark:border-emerald-800/60">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <p className="text-[11px] text-stone-700 dark:text-stone-300 leading-relaxed">
                              If Wix Studio&apos;s <strong>Enter Code</strong> box clears a large paste, use this lighter split package instead: unzip the single Media Zip once (all 352 images + 3 videos already organized inside), place <strong>index.html</strong> beside those folders, upload once, and connect with the tiny <strong>~400-byte Wix Embed Code</strong>.
                            </p>
                          </div>
                          <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-white dark:bg-stone-900 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-bold shrink-0">
                            Build v56 · ~1.3 MB index.html
                          </span>
                        </div>

                        {/* Step 1 & 2: Ready-to-host folder */}
                        <div className="p-3 rounded-lg bg-white/80 dark:bg-stone-900/70 border border-emerald-300/70 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-2.5">
                          <span className="text-[11px] text-stone-700 dark:text-stone-300">
                            <strong>Step 1 &amp; 2:</strong> Unzip the Media Zip, put <strong>index.html</strong> inside the same folder (next to <code className="font-mono">deity-art/</code> and <code className="font-mono">assets/</code>), and upload that folder once.
                          </span>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <a
                              href="/api/download-media-zip"
                              download="nitya-pathana-media.zip"
                              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-700 dark:border-emerald-500 bg-white dark:bg-stone-900 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-700 hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>1. Media Zip (~29 MB)</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleDownloadRelativeIndexHtml}
                              disabled={isCopyingHosted}
                              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>2. Download index.html (~1.3 MB)</span>
                            </button>
                          </div>
                        </div>

                        {/* Step 3: Tiny Wix Embed Code */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end">
                          <div className="md:col-span-7 space-y-1">
                            <label htmlFor="hostedPageUrlInput" className="block text-[11px] font-semibold text-stone-800 dark:text-stone-200">
                              Step 3: Your Live Hosted HTTPS URL (for Wix #html1 Website address or Tiny Embed Code):
                            </label>
                            <input
                              id="hostedPageUrlInput"
                              type="url"
                              value={hostedPageUrl}
                              onChange={(e) => handleHostedPageUrlChange(e.target.value)}
                              placeholder="https://your-site.netlify.app"
                              className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-emerald-400/70 dark:border-emerald-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-emerald-600"
                            />
                          </div>
                          <div className="md:col-span-5 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleCopyWixEmbedSnippet}
                              className="w-full sm:w-auto px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#9A2B1E] hover:bg-[#7D2218] text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                            >
                              {wixSnippetCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Copied Wix Embed Code!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>3. Copy Tiny Wix Embed Code (~400 B)</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Optional custom-domain direct hosted HTML */}
                        <div className="pt-2 border-t border-emerald-300/60 dark:border-emerald-800/70 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end">
                          <div className="md:col-span-6 space-y-1">
                            <label htmlFor="hostedMediaBaseUrlInput" className="block text-[11px] font-medium text-stone-700 dark:text-stone-300">
                              Optional — Separate Media Folder URL:
                            </label>
                            <input
                              id="hostedMediaBaseUrlInput"
                              type="url"
                              value={hostedMediaBaseUrl}
                              onChange={(e) => handleHostedMediaUrlChange(e.target.value)}
                              placeholder="https://www.himanthacmm.com/nitya-media"
                              className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-emerald-600"
                            />
                          </div>
                          <div className="md:col-span-6 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleCopyHostedHtml}
                              disabled={isCopyingHosted}
                              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-700/70 bg-white dark:bg-stone-900 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                            >
                              {hostedCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Copied Hosted HTML!</span>
                                </>
                              ) : isCopyingHosted ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Preparing...</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Hosted HTML (~1.3 MB)</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={handleDownloadHostedHtml}
                              disabled={isCopyingHosted}
                              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-600/60 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download .html</span>
                            </button>
                          </div>
                        </div>

                        {hostedFeedback && (
                          <div className="p-2.5 rounded-lg bg-white/90 dark:bg-stone-900 border border-emerald-400/70 text-[11px] font-medium text-emerald-950 dark:text-emerald-100">
                            {hostedFeedback}
                          </div>
                        )}
                        </div>
                      </details>
                    )}

                    {showRawPreview && (
                      <div className="bg-stone-950 text-stone-100 rounded-xl border border-stone-800 p-4 max-h-[45vh] overflow-auto">
                        <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap break-words">
                          {previewText}
                          {isTruncated
                            ? `\n\n/* ... Display truncated at ${MAX_PREVIEW_CHARS.toLocaleString()} of ${fullCode.length.toLocaleString()} chars for instant UI speed. Click Copy or Download above for the 100% complete ${(activeTab === "html" ? standaloneHtmlLineCount : activeTab === "react" ? reactSourceLineCount : jsonExportLineCount).toLocaleString()}-line file! ... */`
                            : ""}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </div>
        )}
      </div>
    </div>
  );
};
