export default function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="24" height="24" rx="6" className="fill-[#1E293B] dark:fill-[#334155]" />
      <rect x="6" y="7" width="7" height="6" rx="1.5" fill="#FFFFFF" />
      <rect x="15" y="7" width="7" height="6" rx="1.5" fill="#0D9488" />
      <rect x="6" y="15" width="16" height="6" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}
