import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-navy-900">
          <img src="/logo.png" alt="" width={36} height={36} className="rounded-lg" />
          {SITE.short}
        </Link>
        <nav aria-label="Primary" className="hidden gap-6 text-sm md:flex">
          {NAV.map((n) => (<Link key={n.href} href={n.href} className="hover:text-brand-600">{n.label}</Link>))}
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-slate-300 px-3 py-1.5 text-sm">Menu</summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
            {NAV.map((n) => (<Link key={n.href} href={n.href} className="block rounded px-3 py-2 hover:bg-brand-50">{n.label}</Link>))}
          </nav>
        </details>
      </div>
    </header>
  );
}
