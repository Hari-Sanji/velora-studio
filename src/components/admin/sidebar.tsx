"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ExternalLink, FolderKanban, Inbox, LayoutDashboard, LogOut, Menu, Settings, Users, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/app/admin/actions";

const LINKS = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", Icon: Inbox },
  { href: "/admin/projects", label: "Projects", Icon: FolderKanban },
  { href: "/admin/founders", label: "Founders", Icon: Users },
  { href: "/admin/settings", label: "Site settings", Icon: Settings },
];

export function AdminSidebar({ email, newCount }: { email?: string; newCount: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close drawer on navigation
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav className="flex h-full flex-col" aria-label="Admin">
      <Link href="/admin" className="px-3 font-display text-lg font-semibold tracking-[0.18em]">
        VÉLORA<span className="text-accent">.</span>
        <span className="ml-2 align-middle font-mono text-[0.6rem] font-normal tracking-[0.2em] text-subtle">ADMIN</span>
      </Link>
      <ul className="mt-10 space-y-1">
        {LINKS.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active(href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active(href) ? "bg-white/[0.07] text-fg ring-1 ring-white/10" : "text-muted hover:bg-white/[0.04] hover:text-fg",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
              {href === "/admin/inquiries" && newCount > 0 && (
                <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-semibold text-white">{newCount}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-1 border-t border-line pt-4">
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-fg">
          <ExternalLink className="size-4" aria-hidden="true" /> View website
        </Link>
        <form action={signOut}>
          <button type="submit" className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-white/[0.04] hover:text-fg">
            <LogOut className="size-4" aria-hidden="true" /> Sign out
          </button>
        </form>
        {email && <p className="truncate px-3 pt-2 text-xs text-subtle" title={email}>{email}</p>}
      </div>
    </nav>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-line bg-ink-2/60 p-5 lg:block">{nav}</aside>
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-ink/80 px-5 py-3 backdrop-blur lg:hidden">
        <Link href="/admin" className="font-display font-semibold tracking-[0.18em]">VÉLORA<span className="text-accent">.</span></Link>
        <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-line" aria-label="Open admin menu" aria-expanded={open}>
          <Menu className="size-5" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" className="absolute inset-0 bg-black/60" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 border-r border-line bg-ink-2 p-5">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4 grid size-9 place-items-center rounded-full border border-line" aria-label="Close menu">
              <X className="size-4" />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
