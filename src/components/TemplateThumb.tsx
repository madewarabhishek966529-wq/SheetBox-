import type { ThumbKind } from '@/types/sheetbox';

export default function TemplateThumb({
  dark,
  accent,
  thumb,
}: {
  dark: boolean;
  accent: string;
  thumb: ThumbKind;
}) {
  const bg = dark ? '#0F172A' : '#F8FAFC';
  const border = dark ? '#334155' : '#E2E8F0';
  const muted = dark ? '#334155' : '#CBD5E1';
  const soft = dark ? '#1E293B' : '#E2E8F0';

  return (
    <div
      aria-hidden="true"
      className="flex h-20 w-full flex-col justify-between overflow-hidden rounded-lg border p-2"
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-6 rounded-sm" style={{ backgroundColor: accent }} />
          <span className="h-1.5 w-4 rounded-sm" style={{ backgroundColor: muted }} />
          <span className="h-1.5 w-4 rounded-sm" style={{ backgroundColor: soft }} />
        </div>
        <span className="h-1.5 w-3 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
      </div>

      <svg viewBox="0 0 180 48" className="h-12 w-full">
        {thumb === 'trend-funnel' && (
          <>
            <path d="M6 38 L34 26 L62 30 L90 16 L118 20 L118 42 L6 42 Z" fill={accent} fillOpacity="0.2" />
            <polyline points="6,38 34,26 62,30 90,16 118,20" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="130" y="8" width="44" height="6" rx="2" fill={accent} />
            <rect x="135" y="17" width="34" height="6" rx="2" fill={accent} fillOpacity="0.72" />
            <rect x="140" y="26" width="24" height="6" rx="2" fill={accent} fillOpacity="0.5" />
            <rect x="145" y="35" width="14" height="6" rx="2" fill={muted} />
          </>
        )}

        {thumb === 'bar-donut' && (
          <>
            <rect x="8" y="22" width="12" height="22" rx="2" fill={accent} />
            <rect x="23" y="30" width="12" height="14" rx="2" fill={muted} />
            <rect x="44" y="12" width="12" height="32" rx="2" fill={accent} />
            <rect x="59" y="24" width="12" height="20" rx="2" fill={muted} />
            <rect x="80" y="18" width="12" height="26" rx="2" fill={accent} />
            <rect x="95" y="28" width="12" height="16" rx="2" fill={muted} />
            <circle cx="148" cy="24" r="15" fill="none" stroke={soft} strokeWidth="6" />
            <circle cx="148" cy="24" r="15" fill="none" stroke={accent} strokeWidth="6" strokeDasharray="58 40" strokeDashoffset="14" />
          </>
        )}

        {thumb === 'trend-gauge' && (
          <>
            <path d="M6 36 L30 28 L54 32 L78 18 L102 22 L118 10 L118 42 L6 42 Z" fill={accent} fillOpacity="0.18" />
            <polyline points="6,36 30,28 54,32 78,18 102,22 118,10" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M130 34 A 20 20 0 0 1 170 34" fill="none" stroke={soft} strokeWidth="6" strokeLinecap="round" />
            <path d="M130 34 A 20 20 0 0 1 163 18" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
            <circle cx="150" cy="34" r="2.5" fill={accent} />
          </>
        )}

        {thumb === 'matrix-trend' && (
          <>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => {
                const op = 0.2 + ((r * 3 + c * 2) % 5) * 0.2;
                return <rect key={`${r}-${c}`} x={6 + c * 20} y={8 + r * 9} width="17" height="7" rx="1.5" fill={accent} fillOpacity={op} />;
              }),
            )}
            <polyline points="116,36 132,26 148,30 164,14 174,18" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {thumb === 'donut-status' && (
          <>
            <circle cx="34" cy="24" r="15" fill="none" stroke={soft} strokeWidth="6" />
            <circle cx="34" cy="24" r="15" fill="none" stroke={accent} strokeWidth="6" strokeDasharray="52 44" strokeDashoffset="12" />
            <circle cx="34" cy="24" r="15" fill="none" stroke="#0D9488" strokeWidth="6" strokeDasharray="24 72" strokeDashoffset="-42" />
            <rect x="68" y="10" width="104" height="6" rx="3" fill={soft} />
            <rect x="68" y="10" width="80" height="6" rx="3" fill={accent} />
            <rect x="68" y="22" width="104" height="6" rx="3" fill={soft} />
            <rect x="68" y="22" width="58" height="6" rx="3" fill={accent} fillOpacity="0.7" />
            <rect x="68" y="34" width="104" height="6" rx="3" fill={soft} />
            <rect x="68" y="34" width="34" height="6" rx="3" fill={muted} />
          </>
        )}

        {thumb === 'gauge-bar' && (
          <>
            <path d="M12 34 A 22 22 0 0 1 56 34" fill="none" stroke={soft} strokeWidth="6" strokeLinecap="round" />
            <path d="M12 34 A 22 22 0 0 1 48 16" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
            <rect x="74" y="24" width="12" height="20" rx="2" fill={muted} />
            <rect x="92" y="16" width="12" height="28" rx="2" fill={accent} />
            <rect x="110" y="22" width="12" height="22" rx="2" fill={muted} />
            <rect x="128" y="10" width="12" height="34" rx="2" fill={accent} />
            <rect x="146" y="18" width="12" height="26" rx="2" fill={accent} fillOpacity="0.75" />
            <rect x="164" y="28" width="10" height="16" rx="2" fill={muted} />
          </>
        )}
      </svg>
    </div>
  );
}
