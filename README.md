# נגריית הדרום — דוד בוקובזה

> A cinematic, scroll-driven landing page for **Nigriat HaDarom** (Southern Carpentry), a third-generation custom-carpentry workshop run by David Bukobza. Hebrew-first, fully RTL.

מהשרטוט על הנייר ועד המוצר המוגמר — תשעים שנה של נגרות אומן בעבודת יד, מהצפון ועד אילת.

---

## ✨ Highlights

- **Sketch → reality hero** — an architectural pencil sketch of a real kitchen David built dissolves into the finished photograph as you scroll, driven by a scroll-scrubbed image sequence (Apple-style, single smoothing layer).
- **Heritage counter** — a pinned section scrubs the years **1936 → 2026** across three generations.
- **Works gallery** — a horizontal RTL gallery of real projects, each photo revealing on entry.
- **National-scale projects** — a sticky card stack (YOU Towers, Barzilai Hospital, hotels).
- **Be'eri tribute** — a deliberately quiet, unanimated section honoring David's kibbutz-rebuilding work.
- **Living map of Israel** — the full country contour *fills with work-site pins north→south* as you scroll, with named cities labeling themselves as the fill passes their latitude.
- **Testimonials** *(placeholder copy — awaiting real client quotes)*.
- **Direct WhatsApp CTA** — taps straight into a pre-filled message to David.

Built for Hebrew/RTL from the ground up, with `prefers-reduced-motion` fallbacks, fluid type, and a real mobile experience (lighter asset tier on phones).

## 🧰 Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (CSS-first `@theme`) |
| Animation | [GSAP](https://gsap.com) + ScrollTrigger + SplitText |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering) |
| State | [Zustand](https://zustand-demo.pmnd.rs) (loader progress bridge) |
| Fonts | Bellefair (display) + Assistant (body), via `next/font` |

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm start        # serve the build
```

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx          # RTL <html dir="rtl">, fonts, smooth-scroll provider
│   ├── page.tsx            # assembles the scroll chapters
│   └── globals.css         # @theme tokens (bone/greige/brass palette, fluid type)
├── components/
│   ├── providers/          # Lenis + GSAP ticker sync
│   ├── sections/           # one component per scroll chapter
│   ├── sequence-canvas.tsx # sticky-canvas frame-sequence scrubber
│   ├── fade-heading.tsx    # whole-block heading reveal
│   └── map-data.ts         # GENERATED Israel contour paths (see scripts/)
└── lib/
    ├── gsap.ts             # single GSAP plugin registration point
    ├── store.ts            # preload/loader progress store
    ├── config.ts           # phone number, WhatsApp link, hero frame count
    └── use-frame-sequence.ts
public/
├── media/                  # posters, photos, sketch
└── sequences/hero/         # scroll-scrubbed hero frames (frame_0001.webp …)
```

## 🛠 Regenerating assets

**Israel map geometry** (Israel + West Bank + Gaza, full familiar contour) is generated from Natural Earth data into `src/components/map-data.ts`:

```bash
node scripts/generate-map.js
```

**Hero frame sequence** is extracted from the source video with ffmpeg (transition-weighted frame timing). The source clip lives at `public/media/hero-seedance.mp4`; `HERO_FRAMES` in `src/lib/config.ts` must match the frame count in `public/sequences/hero/`.

## 📞 Contact

David Bukobza — [WhatsApp / 050-537-1934](https://wa.me/972505371934)

---

<sub>AI-generated hero footage produced with Higgsfield. Project imagery © David Bukobza / Nigriat HaDarom.</sub>
