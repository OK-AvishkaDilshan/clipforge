"use client";

import { useState } from "react";
import { Plus, Check, Flame, Captions, Wand2, Repeat, Sparkles } from "lucide-react";
import { TEMPLATES, CAPTION_STYLES, TRANSITIONS } from "@/lib/data";
import { useToast } from "@/components/Toast";

export default function Templates() {
  const toast = useToast();
  const [applied, setApplied] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-violet-500/25 bg-gradient-to-r from-violet-950/50 to-panel p-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
          <Sparkles className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-white">Production Templates</h2>
          <p className="text-sm text-zinc-400">
            One-click bundles of caption style, effects and transitions — tuned for each content niche.
          </p>
        </div>
        <button
          onClick={() => toast("Template builder coming in v2")}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> Create Template
        </button>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {TEMPLATES.map((t) => (
          <div
            key={t.id}
            className="group overflow-hidden rounded-3xl border border-line bg-panel transition hover:border-violet-500/40"
          >
            {/* Preview */}
            <div className={`relative h-44 bg-gradient-to-br ${t.gradient}`}>
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-x-4 bottom-4 text-center">
                <p
                  className="text-lg font-black uppercase text-white"
                  style={{ textShadow: "0 3px 0 #000, 0 0 16px rgba(0,0,0,0.9)" }}
                >
                  This changes everything
                </p>
              </div>
              {t.popular && (
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  <Flame className="h-3 w-3" /> POPULAR
                </span>
              )}
              <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white">
                9:16
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-base font-extrabold text-zinc-50">{t.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{t.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[10px] font-semibold text-zinc-300">
                  <Captions className="h-3 w-3 text-violet-300" />
                  {CAPTION_STYLES.find((s) => s.id === t.captionStyle)?.name}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[10px] font-semibold text-zinc-300">
                  <Wand2 className="h-3 w-3 text-fuchsia-300" /> {t.effects.length} effects
                </span>
                <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[10px] font-semibold text-zinc-300">
                  <Repeat className="h-3 w-3 text-sky-300" />
                  {TRANSITIONS.find((x) => x.id === t.transition)?.name}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-line px-2 py-0.5 text-[10px] text-zinc-500">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  setApplied(t.id);
                  toast(`Template "${t.name}" set as default`);
                }}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition ${
                  applied === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-violet-600 text-white hover:bg-violet-500"
                }`}
              >
                {applied === t.id ? (
                  <>
                    <Check className="h-4 w-4" /> Applied
                  </>
                ) : (
                  "Use Template"
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
