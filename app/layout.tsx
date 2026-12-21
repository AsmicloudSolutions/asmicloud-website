import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Secure Cloud and AI Platform Engineering`, template: `%s | ${SITE.short}` },
  description: SITE.positioning,
  alternates: { canonical: SITE.url + "/" },
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN", url: SITE.url, title: SITE.name, description: SITE.positioning, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo.png`, email: SITE.email, slogan: SITE.tagline, foundingDate: String(SITE.founded), description: SITE.positioning }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
