import { Hero } from "@/components/hero/hero";
import { Intro } from "@/components/sections/intro";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { WhyUs } from "@/components/sections/why-us";
import { ProcessSection } from "@/components/sections/process-section";
import { AboutPreview } from "@/components/sections/about-preview";
import { CTA } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { getFeaturedProjects, getFounders, getServices, getSettings } from "@/lib/data/public";
import { SITE_URL } from "@/config/site";

export default async function HomePage() {
  const [settings, services, projects, founders] = await Promise.all([getSettings(), getServices(), getFeaturedProjects(), getFounders()]);
  const sameAs = Object.values(settings.social).filter(Boolean);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: settings.general.agency_name,
          description: settings.seo.description,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          image: `${SITE_URL}/images/og.png`,
          ...(settings.contact.email ? { email: settings.contact.email } : {}),
          ...(sameAs.length ? { sameAs } : {}),
          founder: founders.map((f) => ({ "@type": "Person", name: f.full_name })),
          areaServed: "Worldwide",
          knowsAbout: services.map((s) => s.title),
        }}
      />
      <Hero availability={settings.availability} />
      <Intro />
      <ServicesOverview services={services} />
      <FeaturedProjects projects={projects} />
      <WhyUs />
      <ProcessSection />
      <AboutPreview founders={founders} />
      <CTA />
    </>
  );
}
