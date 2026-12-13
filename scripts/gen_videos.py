#!/usr/bin/env python3
"""Generate demo vertical videos: animated gradient + scrolling text + headline overlays."""
import os, math, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont

import shutil, sys

FF = "/home/user/bin/ffmpeg"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
OUT = "/tmp/clipforge_videos"
FINAL = "/home/user/clipforge/public/videos"
ASSETS = "/tmp/clipforge_assets"
W, H, DUR = 432, 768, 65
FPS = 15

# skip videos already done
import os
todo = sys.argv[1:] if len(sys.argv) > 1 else None

VIDEOS = [
    dict(name="ForBiggerBlazes", c0="0x7f1d1d", c1="0x9a3412", c2="0x1c1917",
         headline="THE $10K MISTAKE EVERY BEGINNER MAKES", sub="wait for it..."),
    dict(name="ForBiggerEscapes", c0="0x0c4a6e", c1="0x155e75", c2="0x052e2b",
         headline="I QUIT MY JOB AND THIS HAPPENED", sub="story time"),
    dict(name="ForBiggerFun", c0="0x6d28d9", c1="0x9d174d", c2="0x1e1b4b",
         headline="THIS CHANGES EVERYTHING", sub="you need to hear this"),
    dict(name="ForBiggerJoyrides", c0="0x3f6212", c1="0x854d0e", c2="0x052e16",
         headline="30 DAYS AT 4AM: THE TRUTH", sub="day 30 results"),
    dict(name="ForBiggerMeltdowns", c0="0x831843", c1="0x4c1d95", c2="0x1e1b4b",
         headline="WHY YOUR HOOK IS FAILING", sub="steal this formula"),
]


def text_png(text, fontsize, maxw, alpha=255, out_path=None, pad=10, stroke=4):
    font = ImageFont.truetype(FONT, fontsize)
    # wrap
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if font.getbbox(t)[2] <= maxw - 2 * pad:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    # measure
    dummy = Image.new("RGBA", (10, 10))
    dd = ImageDraw.Draw(dummy)
    widths, heights, bboxes = [], [], []
    for ln in lines:
        bb = dd.textbbox((0, 0), ln, font=font, stroke_width=stroke)
        widths.append(bb[2] - bb[0]); heights.append(bb[3] - bb[1]); bboxes.append(bb)
    tw = max(widths) + 2 * pad
    th = sum(heights) + (len(lines) - 1) * 8 + 2 * pad
    img = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    y = pad
    for i, ln in enumerate(lines):
        x = (tw - widths[i]) // 2
        d.text((x, y - bboxes[i][1]), ln, font=font, fill=(255, 255, 255, alpha),
               stroke_width=stroke, stroke_fill=(0, 0, 0, min(255, alpha)))
        y += heights[i] + 8
    if out_path:
        img.save(out_path)
        return out_path, img.size
    return img, img.size


def badge_png(on, out_path):
    img = Image.new("RGBA", (420, 54), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if on:
        d.rounded_rectangle((0, 0, 419, 53), radius=26, fill=(0, 0, 0, 140),
                            outline=(255, 255, 255, 180), width=2)
    else:
        d.rounded_rectangle((0, 0, 419, 53), radius=26, fill=(0, 0, 0, 60),
                            outline=(255, 255, 255, 60), width=2)
    font = ImageFont.truetype(FONT, 20)
    txt = "CLIPFORGE DEMO CLIP"
    bb = d.textbbox((0, 0), txt, font=font)
    d.text(((420 - (bb[2] - bb[0])) / 2, 27 - (bb[3] - bb[1]) / 2 - bb[1]), txt,
           font=font, fill=(255, 255, 255, 230 if on else 100))
    img.save(out_path)


def gen(v):
    name = v["name"]
    adir = os.path.join(ASSETS, name)
    os.makedirs(adir, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)

    # assets
    s1, s1sz = text_png(v["sub"], 40, W - 40, alpha=70, out_path=f"{adir}/s1.png")
    s2, s2sz = text_png("▶  " + v["sub"] + "  ◀", 28, W - 80, alpha=45, out_path=f"{adir}/s2.png")
    heads = []
    for i, a in enumerate([64, 128, 191, 225, 255], start=1):
        p, sz = text_png(v["headline"], 56, W - 40, alpha=a, out_path=f"{adir}/h{i}.png")
        heads.append((p, sz))
    badge_png(True, f"{adir}/b1.png")
    badge_png(False, f"{adir}/b2.png")

    # fade-in windows for headline
    wins = [(1.0, 1.6), (1.6, 2.2), (2.2, 2.8), (2.8, 3.4)]
    fc = []
    prev = "[0:v]"
    # scrolling line 1
    fc.append(f"{prev}[1:v]overlay=x=(W-w)/2:y='H-mod(t*65\\,H+h+90)'[a0]")
    # scrolling line 2 (offset phase)
    fc.append(f"[a0][2:v]overlay=x=(W-w)/2:y='H-mod(t*42+380\\,H+h+90)'[a1]")
    src = "[a1]"
    for i in range(5):
        en = f"enable='between(t\\,{wins[i][0]}\\,{wins[i][1]})'" if i < 4 else "enable='between(t\\,3.4\\,9999)'"
        tgt = f"[e{i}]"
        fc.append(f"{src}[{i+3}:v]overlay=x=(W-w)/2:y=(H-h)/2:{en}{tgt}")
        src = tgt
    # blinking badge
    fc.append(f"{src}[8:v]overlay=x=(W-w)/2:y=H-100:enable='1-mod(floor(t*2)\\,2)'[b0]")
    fc.append(f"[b0][9:v]overlay=x=(W-w)/2:y=H-100:enable='mod(floor(t*2)\\,2)'[b1]")
    fc.append("[b1]vignette=PI/4.5[v]")
    fc.append("[10:a]volume=0.05[aout]")
    filter_complex = ";".join(fc)

    cmd = [FF, "-y", "-hide_banner", "-loglevel", "error",
           "-f", "lavfi", "-t", str(DUR), "-i",
           f"gradients=s={W}x{H}:c0={v['c0']}:c1={v['c1']}:c2={v['c2']}:speed=0.05:d={DUR}"]
    imgs = [s1, s2] + [h[0] for h in heads] + [f"{adir}/b1.png", f"{adir}/b2.png"]
    for p in imgs:
        cmd += ["-loop", "1", "-t", str(DUR), "-i", p]
    cmd += ["-f", "lavfi", "-t", str(DUR), "-i", "sine=frequency=196:duration=%d" % DUR,
            "-filter_complex", filter_complex,
            "-map", "[v]", "-map", "[aout]",
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "ultrafast", "-crf", "30",
            "-r", str(FPS), "-c:a", "aac", "-b:a", "48k",
            f"{OUT}/{name}.mp4"]
    print("generating", name, "...", flush=True)
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print("FAILED", name, r.stderr[-2000:], flush=True)
        return False
    shutil.move(f"{OUT}/{name}.mp4", f"{FINAL}/{name}.mp4")
    sz = os.path.getsize(f"{FINAL}/{name}.mp4")
    print(f"OK {name} {sz//1024}KB", flush=True)
    return True


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(FINAL, exist_ok=True)
    vids = [v for v in VIDEOS if todo is None or v["name"] in todo]
    ok = True
    for v in vids:
        ok = gen(v) and ok
    print("ALL DONE" if ok else "ERRORS")
