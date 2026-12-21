import { LIFECYCLE } from "@/lib/content";

/** Secure application delivery lifecycle: HTML/CSS diagram, text-based so it is accessible and responsive. */
export function LifecycleDiagram() {
  return (
    <figure aria-labelledby="lc-cap" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <figcaption id="lc-cap" className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Google Cloud · DevSecOps · CI/CD · SRE</p>
        <p className="text-xl font-bold text-navy-900">Secure application delivery lifecycle</p>
      </figcaption>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LIFECYCLE.map((s, i) => (
          <li key={s.title} className="relative rounded-xl border border-brand-100 bg-brand-50 p-4">
            <span className="text-xs font-semibold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
            <p className="font-semibold text-navy-900">{s.title}</p>
            <p className="mt-1 text-sm text-slate-600">{s.sub}</p>
            {s.note && <span className="mt-2 inline-block rounded bg-navy-900 px-2 py-0.5 text-xs text-white">{s.note}</span>}
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm text-slate-600">
        Trivy scans code, dependencies, images and IaC in the pipeline. Security Command Center provides cloud posture and threat visibility across supported Google Cloud resources; it complements, and does not replace, source-code and image scanning.
      </p>
    </figure>
  );
}
