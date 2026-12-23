import type { GaugeMetric } from '@/types/sheetbox';

export default function Gauge({ data, color }: { data: GaugeMetric; color: string }) {
  const r = 74;
  const semi = Math.PI * r;
  const pct = Math.max(0, Math.min(100, data.value)) / 100;
  const dash = semi * pct;

  return (
    <div className="my-auto flex flex-col items-center justify-center gap-1 py-2 text-center">
      <svg viewBox="0 0 220 128" className="w-full max-w-[220px]" role="img" aria-label={`${data.label}: ${data.display}`}>
        <path
          d="M 36 106 A 74 74 0 0 1 184 106"
          fill="none"
          className="stroke-slate-200 dark:stroke-slate-700"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 36 106 A 74 74 0 0 1 184 106"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${semi}`}
        />
        <text
          x="110"
          y="96"
          textAnchor="middle"
          className="fill-[#1E293B] dark:fill-slate-50"
          fontSize="28"
          fontWeight="700"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {data.display}
        </text>
      </svg>
      <p className="text-xs font-semibold text-[#1E293B] dark:text-slate-200">{data.label}</p>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">{data.sub}</p>
    </div>
  );
}
