import type { ReactNode } from "react";

type Node = { title: string; sub: string; tag?: string };
export const Box = ({ n }: { n: Node }) => (
  <li className="rounded-xl border border-brand-100 bg-white p-3">
    <p className="text-sm font-semibold text-navy-900">{n.title}</p>
    <p className="mt-1 text-xs text-slate-600">{n.sub}</p>
    {n.tag && <span className="mt-2 inline-block rounded bg-navy-900 px-2 py-0.5 text-[11px] text-white">{n.tag}</span>}
  </li>
);
export const Lane = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <section aria-label={title} className="rounded-2xl border border-slate-200 bg-brand-50 p-4">
    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-600">{n} · {title}</h3>
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</ul>
  </section>
);
export const Down = ({ label }: { label: string }) => (
  <div aria-hidden className="flex items-center justify-center gap-2 py-1 text-xs font-medium text-brand-600"><span>▼</span>{label}</div>
);

