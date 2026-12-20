"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ACHIEVEMENTS, type Achievement } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { MaskLine, SectionTag } from "../ui/Reveal";
import { TechLogo, brandTint } from "../ui/TechLogo";

export default function Achievements({ index }: { index: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [travel, setTravel] = useState(0);
  const [active, setActive] = useState(0);

  // Section height = viewport height + horizontal travel distance.
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const vp = viewportRef.current;
      if (!track || !vp) return;
      setTravel(Math.max(0, track.scrollWidth - vp.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Scroll -> translateX, progress bar, and the card nearest the centre.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const s = sectionRef.current;
      const track = trackRef.current;
      if (!s || !track) return;
      const r = s.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      track.style.transform = `translate3d(${-p * travel}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const mid = window.innerWidth / 2;
      let best = 0;
      let bestD = Infinity;
      Array.from(track.children).forEach((c, i) => {
        const b = c.getBoundingClientRect();
        const d = Math.abs(b.left + b.width / 2 - mid);
        if (d < bestD && i < ACHIEVEMENTS.length) {
          bestD = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [travel]);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="ach"
      aria-labelledby="ach-h"
      style={{ height: `calc(100svh + ${travel}px)` }}
    >
      <div className="ach-pin">
        <div className="wrap ach-head">
          <div>
            <SectionTag index={index} label="Achievements" />
            <h2 id="ach-h" className="h-section ach-h">
              <MaskLine>
                Numbers I&apos;m <span className="accent">proud of.</span>
              </MaskLine>
            </h2>
          </div>
          <div className="ach-prog" aria-hidden>
            <span ref={barRef} />
          </div>
        </div>
        <div className="ach-vp" ref={viewportRef}>
          <div className="ach-track" ref={trackRef}>
            {ACHIEVEMENTS.map((a, i) => (
              <Card key={a.label} a={a} i={i} active={active === i} />
            ))}
            <div className="ach-end">
              and counting <span aria-hidden>→</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ach{position:relative}
        .ach-pin{position:sticky;top:0;height:100svh;display:flex;flex-direction:column;justify-content:center;overflow:hidden;gap:clamp(24px,5vh,48px)}
        .ach-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
        .ach-h{margin:18px 0 0;font-size:clamp(34px,4.6vw,68px)}
        .ach-prog{width:min(220px,30vw);height:2px;background:var(--soft);border-radius:2px;overflow:hidden;margin-bottom:12px;flex:none}
        .ach-prog span{display:block;height:100%;background:var(--ink);transform-origin:0 50%;transform:scaleX(0)}
        .ach-vp{width:100%;overflow:visible}
        .ach-track{display:flex;gap:20px;padding:20px var(--gutter) 40px;width:max-content;will-change:transform}
        .ach-end{align-self:center;font-size:clamp(22px,2.4vw,32px);font-weight:600;letter-spacing:-.03em;color:var(--mute);padding:0 calc(var(--gutter) + 40px) 0 20px;white-space:nowrap}
        @media (max-width:640px){ .ach-head{flex-direction:column;align-items:flex-start} .ach-prog{margin:0} }
      `}</style>
    </section>
  );
}

function Card({ a, i, active }: { a: Achievement; i: number; active: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(0);
  const started = useRef(false);

  // Count up once, the first time the card is seen (easeOutQuart, 1.4s).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started.current) return;
        started.current = true;
        io.disconnect();
        if (prefersReducedMotion()) {
          setShown(a.value);
          return;
        }
        const t0 = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 4);
          setShown(a.value * eased);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [a.value]);

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { minimumFractionDigits: a.decimals ?? 0, maximumFractionDigits: a.decimals ?? 0 });

  return (
    <article ref={ref} className={`ac ${active ? "is-active" : ""}`} style={{ "--tint": brandTint(a.logo) } as CSSProperties}>
      <div className="ac-top">
        <div className="ac-logo">
          <span className="ac-glow" aria-hidden />
          <TechLogo name={a.logo} size={36} />
        </div>
        <span className="ac-idx mono">
          {String(i + 1).padStart(2, "0")} / {String(ACHIEVEMENTS.length).padStart(2, "0")}
        </span>
      </div>
      <div className="ac-bottom">
        <div className="ac-text">
          <p className="ac-label mono">{a.label}</p>
          <p className="ac-cap">{a.caption}</p>
          <p className="ac-detail">{a.detail}</p>
        </div>
        <p className="ac-num" aria-label={`${a.prefix ?? ""}${fmt(a.value)}${a.suffix ?? ""}`}>
          <span aria-hidden>
            {a.prefix}
            {fmt(shown)}
            <small>{a.suffix}</small>
          </span>
        </p>
      </div>
      <style>{`
        .ac{flex:none;width:clamp(340px,40vw,540px);height:clamp(260px,36vh,310px);background:#fff;border-radius:28px;padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:var(--shadow-hair),0 20px 40px -34px rgba(13,13,13,.3);transition:transform .7s var(--ease),box-shadow .7s var(--ease)}
        .ac.is-active{transform:translateY(-12px);box-shadow:var(--shadow-hair),0 44px 70px -36px rgba(13,13,13,.4),0 18px 30px -22px rgba(13,13,13,.2)}
        .ac-top{display:flex;justify-content:space-between;align-items:flex-start}
        .ac-logo{position:relative;width:72px;height:72px;border-radius:20px;background:#fff;box-shadow:var(--shadow-hair);display:grid;place-items:center}
        .ac-glow{position:absolute;inset:-14px;border-radius:30px;background:radial-gradient(closest-side,color-mix(in srgb,var(--tint) 30%,transparent),transparent);opacity:.45;transition:opacity .7s var(--ease);z-index:-1}
        .ac.is-active .ac-glow{opacity:1}
        .ac-logo{isolation:isolate}
        .ac-idx{font-size:12px;color:var(--mute)}
        .ac-bottom{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
        .ac-text{min-width:0;max-width:56%}
        .ac-label{margin:0;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute)}
        .ac-cap{margin:6px 0 0;font-size:16px;font-weight:600;letter-spacing:-.02em;line-height:1.25}
        .ac-detail{margin:6px 0 0;font-size:13px;color:var(--mute);line-height:1.4}
        .ac-num{margin:0;font-size:clamp(48px,6vw,88px);font-weight:700;letter-spacing:-.055em;line-height:.85;white-space:nowrap;font-variant-numeric:tabular-nums}
        .ac-num small{font-size:.38em;letter-spacing:-.02em;margin-left:2px;color:var(--mute)}
        @media (max-width:640px){ .ac{width:82vw} .ac-num{font-size:44px} }
      `}</style>
    </article>
  );
}
