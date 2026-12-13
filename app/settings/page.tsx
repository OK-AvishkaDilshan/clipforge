"use client";

import { useState } from "react";
import { KeyRound, Eye, EyeOff, Save, BrainCircuit, Captions, Gauge, Bell } from "lucide-react";
import { useToast } from "@/components/Toast";

function ApiKeyRow({ label, hint, defaultValue }: { label: string; hint: string; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="text-sm font-bold text-zinc-200">{label}</label>
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-ink px-3 py-2.5 focus-within:border-violet-500/60">
        <KeyRound className="h-4 w-4 shrink-0 text-zinc-500" />
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-transparent font-mono text-sm text-zinc-100 outline-none"
        />
        <button onClick={() => setShow(!show)} className="text-zinc-500 transition hover:text-zinc-200">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <p className="mt-1 text-[11px] text-zinc-500">{hint}</p>
    </div>
  );
}

export default function Settings() {
  const toast = useToast();
  const [model, setModel] = useState("GPT-4o (Best quality)");
  const [captionStyle, setCaptionStyle] = useState("Hormozi");
  const [quality, setQuality] = useState("High · 1080p");
  const [notify, setNotify] = useState(true);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* API Keys */}
      <section className="rounded-3xl border border-line bg-panel p-6">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-50">
          <KeyRound className="h-5 w-5 text-violet-400" /> AI API Keys
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          Bring your own keys to unlock unlimited analysis. Keys are encrypted and never shared.
        </p>
        <div className="mt-5 space-y-4">
          <ApiKeyRow label="OpenAI API Key" hint="Used for hooks, captions and viral scoring." defaultValue="sk-proj-••••••••••••4f2a" />
          <ApiKeyRow label="Whisper / AssemblyAI Key" hint="Used for speech-to-text transcription." defaultValue="••••••••••••••••••••" />
          <ApiKeyRow label="Replicate / Runway Key" hint="Used for face tracking and smart crops." defaultValue="r8_••••••••••••••••••" />
        </div>
      </section>

      {/* AI Preferences */}
      <section className="rounded-3xl border border-line bg-panel p-6">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-50">
          <BrainCircuit className="h-5 w-5 text-violet-400" /> AI Preferences
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-zinc-200">Analysis Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="mt-2 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-500/60"
            >
              <option>GPT-4o (Best quality)</option>
              <option>GPT-4o mini (Faster)</option>
              <option>Claude 3.5 Sonnet</option>
              <option>ClipForge Turbo (Custom)</option>
            </select>
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-sm font-bold text-zinc-200">
              <Captions className="h-4 w-4 text-zinc-500" /> Default Caption Style
            </label>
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
      </section>

      {/* Rendering */}
      <section className="rounded-3xl border border-line bg-panel p-6">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-50">
          <Gauge className="h-5 w-5 text-violet-400" /> Rendering
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-zinc-200">Export Quality</label>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="mt-2 w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-500/60"
            >
              <option>High · 1080p</option>
              <option>Ultra · 4K (Pro)</option>
              <option>Fast · 720p</option>
            </select>
          </div>
          <div className="flex items-end justify-between rounded-xl border border-line bg-ink/50 px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-bold text-zinc-200">
              <Bell className="h-4 w-4 text-zinc-500" /> Notify when render finishes
            </span>
            <button
              onClick={() => setNotify(!notify)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${notify ? "bg-violet-600" : "bg-zinc-700"}`}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${notify ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
        </div>
      </section>

      <button
        onClick={() => toast("Settings saved")}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-base font-extrabold text-white shadow-xl shadow-violet-900/50 transition hover:opacity-90"
      >
        <Save className="h-5 w-5" /> Save Settings
      </button>
    </div>
  );
}
