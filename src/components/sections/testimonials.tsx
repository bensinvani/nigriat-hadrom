"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FadeHeading } from "@/components/fade-heading";

/**
 * PLACEHOLDER CONTENT — replace quotes/names with real client testimonials.
 */
const QUOTES = [
  {
    quote: "מחכים לציטוט אמיתי מלקוח — כאן יופיע סיפור על מטבח שדוד בנה.",
    name: "שם הלקוח/ה",
    where: "מטבח · עיר",
  },
  {
    quote: "מקום שמור להמלצה שנייה — חדר שינה, ארונות קיר או פרויקט מסחרי.",
    name: "שם הלקוח/ה",
    where: "חדר שינה · עיר",
  },
  {
    quote: "מקום שמור להמלצה שלישית — מהשרטוט ועד ההתקנה.",
    name: "שם הלקוח/ה",
    where: "ארונות · עיר",
  },
];

export function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".quote-card", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-bone px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-body text-sm tracking-[0.35em] text-brass mb-2 text-center">לקוחות מספרים</p>
        <FadeHeading
          text="מילה של לקוחות"
          className="font-display text-ink text-center mb-14"
          style={{ fontSize: "var(--text-display)" }}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <figure
              key={i}
              className="quote-card flex flex-col gap-6 rounded-lg border border-greige-deep bg-marble p-8 shadow-[0_20px_40px_-30px_rgba(28,26,23,0.3)]"
            >
              <span className="font-display text-6xl leading-none text-brass">”</span>
              <blockquote className="font-body leading-relaxed text-ink-soft grow" style={{ fontSize: "var(--text-lead)" }}>
                {q.quote}
              </blockquote>
              <figcaption>
                <span className="font-display font-medium text-ink block">{q.name}</span>
                <span className="font-body text-sm text-ink-soft">{q.where}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
