import React, { useState } from "react";
import { X, Sparkles, Loader2, PlusCircle, FolderOpen } from "lucide-react";
import { DeityCategory, DEITY_VISUALS, MantraItem, SUPPORTED_LANGUAGES } from "../data/mantrasData";

interface AddMantraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMantra: (newMantra: MantraItem) => void;
  nextOrderNumber: number;
}

export const AddMantraModal: React.FC<AddMantraModalProps> = ({
  isOpen,
  onClose,
  onAddMantra,
  nextOrderNumber,
}) => {
  const [title, setTitle] = useState("");
  const [deityCategory, setDeityCategory] = useState<DeityCategory>("ganesha");
  const [deitySpecificName, setDeitySpecificName] = useState("");
  const [sourceText, setSourceText] = useState("");
  const [meaningText, setMeaningText] = useState("");
  const [benefitsText, setBenefitsText] = useState("");
  const [customAudioPath, setCustomAudioPath] = useState("");
  const [chantCount, setChantCount] = useState(3);
  const [isTranslating, setIsTranslating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const buildStanzas = (kannadaLyrics: string, knMeaning: string, enMeaning: string) => {
    const rawBlocks = kannadaLyrics
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    const knParts = knMeaning
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    const enParts = enMeaning
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);

    if (rawBlocks.length === 0) {
      return [
        {
          verseKn: kannadaLyrics.trim(),
          meaningKn: knMeaning || "ಈ ಶ್ಲೋಕವು ಭಕ್ತರಿಗೆ ಶಾಂತಿ, ಆರೋಗ್ಯ ಮತ್ತು ದೈವಾನುಗ್ರಹವನ್ನು ಕರುಣಿಸುತ್ತದೆ.",
          meaningEn: enMeaning || "This sacred stanza bestows peace, protection, and divine grace.",
        },
      ];
    }

    return rawBlocks.map((block, idx) => ({
      verseKn: block,
      meaningKn:
        knParts[idx] ||
        knMeaning ||
        "ಈ ಶ್ಲೋಕದ ಪಠಣದಿಂದ ದೈವಾನುಗ್ರಹ ಮತ್ತು ಮನಃಶಾಂತಿ ಲಭಿಸುತ್ತದೆ.",
      meaningEn:
        enParts[idx] ||
        enMeaning ||
        "Recitation of this sacred stanza invokes divine blessings and spiritual clarity.",
    }));
  };

  const handleAutoTranslateAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceText.trim()) {
      setErrorMsg("ದಯವಿಟ್ಟು ಮಂತ್ರದ ಸಾಲುಗಳನ್ನು ನಮೂದಿಸಿ / Please enter the mantra text.");
      return;
    }

    setErrorMsg("");
    setIsTranslating(true);

    try {
      const response = await fetch("/api/gemini/translate-mantra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title || "ನೂತನ ಮಂತ್ರ (New Sacred Mantra)",
          deity: deitySpecificName || DEITY_VISUALS[deityCategory].nameEn,
          sourceText,
          meaningText,
          targetLanguages: ["kn", "sa", "hi", "en", "te", "ta", "ml", "mr", "gu"],
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Translation failed");
      }

      const kannadaMantra = data.scripts?.kn || sourceText;
      const resolvedMeaningKn =
        data.meanings?.kn ||
        meaningText ||
        "ಈ ಮಂತ್ರವು ಭಕ್ತರಿಗೆ ಶಾಂತಿ, ಆರೋಗ್ಯ ಮತ್ತು ದೈವಾನುಗ್ರಹವನ್ನು ಕರುಣಿಸುತ್ತದೆ.";
      const resolvedMeaningEn =
        data.meanings?.en ||
        meaningText ||
        "This sacred mantra bestows inner peace, spiritual clarity, and divine grace.";

      const customTranslations: MantraItem["customTranslations"] = {};
      SUPPORTED_LANGUAGES.forEach(({ code }) => {
        if (data.scripts?.[code] || data.meanings?.[code]) {
          customTranslations[code] = {
            title: code === "kn" ? data.titleKn : code === "en" ? data.titleEn : data.titleSa,
            text: data.scripts?.[code],
            meaning: data.meanings?.[code],
          };
        }
      });

      const newMantra: MantraItem = {
        id: `custom-mantra-${Date.now()}`,
        orderNumber: nextOrderNumber,
        pdfPages: `ಹೊಸ ಸೇರ್ಪಡೆ (#${nextOrderNumber})`,
        deityCategory,
        deitySpecificNameKn: deitySpecificName || DEITY_VISUALS[deityCategory].nameKn,
        deitySpecificNameEn: deitySpecificName || DEITY_VISUALS[deityCategory].nameEn,
        titleKn: data.titleKn || title || "ನೂತನ ಮಂತ್ರ",
        titleSa: data.titleSa || title || "नूतन मन्त्रः",
        titleEn: data.titleEn || title || "New Sacred Mantra",
        authorOrSourceKn: "ಭಕ್ತರ ಸೇರ್ಪಡೆ · AI ಬಹುಭಾಷಾ ಅನುವಾದಿತ",
        authorOrSourceEn: "Custom Added Mantra · Auto-Translated across Indian Languages",
        stanzas: buildStanzas(kannadaMantra, resolvedMeaningKn, resolvedMeaningEn),
        kannadaText: kannadaMantra,
        meaningKn: resolvedMeaningKn,
        meaningEn: resolvedMeaningEn,
        meaningHi:
          data.meanings?.hi ||
          meaningText ||
          "यह पावन मंत्र भक्तों को शांति, आरोग्य और दैवीय कृपा प्रदान करता है।",
        benefitsKn:
          data.benefitsKn ||
          benefitsText ||
          "ನಿತ್ಯ ಪಠಣದಿಂದ ಮನಃಶಾಂತಿ ಮತ್ತು ಇಷ್ಟಾರ್ಥ ಸಿದ್ಧಿ.",
        benefitsEn:
          data.benefitsEn ||
          benefitsText ||
          "Daily recitation brings spiritual harmony and fulfillment.",
        chantCountRecommendation: chantCount,
        customAudioUrl: customAudioPath.trim() || undefined,
        customTranslations,
      };

      onAddMantra(newMantra);
      setTitle("");
      setDeitySpecificName("");
      setSourceText("");
      setMeaningText("");
      setBenefitsText("");
      setCustomAudioPath("");
      onClose();
    } catch {
      const resolvedKn = meaningText || "ಈ ಮಂತ್ರದ ಭಾವಾರ್ಥ ಮತ್ತು ಮಹತ್ವ.";
      const resolvedEn = meaningText || "Sacred meaning and significance of this mantra.";
      const fallbackMantra: MantraItem = {
        id: `custom-mantra-${Date.now()}`,
        orderNumber: nextOrderNumber,
        pdfPages: `ಹೊಸ ಸೇರ್ಪಡೆ (#${nextOrderNumber})`,
        deityCategory,
        deitySpecificNameKn: deitySpecificName || DEITY_VISUALS[deityCategory].nameKn,
        deitySpecificNameEn: deitySpecificName || DEITY_VISUALS[deityCategory].nameEn,
        titleKn: title || "ನೂತನ ಮಂತ್ರ",
        titleSa: title || "नूतन मन्त्रः",
        titleEn: title || "Custom Mantra",
        authorOrSourceKn: "ಹೊಸ ಮಂತ್ರ ಸೇರ್ಪಡೆ",
        authorOrSourceEn: "User Added Mantra",
        stanzas: buildStanzas(sourceText, resolvedKn, resolvedEn),
        kannadaText: sourceText,
        meaningKn: resolvedKn,
        meaningEn: resolvedEn,
        meaningHi: meaningText || "इस पावन मंत्र का भावार्थ एवं महत्त्व।",
        benefitsKn: benefitsText || "ನಿತ್ಯ ಪಠಣದಿಂದ ಶುಭ ಫಲ.",
        benefitsEn: benefitsText || "Auspicious blessings from daily recitation.",
        chantCountRecommendation: chantCount,
        customAudioUrl: customAudioPath.trim() || undefined,
      };
      onAddMantra(fallbackMantra);
      onClose();
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-[#FBF8F3] dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-xl my-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-medium text-[#9A3412] dark:text-amber-400">
              ಹೊಸ ಮಂತ್ರ ಟ್ಯಾಬ್ ಸೇರಿಸಿ · Automatic Multi-Language Translator
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              Add New Mantra Heading Tab & Auto-Translate
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleAutoTranslateAndSave} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                ಮಂತ್ರದ ಹೆಡಿಂಗ್ ಟ್ಯಾಬ್ ಹೆಸರು / Mantra Heading Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ಉದಾ: ಶ್ರೀ ವಿಷ್ಣು ಶಾಂತಾಕಾರಂ ಸ್ತೋತ್ರಂ"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                ದೇವತಾ ವಿಭಾಗ / Deity Picture & Sanctum *
              </label>
              <select
                value={deityCategory}
                onChange={(e) => setDeityCategory(e.target.value as DeityCategory)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
              >
                <option value="ganesha">ಶ್ರೀ ಮಹಾಗಣಪತಿ (Lord Ganesha)</option>
                <option value="shiva">ಶ್ರೀ ಪರಮೇಶ್ವರ / ಮೃತ್ಯುಂಜಯ (Lord Shiva)</option>
                <option value="devi">ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿ / ದುರ್ಗಾ ದೇವಿ (Goddess Devi)</option>
                <option value="saraswati_lakshmi">ಶ್ರೀ ಗಾಯತ್ರಿ / ಸರಸ್ವತಿ / ಲಕ್ಷ್ಮೀ (Saraswati & Lakshmi)</option>
                <option value="dattatreya_hanuman">ಶ್ರೀ ದತ್ತಾತ್ರೇಯ / ಹನುಮಾನ್ / ನವಗ್ರಹ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                ನಿರ್ದಿಷ್ಟ ದೇವತೆಯ ಹೆಸರು / Specific Deity Name (Optional)
              </label>
              <input
                type="text"
                value={deitySpecificName}
                onChange={(e) => setDeitySpecificName(e.target.value)}
                placeholder="ಉದಾ: ಶ್ರೀ ಲಕ್ಷ್ಮೀ ನರಸಿಂಹ ಸ್ವಾಮಿ"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                ಜಪ ಸಂಖ್ಯೆ / Recommended Japa
              </label>
              <input
                type="number"
                min={1}
                max={1008}
                value={chantCount}
                onChange={(e) => setChantCount(Number(e.target.value) || 3)}
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              ಮಂತ್ರದ ಸಾಲುಗಳು (ಪ್ರತಿ ಶ್ಲೋಕವನ್ನು ಖಾಲಿ ಸಾಲಿನಿಂದ ಬೇರ್ಪಡಿಸಿ) / Mantra Stanzas *
            </label>
            <textarea
              rows={5}
              required
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="ಮಂತ್ರವನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ... ಪ್ರೋಗ್ರಾಂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕನ್ನಡ, ಸಂಸ್ಕೃತ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್, ತೆಲುಗು, ತಮಿಳು, ಮಲಯಾಳಂ ಭಾಷೆಗಳಿಗೆ ಅನುವಾದಿಸುತ್ತದೆ."
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              ಮಂತ್ರದ ಅರ್ಥ / Meaning (ಖಾಲಿ ಬಿಟ್ಟರೆ AI ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚಿಸುತ್ತದೆ)
            </label>
            <textarea
              rows={3}
              value={meaningText}
              onChange={(e) => setMeaningText(e.target.value)}
              placeholder="ಮಂತ್ರದ ಭಾವಾರ್ಥ (ಐಚ್ಛಿಕ — ಖಾಲಿ ಬಿಟ್ಟರೂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅರ್ಥ ರಚನೆಯಾಗುತ್ತದೆ)..."
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              <FolderOpen className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>ವೆಬ್‌ಸೈಟ್ ಫೋಲ್ಡರ್ ಆಡಿಯೋ ಪಾತ್ / Website Folder Audio Path (Optional)</span>
            </label>
            <input
              type="text"
              value={customAudioPath}
              onChange={(e) => setCustomAudioPath(e.target.value)}
              placeholder="ಉದಾ: audio/my-mantra.mp3 ಅಥವಾ /audio/chant.wav"
              className="w-full px-3.5 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200 dark:border-stone-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              ರದ್ದುಮಾಡಿ (Cancel)
            </button>
            <button
              type="submit"
              disabled={isTranslating}
              className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>ಎಲ್ಲಾ ಭಾಷೆಗಳಿಗೆ ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ... (Auto-Translating...)</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <PlusCircle className="w-4 h-4" />
                  <span>ಮಂತ್ರ ಸೇರಿಸಿ ಮತ್ತು ಭಾಷಾಂತರಿಸಿ (Auto-Translate & Add)</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
