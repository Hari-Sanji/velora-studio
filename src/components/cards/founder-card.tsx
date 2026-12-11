import Image from "next/image";
import type { Founder } from "@/types";
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/icons/social";
import { Globe } from "lucide-react";

const initials = (name: string) => {
  const parts = name.split(/\s+/).filter(Boolean);
  const pick = parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts;
  return pick.map((p) => p[0]?.toUpperCase()).join("");
};

export function FounderCard({ founder, index, detailed = false }: { founder: Founder; index: number; detailed?: boolean }) {
  const links = [
    { href: founder.social_links?.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: founder.social_links?.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: founder.social_links?.github, label: "GitHub", Icon: GithubIcon },
    { href: founder.social_links?.x, label: "X", Icon: XIcon },
    { href: founder.social_links?.website, label: "Website", Icon: Globe },
  ].filter((l) => l.href);

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-line bg-card/60 transition-colors duration-500 hover:border-accent/40">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-ink-2">
        {founder.profile_image ? (
          <Image src={founder.profile_image} alt={`Portrait of ${founder.full_name}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 grid place-items-center" aria-label={`Photo of ${founder.full_name} coming soon`} role="img">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.35),transparent_60%)]" />
            <div className="grid-lines absolute inset-0 opacity-60" />
            <span className="relative font-display text-[7rem] leading-none font-medium tracking-[-0.06em] text-white/90 transition-transform duration-700 ease-out-expo group-hover:scale-105 md:text-[9rem]">
              {initials(founder.full_name)}
            </span>
          </div>
        )}
        <span className="absolute top-5 left-5 font-mono text-xs text-fg/70">Founder {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="p-7 md:p-9">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent-3">{founder.designation}</p>
        <h3 className="mt-2 font-display text-3xl font-medium tracking-tight">{founder.full_name}</h3>
        <p className="mt-4 leading-relaxed text-muted">{founder.biography}</p>
        {founder.skills.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills">
            {founder.skills.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-fg/80">
                {s}
              </li>
            ))}
          </ul>
        )}
        {detailed && founder.responsibilities.length > 0 && (
          <div className="mt-6 border-t border-line pt-6">
            <h4 className="font-mono text-[0.68rem] font-normal uppercase tracking-[0.2em] text-subtle">Focus areas</h4>
            <ul className="mt-3 space-y-1.5 text-sm text-fg/80">
              {founder.responsibilities.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-accent-2">—</span> {r}
                </li>
              ))}
            </ul>
          </div>
        )}
        {links.length > 0 && (
          <ul className="mt-6 flex gap-2">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${founder.full_name} on ${label}`} className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent-2 hover:text-fg">
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
