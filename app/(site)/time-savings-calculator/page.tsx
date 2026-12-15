'use client';
import { useState } from 'react';
export default function Calc() {
  const [tx, setTx] = useState(400); const [mins, setMins] = useState(2); const [rate, setRate] = useState(60);
  const saved = Math.round(tx * mins * 0.87 / 60);
  return (<section className="wrap py-16 md:py-24"><p className="eyebrow">Calculator</p><h1 className="h1 mt-3 !text-[40px] md:!text-[56px]">How much time could you get back?</h1>
    <div className="card mt-10 grid gap-8 p-8 md:grid-cols-2">
      <div className="space-y-5">{[['Transactions per month', tx, setTx], ['Minutes to categorize each', mins, setMins], ['Hourly cost of your time ($)', rate, setRate]].map(([l, v, s]: any) => <div key={l}><label className="label">{l}</label><input type="number" min={0} value={v} onChange={(e) => s(+e.target.value)} className="input" /></div>)}</div>
      <div className="flex flex-col justify-center rounded-3xl bg-violet-mist p-8"><div className="text-sm text-ink/60">Estimated hours saved monthly</div><div className="text-6xl font-semibold text-violet-deep">{saved}</div><div className="mt-2 text-ink/70">≈ ${(saved * rate).toLocaleString()} a month, assuming 87% of the work is automated.</div></div>
    </div></section>);
}
