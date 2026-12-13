export interface CaptionSegment {
  start: number;
  end: number;
  text: string;
}

export type CaptionStyleId = "hormozi" | "beast" | "karaoke" | "minimal" | "neon";

export interface Clip {
  id: string;
  title: string;
  hook: string;
  duration: number; // seconds
  startTime: number; // offset in source video
  viralScore: number; // 0-100
  platform: "YouTube" | "TikTok" | "Instagram";
  category: string;
  views: string;
  sentiment: string;
  gradient: string;
  videoUrl: string;
  script: string; // sentences separated by |
  captionStyle: CaptionStyleId;
  effects: string[];
  transition: string;
  tracking: boolean;
  hookStyle: string;
}

export interface Template {
  id: string;
  name: string;
  desc: string;
  captionStyle: CaptionStyleId;
  effects: string[];
  transition: string;
  gradient: string;
  popular?: boolean;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  source: string;
  platform: string;
  clips: number;
  date: string;
  gradient: string;
  status: string;
  progress: number;
}
