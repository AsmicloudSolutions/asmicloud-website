import type { ReactNode } from "react";

export const H2 = ({ children, id }: { children: ReactNode; id?: string }) => <h2 id={id} className="mb-3 mt-12 scroll-mt-24 text-2xl font-bold">{children}</h2>;
export const H3 = ({ children }: { children: ReactNode }) => <h3 className="mb-2 mt-8 text-lg font-semibold text-navy-900">{children}</h3>;
export const P = ({ children }: { children: ReactNode }) => <p className="my-4 leading-7">{children}</p>;
export const UL = ({ items }: { items: ReactNode[] }) => (
  <ul className="my-4 space-y-2">{items.map((i, k) => (<li key={k} className="flex gap-2 leading-7"><span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /><span>{i}</span></li>))}</ul>
);
export const OL = ({ items }: { items: ReactNode[] }) => (
  <ol className="my-4 list-decimal space-y-2 pl-6 leading-7">{items.map((i, k) => <li key={k}>{i}</li>)}</ol>
);
export const Callout = ({ title, children }: { title: string; children: ReactNode }) => (
  <aside className="my-6 rounded-xl border-l-4 border-brand-500 bg-brand-50 p-4">
    <p className="font-semibold text-navy-900">{title}</p>
    <div className="mt-1 leading-7">{children}</div>
  </aside>
);
export const Code = ({ title, code }: { title?: string; code: string }) => (
  <figure className="my-6 overflow-hidden rounded-xl border border-slate-200">
    {title && <figcaption className="border-b border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">{title}</figcaption>}
    <pre className="overflow-x-auto bg-navy-950 p-4 text-[13px] leading-6 text-slate-100"><code>{code}</code></pre>
  </figure>
);
export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
    <table className="w-full min-w-[560px] text-left text-sm">
      <thead className="bg-navy-900 text-white"><tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => (<tr key={i} className={i % 2 ? "bg-brand-50" : "bg-white"}>{r.map((c, j) => <td key={j} className="px-4 py-3 align-top">{c}</td>)}</tr>))}</tbody>
    </table>
  </div>
);
