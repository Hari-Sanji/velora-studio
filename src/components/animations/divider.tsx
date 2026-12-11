"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** A hairline that draws itself across the section on scroll. */
export function Divider({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={cn("h-px origin-left bg-gradient-to-r from-accent/70 via-line-strong to-transparent", className)}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
    />
  );
}
