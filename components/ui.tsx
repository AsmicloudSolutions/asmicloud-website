import Link from "next/link";
import type { ReactNode } from "react";

export function Section({ title, kicker, children, tone = "white" }: { title?: string; kicker?: string; children: ReactNode; tone?: "white" | "soft" }) {
  return (
    <section className={tone === "soft" ? "bg-brand-50" : "bg-white"}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        {kicker && <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{kicker}</p>}
        {title && <h2 className="mt-1 max-w-3xl text-3xl font-bold">{title}</h2>}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function PageHero({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-brand-600 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        {kicker && <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">{kicker}</p>}
        <h1 className="mt-2 max-w-4xl text-3xl font-bold !text-white md:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-3xl text-lg text-slate-200">{children}</div>}
      </div>
    </div>
  );
}

export function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" }) {
  const cls = variant === "primary"
    ? "bg-white text-navy-900 hover:bg-brand-100"
    : "border border-white/60 text-white hover:bg-white/10";
  return <Link href={href} className={`inline-block rounded-lg px-5 py-3 font-semibold transition ${cls}`}>{children}</Link>;
}

export function Chips({ items }: { items: string[] }) {
  return (<ul className="flex flex-wrap gap-2">{items.map((i) => (<li key={i} className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-sm text-navy-800">{i}</li>))}</ul>);
}

export function Bullets({ items }: { items: string[] }) {
  return (<ul className="space-y-2">{items.map((i) => (<li key={i} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{i}</li>))}</ul>);
}
