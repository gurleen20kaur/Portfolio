"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { JOURNEY, type JourneyPhoto } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { MaskLine, SectionTag } from "../ui/Reveal";

// The road swings between these x positions (% of width) as it passes each stop.
const SWING = 62;
const markerX = (i: number) => (i % 2 === 0 ? 50 + 0.75 * (SWING - 50) : 50 - 0.75 * (SWING - 50));

function roadPath(n: number) {
  // One cubic per stop, from the centre line back to the centre line, bulging alternately right and left.
  let d = "M50 0";
  for (let i = 0; i < n; i++) {
    const c = i % 2 === 0 ? SWING : 100 - SWING;
    const y0 = (i * 100) / n;
    const y1 = ((i + 1) * 100) / n;
    d += ` C${c} ${y0 + (y1 - y0) * 0.15} ${c} ${y1 - (y1 - y0) * 0.15} 50 ${y1}`;
  }
  return d;
}

export default function Journey({ index, hasPhoto }: { index: number; hasPhoto: boolean }) {
  const [listRef, progress] = useScrollProgress<HTMLOListElement>("center");
  const [lit, setLit] = useState<boolean[]>(() => JOURNEY.map(() => false));
  const stopRefs = useRef<(HTMLLIElement | null)[]>([]);
  const d = roadPath(JOURNEY.length);

  // A stop "develops" (photo goes from gray to colour) once the road reaches it.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        setLit((prev) => {
          const next = [...prev];
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.i);
            next[i] = e.isIntersecting || e.boundingClientRect.top < 0;
          }
          return next;
        });
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    stopRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="journey" className="section jr" aria-labelledby="jr-h">
      <div className="wrap">
        <div className="jr-head">
          <SectionTag index={index} label="My journey" />
          <h2 id="jr-h" className="h-section jr-h">
            <MaskLine>
              The story <span className="accent">so far.</span>
            </MaskLine>
          </h2>
          <p className="jr-follow accent rv">follow the road ↓</p>
        </div>

        <ol className="jr-list" ref={listRef} style={{ "--n": JOURNEY.length, "--p": progress } as CSSProperties}>
          <svg className="jr-road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path d={d} className="jr-road-bg" vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              className="jr-road-fg"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              style={{ strokeDashoffset: 1 - progress }}
            />
          </svg>

          {JOURNEY.map((s, i) => (
            <li
              key={s.id}
              data-i={i}
              ref={(el) => {
                stopRefs.current[i] = el;
              }}
              className={`jr-stop ${i % 2 ? "is-odd" : ""} ${lit[i] ? "is-lit" : ""}`}
              style={{ "--mx": `${markerX(i)}%`, "--my": `${((i + 0.5) * 100) / JOURNEY.length}%` } as CSSProperties}
            >
              <span className="jr-marker" aria-hidden>
                {hasPhoto ? <img src="/portrait-bust.webp" alt="" width={44} height={44} /> : <span />}
              </span>

              <div className="jr-photos">
                {s.extra && <Polaroid photo={s.extra} tilt={i % 2 ? 7 : -7} className="jr-pol-extra" />}
                {s.photo ? (
                  <Polaroid photo={s.photo} tilt={i % 2 ? -3 : 3} caption={s.caption} />
                ) : s.ticket ? (
                  <Ticket {...s.ticket} caption={s.caption} tilt={i % 2 ? -3 : 3} />
                ) : null}
              </div>

              <div className="jr-card">
                <p className="jr-year accent">{s.year}</p>
                <h3 className="jr-title">{s.title}</h3>
                <p className="jr-place mono">{s.place}</p>
                <p className="jr-detail">{s.detail}</p>
                {s.chips && (
                  <ul className="jr-chips" aria-label="Results">
                    {s.chips.map((c) => (
                      <li key={c} className="chip">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
        .jr-head{text-align:center;display:flex;flex-direction:column;align-items:center}
        .jr-h{margin:18px 0 6px}
        .jr-follow{margin:0;font-size:22px}
        .jr-list{list-style:none;margin:56px auto 0;padding:0;position:relative;max-width:1120px;display:grid;grid-auto-rows:minmax(460px,auto)}
        .jr-road{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
        .jr-road path{fill:none}
        .jr-road-bg{stroke:rgba(13,13,13,.16);stroke-width:1.5;stroke-dasharray:4 7}
        .jr-road-fg{stroke:var(--ink);stroke-width:2;stroke-dasharray:1 1;stroke-linecap:round}
        .jr-stop{position:relative;display:grid;grid-template-columns:minmax(0,40fr) minmax(0,20fr) minmax(0,40fr);align-items:center;grid-template-areas:"photo . card"}
        .jr-stop.is-odd{grid-template-areas:"card . photo"}
        .jr-marker{position:absolute;left:var(--mx);top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:99px;background:#fff;padding:3px;box-shadow:0 0 0 1px var(--line),0 10px 20px -12px rgba(0,0,0,.4);z-index:2;transform:scale(.7);opacity:.5;transition:transform .7s var(--ease),opacity .7s var(--ease),box-shadow .7s}
        .jr-marker img,.jr-marker span{width:100%;height:100%;border-radius:99px;object-fit:cover;display:block;background:var(--soft)}
        .jr-stop.is-lit .jr-marker{transform:none;opacity:1;box-shadow:0 0 0 2px var(--ink),0 12px 24px -12px rgba(0,0,0,.45)}
        .jr-photos{grid-area:photo;position:relative;display:flex;justify-content:center;padding:28px 0}
        .jr-card{grid-area:card;background:#fff;border-radius:24px;padding:24px 26px;box-shadow:var(--shadow-hair),var(--shadow-soft);opacity:.4;transform:translateY(16px);transition:opacity .8s var(--ease),transform .8s var(--ease)}
        .jr-stop.is-lit .jr-card{opacity:1;transform:none}
        .jr-year{margin:0;font-size:30px;line-height:1;color:var(--ink)}
        .jr-title{margin:8px 0 0;font-size:clamp(20px,1.9vw,26px);font-weight:700;letter-spacing:-.03em;line-height:1.15}
        .jr-place{margin:6px 0 0;font-size:11.5px;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
        .jr-detail{margin:12px 0 0;font-size:15px;line-height:1.6;color:var(--ink-2)}
        .jr-chips{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
        .jr-chips .chip{background:var(--paper)}
        .jr-pol{position:relative;margin:0;background:#fff;padding:10px 10px 0;width:min(300px,100%);box-shadow:0 1px 0 rgba(0,0,0,.04),0 24px 40px -24px rgba(13,13,13,.45);transform:rotate(var(--tilt));transition:transform .7s var(--ease)}
        .jr-pol:hover{transform:rotate(0deg) scale(1.03);z-index:3}
        .jr-pol::before{content:"";position:absolute;top:-12px;left:50%;width:92px;height:24px;margin-left:-46px;background:rgba(214,210,203,.75);transform:rotate(calc(var(--tilt) * -1.3));box-shadow:0 1px 2px rgba(0,0,0,.08);z-index:1}
        .jr-pol img{width:100%;height:auto;max-height:340px;object-fit:cover;display:block;filter:grayscale(1) contrast(.92) brightness(1.06);transition:filter 1.4s var(--ease)}
        .jr-stop.is-lit .jr-pol img{filter:none}
        .jr-pol figcaption{font-family:var(--font-serif);font-style:italic;font-size:19px;text-align:center;padding:10px 6px 14px;color:var(--ink-2)}
        .jr-pol.jr-pol-extra{position:absolute;width:min(200px,64%);top:6px;padding-bottom:10px}
        .jr-stop:not(.is-odd) .jr-pol-extra{left:-4%}
        .jr-stop.is-odd .jr-pol-extra{right:-4%}
        .jr-pol-extra img{max-height:220px}
        .jr-stop:not(.is-odd) .jr-photos > .jr-pol:last-child{margin-left:18%}
        .jr-stop.is-odd .jr-photos > .jr-pol:last-child{margin-right:18%}
        .jr-photos > .jr-pol:only-child{margin:0 !important}
        .jr-ticket{position:relative;margin:0;width:min(340px,100%);transform:rotate(var(--tilt));transition:transform .7s var(--ease);display:grid;grid-template-columns:1fr 76px;filter:drop-shadow(0 22px 26px rgba(13,13,13,.22))}
        .jr-ticket:hover{transform:rotate(0) scale(1.03)}
        .jr-tk-main,.jr-tk-stub{background:#fff;padding:18px 18px 16px}
        .jr-tk-main{border-radius:16px 0 0 16px;-webkit-mask:radial-gradient(circle 9px at 100% 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 100% 100%,#0000 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 9px at 100% 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 100% 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
        .jr-tk-stub{border-radius:0 16px 16px 0;border-left:2px dashed var(--soft);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px 10px;-webkit-mask:radial-gradient(circle 9px at 0 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 0 100%,#0000 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 9px at 0 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 0 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
        .jr-tk-stub .mono{writing-mode:vertical-rl;font-size:11px;letter-spacing:.14em;color:var(--mute)}
        .jr-tk-bars{width:30px;height:46px;background:repeating-linear-gradient(0deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px)}
        .jr-tk-kicker{margin:0;font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}
        .jr-tk-route{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0}
        .jr-tk-route div{display:flex;flex-direction:column}
        .jr-tk-route span{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--faint)}
        .jr-tk-route strong{font-size:22px;font-weight:700;letter-spacing:-.03em}
        .jr-tk-route svg{width:44px;flex:none;color:var(--ink)}
        .jr-tk-meta{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:var(--mute);border-top:1px dashed var(--line);padding-top:10px}
        .jr-ticket figcaption{grid-column:1/-1;font-family:var(--font-serif);font-style:italic;font-size:19px;text-align:center;padding-top:14px;color:var(--ink-2)}
        @media (max-width: 760px){
          .jr-list{grid-auto-rows:auto;padding-left:34px}
          .jr-road{display:none}
          .jr-list::before{content:"";position:absolute;left:9px;top:0;bottom:0;width:2px;background:linear-gradient(var(--ink) calc(var(--p,0) * 100%),var(--soft) 0)}
          .jr-stop,.jr-stop.is-odd{grid-template-columns:1fr;grid-template-areas:"card" "photo";padding-bottom:40px}
          .jr-marker{left:-24px;top:20px;width:40px;height:40px;margin:0 0 0 -20px}
          .jr-photos{padding:34px 0 0}
          .jr-stop .jr-photos > .jr-pol:last-child{margin:0 0 0 22% !important}
          .jr-pol.jr-pol-extra{left:0 !important;right:auto !important;top:20px}
        }
      `}</style>
    </section>
  );
}

function Ticket({ from, to, date, caption, tilt }: { from: string; to: string; date: string; caption: string; tilt: number }) {
  return (
    <figure className="jr-ticket" style={{ "--tilt": `${tilt}deg` } as CSSProperties} aria-label={`${caption}: ${to}, ${date}`}>
      <div className="jr-tk-main">
        <p className="jr-tk-kicker mono">Boarding pass</p>
        <div className="jr-tk-route">
          <div>
            <span className="mono">From</span>
            <strong>{from}</strong>
          </div>
          <svg viewBox="0 0 48 24" aria-hidden>
            <path d="M2 12h40M34 5l8 7-8 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <span className="mono">To</span>
            <strong>{to}</strong>
          </div>
        </div>
        <div className="jr-tk-meta mono">
          <span>Date · {date}</span>
          <span>Class · One way</span>
        </div>
      </div>
      <div className="jr-tk-stub" aria-hidden>
        <span className="mono">{date}</span>
        <span className="jr-tk-bars" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Polaroid({ photo, tilt, caption, className }: { photo: JourneyPhoto; tilt: number; caption?: string; className?: string }) {
  return (
    <figure className={`jr-pol ${className ?? ""}`} style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
