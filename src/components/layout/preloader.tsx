"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Branded intro shown once per browser session. It's an overlay — the page
 * renders underneath immediately, so it never blocks loading.
 */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("velora-intro") === "1";
      sessionStorage.setItem("velora-intro", "1");
    } catch {}
    if (seen || reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first-visit check needs the browser
    setShow(true);
    const start = performance.now();
    const duration = 1300;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 md:p-10"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
            <span>Digital Studio</span>
            <span>Est. 2026</span>
          </div>
          <div className="overflow-hidden">
            <motion.p
              className="font-display text-[clamp(4rem,18vw,16rem)] leading-none font-medium tracking-[-0.06em]"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              VÉLORA<span className="text-accent">.</span>
            </motion.p>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px w-2/3 overflow-hidden bg-line">
              <div className="h-full bg-accent-2" style={{ width: `${count}%` }} />
            </div>
            <span className="font-mono text-sm tabular-nums text-fg">{String(count).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
