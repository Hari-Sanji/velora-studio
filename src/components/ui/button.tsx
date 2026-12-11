"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  primary:
    "bg-fg text-ink hover:bg-accent-3 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_10px_40px_-10px_rgba(139,92,246,0.55)]",
  secondary: "border border-line-strong text-fg hover:border-accent-2 hover:bg-white/[0.04]",
  ghost: "text-fg/80 hover:text-fg",
};
const sizes: Record<Size, string> = { md: "h-11 px-5 text-sm", lg: "h-14 px-7 text-[0.95rem]" };

type CommonProps = {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

function Magnet({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const on = enabled && !reduce;
  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={on ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!on || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.28);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative grid size-5 place-items-center overflow-hidden" aria-hidden="true">
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-5 group-hover:translate-x-5" />
          <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );
}

const cls = (variant: Variant, size: Size, className?: string) =>
  cn(
    "group relative inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-tight transition-[background-color,border-color,color,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-60",
    styles[variant],
    sizes[size],
    className,
  );

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  magnetic = true,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const external = typeof href === "string" && /^https?:|^mailto:|^tel:/.test(href);
  const content = <Inner arrow={arrow}>{children}</Inner>;
  return (
    <Magnet enabled={magnetic}>
      {external ? (
        <a href={href as string} className={cls(variant, size, className)} data-cursor="hover" target={String(href).startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link href={href} className={cls(variant, size, className)} data-cursor="hover" {...rest}>
          {content}
        </Link>
      )}
    </Magnet>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  magnetic = false,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <Magnet enabled={magnetic}>
      <button className={cls(variant, size, className)} data-cursor="hover" {...rest}>
        <Inner arrow={arrow}>{children}</Inner>
      </button>
    </Magnet>
  );
}
