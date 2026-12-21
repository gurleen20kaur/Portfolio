"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

/** Gaze directions as seen by the viewer, with unit-ish vectors in screen space (y down). */
const DIRS: Record<string, [number, number]> = {
  right: [1, 0],
  left: [-1, 0],
  up: [0, -1],
  down: [0, 1],
  "up-right": [0.7071, -0.7071],
  "up-left": [-0.7071, -0.7071],
  "down-right": [0.7071, 0.7071],
  "down-left": [-0.7071, 0.7071],
};

const FACE_Y = 0.12; // face height as a share of the frame (head-to-toe crop)
const IDLE_MS = 2000; // look back ahead after the pointer rests this long
const BLINK_MS = 140;

/**
 * The 3D character, made of pose images in /hero/poses. Looks towards the pointer whenever it moves,
 * returns to centre after 2 s without movement, and blinks now and then.
 */
export default function Avatar({ poses, alt }: { poses: string[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState("center");
  const [blink, setBlink] = useState(false);
  const poseRef = useRef("center");
  const dirs = poses.filter((p) => p in DIRS);
  const canBlink = poses.includes("blink");

  // Follow the pointer; drift back to centre when it rests.
  useEffect(() => {
    if (prefersReducedMotion() || dirs.length === 0) return;
    let idle = 0;

    const look = (next: string) => {
      if (poseRef.current === next) return;
      poseRef.current = next;
      setPose(next);
    };

    const update = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return; // hero off screen
      const fx = r.left + r.width / 2;
      const fy = r.top + r.height * FACE_Y;
      const dx = e.clientX - fx;
      const dy = e.clientY - fy;
      const dist = Math.hypot(dx, dy);
      // Pointer right over the face: look straight out.
      if (dist < r.width * 0.12) return look("center");
      let best = "center";
      let bestDot = 0.38; // below this, no direction fits well enough
      for (const d of dirs) {
        const [vx, vy] = DIRS[d];
        const dot = (dx * vx + dy * vy) / dist;
        if (dot > bestDot) {
          bestDot = dot;
          best = d;
        }
      }
      look(best);
    };

    const onMove = (e: PointerEvent) => {
      update(e);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => look("center"), IDLE_MS);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.clearTimeout(idle);
    };
    // dirs is derived from props; its contents only change on a rebuild
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dirs.join()]);

  // Blink every few seconds while looking ahead (sometimes a quick double blink).
  useEffect(() => {
    if (!canBlink || prefersReducedMotion()) return;
    let t = 0;
    const once = (then: () => void) => {
      setBlink(true);
      t = window.setTimeout(() => {
        setBlink(false);
        then();
      }, BLINK_MS);
    };
    const schedule = () => {
      t = window.setTimeout(() => {
        if (poseRef.current !== "center" || document.hidden) return schedule();
        once(() => {
          if (Math.random() < 0.2) t = window.setTimeout(() => once(schedule), 180);
          else schedule();
        });
      }, 2400 + Math.random() * 3600);
    };
    schedule();
    return () => window.clearTimeout(t);
  }, [canBlink]);

  const shown = blink ? "blink" : pose;

  return (
    <div className="av" ref={ref}>
      <img className="av-base" src="/hero/poses/center.webp" alt={alt} width={768} height={960} fetchPriority="high" />
      {poses
        .filter((p) => p !== "center")
        .map((p) => (
          <img
            key={p}
            className={`av-pose ${p === "blink" ? "av-blink" : ""} ${shown === p ? "is-on" : ""}`}
            src={`/hero/poses/${p}.webp`}
            alt=""
            aria-hidden
            width={768}
            height={960}
            decoding="async"
          />
        ))}
      <style>{`
        .av{position:relative;width:100%;height:100%;mix-blend-mode:multiply;isolation:isolate}
        .av img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:bottom center}
        .av-base{position:relative !important}
        .av-pose{opacity:0;transition:opacity .22s var(--ease)}
        .av-pose.is-on{opacity:1}
        .av-pose.av-blink{transition:opacity .05s linear}
      `}</style>
    </div>
  );
}
