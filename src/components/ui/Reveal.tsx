"use client";

import { useEffect } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

/** One global observer: adds .is-in to every .rv / .rv-mask once it enters the viewport. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const scan = () => document.querySelectorAll(".rv:not(.is-in), .rv-mask:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

/** A line of a heading that slides up from a mask. */
export function MaskLine({ children, i = 0, as: Tag = "span" }: { children: ReactNode; i?: number; as?: ElementType }) {
  return (
    <Tag className="rv-mask" style={{ "--i": i } as CSSProperties}>
      <span>{children}</span>
    </Tag>
  );
}

export function SectionTag({ index, label }: { index: number; label: string }) {
  return (
    <p className="tag rv">
      <span>
        {String(index).padStart(2, "0")} — {label}
      </span>
    </p>
  );
}
