'use client';
import { useState } from 'react';
import { usd, fmtDate } from '@/lib/format';
export function Cowork() {
  const [d, setD] = useState<any>(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  async function run() { setBusy(true); setErr(''); const r = await fetch('/api/ai/cowork', { method: 'POST' }); const j = await r.json(); if (!r.ok) setErr(j.error); else setD(j); setBusy(false); }
  return (<div className="space-y-4">
    <div className="card flex flex-wrap items-center justify-between gap-4 p-6"><div><div className="font-semibold">Find every recurring subscription</div><p className="text-sm text-ink/60">Detected from your transactions. Nothing in your books is changed.</p></div><button onClick={run} disabled={busy} className="btn btn-primary">{busy ? 'Working…' : 'Run Cowork task'}</button></div>
    {err && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{err}</p>}
    {d && <><div className="card p-6"><div className="text-sm text-ink/55">{d.subs.length} recurring charges</div><div className="text-4xl font-semibold">{usd(d.total)}<span className="text-base text-ink/45">/mo</span></div>
      <div className="mt-4 divide-y divide-ink/10">{d.subs.map((s: any) => <div key={s.merchant} className="flex justify-between gap-4 py-3 text-sm"><span className="font-medium">{s.merchant}</span><span className="text-ink/50">{s.months} months · last {fmtDate(s.lastDate)}</span><span>{usd(s.monthly, 2)}/mo</span></div>)}</div></div>
      {d.notes && <div className="card whitespace-pre-wrap p-6 text-[15px]"><div className="mb-2 font-semibold">Review notes</div>{d.notes}</div>}</>}
  </div>);
}
