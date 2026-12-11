import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <Link href="/" className="font-display text-xl font-semibold tracking-[0.18em]">
          VÉLORA<span className="text-accent">.</span>
        </Link>
        <p className="mt-16 font-display text-[clamp(7rem,28vw,18rem)] leading-none font-medium tracking-[-0.06em] text-gradient">404</p>
        <h1 className="mt-4 font-display text-3xl font-medium md:text-4xl">This page drifted off.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-fg px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-3">Back to home</Link>
          <Link href="/work" className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm font-medium transition-colors hover:border-accent-2">See our work</Link>
        </div>
      </div>
    </main>
  );
}
