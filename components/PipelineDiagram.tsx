import { PIPELINE_STEPS } from "@/lib/content";

export function PipelineDiagram() {
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {PIPELINE_STEPS.map((s, i) => (
        <li key={s.text} className={`flex items-start gap-3 rounded-xl border p-4 ${s.gate ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-white"}`}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">{i + 1}</span>
          <div>
            <p className="font-medium text-navy-900">{s.text}</p>
            {s.gate && <span className="mt-1 inline-block rounded bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">🔒 {s.gate}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
