import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <span className="mb-3 inline-block rounded-lg bg-white px-3 py-2"><img src="/logo.png" alt="" width={140} height={39} className="h-9 w-auto" /></span>
          <p className="font-semibold text-white">{SITE.name}</p>
          <p className="mt-2 text-sm">{SITE.tagline}</p>
          <a className="mt-4 inline-block text-sm text-brand-100 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <ul className="space-y-2">{NAV.map((n) => (<li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>))}</ul>
        </nav>
        <p className="text-xs text-slate-400">
          All product and technology names are trademarks of their respective owners and are shown only to describe the technologies we work with. Their use does not imply endorsement by, or affiliation with, those vendors.
        </p>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">© {SITE.founded}–{new Date().getFullYear()} {SITE.name}. Founded in {SITE.founded}. All rights reserved.</div>
    </footer>
  );
}
