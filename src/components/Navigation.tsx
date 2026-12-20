"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { stopScroll, useLenis, useScrollTo } from "@/lib/scroll";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const scrollTo = useScrollTo();
  const lenis = useLenis();

  // Scroll state + progress bar.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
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
  }, []);

  // Active section.
  useEffect(() => {
    const ids = ["top", ...NAV.map((n) => n.id), "certifications"];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          // Certifications sits between Work and Experience; keep Work highlighted there.
          setActive(id === "top" ? "" : id === "certifications" ? "work" : id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Slide the ink indicator under the active link.
  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? linkRefs.current[active] : null;
      setIndicator(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Mobile overlay: Esc closes, page scroll locked.
  useEffect(() => {
    stopScroll(open, lenis.current);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the overlay release scroll before Lenis moves.
    requestAnimationFrame(() => scrollTo(id));
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav-progress" ref={progressRef} aria-hidden />
      <div className="nav-row">
        <a href="#top" className="nav-brand" onClick={go("top")} aria-label={`${PROFILE.name}, back to top`}>
          <span className="nav-mark mono">{PROFILE.initials}</span>
          <span className="nav-name">{PROFILE.name}</span>
        </a>

        <nav className="nav-pill" aria-label="Primary">
          <span
            className="nav-ind"
            aria-hidden
            style={{
              transform: `translateX(${indicator?.x ?? 0}px)`,
              width: indicator?.w ?? 0,
              opacity: indicator ? 1 : 0,
            }}
          />
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              ref={(el) => {
                linkRefs.current[n.id] = el;
              }}
              className={`nav-link ${active === n.id ? "is-active" : ""}`}
              aria-current={active === n.id ? "true" : undefined}
              onClick={go(n.id)}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuBtnRef}
          className="nav-menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="mobile-menu" className="nav-overlay" aria-hidden={!open} inert={!open}>
        <ol className="nav-overlay-list">
          {NAV.map((n, i) => (
            <li key={n.id} style={{ "--i": i } as CSSProperties}>
              <a href={`#${n.id}`} onClick={go(n.id)}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="nav-overlay-foot mono">{PROFILE.email}</p>
      </div>

      <style>{`
        .nav{position:fixed;inset:0 0 auto 0;z-index:50;pointer-events:none}
        .nav-progress{position:absolute;top:0;left:0;right:0;height:2px;background:var(--ink);transform-origin:0 50%;transform:scaleX(0);z-index:2}
        .nav-row{pointer-events:auto;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px var(--gutter);position:relative;z-index:2}
        .nav-brand{display:flex;align-items:center;gap:12px;min-width:0}
        .nav-mark{flex:none;width:44px;height:44px;border-radius:99px;display:grid;place-items:center;font-size:13px;font-weight:600;letter-spacing:.02em;box-shadow:inset 0 0 0 1.5px var(--ink);background:transparent;color:var(--ink);transition:background .45s var(--ease),color .45s var(--ease),transform .9s var(--ease)}
        .nav-brand:hover .nav-mark{transform:rotate(360deg)}
        .nav.is-scrolled .nav-mark{background:var(--ink);color:#fff}
        .nav-name{font-weight:600;letter-spacing:-.02em;font-size:16px;white-space:nowrap;transition:opacity .45s var(--ease),transform .45s var(--ease)}
        .nav.is-scrolled .nav-name{opacity:0;transform:translateX(-8px);pointer-events:none}
        .nav-pill{position:relative;display:flex;align-items:center;padding:5px;border-radius:999px;transition:background .45s var(--ease),box-shadow .45s var(--ease)}
        .nav.is-scrolled .nav-pill{background:rgba(255,255,255,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px -18px rgba(0,0,0,.25)}
        .nav-ind{position:absolute;top:5px;left:0;height:calc(100% - 10px);border-radius:999px;background:var(--ink);transition:transform .6s var(--ease),width .6s var(--ease),opacity .3s}
        .nav-link{position:relative;z-index:1;padding:9px 16px;border-radius:999px;font-size:14px;font-weight:500;color:var(--ink-2);transition:color .35s var(--ease)}
        .nav-link:hover{color:var(--ink)}
        .nav-link.is-active{color:#fff}
        .nav-menu-btn{display:none;height:44px;padding:0 20px;border-radius:999px;background:rgba(255,255,255,.8);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;font-weight:500}
        .nav.is-open .nav-menu-btn{background:var(--ink);color:#fff}
        .nav-overlay{pointer-events:none;position:fixed;inset:0;z-index:1;background:var(--paper);clip-path:circle(0% at calc(100% - 52px) 38px);transition:clip-path .8s var(--ease);display:flex;flex-direction:column;justify-content:center;padding:96px var(--gutter) 40px}
        .nav.is-open .nav-overlay{pointer-events:auto;clip-path:circle(150% at calc(100% - 52px) 38px)}
        .nav-overlay-list{list-style:none;margin:0;padding:0;display:grid;gap:4px}
        .nav-overlay-list li{opacity:0;transform:translateY(30px);transition:opacity .6s var(--ease),transform .8s var(--ease);transition-delay:calc(var(--i)*60ms + 120ms)}
        .nav.is-open .nav-overlay-list li{opacity:1;transform:none}
        .nav-overlay-list a{display:flex;align-items:baseline;gap:16px;font-size:clamp(40px,11vw,72px);font-weight:700;letter-spacing:-.045em;line-height:1.08}
        .nav-overlay-list .mono{font-size:13px;font-weight:400;letter-spacing:0;color:var(--mute)}
        .nav-overlay-foot{margin-top:auto;font-size:13px;color:var(--mute)}
        @media (max-width: 880px){
          .nav-pill{display:none}
          .nav-menu-btn{display:inline-flex;align-items:center}
        }
      `}</style>
    </header>
  );
}
