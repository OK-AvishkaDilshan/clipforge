"use client";

import Link from "next/link";
import { Play, Download, PenLine, Flame, Youtube, Music2, Instagram } from "lucide-react";
import type { Clip } from "@/lib/types";
import { useToast } from "./Toast";

export function scoreColor(score: number) {
  if (score >= 90) return "bg-emerald-500/90 text-white";
  if (score >= 85) return "bg-amber-500/90 text-white";
  return "bg-zinc-600/90 text-white";
}

export function PlatformIcon({ platform, className = "h-4 w-4" }: { platform: string; className?: string }) {
  if (platform === "YouTube") return <Youtube className={`${className} text-red-500`} />;
  if (platform === "TikTok") return <Music2 className={`${className} text-zinc-100`} />;
  return <Instagram className={`${className} text-pink-500`} />;
}

export default function ClipCard({ clip }: { clip: Clip }) {
  const toast = useToast();

  return (
    <div className="group overflow-hidden rounded-2xl border border-line bg-panel transition-all hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/30">
      {/* Thumbnail */}
      <Link href={`/editor?clip=${clip.id}`} className="relative block aspect-video">
        <div className={`absolute inset-0 bg-gradient-to-br ${clip.gradient}`} />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-transform group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
          </div>
        </div>
        {/* Duration */}
        <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] font-bold text-white">
          0:{String(clip.duration).padStart(2, "0")}
        </span>
        {/* Viral score */}
        <span
          className={`absolute left-2 top-2 flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold ${scoreColor(clip.viralScore)}`}
        >
          <Flame className="h-3 w-3" /> {clip.viralScore}
        </span>
        {/* Platform */}
        <span className="absolute right-2 top-2 rounded-md bg-black/60 p-1">
          <PlatformIcon platform={clip.platform} />
        </span>
      </Link>

      {/* Body */}
      <div className="p-4">
        <h3 className="line-clamp-1 text-sm font-bold text-zinc-50">{clip.title}</h3>
        <p className="mt-1 line-clamp-1 text-xs italic text-violet-300">“{clip.hook}”</p>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-zinc-500">
          <span className="rounded-full bg-white/5 px-2 py-0.5 font-medium">{clip.category}</span>
          <span>{clip.views} views</span>
          <span className="ml-auto">{clip.sentiment}</span>
        </div>
        <div className="mt-4 flex gap-2">
          <Link
            href={`/editor?clip=${clip.id}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-violet-600 py-2 text-xs font-bold text-white transition hover:bg-violet-500"
          >
            <PenLine className="h-3.5 w-3.5" /> Edit
          </Link>
          <button
            onClick={() => toast("Added to export queue")}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-panel2 py-2 text-xs font-bold text-zinc-200 transition hover:border-violet-500/50 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" /> Export
          </button>
        </div>
      </div>
    </div>
  );
}
