#!/usr/bin/env python3
"""
Turn a talking intro video into the site's seamless looping hero clip.

    python scripts/build-hero-assets.py path/to/intro.mp4
    python scripts/build-hero-assets.py intro.mp4 --crop 800:1000:560:80 --photo me.jpg

Needs ffmpeg on PATH (or --ffmpeg C:/path/to/ffmpeg.exe) and numpy (pip install numpy).

What it does
  1. Finds the person on the light background (or uses --crop W:H:X:Y), crops head to toe,
     centres them, scales to 768 px wide.
  2. Whitens the backdrop (colorlevels) so it melts into the page via mix-blend-mode: multiply.
  3. Takes the first ~10 s and makes the loop seamless: the last 0.5 s of picture cross-fades
     into the first 0.5 s (ffmpeg xfade). Audio gets the same cross-fade, sample-accurate, in numpy.
     Nothing is stretched or retimed, so lips stay in sync.
  4. Writes public/hero/hero.mp4 (H.264 + AAC) and public/hero/hero.webm (VP9 + Opus).
  5. Writes public/portrait-bust.webp (480x600, head to shirt) from the sharpest frame, or from
     --photo, and public/og.jpg (1200x630).
Then rebuild the site (npm run build): the hero switches from the placeholder to the video automatically.
"""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

try:
    import numpy as np
except ImportError:  # pragma: no cover
    sys.exit("numpy is required: pip install numpy")

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT_W = 768
ASPECT = 768 / 960  # width / height of the hero frame
SR = 48000


def run(ffmpeg: str, args: list[str], capture: bool = False) -> subprocess.CompletedProcess:
    cmd = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", *args]
    return subprocess.run(cmd, check=True, stdout=subprocess.PIPE if capture else None)


def probe(ffmpeg: str, src: Path) -> tuple[int, int, float, float, bool]:
    """Width, height, fps, duration and whether there is audio, parsed from `ffmpeg -i`."""
    p = subprocess.run([ffmpeg, "-hide_banner", "-i", str(src)], stderr=subprocess.PIPE, text=True)
    info = p.stderr
    dur = re.search(r"Duration: (\d+):(\d+):(\d+\.?\d*)", info)
    vid = re.search(r"Stream .*Video: .*?, (\d{2,5})x(\d{2,5})", info)
    fps = re.search(r"(\d+(?:\.\d+)?) fps", info)
    if not (dur and vid):
        sys.exit(f"Could not read video info from {src}:\n{info}")
    h, m, s = dur.groups()
    duration = int(h) * 3600 + int(m) * 60 + float(s)
    rot = re.search(r"rotation of (-?\d+)", info) or re.search(r"rotate\s*:\s*(-?\d+)", info)
    w, hgt = int(vid.group(1)), int(vid.group(2))
    if rot and abs(int(rot.group(1))) in (90, 270):
        w, hgt = hgt, w
    return w, hgt, float(fps.group(1)) if fps else 30.0, duration, "Audio:" in info


def grab_frames(ffmpeg: str, src: Path, w: int, h: int, length: float, n: int = 12, vf: str = "") -> list[np.ndarray]:
    """n evenly spaced RGB frames as uint8 arrays."""
    frames = []
    for i in range(n):
        t = length * (i + 0.5) / n
        chain = f"{vf}," if vf else ""
        out = run(
            ffmpeg,
            ["-ss", f"{t:.3f}", "-i", str(src), "-frames:v", "1", "-vf", f"{chain}format=rgb24", "-f", "rawvideo", "-"],
            capture=True,
        ).stdout
        if len(out) >= w * h * 3:
            frames.append(np.frombuffer(out[: w * h * 3], np.uint8).reshape(h, w, 3))
    if not frames:
        sys.exit("Could not decode any frames.")
    return frames


def detect_crop(frames: list[np.ndarray], w: int, h: int) -> tuple[int, int, int, int]:
    """Bounding box of everything darker than the light backdrop, padded to the hero aspect ratio."""
    mask = np.zeros((h, w), bool)
    for f in frames:
        lum = f.astype(np.float32) @ np.array([0.299, 0.587, 0.114], np.float32)
        bg = np.percentile(lum, 90)
        mask |= lum < bg - 28
    # ignore speckle: keep rows/cols with a meaningful amount of foreground
    rows = np.where(mask.sum(1) > w * 0.004)[0]
    cols = np.where(mask.sum(0) > h * 0.004)[0]
    if rows.size == 0 or cols.size == 0:
        sys.exit("Could not find the person. Pass --crop W:H:X:Y instead.")
    y0, y1, x0, x1 = rows[0], rows[-1], cols[0], cols[-1]
    pad = int((y1 - y0) * 0.04)
    y0, y1 = max(0, y0 - pad), min(h - 1, y1 + pad)
    ch = y1 - y0 + 1
    cw = max(int(round(ch * ASPECT)), x1 - x0 + 1 + 2 * pad)
    ch = max(ch, int(round(cw / ASPECT)))
    cw, ch = min(cw, w), min(ch, h)
    cx = (x0 + x1) // 2
    x = int(min(max(0, cx - cw // 2), w - cw))
    y = int(min(max(0, y1 + pad // 2 - ch + 1), h - ch))
    return cw - cw % 2, ch - ch % 2, x, y


def loop_audio(ffmpeg: str, src: Path, length: float, fade: float, out_wav: Path) -> None:
    """Decode audio, then cross-fade its tail into its head, sample-accurately (equal power)."""
    raw = run(ffmpeg, ["-i", str(src), "-t", f"{length:.6f}", "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    total = int(round(length * SR))
    if a.shape[0] < total:
        a = np.vstack([a, np.zeros((total - a.shape[0], 2), np.float32)])
    a = a[:total]
    n = int(round(fade * SR))
    out = a[n:].copy()  # output length = length - fade, matching the video
    t = np.linspace(0, 1, n, endpoint=False, dtype=np.float32)[:, None]
    fade_out, fade_in = np.cos(t * np.pi / 2), np.sin(t * np.pi / 2)
    out[-n:] = a[total - n :] * fade_out + a[:n] * fade_in
    pcm = (np.clip(out, -1, 1) * 32767).astype("<i2")
    import wave

    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def sharpness(img: np.ndarray) -> float:
    g = img.astype(np.float32).mean(2)
    lap = -4 * g[1:-1, 1:-1] + g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]
    return float(lap.var())


def load_image(ffmpeg: str, path: Path) -> np.ndarray:
    """Decode an image (or a video's first frame) to RGB."""
    info = subprocess.run([ffmpeg, "-hide_banner", "-i", str(path)], stderr=subprocess.PIPE, text=True).stderr
    m = re.search(r"Video: .*?, (\d{2,5})x(\d{2,5})", info)
    if not m:
        sys.exit(f"Could not read image {path}")
    w, h = int(m.group(1)), int(m.group(2))
    out = run(ffmpeg, ["-i", str(path), "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture=True).stdout
    return np.frombuffer(out[: w * h * 3], np.uint8).reshape(h, w, 3)


def save_bust(ffmpeg: str, img: np.ndarray, head_share: float, tmp: Path, dst: Path) -> None:
    """Crop from just above the head down to the shirt, 4:5, and save 480x600 webp."""
    h, w = img.shape[:2]
    lum = img.astype(np.float32).mean(2)
    fg = lum < np.percentile(lum, 90) - 28
    rows = np.where(fg.sum(1) > w * 0.01)[0]
    cols = np.where(fg.sum(0) > h * 0.01)[0]
    top = int(rows[0]) if rows.size else 0
    bottom = int(rows[-1]) if rows.size else h - 1
    cx = int((cols[0] + cols[-1]) // 2) if cols.size else w // 2
    bh = int((bottom - top) * head_share)
    bh = max(64, min(bh, h))
    bw = min(w, int(bh * 4 / 5))
    bh = int(bw * 5 / 4)
    x = max(0, min(cx - bw // 2, w - bw))
    y = max(0, min(top - int(bh * 0.06), h - bh))
    raw = tmp / "still.rgb"
    raw.write_bytes(np.ascontiguousarray(img).tobytes())
    run(
        ffmpeg,
        ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-i", str(raw),
         "-vf", f"crop={bw}:{bh}:{x}:{y},scale=480:600:flags=lanczos", "-c:v", "libwebp", "-quality", "86", str(dst)],
    )


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video", type=Path, help="intro video (.mp4 / .mov)")
    ap.add_argument("--crop", help="manual crop W:H:X:Y in source pixels, e.g. 800:1000:560:80")
    ap.add_argument("--seconds", type=float, default=10.0, help="how much of the intro to use (default 10)")
    ap.add_argument("--fade", type=float, default=0.5, help="loop cross-fade length in seconds (default 0.5)")
    ap.add_argument("--photo", type=Path, help="optional clear front-facing photo for the ID-card portrait")
    ap.add_argument("--ffmpeg", default="ffmpeg", help="path to ffmpeg if it is not on PATH")
    ap.add_argument("--out", type=Path, default=PUBLIC, help="output folder (default: public/)")
    args = ap.parse_args()
    out_dir: Path = args.out.resolve()

    ffmpeg = args.ffmpeg
    if shutil.which(ffmpeg) is None and not Path(ffmpeg).exists():
        sys.exit("ffmpeg not found. Install it (winget install Gyan.FFmpeg) or pass --ffmpeg.")
    src = args.video.resolve()
    if not src.exists():
        sys.exit(f"No such file: {src}")

    w, h, fps, duration, has_audio = probe(ffmpeg, src)
    length = min(args.seconds, duration)
    fade = args.fade
    if length < fade * 3:
        sys.exit("Video is too short for a looping hero clip.")
    print(f"source {w}x{h} @ {fps:g} fps, {duration:.2f}s, audio={'yes' if has_audio else 'no'}; using {length:.2f}s")

    if args.crop:
        cw, ch, cx, cy = (int(v) for v in args.crop.split(":"))
    else:
        cw, ch, cx, cy = detect_crop(grab_frames(ffmpeg, src, w, h, length), w, h)
    print(f"crop={cw}:{ch}:{cx}:{cy}")

    out_h = int(round(OUT_W * ch / cw / 2)) * 2
    look = f"crop={cw}:{ch}:{cx}:{cy},scale={OUT_W}:{out_h}:flags=lanczos,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,setsar=1"

    hero = out_dir / "hero"
    hero.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmpd:
        tmp = Path(tmpd)
        # Video: [F, L] then cross-fade its last F seconds into [0, F]. Output length L - F.
        body = tmp / "loop_video.mp4"
        off = length - 2 * fade
        vf = (
            f"[0:v]{look},trim=start={fade}:end={length},setpts=PTS-STARTPTS,fps={fps:g},format=yuv420p[a];"
            f"[0:v]{look},trim=start=0:end={fade},setpts=PTS-STARTPTS,fps={fps:g},format=yuv420p[b];"
            f"[a][b]xfade=transition=fade:duration={fade}:offset={off:.6f}[v]"
        )
        run(ffmpeg, ["-i", str(src), "-filter_complex", vf, "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "12", "-preset", "fast", str(body)])

        audio_args: list[str] = []
        if has_audio:
            wav = tmp / "loop_audio.wav"
            loop_audio(ffmpeg, src, length, fade, wav)
            audio_args = ["-i", str(wav)]

        def encode(dst: Path, vcodec: list[str], acodec: list[str]) -> None:
            maps = ["-map", "0:v:0"] + (["-map", "1:a:0"] if has_audio else [])
            run(ffmpeg, ["-i", str(body), *audio_args, *maps, *vcodec, *(acodec if has_audio else ["-an"]), "-shortest", str(dst)])
            print(f"wrote {dst} ({dst.stat().st_size / 1024:.0f} KB)")

        encode(
            hero / "hero.mp4",
            ["-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart"],
            ["-c:a", "aac", "-b:a", "96k"],
        )
        encode(
            hero / "hero.webm",
            ["-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1", "-pix_fmt", "yuv420p"],
            ["-c:a", "libopus", "-b:a", "80k"],
        )

        # Portrait still: sharpest frame of the processed clip (or the given photo), head-to-shirt crop.
        if args.photo:
            best = load_image(ffmpeg, args.photo.resolve())
            head_share = 0.62  # a photo is usually already framed closer
        else:
            best = max(grab_frames(ffmpeg, body, OUT_W, out_h, length - fade, n=16), key=sharpness)
            head_share = 0.42  # full-body frame: head to shirt is roughly the top 42%
        save_bust(ffmpeg, best, head_share, tmp, out_dir / "portrait-bust.webp")
        print(f"wrote {out_dir / 'portrait-bust.webp'}")

        # OG image: the hero frame centred on a white 1200x630 card.
        run(ffmpeg, ["-i", str(body), "-frames:v", "1", "-vf", "scale=-2:630,pad=1200:630:(ow-iw)/2:0:white", "-q:v", "3", str(out_dir / "og.jpg")])
        print(f"wrote {out_dir / 'og.jpg'}")

    print("\nDone. Rebuild the site (npm run build) so the hero picks up the video.")


if __name__ == "__main__":
    main()
