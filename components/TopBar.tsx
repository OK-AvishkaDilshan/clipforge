"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, Plus } from "lucide-react";

const TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/new-project": "New Project",
  "/analysis": "AI Analysis",
  "/clips": "AI Clips",
  "/editor": "Clip Editor",
  "/templates": "Template Library",
  "/export": "Export Queue",
  "/settings": "Settings",
};

export default function TopBar() {
  const pathname = usePathname();
  const title = TITLES[pathname] || "ClipForge";

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-line bg-ink/80 px-8 py-4 backdrop-blur-xl">
      <h1 className="text-xl font-bold tracking-tight text-zinc-50">{title}</h1>
      <div className="ml-4 hidden flex-1 max-w-md items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2 md:flex">
        <Search className="h-4 w-4 text-zinc-500" />
        <input
          placeholder="Search projects, clips, hooks…"
          className="w-full bg-transparent text-sm text-zinc-200 placeholder-zinc-500 outline-none"
        />
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button className="relative rounded-xl border border-line bg-panel p-2.5 text-zinc-400 transition hover:text-zinc-100">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-fuchsia-500" />
        </button>
        <Link
          href="/new-project"
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> New Project
        </Link>
      </div>
    </header>
  );
}
