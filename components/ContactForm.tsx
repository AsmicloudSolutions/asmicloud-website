"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
// Google Forms mode: formResponse URL plus a JSON map of our field names to entry IDs.
const GFORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;
const GFORM_ENTRIES: Record<string, string> = (() => {
  try { return JSON.parse(process.env.NEXT_PUBLIC_GOOGLE_FORM_ENTRIES || "{}"); } catch { return {}; }
})();
const field = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-brand-500";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    if (GFORM_URL) {
      setStatus("sending");
      const g = new URLSearchParams();
      for (const [k, v] of fd.entries()) if (GFORM_ENTRIES[k]) g.append(GFORM_ENTRIES[k], String(v));
      try {
        // no-cors: the response is opaque, so success cannot be confirmed from the browser.
        await fetch(GFORM_URL, { method: "POST", mode: "no-cors", body: g });
        setStatus("ok");
      } catch { setStatus("err"); }
      return;
    }
    if (!ENDPOINT) {
      const body = [...fd.entries()].filter(([k]) => k !== "website").map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      setStatus(r.ok ? "ok" : "err");
    } catch { setStatus("err"); }
  }

  if (status === "ok") return <p role="status" className="rounded-lg bg-brand-50 p-6 text-navy-900">Thank you. We will respond to your business email shortly.</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-describedby="form-note">
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label>Full name<input required name="name" autoComplete="name" className={field} /></label>
      <label>Business email<input required type="email" name="email" autoComplete="email" className={field} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Company<input required name="company" autoComplete="organization" className={field} /></label>
        <label>Designation<input name="designation" autoComplete="organization-title" className={field} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Service required
          <select required name="service" className={field} defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>AWS and Multi-Cloud Architecture</option><option>Platform Engineering</option>
            <option>DevOps and Secure CI/CD</option><option>MLOps and AI Platform Engineering</option>
            <option>Site Reliability Engineering</option><option>Cloud Security and SecOps</option>
          </select>
        </label>
        <label>Cloud platform
          <select required name="cloud" className={field} defaultValue="">
            <option value="" disabled>Select a platform</option>
            <option>AWS</option><option>Google Cloud</option><option>Multi-cloud</option>
          </select>
        </label>
      </div>
      <label>Project description<textarea required name="message" rows={5} className={field} /></label>
      <button disabled={status === "sending"} className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-navy-900 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "err" && <p role="alert" className="text-red-700">Something went wrong. Please email us at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
      <p id="form-note" className="text-sm text-slate-500">{ENDPOINT || GFORM_URL ? "We use your details only to respond to this enquiry." : `This opens your email app addressed to ${SITE.email}.`}</p>
    </form>
  );
}
