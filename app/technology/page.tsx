import { PageHero, Section, Chips } from "@/components/ui";
import { TECH } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Technology and Cloud Expertise: AWS, Google Cloud, Kubernetes, MLOps", "Our technology ecosystem across AWS, Google Cloud, CI/CD, security, MLOps and observability.", "/technology/");

export default function Page() {
  return (
    <>
      <PageHero kicker="Technology" title="Technology and cloud expertise" />
      {TECH.map((t, i) => (
        <Section key={t.category} title={t.category} tone={i % 2 ? "soft" : "white"}>
          <div className="space-y-6">
            {t.groups.map((g) => (<div key={g.name}>{t.groups.length > 1 && <h3 className="mb-3 font-semibold">{g.name}</h3>}<Chips items={g.items} /></div>))}
          </div>
        </Section>
      ))}
      <Section><p className="text-sm text-slate-500">Product names and logos are trademarks of their respective owners. Listing a technology indicates our engineering experience with it, not vendor endorsement or partnership.</p></Section>
    </>
  );
}
