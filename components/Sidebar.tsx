"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Scissors,
  LayoutTemplate,
  Rocket,
  Settings,
  Zap,
  Crown,
} from "lucide-react";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/new-project", label: "New Project", icon: PlusCircle },
  { href: "/clips", label: "AI Clips", icon: Scissors },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/export", label: "Export Queue", icon: Rocket },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-line bg-panel">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-900/50">
          <Scissors className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-lg font-extrabold leading-none tracking-tight">
            Clip<span className="text-violet-400">Forge</span>
          </p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-zinc-500">
            AI Video Clipping
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "bg-violet-600/15 text-violet-300 border border-violet-500/30"
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100 border border-transparent"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              {item.label}
              {item.label === "AI Clips" && (
                <span className="ml-auto rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  10
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Usage card */}
      <div className="mx-3 mb-3 rounded-2xl border border-line bg-panel2 p-4">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-amber-400" />
          <p className="text-xs font-bold text-zinc-200">AI Credits</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
        </div>
        <p className="mt-2 text-[11px] text-zinc-500">36 / 50 clips this month</p>
        <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 py-2 text-xs font-bold text-white transition hover:opacity-90">
          <Crown className="h-3.5 w-3.5" /> Upgrade to Pro
        </button>
      </div>

      {/* User */}
      <div className="flex items-center gap-3 border-t border-line px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-600 text-sm font-bold text-white">
          K
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-zinc-100">Kasun Perera</p>
          <p className="truncate text-xs text-zinc-500">kasun@clipforge.io</p>
        </div>
      </div>
    </aside>
  );
}
