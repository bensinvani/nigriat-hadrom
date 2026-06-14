"use client";
import { useRef, type CSSProperties, type JSX } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Props {
  text: string;
  className?: string;
  style?: CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

/** Whole-block heading reveal — the text arrives as one piece (client's call). */
export function FadeHeading({ text, className = "", style, as: Tag = "h2" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    // @ts-expect-error -- polymorphic ref; all rendered tags are HTMLElements
    <Tag ref={ref} className={className} style={style}>
      {text}
    </Tag>
  );
}
