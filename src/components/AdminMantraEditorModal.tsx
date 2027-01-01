import React, { useEffect, useState } from "react";
import { X, Save, RotateCcw, Loader2, Check, Layers, BookOpen } from "lucide-react";
import type { MantraItem, MantraStanza } from "../data/mantrasData";
import {
  MAIN_CATEGORY_TABS,
  type MantraOverride,
  type TabAssignmentsMap,
  findMainTabsForMantra,
} from "../data/navigationTabs";

interface AdminMantraEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  mantra: MantraItem;
  hasOverride: boolean;
  tabAssignments: TabAssignmentsMap;
  onSaveOverride: (
    mantraId: string,
    override: MantraOverride | null
  ) => Promise<{ ok: boolean; error?: string }>;
  onSaveTabAssignments: (
    nextAssignments: TabAssignmentsMap
  ) => Promise<{ ok: boolean; error?: string }>;
}

export const AdminMantraEditorModal: React.FC<AdminMantraEditorModalProps> = ({
  isOpen,
  onClose,
  mantra,
  hasOverride,
  tabAssignments,
  onSaveOverride,
  onSaveTabAssignments,
}) => {
  const [activeSection, setActiveSection] = useState<"meta" | "stanzas" | "tabs">("meta");
  const [titleKn, setTitleKn] = useState("");
  const [titleSa, setTitleSa] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [deitySpecificNameKn, setDeitySpecificNameKn] = useState("");
  const [deitySpecificNameEn, setDeitySpecificNameEn] = useState("");
  const [meaningKn, setMeaningKn] = useState("");
  const [meaningEn, setMeaningEn] = useState("");
  const [meaningHi, setMeaningHi] = useState("");
  const [benefitsKn, setBenefitsKn] = useState("");
  const [benefitsEn, setBenefitsEn] = useState("");
  const [chantCount, setChantCount] = useState(1);
  const [stanzasDraft, setStanzasDraft] = useState<MantraStanza[]>([]);
  const [selectedTabIds, setSelectedTabIds] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setTitleKn(mantra.titleKn || "");
    setTitleSa(mantra.titleSa || "");
    setTitleEn(mantra.titleEn || "");
    setDeitySpecificNameKn(mantra.deitySpecificNameKn || "");
    setDeitySpecificNameEn(mantra.deitySpecificNameEn || "");
    setMeaningKn(mantra.meaningKn || "");
    setMeaningEn(mantra.meaningEn || "");
    setMeaningHi(mantra.meaningHi || "");
    setBenefitsKn(mantra.benefitsKn || "");
    setBenefitsEn(mantra.benefitsEn || "");
    setChantCount(mantra.chantCountRecommendation || 1);
    const initialStanzas =
      mantra.stanzas && mantra.stanzas.length > 0
        ? mantra.stanzas.map((s) => ({ ...s }))
        : mantra.kannadaText
            .split(/\n\s*\n/)
            .map((b) => b.trim())
            .filter(Boolean)
            .map((b) => ({
              verseKn: b,
              meaningKn: mantra.meaningKn || "",
              meaningEn: mantra.meaningEn || "",
              meaningHi: mantra.meaningHi || "",
            }));
    setStanzasDraft(initialStanzas);
    setSelectedTabIds(findMainTabsForMantra(mantra.id, tabAssignments));
    setStatusMsg("");
    setErrorMsg("");
  }, [isOpen, mantra, tabAssignments]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateStanzaField = (
    idx: number,
    field: keyof MantraStanza,
    value: string
  ) => {
    setStanzasDraft((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s))
    );
  };

  const toggleMainTab = (tabId: string) => {
    setSelectedTabIds((prev) =>
      prev.includes(tabId) ? prev.filter((t) => t !== tabId) : [...prev, tabId]
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    setErrorMsg("");
    setStatusMsg("");
    try {
      const overridePayload: MantraOverride = {
        titleKn: titleKn.trim() || mantra.titleKn,
        titleSa: titleSa.trim(),
        titleEn: titleEn.trim() || mantra.titleEn,
        deitySpecificNameKn: deitySpecificNameKn.trim(),
        deitySpecificNameEn: deitySpecificNameEn.trim(),
        meaningKn,
        meaningEn,
        meaningHi,
        benefitsKn,
        benefitsEn,
        chantCountRecommendation: Math.max(1, Math.round(Number(chantCount) || 1)),
        stanzas: stanzasDraft,
        kannadaText: stanzasDraft.map((s) => s.verseKn.trim()).join("\n\n"),
        updatedAt: new Date().toISOString(),
      };

      const res1 = await onSaveOverride(mantra.id, overridePayload);
      if (!res1.ok) {
        setErrorMsg(res1.error || "Failed to save mantra edits.");
        return;
      }

      // Compute updated tab assignments for this mantra
      const nextAssignments: TabAssignmentsMap = {};
      for (const tab of MAIN_CATEGORY_TABS) {
        const cur = Array.isArray(tabAssignments[tab.id])
          ? [...tabAssignments[tab.id]]
          : [];
        const wants = selectedTabIds.includes(tab.id);
        const has = cur.includes(mantra.id);
        if (wants && !has) {
          cur.push(mantra.id);
        } else if (!wants && has) {
          const filtered = cur.filter((id) => id !== mantra.id);
          nextAssignments[tab.id] = filtered;
          continue;
        }
        nextAssignments[tab.id] = cur;
      }

      const res2 = await onSaveTabAssignments(nextAssignments);
      if (!res2.ok) {
        setErrorMsg(res2.error || "Saved mantra text, but failed to update tab assignments.");
        return;
      }

      setStatusMsg("ಬದಲಾವಣೆಗಳು ಉಳಿಸಲ್ಪಟ್ಟಿವೆ / Saved successfully.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    setIsSaving(true);
    setErrorMsg("");
    setStatusMsg("");
    try {
      const res = await onSaveOverride(mantra.id, null);
      if (!res.ok) {
        setErrorMsg(res.error || "Failed to restore built-in source text.");
        return;
      }
      setStatusMsg("ಮೂಲ ಪಠ್ಯ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ / Built-in source text restored.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin Mantra & Tab Editor"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#FAF6EE] dark:bg-stone-900 border border-[#D8CBB3] dark:border-stone-700 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
      >
        <div className="px-4 sm:px-6 py-3.5 bg-[#1C1410] text-amber-100 border-b border-amber-500/30 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold font-serif-sacred truncate">
              Admin Editor · {mantra.titleKn}
            </h2>
            <p className="text-[11px] text-amber-300/80">
              Changes persist for all visitors and sync across shared tabs (such as #30).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-200 hover:bg-white/10 cursor-pointer shrink-0"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-4 sm:px-6 pt-3 pb-0 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveSection("meta")}
            className={`px-3 py-2 text-xs font-semibold rounded-t-lg border border-b-0 cursor-pointer transition-colors ${
              activeSection === "meta"
                ? "bg-[#FAF6EE] dark:bg-stone-900 text-[#9A3412] dark:text-amber-300 border-stone-300 dark:border-stone-700"
                : "bg-transparent text-stone-600 dark:text-stone-400 border-transparent hover:text-stone-900"
            }`}
          >
            Title & Overall Meaning
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("stanzas")}
            className={`px-3 py-2 text-xs font-semibold rounded-t-lg border border-b-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
              activeSection === "stanzas"
                ? "bg-[#FAF6EE] dark:bg-stone-900 text-[#9A3412] dark:text-amber-300 border-stone-300 dark:border-stone-700"
                : "bg-transparent text-stone-600 dark:text-stone-400 border-transparent hover:text-stone-900"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Stanzas & Verse Meanings ({stanzasDraft.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("tabs")}
            className={`px-3 py-2 text-xs font-semibold rounded-t-lg border border-b-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
              activeSection === "tabs"
                ? "bg-[#FAF6EE] dark:bg-stone-900 text-[#9A3412] dark:text-amber-300 border-stone-300 dark:border-stone-700"
                : "bg-transparent text-stone-600 dark:text-stone-400 border-transparent hover:text-stone-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Main Tab Assignments ({selectedTabIds.length})</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm">
          {activeSection === "meta" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Title (Kannada)
                  </label>
                  <input
                    value={titleKn}
                    onChange={(e) => setTitleKn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Title (English)
                  </label>
                  <input
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Title (Devanagari / Sanskrit)
                  </label>
                  <input
                    value={titleSa}
                    onChange={(e) => setTitleSa(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Recommended Chants
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={chantCount}
                    onChange={(e) => setChantCount(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Deity Subtitle (Kannada)
                  </label>
                  <input
                    value={deitySpecificNameKn}
                    onChange={(e) => setDeitySpecificNameKn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Deity Subtitle (English)
                  </label>
                  <input
                    value={deitySpecificNameEn}
                    onChange={(e) => setDeitySpecificNameEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Overall Meaning (Kannada)
                </label>
                <textarea
                  rows={3}
                  value={meaningKn}
                  onChange={(e) => setMeaningKn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Overall Meaning (English)
                  </label>
                  <textarea
                    rows={3}
                    value={meaningEn}
                    onChange={(e) => setMeaningEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Overall Meaning (Hindi / Devanagari)
                  </label>
                  <textarea
                    rows={3}
                    value={meaningHi}
                    onChange={(e) => setMeaningHi(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Benefits / Phalashruti (Kannada)
                  </label>
                  <textarea
                    rows={2}
                    value={benefitsKn}
                    onChange={(e) => setBenefitsKn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Benefits / Phalashruti (English)
                  </label>
                  <textarea
                    rows={2}
                    value={benefitsEn}
                    onChange={(e) => setBenefitsEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === "stanzas" && (
            <div className="space-y-4">
              {stanzasDraft.map((st, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800/70 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#9A3412] dark:text-amber-400">
                      Stanza #{idx + 1}
                    </span>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-0.5">
                      Optional Verse Heading / Marking
                    </label>
                    <input
                      value={st.headingKn || ""}
                      onChange={(e) =>
                        updateStanzaField(idx, "headingKn", e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-0.5">
                      Verse Text (Source Script — automatically transliterated to all languages)
                    </label>
                    <textarea
                      rows={3}
                      value={st.verseKn}
                      onChange={(e) =>
                        updateStanzaField(idx, "verseKn", e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-0.5">
                        Meaning (Kannada)
                      </label>
                      <textarea
                        rows={2}
                        value={st.meaningKn}
                        onChange={(e) =>
                          updateStanzaField(idx, "meaningKn", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-0.5">
                        Meaning (English)
                      </label>
                      <textarea
                        rows={2}
                        value={st.meaningEn}
                        onChange={(e) =>
                          updateStanzaField(idx, "meaningEn", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF6EE] dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "tabs" && (
            <div className="space-y-3">
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Choose which Main Category Tabs display this mantra as a Sub-Tab. Selecting multiple tabs shares this single mantra record across all checked tabs so edits and images stay synchronized automatically.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MAIN_CATEGORY_TABS.map((tab) => {
                  const checked = selectedTabIds.includes(tab.id);
                  return (
                    <label
                      key={tab.id}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? "bg-[#9A3412]/10 dark:bg-amber-500/15 border-[#9A3412] dark:border-amber-500"
                          : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 hover:border-stone-400"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleMainTab(tab.id)}
                        className="mt-0.5 accent-[#9A3412]"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-stone-900 dark:text-stone-100">
                          {tab.labelEn}
                        </span>
                        <span className="block text-[11px] text-stone-600 dark:text-stone-400">
                          {tab.labelKn}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {selectedTabIds.length === 0 && (
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-xs text-amber-900 dark:text-amber-200">
                  This mantra is currently unassigned to any Main Tab. It will remain safely accessible in the #00–#59 dropdown until assigned.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3 bg-white dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {hasOverride && (
              <button
                type="button"
                disabled={isSaving}
                onClick={handleReset}
                className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Original</span>
              </button>
            )}
            {statusMsg && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                {statusMsg}
              </span>
            )}
            {errorMsg && (
              <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                {errorMsg}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
