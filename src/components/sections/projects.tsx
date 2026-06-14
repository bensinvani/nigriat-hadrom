"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FadeHeading } from "@/components/fade-heading";

/**
 * National-scale projects — sticky card stack: each card covers the previous,
 * the covered card recedes slightly (scrubbed, tracks the scrollbar).
 */
const PROJECTS = [
  {
    title: "מגדלי YOU, תל אביב",
    text: "נגרות פנים בפרויקט מגורים מהיוקרתיים בישראל — מטבחים וחיפויי קיר בסטנדרט מגדל.",
    img: "/media/work-kitchen-tower.jpg",
  },
  {
    title: "בית חולים ברזילי",
    text: "דוד בנה את כל הנגרות במחלקות החדשות — עבודה ציבורית בקנה מידה מלא, בלוחות זמנים של בית חולים פעיל.",
    img: null,
  },
  {
    title: "מלונות ברחבי הארץ",
    text: "חדרים, קבלות ושטחי ציבור — נגרות שעומדת בשימוש של אלפי אורחים, שנה אחרי שנה.",
    img: "/media/work-kitchen-island.jpg",
  },
];

export function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // each card recedes while the NEXT one slides over it
      const steps = gsap.utils.toArray<HTMLElement>(".stack-step");
      steps.forEach((step, i) => {
        if (i === steps.length - 1) return;
        gsap.to(step.querySelector(".stack-card"), {
          scale: 0.92,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: steps[i + 1],
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative bg-bone">
      <div className="pt-24 pb-10 text-center">
        <p className="font-body text-sm tracking-[0.35em] text-brass mb-2">בקנה מידה לאומי</p>
        <FadeHeading
          text="בפרויקטים הגדולים בישראל"
          className="font-display text-ink px-6"
          style={{ fontSize: "var(--text-display)" }}
        />
      </div>

      {PROJECTS.map((p) => (
        <div
          key={p.title}
          className="stack-step sticky top-0 flex h-dvh items-center justify-center px-4 md:px-10"
        >
          <article className="stack-card cove-glow relative grid w-full max-w-5xl overflow-hidden rounded-lg border border-brass/30 bg-greige md:grid-cols-2 min-h-[60dvh]">
              <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
                <h3 className="font-display font-bold text-ink" style={{ fontSize: "var(--text-title)" }}>
                  {p.title}
                </h3>
                <p className="font-body leading-relaxed text-ink-soft" style={{ fontSize: "var(--text-lead)" }}>
                  {p.text}
                </p>
              </div>
              {p.img ? (
                // eslint-disable-next-line @next/next/no-img-element -- local asset
                <img src={p.img} alt={p.title} loading="lazy" className="h-full max-h-[70dvh] w-full object-cover" />
              ) : (
                <div className="fluted min-h-[30dvh] md:min-h-0" />
              )}
            </article>
        </div>
      ))}
    </section>
  );
}
