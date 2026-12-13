"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderOpen,
  Scissors,
  Flame,
  Clock,
  Sparkles,
  ArrowRight,
  Play,
  TrendingUp,
  Wand2,
} from "lucide-react";
import { CLIPS, PROJECTS, HOOK_SUGGESTIONS } from "@/lib/data";
import ClipCard from "@/components/ClipCard";

function useCounter(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

const STATS = [
  { label: "Total Projects", value: 26, icon: FolderOpen, color: "text-violet-400 bg-violet-500/10" },
  { label: "Clips Generated", value: 148, icon: Scissors, color: "text-fuchsia-400 bg-fuchsia-500/10" },
  { label: "Avg. Viral Score", value: 87, icon: Flame, color: "text-amber-400 bg-amber-500/10", suffix: "/100" },
  { label: "Hours Saved", value: 64, icon: Clock, color: "text-emerald-400 bg-emerald-500/10" },
];

export default function Dashboard() {
  const topClips = [...CLIPS].sort((a, b) => b.viralScore - a.viralScore).slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="animate-rise relative overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-br from-violet-950/60 via-panel to-panel p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-8">
          <div className="min-w-[280px] flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-bold text-violet-300">
              <Sparkles className="h-3.5 w-3.5" /> AI-Powered Clipping Engine v2
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
              Turn one long video into{" "}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                10 viral clips
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
              Paste a YouTube, TikTok or Instagram link. Our AI finds the best moments, writes hooks,
              adds captions, effects and tracks the speaker — ready to post in minutes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/new-project"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-900/50 transition hover:opacity-90"
              >
                <Wand2 className="h-4 w-4" /> Create Clips with AI
              </Link>
              <Link
                href="/clips"
                className="flex items-center gap-2 rounded-xl border border-line bg-panel2 px-5 py-3 text-sm font-bold text-zinc-200 transition hover:border-violet-500/50"
              >
                View My Clips <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          {/* Mini preview stack */}
          <div className="hidden gap-3 lg:flex">
            {topClips.slice(0, 3).map((c, i) => (
              <Link
                key={c.id}
                href={`/editor?clip=${c.id}`}
                className={`relative w-28 overflow-hidden rounded-2xl bg-gradient-to-br ${c.gradient} shadow-2xl transition-transform hover:scale-105 ${
                  i === 1 ? "mt-6" : ""
                }`}
                style={{ aspectRatio: "9/16" }}
              >
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-x-2 bottom-3">
                  <p className="text-[10px] font-extrabold uppercase leading-tight text-white drop-shadow">
                    {c.hook}
                  </p>
                </div>
                <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                  <Flame className="h-3 w-3" /> {c.viralScore}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <StatCard key={s.label} {...s} Icon={Icon} />
          );
        })}
      </section>

      {/* Projects */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-zinc-50">Recent Projects</h3>
          <Link href="/new-project" className="text-sm font-semibold text-violet-400 hover:text-violet-300">
            + New Project
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              href="/clips"
              className="group rounded-2xl border border-line bg-panel p-5 transition hover:border-violet-500/40"
            >
              <div className={`h-28 rounded-xl bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="h-8 w-8 fill-white/80 text-white/80" />
                </div>
                <span className="absolute right-2 top-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white">
                  {p.platform}
                </span>
              </div>
              <h4 className="mt-4 line-clamp-1 text-sm font-bold text-zinc-50">{p.title}</h4>
              <p className="mt-1 truncate text-xs text-zinc-500">{p.source}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                <span>{p.clips} clips</span>
                <span>{p.date}</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${p.gradient}`}
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] font-semibold text-zinc-400">
                {p.status} · {p.progress}%
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Top clips + hooks */}
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-lg font-bold text-zinc-50">
              <TrendingUp className="h-5 w-5 text-emerald-400" /> Top Performing Clips
            </h3>
            <Link href="/clips" className="text-sm font-semibold text-violet-400 hover:text-violet-300">
              View all
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {topClips.map((c) => (
              <ClipCard key={c.id} clip={c} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-panel p-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-zinc-50">
              <Sparkles className="h-5 w-5 text-violet-400" /> AI Hook Generator
            </h3>
            <p className="mt-1 text-xs text-zinc-500">Trending hooks from your niche</p>
            <ul className="mt-4 space-y-2">
              {HOOK_SUGGESTIONS.slice(0, 5).map((h, i) => (
                <li
                  key={h}
                  className="flex items-start gap-2 rounded-xl bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-300"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-violet-600/20 text-[10px] font-extrabold text-violet-300">
                    {i + 1}
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 to-panel p-5">
            <h3 className="text-base font-bold text-zinc-50">AI Insight</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Clips with a <span className="font-bold text-emerald-300">question hook</span> in the first
              2 seconds get <span className="font-bold text-emerald-300">+34% more watch time</span> in
              your audience. We auto-applied this to 8 of your clips.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  suffix = "",
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  suffix?: string;
}) {
  const v = useCounter(value);
  return (
    <div className="rounded-2xl border border-line bg-panel p-5">
      <div className={`inline-flex rounded-xl p-2.5 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-4 text-3xl font-extrabold tracking-tight text-white">
        {v}
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium text-zinc-500">{label}</p>
    </div>
  );
}
