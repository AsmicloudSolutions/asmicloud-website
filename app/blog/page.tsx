import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { POSTS } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Engineering Blog: AWS, Google Cloud, Kubernetes and AI Agents", "Technical articles on AWS networking, GKE monitoring, private Kubernetes access and AI agent identity from the AsmiCloud engineering team.", "/blog/");

export default function Page() {
  return (
    <>
      <PageHero kicker="Engineering blog" title="Practical cloud engineering, explained clearly">
        Architecture notes from the AsmiCloud engineering team on AWS, Google Cloud, Kubernetes, security and AI platforms.
      </PageHero>
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {POSTS.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl border border-slate-200 p-6 shadow-sm">
              {p.series && <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.series}</span>}
              <h2 className="mt-2 text-xl font-semibold"><Link href={`/blog/${p.slug}/`} className="hover:text-brand-600">{p.title}</Link></h2>
              <p className="mt-2 flex-1 text-sm">{p.description}</p>
              <p className="mt-4 text-xs text-slate-500"><time dateTime={p.date}>{p.date}</time> · {p.minutes} min read</p>
              <ul className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-navy-800">{t}</li>)}</ul>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
