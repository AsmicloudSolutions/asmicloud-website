import type { ReactNode } from "react";

const TONES = {
  light: { fill: "#f2f7ff", stroke: "#9cc0f7", text: "#0b1f3a", sub: "#41536b" },
  navy: { fill: "#0b1f3a", stroke: "#0b1f3a", text: "#ffffff", sub: "#cbd9f0" },
  vip: { fill: "#fff4d6", stroke: "#d9a93a", text: "#4a3200", sub: "#6b4d0a" },
  plain: { fill: "#ffffff", stroke: "#cbd5e1", text: "#0b1f3a", sub: "#41536b" },
  soft: { fill: "#f8fafc", stroke: "#94a3b8", text: "#0b1f3a", sub: "#41536b" },
} as const;
export type Tone = keyof typeof TONES;

export function Diagram({ id, title, desc, w, h, caption, minWidth = 760, children }: {
  id: string; title: string; desc: string; w: number; h: number; caption?: string; minWidth?: number; children: ReactNode;
}) {
  return (
    <figure className="my-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:p-5">
      <div className="overflow-x-auto">
        <svg role="img" aria-labelledby={`${id}-t ${id}-d`} viewBox={`0 0 ${w} ${h}`} style={{ minWidth }} className="h-auto w-full">
          <title id={`${id}-t`}>{title}</title>
          <desc id={`${id}-d`}>{desc}</desc>
          <defs>
            <marker id="arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="#1d63d8" />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
      {caption && <figcaption className="mt-3 text-sm text-slate-600">{caption}</figcaption>}
    </figure>
  );
}

/** Centered box with a title and optional sub lines. */
export function Box({ x, y, w, h, title, sub = [], tone = "light", ts = 14 }: {
  x: number; y: number; w: number; h: number; title: string; sub?: string[]; tone?: Tone; ts?: number;
}) {
  const t = TONES[tone];
  const block = ts + (sub.length ? 6 + sub.length * 15 : 0);
  const top = y + (h - block) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={t.fill} stroke={t.stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={top + ts * 0.85} textAnchor="middle" fontSize={ts} fontWeight={700} fill={t.text}>{title}</text>
      {sub.map((s, i) => (
        <text key={i} x={x + w / 2} y={top + ts + 6 + (i + 1) * 15 - 3} textAnchor="middle" fontSize={11.5} fill={t.sub}>{s}</text>
      ))}
    </g>
  );
}

/** Container with a left-aligned label. */
export function Zone({ x, y, w, h, title, lines = [], tone = "soft", dashed = false, linesEnd = false }: {
  x: number; y: number; w: number; h: number; title: string; lines?: string[]; tone?: Tone; dashed?: boolean; linesEnd?: boolean;
}) {
  const t = TONES[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={t.fill} stroke={t.stroke} strokeWidth={1.5} strokeDasharray={dashed ? "7 5" : undefined} />
      <text x={x + 12} y={y + 20} fontSize={13} fontWeight={700} fill={t.text}>{title}</text>
      {lines.map((s, i) => (<text key={i} x={linesEnd ? x + w - 12 : x + 12} y={linesEnd ? y + 20 + i * 16 : y + 37 + i * 16} textAnchor={linesEnd ? "end" : "start"} fontSize={11.5} fill={t.sub}>{s}</text>))}
    </g>
  );
}

export function Arrow({ d, label, lx = 0, ly = 0, dashed = false, both = false, anchor = "middle" }: {
  d: string; label?: string; lx?: number; ly?: number; dashed?: boolean; both?: boolean; anchor?: "start" | "middle" | "end";
}) {
  return (
    <g>
      <path d={d} fill="none" stroke="#1d63d8" strokeWidth={1.8} strokeDasharray={dashed ? "5 4" : undefined} markerEnd="url(#arw)" markerStart={both ? "url(#arw)" : undefined} />
      {label && <text x={lx} y={ly} textAnchor={anchor} fontSize={11.5} fontWeight={600} fill="#1d4fa8" stroke="#fff" strokeWidth={4} paintOrder="stroke">{label}</text>}
    </g>
  );
}

export function Note({ x, y, lines, size = 13, bold = false }: { x: number; y: number; lines: string[]; size?: number; bold?: boolean }) {
  return (<g>{lines.map((s, i) => (<text key={i} x={x} y={y + i * (size + 6)} fontSize={size} fontWeight={bold && i === 0 ? 700 : 400} fill="#41536b">{s}</text>))}</g>);
}
