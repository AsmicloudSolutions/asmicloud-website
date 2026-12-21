import Link from "next/link";
import { PageHero, Section, Bullets } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { CAPABILITIES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "Cloud, DevSecOps, MLOps and SRE Services",
  "AWS and Google Cloud consulting, Kubernetes platform engineering, secure CI/CD, enterprise MLOps, SRE and cloud security services.",
  "/services/",
);

export default function Services() {
  return (
    <>
      <PageHero kicker="Services" title="Six capabilities, one engineering lifecycle">
        From cloud architecture to security operations, delivered as interconnected capabilities.
      </PageHero>
      {CAPABILITIES.map((c, i) => (
        <Section key={c.id} title={c.title} tone={i % 2 ? "soft" : "white"}>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: c.title, description: c.summary, provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, areaServed: ["IN", "Worldwide"] }} />
          <div id={c.id} className="grid gap-6 md:grid-cols-2"><p className="text-lg">{c.summary}</p><Bullets items={c.items} /></div>
          {c.id === "devops-cicd" && <p className="mt-6"><Link className="font-semibold text-brand-600" href="/services/secure-software-delivery-devsecops/">See our secure software delivery approach →</Link></p>}
        </Section>
      ))}
    </>
  );
}
