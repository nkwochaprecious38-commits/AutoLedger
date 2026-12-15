/* eslint-disable @next/next/no-img-element */
export function LogoMark({ size = 30 }: { size?: number }) {
  return <img src="/logo-mark.png" alt="" height={size} style={{ height: size, width: 'auto' }} />;
}
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={light ? 'rounded-lg bg-white px-1.5 py-1' : ''}><LogoMark size={30} /></span>
      <span className={`text-[21px] font-semibold tracking-[-0.04em] ${light ? 'text-white' : 'text-[#14204f]'}`}>AutoLedger</span>
    </span>
  );
}
