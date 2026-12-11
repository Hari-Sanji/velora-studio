import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { FOOTER_LINKS, NAV_LINKS } from "@/config/site";
import { getCurrentYear, getServices, getSettings } from "@/lib/data/public";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/components/icons/social";
import { whatsappHref } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

export async function Footer() {
  const [settings, services, year] = await Promise.all([getSettings(), getServices(), getCurrentYear()]);
  const { contact, social } = settings;
  const socials = [
    { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: social.github, label: "GitHub", Icon: GithubIcon },
    { href: social.x, label: "X (Twitter)", Icon: XIcon },
    { href: contact.whatsapp ? whatsappHref(contact.whatsapp) : "", label: "WhatsApp", Icon: WhatsappIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2/40">
      <div className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <div className="container-x relative pt-20 pb-10">
        <Reveal className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-2xl font-semibold tracking-[0.18em]">
              VÉLORA<span className="text-accent">.</span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">{settings.footer.description}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-fg/80 transition-colors hover:text-fg">
                    <Mail className="size-4 text-accent-3" aria-hidden="true" /> {contact.email}
                  </a>
                </li>
              )}
              {contact.location && (
                <li className="inline-flex items-center gap-3 text-muted">
                  <MapPin className="size-4 text-accent-3" aria-hidden="true" /> {contact.location}
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-8 flex gap-2" aria-label="Social links">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent-2 hover:text-fg">
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <FooterCol title="Navigate" className="md:col-span-2" links={NAV_LINKS.map((l) => ({ href: l.href, label: l.label }))} />
          <FooterCol title="Services" className="md:col-span-3" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} />
          <FooterCol title="Studio" className="md:col-span-2" links={FOOTER_LINKS.map((l) => ({ href: l.href, label: l.label }))} />
        </Reveal>

        <p aria-hidden="true" className="mt-20 select-none font-display text-[clamp(4rem,19vw,17rem)] leading-[0.8] font-medium tracking-[-0.06em] text-white/[0.04]">
          VÉLORA
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 text-sm text-subtle md:flex-row md:items-center md:justify-between">
          <p>© {year} {settings.general.agency_name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-fg">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-fg">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { href: string; label: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-mono text-[0.7rem] font-normal uppercase tracking-[0.2em] text-subtle">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-fg/80 transition-colors hover:text-fg">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
