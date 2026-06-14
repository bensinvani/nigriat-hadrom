"use client";
import { useEffect, useRef, useState } from "react";
import { usePreload, overallProgress } from "@/lib/store";

/**
 * Branded loader with REAL progress (hero sequence eager batch).
 * A pencil line "draws" the kitchen contour as frames arrive.
 */
export function Loader() {
  const groups = usePreload((s) => s.groups);
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const pathRef = useRef<SVGPathElement>(null);
  const startRef = useRef<number>(0);

  // groups is empty for the first frames before the hero registers — treat as 0
  const progress = Object.keys(groups).length === 0 ? 0 : overallProgress(groups);

  useEffect(() => {
    startRef.current = performance.now();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (path) {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len * (1 - progress)}`;
    }
    if (progress >= 1 && !leaving) {
      // hold the mark a beat so fast loads don't flash
      const elapsed = performance.now() - startRef.current;
      const wait = Math.max(0, 600 - elapsed);
      const t = setTimeout(() => setLeaving(true), wait);
      return () => clearTimeout(t);
    }
  }, [progress, leaving]);

  // safety: never trap the visitor behind a stuck loader
  useEffect(() => {
    const t = setTimeout(() => setLeaving(true), 9000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [leaving]);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-bone transition-opacity duration-700 ease-out ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* pencil contour of the island + pendants, drawn by real progress */}
      <svg
        viewBox="0 0 320 200"
        className="w-64 md:w-80 text-ink-soft"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path
          ref={pathRef}
          d="M20 150 L80 130 L80 90 L230 90 L230 130 L290 150 M80 130 Q85 175 130 178 L230 178 Q272 174 290 150 M110 90 L110 60 M110 44 a8 8 0 1 0 0.01 0 M170 90 L170 50 M170 34 a8 8 0 1 0 0.01 0 M225 90 L225 62 M225 46 a8 8 0 1 0 0.01 0"
        />
      </svg>
      <div className="flex flex-col items-center gap-1">
        <span className="font-display text-2xl font-medium tracking-wide">
          נגריית הדרום
        </span>
        <span className="font-body text-sm text-ink-soft tabular-nums" dir="ltr">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </div>
  );
}
