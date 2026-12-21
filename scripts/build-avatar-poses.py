#!/usr/bin/env python3
"""
Turn AI-generated pose images of the avatar into the hero's gaze-following frames.

    python scripts/build-avatar-poses.py path/to/poses-folder

The folder holds PNG/JPG/WEBP files named after the direction the avatar looks,
seen from the viewer's side (right = towards the right edge of the image):

    center   left   right   up   down              (needed: center + at least one direction)
    up-left  up-right  down-left  down-right       (optional, smoother diagonals)
    blink                                          (optional: center pose with eyes closed)

What it does
  1. Uses center as the reference: finds the character on the white background and crops a
     768x960 hero frame around them (the same framing as public/hero/hero.webp).
  2. Lines every other pose up with center: image generators often nudge the body a few pixels,
     so each pose is shifted to best match center below the neck before cropping. That stops the
     body from jittering when the site switches between poses.
  3. Whitens the backdrop and writes public/hero/poses/<name>.webp, and refreshes
     public/hero/hero.webp, public/portrait-bust.webp and public/og.jpg from center.
Then rebuild the site (npm run build). The hero switches from the still image to the gaze-following avatar.

Needs ffmpeg on PATH (or --ffmpeg) and numpy, same as build-hero-assets.py.
"""

from __future__ import annotations

import argparse
import importlib.util
import shutil
import sys
import tempfile
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
NAMES = ["center", "left", "right", "up", "down", "up-left", "up-right", "down-left", "down-right", "blink"]
EXTS = [".png", ".jpg", ".jpeg", ".webp"]
OUT_W = 768

# Reuse the decoding / detection helpers from the hero-video script.
_spec = importlib.util.spec_from_file_location("hero_assets", Path(__file__).with_name("build-hero-assets.py"))
hero = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(hero)  # type: ignore[union-attr]


def find(folder: Path, name: str) -> Path | None:
    for ext in EXTS:
        for cand in (folder / f"{name}{ext}", folder / f"{name.upper()}{ext}", folder / f"{name.capitalize()}{ext}"):
            if cand.exists():
                return cand
    return None


def resize_to(ffmpeg: str, img: np.ndarray, w: int, h: int, tmp: Path) -> np.ndarray:
    if img.shape[1] == w and img.shape[0] == h:
        return img
    raw = tmp / "rs_in.rgb"
    raw.write_bytes(np.ascontiguousarray(img).tobytes())
    out = hero.run(
        ffmpeg,
        ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{img.shape[1]}x{img.shape[0]}", "-i", str(raw),
         "-vf", f"scale={w}:{h}:flags=lanczos", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        capture=True,
    ).stdout
    return np.frombuffer(out[: w * h * 3], np.uint8).reshape(h, w, 3)


def best_shift(ref: np.ndarray, img: np.ndarray, region: tuple[int, int, int, int], search: int) -> tuple[int, int]:
    """Integer (dx, dy) that moves img onto ref, matched on the body (below the head)."""
    x, y, w, h = region
    step = 2 if max(w, h) > 600 else 1
    r = ref[y : y + h : step, x : x + w : step].astype(np.float32).mean(2)
    best, best_err = (0, 0), float("inf")
    H, W = img.shape[:2]
    for dy in range(-search, search + 1, 2):
        for dx in range(-search, search + 1, 2):
            sx, sy = x - dx, y - dy
            if sx < 0 or sy < 0 or sx + w > W or sy + h > H:
                continue
            c = img[sy : sy + h : step, sx : sx + w : step].astype(np.float32).mean(2)
            err = float(np.abs(c - r).mean())
            if err < best_err:
                best, best_err = (dx, dy), err
    # refine around the coarse best at 1 px
    bx, by = best
    for dy in range(by - 1, by + 2):
        for dx in range(bx - 1, bx + 2):
            sx, sy = x - dx, y - dy
            if sx < 0 or sy < 0 or sx + w > W or sy + h > H:
                continue
            c = img[sy : sy + h : step, sx : sx + w : step].astype(np.float32).mean(2)
            err = float(np.abs(c - r).mean())
            if err < best_err:
                best, best_err = (dx, dy), err
    return best


def shift(img: np.ndarray, dx: int, dy: int) -> np.ndarray:
    """Translate with white fill."""
    out = np.full_like(img, 255)
    H, W = img.shape[:2]
    xs, xd = (0, dx) if dx >= 0 else (-dx, 0)
    ys, yd = (0, dy) if dy >= 0 else (-dy, 0)
    w, h = W - abs(dx), H - abs(dy)
    out[yd : yd + h, xd : xd + w] = img[ys : ys + h, xs : xs + w]
    return out


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folder", type=Path, help="folder with center.png, left.png, ... blink.png")
    ap.add_argument("--ffmpeg", default="ffmpeg", help="path to ffmpeg if it is not on PATH")
    ap.add_argument("--out", type=Path, default=PUBLIC, help="output folder (default: public/)")
    args = ap.parse_args()

    ffmpeg = args.ffmpeg
    if shutil.which(ffmpeg) is None and not Path(ffmpeg).exists():
        sys.exit("ffmpeg not found. Install it (winget install Gyan.FFmpeg) or pass --ffmpeg.")
    folder = args.folder.resolve()
    out_dir = args.out.resolve()
    files = {n: p for n in NAMES if (p := find(folder, n))}
    if "center" not in files:
        sys.exit(f"No center image in {folder}. Name the straight-ahead pose center.png.")
    if len([n for n in files if n not in ("center", "blink")]) == 0:
        sys.exit("Add at least one direction (left.png, right.png, up.png or down.png).")
    print("found:", ", ".join(files))

    poses_dir = out_dir / "hero" / "poses"
    poses_dir.mkdir(parents=True, exist_ok=True)
    for old in poses_dir.glob("*.webp"):
        old.unlink()

    center = hero.load_image(ffmpeg, files["center"])
    H, W = center.shape[:2]
    cw, ch, cx, cy = hero.detect_crop([center], W, H)
    out_h = int(round(OUT_W * ch / cw / 2)) * 2
    print(f"center {W}x{H}, crop={cw}:{ch}:{cx}:{cy}")

    # Match region: the torso and legs, i.e. the crop minus its top 30% (where the head moves).
    body = (cx + cw // 6, cy + int(ch * 0.30), cw * 2 // 3, int(ch * 0.62))
    search = max(4, int(W * 0.02))

    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        for name, path in files.items():
            img = center if name == "center" else resize_to(ffmpeg, hero.load_image(ffmpeg, path), W, H, tmp)
            if name != "center":
                dx, dy = best_shift(center, img, body, search)
                if dx or dy:
                    img = shift(img, dx, dy)
                print(f"  {name:<10} aligned by dx={dx:+d} dy={dy:+d}")
            raw = tmp / f"{name}.rgb"
            raw.write_bytes(np.ascontiguousarray(img).tobytes())
            hero.run(
                ffmpeg,
                ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-i", str(raw),
                 "-vf", f"crop={cw}:{ch}:{cx}:{cy},scale={OUT_W}:{out_h}:flags=lanczos,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98",
                 "-c:v", "libwebp", "-quality", "86", str(poses_dir / f"{name}.webp")],
            )

        shutil.copyfile(poses_dir / "center.webp", out_dir / "hero" / "hero.webp")
        hero.save_bust(ffmpeg, center, 0.36, tmp, out_dir / "portrait-bust.webp")
        hero.run(ffmpeg, ["-i", str(out_dir / "hero" / "hero.webp"), "-vf", "scale=-2:630,pad=1200:630:(ow-iw)/2:0:white", "-q:v", "3", str(out_dir / "og.jpg")])

    print(f"\nwrote {len(files)} poses to {poses_dir}")
    print("Done. Rebuild the site (npm run build) so the hero picks them up.")


if __name__ == "__main__":
    main()
