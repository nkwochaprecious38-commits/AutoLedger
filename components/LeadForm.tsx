'use client';
import { useState } from 'react';
export function LeadForm({ kind }: { kind: 'demo' | 'contact' }) {
  const [st, setSt] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt('busy');
    const f = Object.fromEntries(new FormData(e.currentTarget)); 
    const r = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, kind }) });
    const j = await r.json().catch(() => ({})); setSt(r.ok ? 'ok' : j.error || 'Something went wrong');
  }
  if (st === 'ok') return <div className="card p-10 text-center"><div className="h3">Thanks — we&apos;ll be in touch shortly.</div></div>;
  return (
    <form onSubmit={submit} className="card space-y-4 p-7 md:p-9">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Name</label><input name="name" required className="input" /></div><div><label className="label">Work email</label><input name="email" type="email" required className="input" /></div></div>
      <div><label className="label">Company</label><input name="company" className="input" /></div>
      <div><label className="label">How can we help?</label><textarea name="message" rows={4} className="input" /></div>
      {st !== 'idle' && st !== 'busy' && <p className="text-sm text-red-600">{st}</p>}
      <button disabled={st === 'busy'} className="btn btn-primary w-full">{st === 'busy' ? 'Sending…' : kind === 'demo' ? 'Book a demo' : 'Send message'}</button>
    </form>
  );
}
