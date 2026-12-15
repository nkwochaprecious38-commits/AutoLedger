import Link from 'next/link';
import { PLANS, creditLimitFor } from '@/lib/plans';
import { Check } from 'lucide-react';
export function Billing({ userId, email, plan, status, trialEnds, used, subs }: { userId: string; email: string; plan: string; status: string; trialEnds: string; used: number; subs: any[] }) {
  const limit = creditLimitFor(plan);
  return (<div className="space-y-5">
    <div className="grid gap-4 md:grid-cols-3">
      <div className="card p-6"><div className="text-sm text-ink/55">Current plan</div><div className="mt-1 text-3xl font-semibold capitalize">{plan}</div><div className="text-sm text-ink/50">{plan === 'trial' ? `Trial ends ${new Date(trialEnds).toLocaleDateString()}` : status}</div></div>
      <div className="card p-6"><div className="text-sm text-ink/55">AI credits {plan === 'complete' ? '(this month)' : '(lifetime)'}</div><div className="mt-1 text-3xl font-semibold">{used}<span className="text-base text-ink/45"> / {limit}</span></div><div className="mt-3 h-2 rounded-full bg-ink/10"><div className="h-2 rounded-full bg-violet" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div></div>
      <div className="card p-6"><div className="text-sm text-ink/55">Payment history</div>{subs.length ? subs.map((s) => <div key={s.id} className="mt-1 text-sm capitalize">{s.plan} · ${(s.amount_total / 100).toFixed(0)}</div>) : <div className="mt-1 text-sm text-ink/50">No confirmed payments yet.</div>}</div>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">{PLANS.map((p) => {
      const href = p.link ? `${p.link}?client_reference_id=${userId}&prefilled_email=${encodeURIComponent(email)}` : '';
      return (<div key={p.key} className={`card flex flex-col p-6 ${plan === p.key ? 'ring-2 ring-violet' : ''}`}><div className="flex items-center justify-between"><h3 className="text-xl font-semibold">{p.name}</h3>{plan === p.key && <span className="chip">Current</span>}</div><div className="mt-3 text-4xl font-semibold">${p.price}<span className="text-base text-ink/45">/mo</span></div><div className="text-sm text-ink/55">{p.credits} · {p.seats} seat(s)</div>
        <ul className="my-5 flex-1 space-y-2 text-sm">{p.includes.slice(0, 5).map((i) => <li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 text-violet" />{i}</li>)}</ul>
        {plan === p.key ? <button disabled className="btn btn-ghost opacity-60">Active</button> : href ? <a href={href} className="btn btn-primary">{plan === 'trial' ? 'Choose' : 'Switch to'} {p.name}</a> : <button disabled className="btn btn-ghost">Payment link not configured</button>}</div>);
    })}</div>
    <p className="text-sm text-ink/55">Your plan is activated only after Stripe confirms the payment to our secure webhook, usually within a minute of checkout. Questions? <Link href="/contact" className="font-semibold text-violet">Contact us</Link>.</p>
  </div>);
}
