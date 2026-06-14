"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FadeHeading } from "@/components/fade-heading";
import { MAP_CONTOUR, MAP_INNER_BORDERS, MAP_GAZA } from "@/components/map-data";

/**
 * "From the north to Eilat" — the full familiar Israel contour
 * (Israel ∪ West Bank ∪ Gaza, Natural Earth 10m via scripts/generate-map.js)
 * with thin internal boundaries, like a standard Israeli weather map.
 * As you scrub, the country literally FILLS with work pins from north to
 * south: filler points are sampled inside the contour with isPointInFill
 * (jittered grid, sorted by latitude, Gaza excluded), so the swarm hugs the
 * real borders. Named cities label themselves when the fill frontier passes
 * their latitude. City x/y are lat/lon mapped with the same calibration the
 * generator script uses.
 */
const CITIES = [
  { name: "חיפה והצפון", x: 492, y: 146, side: "end" },
  { name: "תל אביב", x: 449, y: 335, side: "start" },
  { name: "ירושלים", x: 537, y: 418, side: "end" },
  { name: "אשקלון", x: 406, y: 444, side: "start" },
  { name: "בארי", x: 390, y: 511, side: "start" },
  { name: "באר שבע", x: 451, y: 556, side: "end" },
  { name: "אילת", x: 484, y: 1005, side: "end" },
] as const;

type Pin = readonly [number, number];

export function Reach() {
  const root = useRef<HTMLElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);
  const gazaRef = useRef<SVGPathElement>(null);
  const pinRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pinsRef = useRef<Pin[]>([]);
  const lastCount = useRef(0);
  const cityCountRef = useRef(0);
  const [pins, setPins] = useState<Pin[]>([]);
  const [cityVisible, setCityVisible] = useState(0);

  // sample filler pins INSIDE the real contour (but never in Gaza) —
  // jittered grid, north→south
  useEffect(() => {
    const contour = outlineRef.current;
    const gaza = gazaRef.current;
    if (!contour || typeof contour.isPointInFill !== "function") return;
    const result: [number, number][] = [];
    const step = 26;
    for (let y = 8; y < 1024; y += step) {
      for (let x = 320; x < 700; x += step) {
        const jx = x + (Math.random() - 0.5) * 16;
        const jy = y + (Math.random() - 0.5) * 16;
        const pt = new DOMPoint(jx, jy);
        if (contour.isPointInFill(pt) && !gaza?.isPointInFill(pt)) {
          result.push([jx, jy]);
        }
      }
    }
    result.sort((a, b) => a[1] - b[1]);
    pinsRef.current = result;
    setPins(result);
  }, []);

  // created ONCE — onUpdate reads pinsRef live, so no rebuild when sampling
  // lands (a dependencies-rebuild here once stacked a second pin trigger and
  // doubled the spacer into a blank scroll zone)
  useGSAP(
    () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const all = pinsRef.current;
            const n = all.length;
            if (!n) return;
            const count = Math.round(self.progress * n);
            if (count !== lastCount.current) {
              // touch only the changed range — direct DOM, no React on the hot path
              const els = pinRefs.current;
              if (count > lastCount.current) {
                for (let i = lastCount.current; i < count; i++)
                  els[i]?.setAttribute("opacity", "1");
              } else {
                for (let i = count; i < lastCount.current; i++)
                  els[i]?.setAttribute("opacity", "0");
              }
              lastCount.current = count;
              // a named city labels itself when the fill frontier passes it
              const frontier = count > 0 ? all[count - 1][1] : -1;
              const visible = CITIES.filter((c) => frontier >= c.y - 10).length;
              if (visible !== cityCountRef.current) {
                cityCountRef.current = visible;
                setCityVisible(visible);
              }
            }
          },
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-dvh overflow-hidden bg-marble">
      <div className="flex h-full flex-col items-center pt-[8dvh]">
        <p className="font-body text-sm tracking-[0.35em] text-brass mb-2">טווח העבודה</p>
        <FadeHeading
          text="מהצפון ועד אילת"
          className="font-display text-ink text-center px-6"
          style={{ fontSize: "var(--text-display)" }}
        />

        <div className="relative mt-4 min-h-0 flex-1 w-full">
          <svg viewBox="280 -20 470 1080" className="mx-auto h-full" fill="none" aria-label="מפת ישראל — אזורי עבודה">
            {/* the full familiar contour, plus thin internal boundaries */}
            <path
              ref={outlineRef}
              d={MAP_CONTOUR}
              fill="var(--color-bone)"
              stroke="var(--color-ink-soft)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d={MAP_INNER_BORDERS}
              fill="none"
              stroke="var(--color-ink-soft)"
              strokeOpacity="0.3"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <path ref={gazaRef} d={MAP_GAZA} fill="none" stroke="none" />

            {/* the fill swarm — every pin a job, north to south */}
            {pins.map(([x, y], i) => (
              <circle
                key={i}
                ref={(el) => {
                  pinRefs.current[i] = el;
                }}
                cx={x}
                cy={y}
                r="4.5"
                fill="var(--color-brass)"
                opacity="0"
                style={{ transition: "opacity 0.45s ease-out" }}
              />
            ))}

            {/* named cities */}
            {CITIES.map((c, i) => (
              <g
                key={c.name}
                className={`transition-all duration-500 ease-out ${
                  cityVisible > i ? "opacity-100" : "opacity-0"
                }`}
              >
                <circle cx={c.x} cy={c.y} r="9" fill="var(--color-ink)" />
                <circle cx={c.x} cy={c.y} r="16" fill="none" stroke="var(--color-ink)" strokeOpacity="0.4" strokeWidth="2" />
                {/* document is RTL → SVG text-anchor start/end are flipped */}
                <text
                  x={c.side === "end" ? c.x + 32 : c.x - 32}
                  y={c.y + 9}
                  textAnchor={c.side === "end" ? "end" : "start"}
                  className="font-display"
                  fontSize="40"
                  fill="var(--color-ink)"
                  stroke="var(--color-marble)"
                  strokeWidth="6"
                  paintOrder="stroke"
                >
                  {c.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
