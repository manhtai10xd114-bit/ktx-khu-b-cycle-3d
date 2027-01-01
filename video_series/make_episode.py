#!/usr/bin/env python3
"""
Reusable AI Anime Episode Renderer (Tập 1 -> Tập N)
Usage:
  python3 make_episode.py episodes/ep01.json output_ep01.mp4

Creates a crisp 1280x720 24fps H.264 + AAC MP4 with:
- Smooth Ken Burns pan/zoom per scene
- Crossfade transitions between scenes
- Title card intro & Vietnamese subtitles (Pillow + DejaVu Sans Bold)
- Warm synthesized ambient chord soundtrack (pure Python WAV -> AAC)
"""
import json
import math
import os
import struct
import subprocess
import sys
import tempfile
import wave
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1280, 720
FPS = 24
FADE_SEC = 0.7

FONT_BOLD_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
]
FONT_REG_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
]


def find_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def make_ambient_wav(path, duration_sec):
    sr = 22050
    n_samples = int(sr * duration_sec)
    # Warm major/minor nostalgic anime progression (C - Am - F - G)
    chords = [
        [261.63, 329.63, 392.00, 523.25],
        [220.00, 261.63, 329.63, 440.00],
        [174.61, 220.00, 261.63, 349.23],
        [196.00, 246.94, 293.66, 392.00],
    ]
    chord_len = 4.0
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sr
            ci = int(t / chord_len) % len(chords)
            lt = t % chord_len
            # Smooth envelope per chord
            env = math.sin(min(1.0, lt / 0.9) * math.pi / 2.0) * (1.0 - max(0.0, (lt - 2.6) / 1.4))
            # Master fade in/out
            master = min(1.0, t / 1.2) * min(1.0, (duration_sec - t) / 1.8)
            val = 0.0
            for fi, f in enumerate(chords[ci]):
                w = 0.42 if fi == 0 else 0.24
                val += w * math.sin(2.0 * math.pi * f * t)
                val += w * 0.18 * math.sin(2.0 * math.pi * (f * 2.0) * t)
            # Soft sparkle chime note
            note_idx = int(t / 1.0) % len(chords[ci])
            nt = t % 1.0
            chime = 0.12 * math.exp(-nt * 4.5) * math.sin(2.0 * math.pi * chords[ci][note_idx] * 2.0 * t)
            sample = max(-0.95, min(0.95, (val * env * 0.28 + chime) * master))
            frames += struct.pack("<h", int(sample * 32767))
        wf.writeframes(frames)


def wrap_text(draw, text, font, max_w):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def load_cover_image(path, target_w, target_h):
    im = Image.open(path).convert("RGB")
    src_r = im.width / im.height
    dst_r = target_w / target_h
    if src_r > dst_r:
        nh = target_h
        nw = int(nh * src_r)
    else:
        nw = target_w
        nh = int(nw / src_r)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    return im.crop((left, top, left + target_w, top + target_h))


def render_ken_burns(src_im, progress, preset):
    # Subtle smooth zoom + pan
    if preset == "zoom_in_left":
        scale = 1.0 + 0.10 * progress
        px, py = -0.02 * progress, -0.01 * progress
    elif preset == "zoom_out_right":
        scale = 1.10 - 0.10 * progress
        px, py = 0.02 * (1 - progress), 0.005 * progress
    elif preset == "pan_up":
        scale = 1.08
        px, py = 0.01 * (progress - 0.5), 0.025 * (1 - progress) - 0.01
    else:
        scale = 1.0 + 0.09 * progress
        px, py = 0.0, 0.0

    cw = W / scale
    ch = H / scale
    cx = W * (0.5 + px)
    cy = H * (0.5 + py)
    x0 = max(0.0, min(W - cw, cx - cw / 2))
    y0 = max(0.0, min(H - ch, cy - ch / 2))
    return src_im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.Resampling.BILINEAR)


def draw_overlay(frame, tag, subtitle, ep_badge, fonts, fade_alpha=1.0):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)

    # Bottom gradient for crisp subtitle legibility
    grad_start = int(H * 0.66)
    for y in range(grad_start, H):
        ratio = max(0.0, (y - grad_start) / (H - grad_start))
        a = int((ratio ** 1.35) * 195 * max(0.0, min(1.0, fade_alpha)))
        d.line([(0, y), (W, y)], fill=(5, 10, 22, a))

    # Top letterbox subtle gradient
    for y in range(0, 88):
        a = int((1 - y / 88) * 140)
        d.line([(0, y), (W, y)], fill=(5, 10, 22, a))

    # Cinematic letterbox bars
    d.rectangle([0, 0, W, 28], fill=(0, 0, 0, 255))
    d.rectangle([0, H - 28, W, H], fill=(0, 0, 0, 255))

    # Top-left episode pill badge
    if ep_badge:
        bx, by = 34, 42
        tw = d.textlength(ep_badge, font=fonts["badge"])
        d.rounded_rectangle([bx, by, bx + tw + 34, by + 30], radius=15, fill=(15, 23, 42, 180), outline=(255, 255, 255, 70), width=1)
        d.ellipse([bx + 11, by + 11, bx + 19, by + 19], fill=(244, 63, 94, 255))
        d.text((bx + 26, by + 7), ep_badge, font=fonts["badge"], fill=(248, 250, 252, 255))

    # Scene tag + wrapped Vietnamese subtitle
    if tag:
        tw = d.textlength(tag, font=fonts["tag"])
        d.text(((W - tw) / 2, H - 134), tag, font=fonts["tag"], fill=(251, 191, 36, int(255 * fade_alpha)))

    if subtitle:
        lines = wrap_text(d, subtitle, fonts["sub"], W - 180)
        y = H - 102 if len(lines) <= 2 else H - 120
        for line in lines[:3]:
            lw = d.textlength(line, font=fonts["sub"])
            tx = (W - lw) / 2
            d.text((tx + 2, y + 2), line, font=fonts["sub"], fill=(0, 0, 0, int(220 * fade_alpha)))
            d.text((tx, y), line, font=fonts["sub"], fill=(255, 255, 255, int(255 * fade_alpha)))
            y += 33

    return Image.alpha_composite(frame.convert("RGBA"), overlay).convert("RGB")


def render_title_card(bg_im, eyebrow, title, subtitle, fonts, progress):
    blur = bg_im.filter(ImageFilter.GaussianBlur(radius=10))
    overlay = Image.new("RGBA", (W, H), (4, 8, 20, 175))
    d = ImageDraw.Draw(overlay)
    alpha = int(255 * min(1.0, progress / 0.28) * min(1.0, (1.0 - progress) / 0.22 + 0.001))
    alpha = max(0, min(255, alpha))

    ew = d.textlength(eyebrow, font=fonts["tag"])
    d.text(((W - ew) / 2, 240), eyebrow, font=fonts["tag"], fill=(56, 189, 248, alpha))

    tw = d.textlength(title, font=fonts["title"])
    d.text(((W - tw) / 2 + 2, 286 + 2), title, font=fonts["title"], fill=(0, 0, 0, alpha))
    d.text(((W - tw) / 2, 286), title, font=fonts["title"], fill=(255, 255, 255, alpha))

    lines = wrap_text(d, subtitle, fonts["card_sub"], 760)
    y = 374
    for line in lines:
        lw = d.textlength(line, font=fonts["card_sub"])
        d.text(((W - lw) / 2, y), line, font=fonts["card_sub"], fill=(203, 213, 225, alpha))
        y += 30

    d.rectangle([0, 0, W, 28], fill=(0, 0, 0, 255))
    d.rectangle([0, H - 28, W, H], fill=(0, 0, 0, 255))
    return Image.alpha_composite(blur.convert("RGBA"), overlay).convert("RGB")


def main():
    if len(sys.argv) < 3:
        print("Usage: python3 make_episode.py <episode.json> <output.mp4>")
        sys.exit(1)

    spec_path = sys.argv[1]
    out_mp4 = sys.argv[2]
    base_dir = os.path.dirname(os.path.abspath(spec_path))

    with open(spec_path, "r", encoding="utf-8") as f:
        ep = json.load(f)

    fonts = {
        "title": find_font(FONT_BOLD_CANDIDATES, 52),
        "card_sub": find_font(FONT_REG_CANDIDATES, 22),
        "sub": find_font(FONT_BOLD_CANDIDATES, 25),
        "tag": find_font(FONT_BOLD_CANDIDATES, 15),
        "badge": find_font(FONT_BOLD_CANDIDATES, 13),
    }

    scenes = ep["scenes"]
    src_images = []
    for sc in scenes:
        img_path = sc["image"]
        if not os.path.isabs(img_path):
            img_path = os.path.join(base_dir, img_path)
        src_images.append(load_cover_image(img_path, W, H))

    intro_sec = float(ep.get("intro_sec", 3.0))
    outro_sec = float(ep.get("outro_sec", 2.5))
    total_sec = intro_sec + sum(float(s["duration"]) for s in scenes) + outro_sec

    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "music.wav")
        make_ambient_wav(wav_path, total_sec)

        cmd = [
            "ffmpeg", "-y",
            "-f", "rawvideo",
            "-vcodec", "rawvideo",
            "-pix_fmt", "rgb24",
            "-s", f"{W}x{H}",
            "-r", str(FPS),
            "-i", "-",
            "-i", wav_path,
            "-c:v", "libx264",
            "-preset", "medium",
            "-crf", "22",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "128k",
            "-shortest",
            "-movflags", "+faststart",
            out_mp4,
        ]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

        # 1. Intro title card
        intro_frames = int(intro_sec * FPS)
        for i in range(intro_frames):
            fr = render_title_card(
                src_images[0],
                ep.get("eyebrow", "PHIM NGẮN HOẠT HÌNH AI"),
                ep["title"],
                ep.get("subtitle", ""),
                fonts,
                i / max(1, intro_frames - 1),
            )
            proc.stdin.write(fr.tobytes())

        # 2. Main scenes with Ken Burns + crossfade
        fade_frames = int(FADE_SEC * FPS)
        prev_tail_frame = None
        for idx, sc in enumerate(scenes):
            n_frames = int(float(sc["duration"]) * FPS)
            preset = sc.get("motion", "zoom_in_left")
            tag = sc.get("tag", f"CẢNH {idx + 1} / {len(scenes)}")
            sub = sc.get("subtitle", "")
            for i in range(n_frames):
                p = i / max(1, n_frames - 1)
                kb = render_ken_burns(src_images[idx], p, preset)
                sub_alpha = min(1.0, i / 12.0) * min(1.0, (n_frames - 1 - i) / 10.0)
                fr = draw_overlay(kb, tag, sub, ep.get("badge", "500 AE LÀNG ĐẠI HỌC"), fonts, sub_alpha)
                if prev_tail_frame is not None and i < fade_frames:
                    a = (i + 1) / (fade_frames + 1)
                    fr = Image.blend(prev_tail_frame, fr, a)
                proc.stdin.write(fr.tobytes())
                if i == n_frames - 1:
                    prev_tail_frame = kb

        # 3. Outro card ("Hẹn gặp Tập tiếp theo")
        outro_frames = int(outro_sec * FPS)
        for i in range(outro_frames):
            fr = render_title_card(
                src_images[-1],
                ep.get("outro_eyebrow", "CÒN TIẾP..."),
                ep.get("outro_title", "Hẹn gặp ở Tập tiếp theo"),
                ep.get("outro_subtitle", "500 Anh Em Làng Đại Học · ĐHQG-HCM"),
                fonts,
                i / max(1, outro_frames - 1),
            )
            proc.stdin.write(fr.tobytes())

        proc.stdin.close()
        err = proc.stderr.read().decode("utf-8", errors="ignore")
        rc = proc.wait()
        if rc != 0:
            print("ffmpeg error:", err[-1500:], file=sys.stderr)
            sys.exit(rc)

    print(f"Rendered {out_mp4} ({os.path.getsize(out_mp4) / 1024 / 1024:.2f} MB, {total_sec:.1f}s)")


if __name__ == "__main__":
    main()
