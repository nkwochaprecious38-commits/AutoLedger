'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NAV } from '@/lib/nav';

export function Header() {
  const [open, setOpen] = useState(false);
  const [mob, setMob] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/95 backdrop-blur-xl">
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="AutoLedger home"><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => 'cols' in n ? (
            <div key={n.label} className="group relative">
              <button className="flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-ink/5">{n.label}<ChevronDown size={14} className="transition group-hover:rotate-180" /></button>
              <div className="invisible absolute left-0 top-full w-[380px] translate-y-1 pt-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="card p-3">
                  {n.cols[0].items.map((i) => (
                    <Link key={i.href} href={i.href} className="block rounded-2xl px-4 py-3 transition hover:bg-violet-mist">
                      <div className="text-[15px] font-semibold">{i.t}</div><div className="text-[13px] text-ink/60">{i.d}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : <Link key={n.label} href={n.href} className="rounded-full px-4 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-ink/5">{n.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="px-3 text-[15px] font-medium text-ink/80 hover:text-ink">Sign in</Link>
          <Link href="/book-a-demo" className="btn btn-dark !rounded-md !py-2.5">Book a demo</Link>
          <Link href="/signup" className="btn !rounded-md !bg-violet-soft !py-2.5 text-ink hover:!bg-violet">Try for free</Link>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-ink/5 bg-white px-5 pb-6 lg:hidden">
          {NAV.map((n) => 'cols' in n ? (
            <div key={n.label} className="border-b border-ink/5">
              <button className="flex w-full items-center justify-between py-4 text-[17px] font-medium" onClick={() => setMob(mob === n.label ? null : n.label)}>{n.label}<ChevronDown size={16} className={mob === n.label ? 'rotate-180' : ''} /></button>
              {mob === n.label && <div className="pb-3">{n.cols[0].items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2.5 pl-2 text-[15px] text-ink/75">{i.t}</Link>)}</div>}
            </div>
          ) : <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block border-b border-ink/5 py-4 text-[17px] font-medium">{n.label}</Link>)}
          <div className="mt-5 grid gap-3">
            <Link href="/signup" className="btn btn-primary">Try for free</Link>
            <Link href="/book-a-demo" className="btn btn-ghost">Book a demo</Link>
            <Link href="/login" className="btn btn-ghost">Sign in</Link>
          </div>
        </div>
      )}
    </header>
  );
}
