"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/hooks";

/** The site is laid out at this width, then scaled down to fit the window. */
const PAGE_W = 1024;

/**
 * A small browser window running the real deployed site. It loads only once its panel is open and on screen,
 * and ignores the mouse until "Try it here" is pressed so it never traps page scrolling.
 */
export function LiveWindow({ url, title, hint, open }: { url: string; title: string; hint?: string; open: boolean }) {
  const host = new URL(url).host;
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.15 });
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  // Closing the panel unloads the site, so nothing keeps running unseen.
  useEffect(() => {
    if (open) return;
    setActive(false);
    setLoaded(false);
  }, [open]);

  const scale = size.w / PAGE_W;

  return (
    <div className="wk-visual lw" role="group" aria-label={`Live preview of ${title}`}>
      <div className="lw-bar">
        <span className="lw-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <a className="lw-url mono" href={url} target="_blank" rel="noreferrer" aria-label={`Open ${host} in a new tab`}>
          <span>{host}</span>
          <b aria-hidden>↗</b>
        </a>
      </div>
      <div className="lw-view" ref={ref}>
        {open && seen && scale > 0 && (
          <iframe
            ref={frameRef}
            src={url}
            title={`${title}, live site`}
            className={loaded ? "is-loaded" : ""}
            tabIndex={active ? 0 : -1}
            onLoad={() => setLoaded(true)}
            style={{
              width: PAGE_W,
              height: size.h / scale,
              transform: `scale(${scale})`,
              pointerEvents: active ? "auto" : "none",
            }}
          />
        )}
        {!active && (
          <button
            className="lw-try"
            onClick={() => {
              setActive(true);
              frameRef.current?.focus();
            }}
          >
            <span>
              Try it here{hint && <em className="mono">{hint}</em>}
            </span>
          </button>
        )}
      </div>
      <style>{`
        .lw{display:flex;flex-direction:column;background:#fff;box-shadow:var(--shadow-hair)}
        .lw-bar{display:flex;align-items:center;gap:12px;padding:9px 12px;background:var(--soft);flex:none}
        .lw-dots{display:flex;gap:5px}
        .lw-dots i{width:9px;height:9px;border-radius:99px;background:rgba(13,13,13,.2)}
        .lw-url{flex:1;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border-radius:99px;padding:5px 12px;font-size:11.5px;color:var(--ink-2);transition:background .3s,color .3s}
        .lw-url span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .lw-url b{font-weight:500}
        .lw-url:hover,.lw-url:focus-visible{background:var(--ink);color:#fff}
        .lw-view{position:relative;flex:1;min-height:0;overflow:hidden;background:var(--paper)}
        .lw-view iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;opacity:0;transition:opacity .5s var(--ease)}
        .lw-view iframe.is-loaded{opacity:1}
        .lw-try{position:absolute;inset:0;width:100%;display:flex;align-items:flex-end;justify-content:center;padding:16px;cursor:pointer}
        .lw-try > span{display:flex;align-items:center;gap:8px;background:var(--ink);color:#fff;border-radius:99px;padding:9px 16px;font-size:13px;font-weight:600;transition:transform .5s var(--ease)}
        .lw-try em{font-style:normal;font-weight:400;font-size:11px;opacity:.7}
        .lw-try:hover > span{transform:translateY(-3px)}
        @media (max-width: 1180px){
          .wk-visual.lw{display:flex;min-height:230px}
        }
        @media (max-width: 900px){
          .wk-visual.lw{height:min(78vw,420px)}
        }
        @media (hover: none){ .lw-try em{display:none} }
      `}</style>
    </div>
  );
}
