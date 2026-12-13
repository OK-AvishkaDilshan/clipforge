"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, ArrowDownWideNarrow, Sparkles } from "lucide-react";
import { CLIPS } from "@/lib/data";
import ClipCard from "@/components/ClipCard";

const FILTERS = ["All", "YouTube", "TikTok", "Instagram"];
const SORTS = [
  { id: "score", label: "Viral Score" },
  { id: "duration", label: "Duration" },
  { id: "views", label: "Views" },
];

export default function Clips() {
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("score");

  const clips = useMemo(() => {
    let list = filter === "All" ? [...CLIPS] : CLIPS.filter((c) => c.platform === filter);
    if (sort === "score") list.sort((a, b) => b.viralScore - a.viralScore);
    if (sort === "duration") list.sort((a, b) => a.duration - b.duration);
    if (sort === "views") list.sort((a, b) => parseFloat(b.views) - parseFloat(a.views));
    return list;
  }, [filter, sort]);

  return (
    <div className="space-y-6">
      {/* Summary banner */}
      <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-violet-500/25 bg-gradient-to-r from-violet-950/50 to-panel p-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
          <Sparkles className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-white">10 clips generated from your video</h2>
          <p className="text-sm text-zinc-400">
            AI ranked them by viral potential. Top clip scored{" "}
            <span className="font-bold text-amber-300">94/100</span> — predicted to outperform 94% of
            similar content.
          </p>
        </div>
        <div className="flex gap-6 text-center">
          <div>
            <p className="text-2xl font-extrabold text-white">10</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Clips</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">42:17</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Source</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">7.4M</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Est. Views</p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === f
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-900/40"
                  : "border border-line bg-panel text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ArrowDownWideNarrow className="h-4 w-4 text-zinc-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-line bg-panel px-3 py-2 text-sm font-semibold text-zinc-200 outline-none focus:border-violet-500/60"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                Sort: {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {clips.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {clips.map((c) => (
            <ClipCard key={c.id} clip={c} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line py-20 text-center">
          <LayoutGrid className="h-10 w-10 text-zinc-600" />
          <p className="text-sm font-semibold text-zinc-400">No clips for this filter yet.</p>
        </div>
      )}
    </div>
  );
}
