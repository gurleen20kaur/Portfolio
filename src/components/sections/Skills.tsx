"use client";

import { useState, type CSSProperties } from "react";
import { FAMILIES, FAMILY_LABEL, SKILLS, type Family } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { MaskLine, SectionTag } from "../ui/Reveal";
import { TechLogo, brandTint, isBrand } from "../ui/TechLogo";

export default function Skills({ index }: { index: number }) {
  const [filter, setFilter] = useState<Family | "All">("All");
  const [current, setCurrent] = useState(0);
  const [gridRef, gridIn] = useInView<HTMLOListElement>({ threshold: 0.15 });
  const skill = SKILLS[current];
  const tint = brandTint(skill.logo);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionTag index={index} label="Skills" />
        <h2 id="skills-h" className="h-section sk-h">
          <MaskLine>The periodic table</MaskLine>
          <MaskLine i={1}>
            of my <span className="accent">stack.</span>
          </MaskLine>
        </h2>

        <div className="sk-chips rv" role="group" aria-label="Filter skills by family">
          {(["All", ...FAMILIES] as const).map((f) => (
            <button
              key={f}
              className={`sk-chip ${filter === f ? "is-on" : ""}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "All" ? "All" : FAMILY_LABEL[f]}
            </button>
          ))}
        </div>

        <div className="sk-layout">
          <ol ref={gridRef} className={`sk-grid ${gridIn ? "is-in" : ""}`} aria-label="Skills">
            {SKILLS.map((s, i) => {
              const dim = filter !== "All" && s.family !== filter;
              return (
                <li
                  key={s.name}
                  style={
                    {
                      "--d8": `${(Math.floor(i / 8) + (i % 8)) * 40}ms`,
                      "--d4": `${(Math.floor(i / 4) + (i % 4)) * 40}ms`,
                    } as CSSProperties
                  }
                  className={`sk-cell ${dim ? "is-dim" : ""} ${current === i ? "is-cur" : ""}`}
                >
                  <button
                    className="sk-tile"
                    onMouseEnter={() => setCurrent(i)}
                    onFocus={() => setCurrent(i)}
                    onClick={() => setCurrent(i)}
                    aria-describedby="sk-inspector"
                    tabIndex={dim ? -1 : 0}
                  >
                    <span className="sk-num mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="sk-sym">{s.symbol}</span>
                    <span className="sk-name">{s.name}</span>
                    <span className="sk-fam mono">{s.family}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <aside id="sk-inspector" className="sk-insp card" aria-live="polite">
            <div className="sk-insp-top mono">
              <span>{String(current + 1).padStart(2, "0")}</span>
              <span>{FAMILY_LABEL[skill.family]}</span>
            </div>
            <div className="sk-logo-wrap" style={{ "--tint": tint } as CSSProperties}>
              <div className="sk-glow" aria-hidden style={{ opacity: isBrand(skill.logo) ? 1 : 0 }} />
              <div className="sk-logo" key={skill.name}>
                <TechLogo name={skill.logo} size={isBrand(skill.logo) ? 150 : 120} />
              </div>
            </div>
            <p className="sk-insp-name">{skill.name}</p>
            <p className="sk-insp-sub mono">
              {skill.symbol} · {skill.family}
            </p>
            <div className="sk-used">
              <p className="mono sk-used-h">{skill.usedIn.length ? "Used in" : "From"}</p>
              {skill.usedIn.length ? (
                <ul>
                  {skill.usedIn.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              ) : (
                <p className="sk-used-none">Technical skills, {FAMILY_LABEL[skill.family]}</p>
              )}
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .sk-h{margin:18px 0 30px}
        .sk-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
        .sk-chip{height:36px;padding:0 16px;border-radius:999px;font-size:13.5px;font-weight:500;box-shadow:inset 0 0 0 1px rgba(13,13,13,.18);transition:background .35s var(--ease),color .35s var(--ease)}
        .sk-chip:hover{background:#fff}
        .sk-chip.is-on{background:var(--ink);color:#fff;box-shadow:none}
        .sk-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:24px;align-items:start}
        .sk-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}
        .sk-cell{opacity:0;transform:translateY(14px) scale(.96);transition:opacity .7s var(--ease),transform .7s var(--ease),filter .4s;transition-delay:var(--d8)}
        .sk-grid.is-in .sk-cell{opacity:1;transform:none}
        .sk-grid.is-in .sk-cell.is-dim{opacity:.22;filter:grayscale(1);transition-delay:0ms}
        .sk-tile{width:100%;aspect-ratio:1/1.08;border-radius:14px;background:#fff;box-shadow:var(--shadow-hair);display:flex;flex-direction:column;align-items:flex-start;padding:10px 10px 9px;text-align:left;position:relative;transition:transform .45s var(--ease),box-shadow .45s var(--ease),background .3s}
        .sk-tile:hover,.sk-cell.is-cur .sk-tile{transform:translateY(-3px);box-shadow:inset 0 0 0 1.5px var(--ink),0 18px 30px -20px rgba(13,13,13,.4)}
        .sk-num{font-size:10px;color:var(--mute)}
        .sk-sym{font-size:clamp(22px,2.3vw,34px);font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:auto}
        .sk-name{font-size:11.5px;font-weight:500;margin-top:6px;line-height:1.15;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .sk-fam{font-size:9px;color:var(--faint);text-transform:uppercase;letter-spacing:.06em;margin-top:2px}
        .sk-insp{position:sticky;top:96px;padding:20px;border-radius:26px;box-shadow:var(--shadow-hair),var(--shadow-soft)}
        .sk-insp-top{display:flex;justify-content:space-between;font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.05em}
        .sk-logo-wrap{position:relative;height:190px;display:grid;place-items:center;margin:8px 0}
        .sk-glow{position:absolute;width:170px;height:170px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--tint) 28%,transparent),transparent);filter:blur(10px);transition:opacity .4s}
        .sk-logo{position:relative;animation:sk-pop .6s var(--ease)}
        @keyframes sk-pop{0%{transform:scale(.7);opacity:0}100%{transform:none;opacity:1}}
        .sk-insp-name{margin:0;font-size:26px;font-weight:700;letter-spacing:-.035em}
        .sk-insp-sub{margin:2px 0 0;font-size:12px;color:var(--mute)}
        .sk-used{margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
        .sk-used-h{margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--mute)}
        .sk-used ul{margin:0;padding:0;list-style:none;display:grid;gap:6px}
        .sk-used li{font-size:14px;font-weight:500}
        .sk-used li::before{content:"→ ";color:var(--faint)}
        .sk-used-none{margin:0;font-size:14px;color:var(--ink-2)}
        @media (max-width: 1080px){
          .sk-layout{grid-template-columns:1fr}
          .sk-insp{position:relative;top:0}
        }
        @media (max-width: 720px){
          .sk-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
          .sk-cell{transition-delay:var(--d4)}
          .sk-sym{font-size:24px}
        }
      `}</style>
    </section>
  );
}
