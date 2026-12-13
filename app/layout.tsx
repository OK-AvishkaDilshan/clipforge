import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: "ClipForge — AI Video Clipping Platform",
  description:
    "Turn long videos into viral short clips with AI. Auto captions, hooks, effects, templates and character tracking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink text-zinc-100 antialiased">
        <ToastProvider>
          <Sidebar />
          <div className="ml-60 min-h-screen">
            <TopBar />
            <main className="px-8 py-6">{children}</main>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
