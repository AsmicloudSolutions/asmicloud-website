import { PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Contact AsmiCloud Solutions", "Talk to us about AWS, Google Cloud, secure CI/CD, MLOps or SRE engagements.", "/contact/");

export default function Page() {
  return (
    <>
      <PageHero kicker="Contact" title="Looking to modernize your cloud infrastructure or accelerate your AI platform? Let's connect." />
      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Email us</h2>
            <p className="mt-2 text-slate-600">Write to us at the address below and we will get back to you.</p>
            <a className="mt-4 inline-block text-lg font-medium text-brand-600 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <p className="mt-6 text-slate-600">Follow us on LinkedIn for updates and articles.</p>
            <a className="mt-2 inline-block font-medium text-brand-600 underline" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">AsmiCloud Solutions on LinkedIn</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/contact-details.svg" alt="Checklist of details to include in your email: name and role, company, contact details, area of interest, current cloud and tooling, and goal and timeline." width={900} height={554} className="h-auto w-full rounded-2xl border border-slate-200" />
        </div>
      </Section>
    </>
  );
}
