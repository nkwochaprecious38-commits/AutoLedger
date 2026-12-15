import Link from 'next/link';
import { Check } from 'lucide-react';
import { Cta } from './Cta';
import type { PageDef } from '@/lib/pages';
export function InfoPage({ d }: { d: PageDef }) {
  return (<>
    <section className="bg-gradient-to-b from-violet-mist to-white pb-14 pt-16 md:pt-24"><div className="wrap"><p className="eyebrow">{d.eyebrow}</p><h1 className="h1 mt-3 max-w-4xl !text-[36px] md:!text-[60px]">{d.title}</h1><p className="lead mt-5 max-w-2xl">{d.lede}</p><div className="mt-8 flex gap-3"><Link href="/signup" className="btn btn-primary">Try for free</Link><Link href="/book-a-demo" className="btn btn-ghost">Book a demo</Link></div></div></section>
    <section className="wrap space-y-5 py-12">{d.sections.map((s, i) => (
      <div key={s.h} className={`grid items-center gap-8 rounded-3xl p-8 md:p-12 lg:grid-cols-2 ${i % 2 ? 'bg-paper' : 'card'}`}>
        <div className={i % 2 ? 'lg:order-2' : ''}><h2 className="h3 !text-[28px]">{s.h}</h2><p className="mt-3 text-ink/70">{s.p}</p>{s.bullets && <ul className="mt-5 space-y-2.5">{s.bullets.map((b) => <li key={b} className="flex gap-2.5"><Check size={18} className="mt-0.5 text-violet" />{b}</li>)}</ul>}</div>
        <div className="flex h-56 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-mist to-violet-soft/60"><span className="text-6xl font-semibold tracking-tighter text-violet/40">0{i + 1}</span></div>
      </div>))}</section>
    <Cta />
  </>);
}
