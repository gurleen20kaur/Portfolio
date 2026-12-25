"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { MaskLine, SectionTag } from "../ui/Reveal";
import { TechLogo } from "../ui/TechLogo";
import { MiniUI } from "../ui/MiniUI";
import { LiveWindow } from "../ui/LiveWindow";

export default function Work({ index }: { index: number }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <div className="wrap">
        <SectionTag index={index} label="Selected work" />
        <div className="wk-head">
          <h2 id="work-h" className="h-section">
            <MaskLine>Things I&apos;ve</MaskLine>
            <MaskLine i={1}>
              <span className="accent">built.</span>
            </MaskLine>
          </h2>
          <p className="wk-count mono rv">
            {String(PROJECTS.length).padStart(2, "0")} projects · hover or tap to open
          </p>
        </div>

        <div className="wk-row rv">
          {PROJECTS.map((p, i) => (
            <Panel key={p.id} p={p} open={open === i} onOpen={() => setOpen(i)} />
          ))}
        </div>
      </div>

      <style>{`
        .wk-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin:18px 0 40px;flex-wrap:wrap}
        .wk-count{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.05em;margin:0}
        .wk-row{display:flex;gap:10px;height:min(78svh,600px);min-height:520px}
        .wk-panel{position:relative;flex:1 1 0;min-width:0;border-radius:26px;background:#fff;box-shadow:var(--shadow-hair);overflow:hidden;transition:flex-grow .9s var(--ease),box-shadow .5s var(--ease)}
        .wk-panel.is-open{flex-grow:12;box-shadow:var(--shadow-hair),var(--shadow-soft)}
        .wk-spine{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:22px 0;text-align:center;transition:opacity .4s var(--ease);z-index:1}
        .wk-panel.is-open .wk-spine{opacity:0;pointer-events:none}
        .wk-spine-num{font-size:12px;color:var(--mute)}
        .wk-spine-title{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:600;font-size:15px;letter-spacing:-.02em;white-space:nowrap;margin:auto 0 18px}
        .wk-plus{width:34px;height:34px;border-radius:99px;box-shadow:inset 0 0 0 1px rgba(13,13,13,.2);display:grid;place-items:center;font-size:18px;transition:transform .6s var(--ease),background .3s,color .3s}
        .wk-spine:hover .wk-plus{transform:rotate(90deg);background:var(--ink);color:#fff}
        .wk-body{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:24px;padding:30px;opacity:0;transition:opacity .5s var(--ease);min-width:640px}
        .wk-panel.is-open .wk-body{opacity:1;transition-delay:.25s}
        .wk-info{display:flex;flex-direction:column;min-width:0;overflow:hidden}
        .wk-kicker{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.05em;margin:0}
        .wk-title{margin:12px 0 0;font-size:clamp(26px,2.5vw,38px);font-weight:700;letter-spacing:-.04em;line-height:1.02}
        .wk-desc{margin:14px 0 0;font-size:15px;line-height:1.55;color:var(--ink-2)}
        .wk-feats{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}
        .wk-feats li{font-size:13px;line-height:1.4;padding-left:14px;position:relative;color:var(--ink-2)}
        .wk-feats li::before{content:"";position:absolute;left:0;top:.55em;width:6px;height:6px;border-radius:2px;background:var(--ink)}
        .wk-tech{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:18px}
        .wk-visual{position:relative;border-radius:18px;background:var(--paper);overflow:hidden;clip-path:inset(0 100% 0 0 round 18px);transition:clip-path 1.1s var(--ease)}
        .wk-panel.is-open .wk-visual{clip-path:inset(0 0 0 0 round 18px);transition-delay:.3s}
        .wk-media{display:block}
        .wk-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform 1.2s var(--ease)}
        .wk-media:hover img{transform:scale(1.04)}
        .wk-media .wk-ill{top:auto;bottom:12px}
        .wk-ill{position:absolute;top:12px;right:12px;font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);background:#fff;border-radius:99px;padding:4px 9px;box-shadow:var(--shadow-hair);z-index:2}
        @media (max-width: 1180px){
          .wk-body{grid-template-columns:minmax(0,1fr);min-width:440px}
          .wk-visual{display:none}
          .wk-row{height:720px}
        }
        @media (max-width: 900px){
          .wk-row{flex-direction:column;height:auto;min-height:0}
          .wk-panel{flex:none}
          .wk-spine{position:relative;flex-direction:row;padding:18px 20px;gap:14px;justify-content:flex-start;width:100%;text-align:left}
          .wk-panel.is-open .wk-spine{opacity:1;pointer-events:auto}
          .wk-spine-title{writing-mode:horizontal-tb;transform:none;flex:1;margin:0;white-space:normal}
          .wk-panel.is-open .wk-plus{transform:rotate(45deg);background:var(--ink);color:#fff}
          .wk-body{position:relative;inset:auto;min-width:0;display:none;padding:0 20px 22px}
          .wk-panel.is-open .wk-body{display:grid}
          .wk-feats{grid-template-columns:1fr}
          .wk-title{display:none}
        }
      `}</style>
    </section>
  );
}

function Panel({ p, open, onOpen }: { p: Project; open: boolean; onOpen: () => void }) {
  const bodyId = `wk-body-${p.id}`;
  return (
    <article className={`wk-panel ${open ? "is-open" : ""}`} onMouseEnter={onOpen} aria-label={p.title}>
      <button className="wk-spine" aria-expanded={open} aria-controls={bodyId} onClick={onOpen} onFocus={onOpen}>
        <span className="wk-spine-num mono">{p.index}</span>
        <span className="wk-spine-title">{p.title}</span>
        <span className="wk-plus" aria-hidden>
          +
        </span>
      </button>
      <div id={bodyId} className="wk-body" inert={!open}>
        <div className="wk-info">
          <p className="wk-kicker mono">
            {p.index} — {p.kicker}
          </p>
          <h3 className="wk-title">{p.title}</h3>
          <p className="wk-desc">{p.description}</p>
          <ul className="wk-feats">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="wk-tech">
            {p.tech.map((t) => (
              <span key={t.name} className="chip">
                <TechLogo name={t.logo} size={14} />
                {t.name}
              </span>
            ))}
            {p.live && (
              <a className="btn btn-primary" href={p.live.url} target="_blank" rel="noreferrer">
                Visit live site ↗
              </a>
            )}
            {p.media && (
              <a className="btn btn-ghost" href={p.media.full} target="_blank" rel="noreferrer">
                {p.media.linkLabel}
              </a>
            )}
            {p.github && (
              <a className="btn btn-primary" href={p.github} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            )}
          </div>
        </div>
        {p.live ? (
          <LiveWindow url={p.live.url} hint={p.live.hint} title={p.title} open={open} />
        ) : p.media ? (
          <a className="wk-visual wk-media" href={p.media.full} target="_blank" rel="noreferrer" tabIndex={-1}>
            <span className="wk-ill mono">{p.media.label}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.media.src} alt={p.media.alt} loading="lazy" decoding="async" width={934} height={1400} />
          </a>
        ) : (
          <div className="wk-visual" aria-hidden>
            <span className="wk-ill mono">Illustrative UI</span>
            <MiniUI kind={p.ui} />
          </div>
        )}
      </div>
    </article>
  );
}
