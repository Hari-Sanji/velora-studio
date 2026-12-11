"use client";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false, loading: () => null });

function canUse3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 768) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 8) < 4 || (nav.deviceMemory ?? 8) < 4) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static, GPU-cheap orb used on phones, low-power devices and reduced motion. */
function OrbFallback() {
  return (
    <div className="relative aspect-square w-full" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#ede9fe_0%,#a78bfa_22%,#6d28d9_52%,#1e1036_78%)] opacity-90 shadow-[0_0_120px_20px_rgba(139,92,246,0.35)]" />
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_70%_75%,rgba(8,8,12,0.9),transparent_55%)]" />
      <div className="absolute inset-[2%] animate-spin-slow rounded-full border border-white/15 [transform:rotateX(70deg)]" />
      <div className="absolute inset-[-4%] rounded-full border border-accent-3/10" />
    </div>
  );
}

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px 0px 0px" });
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- capability detection runs in the browser
    setMode(canUse3D() ? "3d" : "fallback");
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full">
      <div className="absolute inset-0 rounded-full bg-accent/25 blur-[120px]" aria-hidden="true" />
      {mode === "3d" ? (
        <div className="absolute inset-0">
          <HeroScene active={inView} />
        </div>
      ) : mode === "fallback" ? (
        <div className="absolute inset-0 grid place-items-center">
          <div className="w-[78%] max-w-md">
            <OrbFallback />
          </div>
        </div>
      ) : null}
    </div>
  );
}
