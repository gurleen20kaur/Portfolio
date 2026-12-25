# Gurleen Wahla · Portfolio

A calm, monochrome "talking-video" portfolio. A looping intro video of me sits in the hero. Everything else is built from my résumé: there are no made-up numbers, clients or links.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and Lenis. No GSAP, no WebGL. Animation is CSS, IntersectionObserver and a few small `requestAnimationFrame` loops.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-check + lint)
npm start        # serve the production build
```

Needs Node.js 20 or newer.

## Sections

| # | Section | Component | What it does |
|---|---------|-----------|--------------|
| – | Navigation | `src/components/Navigation.tsx` | Initials mark, frosted pill nav with a sliding active indicator, top progress bar, full-screen mobile menu (Esc closes) |
| – | Hero | `src/components/hero/Hero.tsx` | Looping talking intro (sound unlocks on first interaction, pauses when you scroll away), ghost first name, CTAs |
| 01 | About | `sections/About.tsx` | Summary, plus a lanyard ID card that swings with the pointer and flips on hover, tap or Enter |
| 02 | Skills | `sections/Skills.tsx` | "Periodic table" of every résumé skill, family filters, sticky inspector with the real logo |
| 03 | Work | `sections/Work.tsx` | Expanding accordion of the 7 projects, each with a grayscale "Illustrative UI" |
| 04 | Certifications | `sections/Certifications.tsx` | Numbered list that floods with ink on hover |
| 05 | Experience | `sections/Experience.tsx` | Timeline whose spine draws as you scroll |
| 06 | Achievements | `sections/Achievements.tsx` | Pinned horizontal gallery, numbers count up |
| 07 | Contact | `sections/Contact.tsx` | Hopping-letter headline, copy-email chip, spinning badge, footer |

All text lives in **`src/lib/data.ts`**. Components only read from it. To change wording, edit that file.

- The phone number is in the résumé but left off the site on purpose. Set `PROFILE.phone` and `PROFILE.phoneHref` to show it.
- Projects have no "View on GitHub" button because the résumé has no per-project repo links. Add `github: "https://..."` to a project to show one.
- `public/resume.pdf` is what the Résumé ↓ buttons download. Replace it when the résumé changes.

## Adding the talking intro video

Until the video exists, the hero shows a neutral placeholder figure and the ID card shows a placeholder avatar. Once these files exist, a rebuild switches to them automatically:

```
public/hero/hero.mp4
public/hero/hero.webm
public/portrait-bust.webp
public/og.jpg
```

**1. Make the 3D character image.** In an image generator, upload the outfit/pose reference image and a clear photo of me, using the Step 1 prompt from the "Talking-Video Portfolio" guide. Output: one 16:9 image of a 3D cartoon me, full body, on plain white.

**2. Make the intro video in Google Flow.** Upload that image and use the guide's Step 2 prompt. Change the spoken script to:

> "Hi, I'm Gurleen. I'm a full stack developer. I build web applications, data visualizations, and AI-integrated systems."

Aim for 8 to 15 seconds, landscape, centred, with a brief pause at the start and end.

**3. Build the hero assets.** Install ffmpeg (`winget install Gyan.FFmpeg`) and numpy (`pip install numpy`), then:

```bash
python scripts/build-hero-assets.py path/to/intro.mp4
# optional: a manual crop (W:H:X:Y in source pixels) and a real photo for the ID card
python scripts/build-hero-assets.py intro.mp4 --crop 800:1000:560:80 --photo me.jpg
npm run build
```

The script:
- finds me on the light background and crops head to toe, centred
- scales to 768 px wide and whitens the backdrop so it blends into the page (`mix-blend-mode: multiply`)
- takes the first ~10 s and makes the loop seamless by cross-fading the last 0.5 s of video into the first 0.5 s, with the same cross-fade on the audio done sample-accurately in numpy. Nothing is stretched, so lips stay in sync.
- writes the H.264/AAC `.mp4`, the VP9/Opus `.webm`, a 480×600 portrait and a 1200×630 OG image

Use `--out some/folder` to write somewhere other than `public/` for a dry run.

## Gaze-following avatar (pose images)

Instead of a video, the hero can use a set of still poses of the 3D avatar. It looks towards the mouse whenever it moves, looks back ahead after 2 seconds without movement, and blinks every few seconds. Until the poses exist, the hero shows the single still in `public/hero/hero.webp`.

**1. Make the poses.** In the same image tool you used for the avatar, upload `Gurleen Avatar.png` and ask for one edit at a time. Start every request with this:

> Edit this image. Keep EVERYTHING identical: same character, face, curly hair, earrings, navy blazer, cream top, black trousers, white sneakers, same standing pose with hands in pockets, same position, size and framing, same lighting and plain white background, same image size. Change ONLY the head and eyes as follows:

Then add one of these lines. Directions are as seen by the viewer:

| Save as | Add this line |
|---|---|
| `center.png` | (no edit: use `Gurleen Avatar.png` itself) |
| `right.png` | Turn the head slightly (about 20°) towards the right side of the image and look that way with the eyes. |
| `left.png` | Turn the head slightly (about 20°) towards the left side of the image and look that way with the eyes. |
| `up.png` | Tilt the head slightly up and look up with the eyes. |
| `down.png` | Tilt the head slightly down and look down with the eyes. |
| `up-right.png` | Turn the head slightly towards the upper right of the image and look that way. |
| `up-left.png` | Turn the head slightly towards the upper left of the image and look that way. |
| `down-right.png` | Turn the head slightly towards the lower right of the image and look that way. |
| `down-left.png` | Turn the head slightly towards the lower left of the image and look that way. |
| `blink-cut.png` | *(preferred over `blink.png`)* A close-up of the head with both eyes closed, at any scale. Only the eyes are used, so the body never moves. |
| `blink.png` | Keep the head straight and close both eyes gently, as in the middle of a blink. |

You need `center` and at least one direction. `left`, `right`, `up`, `down` and `blink` give a good result; the four diagonals make it smoother. If a result changes the body, outfit or framing, regenerate it: the poses should differ only above the shoulders.

**2. Process them.** Put the files in one folder, then:

```bash
python scripts/build-avatar-poses.py path/to/poses-folder
npm run build
```

The script crops every pose to the same 768×960 frame and nudges each one so its body lines up with `center`, which stops the body jittering when the poses switch. It writes `public/hero/poses/*.webp` and refreshes the hero still, the ID-card portrait and the OG image from `center`. It needs ffmpeg and numpy, like the video script.

## Design system

Paper `#f4f2ee`, white cards, ink `#0d0d0d`, grays only. The one exception is real brand logos, which keep their colours with a soft tint glow. Type is Inter Tight (display and body), Instrument Serif italic (one accent word per heading) and JetBrains Mono (labels and numbers). All fonts are self-hosted in `src/fonts`. Every transition uses `cubic-bezier(.16, 1, .3, 1)`. `prefers-reduced-motion` turns off smooth scroll and decorative motion.

## Credits and licences

- Brand logos in `public/logos/` come from [Devicon](https://devicon.dev) (MIT, see `LICENSE-devicon.txt`) and [Simple Icons](https://simpleicons.org) (CC0, see `LICENSE-simple-icons.md`; Claude and GeoPandas). Logos are trademarks of their owners and are used only to name the technologies.
- Fonts: Inter Tight, Instrument Serif and JetBrains Mono, all under the SIL Open Font License 1.1, taken from the Fontsource packages.
- Concept icons (SQL, REST, CI/CD, AI, agents, and so on) are drawn in `src/components/ui/TechLogo.tsx`.
