import Link from 'next/link';
import { Logo } from './Logo';
import { FOOTER } from '@/lib/nav';
export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">Automated bookkeeping tasks and daily insights that bring your finances into focus.</p>
            <p className="mt-8 text-[15px] font-medium text-mint">Accurate books. At AI speed.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {FOOTER.map((c) => (
              <div key={c.title}>
                <div className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/45">{c.title}</div>
                <ul className="space-y-2.5">{c.links.map(([l, h]) => <li key={l}><Link href={h} className="text-[14px] text-white/80 transition hover:text-mint">{l}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row md:justify-between">
          <span>Copyright © AutoLedger {new Date().getFullYear()}</span>
          <div className="flex gap-6"><Link href="/legal/privacy" className="hover:text-white">Privacy policy</Link><Link href="/legal/services-terms" className="hover:text-white">Services terms</Link><Link href="/legal/terms" className="hover:text-white">Platform terms</Link></div>
        </div>
      </div>
    </footer>
  );
}
