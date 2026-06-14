"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FadeHeading } from "@/components/fade-heading";

/**
 * Horizontal gallery of David's real work — square frames.
 * RTL: the first card sits at the right; the track translates +x so the rest
 * enter from the left. Per-card reveals ride the containerAnimation
 * (ported from bensinvani/3d-robo-site traits.tsx): caption slides up and the
 * image de-zooms as each card crosses into view. RTL mirror of the robo rule:
 * end positions must be reachable by the LAST card or its reveal never finishes.
 */
const WORKS = [
  { src: "/media/work-kitchen-tower.jpg", title: "מטבח במגדל יוקרה", sub: "תל אביב" },
  { src: "/media/work-wardrobe-fluted.jpg", title: "ארונות קשת מחורצים", sub: "חדר שינה" },
  { src: "/media/work-kitchen-classic.jpg", title: "מטבח קלאסי", sub: "עבודת פנים מלאה" },
  { src: "/media/work-cabinets-cream.jpg", title: "קיר אחסון עד התקרה", sub: "גימור שמנת ופליז" },
  { src: "/media/work-wardrobe-arches.jpg", title: "חדר ארונות", sub: "עליית גג" },
  { src: "/media/work-bedroom.jpg", title: "חדר שינה", sub: "נגרות מלאה בהתאמה" },
  { src: "/media/work-laundry-green.jpg", title: "פינת שירות", sub: "ירוק מרווה ואלון" },
  { src: "/media/work-kitchen-island.jpg", title: "מטבח עם אי", sub: "אלון ואבן" },
  { src: "/media/work-pergola.jpg", title: "עבודות חוץ", sub: "פרגולות ומרפסות" },
];

export function Works() {
  const root = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current!;
      const distance = () => track.scrollWidth - window.innerWidth;
      const xTween = gsap.to(track, {
        x: () => distance(), // +x: RTL track reveals leftward overflow
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });

      // cards enter from the LEFT edge in RTL → trigger on the right edge,
      // mirrored from the robo-site LTR recipe ("left 95%"→"left 65%")
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        gsap.from(card.querySelector(".work-caption"), {
          yPercent: 80,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: xTween,
            start: "right 5%",
            end: "right 35%",
            scrub: true,
          },
        });
        gsap.from(card.querySelector("img"), {
          scale: 1.25,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: xTween,
            start: "right 5%",
            end: "right 45%",
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-dvh overflow-hidden bg-greige/40">
      <div className="absolute top-10 inset-x-0 z-10 flex flex-col items-center gap-1 pointer-events-none">
        <p className="font-body text-sm tracking-[0.35em] text-brass">העבודות</p>
        <FadeHeading
          text="נבנה ביד. נשאר לדורות."
          className="font-display text-ink"
          style={{ fontSize: "var(--text-display)" }}
        />
      </div>

      <div
        ref={trackRef}
        className="flex h-full items-end gap-10 md:gap-16 ps-[8vw] pe-[12vw] pb-[8dvh] w-max"
        style={{ willChange: "transform" }}
      >
        {WORKS.map((w, i) => (
          <figure
            key={w.src}
            className={`work-card group shrink-0 w-[68vw] sm:w-[42vw] md:w-[24rem] ${
              i % 2 === 0 ? "mb-[6dvh]" : "mb-0"
            }`}
          >
            <div className="relative overflow-hidden rounded-sm border border-brass/40 bg-bone shadow-[0_30px_60px_-30px_rgba(28,26,23,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element -- local gallery asset */}
              <img
                src={w.src}
                alt={`${w.title} — ${w.sub}`}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 border-2 border-brass/0 transition-colors duration-500 group-hover:border-brass/60" />
            </div>
            <figcaption className="work-caption mt-4 text-center">
              <span className="font-display text-2xl text-ink block">{w.title}</span>
              <span className="font-body text-sm text-ink-soft">{w.sub}</span>
            </figcaption>
          </figure>
        ))}

        {/* closing card */}
        <div className="shrink-0 w-[60vw] md:w-[22rem] mb-[10dvh] flex flex-col items-center justify-center text-center gap-3">
          <p className="font-display text-ink" style={{ fontSize: "var(--text-title)" }}>
            וגם המטבח שלכם
          </p>
          <p className="font-body text-ink-soft">בהתאמה אישית מלאה, מהשרטוט ועד ההתקנה</p>
        </div>
      </div>
    </section>
  );
}
