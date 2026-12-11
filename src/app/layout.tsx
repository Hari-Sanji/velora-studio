import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_URL } from "@/config/site";
import { getSettings } from "@/lib/data/public";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, general } = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title, template: `%s — ${general.short_name || "VÉLORA"}` },
    description: seo.description,
    applicationName: general.agency_name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: general.agency_name,
      title: seo.title,
      description: seo.description,
      url: SITE_URL,
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: general.agency_name }],
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: ["/images/og.png"] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#08080C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
