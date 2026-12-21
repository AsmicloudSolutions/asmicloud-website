import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { CASE_STUDIES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Case Studies: MLOps, SRE and Secure Delivery", "Customer implementations in enterprise MLOps, platform reliability and secure CI/CD on Google Cloud.", "/case-studies/");

export default function Page() {
  return (
    <>
      <PageHero kicker="Case studies" title="Hands-on enterprise engineering" />
      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((c) => (
            <li key={c.slug} className="flex flex-col rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-semibold text-brand-600">{c.num} · {c.tag}</span>
              <h2 className="mt-2 text-lg font-semibold"><Link href={`/case-studies/${c.slug}/`}>{c.title}</Link></h2>
              <p className="mt-2 flex-1 text-sm">{c.card}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
