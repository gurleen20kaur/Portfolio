import fs from "node:fs";
import path from "node:path";
import App from "@/components/App";

// Checked at build time, so the hero falls back gracefully until the intro video exists.
function hasPublic(file: string) {
  return fs.existsSync(path.join(process.cwd(), "public", file));
}

const POSES = ["center", "left", "right", "up", "down", "up-left", "up-right", "down-left", "down-right", "blink"];

export default function Page() {
  return (
    <App
      assets={{
        mp4: hasPublic("hero/hero.mp4"),
        webm: hasPublic("hero/hero.webm"),
        image: hasPublic("hero/hero.webp"),
        poses: POSES.filter((p) => hasPublic(`hero/poses/${p}.webp`)),
        portrait: hasPublic("portrait-bust.webp"),
      }}
    />
  );
}
