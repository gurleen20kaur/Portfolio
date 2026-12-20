"use client";

import { useState, type MouseEvent } from "react";
import { PROFILE } from "@/lib/data";
import { useScrollTo } from "@/lib/scroll";
import { SectionTag } from "../ui/Reveal";

function HopLine({ text, className }: { text: string; className?: string }) {
  const hop = (e: MouseEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    if (el.classList.contains("hop")) return;
    el.classList.add("hop");
    el.addEventListener("animationend", () => el.classList.remove("hop"), { once: true });
  };
  return (
    <span className={`ct-line ${className ?? ""}`} aria-hidden>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="ct-word">
          {[...word].map((ch, ci) => (
            <span key={ci} className="ct-ch" onMouseEnter={hop}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function Contact({ index }: { index: number }) {
  const [copied, setCopied] = useState(false);
  const scrollTo = useScrollTo();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const badgeText = "SAY HELLO · SAY HELLO · SAY HELLO · ";

  return (
    <>
      <section id="contact" className="section contact" aria-labelledby="contact-h">
        <div className="wrap">
          <SectionTag index={index} label="Contact" />
          <h2 id="contact-h" className="co-h rv">
            <span className="sr-only-x">Let&apos;s build something together.</span>
            <HopLine text="Let's build" />
            <HopLine text="something together." className="accent" />
          </h2>

          <div className="co-row">
            <div className="co-mail rv">
              <a className="co-email" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <button className="chip co-copy" onClick={copy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <span className="sr-only-x" aria-live="polite">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            <a className="co-badge" href={`mailto:${PROFILE.email}`} aria-label="Say hello by email">
              <svg viewBox="0 0 200 200" className="co-badge-ring" aria-hidden>
                <defs>
                  <path id="co-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text fontSize="15" letterSpacing="3.2" fontFamily="var(--font-mono)" fill="currentColor">
                  <textPath href="#co-circle">{badgeText}</textPath>
                </text>
              </svg>
              <span className="co-badge-core" aria-hidden>
                ↗
              </span>
            </a>
          </div>

          <ul className="co-links rv">
            {PROFILE.phone && (
              <li>
                <span className="mono">Phone</span>
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              </li>
            )}
            <li>
              <span className="mono">GitHub</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                {PROFILE.githubLabel} ↗
              </a>
            </li>
            <li>
              <span className="mono">LinkedIn</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                {PROFILE.linkedinLabel} ↗
              </a>
            </li>
            <li>
              <span className="mono">Based in</span>
              <span>{PROFILE.location}</span>
            </li>
          </ul>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-row mono">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("top");
            }}
          >
            Back to top ↑
          </a>
          <span>Built with Next.js</span>
        </div>
      </footer>

      <style>{`
        .co-h{margin:22px 0 48px;font-weight:700;letter-spacing:-.05em;line-height:.98;font-size:clamp(46px,9vw,150px)}
        .ct-line{display:block}
        .ct-word{display:inline-block;white-space:nowrap;margin-right:.22em}
        .ct-ch{display:inline-block;will-change:transform}
        .ct-ch.hop{animation:co-hop .6s var(--ease)}
        @keyframes co-hop{0%{transform:none}35%{transform:translateY(-.16em)}65%{transform:translateY(.03em)}100%{transform:none}}
        .co-row{display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap}
        .co-mail{display:flex;align-items:center;gap:14px;flex-wrap:wrap;min-width:0}
        .co-email{font-size:clamp(22px,3.6vw,52px);font-weight:600;letter-spacing:-.04em;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.16em;overflow-wrap:anywhere;transition:color .3s}
        .co-email:hover{color:var(--ink-2)}
        .co-copy{height:36px;padding:0 16px;font-weight:500;transition:background .3s,color .3s}
        .co-copy:hover{background:var(--ink);color:#fff}
        .co-badge{position:relative;width:150px;height:150px;flex:none;display:grid;place-items:center;color:var(--ink)}
        .co-badge-ring{position:absolute;inset:0;width:100%;height:100%;animation:co-spin 18s linear infinite}
        @keyframes co-spin{to{transform:rotate(360deg)}}
        .co-badge-core{width:58px;height:58px;border-radius:99px;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:22px;transition:transform .5s var(--ease)}
        .co-badge:hover .co-badge-core{transform:scale(1.12) rotate(45deg)}
        .co-links{list-style:none;margin:56px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 32px;border-top:1px solid var(--line)}
        .co-links li{display:flex;flex-direction:column;gap:6px;padding:20px 0;border-bottom:1px solid var(--line);font-size:16px;font-weight:500}
        .co-links .mono{font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:.05em;color:var(--mute)}
        .co-links a:hover{text-decoration:underline;text-underline-offset:3px}
        .foot{padding:28px 0 36px}
        .foot-row{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--mute)}
        .foot-row a:hover{color:var(--ink)}
      `}</style>
    </>
  );
}

