'use client';

/**
 * Case study charts (recharts). Loaded after the page by next/dynamic, so the charting library stays out of the first
 * load; every number in a chart is also in the page text or a table. Dec 3 2026 (Jorgen): charts sit on the site's
 * dark panel (the white panel was hard to look at on the dark site); the bars are bright so they pop.
 * - change: one bar per product, green when it moved the good way, red when not.
 * - compare: two bars per item (before vs after), with the value on each bar.
 */
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ChangeChart, CompareChart } from '@/app/data/caseStudies';

const GOOD = '#22c55e';
const BAD = '#f87171';
const BEFORE = '#94a3b8';
const INK = '#cbd5e1'; // axis text and value labels
const GRID = 'rgba(148, 163, 184, 0.22)';
const tick = { fontSize: 12, fill: INK };
const tooltip = {
  contentStyle: { background: '#0f172a', border: '1px solid rgba(148, 163, 184, 0.35)', borderRadius: 8, color: '#f1f5f9' },
  labelStyle: { color: '#f1f5f9' },
  itemStyle: { color: '#f1f5f9' },
  cursor: { fill: 'rgba(148, 163, 184, 0.12)' },
};
const legend = (value: string) => <span className="text-slate-300">{value}</span>;
const pct = (v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
const usd = (v: number) => `$${v.toFixed(2)}`;

export default function CaseStudyChart({ chart }: { chart: ChangeChart | CompareChart }) {
  if (chart.kind === 'change') {
    const data = chart.items.map((item) => ({ ...item, good: chart.better === 'down' ? item.value < 0 : item.value > 0 }));
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 8, bottom: 12, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID} />
          <XAxis dataKey="label" tick={tick} stroke={GRID} label={{ value: 'Product', position: 'insideBottom', offset: -8, fontSize: 12, fill: INK }} />
          <YAxis tickFormatter={(v: number) => `${v}%`} width={48} tick={tick} stroke={GRID} />
          <ReferenceLine y={0} stroke="#94a3b8" />
          <Tooltip {...tooltip} formatter={(v) => pct(Number(v))} labelFormatter={(l) => `Product ${l}`} />
          <Bar dataKey="value" name="Change" radius={[3, 3, 3, 3]}>
            {data.map((entry) => (
              <Cell key={entry.label} fill={entry.good ? GOOD : BAD} />
            ))}
            {data.length <= 12 && <LabelList dataKey="value" position="top" formatter={(v: unknown) => pct(Number(v))} fontSize={11} fill={INK} />}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }
  const data = chart.items.map((item) => ({ label: item.label, a: item.values[0], b: item.values[1] }));
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ top: 8, right: 64, bottom: 8, left: 8 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={GRID} />
        <XAxis type="number" tickFormatter={(v: number) => `$${v}`} tick={tick} stroke={GRID} />
        <YAxis type="category" dataKey="label" width={130} tick={tick} stroke={GRID} />
        <Tooltip {...tooltip} formatter={(v) => usd(Number(v))} />
        <Legend formatter={legend} />
        <Bar dataKey="a" name={chart.series[0]} fill={BEFORE}>
          <LabelList dataKey="a" position="right" formatter={(v: unknown) => usd(Number(v))} fontSize={11} fill={INK} />
        </Bar>
        <Bar dataKey="b" name={chart.series[1]} fill={GOOD}>
          <LabelList dataKey="b" position="right" formatter={(v: unknown) => usd(Number(v))} fontSize={11} fill={INK} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
