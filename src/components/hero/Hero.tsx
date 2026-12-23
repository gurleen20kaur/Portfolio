"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { PROFILE } from "@/lib/data";
import { useScrollTo } from "@/lib/scroll";
import type { Assets } from "../App";
import { MaskLine } from "../ui/Reveal";
import Avatar from "./Avatar";

export default function Hero({ assets }: { assets: Assets }) {
  const hasVideo = assets.mp4 || assets.webm;
  // Gaze-following avatar needs the straight-ahead pose plus at least one direction.
  const hasPoses = assets.poses.includes("center") && assets.poses.some((p) => p !== "center" && p !== "blink");
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const soundBtnRef = useRef<HTMLButtonElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const userMuted = useRef(false);
  const visible = useRef(true);
  const scrollTo = useScrollTo();

  // Autoplay with sound if allowed, else muted; unlock sound on first interaction.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const playMuted = () => {
      v.muted = true;
      setSoundOn(false);
      v.play().catch(() => {});
    };

    v.muted = false;
    v.play()
      .then(() => setSoundOn(true))
      .catch(() => {
        setBlocked(true);
        playMuted();
      });

    const unlock = (e: Event) => {
      if (soundBtnRef.current && e.target instanceof Node && soundBtnRef.current.contains(e.target)) return;
      cleanup();
      if (userMuted.current) return;
      v.muted = false;
      if (visible.current) v.play().catch(() => {});
      setSoundOn(true);
      setBlocked(false);
    };
    const evts = ["pointerdown", "keydown", "touchend"] as const;
    const cleanup = () => evts.forEach((t) => window.removeEventListener(t, unlock));
    evts.forEach((t) => window.addEventListener(t, unlock, { passive: true }));
    return cleanup;
  }, []);

  // Pause (and silence) when less than 35% of the hero is visible.
  useEffect(() => {
    const v = videoRef.current;
    const s = sectionRef.current;
    if (!v || !s) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.intersectionRatio >= 0.35;
        if (visible.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: [0, 0.35, 0.6] },
    );
    io.observe(s);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    if (soundOn) {
      v.muted = true;
      userMuted.current = true;
      setSoundOn(false);
    } else {
      v.muted = false;
      userMuted.current = false;
      v.play().catch(() => {});
      setSoundOn(true);
      setBlocked(false);
    }
  };

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <section id="top" ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero-head">
        <h1 className="hero-name">
          <span className="hero-hi rv">
            Hi there, I&apos;m <span aria-hidden>👋</span>
          </span>
          <MaskLine i={1}>{PROFILE.firstName}</MaskLine>
        </h1>
        <svg className="hero-swoosh" viewBox="0 0 320 22" preserveAspectRatio="none" aria-hidden>
          <path d="M4 15C70 7 160 3 316 9" pathLength={1} />
        </svg>
      </div>

      <div className="hero-stage">
        {hasVideo ? (
          <video
            ref={videoRef}
            className="hero-media"
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`Intro video of ${PROFILE.name}: “Hi, I'm ${PROFILE.firstName}, a ${PROFILE.role.toLowerCase()}.”`}
          >
            {assets.webm && <source src="/hero/hero.webm" type="video/webm" />}
            {assets.mp4 && <source src="/hero/hero.mp4" type="video/mp4" />}
          </video>
        ) : (
          hasPoses ? (
            <Avatar poses={assets.poses} alt={`3D character of ${PROFILE.name}`} />
          ) : assets.image ? (
            // A still of the 3D character until the talking video exists. Multiply melts its white backdrop into the page.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="hero-media"
              src="/hero/hero.webp"
              width={768}
              height={960}
              alt={`3D character of ${PROFILE.name}`}
              fetchPriority="high"
            />
          ) : (
            <PlaceholderFigure />
          )
        )}

        {hasPoses && !hasVideo && (
          <p className="hero-note" aria-hidden>
            move your cursor,
            <br />
            I&apos;ll look at it!
            <svg viewBox="0 0 70 46">
              <path d="M4 6c20-2 44 6 56 30" />
              <path d="M50 30l10 8 4-12" />
            </svg>
          </p>
        )}

        {hasVideo && (
          <button
            ref={soundBtnRef}
            className={`hero-sound ${blocked ? "is-blocked" : ""}`}
            onClick={toggleSound}
            aria-label={soundOn ? "Mute intro" : "Play intro with sound"}
            aria-pressed={soundOn}
          >
            {soundOn ? (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <rect x="3" y="2" width="3.4" height="12" rx="1" fill="currentColor" />
                <rect x="9.6" y="2" width="3.4" height="12" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path d="M4 2.2v11.6c0 .6.7 1 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8C4.7 1.2 4 1.6 4 2.2z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      <div className="hero-body">
        <p className="hero-sub rv" style={{ ["--i" as string]: 2 }}>
          <strong>{PROFILE.role}</strong>
          <span className="hero-star" aria-hidden>
            ✦
          </span>
          I build full-stack web apps, data visualizations and AI-integrated systems. Based in {PROFILE.location}.
        </p>
        <div className="hero-ctas rv" style={{ ["--i" as string]: 3 }}>
          <a href="#work" className="btn btn-primary" onClick={go("work")}>
            Explore work
          </a>
          <a href="#contact" className="btn btn-ghost" onClick={go("contact")}>
            Let&apos;s talk
          </a>
          <a href={PROFILE.resume} className="btn btn-ghost" download="Gurleen_Wahla_Resume.pdf">
            Résumé ↓
          </a>
        </div>
      </div>

      <style>{`
        .hero{position:relative;min-height:max(100svh,720px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;column-gap:clamp(24px,4vw,64px);padding:0 var(--gutter);overflow:hidden}
        .hero-head{grid-column:1;grid-row:2;position:relative;z-index:1;padding-top:80px}
        .hero-name{margin:0;font-weight:800;letter-spacing:-.06em;line-height:.9;font-size:clamp(76px,11.5vw,196px);color:var(--ink)}
        .hero-name .rv-mask{padding-bottom:.06em;padding-right:.04em}
        .hero-hi{display:block;font-family:var(--font-serif);font-style:italic;font-weight:400;letter-spacing:0;font-size:clamp(22px,2.1vw,32px);line-height:1;color:var(--ink-2);margin:0 0 .35em .08em;transform:rotate(-3deg);transform-origin:left bottom}
        .hero-swoosh{display:block;width:min(74%,560px);height:clamp(12px,1.4vw,20px);margin:-.1em 0 0 .3em;overflow:visible}
        .hero-swoosh path{fill:none;stroke:var(--ink);stroke-width:4.5;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;animation:hero-draw 1.1s var(--ease) .9s forwards}
        @keyframes hero-draw{to{stroke-dashoffset:0}}
        .hero-body{grid-column:1;grid-row:3;position:relative;z-index:1;max-width:520px;padding-top:clamp(22px,3vh,34px)}
        .hero-sub{margin:0 0 24px;color:var(--mute);font-size:clamp(16px,1.25vw,19px);line-height:1.55}
        .hero-sub strong{color:var(--ink);font-weight:650}
        .hero-star{display:inline-block;margin:0 .45em;color:var(--ink);font-size:.8em;transform:translateY(-.08em)}
        .hero-ctas{display:flex;flex-wrap:wrap;gap:10px}
        .hero-stage{grid-column:2;grid-row:1/-1;position:relative;height:min(94svh,1000px);aspect-ratio:768/960;align-self:end;justify-self:center;max-width:100%}
        .hero-media{width:100%;height:100%;object-fit:contain;object-position:bottom center;mix-blend-mode:multiply}
        .hero-note{position:absolute;left:-6%;top:9%;margin:0;font-family:var(--font-serif);font-style:italic;font-size:clamp(17px,1.4vw,22px);line-height:1.1;color:var(--ink-2);transform:rotate(-7deg);pointer-events:none;opacity:0;animation:hero-fade .8s var(--ease) 1.6s forwards}
        .hero-note svg{display:block;width:54px;height:36px;margin:6px 0 0 58%;fill:none;stroke:var(--ink-2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
        @keyframes hero-fade{to{opacity:1}}
        @media (hover: none){ .hero-note{display:none} }
        .hero-sound{position:absolute;right:6%;bottom:14%;width:46px;height:46px;border-radius:99px;background:var(--ink);color:#fff;display:grid;place-items:center;transition:transform .5s var(--ease)}
        .hero-sound:hover{transform:scale(1.07)}
        .hero-sound.is-blocked::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 0 rgba(13,13,13,.35);animation:hero-ping 1.8s var(--ease) infinite}
        @keyframes hero-ping{0%{box-shadow:0 0 0 0 rgba(13,13,13,.35)}100%{box-shadow:0 0 0 18px rgba(13,13,13,0)}}
        @media (prefers-reduced-motion: reduce){ .hero-swoosh path{animation:none;stroke-dashoffset:0} .hero-note{animation:none;opacity:1} }
        @media (max-width: 900px){
          .hero{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;min-height:0;padding-top:96px;padding-bottom:56px;text-align:center}
          .hero-head{grid-column:1;grid-row:1;padding-top:0;display:flex;flex-direction:column;align-items:center}
          .hero-hi{margin-left:0;transform-origin:center}
          .hero-swoosh{margin:-.05em auto 0}
          .hero-stage{grid-column:1;grid-row:2;height:min(56svh,calc((100vw - 2 * var(--gutter)) * 1.25));margin-top:18px}
          .hero-body{grid-column:1;grid-row:3;justify-self:center;padding-top:22px}
          .hero-ctas{justify-content:center}
        }
        @media (max-width: 420px){ .hero-ctas .btn{padding-inline:18px} }
      `}</style>
    </section>
  );
}

/** Neutral stand-in until public/hero/hero.mp4 exists. Mirrors the framing the intro video will use. */
function PlaceholderFigure() {
  return (
    <figure className="ph" aria-label="Placeholder figure. The talking intro video will appear here.">
      <svg viewBox="0 0 768 960" className="ph-svg" aria-hidden>
        <ellipse cx="384" cy="918" rx="150" ry="16" fill="rgba(13,13,13,.07)" />
        <g className="ph-body">
          {/* trousers */}
          <path d="M300 548h168l8 352h-70l-22-290-22 290h-70z" fill="#1f1f1f" />
          {/* shoes */}
          <rect x="296" y="884" width="82" height="30" rx="14" fill="#fff" stroke="#cfcac2" strokeWidth="2" />
          <rect x="390" y="884" width="82" height="30" rx="14" fill="#fff" stroke="#cfcac2" strokeWidth="2" />
          {/* arms (behind torso) */}
          <path d="M298 318c-26 40-36 120-30 200" stroke="#cfcac2" strokeWidth="52" strokeLinecap="round" fill="none" />
          <path d="M470 318c26 40 36 120 30 200" stroke="#cfcac2" strokeWidth="52" strokeLinecap="round" fill="none" />
          <path d="M298 318c-26 40-36 120-30 200" stroke="#fff" strokeWidth="48" strokeLinecap="round" fill="none" />
          <path d="M470 318c26 40 36 120 30 200" stroke="#fff" strokeWidth="48" strokeLinecap="round" fill="none" />
          <path d="M270 450c-4 40 4 80 34 104" stroke="#d6d1c9" strokeWidth="34" strokeLinecap="round" fill="none" />
          <path d="M498 450c4 40-4 80-34 104" stroke="#d6d1c9" strokeWidth="34" strokeLinecap="round" fill="none" />
          {/* torso */}
          <path d="M318 290c20-10 44-14 66-14s46 4 66 14l24 28-6 246H300l-6-246z" fill="#fff" stroke="#cfcac2" strokeWidth="2" />
          <path d="M356 284l28 40 28-40" fill="none" stroke="#cfcac2" strokeWidth="2" />
          <path d="M384 324v226" stroke="#e4e0d9" strokeWidth="2" />
          {/* neck + head */}
          <rect x="364" y="232" width="40" height="56" rx="16" fill="#d6d1c9" />
          <ellipse cx="384" cy="186" rx="60" ry="72" fill="#dcd8d1" />
          <path d="M322 186c-4-62 26-98 62-98s68 34 62 98c-12-30-34-46-62-50-26 6-46 22-62 50z" fill="#3a3a3a" />
          <path d="M322 186c-8 44-2 90 10 116 6-40 2-82-10-116zM446 186c8 44 2 90-10 116-6-40-2-82 10-116z" fill="#3a3a3a" />
        </g>
      </svg>
      <figcaption className="ph-cap mono">Talking intro · in production</figcaption>
      <style>{`
        .ph{margin:0;width:100%;height:100%;position:relative}
        .ph-svg{width:100%;height:100%}
        .ph-body{transform-origin:384px 900px;animation:ph-breathe 4.8s ease-in-out infinite}
        @keyframes ph-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.008) translateY(-2px)}}
        .ph-cap{position:absolute;left:50%;bottom:2%;transform:translateX(-50%);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);white-space:nowrap}
      `}</style>
    </figure>
  );
}
