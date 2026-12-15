export function LogoMark({ size = 30, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" rx="9" fill={light ? '#51faaa' : '#8a4ef4'} />
      <path d="M9 23 16 8l7 15" stroke={light ? '#0a0b0b' : '#fff'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.6 18h8.8" stroke={light ? '#0a0b0b' : '#51faaa'} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark light={light} />
      <span className={`text-[21px] font-semibold tracking-[-0.04em] ${light ? 'text-white' : 'text-ink'}`}>AutoLedger</span>
    </span>
  );
}
