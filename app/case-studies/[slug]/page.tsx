import { notFound } from "next/navigation";
import { PageHero, Section, Bullets, Chips } from "@/components/ui";
import { MlopsDiagram } from "@/components/MlopsDiagram";
import { SreDiagram } from "@/components/SreDiagram";
import { LifecycleDiagram } from "@/components/LifecycleDiagram";
import { CASE_STUDIES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() { return CASE_STUDIES.map((c) => ({ slug: c.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta(`${c.title}${c.num === "03" ? "" : ` – ${c.subtitle}`}`.slice(0, 70), c.card, `/case-studies/${c.slug}/`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  if (!c) notFound();
  const isGcp = c.num === "03";
  return (
    <>
      <PageHero kicker={`${c.tag} · Case study ${c.num}`} title={c.title}>{c.subtitle}</PageHero>
      {c.headline && <div className="bg-brand-50"><p className="mx-auto max-w-6xl px-4 py-6 text-xl font-semibold text-navy-900">{c.headline}</p></div>}
      <Section title="Executive summary">
        <p className="mb-4 text-sm text-slate-500">Customer: {c.customer}</p>
        <div className="max-w-3xl space-y-4">{c.summary.map((p) => <p key={p}>{p}</p>)}</div>
        {!isGcp && <div className="mt-6"><h3 className="mb-3 font-semibold">Engagement scope</h3><Bullets items={c.scope} /></div>}
      </Section>
      {c.challenges && <Section title="Business challenges" tone="soft"><Bullets items={c.challenges} /></Section>}
      {c.num === "01" && <Section kicker="Platform architecture" title="From experiment to authenticated, GPU-efficient inference" tone="soft"><MlopsDiagram /></Section>}
      {c.num === "02" && <Section kicker="Reliability model" title="From detection to recovery and audit" tone="soft"><SreDiagram /></Section>}
      {isGcp && <Section kicker="Solution architecture" title="Secure application delivery lifecycle"><LifecycleDiagram /></Section>}
      {c.contributions && <Section title="Implementation contributions" tone="soft"><ol className="max-w-3xl list-decimal space-y-2 pl-5">{c.contributions.map((x) => <li key={x}>{x}</li>)}</ol></Section>}
      {c.measures && <Section title="How outcomes are measured"><p className="mb-4 max-w-3xl">We track delivery and security outcomes against these measures, reported with evidence rather than estimates.</p><Chips items={c.measures} /></Section>}
      <Section title="Technologies" tone={isGcp ? "soft" : "white"}><Chips items={c.tech} /></Section>
    </>
  );
}
