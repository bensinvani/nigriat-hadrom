"use client";
import { useCallback, useRef, useState } from "react";
import { SequenceCanvas } from "@/components/sequence-canvas";
import { HERO_FRAMES } from "@/lib/config";

/**
 * Sketch-to-real scroll scrub: the hero video starts as a pencil sketch of the
 * kitchen David built and materializes into the finished photograph.
 * Overlay copy flips at progress thresholds (CSS transitions own the easing —
 * velocity-independent smoothness; only the frames are scrub-tied).
 */
const BEATS = [
  { id: "title", show: 0, hide: 0.16 },
  { id: "sketch", show: 0.24, hide: 0.48 },
  { id: "real", show: 0.56, hide: 0.82 },
  { id: "end", show: 0.88, hide: 1.01 },
] as const;

export function Hero() {
  const [active, setActive] = useState<string>("title");
  const activeRef = useRef("title");
  const hintRef = useRef<HTMLDivElement>(null);

  const onProgress = useCallback((p: number) => {
    const zone = BEATS.find((b) => p >= b.show && p < b.hide)?.id ?? "";
    if (zone !== activeRef.current) {
      activeRef.current = zone;
      setActive(zone);
    }
    // direct-DOM fade for the scroll hint (no React on the hot path)
    if (hintRef.current) {
      hintRef.current.style.opacity = String(Math.max(0, 1 - p / 0.06));
    }
  }, []);

  const beat = (id: string, extra = "") =>
    `absolute transition-all duration-700 ease-out will-change-transform ${extra} ${
      active === id
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-6 pointer-events-none"
    }`;

  return (
    <SequenceCanvas
      name="hero"
      frames={HERO_FRAMES}
      poster="/media/hero-poster.webp"
      heightVh={500}
      onProgress={onProgress}
      className="relative"
    >
      {/* opening title — translucent panel keeps it readable on the mobile photo tier */}
      <div className={beat("title", "inset-0 flex flex-col items-center justify-center text-center")}>
        <div className="flex flex-col items-center rounded-lg bg-bone/75 backdrop-blur-sm px-6 py-8 mx-4 md:bg-transparent md:backdrop-blur-none md:p-0 md:m-0">
          <p className="font-body text-sm md:text-base tracking-[0.35em] text-ink-soft mb-4">
            דוד בוקובזה · דור שלישי למלאכה
          </p>
          <h1 className="font-display font-black text-ink leading-none" style={{ fontSize: "var(--text-hero)" }}>
            נגריית הדרום
          </h1>
          <p className="font-body text-lead text-ink-soft mt-6 max-w-xl px-6" style={{ fontSize: "var(--text-lead)" }}>
            תשעים שנה של נגרות אומן, בעבודת יד
          </p>
        </div>
      </div>

      {/* beat 1 — over the sketch */}
      <div className={beat("sketch", "bottom-[18%] inset-x-0 flex justify-center")}>
        <p className="font-display text-title text-ink bg-bone/70 backdrop-blur-sm px-8 py-4 rounded-sm" style={{ fontSize: "var(--text-title)" }}>
          הכל מתחיל בשרטוט על הנייר…
        </p>
      </div>

      {/* beat 2 — as the kitchen materializes */}
      <div className={beat("real", "bottom-[18%] inset-x-0 flex justify-center")}>
        <p className="font-display text-title text-ink bg-bone/70 backdrop-blur-sm px-8 py-4 rounded-sm" style={{ fontSize: "var(--text-title)" }}>
          …ועד המוצר המוגמר
        </p>
      </div>

      {/* end badge */}
      <div className={beat("end", "bottom-[12%] inset-x-0 flex flex-col items-center gap-2")}>
        <p className="font-display text-title font-medium text-ink bg-bone/70 backdrop-blur-sm px-8 py-4 rounded-sm" style={{ fontSize: "var(--text-title)" }}>
          מטבח אמיתי. עבודת יד אמיתית.
        </p>
        <p className="font-body text-sm text-ink-soft bg-bone/60 backdrop-blur-sm px-4 py-1 rounded-sm">
          המטבח הזה נבנה ללקוח — מהסקיצה הזו בדיוק
        </p>
      </div>

      {/* scroll hint */}
      <div
        ref={hintRef}
        className="absolute bottom-6 inset-x-0 flex flex-col items-center gap-2 text-ink-soft"
      >
        <span className="font-body text-xs tracking-[0.3em]">גללו</span>
        <span className="block h-10 w-px bg-brass animate-pulse" />
      </div>
    </SequenceCanvas>
  );
}
