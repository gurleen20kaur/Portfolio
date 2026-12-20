"use client";

import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { useScrollTo } from "@/lib/scroll";
import { MaskLine, SectionTag } from "../ui/Reveal";

const KIND_LABEL = { education: "Education", work: "Experience", volunteer: "Volunteer" } as const;

export default function Experience({ index }: { index: number }) {
  const [listRef, progress] = useScrollProgress<HTMLOListElement>("center");
  const [lit, setLit] = useState<boolean[]>(() => TIMELINE.map(() => false));
  const stopRefs = useRef<(HTMLLIElement | null)[]>([]);
  const scrollTo = useScrollTo();

  // A stop lights up as the drawn spine (which tracks 60% of the viewport) reaches it.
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
      { rootMargin: "0px 0px -40% 0px" },
    );
    stopRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience" className="section exp" aria-labelledby="exp-h">
      <div className="wrap">
        <SectionTag index={index} label="Experience" />
        <h2 id="exp-h" className="h-section ex-h">
          <MaskLine>One path,</MaskLine>
          <MaskLine i={1}>
            so <span className="accent">far.</span>
          </MaskLine>
        </h2>

        <ol className="ex-list" ref={listRef}>
          <span className="ex-spine" aria-hidden>
            <span className="ex-spine-fill" style={{ transform: `scaleY(${progress})` }} />
          </span>
          {TIMELINE.map((s, i) => (
            <li
              key={s.title + s.place}
              data-i={i}
              ref={(el) => {
                stopRefs.current[i] = el;
              }}
              className={`ex-stop ${lit[i] ? "is-lit" : ""}`}
            >
              <span className="ex-dot" aria-hidden />
              <p className="ex-year mono">
                {s.year}{" "}
                {s.year !== KIND_LABEL[s.kind] && <span className="ex-kind">· {KIND_LABEL[s.kind]}</span>}
              </p>
              <div className="ex-card">
                <h3 className="ex-title">{s.title}</h3>
                <p className="ex-place">{s.place}</p>
                <p className="ex-detail">{s.detail}</p>
              </div>
            </li>
          ))}
          <li className="ex-stop ex-next is-lit">
            <span className="ex-dot" aria-hidden />
            <p className="ex-year mono">Next</p>
            <a
              href="#contact"
              className="ex-card ex-dashed"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
            >
              <h3 className="ex-title">
                Your <span className="accent">team?</span>
              </h3>
              <p className="ex-place">Let&apos;s talk →</p>
            </a>
          </li>
        </ol>
      </div>

      <style>{`
        .ex-h{margin:18px 0 56px}
        .ex-list{list-style:none;margin:0 auto;padding:0;position:relative;max-width:980px}
        .ex-spine{position:absolute;left:180px;top:8px;bottom:8px;width:2px;background:var(--soft);border-radius:2px}
        .ex-spine-fill{position:absolute;inset:0;background:var(--ink);transform-origin:50% 0;border-radius:2px}
        .ex-stop{position:relative;display:grid;grid-template-columns:160px minmax(0,1fr);gap:0 60px;padding-bottom:44px}
        .ex-dot{position:absolute;left:174px;top:6px;width:14px;height:14px;border-radius:99px;background:var(--paper);box-shadow:inset 0 0 0 2px var(--faint);transition:background .5s var(--ease),box-shadow .5s var(--ease),transform .6s var(--ease)}
        .ex-stop.is-lit .ex-dot{background:var(--ink);box-shadow:inset 0 0 0 2px var(--ink),0 0 0 6px rgba(13,13,13,.08);transform:scale(1.1)}
        .ex-year{margin:3px 0 0;font-size:12px;color:var(--faint);text-align:right;transition:color .5s var(--ease);text-transform:uppercase;letter-spacing:.03em}
        .ex-kind{display:block;margin-top:4px;font-size:10.5px}
        .ex-stop.is-lit .ex-year{color:var(--ink)}
        .ex-card{display:block;background:#fff;border-radius:24px;padding:24px 26px;box-shadow:var(--shadow-hair);opacity:.45;transform:translateX(12px);transition:opacity .7s var(--ease),transform .7s var(--ease),box-shadow .5s}
        .ex-stop.is-lit .ex-card{opacity:1;transform:none}
        .ex-title{margin:0;font-size:clamp(20px,1.9vw,26px);font-weight:700;letter-spacing:-.03em;line-height:1.15}
        .ex-place{margin:6px 0 0;font-size:14px;color:var(--mute)}
        .ex-detail{margin:12px 0 0;font-size:15px;line-height:1.6;color:var(--ink-2)}
        .ex-dashed{background:transparent;box-shadow:none;border:1.5px dashed rgba(13,13,13,.28);transition:background .4s var(--ease),transform .5s var(--ease)}
        .ex-dashed:hover{background:#fff;transform:translateY(-2px)}
        @media (max-width: 760px){
          .ex-spine{left:6px}
          .ex-dot{left:0}
          .ex-stop{grid-template-columns:1fr;padding-left:34px;gap:10px}
          .ex-year{text-align:left}
          .ex-kind{display:inline;margin:0}
        }
      `}</style>
    </section>
  );
}
