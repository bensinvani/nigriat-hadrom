"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * 90 years, three generations. A giant serif year scrubs 1936 → 2026
 * (scrub-tied — it should track the scrollbar 1:1); the story beats are
 * threshold-toggled with CSS transitions.
 */
const BEATS = [
  {
    from: 0,
    to: 0.36,
    year: 1936,
    title: "הדור הראשון",
    text: "נגרייה קטנה בדרום. מסור יד, מקצועה, וסבלנות של אומן. כך נולדה נגריית הדרום — לפני קרוב לתשעים שנה.",
  },
  {
    from: 0.36,
    to: 0.68,
    year: 1986,
    title: "דוד נכנס למלאכה",
    text: "דוד בוקובזה מקבל את המקצוע מאביו. ארבעים שנה הוא ליד שולחן העבודה — והידיים עוד זוכרות כל פרויקט.",
  },
  {
    from: 0.68,
    to: 1.01,
    year: 2026,
    title: "דור שלישי",
    text: "אותם ערכים, אותם חומרים הכי טובים שיש. כל רהיט נבנה ביד, בהתאמה אישית מלאה ללקוח.",
  },
];

export function Heritage() {
  const root = useRef<HTMLElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const activeIdx = useRef(0);

  useGSAP(
    () => {
      const counter = { y: 1936 };
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=300%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = BEATS.findIndex(
              (b) => self.progress >= b.from && self.progress < b.to
            );
            if (idx !== -1 && idx !== activeIdx.current) {
              activeIdx.current = idx;
              setActive(idx);
            }
          },
        },
      }).to(counter, {
        y: 2026,
        ease: "none",
        onUpdate: () => {
          if (yearRef.current)
            yearRef.current.textContent = String(Math.round(counter.y));
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-dvh overflow-hidden bg-bone">
      {/* fluted slat bands — his island texture as architecture */}
      <div className="fluted absolute inset-y-0 start-0 w-6 md:w-10 opacity-70" />
      <div className="fluted absolute inset-y-0 end-0 w-6 md:w-10 opacity-70" />

      <div className="flex h-full flex-col items-center justify-center px-8 text-center">
        <p className="font-body text-sm tracking-[0.35em] text-brass mb-2">
          המורשת
        </p>
        <span
          ref={yearRef}
          dir="ltr"
          className="font-display font-black leading-none text-ink tabular-nums"
          style={{ fontSize: "clamp(5rem, 22vw, 16rem)" }}
        >
          1936
        </span>

        <div className="relative mt-8 h-40 w-full max-w-2xl">
          {BEATS.map((b, i) => (
            <div
              key={b.year}
              className={`absolute inset-0 flex flex-col items-center gap-3 transition-all duration-700 ease-out ${
                active === i
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6 pointer-events-none"
              }`}
            >
              <h2
                className="font-display font-medium text-ink"
                style={{ fontSize: "var(--text-title)" }}
              >
                {b.title}
              </h2>
              <p className="font-body text-ink-soft max-w-xl leading-relaxed" style={{ fontSize: "var(--text-lead)" }}>
                {b.text}
              </p>
            </div>
          ))}
        </div>

        {/* progress ticks */}
        <div className="mt-2 flex gap-3" dir="ltr">
          {BEATS.map((b, i) => (
            <span
              key={b.year}
              className={`h-1 w-10 rounded-full transition-colors duration-500 ${
                active >= i ? "bg-brass" : "bg-greige-deep"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
