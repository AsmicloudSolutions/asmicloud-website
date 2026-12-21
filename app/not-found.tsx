import Link from "next/link";
export default function NotFound() {
  return <div className="mx-auto max-w-3xl px-4 py-24"><h1 className="text-3xl font-bold">Page not found</h1><p className="mt-3"><Link className="text-brand-600 underline" href="/">Return home</Link></p></div>;
}
