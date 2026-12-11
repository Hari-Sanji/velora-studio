"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Step = { no: string; title: string; text: string };

/** Vertical timeline whose progress line fills as you scroll; steps light up as they pass. */
export function ProcessTimeline({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [active, setActive] = useState(0);

  return (
    <ol ref={ref} className="relative ml-3 md:ml-0">
      <div className="absolute top-2 bottom-2 left-0 w-px bg-line md:left-[7.5rem]" aria-hidden="true" />
      <motion.div
        className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-accent-3 via-accent to-accent/0 md:left-[7.5rem]"
        style={{ scaleY: reduce ? 1 : scaleY }}
        aria-hidden="true"
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.no}
          className="group relative grid gap-3 pb-14 pl-10 last:pb-0 md:grid-cols-[7.5rem_1fr] md:gap-0 md:pl-0"
          onViewportEnter={() => setActive(i)}
          viewport={{ margin: "-45% 0px -45% 0px" }}
          onPointerEnter={() => setActive(i)}
        >
          <span className={cn("font-mono text-sm transition-colors duration-500 md:pt-1", active >= i ? "text-accent-3" : "text-subtle")}>{s.no}</span>
          <span
            className={cn(
              "absolute top-1.5 left-0 size-3 -translate-x-1/2 rounded-full border transition-all duration-500 md:left-[7.5rem]",
              active >= i ? "border-accent-2 bg-accent shadow-[0_0_20px_4px_rgba(139,92,246,0.5)]" : "border-line-strong bg-ink",
            )}
            aria-hidden="true"
          />
          <div className="md:pl-14">
            <h3 className={cn("font-display text-3xl font-medium tracking-tight transition-colors duration-500 md:text-5xl", active >= i ? "text-fg" : "text-fg/35")}>{s.title}</h3>
            <p className={cn("mt-3 max-w-lg text-lg leading-relaxed transition-colors duration-500", active >= i ? "text-muted" : "text-subtle/70")}>{s.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
