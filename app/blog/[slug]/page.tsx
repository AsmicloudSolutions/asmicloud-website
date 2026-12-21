import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { BODIES } from "@/content/blog";
import { POSTS } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return p ? pageMeta(p.title, p.description, `/blog/${p.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((x) => x.slug === slug);
  const Body = BODIES[slug];
  if (!post || !Body) notFound();
  const others = POSTS.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, keywords: post.tags.join(", "), mainEntityOfPage: `${SITE.url}/blog/${post.slug}/`, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } } }} />
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-brand-600 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <p className="text-sm"><Link href="/blog/" className="text-brand-100 underline">Engineering blog</Link>{post.series ? <span className="text-slate-300"> · {post.series}</span> : null}</p>
          <h1 className="mt-3 text-3xl font-bold !text-white md:text-4xl">{post.title}</h1>
          <p className="mt-4 text-sm text-slate-300"><time dateTime={post.date}>{post.date}</time> · {post.minutes} min read · By the {SITE.short} engineering team</p>
        </div>
      </div>
      <article className="mx-auto max-w-4xl px-4 py-10 text-[17px]"><Body /></article>
      <div className="bg-brand-50">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <h2 className="text-xl font-bold">Keep reading</h2>
          <ul className="mt-4 space-y-2">{others.map((o) => <li key={o.slug}><Link className="text-brand-600 underline" href={`/blog/${o.slug}/`}>{o.title}</Link></li>)}</ul>
          <p className="mt-6">Need help with this on your platform? <Link className="font-semibold text-brand-600 underline" href="/contact/">Talk to us</Link>.</p>
        </div>
      </div>
    </>
  );
}
