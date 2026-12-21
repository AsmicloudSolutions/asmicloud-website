import { PageHero, Section } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Contact AsmiCloud Solutions", "Talk to us about AWS, Google Cloud, secure CI/CD, MLOps or SRE engagements.", "/contact/");

export default function Page() {
  return (
    <>
      <PageHero kicker="Contact" title="Looking to modernize your cloud infrastructure or accelerate your AI platform? Let's connect." />
      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div><h2 className="text-xl font-semibold">Email</h2><a className="mt-2 inline-block text-brand-600 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
