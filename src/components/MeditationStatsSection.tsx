import React from "react";
import {
  Flame,
  Clock,
  Sparkles,
  Plus,
  Play,
  Pause,
  RotateCcw,
  Award,
  BarChart3,
} from "lucide-react";
import { DeityCategory, DEITY_VISUALS } from "../data/mantrasData";

export interface DailyStatEntry {
  dateStr: string; // YYYY-MM-DD
  labelKn: string;
  chants: number;
  minutes: number;
}

export interface MeditationStatsData {
  totalChants: number;
  totalSeconds: number;
  streakDays: number;
  lastChantDate: string;
  byDeity: Record<DeityCategory, number>;
  dailyHistory: DailyStatEntry[];
}

interface MeditationStatsSectionProps {
  stats: MeditationStatsData;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onLogChants: (count: number, deityCategory?: DeityCategory) => void;
  onAddManualMinutes: (mins: number) => void;
  onResetStats: () => void;
  activeDeityCategory: DeityCategory;
}

export const MeditationStatsSection: React.FC<MeditationStatsSectionProps> = ({
  stats,
  isTimerRunning,
  onToggleTimer,
  onLogChants,
  onAddManualMinutes,
  onResetStats,
  activeDeityCategory,
}) => {
  const totalMinutes = Math.floor(stats.totalSeconds / 60);
  const remSeconds = stats.totalSeconds % 60;

  const todayEntry =
    stats.dailyHistory[stats.dailyHistory.length - 1] || {
      chants: 0,
      minutes: 0,
    };

  const maxDailyChants = Math.max(
    20,
    ...stats.dailyHistory.map((d) => d.chants)
  );
  const maxDailyMinutes = Math.max(
    15,
    ...stats.dailyHistory.map((d) => d.minutes)
  );

  const totalDeityChants = Math.max(
    1,
    Object.values(stats.byDeity).reduce((acc, v) => acc + v, 0)
  );

  const deityRows: {
    id: DeityCategory;
    labelKn: string;
    labelEn: string;
    color: string;
  }[] = [
    {
      id: "ganesha",
      labelKn: "ಶ್ರೀ ಮಹಾಗಣಪತಿ",
      labelEn: "Ganesha",
      color: "#D97706",
    },
    {
      id: "shiva",
      labelKn: "ಶ್ರೀ ಸದಾಶಿವ / ಪಂಚಬ್ರಹ್ಮ",
      labelEn: "Shiva",
      color: "#9A3412",
    },
    {
      id: "devi",
      labelKn: "ಶ್ರೀ ಚಾಮುಂಡೇಶ್ವರಿ / ದುರ್ಗಾ",
      labelEn: "Devi / Durga",
      color: "#DC2626",
    },
    {
      id: "saraswati_lakshmi",
      labelKn: "ಶ್ರೀ ಗಾಯತ್ರಿ / ಸರಸ್ವತಿ",
      labelEn: "Gayatri / Saraswati",
      color: "#0284C7",
    },
    {
      id: "dattatreya_hanuman",
      labelKn: "ಶ್ರೀ ದತ್ತಾತ್ರೇಯ / ನವಗ್ರಹ",
      labelEn: "Dattatreya / Navagraha",
      color: "#059669",
    },
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 sm:p-6 space-y-6 shadow-xs">
      {/* Header & Quick Log Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-amber-400">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>ಧ್ಯಾನ ಮತ್ತು ಜಪ ಅಂಕಿಅಂಶಗಳು · Meditation Stats Dashboard</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 font-serif-sacred">
            ನಿಮ್ಮ ದೈನಂದಿನ ಮಂತ್ರ ಜಪ ಮತ್ತು ಧ್ಯಾನ ಸಮಯದ ಪ್ರಗತಿ ನಕ್ಷೆ
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            ಒಟ್ಟು ಪಠಿಸಿದ ಮಂತ್ರಗಳ ಸಂಖ್ಯೆ, ಧ್ಯಾನ ಸಮಯ ಮತ್ತು ಕಳೆದ ೭ ದಿನಗಳ ಸಾಧನೆಯ ವಿವರ.
          </p>
        </div>

        {/* Live Session Timer & Quick Increment Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleTimer}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer border transition-colors ${
              isTimerRunning
                ? "bg-emerald-700 text-white border-emerald-700"
                : "bg-[#FBF8F3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700"
            }`}
          >
            {isTimerRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>ಧ್ಯಾನ ಸಮಯ ಚಾಲನೆಯಲ್ಲಿದೆ (Pause Timer)</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>ಧ್ಯಾನ ಟೈಮರ್ ಪ್ರಾರಂಭಿಸಿ (Start Timer)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onLogChants(1, activeDeityCategory)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+1 ಜಪ</span>
          </button>

          <button
            type="button"
            onClick={() => onLogChants(11, activeDeityCategory)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-[#9A3412] text-[#9A3412] dark:text-amber-400 hover:bg-[#9A3412] hover:text-white cursor-pointer"
          >
            +11 ಜಪ
          </button>

          <button
            type="button"
            onClick={() => onLogChants(108, activeDeityCategory)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-amber-600 text-amber-800 dark:text-amber-300 hover:bg-amber-600 hover:text-white cursor-pointer"
          >
            +108 ಜಪಮಾಲಾ
          </button>

          <button
            type="button"
            onClick={() => onAddManualMinutes(5)}
            className="px-3 py-2 rounded-xl text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
          >
            +5 ನಿಮಿಷ (Mins)
          </button>

          <button
            type="button"
            onClick={onResetStats}
            className="p-2 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
            title="Reset Meditation Stats"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-1">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>ಒಟ್ಟು ಮಂತ್ರ ಜಪ · Total Chanted</span>
            <Sparkles className="w-4 h-4 text-[#9A3412] dark:text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100">
            {stats.totalChants.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#9A3412] dark:text-amber-400 font-medium">
            ಇಂದು: {todayEntry.chants} ಬಾರಿ ಪಠಿಸಲಾಗಿದೆ
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-1">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>ಒಟ್ಟು ಧ್ಯಾನ ಸಮಯ · Time Spent</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100">
            {totalMinutes}m {String(remSeconds).padStart(2, "0")}s
          </div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
            ಇಂದು: {todayEntry.minutes} ನಿಮಿಷ ಧ್ಯಾನ
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-1">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>ನಿತ್ಯ ಪಠಣ ಸರಣಿ · Daily Streak</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100">
            {stats.streakDays} ದಿನಗಳು
          </div>
          <div className="text-[11px] text-orange-700 dark:text-orange-400 font-medium">
            ನಿರಂತರ ಪೂಜಾ ಸಾಧನೆ (Active Streak)
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-1">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>ಜಪಮಾಲಾ ಆವರ್ತಿ · Malas (108x)</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100">
            {(stats.totalChants / 108).toFixed(1)}
          </div>
          <div className="text-[11px] text-stone-500 dark:text-stone-400">
            ೧೦೮ ಜಪ = ೧ ಪೂರ್ಣ ಜಪಮಾಲೆ
          </div>
        </div>
      </div>

      {/* Visual Charts Grid: 7-Day Progress Chart + Deity Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chart 1: 7-Day Chanting & Meditation Time Bar Chart (7 cols) */}
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                ೭-ದಿನಗಳ ಜಪ ಮತ್ತು ಧ್ಯಾನ ಸಮಯ ನಕ್ಷೆ · 7-Day Chanting & Time Chart
              </h3>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                ಪ್ರತಿದಿನ ಪಠಿಸಿದ ಮಂತ್ರಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಸಮಯ (ನಿಮಿಷಗಳಲ್ಲಿ)
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#9A3412]" />
                <span>ಮಂತ್ರ ಜಪ (Chants)</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
                <span>ಸಮಯ (Minutes)</span>
              </span>
            </div>
          </div>

          {/* Interactive SVG + Flex Bar Chart */}
          <div className="h-44 pt-4 pb-1 px-2 grid grid-cols-7 gap-2 items-end border-b border-stone-300 dark:border-stone-700">
            {stats.dailyHistory.map((day) => {
              const chantHeightPct = Math.max(
                8,
                Math.min(100, Math.round((day.chants / maxDailyChants) * 100))
              );
              const minHeightPct = Math.max(
                6,
                Math.min(100, Math.round((day.minutes / maxDailyMinutes) * 100))
              );

              return (
                <div
                  key={day.dateStr}
                  className="h-full flex flex-col items-center justify-end gap-1.5 group"
                >
                  <div className="text-[10px] font-mono text-stone-600 dark:text-stone-300 font-semibold">
                    {day.chants}
                  </div>
                  <div className="w-full h-32 flex items-end justify-center gap-1">
                    <div
                      className="w-3.5 sm:w-4 rounded-t bg-[#9A3412] dark:bg-amber-600 transition-all"
                      style={{ height: `${chantHeightPct}%` }}
                      title={`${day.labelKn}: ${day.chants} Chants`}
                    />
                    <div
                      className="w-2.5 sm:w-3 rounded-t bg-amber-400 dark:bg-amber-300 transition-all"
                      style={{ height: `${minHeightPct}%` }}
                      title={`${day.labelKn}: ${day.minutes} Mins`}
                    />
                  </div>
                  <div className="text-[10px] font-medium text-stone-600 dark:text-stone-400 truncate max-w-full">
                    {day.labelKn}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Chants by Deity Breakdown (5 cols) */}
        <div className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-[#FBF8F3] dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 flex flex-col justify-between space-y-3">
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              ದೇವತಾವಾರು ಜಪ ವಿಭಜನೆ · Chants by Deity
            </h3>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              ವಿವಿಧ ದೇವತಾ ಮಂತ್ರಗಳ ಪಠಣ ಅನುಪಾತ
            </p>
          </div>

          <div className="space-y-3">
            {deityRows.map((row) => {
              const count = stats.byDeity[row.id] || 0;
              const pct =
                stats.totalChants > 0
                  ? Math.round((count / totalDeityChants) * 100)
                  : 0;
              const deityVisual = DEITY_VISUALS[row.id];

              return (
                <div key={row.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={deityVisual.imageUrl}
                        alt={row.labelEn}
                        className="w-5 h-5 rounded-full object-contain bg-stone-900 border border-amber-500/40 shrink-0"
                      />
                      <span className="font-semibold text-stone-800 dark:text-stone-200 truncate">
                        {row.labelKn}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-stone-700 dark:text-stone-300 shrink-0">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.max(count > 0 ? 6 : 0, pct)}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
