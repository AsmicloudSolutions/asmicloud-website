import Link from "next/link";
import { Button, Section } from "@/components/ui";
import { CAPABILITIES, CASE_STUDIES, HIGHLIGHTS } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "AsmiCloud Solutions | AWS and Google Cloud Consulting, DevSecOps, MLOps and SRE",
  "Multi-cloud consulting for secure CI/CD, Kubernetes platform engineering, enterprise MLOps and SRE across AWS and Google Cloud.",
  "/",
);

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-brand-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">{SITE.tagline}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold !text-white md:text-6xl">Engineering Secure Cloud Platforms and Production-Ready AI Infrastructure.</h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-200">AsmiCloud Solutions helps enterprises modernize cloud infrastructure, automate secure software delivery, operationalize machine learning and build reliable cloud-native platforms across AWS and Google Cloud.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact/">Let's Engineer Your Cloud Platform</Button>
            <Button href="/case-studies/" variant="ghost">Explore Our Case Studies</Button>
          </div>
        </div>
      </div>

      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <li key={h.title} className="rounded-xl border border-slate-200 p-5">
              <span className="text-sm font-semibold text-brand-600">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm">{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section kicker="Featured implementations" title="Engineering work across AI, reliability and secure delivery" tone="soft">
        <ul className="grid gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((c) => (
            <li key={c.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-semibold text-brand-600">{c.num} · {c.tag}</span>
              <h3 className="mt-2 text-xl font-semibold"><Link href={`/case-studies/${c.slug}/`} className="hover:text-brand-600">{c.title.length > 60 ? "Secure CI/CD and Airflow Automation" : c.title}</Link></h3>
              <p className="text-sm font-medium text-navy-800">{c.num === "03" ? "Google Cloud" : c.subtitle}</p>
              <p className="mt-3 flex-1 text-sm">{c.card}</p>
              <Link href={`/case-studies/${c.slug}/`} className="mt-4 text-sm font-semibold text-brand-600">Read the case study →</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section kicker="Engineering blog" title="Latest technical articles" tone="soft">
        <ul className="grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold"><Link href={`/blog/${p.slug}/`} className="hover:text-brand-600">{p.title}</Link></h3>
              <p className="mt-2 flex-1 text-sm">{p.description}</p>
              <Link href="/blog/" className="mt-4 text-sm font-semibold text-brand-600">All articles →</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section kicker="Capabilities" title="Secure Cloud and AI Platform Engineering, end to end">
        <p className="max-w-3xl">Cloud Architecture → Infrastructure Automation → Secure CI/CD → Application Deployment → MLOps → Observability → SRE → Security Operations.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <li key={c.id} className="rounded-xl border border-slate-200 p-5">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm">{c.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="bg-navy-900 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-2xl font-bold !text-white">Looking to modernize your cloud infrastructure or accelerate your AI platform? Let's connect.</h2>
          <p className="mt-4"><a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </div>
    </>
  );
}
