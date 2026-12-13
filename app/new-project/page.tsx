"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Link2,
  UploadCloud,
  Youtube,
  Music2,
  Instagram,
  Sparkles,
  Wand2,
  Check,
  Smartphone,
  Square,
  Monitor,
  Languages,
  Captions,
  ScanFace,
  Zap,
  AudioWaveform,
} from "lucide-react";

type Tab = "link" | "upload";
type Platform = "YouTube" | "TikTok" | "Instagram" | null;

function detectPlatform(url: string): Platform {
  const u = url.toLowerCase();
  if (u.includes("youtube.com") || u.includes("youtu.be")) return "YouTube";
  if (u.includes("tiktok.com")) return "TikTok";
  if (u.includes("instagram.com")) return "Instagram";
  return null;
}

const PLATFORMS = [
  { id: "YouTube", icon: Youtube, color: "text-red-500" },
  { id: "TikTok", icon: Music2, color: "text-zinc-100" },
  { id: "Instagram", icon: Instagram, color: "text-pink-500" },
];

const RATIOS = [
  { id: "9:16", label: "9:16", icon: Smartphone, desc: "Shorts / Reels / TikTok" },
  { id: "1:1", label: "1:1", icon: Square, desc: "Feed posts" },
  { id: "16:9", label: "16:9", icon: Monitor, desc: "YouTube / Wide" },
];

const TOGGLES = [
  { id: "hooks", label: "AI Hook Generation", desc: "Write scroll-stopping first 3 seconds", icon: Sparkles },
  { id: "tracking", label: "Character Tracking", desc: "Auto-frame the speaker's face", icon: ScanFace },
  { id: "zoom", label: "Auto Zoom & Effects", desc: "Punch-in zooms on emphasis words", icon: Zap },
  { id: "silence", label: "Silence Removal", desc: "Cut dead air and filler words", icon: AudioWaveform },
];

export default function NewProject() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("link");
  const [url, setUrl] = useState("");
  const [target, setTarget] = useState("TikTok");
  const [ratio, setRatio] = useState("9:16");
  const [clipLength, setClipLength] = useState(45);
  const [clipCount, setClipCount] = useState(10);
  const [language, setLanguage] = useState("English");
  const [captionStyle, setCaptionStyle] = useState("Hormozi");
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    hooks: true,
    tracking: true,
    zoom: true,
    silence: false,
  });
  const [fileName, setFileName] = useState<string | null>(null);

  const detected = useMemo(() => detectPlatform(url), [url]);
  const canSubmit = tab === "link" ? url.trim().length > 8 : !!fileName;

  const toggle = (id: string) => setToggles((t) => ({ ...t, [id]: !t[id] }));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 rounded-2xl border border-line bg-panel p-2">
        <button
          onClick={() => setTab("link")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition ${
            tab === "link" ? "bg-violet-600 text-white shadow-lg shadow-violet-900/40" : "text-zinc-400 hover:text-zinc-100"
          }`}
        >
          <Link2 className="h-4 w-4" /> Paste Social Link
        </button>
        <button
          onClick={() => setTab("upload")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition ${
            tab === "upload" ? "bg-violet-600 text-white shadow-lg shadow-violet-900/40" : "text-zinc-400 hover:text-zinc-100"
          }`}
        >
          <UploadCloud className="h-4 w-4" /> Upload Video File
        </button>
      </div>

      {/* Input card */}
      <section className="rounded-3xl border border-line bg-panel p-6">
        {tab === "link" ? (
          <>
            <label className="text-sm font-bold text-zinc-200">Video URL</label>
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3.5 focus-within:border-violet-500/60">
              <Link2 className="h-5 w-5 shrink-0 text-zinc-500" />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=… or tiktok.com/… or instagram.com/reel/…"
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
              />
              {detected && (
                <span className="animate-pop flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                  <Check className="h-3.5 w-3.5" /> {detected} detected
                </span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-zinc-500">Supported:</span>
              {PLATFORMS.map((p) => {
                const Icon = p.icon;
                const active = detected === p.id;
                return (
                  <span
                    key={p.id}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                      active ? "border-violet-500/60 bg-violet-500/10 text-zinc-100" : "border-line text-zinc-500"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${p.color}`} /> {p.id}
                  </span>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <label className="text-sm font-bold text-zinc-200">Upload MP4 / MOV / WEBM</label>
            <label className="mt-2 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-line bg-ink px-4 py-10 text-center transition hover:border-violet-500/60">
              <UploadCloud className="h-10 w-10 text-violet-400" />
              {fileName ? (
                <span className="text-sm font-bold text-emerald-300">{fileName}</span>
              ) : (
                <>
                  <span className="text-sm font-semibold text-zinc-200">Drag & drop or click to browse</span>
                  <span className="text-xs text-zinc-500">Max 4GB · MP4, MOV, WEBM, MKV</span>
                </>
              )}
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
              />
            </label>
          </>
        )}
      </section>

      {/* Settings */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-panel p-6">
          <h3 className="text-sm font-bold text-zinc-100">Target Platform</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const active = target === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setTarget(p.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition ${
                    active ? "border-violet-500/60 bg-violet-500/10 text-white" : "border-line text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${p.color}`} />
                  {p.id}
                </button>
              );
            })}
          </div>

          <h3 className="mt-6 text-sm font-bold text-zinc-100">Aspect Ratio</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {RATIOS.map((r) => {
              const Icon = r.icon;
              const active = ratio === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRatio(r.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border py-3 text-xs font-bold transition ${
                    active ? "border-violet-500/60 bg-violet-500/10 text-white" : "border-line text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {r.label}
                  <span className="text-[10px] font-medium text-zinc-500">{r.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-panel p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-100">Clip Length</h3>
            <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-xs font-extrabold text-violet-300">
              {clipLength}s
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={90}
            value={clipLength}
            onChange={(e) => setClipLength(+e.target.value)}
            className="mt-4 w-full"
          />
          <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
            <span>20s</span>
            <span>90s</span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-100">Number of Clips</h3>
            <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-xs font-extrabold text-violet-300">
              {clipCount}
            </span>
          </div>
          <input
            type="range"
            min={3}
            max={20}
            value={clipCount}
            onChange={(e) => setClipCount(+e.target.value)}
            className="mt-4 w-full"
          />
          <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
            <span>3</span>
            <span>20</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-zinc-100">
                <Languages className="h-4 w-4 text-zinc-500" /> Language
              </h3>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="mt-2 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-500/60"
              >
                <option>English</option>
                <option>Sinhala</option>
                <option>Tamil</option>
                <option>Hindi</option>
                <option>Spanish</option>
                <option>Auto-detect</option>
              </select>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-zinc-100">
                <Captions className="h-4 w-4 text-zinc-500" /> Caption Style
              </h3>
              <select
                value={captionStyle}
                onChange={(e) => setCaptionStyle(e.target.value)}
                className="mt-2 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-500/60"
              >
                <option>Hormozi</option>
                <option>MrBeast</option>
                <option>Karaoke</option>
                <option>Minimal</option>
                <option>Neon Glow</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* AI toggles */}
      <section className="rounded-3xl border border-line bg-panel p-6">
        <h3 className="flex items-center gap-2 text-sm font-bold text-zinc-100">
          <Wand2 className="h-4 w-4 text-violet-400" /> AI Production Features
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOGGLES.map((t) => {
            const Icon = t.icon;
            const on = toggles[t.id];
            return (
              <button
                key={t.id}
                onClick={() => toggle(t.id)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  on ? "border-violet-500/50 bg-violet-500/[0.07]" : "border-line bg-ink/40"
                }`}
              >
                <span className={`rounded-xl p-2 ${on ? "bg-violet-500/20 text-violet-300" : "bg-white/5 text-zinc-500"}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-bold text-zinc-100">{t.label}</span>
                  <span className="block text-xs text-zinc-500">{t.desc}</span>
                </span>
                <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-violet-600" : "bg-zinc-700"}`}>
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-[22px]" : "left-0.5"}`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Submit */}
      <button
        disabled={!canSubmit}
        onClick={() => router.push("/analysis")}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold text-white transition ${
          canSubmit
            ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-xl shadow-violet-900/50 hover:opacity-90"
            : "cursor-not-allowed bg-zinc-800 text-zinc-500"
        }`}
      >
        <Sparkles className="h-5 w-5" />
        {canSubmit ? "Analyze with AI & Generate Clips" : "Paste a link or upload a video to continue"}
      </button>
      <p className="pb-4 text-center text-xs text-zinc-600">
        By continuing you agree to our Terms. We only process content you own or have rights to use.
      </p>
    </div>
  );
}
