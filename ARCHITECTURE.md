# ClipForge — AI Video Clipping Platform
## Complete Architecture Plan & Product Roadmap

**Version:** 1.0 (MVP) · **Date:** December 2026
**Vision:** Turn any long-form video (YouTube, TikTok, Instagram, or file upload) into 10+ viral-ready short clips — automatically — with human-quality editing: hooks, captions, effects, transitions, and character tracking.

---

## 1. Product Overview

ClipForge is an AI SaaS platform that automates the most time-consuming part of short-form content creation: finding the best moments in long videos and editing them into scroll-stopping clips.

**Core loop:**
1. User pastes a social link or uploads a video
2. AI downloads, transcribes, and analyzes the content
3. AI detects key moments and scores each by viral potential
4. AI generates hooks, captions, effects, and templates
5. User fine-tunes in the editor and exports for TikTok / Reels / Shorts

---

## 2. Feature List

### 2.1 MVP (Built ✅)
| Feature | Description |
|---|---|
| Multi-source ingest | YouTube, TikTok, Instagram links + MP4/MOV upload |
| Platform auto-detection | URL parsing identifies the source platform |
| AI analysis pipeline | Fetch → transcribe → detect moments → score → hooks → previews |
| Smart clip detection | Finds emotional peaks, stories, insights, controversies |
| Viral score (0–100) | ML-ranked by predicted retention & shareability |
| AI hook generation | Scroll-stopping first-3-seconds text + A/B variants |
| Auto captions | Word-by-word karaoke sync, 5 styles (Hormozi, MrBeast, Karaoke, Minimal, Neon) |
| Caption settings | Font size, position, highlight color |
| Clipping effects | Punch-in zoom, auto-zoom, blur background, energy shake, glow border, speed ramp |
| Transitions | Hard cut, zoom whip, slide, blur fade, glitch |
| Templates | One-click bundles per niche (Podcast, Fitness, Finance, Comedy…) |
| Character tracking | Face/speaker detection with auto-crop + smoothing control |
| Timeline editor | Segment blocks, playhead, click-to-seek |
| Batch export | Render queue with live progress, multiple aspect ratios |
| Settings | BYO API keys, model selection, render quality |

### 2.2 v2 — "Humanized Production" (Planned)
- **B-roll suggestions:** AI inserts relevant stock footage over abstract lines
- **Sound effects & music:** Auto SFX on emphasis words, trending audio matching
- **Silence & filler removal:** Cuts "um", "uh", dead air automatically
- **Auto-reframe:** Smart 9:16 crop using speaker + subject detection
- **Multi-language captions:** Translate captions (Sinhala, Tamil, Hindi, Spanish…) with native styling
- **Hook A/B testing:** Generate 3 hook variants, track which wins per platform
- **Trend radar:** Suggests topics/hooks trending in the user's niche this week
- **Auto-posting:** Schedule directly to TikTok / Instagram / YouTube Shorts
- **Team workspaces:** Shared projects, comments, approval flow

### 2.3 v3 — Scale & Intelligence
- **Predictive analytics:** Forecast views per clip before posting
- **Competitor clip mining:** Analyze viral clips from other creators in the niche
- **Brand kits:** Saved fonts, colors, logos, intros per brand
- **API for developers:** Programmatic clip generation
- **Mobile app:** Capture → clip → post from phone

---

## 3. System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js)                     │
│  Dashboard · New Project · Analysis · Clips · Editor ·        │
│  Templates · Export Queue · Settings                          │
└───────────────┬──────────────────────────────┬────────────────┘
                │ REST / WebSocket             │ Uploads
┌───────────────▼──────────────┐   ┌───────────▼──────────────┐
│      API GATEWAY (Next.js    │   │   OBJECT STORAGE (S3)    │
│      API Routes / tRPC)      │   │   Videos, renders, thumbs│
└───┬──────────┬──────────┬────┘   └──────────────────────────┘
    │          │          │
┌───▼───┐  ┌───▼────┐  ┌──▼───────────────┐
│ AUTH  │  │ QUEUE  │  │  AI PIPELINE     │
│Clerk/ │  │BullMQ/ │  │  Workers (GPU)   │
│NextAuth│ │Redis   │  │                  │
└───────┘  └───┬────┘  │ 1. yt-dlp fetch  │
               │       │ 2. FFmpeg audio  │
          ┌────▼────┐  │ 3. Whisper STT   │
          │DATABASE │  │ 4. Moment detect │
          │Postgres │  │ 5. Viral scoring │
          │+ Prisma │  │ 6. Hook gen (LLM)│
          └─────────┘  │ 7. Face tracking │
                       │ 8. FFmpeg render │
                       └──────────────────┘
```

### 3.1 Frontend
- **Next.js 14 (App Router) + React 18 + TypeScript**
- **Tailwind CSS** for design system (dark theme, violet/fuchsia brand)
- **Lucide icons**, CSS keyframe animations (pop, zoom-pulse, face-track, marquee)
- Client-side video preview with `<video>` + caption overlay synced via `onTimeUpdate`
- State: React Context + localStorage for MVP; Zustand/Redux in production

### 3.2 Backend (Production)
- **API:** Next.js API routes or standalone Node (NestJS) behind a gateway
- **Queue:** BullMQ + Redis for long-running AI/render jobs, WebSocket progress updates
- **Database:** PostgreSQL (projects, clips, templates, users, jobs) via Prisma
- **Storage:** S3-compatible buckets (source videos, renders, thumbnails) with signed URLs
- **Auth:** Clerk or NextAuth with Google login; Stripe for subscriptions

### 3.3 AI Pipeline (Workers)
| Stage | Tech | Output |
|---|---|---|
| Fetch | `yt-dlp` | Source MP4 + metadata |
| Audio extract | FFmpeg | 16kHz WAV |
| Transcription | Whisper v3 / AssemblyAI | Word-level timestamps |
| Moment detection | LLM + audio energy + transcript semantics | Candidate segments |
| Viral scoring | Fine-tuned classifier (retention features) | 0–100 score per clip |
| Hook generation | GPT-4o / Claude | Hook + 3 variants |
| Face tracking | MediaPipe / YOLOv8 | Speaker bounding boxes |
| Caption styling | Template engine | ASS/SRT + burned-in render |
| Rendering | FFmpeg (GPU-accelerated) | Final MP4 per aspect ratio |

### 3.4 Rendering Engine
FFmpeg filter chains per effect:
- **Punch-in zoom:** `scale` + `crop` keyframes on emphasis timestamps
- **Blur background:** split filter — blurred scaled copy behind sharp center crop
- **Auto-reframe:** crop window follows face-track coordinates with smoothing (lerp)
- **Captions:** `ass` filter with per-word karaoke timing
- **Transitions:** `xfade` between stitched segments
- **Speed ramp:** `setpts` with ramping factor on emotional lines

---

## 4. Database Schema (Core)

```sql
users        (id, email, plan, api_keys_encrypted, created_at)
projects     (id, user_id, title, source_url, platform, status, settings_json)
clips        (id, project_id, title, hook, start_time, duration, viral_score,
              transcript_json, caption_style, effects_json, transition,
              tracking_enabled, status)
templates    (id, name, niche, caption_style, effects_json, transition, is_public)
exports      (id, clip_id, format, resolution, file_url, status, created_at)
jobs         (id, project_id, type, status, progress, logs_json)
```

---

## 5. API Design (Key Endpoints)

```
POST /api/projects            → create project (link or upload)
POST /api/projects/:id/analyze→ start AI pipeline (returns jobId)
GET  /api/jobs/:id            → poll progress (or WS stream)
GET  /api/projects/:id/clips  → list clips with scores
PATCH /api/clips/:id          → update captions/effects/template
POST /api/clips/:id/export    → queue render
GET  /api/exports/:id         → download URL
```

---

## 6. Tech Stack Summary

| Layer | Choice |
|---|---|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes → NestJS (scale-out) |
| DB | PostgreSQL + Prisma |
| Queue | BullMQ + Redis |
| Storage | S3 (signed URLs) |
| AI | Whisper v3, GPT-4o/Claude, MediaPipe, custom scoring model |
| Rendering | FFmpeg (NVENC GPU) |
| Auth/Billing | Clerk + Stripe |
| Hosting | Vercel (frontend) + Fly.io/Render (workers) |

---

## 7. Roadmap

| Phase | Timeline | Milestones |
|---|---|---|
| **MVP (this build)** | Now | Full UI, simulated AI pipeline, editor, templates, export queue |
| **Alpha** | +4 weeks | Real yt-dlp + Whisper integration, FFmpeg rendering, auth |
| **Beta** | +8 weeks | Billing, auto-posting, B-roll + SFX, multi-language captions |
| **Launch** | +12 weeks | Public launch, Product Hunt, creator partnerships |
| **Scale** | +6 months | Predictive analytics, API, mobile app, team workspaces |

---

## 8. Monetization

- **Free:** 10 clips/month, watermark, 720p
- **Pro ($19/mo):** 100 clips, no watermark, 1080p, all templates, auto-posting
- **Creator ($39/mo):** 500 clips, 4K, trend radar, priority rendering
- **Agency ($99/mo):** 5 seats, brand kits, API access

---

## 9. Legal & Compliance Notes

- Only process content the user owns or has rights to (YouTube/TikTok/Instagram ToS restrict downloading — use official APIs where possible, or require user-uploaded files for full compliance)
- Copyright: clips are transformative works; add attribution options
- Privacy: encrypt API keys at rest; GDPR/CCPA deletion endpoints
- Content policy: no scraping of private content; respect platform rate limits

---

## 10. What the MVP Demonstrates

The running MVP in this workspace is a **fully interactive frontend** with a simulated AI pipeline:
- Dashboard with stats, projects, top clips, hook generator
- New Project with platform auto-detection and AI feature toggles
- Animated analysis pipeline with live console logs
- 10 AI-detected clips with viral scores, hooks, and transcripts
- Full editor: live video preview, word-by-word caption sync, 5 caption styles,
  6 effects, 5 transitions, 6 templates, character tracking, hook editor, timeline
- Template library, export queue with live rendering progress, settings with API keys

**Next step to production:** wire the UI to the backend services in §3.2–3.3
(yt-dlp → Whisper → scoring → FFmpeg) using the API contract in §5.
