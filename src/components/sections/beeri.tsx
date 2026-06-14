"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Deliberately quiet. No scroll tricks — a single slow fade.
 * Respect, not spectacle.
 */
export function Beeri() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".beeri-line", {
        opacity: 0,
        y: 18,
        duration: 1.6,
        stagger: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 55%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-ink px-6 py-32 text-center">
      <span className="beeri-line block h-12 w-px bg-brass/70" />
      <h2 className="beeri-line font-display font-medium text-bone max-w-3xl leading-snug" style={{ fontSize: "var(--text-title)" }}>
        אחרי השבעה באוקטובר, דוד משקם את גני הילדים בקיבוץ בארי.
      </h2>
      <p className="beeri-line font-body text-bone/70 max-w-xl leading-relaxed" style={{ fontSize: "var(--text-lead)" }}>
        עבודה שקטה של אמונה בבנייה מחדש — לוח אחרי לוח, גן אחרי גן.
      </p>
      <span className="beeri-line block h-12 w-px bg-brass/70" />
    </section>
  );
}
