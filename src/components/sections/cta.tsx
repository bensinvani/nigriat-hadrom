"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PHONE_DISPLAY, PHONE_INTL, WHATSAPP_URL } from "@/lib/config";

/** Closing chapter: back to the sketch paper, then straight to WhatsApp. */
export function Cta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // whole-block reveal — the headline arrives as one piece (client's call)
      gsap.from(".cta-headline", {
        y: 56,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 65%", toggleActions: "play none none reverse" },
      });
      gsap.from(".cta-item", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });

      // magnetic buttons — desktop pointers only
      if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>(".magnetic").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
          el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.3);
            yTo((e.clientY - r.top - r.height / 2) * 0.3);
          });
          el.addEventListener("mouseleave", () => {
            xTo(0);
            yTo(0);
          });
        });
      }
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-bone">
      {/* the sketch, faint — the story ends where it began */}
      <div
        className="absolute inset-0 opacity-[0.16] bg-cover bg-center"
        style={{ backgroundImage: "url(/media/hero-sketch.png)" }}
      />
      <div className="relative flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-28 text-center">
        <h2
          className="cta-headline font-display text-ink leading-tight max-w-4xl overflow-hidden"
          style={{ fontSize: "var(--text-display)" }}
        >
          בואו נתחיל מסקיצה
        </h2>
        <p className="cta-item font-body text-ink-soft max-w-xl leading-relaxed" style={{ fontSize: "var(--text-lead)" }}>
          ספרו לדוד מה אתם חולמים לבנות — מטבח, ארונות או חדר שינה — ותקבלו שרטוט ראשוני והצעת מחיר.
        </p>
        <div className="cta-item flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic cove-glow inline-flex items-center gap-3 rounded-full bg-brass px-10 py-4 font-body text-lg font-semibold text-bone transition-colors duration-300 hover:bg-ink"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
              <path d="M12 2a10 10 0 0 0-8.65 15.01L2 22l5.13-1.33A10 10 0 1 0 12 2Zm0 18.18a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.04.79.81-2.96-.2-.31a8.18 8.18 0 1 1 6.9 3.8Zm4.49-6.13c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.24-.85.83-.85 2.03s.87 2.36 1 2.52c.12.16 1.72 2.62 4.16 3.68.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.45-.6 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28Z" />
            </svg>
            דברו עם דוד בוואטסאפ
          </a>
          <a
            href={`tel:${PHONE_INTL}`}
            className="magnetic inline-flex items-center gap-2 rounded-full border-2 border-ink px-8 py-3.5 font-body text-lg font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-bone"
            dir="ltr"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <footer className="relative border-t border-greige-deep bg-bone/80 px-6 py-8 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-center md:flex-row">
          <span className="font-display font-medium text-ink">
            נגריית הדרום · דוד בוקובזה
          </span>
          <span className="font-body text-sm text-ink-soft">
            דור שלישי למלאכה · מהשרטוט על הנייר ועד המוצר המוגמר
          </span>
          <a href={`tel:${PHONE_INTL}`} className="font-body text-sm text-brass" dir="ltr">
            {PHONE_DISPLAY}
          </a>
        </div>
      </footer>
    </section>
  );
}
