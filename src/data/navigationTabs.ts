import type { LanguageCode, MantraItem, MantraStanza } from "./mantrasData";
import {
  DEVANAGARI_LANGS,
  transliterateFromKannada,
} from "../utils/indicTransliterator";

export interface MainCategoryTabDef {
  id: string;
  labelEn: string;
  labelKn: string;
  labelSa: string;
  labelHi: string;
  defaultOrderNumbers: number[];
}

export interface ExternalMainNavLink {
  id: string;
  labelEn: string;
  labelKn: string;
  labelSa: string;
  labelHi: string;
  href: string;
  title: string;
}

export const EXTERNAL_MAIN_NAV_LINKS: ExternalMainNavLink[] = [
  {
    id: "devi-purana",
    labelEn: "Devi Purana",
    labelKn: "ದೇವಿ ಪುರಾಣ",
    labelSa: "देवी पुराणम्",
    labelHi: "देवी पुराण",
    href: "https://www.himanthacmm.com/devipurana",
    title: "Devi Purana (opens in a new tab)",
  },
  {
    id: "kunjika",
    labelEn: "Kunjika",
    labelKn: "ಕುಂಜಿಕಾ",
    labelSa: "कुञ्जिका",
    labelHi: "कुंजिका",
    href: "https://www.himanthacmm.com/devipurana/siddhakunjikastotra",
    title: "Kunjika — Siddha Kunjika Stotra (opens in a new tab)",
  },
];

/** Display an external navigation tab label in the currently selected language/script */
export function getExternalNavTabLabel(
  link: ExternalMainNavLink,
  lang: LanguageCode
): string {
  if (lang === "en") return link.labelEn;
  if (lang === "kn" || lang === "tcy") return link.labelKn;
  if (lang === "sa") return link.labelSa || transliterateFromKannada(link.labelKn, lang);
  if (DEVANAGARI_LANGS.has(lang)) {
    return link.labelHi || link.labelSa || transliterateFromKannada(link.labelKn, lang);
  }
  return transliterateFromKannada(link.labelKn, lang);
}

/**
 * Exact 12 Main Category Tabs → Sub-Tabs mapping in the required sequence.
 * #30 (ashtadasha-shaktipeetha-stotram) is intentionally shared between Shiva Stuti and Devi Stuti,
 * both referencing the single shared #30 mantra record.
 * #54 (devyaparadha-kshamapana-stotram) is included under Deva Stuti and remains accessible in the #00–#59 dropdown.
 */
export const MAIN_CATEGORY_TABS: MainCategoryTabDef[] = [
  {
    id: "sankalpa",
    labelEn: "Sankalpa",
    labelKn: "ಸಂಕಲ್ಪ",
    labelSa: "सङ्कल्पः",
    labelHi: "संकल्प",
    defaultOrderNumbers: [0],
  },
  {
    id: "nyasa",
    labelEn: "Nyasa",
    labelKn: "ನ್ಯಾಸ",
    labelSa: "न्यासः",
    labelHi: "न्यास",
    defaultOrderNumbers: [2],
  },
  {
    id: "ganapati-stotra",
    labelEn: "Ganapati Stotra",
    labelKn: "ಗಣಪತಿ ಸ್ತೋತ್ರ",
    labelSa: "गणपति स्तोत्रम्",
    labelHi: "गणपति स्तोत्र",
    defaultOrderNumbers: [3, 1],
  },
  {
    id: "gayatri-deva-devi",
    labelEn: "Gayatri and Deva Devi Stotras",
    labelKn: "ಗಾಯತ್ರಿ ಮತ್ತು ದೇವ ದೇವಿ ಸ್ತೋತ್ರಗಳು",
    labelSa: "गायत्री देव-देवी स्तोत्राणि",
    labelHi: "गायत्री और देव देवी स्तोत्र",
    defaultOrderNumbers: [4, 9, 5, 6, 7, 8, 10, 11, 12, 13, 16],
  },
  {
    id: "shiva-stuti",
    labelEn: "Shiva Stuti",
    labelKn: "ಶಿವ ಸ್ತುತಿ",
    labelSa: "शिव स्तुतिः",
    labelHi: "शिव स्तुति",
    defaultOrderNumbers: [14, 15, 17, 20, 22, 24, 25, 30, 33, 38, 39, 41],
  },
  {
    id: "devi-stuti",
    labelEn: "Devi Stuti",
    labelKn: "ದೇವಿ ಸ್ತುತಿ",
    labelSa: "देवी स्तुतिः",
    labelHi: "देवी स्तुति",
    defaultOrderNumbers: [
      18, 19, 21, 23, 26, 27, 28, 29, 30, 31, 32, 37, 40, 42, 53, 55, 56,
    ],
  },
  {
    id: "naivedya-mangalarati",
    labelEn: "Naivedya and Mangalarati",
    labelKn: "ನೈವೇದ್ಯ ಮತ್ತು ಮಂಗಳಾರತಿ",
    labelSa: "नैवेद्य मङ्गलारती",
    labelHi: "नैवेद्य और मंगलारती",
    defaultOrderNumbers: [43, 44, 45, 46, 47, 48, 50],
  },
  {
    id: "deva-stuti",
    labelEn: "Deva Stuti",
    labelKn: "ದೇವ ಸ್ತುತಿ",
    labelSa: "देव स्तुतिः",
    labelHi: "देव स्तुति",
    defaultOrderNumbers: [34, 35, 36, 51, 54],
  },
  {
    id: "shanmukha-datta",
    labelEn: "Shanmukha and Datta Stotra",
    labelKn: "ಷಣ್ಮುಖ ಮತ್ತು ದತ್ತ ಸ್ತೋತ್ರ",
    labelSa: "षण्मुख दत्त स्तोत्राणि",
    labelHi: "षण्मुख और दत्त स्तोत्र",
    defaultOrderNumbers: [52, 59],
  },
  {
    id: "daily-mantras",
    labelEn: "Dinada Mantragalu",
    labelKn: "ದಿನದ ಮಂತ್ರಗಳು",
    labelSa: "दिनस्य मन्त्राः",
    labelHi: "दिन के मंत्र",
    defaultOrderNumbers: [58],
  },
  {
    id: "japas",
    labelEn: "Japas",
    labelKn: "ಜಪ ಮಂತ್ರಗಳು",
    labelSa: "जप मन्त्राः",
    labelHi: "जप मंत्र",
    defaultOrderNumbers: [57],
  },
  {
    id: "omkara-shiva",
    labelEn: "Omkara Shiva",
    labelKn: "ಓಂಕಾರ ಶಿವ",
    labelSa: "ॐकार शिवः",
    labelHi: "ओंकार शिव",
    defaultOrderNumbers: [49],
  },
];

/** Display a Main Category Tab label in the currently selected language/script */
export function getMainTabLabel(
  tab: MainCategoryTabDef,
  lang: LanguageCode
): string {
  if (lang === "en") return tab.labelEn;
  if (lang === "kn" || lang === "tcy") return tab.labelKn;
  if (lang === "sa") return tab.labelSa || transliterateFromKannada(tab.labelKn, lang);
  if (DEVANAGARI_LANGS.has(lang)) {
    return tab.labelHi || tab.labelSa || transliterateFromKannada(tab.labelKn, lang);
  }
  return transliterateFromKannada(tab.labelKn, lang);
}

/** Localized short labels for the Previous / Present / Next Mantra bar */
export function getNavBarLabels(lang: LanguageCode): {
  prev: string;
  current: string;
  next: string;
  firstMantra: string;
  lastMantra: string;
} {
  if (lang === "en") {
    return {
      prev: "Previous Mantra",
      current: "Present Mantra",
      next: "Next Mantra",
      firstMantra: "First Mantra",
      lastMantra: "Last Mantra",
    };
  }
  if (lang === "sa") {
    return {
      prev: "पूर्व मन्त्रः",
      current: "वर्तमान मन्त्रः",
      next: "अग्रिम मन्त्रः",
      firstMantra: "प्रथम मन्त्रः",
      lastMantra: "अन्तिम मन्त्रः",
    };
  }
  if (DEVANAGARI_LANGS.has(lang)) {
    return {
      prev: "पिछला मंत्र",
      current: "वर्तमान मंत्र",
      next: "अगला मंत्र",
      firstMantra: "प्रथम मंत्र",
      lastMantra: "अंतिम मंत्र",
    };
  }
  if (lang === "kn" || lang === "tcy") {
    return {
      prev: "ಹಿಂದಿನ ಮಂತ್ರ",
      current: "ಪ್ರಸ್ತುತ ಮಂತ್ರ",
      next: "ಮುಂದಿನ ಮಂತ್ರ",
      firstMantra: "ಮೊದಲ ಮಂತ್ರ",
      lastMantra: "ಕೊನೆಯ ಮಂತ್ರ",
    };
  }
  return {
    prev: transliterateFromKannada("ಹಿಂದಿನ ಮಂತ್ರ", lang),
    current: transliterateFromKannada("ಪ್ರಸ್ತುತ ಮಂತ್ರ", lang),
    next: transliterateFromKannada("ಮುಂದಿನ ಮಂತ್ರ", lang),
    firstMantra: transliterateFromKannada("ಮೊದಲ ಮಂತ್ರ", lang),
    lastMantra: transliterateFromKannada("ಕೊನೆಯ ಮಂತ್ರ", lang),
  };
}

export type TabAssignmentsMap = Record<string, string[]>;

export interface MantraOverride {
  titleKn?: string;
  titleSa?: string;
  titleEn?: string;
  deitySpecificNameKn?: string;
  deitySpecificNameEn?: string;
  authorOrSourceKn?: string;
  authorOrSourceEn?: string;
  meaningKn?: string;
  meaningEn?: string;
  meaningHi?: string;
  benefitsKn?: string;
  benefitsEn?: string;
  chantCountRecommendation?: number;
  stanzas?: MantraStanza[];
  kannadaText?: string;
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
  updatedAt?: string;
}

export type MantraOverridesMap = Record<string, MantraOverride>;

/** Build default Main Tab ID -> ordered Mantra ID[] mapping from INITIAL_MANTRAS / current mantras */
export function buildDefaultTabAssignments(
  mantras: MantraItem[]
): TabAssignmentsMap {
  const byOrder = new Map<number, MantraItem>();
  for (const m of mantras) {
    byOrder.set(m.orderNumber, m);
  }
  const map: TabAssignmentsMap = {};
  for (const tab of MAIN_CATEGORY_TABS) {
    const ids: string[] = [];
    for (const num of tab.defaultOrderNumbers) {
      const found = byOrder.get(num);
      if (found) ids.push(found.id);
    }
    map[tab.id] = ids;
  }
  return map;
}

/** Merge any persisted Admin tab assignments cleanly on top of the exact default mapping */
export function resolveEffectiveTabAssignments(
  mantras: MantraItem[],
  savedAssignments?: TabAssignmentsMap | null
): TabAssignmentsMap {
  const defaults = buildDefaultTabAssignments(mantras);
  if (!savedAssignments || typeof savedAssignments !== "object") {
    return defaults;
  }
  const validIds = new Set(mantras.map((m) => m.id));
  const result: TabAssignmentsMap = {};
  for (const tab of MAIN_CATEGORY_TABS) {
    const raw = savedAssignments[tab.id];
    if (Array.isArray(raw)) {
      const seen = new Set<string>();
      const cleaned: string[] = [];
      for (const id of raw) {
        if (typeof id === "string" && validIds.has(id) && !seen.has(id)) {
          seen.add(id);
          cleaned.push(id);
        }
      }
      result[tab.id] = cleaned;
    } else {
      result[tab.id] = defaults[tab.id] || [];
    }
  }
  return result;
}

/** Find all Main Category Tab IDs containing a mantra ID (supports shared entries like #30) */
export function findMainTabsForMantra(
  mantraId: string,
  assignments: TabAssignmentsMap
): string[] {
  const matched: string[] = [];
  for (const tab of MAIN_CATEGORY_TABS) {
    const list = assignments[tab.id];
    if (Array.isArray(list) && list.includes(mantraId)) {
      matched.push(tab.id);
    }
  }
  return matched;
}

/** Apply an admin override on top of a mantra record without mutating the source data */
export function applyMantraOverride(
  item: MantraItem,
  override?: MantraOverride | null
): MantraItem {
  if (!override || typeof override !== "object") return item;
  const mergedCustomTranslations =
    override.customTranslations || item.customTranslations
      ? {
          ...(item.customTranslations || {}),
          ...(override.customTranslations || {}),
        }
      : undefined;

  return {
    ...item,
    ...(typeof override.titleKn === "string" ? { titleKn: override.titleKn } : {}),
    ...(typeof override.titleSa === "string" ? { titleSa: override.titleSa } : {}),
    ...(typeof override.titleEn === "string" ? { titleEn: override.titleEn } : {}),
    ...(typeof override.deitySpecificNameKn === "string"
      ? { deitySpecificNameKn: override.deitySpecificNameKn }
      : {}),
    ...(typeof override.deitySpecificNameEn === "string"
      ? { deitySpecificNameEn: override.deitySpecificNameEn }
      : {}),
    ...(typeof override.authorOrSourceKn === "string"
      ? { authorOrSourceKn: override.authorOrSourceKn }
      : {}),
    ...(typeof override.authorOrSourceEn === "string"
      ? { authorOrSourceEn: override.authorOrSourceEn }
      : {}),
    ...(typeof override.meaningKn === "string"
      ? { meaningKn: override.meaningKn }
      : {}),
    ...(typeof override.meaningEn === "string"
      ? { meaningEn: override.meaningEn }
      : {}),
    ...(typeof override.meaningHi === "string"
      ? { meaningHi: override.meaningHi }
      : {}),
    ...(typeof override.benefitsKn === "string"
      ? { benefitsKn: override.benefitsKn }
      : {}),
    ...(typeof override.benefitsEn === "string"
      ? { benefitsEn: override.benefitsEn }
      : {}),
    ...(typeof override.chantCountRecommendation === "number" &&
    Number.isFinite(override.chantCountRecommendation)
      ? { chantCountRecommendation: override.chantCountRecommendation }
      : {}),
    ...(typeof override.kannadaText === "string"
      ? { kannadaText: override.kannadaText }
      : {}),
    ...(Array.isArray(override.stanzas) && override.stanzas.length > 0
      ? { stanzas: override.stanzas }
      : {}),
    ...(mergedCustomTranslations
      ? { customTranslations: mergedCustomTranslations }
      : {}),
  };
}

/** Clean Sub-Tab display label — never shows #00 / #01 prefixes, preserves exact mantra title */
export function stripLeadingOrderMarker(rawTitle: string): string {
  return String(rawTitle || "")
    .replace(/^\s*#\s*\d+\s*[·.:–—-]?\s*/, "")
    .trim();
}

/** Main tab banner image slot key (works with server VALID_SLOT_KEY_RE) */
export function mainTabHeroSlotKey(tabId: string): string {
  const safe = String(tabId || "tab")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .slice(0, 64);
  return `maintab-${safe}__hero`;
}
