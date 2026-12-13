"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Play,
  Pause,
  Save,
  Download,
  Captions,
  Wand2,
  Repeat,
  LayoutTemplate,
  ScanFace,
  Sparkles,
  Flame,
  Volume2,
  RotateCcw,
  Check,
  Type,
  MoveVertical,
  Palette,
  Gauge,
} from "lucide-react";
import { CLIPS, getTranscript, CAPTION_STYLES, EFFECTS, TRANSITIONS, TEMPLATES, HOOK_SUGGESTIONS } from "@/lib/data";
import type { CaptionStyleId } from "@/lib/types";
import { useToast } from "@/components/Toast";
import { scoreColor, PlatformIcon } from "@/components/ClipCard";

const TABS = [
  { id: "captions", label: "Captions", icon: Captions },
  { id: "effects", label: "Effects", icon: Wand2 },
  { id: "transitions", label: "Transitions", icon: Repeat },
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "tracking", label: "Tracking", icon: ScanFace },
  { id: "hooks", label: "Hooks", icon: Sparkles },
];

const HIGHLIGHTS = ["#FACC15", "#F472B6", "#38BDF8", "#4ADE80", "#FB923C", "#A78BFA"];

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function EditorInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [clip, setClip] = useState(CLIPS[0]);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [tab, setTab] = useState("captions");
  const [captionStyle, setCaptionStyle] = useState<CaptionStyleId>(clip.captionStyle);
  const [effects, setEffects] = useState<string[]>(clip.effects);
  const [transition, setTransition] = useState(clip.transition);
  const [tracking, setTracking] = useState(clip.tracking);
  const [hookText, setHookText] = useState(clip.hook);
  const [hookStyle, setHookStyle] = useState(clip.hookStyle);
  const [fontSize, setFontSize] = useState(30);
  const [position, setPosition] = useState("bottom");
  const [highlight, setHighlight] = useState("#FACC15");
  const [trackingSmooth, setTrackingSmooth] = useState(70);
  const [zoomIntensity, setZoomIntensity] = useState(60);
  const [appliedTemplate, setAppliedTemplate] = useState<string | null>(null);

  useEffect(() => {
    const id = searchParams.get("clip");
    const found = CLIPS.find((c) => c.id === id);
    if (found) {
      setClip(found);
      setCaptionStyle(found.captionStyle);
      setEffects(found.effects);
      setTransition(found.transition);
      setTracking(found.tracking);
      setHookText(found.hook);
      setHookStyle(found.hookStyle);
      setCurrentTime(0);
      setPlaying(false);
    }
  }, [searchParams]);

  const transcript = useMemo(() => getTranscript(clip), [clip]);

  const segment = useMemo(() => {
    const t = currentTime % clip.duration;
    return transcript.find((s) => t >= s.start && t < s.end) || transcript[transcript.length - 1];
  }, [currentTime, clip.duration, transcript]);

  const words = segment ? segment.text.split(" ") : [];
  const segProgress = segment
    ? Math.min(Math.max((currentTime % clip.duration - segment.start) / (segment.end - segment.start), 0), 1)
    : 0;
  const activeWord = Math.floor(segProgress * words.length);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.pause();
    else v.play().catch(() => {});
    setPlaying(!playing);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.currentTime >= clip.duration) {
      v.currentTime = 0;
    }
    setCurrentTime(v.currentTime);
  };

  const seek = (t: number) => {
    const v = videoRef.current;
    if (v) v.currentTime = t;
    setCurrentTime(t);
  };

  const toggleEffect = (id: string) =>
    setEffects((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));

  const applyTemplate = (t: (typeof TEMPLATES)[number]) => {
    setCaptionStyle(t.captionStyle);
    setEffects(t.effects);
    setTransition(t.transition);
    setAppliedTemplate(t.id);
    toast(`Template "${t.name}" applied`);
  };

  const hasEffect = (id: string) => effects.includes(id);
  const showHook = currentTime % clip.duration < 3;

  const renderCaption = () => {
    if (!segment) return null;
    const base = "font-extrabold leading-tight text-center";
    const posClass =
      position === "bottom" ? "bottom-6 inset-x-3" : position === "center" ? "top-1/2 -translate-y-1/2 inset-x-3" : "top-16 inset-x-3";

    if (captionStyle === "minimal") {
      return (
        <div className={`absolute ${posClass} ${base}`} style={{ fontSize: fontSize * 0.55 }}>
          <span className="rounded-lg bg-black/60 px-3 py-1.5 text-white">{segment.text}</span>
        </div>
      );
    }

    if (captionStyle === "neon") {
      return (
        <div className={`absolute ${posClass} ${base}`} style={{ fontSize }}>
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.8)]">
            {segment.text}
          </span>
        </div>
      );
    }

    return (
      <div className={`absolute ${posClass} ${base}`} style={{ fontSize }}>
        {words.map((w, i) => {
          const active = i === activeWord;
          if (captionStyle === "beast") {
            const keyword = w.length > 5 || /money|million|free|secret|truth|stop|never|always/i.test(w);
            return (
              <span
                key={i}
                className={`mx-0.5 inline-block ${active ? "animate-pop" : ""}`}
                style={{
                  color: active ? highlight : keyword ? "#F472B6" : "#FFFFFF",
                  textShadow: "0 2px 0 #000, 0 0 14px rgba(0,0,0,0.9)",
                  WebkitTextStroke: "1px rgba(0,0,0,0.85)",
                }}
              >
                {w}
              </span>
            );
          }
          if (captionStyle === "karaoke") {
            return (
              <span
                key={i}
                className="mx-0.5 inline-block rounded px-1 transition-colors"
                style={{
                  color: active ? "#0B0B10" : "#FFFFFF",
                  backgroundColor: active ? highlight : "transparent",
                  textShadow: active ? "none" : "0 2px 8px rgba(0,0,0,0.9)",
                }}
              >
                {w}
              </span>
            );
          }
          // hormozi
          return (
            <span
              key={i}
              className={`mx-0.5 inline-block uppercase ${active ? "animate-pop" : ""}`}
              style={{
                color: active ? highlight : "#FFFFFF",
                textShadow: "0 3px 0 #000, 0 0 16px rgba(0,0,0,0.95)",
                WebkitTextStroke: "1.5px rgba(0,0,0,0.9)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    );
  };

  const renderHook = () => {
    if (!showHook) return null;
    if (hookStyle === "minimal") {
      return (
        <div className="absolute inset-x-3 top-14 text-center">
          <span className="rounded-lg bg-black/55 px-3 py-1.5 text-sm font-semibold text-white">{hookText}</span>
        </div>
      );
    }
    if (hookStyle === "neon") {
      return (
        <div className="absolute inset-x-3 top-12 text-center">
          <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-violet-400 bg-clip-text text-xl font-black uppercase text-transparent drop-shadow-[0_0_14px_rgba(244,114,182,0.7)]">
            {hookText}
          </span>
        </div>
      );
    }
    return (
      <div className="absolute inset-x-3 top-12 text-center">
        <span
          className="text-xl font-black uppercase text-white"
          style={{ textShadow: "0 3px 0 #000, 0 0 18px rgba(0,0,0,0.95)", WebkitTextStroke: "1.5px rgba(0,0,0,0.9)" }}
        >
          {hookText}
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => router.push("/clips")}
          className="rounded-xl border border-line bg-panel px-3 py-2 text-sm font-bold text-zinc-300 transition hover:text-white"
        >
          ← Clips
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-extrabold text-white">{clip.title}</h2>
          <p className="flex items-center gap-2 text-xs text-zinc-500">
            <PlatformIcon platform={clip.platform} className="h-3.5 w-3.5" />
            {clip.platform} · {clip.category} · Starts at {fmt(clip.startTime)} in source
          </p>
        </div>
        <span className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-extrabold ${scoreColor(clip.viralScore)}`}>
          <Flame className="h-4 w-4" /> {clip.viralScore}/100
        </span>
        <button
          onClick={() => toast("Changes saved")}
          className="flex items-center gap-2 rounded-xl border border-line bg-panel px-4 py-2.5 text-sm font-bold text-zinc-200 transition hover:border-violet-500/50"
        >
          <Save className="h-4 w-4" /> Save
        </button>
        <button
          onClick={() => router.push("/export")}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90"
        >
          <Download className="h-4 w-4" /> Export Clip
        </button>
      </div>

      <div className="grid gap-5 xl:grid-cols-[340px_1fr_360px]">
        {/* Left: clip info */}
        <aside className="space-y-4">
          <div className="rounded-3xl border border-line bg-panel p-5">
            <h3 className="text-sm font-bold text-zinc-100">Clip Details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-zinc-500">Duration</dt>
                <dd className="font-bold text-zinc-100">0:{String(clip.duration).padStart(2, "0")}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Est. Views</dt>
                <dd className="font-bold text-zinc-100">{clip.views}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Sentiment</dt>
                <dd className="font-bold text-zinc-100">{clip.sentiment}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Caption Style</dt>
                <dd className="font-bold text-violet-300">{CAPTION_STYLES.find((s) => s.id === captionStyle)?.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Transition</dt>
                <dd className="font-bold text-zinc-100">{TRANSITIONS.find((t) => t.id === transition)?.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Effects</dt>
                <dd className="font-bold text-zinc-100">{effects.length} active</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-line bg-panel p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
              <Sparkles className="h-4 w-4 text-violet-400" /> AI Hook
            </h3>
            <p className="mt-2 rounded-xl bg-violet-500/[0.07] px-3 py-2.5 text-sm font-semibold italic text-violet-200">
              “{hookText}”
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              Shown for the first 3 seconds. Question hooks get +34% more watch time with your audience.
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-panel p-5">
            <h3 className="text-sm font-bold text-zinc-100">Transcript</h3>
            <div className="mt-3 max-h-44 space-y-2 overflow-y-auto pr-1">
              {transcript.map((s, i) => (
                <button
                  key={i}
                  onClick={() => seek(s.start)}
                  className={`block w-full rounded-lg px-2.5 py-2 text-left text-xs leading-relaxed transition ${
                    s === segment ? "bg-violet-500/15 text-violet-200" : "text-zinc-400 hover:bg-white/5"
                  }`}
                >
                  <span className="mr-2 font-mono font-bold text-zinc-500">{fmt(s.start)}</span>
                  {s.text}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: preview */}
        <section className="flex flex-col items-center gap-4">
          <div
            className={`relative w-full max-w-[320px] overflow-hidden rounded-[2rem] border-4 border-zinc-800 bg-black shadow-2xl ${
              hasEffect("glow") ? "pulse-glow" : ""
            } ${hasEffect("shake") ? "animate-shake" : ""}`}
            style={{ aspectRatio: "9/16" }}
          >
            {/* Blur background layer */}
            {hasEffect("blurBg") && (
              <video
                src={clip.videoUrl}
                className="absolute inset-0 h-full w-full scale-150 object-cover opacity-60 blur-2xl"
                muted
                loop
                playsInline
                autoPlay
              />
            )}
            {/* Main video */}
            <div className={`absolute inset-0 ${hasEffect("punchZoom") ? "animate-zoom-pulse" : ""}`}>
              <video
                ref={videoRef}
                src={clip.videoUrl}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
                onTimeUpdate={onTimeUpdate}
                onClick={togglePlay}
              />
            </div>

            {/* Face tracking box */}
            {tracking && (
              <div className="face-track pointer-events-none absolute h-24 w-20 rounded-lg border-2 border-emerald-400/90 bg-emerald-400/10">
                <span className="absolute -top-5 left-0 rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                  SPEAKER · 98%
                </span>
              </div>
            )}

            {/* Hook + captions */}
            {renderHook()}
            {renderCaption()}

            {/* Play overlay */}
            {!playing && (
              <button
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/40"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                  <Play className="ml-1 h-8 w-8 fill-white text-white" />
                </span>
              </button>
            )}

            {/* Top-right platform badge */}
            <span className="absolute right-2 top-2 rounded-md bg-black/60 p-1">
              <PlatformIcon platform={clip.platform} className="h-4 w-4" />
            </span>
          </div>

          {/* Transport */}
          <div className="flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-line bg-panel px-4 py-3">
            <button
              onClick={() => seek(0)}
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              onClick={togglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white transition hover:bg-violet-500"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5 fill-white" />}
            </button>
            <span className="font-mono text-sm font-bold text-zinc-200">
              {fmt(currentTime % clip.duration)} / {fmt(clip.duration)}
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
              <Volume2 className="h-4 w-4" /> Original audio
            </span>
          </div>
        </section>

        {/* Right: settings */}
        <aside className="overflow-hidden rounded-3xl border border-line bg-panel">
          <div className="flex border-b border-line">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex flex-1 flex-col items-center gap-1 py-3 text-[10px] font-bold transition ${
                    active ? "bg-violet-500/10 text-violet-300" : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="max-h-[560px] space-y-5 overflow-y-auto p-5">
            {tab === "captions" && (
              <>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
                    <Type className="h-4 w-4 text-violet-400" /> Caption Style
                  </h4>
                  <div className="mt-3 space-y-2">
                    {CAPTION_STYLES.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setCaptionStyle(s.id as CaptionStyleId)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                          captionStyle === s.id ? "border-violet-500/60 bg-violet-500/10" : "border-line hover:border-zinc-600"
                        }`}
                      >
                        <span className="flex-1">
                          <span className="block text-sm font-bold text-zinc-100">{s.name}</span>
                          <span className="block text-[11px] text-zinc-500">{s.desc}</span>
                        </span>
                        {captionStyle === s.id && <Check className="h-4 w-4 text-violet-300" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold text-zinc-100">
                    <span>Font Size</span>
                    <span className="text-violet-300">{fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={48}
                    value={fontSize}
                    onChange={(e) => setFontSize(+e.target.value)}
                    className="mt-3 w-full"
                  />
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
                    <MoveVertical className="h-4 w-4 text-violet-400" /> Position
                  </h4>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["top", "center", "bottom"].map((p) => (
                      <button
                        key={p}
                        onClick={() => setPosition(p)}
                        className={`rounded-lg border py-2 text-xs font-bold capitalize transition ${
                          position === p ? "border-violet-500/60 bg-violet-500/10 text-white" : "border-line text-zinc-400"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
                    <Palette className="h-4 w-4 text-violet-400" /> Highlight Color
                  </h4>
                  <div className="mt-3 flex gap-2">
                    {HIGHLIGHTS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setHighlight(c)}
                        className={`h-9 w-9 rounded-full border-2 transition ${highlight === c ? "scale-110 border-white" : "border-transparent"}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === "effects" && (
              <>
                <div className="space-y-2">
                  {EFFECTS.map((e) => {
                    const on = hasEffect(e.id);
                    return (
                      <button
                        key={e.id}
                        onClick={() => toggleEffect(e.id)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                          on ? "border-violet-500/60 bg-violet-500/10" : "border-line hover:border-zinc-600"
                        }`}
                      >
                        <span className="flex-1">
                          <span className="block text-sm font-bold text-zinc-100">{e.name}</span>
                          <span className="block text-[11px] text-zinc-500">{e.desc}</span>
                        </span>
                        <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-violet-600" : "bg-zinc-700"}`}>
                          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div>
                  <div className="flex justify-between text-sm font-bold text-zinc-100">
                    <span className="flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-violet-400" /> Zoom Intensity
                    </span>
                    <span className="text-violet-300">{zoomIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={zoomIntensity}
                    onChange={(e) => setZoomIntensity(+e.target.value)}
                    className="mt-3 w-full"
                  />
                </div>
              </>
            )}

            {tab === "transitions" && (
              <div className="space-y-2">
                <p className="text-xs text-zinc-500">
                  Applied between stitched segments and at clip start/end.
                </p>
                {TRANSITIONS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTransition(t.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                      transition === t.id ? "border-violet-500/60 bg-violet-500/10" : "border-line hover:border-zinc-600"
                    }`}
                  >
                    <span className="flex-1">
                      <span className="block text-sm font-bold text-zinc-100">{t.name}</span>
                      <span className="block text-[11px] text-zinc-500">{t.desc}</span>
                    </span>
                    {transition === t.id && <Check className="h-4 w-4 text-violet-300" />}
                  </button>
                ))}
              </div>
            )}

            {tab === "templates" && (
              <div className="space-y-2">
                <p className="text-xs text-zinc-500">One-click bundles of captions + effects + transitions.</p>
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => applyTemplate(t)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      appliedTemplate === t.id ? "border-emerald-500/60 bg-emerald-500/[0.06]" : "border-line hover:border-zinc-600"
                    }`}
                  >
                    <span className={`h-10 w-10 shrink-0 rounded-lg bg-gradient-to-br ${t.gradient}`} />
                    <span className="flex-1">
                      <span className="block text-sm font-bold text-zinc-100">{t.name}</span>
                      <span className="block text-[11px] text-zinc-500">
                        {t.effects.length} effects · {t.transition} transition
                      </span>
                    </span>
                    {appliedTemplate === t.id ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <span className="rounded-md bg-violet-600 px-2 py-1 text-[10px] font-extrabold text-white">APPLY</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {tab === "tracking" && (
              <div className="space-y-5">
                <button
                  onClick={() => setTracking(!tracking)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                    tracking ? "border-violet-500/60 bg-violet-500/10" : "border-line"
                  }`}
                >
                  <span className="flex-1">
                    <span className="block text-sm font-bold text-zinc-100">Character Tracking</span>
                    <span className="block text-[11px] text-zinc-500">AI follows the speaker's face and auto-crops the frame</span>
                  </span>
                  <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${tracking ? "bg-violet-600" : "bg-zinc-700"}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${tracking ? "left-[22px]" : "left-0.5"}`} />
                  </span>
                </button>
                <div>
                  <div className="flex justify-between text-sm font-bold text-zinc-100">
                    <span>Tracking Smoothness</span>
                    <span className="text-violet-300">{trackingSmooth}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={trackingSmooth}
                    onChange={(e) => setTrackingSmooth(+e.target.value)}
                    className="mt-3 w-full"
                  />
                  <p className="mt-1 text-[11px] text-zinc-500">Higher = calmer, cinematic movement. Lower = snappier.</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-zinc-400">
                  <span className="font-bold text-zinc-200">Speaker detection:</span> 2 speakers found ·
                  Primary speaker locked · Confidence 98%
                </div>
              </div>
            )}

            {tab === "hooks" && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">Hook Text (first 3s)</h4>
                  <textarea
                    value={hookText}
                    onChange={(e) => setHookText(e.target.value)}
                    rows={2}
                    className="mt-2 w-full resize-none rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-500/60"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">Hook Style</h4>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {["bold", "minimal", "neon"].map((s) => (
                      <button
                        key={s}
                        onClick={() => setHookStyle(s)}
                        className={`rounded-lg border py-2 text-xs font-bold capitalize transition ${
                          hookStyle === s ? "border-violet-500/60 bg-violet-500/10 text-white" : "border-line text-zinc-400"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
                    <Sparkles className="h-4 w-4 text-violet-400" /> AI Suggestions
                  </h4>
                  <div className="mt-2 space-y-2">
                    {HOOK_SUGGESTIONS.slice(0, 4).map((h) => (
                      <button
                        key={h}
                        onClick={() => setHookText(h)}
                        className="block w-full rounded-xl border border-line px-3 py-2.5 text-left text-xs font-medium text-zinc-300 transition hover:border-violet-500/50 hover:text-white"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Timeline */}
      <section className="rounded-3xl border border-line bg-panel p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-100">Timeline</h3>
          <span className="text-xs font-semibold text-zinc-500">
            {transcript.length} caption segments · {effects.length} effects · {transition} transition
          </span>
        </div>
        <div className="relative">
          <div className="flex gap-1">
            {transcript.map((s, i) => (
              <button
                key={i}
                onClick={() => seek(s.start)}
                className={`group relative h-14 overflow-hidden rounded-lg border text-left transition ${
                  s === segment
                    ? "border-violet-400 bg-violet-500/25"
                    : "border-line bg-panel2 hover:border-violet-500/40"
                }`}
                style={{ flexGrow: s.end - s.start, flexBasis: 0 }}
              >
                <span className="block truncate px-2 pt-1.5 text-[10px] font-bold text-zinc-300">{s.text}</span>
                <span className="absolute bottom-1 left-2 text-[9px] font-mono text-zinc-500">{fmt(s.start)}</span>
              </button>
            ))}
          </div>
          {/* Playhead */}
          <div
            className="pointer-events-none absolute -top-1 bottom-0 w-0.5 bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]"
            style={{ left: `${(currentTime % clip.duration) / clip.duration * 100}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={clip.duration}
          step={0.1}
          value={currentTime % clip.duration}
          onChange={(e) => seek(+e.target.value)}
          className="mt-3 w-full"
        />
      </section>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-zinc-500">Loading editor…</div>}>
      <EditorInner />
    </Suspense>
  );
}
