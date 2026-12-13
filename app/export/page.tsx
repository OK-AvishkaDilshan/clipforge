"use client";

import { useEffect, useState } from "react";
import { Download, CheckCircle2, Loader2, Clock, Rocket, FileVideo, HardDrive } from "lucide-react";
import { CLIPS } from "@/lib/data";
import { useToast } from "@/components/Toast";

interface Job {
  id: string;
  title: string;
  format: string;
  status: "rendering" | "queued" | "done";
  progress: number;
}

const INITIAL_JOBS: Job[] = [
  { id: "j1", title: "The $10K Mistake Every Beginner Makes", format: "MP4 · 1080×1920", status: "rendering", progress: 64 },
  { id: "j2", title: "I Tried Waking Up at 4AM for 30 Days", format: "MP4 · 1080×1920", status: "queued", progress: 0 },
  { id: "j3", title: "How I Got 1M Views With 0 Followers", format: "MP4 · 1080×1920", status: "queued", progress: 0 },
];

const DONE = [
  { title: "Why Your Morning Routine Is Wrong", meta: "MP4 · 1080×1920 · 48MB · 2h ago" },
  { title: "The Truth About Passive Income", meta: "MP4 · 1080×1080 · 31MB · 5h ago" },
  { title: "The 3-Second Rule That Changed Everything", meta: "MP4 · 1080×1920 · 39MB · Yesterday" },
];

export default function Export() {
  const toast = useToast();
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [format, setFormat] = useState("1080×1920 (9:16)");

  useEffect(() => {
    const iv = setInterval(() => {
      setJobs((prev) => {
        const next = [...prev];
        const active = next.find((j) => j.status === "rendering");
        if (active) {
          active.progress = Math.min(active.progress + Math.random() * 6, 100);
          if (active.progress >= 100) {
            active.status = "done";
            const queued = next.find((j) => j.status === "queued");
            if (queued) queued.status = "rendering";
          }
        }
        return next;
      });
    }, 900);
    return () => clearInterval(iv);
  }, []);

  const doneCount = jobs.filter((j) => j.status === "done").length;

  return (
    <div className="space-y-6">
      {/* Batch export */}
      <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-violet-500/25 bg-gradient-to-r from-violet-950/50 to-panel p-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
          <Rocket className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-white">Batch Export</h2>
          <p className="text-sm text-zinc-400">
            Render all {CLIPS.length} clips at once and download them as a ZIP.
          </p>
        </div>
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="rounded-xl border border-line bg-ink px-3 py-2.5 text-sm font-semibold text-zinc-200 outline-none focus:border-violet-500/60"
        >
          <option>1080×1920 (9:16)</option>
          <option>1080×1080 (1:1)</option>
          <option>1920×1080 (16:9)</option>
          <option>720×1280 (9:16 · fast)</option>
        </select>
        <button
          onClick={() => toast(`Batch export started · ${format}`)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90"
        >
          <Download className="h-4 w-4" /> Export All
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Queue */}
        <section className="rounded-3xl border border-line bg-panel p-6">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-50">
            <Loader2 className="h-5 w-5 text-violet-400" /> Render Queue
            {doneCount > 0 && (
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-300">
                {doneCount} finished
              </span>
            )}
          </h3>
          <div className="mt-5 space-y-3">
            {jobs.map((j) => (
              <div key={j.id} className="rounded-2xl border border-line bg-ink/50 p-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      j.status === "done"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : j.status === "rendering"
                          ? "bg-violet-500/15 text-violet-300"
                          : "bg-white/5 text-zinc-500"
                    }`}
                  >
                    {j.status === "done" ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : j.status === "rendering" ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Clock className="h-5 w-5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-zinc-100">{j.title}</p>
                    <p className="text-xs text-zinc-500">{j.format}</p>
                  </div>
                  <span className="text-sm font-extrabold text-zinc-200">{Math.round(j.progress)}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      j.status === "done"
                        ? "bg-emerald-500"
                        : "bg-gradient-to-r from-violet-500 to-fuchsia-500"
                    }`}
                    style={{ width: `${j.progress}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-semibold capitalize text-zinc-500">
                  {j.status === "done" ? "Ready to download" : j.status === "rendering" ? "Rendering with FFmpeg…" : "Waiting in queue"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Completed */}
        <section className="rounded-3xl border border-line bg-panel p-6">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-50">
            <FileVideo className="h-5 w-5 text-emerald-400" /> Completed Exports
          </h3>
          <div className="mt-5 space-y-3">
            {DONE.map((d) => (
              <div key={d.title} className="flex items-center gap-3 rounded-2xl border border-line bg-ink/50 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-zinc-100">{d.title}</p>
                  <p className="text-xs text-zinc-500">{d.meta}</p>
                </div>
                <button
                  onClick={() => toast("Download started")}
                  className="flex items-center gap-1.5 rounded-lg border border-line bg-panel2 px-3 py-2 text-xs font-bold text-zinc-200 transition hover:border-violet-500/50 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" /> MP4
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-ink/50 p-4">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-zinc-400" />
              <p className="text-sm font-bold text-zinc-100">Cloud Storage</p>
              <span className="ml-auto text-xs font-semibold text-zinc-500">2.4 GB of 10 GB</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
              <div className="h-full w-[24%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            </div>
            <p className="mt-2 text-[11px] text-zinc-500">Exports are kept for 30 days on the Free plan.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
