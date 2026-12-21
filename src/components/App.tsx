"use client";

import { SmoothScroll } from "@/lib/scroll";
import { RevealObserver } from "./ui/Reveal";
import Navigation from "./Navigation";
import Hero from "./hero/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Certifications from "./sections/Certifications";
import Experience from "./sections/Experience";
import Journey from "./sections/Journey";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";

export type Assets = { mp4: boolean; webm: boolean; image: boolean; poses: string[]; portrait: boolean };

// Section tag numbers follow page order.
export default function App({ assets }: { assets: Assets }) {
  return (
    <SmoothScroll>
      <RevealObserver />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero assets={assets} />
        <About index={1} hasPhoto={assets.portrait} />
        <Skills index={2} />
        <Work index={3} />
        <Certifications index={4} />
        <Experience index={5} />
        <Journey index={6} hasPhoto={assets.portrait} />
        <Achievements index={7} />
        <Contact index={8} />
      </main>
      <style>{`
        .skip{position:fixed;left:12px;top:12px;z-index:100;transform:translateY(-200%);background:var(--ink);color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;transition:transform .4s var(--ease)}
        .skip:focus{transform:none}
      `}</style>
    </SmoothScroll>
  );
}
