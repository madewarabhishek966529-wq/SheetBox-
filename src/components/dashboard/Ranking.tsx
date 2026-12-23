import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function Ranking({ data, color }: { data: Point[]; color: string }) {
  const max = Math.max(1, ...data.map((p) => p.a));
  return (
    <ol className="space-y-2 text-sm">
      {data.slice(0, 8).map((p, i) => (
        <li key={p.name}>
          <div className="flex justify-between gap-2"><span>{i + 1}. {p.name}</span><span>{fmt(p.a)}</span></div>
          <div className="mt-1 h-1.5 rounded" style={{ width: `${Math.max(0, p.a / max) * 100}%`, background: color }} />
        </li>
      ))}
    </ol>
  );
}
