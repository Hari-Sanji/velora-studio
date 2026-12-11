"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Word-by-word masked reveal. Lines are separated with "\n".
 * Screen readers get the plain text once via aria-label.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  animateOnMount = false,
  accentWords = [],
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  animateOnMount?: boolean;
  accentWords?: string[];
}) {
  const reduce = useReducedMotion();
  const lines = text.split("\n");
  let i = 0;
  const trigger = animateOnMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span aria-label={text.replace(/\n/g, " ")} role="text" className={cn("block", className)} initial={reduce ? false : "hidden"} {...trigger}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const idx = i++;
            const accent = accentWords.includes(word.replace(/[.,!?]/g, ""));
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={cn("inline-block will-change-transform", accent && "text-gradient")}
                  variants={{
                    hidden: { y: "105%", rotate: 4 },
                    show: { y: "0%", rotate: 0, transition: { duration: 1, delay: delay + idx * stagger, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  {word}
                </motion.span>
                {wi < line.split(" ").length - 1 && " "}
              </span>
            );
          })}
        </span>
      ))}
    </motion.span>
  );
}
