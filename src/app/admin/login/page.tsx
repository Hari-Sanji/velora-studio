import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5">
      <div className="pointer-events-none absolute top-1/3 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="relative w-full max-w-sm">
        <Link href="/" className="font-display text-xl font-semibold tracking-[0.18em]">
          VÉLORA<span className="text-accent">.</span>
        </Link>
        <div className="mt-8 rounded-3xl border border-line bg-card/70 p-8 backdrop-blur">
          <h1 className="font-display text-2xl font-medium">Admin sign in</h1>
          <p className="mt-2 mb-8 text-sm text-muted">For VÉLORA team members only.</p>
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-xs text-subtle">
          <Link href="/" className="hover:text-fg">← Back to website</Link>
        </p>
      </div>
    </main>
  );
}
