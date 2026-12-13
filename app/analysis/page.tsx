"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  AudioWaveform,
  Captions,
  ScanSearch,
  Flame,
  Sparkles,
  Clapperboard,
  CheckCircle2,
  Loader2,
  Terminal,
  ArrowRight,
} from "lucide-react";

const STEPS = [
  { icon: Download, label: "Fetching video from source", detail: "Downloading 1080p stream…" },
  { icon: AudioWaveform, label: "Extracting audio track", detail: "Converting to 16kHz WAV for analysis…" },
  { icon: Captions, label: "Transcribing with Whisper AI", detail: "Detecting language, words & timestamps…" },
  { icon: ScanSearch, label: "Detecting key moments", detail: "Finding emotional peaks, stories & insights…" },
  { icon: Flame, label: "Scoring virality potential", detail: "Ranking clips by retention & shareability…" },
  { icon: Sparkles, label: "Generating hooks & captions", detail: "Writing scroll-stopping first 3 seconds…" },
  { icon: Clapperboard, label: "Building clip previews", detail: "Rendering thumbnails & smart crops…" },
];

const LOGS = [
  "[ai] Connected to Whisper v3 large model",
  "[fetch] Video resolved · 42:17 duration · 1080p",
  "[audio] 42 min audio extracted · 3 channels merged",
  "[transcribe] 8,412 words · confidence 0.97",
  "[detect] 23 candidate moments found",
  "[detect] Removed 6 low-energy segments",
  "[score] Viral scoring complete · top score 94/100",
  "[hook] 10 hooks generated · 3 A/B variants each",
  "[render] Smart 9:16 crops generated with face tracking",
  "[done] 10 clips ready for editing",
];

export default function Analysis() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [logCount, setLogCount] = useState(0);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 4 + 1.5;
        if (next >= 100) {
          if (timer.current) clearInterval(timer.current);
          setDone(true);
          setTimeout(() => router.push("/clips"), 1600);
          return 100;
        }
        return next;
      });
    }, 220);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [router]);

  useEffect(() => {
    setStep(Math.min(Math.floor(progress / (100 / STEPS.length)), STEPS.length - 1));
    setLogCount(Math.min(Math.floor((progress / 100) * LOGS.length), LOGS.length));
  }, [progress]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-line bg-panel p-8 text-center">
        <div className="relative mx-auto h-24 w-24">
          <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-violet-500/40 bg-panel2">
            {done ? (
              <CheckCircle2 className="h-10 w-10 text-emerald-400" />
            ) : (
              <Loader2 className="h-10 w-10 animate-spin text-violet-400" />
            )}
          </div>
        </div>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white">
          {done ? "Analysis Complete!" : "AI is analyzing your video…"}
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          {done
            ? "10 viral clips are ready. Taking you to results…"
            : "Transcribing, finding key moments and scoring virality. This takes about a minute."}
        </p>
        {/* Progress */}
        <div className="mx-auto mt-6 max-w-md">
          <div className="flex justify-between text-xs font-bold text-zinc-400">
            <span>{Math.round(progress)}%</span>
            <span>Step {step + 1} of {STEPS.length}</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="rounded-3xl border border-line bg-panel p-6">
        <div className="space-y-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const state = i < step || done ? "done" : i === step ? "active" : "pending";
            return (
              <div
                key={s.label}
                className={`flex items-center gap-4 rounded-2xl border p-4 transition-all ${
                  state === "active"
                    ? "border-violet-500/50 bg-violet-500/[0.06]"
                    : state === "done"
                      ? "border-line bg-ink/40"
                      : "border-line bg-ink/40 opacity-50"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    state === "done"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : state === "active"
                        ? "bg-violet-500/20 text-violet-300"
                        : "bg-white/5 text-zinc-500"
                  }`}
                >
                  {state === "done" ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : state === "active" ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-zinc-100">{s.label}</p>
                  <p className="truncate text-xs text-zinc-500">{s.detail}</p>
                </div>
                {state === "active" && (
                  <span className="text-xs font-bold text-violet-300">Running…</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Console */}
      <div className="overflow-hidden rounded-3xl border border-line bg-black/60">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">AI Pipeline Console</span>
          <span className="ml-auto flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </span>
        </div>
        <div className="h-44 space-y-1.5 overflow-hidden px-5 py-4 font-mono text-xs">
          {LOGS.slice(0, logCount).map((l, i) => (
            <p key={i} className="animate-rise text-emerald-400/90">
              {l}
            </p>
          ))}
          {!done && <p className="animate-pulse text-zinc-500">▋</p>}
        </div>
      </div>

      {done && (
        <button
          onClick={() => router.push("/clips")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-base font-extrabold text-white shadow-xl shadow-violet-900/50 transition hover:opacity-90"
        >
          View 10 AI Clips <ArrowRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
