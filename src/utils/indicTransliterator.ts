/**
 * Deterministic Indic Unicode Script Transliterator
 * Converts Kannada sacred Sanskrit/Prakrit verses instantaneously into all major Indian scripts:
 * Devanagari (Sanskrit, Hindi, Marathi, Konkani, Nepali, Maithili, Dogri, Bodo, Kashmiri, Sindhi),
 * Telugu, Tamil, Malayalam, Gujarati, Bengali, Assamese, Odia, Punjabi (Gurmukhi), Manipuri, Tulu,
 * and Roman IAST phonetic script.
 */

export type SupportedLanguageCode =
  | "kn" // ಕನ್ನಡ (Default)
  | "sa" // संस्कृतम् (Devanagari)
  | "hi" // हिन्दी (Devanagari)
  | "en" // English (IAST / Roman Phonetic)
  | "te" // తెలుగు (Telugu)
  | "ta" // தமிழ் (Tamil)
  | "ml" // മലയാളം (Malayalam)
  | "mr" // मराठी (Devanagari)
  | "gu" // ગુજરાતી (Gujarati)
  | "bn" // বাংলা (Bengali)
  | "or" // ଓଡ଼ିଆ (Odia)
  | "pa" // ਪੰਜਾਬੀ (Gurmukhi)
  | "as" // অসমীয়া (Assamese)
  | "kok" // कोंकणी (Devanagari)
  | "tcy" // ತುಳು (Kannada script)
  | "ne" // नेपाली (Devanagari)
  | "mai" // मैथिली (Devanagari)
  | "mni" // মৈতৈলোন্ (Bengali/Eastern Nagari)
  | "ks" // कॉशुर (Devanagari)
  | "sd" // सिन्धी (Devanagari)
  | "doi" // डोगरी (Devanagari)
  | "brx"; // बड़ो (Devanagari)

export interface LanguageOption {
  code: SupportedLanguageCode;
  label: string;
  nativeLabel: string;
  scriptName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "kn", label: "Kannada (Default)", nativeLabel: "ಕನ್ನಡ", scriptName: "Kannada" },
  { code: "sa", label: "Sanskrit", nativeLabel: "संस्कृतम्", scriptName: "Devanagari" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", scriptName: "Devanagari" },
  { code: "en", label: "English", nativeLabel: "English (IAST)", scriptName: "Roman" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", scriptName: "Telugu" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", scriptName: "Tamil" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം", scriptName: "Malayalam" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", scriptName: "Devanagari" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", scriptName: "Gujarati" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", scriptName: "Bengali" },
  { code: "or", label: "Odia", nativeLabel: "ଓଡ଼ିଆ", scriptName: "Odia" },
  { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", scriptName: "Gurmukhi" },
  { code: "as", label: "Assamese", nativeLabel: "অসমীয়া", scriptName: "Assamese" },
  { code: "kok", label: "Konkani", nativeLabel: "कोंकणी", scriptName: "Devanagari" },
  { code: "tcy", label: "Tulu", nativeLabel: "ತುಳು", scriptName: "Kannada" },
  { code: "ne", label: "Nepali", nativeLabel: "नेपाली", scriptName: "Devanagari" },
  { code: "mai", label: "Maithili", nativeLabel: "मैथिली", scriptName: "Devanagari" },
  { code: "mni", label: "Manipuri", nativeLabel: "মৈতৈলোন্", scriptName: "Bengali" },
  { code: "ks", label: "Kashmiri", nativeLabel: "कॉशुर", scriptName: "Devanagari" },
  { code: "sd", label: "Sindhi", nativeLabel: "सिन्धी", scriptName: "Devanagari" },
  { code: "doi", label: "Dogri", nativeLabel: "डोगरी", scriptName: "Devanagari" },
  { code: "brx", label: "Bodo", nativeLabel: "बड़ो", scriptName: "Devanagari" },
];

export const DEVANAGARI_LANGS = new Set<SupportedLanguageCode>([
  "sa",
  "hi",
  "mr",
  "kok",
  "ne",
  "mai",
  "ks",
  "sd",
  "doi",
  "brx",
]);

const BLOCK_BASE: Record<string, number> = {
  kn: 0x0c80,
  tcy: 0x0c80,
  sa: 0x0900,
  hi: 0x0900,
  mr: 0x0900,
  kok: 0x0900,
  ne: 0x0900,
  mai: 0x0900,
  ks: 0x0900,
  sd: 0x0900,
  doi: 0x0900,
  brx: 0x0900,
  bn: 0x0980,
  as: 0x0980,
  mni: 0x0980,
  pa: 0x0a00,
  gu: 0x0a80,
  or: 0x0b00,
  ta: 0x0b80,
  te: 0x0c00,
  ml: 0x0d00,
};

// Kannada to Roman (IAST-like readable phonetic) mapping for vowels, matras, consonants, digits
const KN_VOWELS: Record<number, string> = {
  0x05: "a",
  0x06: "ā",
  0x07: "i",
  0x08: "ī",
  0x09: "u",
  0x0a: "ū",
  0x0b: "ṛ",
  0x0c: "ḷ",
  0x0e: "e",
  0x0f: "ē",
  0x10: "ai",
  0x12: "o",
  0x13: "ō",
  0x14: "au",
  0x60: "ṝ",
  0x61: "ḹ",
};

const KN_MATRAS: Record<number, string> = {
  0x3e: "ā",
  0x3f: "i",
  0x40: "ī",
  0x41: "u",
  0x42: "ū",
  0x43: "ṛ",
  0x44: "ṝ",
  0x46: "e",
  0x47: "ē",
  0x48: "ai",
  0x4a: "o",
  0x4b: "ō",
  0x4c: "au",
};

const KN_CONSONANTS: Record<number, string> = {
  0x15: "k",
  0x16: "kh",
  0x17: "g",
  0x18: "gh",
  0x19: "ṅ",
  0x1a: "c",
  0x1b: "ch",
  0x1c: "j",
  0x1d: "jh",
  0x1e: "ñ",
  0x1f: "ṭ",
  0x20: "ṭh",
  0x21: "ḍ",
  0x22: "ḍh",
  0x23: "ṇ",
  0x24: "t",
  0x25: "th",
  0x26: "d",
  0x27: "dh",
  0x28: "n",
  0x2a: "p",
  0x2b: "ph",
  0x2c: "b",
  0x2d: "bh",
  0x2e: "m",
  0x2f: "y",
  0x30: "r",
  0x31: "ṟ",
  0x32: "l",
  0x33: "ḷ",
  0x35: "v",
  0x36: "ś",
  0x37: "ṣ",
  0x38: "s",
  0x39: "h",
};

const KN_DIGITS: Record<number, string> = {
  0x66: "0",
  0x67: "1",
  0x68: "2",
  0x69: "3",
  0x6a: "4",
  0x6b: "5",
  0x6c: "6",
  0x6d: "7",
  0x6e: "8",
  0x6f: "9",
};

export function kannadaToRoman(text: string): string {
  let out = "";
  const len = text.length;

  for (let i = 0; i < len; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0x0c80 && code <= 0x0cff) {
      const offset = code - 0x0c80;

      if (offset === 0x02) {
        out += "ṃ";
      } else if (offset === 0x03) {
        out += "ḥ";
      } else if (offset === 0x3d) {
        out += "'";
      } else if (KN_VOWELS[offset] !== undefined) {
        out += KN_VOWELS[offset];
      } else if (KN_CONSONANTS[offset] !== undefined) {
        const baseCons = KN_CONSONANTS[offset];
        const nextCode = i + 1 < len ? text.charCodeAt(i + 1) : 0;
        const nextOffset =
          nextCode >= 0x0c80 && nextCode <= 0x0cff ? nextCode - 0x0c80 : -1;

        if (nextOffset === 0x4d) {
          out += baseCons;
          i++;
        } else if (nextOffset !== -1 && KN_MATRAS[nextOffset] !== undefined) {
          out += baseCons + KN_MATRAS[nextOffset];
          i++;
        } else {
          out += baseCons + "a";
        }
      } else if (KN_MATRAS[offset] !== undefined) {
        out += KN_MATRAS[offset];
      } else if (KN_DIGITS[offset] !== undefined) {
        out += KN_DIGITS[offset];
      }
    } else {
      out += text[i];
    }
  }

  return out
    .replace(/\bōṃ\b/gi, "Oṃ")
    .replace(/(^|\n)([a-zāīūṛēōśṣṇṭḍ])/g, (_m, p1, p2) => p1 + p2.toUpperCase());
}

/**
 * Converts Kannada Unicode text to any supported Indian script
 */
export function transliterateFromKannada(
  kannadaText: string,
  targetLang: SupportedLanguageCode
): string {
  if (!kannadaText) return "";
  if (targetLang === "kn" || targetLang === "tcy") return kannadaText;
  if (targetLang === "en") return kannadaToRoman(kannadaText);

  const targetBase = BLOCK_BASE[targetLang];
  if (!targetBase) return kannadaText;

  let result = "";
  for (let i = 0; i < kannadaText.length; i++) {
    const code = kannadaText.charCodeAt(i);
    if (code >= 0x0c80 && code <= 0x0cff) {
      let offset = code - 0x0c80;

      // Scripts that merge short e/o into long e/o: Devanagari, Bengali/Assamese, Gurmukhi, Gujarati, Odia
      if (
        targetBase === 0x0900 ||
        targetBase === 0x0980 ||
        targetBase === 0x0a00 ||
        targetBase === 0x0a80 ||
        targetBase === 0x0b00
      ) {
        if (offset === 0x0e) offset = 0x0f;
        if (offset === 0x12) offset = 0x13;
        if (offset === 0x46) offset = 0x47;
        if (offset === 0x4a) offset = 0x4b;
      }

      // Gujarati & Odia: map Kannada ಱ (0x31) -> r (0x30)
      if ((targetBase === 0x0a80 || targetBase === 0x0b00) && offset === 0x31) {
        offset = 0x30;
      }

      // Bengali / Assamese / Manipuri (0x0980) script-specific mappings
      if (targetBase === 0x0980) {
        if (offset === 0x33) offset = 0x32; // ಳ -> ল
        if (offset === 0x31) offset = 0x30; // ಱ -> র / ৰ
        if (targetLang === "as") {
          if (offset === 0x30) {
            result += "\u09f0"; // Assamese ৰ
            continue;
          }
          if (offset === 0x35) {
            result += "\u09f1"; // Assamese ৱ
            continue;
          }
        } else if (offset === 0x35) {
          offset = 0x2c; // ವ -> ব in Bengali/Manipuri
        }
      }

      // Gurmukhi / Punjabi (0x0A00) script-specific mappings
      if (targetBase === 0x0a00) {
        if (offset === 0x31) offset = 0x30;
        if (offset === 0x37) offset = 0x36; // ಷ -> ਸ਼
        if (offset === 0x3d) {
          result += "'";
          continue;
        }
        if (offset === 0x0b) {
          result += "ਰਿ";
          continue;
        }
        if (offset === 0x60) {
          result += "ਰੀ";
          continue;
        }
        if (offset === 0x0c || offset === 0x61) {
          result += "ਲਿ";
          continue;
        }
        if (offset === 0x43) {
          result += "੍ਰਿ";
          continue;
        }
        if (offset === 0x44) {
          result += "੍ਰੀ";
          continue;
        }
      }

      // Tamil (0x0B80) maps voiced/aspirated stops to unvoiced base consonants
      if (targetBase === 0x0b80) {
        if (offset >= 0x16 && offset <= 0x18) offset = 0x15; // kh, g, gh -> k
        if (offset === 0x1b || offset === 0x1d) offset = 0x1a; // ch, jh -> c
        if (offset >= 0x20 && offset <= 0x22) offset = 0x1f; // th, d, dh (retroflex) -> t
        if (offset >= 0x25 && offset <= 0x27) offset = 0x24; // th, d, dh (dental) -> t
        if (offset >= 0x2b && offset <= 0x2d) offset = 0x2a; // ph, b, bh -> p
        if (offset === 0x0b || offset === 0x43) {
          result += offset === 0x0b ? "ரு" : "்ரு";
          continue;
        }
        if (offset === 0x02) {
          result += "ம்";
          continue;
        }
      }

      result += String.fromCharCode(targetBase + offset);
    } else {
      result += kannadaText[i];
    }
  }

  // Replace "ಓಂ" nicely in Devanagari
  if (targetBase === 0x0900) {
    result = result.replace(/ओं/g, "ॐ");
  }

  return result;
}
