import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Upload,
  Sparkles,
  Loader2,
  Bell,
  Repeat,
  FolderOpen,
  Check,
  Globe,
  Trash2,
  Link2,
} from "lucide-react";

interface SacredAudioPlayerProps {
  mantraId: string;
  orderNumber: number;
  mantraTitleKn: string;
  mantraTitleEn: string;
  chantText: string;
  recommendedCount: number;
  customAudioUrl?: string;
  customAudioFileName?: string;
  serverAudioFiles?: string[];
  onSavePermanentAudio: (
    mantraId: string,
    payload: { folderPath?: string; fileName?: string; base64DataUrl?: string }
  ) => Promise<void>;
  onIncrementMeditationChant?: (count: number) => void;
}

export const SacredAudioPlayer: React.FC<SacredAudioPlayerProps> = ({
  mantraId,
  orderNumber,
  mantraTitleKn,
  mantraTitleEn,
  chantText,
  recommendedCount,
  customAudioUrl,
  customAudioFileName,
  serverAudioFiles = [],
  onSavePermanentAudio,
  onIncrementMeditationChant,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGeneratingAiVoice, setIsGeneratingAiVoice] = useState(false);
  const [generatedWavUrl, setGeneratedWavUrl] = useState<string | null>(null);
  const [tanpuraActive, setTanpuraActive] = useState(false);
  const [loopEnabled, setLoopEnabled] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [japaCount, setJapaCount] = useState<number>(0);
  const [targetJapa, setTargetJapa] = useState<number>(recommendedCount || 3);
  const [progress, setProgress] = useState<number>(0);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Website Editor Folder & Permanent Audio Drawer State
  const [showFolderConfig, setShowFolderConfig] = useState<boolean>(false);
  const defaultSuggestedFolderPath = `audio/mantra-${String(orderNumber).padStart(2, "0")}.mp3`;
  const [folderPathInput, setFolderPathInput] = useState<string>(
    customAudioUrl && !customAudioUrl.startsWith("data:")
      ? customAudioUrl
      : defaultSuggestedFolderPath
  );
  const [isSavingPermanent, setIsSavingPermanent] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneOscsRef = useRef<OscillatorNode[]>([]);
  const droneGainRef = useRef<GainNode | null>(null);
  const speechActiveRef = useRef<boolean>(false);

  // Reset playback state when switching mantra tab
  useEffect(() => {
    stopAllPlayback();
    setGeneratedWavUrl(null);
    setProgress(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    setTargetJapa(recommendedCount || 3);
    setJapaCount(0);
    setStatusMessage("");
    setFolderPathInput(
      customAudioUrl && !customAudioUrl.startsWith("data:")
        ? customAudioUrl
        : `audio/mantra-${String(orderNumber).padStart(2, "0")}.mp3`
    );
  }, [mantraId, recommendedCount, orderNumber, customAudioUrl]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAllPlayback();
      stopTanpuraDrone();
    };
  }, []);

  const stopAllPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speechActiveRef.current = false;
    setIsPlaying(false);
  };

  // Ring authentic temple bell (Ghanta) using Web Audio API harmonics
  const playTempleBell = () => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const now = ctx.currentTime;
      const frequencies = [528, 1056, 1584, 2112];
      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);

        const initialGain = 0.18 / (idx + 1);
        gain.gain.setValueAtTime(initialGain, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8 - idx * 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.9);
      });
    } catch {
      // Ignore Web Audio restriction errors
    }
  };

  // Toggle continuous Tanpura / Shruti Drone (Sa - Pa - Sa in C# / D)
  const toggleTanpuraDrone = () => {
    if (tanpuraActive) {
      stopTanpuraDrone();
      setTanpuraActive(false);
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.05, ctx.currentTime);
      masterGain.connect(ctx.destination);
      droneGainRef.current = masterGain;

      const droneFreqs = [138.59, 207.65, 277.18];
      const oscs: OscillatorNode[] = [];

      droneFreqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        osc.type = i === 1 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(420, ctx.currentTime);

        osc.connect(filter);
        filter.connect(masterGain);
        osc.start();
        oscs.push(osc);
      });

      droneOscsRef.current = oscs;
      setTanpuraActive(true);
    } catch {
      setTanpuraActive(false);
    }
  };

  const stopTanpuraDrone = () => {
    droneOscsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    droneOscsRef.current = [];
    if (droneGainRef.current) {
      try {
        droneGainRef.current.disconnect();
      } catch {
        // ignore
      }
      droneGainRef.current = null;
    }
  };

  const startWebSpeechFallback = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatusMessage("Audio playback unavailable in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(chantText);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("kn")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("sa")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("hi")) ||
      null;

    if (!preferredVoice) {
      speechActiveRef.current = false;
      setIsPlaying(false);
      setStatusMessage("No Kannada/Sanskrit voice installed on this device — foreign voice playback is disabled.");
      return;
    }

    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
    utterance.rate = playbackRate * 0.9;
    utterance.pitch = 0.95;
    utterance.volume = isMuted ? 0 : 1;

    utterance.onboundary = (e: SpeechSynthesisEvent) => {
      if (chantText.length > 0) {
        setProgress(Math.min(98, Math.round((e.charIndex / chantText.length) * 100)));
      }
    };

    utterance.onend = () => {
      setProgress(100);
      setJapaCount((prev) => prev + 1);
      if (loopEnabled && speechActiveRef.current) {
        setTimeout(() => {
          if (speechActiveRef.current) {
            window.speechSynthesis.speak(utterance);
          }
        }, 600);
      } else {
        speechActiveRef.current = false;
        setIsPlaying(false);
      }
    };

    utterance.onerror = () => {
      speechActiveRef.current = false;
      setIsPlaying(false);
    };

    speechActiveRef.current = true;
    setIsPlaying(true);
    setProgress(12);
    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPause = async () => {
    if (isPlaying) {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      speechActiveRef.current = false;
      setIsPlaying(false);
      return;
    }

    const activeAudioSrc = customAudioUrl || generatedWavUrl;
    if (activeAudioSrc && audioRef.current) {
      if (audioRef.current.src !== new URL(activeAudioSrc, window.location.href).href) {
        audioRef.current.src = activeAudioSrc;
      }
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.muted = isMuted;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setStatusMessage(
          customAudioUrl
            ? `ವೆಬ್‌ಸೈಟ್ ಆಡಿಯೋ ಪ್ಲೇ ಆಗುತ್ತಿದೆ · Playing: ${customAudioFileName || customAudioUrl}`
            : "Playing HD Chant Audio"
        );
        return;
      } catch {
        setStatusMessage(
          customAudioUrl
            ? `ಆಡಿಯೋ ಫೈಲ್ (${customAudioUrl}) ಕಂಡುಬಂದಿಲ್ಲ — ಸ್ಥಳೀಯ ಧ್ವನಿ ಬಳಸಲಾಗುತ್ತಿದೆ`
            : ""
        );
      }
    }

    startWebSpeechFallback();
  };

  const handleGenerateAiChantAudio = async () => {
    if (isGeneratingAiVoice) return;
    stopAllPlayback();
    setIsGeneratingAiVoice(true);
    setStatusMessage("ಪಠಣ ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ... Generating Vedic recitation audio...");
    try {
      const response = await fetch("/api/gemini/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: chantText,
          voiceName: "Kore",
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.audioDataUrl) {
        throw new Error(data.error || "TTS unavailable");
      }
      setGeneratedWavUrl(data.audioDataUrl);
      setStatusMessage("ದಿವ್ಯ ಧ್ವನಿ ಸಿದ್ಧವಾಗಿದೆ · Studio Chant Audio Ready");
      if (audioRef.current) {
        audioRef.current.src = data.audioDataUrl;
        audioRef.current.playbackRate = playbackRate;
        audioRef.current.muted = isMuted;
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch {
      setStatusMessage("Using local devotional voice reader");
      startWebSpeechFallback();
    } finally {
      setIsGeneratingAiVoice(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSavingPermanent(true);
    setStatusMessage(`ಸರ್ವರ್ ಫೋಲ್ಡರ್‌ಗೆ ಆಡಿಯೋ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ (${file.name})...`);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        try {
          await onSavePermanentAudio(mantraId, {
            fileName: file.name,
            base64DataUrl: reader.result,
          });
          setStatusMessage(
            `ಆಡಿಯೋ (${file.name}) ಪೇಜ್‌ನಲ್ಲಿ ಕಾಯಂ ಆಗಿ ಉಳಿಸಲಾಗಿದೆ! ಎಲ್ಲಾ ವೀಕ್ಷಕರಿಗೂ ಲಭ್ಯವಿದೆ.`
          );
          setShowFolderConfig(false);
        } catch {
          setStatusMessage("ಆಡಿಯೋ ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ / Failed to upload audio.");
        } finally {
          setIsSavingPermanent(false);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveFolderPath = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPermanent(true);
    try {
      await onSavePermanentAudio(mantraId, {
        folderPath: folderPathInput.trim(),
      });
      setStatusMessage(
        folderPathInput.trim()
          ? `ವೆಬ್‌ಸೈಟ್ ಫೋಲ್ಡರ್ ಆಡಿಯೋ ಪಾತ್ (${folderPathInput.trim()}) ಎಲ್ಲಾ ವೀಕ್ಷಕರಿಗಾಗಿ ಕಾಯಂ ಆಗಿ ಉಳಿಸಲಾಗಿದೆ!`
          : "ಕಸ್ಟಮ್ ಆಡಿಯೋ ಪಾತ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ."
      );
      setShowFolderConfig(false);
    } catch {
      setStatusMessage("ಆಡಿಯೋ ಪಾತ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.");
    } finally {
      setIsSavingPermanent(false);
    }
  };

  const formatTime = (sec: number) => {
    if (!sec || !isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="bg-[#F4EFE6] dark:bg-stone-900/90 border border-stone-300/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 transition-colors space-y-4">
      <audio
        ref={audioRef}
        src={customAudioUrl || generatedWavUrl || undefined}
        preload="metadata"
        onLoadedMetadata={() => {
          if (audioRef.current && isFinite(audioRef.current.duration)) {
            setDurationSec(audioRef.current.duration);
          }
        }}
        onTimeUpdate={() => {
          if (audioRef.current && audioRef.current.duration) {
            setCurrentTimeSec(audioRef.current.currentTime);
            setProgress(
              Math.round((audioRef.current.currentTime / audioRef.current.duration) * 100)
            );
          }
        }}
        onEnded={() => {
          setProgress(100);
          setJapaCount((prev) => prev + 1);
          onIncrementMeditationChant?.(1);
          if (loopEnabled && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
          } else {
            setIsPlaying(false);
          }
        }}
      />

      {/* Row 1: Primary Play/Pause Button + Full-Width Mantra Audio Title & Progress Bar (Never Overlaps) */}
      <div className="flex items-center gap-4 w-full">
        <button
          type="button"
          onClick={handlePlayPause}
          aria-label={isPlaying ? "Pause Mantra Audio" : "Play Mantra Audio"}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95 cursor-pointer shadow-xs"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-600 dark:text-stone-400">
            <span className="font-bold text-[#9A3412] dark:text-amber-400">
              ಶ್ರವಣ ಮಂದಿರ · Sacred Audio Player
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-medium">{mantraTitleEn}</span>
            {customAudioUrl && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  <span>ಪೇಜ್ ಆಡಿಯೋ ಸಕ್ರಿಯ ({customAudioFileName || customAudioUrl})</span>
                </span>
              </>
            )}
          </div>

          <p className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
            {mantraTitleKn}
          </p>

          {/* Interactive Seek & Progress Bar */}
          <div className="pt-1 flex items-center gap-2.5">
            <div
              onClick={(e) => {
                if (!audioRef.current || !audioRef.current.duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                audioRef.current.currentTime = ratio * audioRef.current.duration;
                setProgress(Math.round(ratio * 100));
              }}
              className="flex-1 bg-stone-300/80 dark:bg-stone-800 h-2 rounded-full overflow-hidden cursor-pointer"
              title="Click to seek audio position"
            >
              <div
                className="bg-[#9A3412] dark:bg-amber-500 h-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-stone-400 shrink-0">
              {durationSec > 0
                ? `${formatTime(currentTimeSec)} / ${formatTime(durationSec)}`
                : `${progress}%`}
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Dedicated Audio Action Toolbar (Website Audio, AI Voice, Tanpura Drone, Bell, Speed, Loop, Mute) */}
      <div className="pt-3 border-t border-stone-300/60 dark:border-stone-800 flex flex-wrap items-center gap-2">
        {/* Website Editor Folder & Permanent Audio Setup Button */}
        <button
          type="button"
          onClick={() => setShowFolderConfig(!showFolderConfig)}
          className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
            showFolderConfig || customAudioUrl
              ? "bg-[#9A3412] text-white border-[#9A3412]"
              : "bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700 hover:border-[#9A3412]"
          }`}
          title="Add or Link Your Own Audio from Your Website Editor Folder (Remains Permanently for All Visitors)"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>
            {customAudioUrl
              ? "ಮಂತ್ರದ ಆಡಿಯೋ ಬದಲಿಸಿ (Website Audio)"
              : "+ ನನ್ನ ಆಡಿಯೋ ಸೇರಿಸಿ (Add Website Audio)"}
          </span>
        </button>

        {/* Studio AI Chant Voice Generator */}
        <button
          type="button"
          onClick={handleGenerateAiChantAudio}
          disabled={isGeneratingAiVoice}
          className="px-3 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412] dark:hover:border-amber-500 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          title="Generate High-Clarity Devotional Recitation Audio"
        >
          {isGeneratingAiVoice ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9A3412]" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#9A3412] dark:text-amber-400" />
          )}
          <span>{generatedWavUrl ? "HD ಧ್ವನಿ ಸಿದ್ಧ" : "ಸ್ವರ ಪಠಣ (AI Voice)"}</span>
        </button>

        {/* Shruti / Tanpura Drone Toggle */}
        <button
          type="button"
          onClick={toggleTanpuraDrone}
          className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
            tanpuraActive
              ? "bg-[#9A3412] text-white border-[#9A3412]"
              : "bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:text-stone-900"
          }`}
          title="Toggle Sacred Tanpura Shruti Drone (Sa-Pa-Sa)"
        >
          <span>ತಂಬೂರ ಶ್ರುತಿ (Drone)</span>
        </button>

        {/* Temple Bell (Ghanta) */}
        <button
          type="button"
          onClick={playTempleBell}
          className="px-3 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-[#9A3412] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          title="Ring Temple Bell (ಘಂಟಾನಾದ)"
        >
          <Bell className="w-3.5 h-3.5" />
          <span>ಘಂಟೆ</span>
        </button>

        {/* Playback Speed */}
        <button
          type="button"
          onClick={() => {
            const nextRate = playbackRate === 1.0 ? 0.8 : playbackRate === 0.8 ? 1.2 : 1.0;
            setPlaybackRate(nextRate);
            if (audioRef.current) {
              audioRef.current.playbackRate = nextRate;
            }
          }}
          className="px-2.5 py-2 text-xs font-mono tabular-nums font-medium rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          title="Change Chanting Speed"
        >
          {playbackRate}x
        </button>

        {/* Loop Toggle */}
        <button
          type="button"
          onClick={() => setLoopEnabled(!loopEnabled)}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            loopEnabled
              ? "bg-[#9A3412]/10 border-[#9A3412] text-[#9A3412] dark:text-amber-400"
              : "bg-white dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400"
          }`}
          title="Repeat / Loop Mantra Chanting"
        >
          <Repeat className="w-4 h-4" />
        </button>

        {/* Mute Toggle */}
        <button
          type="button"
          onClick={() => {
            const nextMuted = !isMuted;
            setIsMuted(nextMuted);
            if (audioRef.current) {
              audioRef.current.muted = nextMuted;
            }
          }}
          className="p-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-900 cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Collapsible Website Editor Folder & Permanent Server Audio Configuration Panel */}
      {showFolderConfig && (
        <div className="bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-amber-400">
                <Globe className="w-3.5 h-3.5" />
                <span>
                  ಕಾಯಂ ವೆಬ್‌ಸೈಟ್ ಆಡಿಯೋ ಸಂಯೋಜನೆ · Permanent Mantra Audio for All Visitors
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                ಇಲ್ಲಿ ಸೇರಿಸಿದ ಆಡಿಯೋ ಫೈಲ್ ಅಥವಾ ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಎಡಿಟರ್ ಫೋಲ್ಡರ್ ಪಾತ್ (ಉದಾ:{" "}
                <code className="font-mono bg-stone-100 dark:bg-stone-800 px-1 py-0.5 rounded">
                  {defaultSuggestedFolderPath}
                </code>
                ) ಈ ಪೇಜ್‌ನಲ್ಲಿ ಶಾಶ್ವತವಾಗಿ ಉಳಿಯುತ್ತದೆ ಮತ್ತು ಪೇಜ್ ತೆರೆಯುವ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಕೇಳಿಸುತ್ತದೆ.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowFolderConfig(false)}
              className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 cursor-pointer"
            >
              ✕ ಮುಚ್ಚಿ
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Option 1: Website Editor Folder Path / URL */}
            <form onSubmit={handleSaveFolderPath} className="space-y-2.5">
              <label className="block text-xs font-semibold text-stone-800 dark:text-stone-200">
                ೧. ವೆಬ್‌ಸೈಟ್ ಎಡಿಟರ್ ಫೋಲ್ಡರ್ ಪಾತ್ / Audio File Path in Website Folder:
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Link2 className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={folderPathInput}
                    onChange={(e) => setFolderPathInput(e.target.value)}
                    placeholder={defaultSuggestedFolderPath}
                    className="w-full pl-8 pr-3 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FBF8F3] dark:bg-stone-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSavingPermanent}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>ಪಾತ್ ಉಳಿಸಿ (Save Path)</span>
                </button>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ಫೈಲ್ ಹೆಸರು ನಮೂದಿಸಿ (ಉದಾ:{" "}
                <code className="font-mono">audio/ganesha.mp3</code> ಅಥವಾ{" "}
                <code className="font-mono">/audio/chant1.mp3</code>).
              </p>

              {serverAudioFiles.length > 0 && (
                <div className="pt-1">
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) setFolderPathInput(e.target.value);
                    }}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300"
                  >
                    <option value="">
                      -- ಸರ್ವರ್ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ಆಡಿಯೋ ಫೈಲ್ ಆರಿಸಿ ({serverAudioFiles.length}) --
                    </option>
                    {serverAudioFiles.map((fileUrl) => (
                      <option key={fileUrl} value={fileUrl}>
                        {fileUrl}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </form>

            {/* Option 2: Direct Upload to Server /public/audio Folder */}
            <div className="space-y-2.5 md:border-l md:border-stone-200 dark:md:border-stone-800 md:pl-4">
              <label className="block text-xs font-semibold text-stone-800 dark:text-stone-200">
                ೨. ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್ / ಫೋಲ್ಡರ್‌ನಿಂದ ನೇರವಾಗಿ ಆಡಿಯೋ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ:
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.ogg,.m4a"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isSavingPermanent}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#9A3412] bg-[#9A3412]/10 text-[#9A3412] dark:text-amber-400 hover:bg-[#9A3412] hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                >
                  {isSavingPermanent ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  <span>ಆಡಿಯೋ ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ (Upload MP3 / WAV to Page)</span>
                </button>

                {customAudioUrl && (
                  <button
                    type="button"
                    disabled={isSavingPermanent}
                    onClick={async () => {
                      setIsSavingPermanent(true);
                      await onSavePermanentAudio(mantraId, { folderPath: "" });
                      setFolderPathInput(defaultSuggestedFolderPath);
                      setIsSavingPermanent(false);
                      setStatusMessage("ಕಸ್ಟಮ್ ಆಡಿಯೋ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.");
                    }}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ತೆಗೆದುಹಾಕಿ (Remove)</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಫೈಲ್ ಸರ್ವರ್‌ನ <code className="font-mono">/public/audio/</code>{" "}
                ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಾ ಬಳಕೆದಾರರಿಗೂ ಕೇಳಿಸುತ್ತದೆ.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Row 3: Interactive Japa Mala Counter */}
      <div className="pt-2.5 border-t border-stone-300/60 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="text-stone-600 dark:text-stone-400 font-medium">
            ಜಪ ಸಂಖ್ಯೆ (Japa Counter):
          </span>
          <span className="font-mono tabular-nums text-sm font-bold text-[#9A3412] dark:text-amber-400">
            {japaCount} / {targetJapa}
          </span>
          <button
            type="button"
            onClick={() => {
              setJapaCount((c) => c + 1);
              onIncrementMeditationChant?.(1);
              playTempleBell();
            }}
            className="px-2.5 py-1 rounded-md bg-[#9A3412] text-white font-medium hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            +೧ ಜಪ (Count +1)
          </button>
          <button
            type="button"
            onClick={() => setJapaCount(0)}
            className="p-1 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
            title="Reset Japa Count"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-stone-500 dark:text-stone-400">ಗುರಿಸಂಖ್ಯೆ (Target):</span>
          {[3, 11, 21, 108].map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => setTargetJapa(cnt)}
              className={`px-2 py-0.5 rounded font-mono tabular-nums transition-colors cursor-pointer ${
                targetJapa === cnt
                  ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-semibold"
                  : "text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800"
              }`}
            >
              {cnt}
            </button>
          ))}
        </div>
      </div>

      {statusMessage && (
        <p className="text-xs text-[#9A3412] dark:text-amber-400 font-medium">
          {statusMessage}
        </p>
      )}
    </div>
  );
};
