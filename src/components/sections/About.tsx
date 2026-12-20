"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { MaskLine, SectionTag } from "../ui/Reveal";
import { Portrait } from "../ui/Portrait";

const FACTS = [
  { k: "Location", v: PROFILE.location },
  { k: "Education", v: `${PROFILE.degree}, MUN (${PROFILE.gradYear})` },
  { k: "Recent role", v: "Software Engineer, ICI Innovations (work term)" },
  { k: "Languages", v: PROFILE.languages },
  { k: "Email", v: PROFILE.email, href: `mailto:${PROFILE.email}` },
];

const WHAT_I_AM = [
  "Full stack developer",
  `${PROFILE.degree} · GPA ${PROFILE.gpa}`,
  "Built Student Planner, an AI French Tutor and HealthBridge",
  "Infographic displayed at the Johnson Geo Centre",
  "Bilingual, English and French",
];

export default function About({ index, hasPhoto }: { index: number; hasPhoto: boolean }) {
  return (
    <section id="about" className="section about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <div className="about-left">
          <SectionTag index={index} label="About" />
          <h2 id="about-h" className="h-section about-h">
            <MaskLine>Hi, I&apos;m</MaskLine>
            <MaskLine i={1}>
              <span className="accent">{PROFILE.firstName}.</span>
            </MaskLine>
          </h2>
          <p className="about-summary rv">{PROFILE.resumeSummary}</p>
          <p className="about-extra rv">{PROFILE.extraLine}</p>
          <div className="about-ctas rv">
            <a className="btn btn-primary" href={PROFILE.resume} download="Gurleen_Wahla_Resume.pdf">
              Résumé ↓
            </a>
            <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="about-center">
          <Lanyard hasPhoto={hasPhoto} />
        </div>

        <aside className="about-right" aria-label="Quick facts">
          <p className="mono about-facts-h rv">Quick facts</p>
          <dl className="about-facts">
            {FACTS.map((f, i) => (
              <div key={f.k} className="about-fact rv" style={{ ["--i" as string]: i }}>
                <dt className="mono">{f.k}</dt>
                <dd>{f.href ? <a href={f.href}>{f.v}</a> : f.v}</dd>
              </div>
            ))}
          </dl>
          <blockquote className="about-quote rv">
            <span className="accent">“</span>
            {PROFILE.quote}
            <span className="accent">”</span>
          </blockquote>
        </aside>
      </div>

      <style>{`
        .about{padding-top:0}
        .about-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px minmax(0,1fr);gap:clamp(24px,3vw,48px);align-items:stretch}
        .about-left,.about-right{padding-top:var(--section-pad);display:flex;flex-direction:column}
        .about-h{margin:18px 0 26px}
        .about-summary{margin:0;font-size:16.5px;line-height:1.6;color:var(--ink-2)}
        .about-extra{margin:14px 0 0;font-size:15px;line-height:1.55;color:var(--mute)}
        .about-ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
        .about-center{display:flex;justify-content:center;min-height:640px}
        .about-facts-h{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--mute);margin:6px 0 10px}
        .about-facts{margin:0}
        .about-fact{display:grid;grid-template-columns:110px 1fr;gap:12px;padding:16px 0;border-top:1px solid var(--line)}
        .about-fact:last-child{border-bottom:1px solid var(--line)}
        .about-fact dt{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.04em;padding-top:2px}
        .about-fact dd{margin:0;font-size:15px;font-weight:500;overflow-wrap:anywhere}
        .about-fact a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--faint)}
        .about-quote{margin:auto 0 0;padding-top:36px;font-size:clamp(20px,1.8vw,26px);line-height:1.3;letter-spacing:-.02em;font-weight:500}
        @media (max-width: 1080px){
          .about-grid{grid-template-columns:1fr;}
          .about-center{order:-1;min-height:600px}
          .about-left,.about-right{padding-top:0}
          .about-right{margin-top:24px}
        }
      `}</style>
    </section>
  );
}

function Lanyard({ hasPhoto }: { hasPhoto: boolean }) {
  const swingRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // Damped pendulum: pointer velocity -> angular impulse, spring back with damping, idle sway on top.
  useEffect(() => {
    const el = swingRef.current;
    if (!el || prefersReducedMotion()) return;
    let angle = 0;
    let vel = 0;
    let lastX: number | null = null;
    let lastT = 0;
    let raf = 0;
    let running = false;
    let prev = performance.now();

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (lastX !== null && now - lastT < 100) {
        const dx = e.clientX - lastX;
        vel += Math.max(-4, Math.min(4, dx * 0.05));
      }
      lastX = e.clientX;
      lastT = now;
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000);
      prev = t;
      const k = 38; // stiffness
      const c = 3.2; // damping
      const acc = -k * angle - c * vel;
      vel += acc * dt;
      angle += vel * dt * 6;
      angle = Math.max(-22, Math.min(22, angle));
      const idle = Math.sin(t / 1300) * 1.4;
      el.style.transform = `rotate(${(angle + idle).toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const section = el.closest("section");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    if (section) {
      io.observe(section);
      section.addEventListener("pointermove", onMove);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      section?.removeEventListener("pointermove", onMove);
    };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  const strapText = `${PROFILE.name.toUpperCase()} · ${PROFILE.role.toUpperCase()} · `;

  return (
    <div className="ly">
      <div className="ly-swing" ref={swingRef}>
        <div className="ly-strap" aria-hidden>
          <div className="ly-strap-text mono">
            <span>{strapText.repeat(3)}</span>
            <span>{strapText.repeat(3)}</span>
          </div>
        </div>
        <div className="ly-clip" aria-hidden>
          <span />
        </div>
        <div
          className={`ly-card ${flipped ? "is-flipped" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`Developer ID card for ${PROFILE.name}. Press to flip.`}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={onKey}
        >
          <div className="ly-inner">
            <div className="ly-face ly-front">
              <div className="ly-hole" aria-hidden />
              <div className="ly-band mono">DEVELOPER ID</div>
              <div className="ly-photo-wrap">
                <div className="ly-halo" aria-hidden />
                <div className="ly-photo">
                  <Portrait hasPhoto={hasPhoto} alt={`Portrait of ${PROFILE.name}`} className="ly-img" />
                </div>
              </div>
              <p className="ly-name">{PROFILE.name}</p>
              <p className="ly-role mono">{PROFILE.role}</p>
              <dl className="ly-rows mono">
                <div>
                  <dt>ID No.</dt>
                  <dd>GW-{PROFILE.gradYear}</dd>
                </div>
                <div>
                  <dt>Dept.</dt>
                  <dd>Computer Science</dd>
                </div>
                <div>
                  <dt>Valid till</dt>
                  <dd>{PROFILE.gradYear}</dd>
                </div>
              </dl>
              <div className="ly-bottom" aria-hidden>
                <div className="ly-barcode" />
                <div className="ly-holo" />
              </div>
            </div>
            <div className="ly-face ly-back">
              <div className="ly-hole" aria-hidden />
              <p className="ly-back-h mono">What I am</p>
              <ul className="ly-list">
                {WHAT_I_AM.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="ly-sign">
                <span className="accent">{PROFILE.name}</span>
                <span className="ly-sign-line" />
                <span className="mono ly-sign-cap">Signature</span>
              </div>
              <p className="ly-found mono">If found, say hello · {PROFILE.email}</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ly{position:relative;width:320px;display:flex;justify-content:center}
        .ly-swing{transform-origin:50% 0;display:flex;flex-direction:column;align-items:center;will-change:transform}
        .ly-strap{width:30px;height:calc(var(--section-pad) + 56px);background:#1a1a1a;overflow:hidden;position:relative;border-radius:0 0 3px 3px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
        .ly-strap-text{position:absolute;left:50%;top:0;writing-mode:vertical-rl;font-size:9.5px;letter-spacing:.18em;color:rgba(255,255,255,.75);white-space:nowrap;transform:translateX(-50%);animation:ly-scroll 18s linear infinite;display:flex;flex-direction:column}
        @keyframes ly-scroll{from{transform:translate(-50%,0)}to{transform:translate(-50%,-50%)}}
        .ly-clip{width:34px;height:30px;margin-top:-2px;border-radius:6px 6px 10px 10px;background:linear-gradient(180deg,#e6e6e6,#9b9b9b 45%,#d4d4d4 70%,#8a8a8a);box-shadow:0 2px 4px rgba(0,0,0,.25);position:relative}
        .ly-clip span{position:absolute;left:50%;bottom:-12px;width:14px;height:18px;transform:translateX(-50%);border:3px solid #9d9d9d;border-top:none;border-radius:0 0 9px 9px}
        .ly-card{margin-top:8px;width:300px;height:404px;perspective:1400px;cursor:pointer;border-radius:22px;outline-offset:6px}
        .ly-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform 1s var(--ease)}
        @media (hover:hover){ .ly-card:hover .ly-inner{transform:rotateY(180deg)} .ly-card.is-flipped:hover .ly-inner{transform:none} }
        .ly-card.is-flipped .ly-inner{transform:rotateY(180deg)}
        .ly-face{position:absolute;inset:0;border-radius:22px;background:#fff;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:var(--shadow-hair),0 40px 70px -40px rgba(13,13,13,.45),0 16px 30px -20px rgba(13,13,13,.25);overflow:hidden;display:flex;flex-direction:column;align-items:center}
        .ly-back{transform:rotateY(180deg);align-items:stretch;padding:40px 26px 22px}
        .ly-hole{position:absolute;top:10px;left:50%;width:46px;height:8px;transform:translateX(-50%);border-radius:99px;background:var(--paper);box-shadow:inset 0 1px 2px rgba(0,0,0,.2);z-index:2}
        .ly-band{width:100%;background:var(--ink);color:#fff;font-size:11px;letter-spacing:.3em;text-align:center;padding:28px 0 12px}
        .ly-photo-wrap{position:relative;margin-top:-2px;padding-top:18px}
        .ly-halo{position:absolute;inset:6px -16px -10px;border-radius:50%;background:radial-gradient(closest-side,rgba(13,13,13,.10),transparent);filter:blur(6px)}
        .ly-photo{position:relative;width:128px;height:156px;border-radius:18px;padding:3px;background:linear-gradient(150deg,#e9e9e9,#8f8f8f 50%,#dedede);overflow:hidden}
        .ly-img{width:100%;height:100%;object-fit:cover;border-radius:15px;transition:transform .8s var(--ease);background:#eee}
        .ly-card:hover .ly-img{transform:scale(1.06)}
        .ly-name{margin:14px 0 0;font-size:20px;font-weight:700;letter-spacing:-.03em}
        .ly-role{margin:2px 0 0;font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.08em}
        .ly-rows{margin:12px 0 0;width:100%;padding:0 26px;font-size:11px}
        .ly-rows div{display:flex;justify-content:space-between;padding:5px 0;border-top:1px dashed var(--line)}
        .ly-rows dt{color:var(--mute)}
        .ly-rows dd{margin:0;font-weight:600}
        .ly-bottom{margin-top:auto;width:100%;display:flex;align-items:center;justify-content:space-between;padding:0 26px 18px}
        .ly-barcode{width:150px;height:30px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 12px)}
        .ly-holo{width:38px;height:38px;border-radius:50%;background:conic-gradient(from 30deg,#f2f2f2,#9a9a9a,#e6e6e6,#bdbdbd,#fafafa,#8c8c8c,#f2f2f2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);animation:ly-holo 8s linear infinite}
        @keyframes ly-holo{to{transform:rotate(360deg)}}
        .ly-back-h{margin:0 0 14px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}
        .ly-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
        .ly-list li{font-size:14.5px;line-height:1.35;font-weight:500;padding-left:18px;position:relative}
        .ly-list li::before{content:"";position:absolute;left:0;top:.5em;width:8px;height:1.5px;background:var(--ink)}
        .ly-sign{margin-top:auto;display:flex;flex-direction:column}
        .ly-sign .accent{font-size:30px;color:var(--ink);line-height:1}
        .ly-sign-line{height:1px;background:var(--ink);margin-top:4px}
        .ly-sign-cap{font-size:10px;color:var(--mute);margin-top:4px;text-transform:uppercase;letter-spacing:.1em}
        .ly-found{margin:16px 0 0;font-size:10.5px;color:var(--mute);overflow-wrap:anywhere}
        @media (max-width:1080px){ .ly-strap{height:72px} }
      `}</style>
    </div>
  );
}
