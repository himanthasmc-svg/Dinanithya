import React, { useState, useMemo } from "react";
import {
  Sunrise,
  Sun,
  Sunset,
  Moon,
  CheckCircle2,
  Circle,
  Play,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { MantraItem } from "../data/mantrasData";
import { resolveMantraDeityImage } from "./StanzaVisualCard";

export type RitualPeriodId = "morning" | "midday" | "evening" | "night";

export interface RitualGroup {
  id: RitualPeriodId;
  titleKn: string;
  titleEn: string;
  timeRange: string;
  subtitleKn: string;
  subtitleEn: string;
  mantraOrderNumbers: number[];
  accentBg: string;
}

export const DAILY_RITUAL_GROUPS: RitualGroup[] = [
  {
    id: "morning",
    titleKn: "೧. ಪ್ರಾತಃಕಾಲ ಸುಪ್ರಭಾತ ವಿಧಿ (Suprabhatam)",
    titleEn: "Morning Suprabhatam & Pratah Smarana",
    timeRange: "5:30 AM – 9:30 AM",
    subtitleKn:
      "ಸಂಕಲ್ಪ ಮಂತ್ರ (#0), ಪ್ರಾತಃಸ್ಮರಣೆ, ಗಣಪತಿ ಸ್ತೋತ್ರ, ನ್ಯಾಸ, ಗಾಯತ್ರೀ ಮಂತ್ರ, ತ್ರೈಯಂಬಕ, ಲಕ್ಷ್ಮೀ ಗಾಯತ್ರಿ, ಅನ್ನಪೂರ್ಣೇಶ್ವರಿ ಮತ್ತು ಸರಸ್ವತಿ ವಂದನೆ",
    subtitleEn:
      "Sankalpa (#0) + Essential morning awakening prayers: Ganesha, Gayatri, Tryambaka & Saraswati",
    mantraOrderNumbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    accentBg: "from-amber-700 to-[#9A3412]",
  },
  {
    id: "midday",
    titleKn: "೨. ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜಾ ಮತ್ತು ನೈವೇದ್ಯ (Madhyahna Puja)",
    titleEn: "Midday Stotra, Ashta Lakshmi, Gouri & Naivedya Ritual",
    timeRange: "9:30 AM – 1:30 PM",
    subtitleKn:
      "ಲಿಂಗಾಷ್ಟಕಮ್, ಮೃತ್ಯುಂಜಯ, ನವದುರ್ಗಾ, ಪಂಚಬ್ರಹ್ಮ, ಅಯಿಗಿರಿ ನಂದಿನಿ, ಅಷ್ಟಲಕ್ಷ್ಮೀ, ಮಹಾಲಕ್ಷ್ಮ್ಯಷ್ಟಕಂ, ಸ್ವರ್ಣಗೌರೀ ಮತ್ತು ನೈವೇದ್ಯ ಮಂತ್ರಗಳು",
    subtitleEn:
      "Lingashtakam, Mrityunjaya, Navadurga, Pancha Brahma, Ayigiri Nandini, Ashta Lakshmi, Mahalakshmi & Naivedya",
    mantraOrderNumbers: [17, 19, 23, 26, 28, 29, 30, 31, 44],
    accentBg: "from-[#9A3412] to-red-900",
  },
  {
    id: "evening",
    titleKn: "೩. ಸಾಯಂಕಾಲ ಸಂಧ್ಯಾವಂದನೆ ಮತ್ತು ಮಂಗಳಾರತಿ (Sandhyavandanam)",
    titleEn: "Evening Sandhyavandanam, Dasha Mahavidya & Mangalarati",
    timeRange: "5:30 PM – 8:30 PM",
    subtitleKn:
      "ಅಷ್ಟಾದಶ ಶಕ್ತಿಪೀಠ, ದಶ ಮಹಾವಿದ್ಯಾ, ದ್ವಾತ್ರಿಂಶನ್ನಾಮಾವಳಿ, ಅಷ್ಟಭೈರವ, ಯಂತ್ರೋದ್ಧಾರಕ ಹನುಮತ್, ನವಗ್ರಹ ಮತ್ತು ಮಂಗಳಾರತಿ",
    subtitleEn:
      "Shaktipeetha, Dasha Mahavidya, Durga 32 Names, Ashtabhairava, Hanumat, Navagraha & Mangalarati",
    mantraOrderNumbers: [32, 33, 34, 35, 36, 37, 45, 47, 52],
    accentBg: "from-orange-800 to-stone-900",
  },
  {
    id: "night",
    titleKn: "೪. ರಾತ್ರಿ ಜಪ ಮಂತ್ರಗಳು ಮತ್ತು ಕ್ಷಮಾಪಣಾ ಪಠಣ (Japa & Ratri Kshamapana)",
    titleEn: "Night 11 Japa Mantras & Devyaparadha Forgiveness Prayers",
    timeRange: "8:30 PM – 10:30 PM",
    subtitleKn:
      "ದತ್ತಮಾಲಾ ಮಂತ್ರ, ನವಾರ್ಣವ ಸಿದ್ಧ ಕುಂಜಿಕಾ, ದೇವ್ಯಪರಾಧ ಕ್ಷಮಾಪಣಾ ಸ್ತೋತ್ರ ಮತ್ತು ೧೧ ನಿತ್ಯ ಜಪ ಮಂತ್ರಗಳು",
    subtitleEn:
      "Dattamala, Siddha Kunjika, Devyaparadha Kshamapana Stotram & the 11 Sacred Japa Mantras",
    mantraOrderNumbers: [53, 54, 55, 56, 57],
    accentBg: "from-indigo-950 to-stone-950",
  },
];

interface DailyPujaRitualSectionProps {
  mantras: MantraItem[];
  activeMantraId: string;
  onSelectMantra: (mantraId: string) => void;
  getMantraTitle: (mantra: MantraItem) => string;
  completedRitualMantras: Record<string, boolean>;
  onToggleRitualMantraComplete: (mantra: MantraItem) => void;
  onResetRitualProgress: () => void;
}

export const DailyPujaRitualSection: React.FC<DailyPujaRitualSectionProps> = ({
  mantras,
  activeMantraId,
  onSelectMantra,
  getMantraTitle,
  completedRitualMantras,
  onToggleRitualMantraComplete,
  onResetRitualProgress,
}) => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<RitualPeriodId>("morning");
  const [autoAdvance, setAutoAdvance] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("nityapathana_ritual_auto_advance_v1");
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });
  const [autoAdvanceNotice, setAutoAdvanceNotice] = useState<string>("");

  const handleToggleAutoAdvance = () => {
    setAutoAdvance((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("nityapathana_ritual_auto_advance_v1", String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const currentGroup =
    DAILY_RITUAL_GROUPS.find((g) => g.id === selectedPeriod) ||
    DAILY_RITUAL_GROUPS[0];

  const groupMantras = useMemo(() => {
    const byOrder = new Map<number, MantraItem>();
    mantras.forEach((m) => byOrder.set(m.orderNumber, m));
    return currentGroup.mantraOrderNumbers
      .map((num) => byOrder.get(num))
      .filter((m): m is MantraItem => !!m);
  }, [mantras, currentGroup]);

  const allRitualSequence = useMemo(() => {
    const byOrder = new Map<number, MantraItem>();
    mantras.forEach((m) => byOrder.set(m.orderNumber, m));
    const list: { periodId: RitualPeriodId; mantra: MantraItem }[] = [];
    DAILY_RITUAL_GROUPS.forEach((grp) => {
      grp.mantraOrderNumbers.forEach((num) => {
        const item = byOrder.get(num);
        if (item) {
          list.push({ periodId: grp.id, mantra: item });
        }
      });
    });
    return list;
  }, [mantras]);

  const handleMarkMantraAndAutoAdvance = (mantra: MantraItem) => {
    const wasCompleted = !!completedRitualMantras[mantra.id];
    onToggleRitualMantraComplete(mantra);

    // When marking a ritual mantra as complete and Auto-Advance is enabled, automatically switch the active mantra tab in the main view
    if (!wasCompleted && autoAdvance) {
      // First look for the next uncompleted mantra in the current group after this mantra
      const idxInGroup = groupMantras.findIndex((m) => m.id === mantra.id);
      const nextInGroup =
        groupMantras
          .slice(idxInGroup + 1)
          .find((m) => m.id !== mantra.id && !completedRitualMantras[m.id]) ||
        groupMantras
          .slice(0, idxInGroup)
          .find((m) => m.id !== mantra.id && !completedRitualMantras[m.id]);

      if (nextInGroup) {
        onSelectMantra(nextInGroup.id);
        setAutoAdvanceNotice(
          `ಸ್ವಯಂ ಮುಂದಿನ ಮಂತ್ರಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ: #${nextInGroup.orderNumber} ${nextInGroup.titleKn} (Auto-advanced to #${nextInGroup.orderNumber})`
        );
      } else {
        // Look across all ritual groups for the next uncompleted mantra
        const globalIdx = allRitualSequence.findIndex(
          (entry) =>
            entry.periodId === selectedPeriod && entry.mantra.id === mantra.id
        );
        const afterGlobal =
          globalIdx >= 0 ? allRitualSequence.slice(globalIdx + 1) : allRitualSequence;
        const beforeGlobal =
          globalIdx >= 0 ? allRitualSequence.slice(0, globalIdx) : [];
        const nextGlobal =
          afterGlobal.find(
            (entry) =>
              entry.mantra.id !== mantra.id &&
              !completedRitualMantras[entry.mantra.id]
          ) ||
          beforeGlobal.find(
            (entry) =>
              entry.mantra.id !== mantra.id &&
              !completedRitualMantras[entry.mantra.id]
          );

        if (nextGlobal) {
          if (nextGlobal.periodId !== selectedPeriod) {
            setSelectedPeriod(nextGlobal.periodId);
          }
          onSelectMantra(nextGlobal.mantra.id);
          setAutoAdvanceNotice(
            `ಮುಂದಿನ ಕಾಲದ ಮಂತ್ರಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ: #${nextGlobal.mantra.orderNumber} ${nextGlobal.mantra.titleKn}`
          );
        } else {
          setAutoAdvanceNotice(
            "ಇಂದಿನ ಎಲ್ಲಾ ನಿತ್ಯ ಪೂಜಾ ಮಂತ್ರಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ! (All Daily Ritual Mantras Completed)"
          );
        }
      }
    }
  };

  const completedInGroupCount = groupMantras.filter(
    (m) => !!completedRitualMantras[m.id]
  ).length;

  const nextUnfinishedMantra = groupMantras.find(
    (m) => !completedRitualMantras[m.id]
  );

  const renderPeriodIcon = (id: RitualPeriodId) => {
    if (id === "morning") return <Sunrise className="w-4 h-4" />;
    if (id === "midday") return <Sun className="w-4 h-4" />;
    if (id === "evening") return <Sunset className="w-4 h-4" />;
    return <Moon className="w-4 h-4" />;
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ದೈನಂದಿನ ಪೂಜಾ ಕ್ರಮ · Daily Puja Ritual Workflow</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ಕಾಲಾನುಸಾರ ನಿತ್ಯ ಪೂಜಾ ವಿಧಿ (Suprabhatam · Madhyahna · Sandhyavandanam)
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            ಪ್ರತಿ ಕಾಲದ ಪೂಜಾ ಮಂತ್ರಗಳನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ಪಠಿಸಿ ಗುರುತಿಸಿ. ಪೂಜಾ ಸಂಕಲ್ಪ ರಚಕವು ಟ್ಯಾಬ್ #0 (ಸಂಕಲ್ಪ ಮಂತ್ರ) ನಲ್ಲಿ ಲಭ್ಯವಿದೆ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAutoAdvance}
            title="ಮಂತ್ರ ಪೂರ್ಣಗೊಂಡಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮುಂದಿನ ಮಂತ್ರದ ಟ್ಯಾಬ್‌ಗೆ ಬದಲಾಯಿಸಿ (Automatically switch active mantra tab when each ritual mantra is marked complete)"
            className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-1.5 cursor-pointer transition-all ${
              autoAdvance
                ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              ಸ್ವಯಂ ಮುಂದಿನ ಮಂತ್ರಕ್ಕೆ (Auto-Advance): {autoAdvance ? "ON" : "OFF"}
            </span>
          </button>
          {nextUnfinishedMantra && (
            <button
              type="button"
              onClick={() => onSelectMantra(nextUnfinishedMantra.id)}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>
                ಕ್ರಮವಾಗಿ ಪಠಣ ಮುಂದುವರಿಸಿ (#{nextUnfinishedMantra.orderNumber})
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setAutoAdvanceNotice("");
              onResetRitualProgress();
            }}
            className="px-3 py-2 text-xs font-medium rounded-xl border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 flex items-center gap-1 cursor-pointer"
            title="Reset today's ritual checkmarks"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ರೀಸೆಟ್</span>
          </button>
        </div>
      </div>

      {autoAdvanceNotice && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/40 text-emerald-900 dark:text-emerald-200 text-xs font-semibold flex items-center justify-between gap-2">
          <span>✓ {autoAdvanceNotice}</span>
          <button
            type="button"
            onClick={() => setAutoAdvanceNotice("")}
            className="text-[11px] underline hover:opacity-80 cursor-pointer"
          >
            ಮುಚ್ಚಿ (Dismiss)
          </button>
        </div>
      )}

      {/* 4 Time-of-Day Ritual Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {DAILY_RITUAL_GROUPS.map((grp, idx) => {
          const isSelected = grp.id === selectedPeriod;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedPeriod(grp.id)}
              className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                isSelected
                  ? "bg-[#9A3412] text-white border-[#9A3412] shadow-xs"
                  : "bg-[#FBF8F3] dark:bg-stone-800/70 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-[#9A3412]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                    isSelected
                      ? "text-amber-200"
                      : "text-[#9A3412] dark:text-amber-400"
                  }`}
                >
                  {renderPeriodIcon(grp.id)}
                  <span>{grp.timeRange}</span>
                </span>
              </div>
              <div>
                <div className="text-sm font-bold font-serif-sacred leading-snug">
                  {grp.titleKn}
                </div>
                <div
                  className={`text-[11px] truncate mt-0.5 ${
                    isSelected ? "text-stone-100/85" : "text-stone-500"
                  }`}
                >
                  {grp.titleEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Period Banner & Progress Bar */}
      <div className="p-4 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
            {currentGroup.titleKn} — {currentGroup.subtitleKn}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            {currentGroup.subtitleEn}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <div className="text-xs font-bold text-[#9A3412] dark:text-amber-400">
              ಪೂರ್ಣಗೊಂಡ ಮಂತ್ರಗಳು: {completedInGroupCount} / {groupMantras.length}
            </div>
            <div className="w-32 h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-[#9A3412] dark:bg-amber-400 transition-all"
                style={{
                  width: `${
                    groupMantras.length > 0
                      ? Math.round(
                          (completedInGroupCount / groupMantras.length) * 100
                        )
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Grouped Mantras Cards with Fully Visible Deity Thumbnails */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {groupMantras.map((mantra, index) => {
          const isCompleted = !!completedRitualMantras[mantra.id];
          const isActive = mantra.id === activeMantraId;
          const imgSrc = resolveMantraDeityImage(
            mantra.id,
            mantra.deityCategory,
            mantra.customImageUrl
          );

          return (
            <div
              key={mantra.id}
              className={`rounded-xl border transition-all overflow-hidden flex flex-col justify-between ${
                isActive
                  ? "border-[#9A3412] bg-[#FBF8F3] dark:bg-stone-800 ring-1 ring-[#9A3412]"
                  : isCompleted
                  ? "border-emerald-600/40 bg-emerald-50/30 dark:bg-emerald-950/20"
                  : "border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900"
              }`}
            >
              <div className="p-3.5 flex items-start gap-3">
                {/* Fully Visible Uncropped Deity Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-amber-500/40 bg-[#120D0A] p-1 shrink-0 flex items-center justify-center">
                  <img
                    src={imgSrc}
                    alt={mantra.titleEn}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-mono font-bold text-[#9A3412] dark:text-amber-400">
                      ಕ್ರಮ #{index + 1} · ಮಂತ್ರ #{mantra.orderNumber}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">
                      {mantra.chantCountRecommendation}x ಜಪ
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100 font-serif-sacred leading-snug">
                    {getMantraTitle(mantra)}
                  </h4>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                    {mantra.deitySpecificNameKn}
                  </p>
                </div>
              </div>

              <div className="px-3.5 py-2.5 bg-stone-50 dark:bg-stone-800/80 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectMantra(mantra.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center gap-1 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>ಈಗ ಪಠಿಸಿ (Chant)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMarkMantraAndAutoAdvance(mantra)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer border ${
                    isCompleted
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : "bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-emerald-600"
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>ಪೂರ್ಣ (Done)</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-3.5 h-3.5" />
                      <span>ಗುರುತಿಸಿ (Mark)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
