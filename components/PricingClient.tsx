'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { PLANS } from '@/lib/plans';

const BANDS = [['Up to $10K', 99], ['$10K–$50K', 299], ['$50K–$100K', 599], ['$100K–$150K', 899], ['$150K–$200K', 1199], ['$200K+', 0]] as const;
const ADDONS_ONE = [['Migration', '$149', 'per system', 'Move your books in from QuickBooks, Xero or another system. Charged once per system.'], ['R&D study', '1.5%', 'of QRE', 'A vetted partner firm prepares the study. $500,000 of R&D spend costs $7,500.'], ['Catch-up bookkeeping', 'From $300', 'per month of books', 'We clean up and close every month you never finished. Eleven months behind is $3,300.'], ['Tax filing', 'From $1,250', 'per year', 'A partner firm prepares and files your return, plus $250 per additional state.'], ['Budget & operating plan', 'From $3,500', '', 'An annual budget and forecast built on your AutoLedger actuals, ready for your board.'], ['Fundraise readiness', 'From $7,500', '', 'Financial model, data room financials and support through investor diligence.']];
const ADDONS_ON = [['Fractional CFO', 'From $2,400', 'per month', 'A strategic finance partner who builds your model, plans cash and runway and leads fundraising prep. Includes 8 hours a month.'], ['Controller', '$2,000', 'per month', 'Owns the monthly close, accruals and policies so your financials stay audit-ready. Includes 8 hours a month.'], ['13-week cash forecast', 'From $299', 'per month', 'A rolling view of cash in and out, refreshed monthly from live data.'], ['Payroll & people ops', 'From $49', 'per employee / month', 'We run payroll plus onboarding and offboarding. Full HR is $99 per employee.'], ['Sales tax', '$149', 'per state / month', 'Registration, filings and deadline tracking in every state where you owe.']];

export function PricingClient({ loggedIn }: { loggedIn: boolean }) {
  const [yearly, setYearly] = useState(false);
  const [tier, setTier] = useState<'core' | 'complete'>('core');
  const [band, setBand] = useState(0);
  const price = (p: number) => (yearly ? Math.round((p * 10) / 12) : p);
  const base = tier === 'core' ? 57 : 97;
  const svc = BANDS[band][1];
  return (
    <>
      <section className="bg-gradient-to-b from-violet-mist to-white pb-6 pt-16 text-center md:pt-24">
        <div className="wrap">
          <p className="eyebrow">Software only</p>
          <h1 className="h1 mx-auto mt-3 max-w-3xl">You close the books. AI does the work.</h1>
          <p className="lead mx-auto mt-5 max-w-xl">AI categorizes, reconciles and drafts. You review and approve.</p>
          <div className="mx-auto mt-8 inline-flex rounded-full border border-ink/10 bg-white p-1">
            {['Monthly', 'Yearly'].map((l) => <button key={l} onClick={() => setYearly(l === 'Yearly')} className={`rounded-full px-6 py-2 text-sm font-semibold transition ${(l === 'Yearly') === yearly ? 'bg-ink text-white' : 'text-ink/60'}`}>{l}</button>)}
          </div>
          {yearly && <p className="mt-3 text-sm text-violet">12 months for the price of 10</p>}
        </div>
      </section>
      <section className="wrap py-10">
        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.key} className={`relative flex flex-col rounded-3xl p-8 ${p.popular ? 'bg-violet-deep text-white shadow-card' : 'card'}`}>
              {p.popular && <span className="chip absolute right-6 top-6 !bg-mint !text-ink">Most popular</span>}
              <h3 className="text-2xl font-semibold">{p.name}</h3><p className={p.popular ? 'text-white/60' : 'text-ink/55'}>{p.tag}</p>
              <div className="mt-6 text-5xl font-semibold tracking-tight">${price(p.price)}<span className="text-lg font-normal opacity-50">/mo</span></div>
              {yearly && <p className="mt-1 text-xs opacity-60">Billed ${p.price * 10} per year</p>}
              <Link href={loggedIn ? '/app/billing' : `/signup?plan=${p.key}`} className={`btn mt-6 ${p.popular ? 'btn-mint' : 'btn-primary'}`}>Try for free</Link>
              <div className={`mt-6 rounded-2xl p-4 text-sm ${p.popular ? 'bg-white/10' : 'bg-violet-mist'}`}><div className="font-semibold">AI Suite included · Chat · Cowork · Close</div><div className="mt-1 opacity-70">{p.credits} · Seats: {p.seats}</div></div>
              <div className="mt-6 text-sm font-semibold">{p.lead}</div>
              <ul className="mt-3 space-y-2.5 text-[15px]">{p.includes.map((i) => <li key={i} className="flex gap-2.5"><Check size={17} className={`mt-0.5 shrink-0 ${p.popular ? 'text-mint' : 'text-violet'}`} />{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink/55">Need higher volume, subledgers or dedicated onboarding? <Link href="/book-a-demo" className="font-semibold text-violet">Talk to us about Scale.</Link></p>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow">Software + Service</p>
          <h2 className="h2 mt-3 max-w-3xl">AutoLedger accountants or a vetted partner firm close the books for you.</h2>
          <p className="lead mt-4 max-w-2xl">Accounting services run on top of your subscription. Choose your plan and your monthly expenses to estimate pricing.</p>
          <div className="card mt-10 grid gap-8 p-6 md:p-10 lg:grid-cols-2">
            <div>
              <div className="label">Choose your plan</div>
              <div className="inline-flex rounded-full bg-paper p-1">{(['core', 'complete'] as const).map((t) => <button key={t} disabled={t === 'core' && band > 0} onClick={() => setTier(t)} className={`rounded-full px-5 py-2 text-sm font-semibold disabled:opacity-40 ${tier === t ? 'bg-ink text-white' : ''}`}>{t === 'core' ? 'Core — $57/mo' : 'Complete — $97/mo'}</button>)}</div>
              {band > 0 && <p className="mt-2 text-xs text-ink/50">Core is only available up to $10K a month in expenses.</p>}
              <div className="label mt-8">Monthly expenses: <b>{BANDS[band][0]}</b></div>
              <input aria-label="Monthly expenses" type="range" min={0} max={5} value={band} onChange={(e) => { const v = +e.target.value; setBand(v); if (v > 0) setTier('complete'); }} className="w-full accent-violet" />
              <div className="mt-1 flex justify-between text-[11px] text-ink/50">{BANDS.map((b) => <span key={b[0]}>{b[0].replace('Up to ', '≤')}</span>)}</div>
            </div>
            <div className="rounded-3xl bg-violet-mist p-8">
              <div className="chip">{band === 0 ? `${tier === 'core' ? 'Core' : 'Complete'} + Expert Reviewed` : 'Complete + Full Service'}</div>
              {svc ? <div className="mt-5 text-5xl font-semibold">${base + svc}<span className="text-lg font-normal text-ink/50">/mo</span></div> : <div className="mt-5 text-3xl font-semibold">Custom pricing</div>}
              <p className="mt-2 text-sm text-ink/60">{svc ? `Includes software ($${base}) + service ($${svc}).` : 'Volume at this level is scoped with you.'}</p>
              <div className="mt-6 flex gap-3"><Link href="/book-a-demo" className="btn btn-primary">Talk to us</Link><Link href="/book-a-demo" className="btn btn-ghost">Book a demo</Link></div>
            </div>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="card p-8"><h3 className="h3">Expert Reviewed</h3><p className="mt-2 text-ink/65">Books closed every month; transactions reviewed and corrected; bank and card reconciliations checked; up to three bookkeeping questions a month.</p><div className="mt-5 text-sm font-semibold">Eligibility</div><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/70"><li>Up to $10K in monthly expenses</li><li>One entity and one accounting basis</li><li>No payroll processing, AP/AR or inventory</li><li>Bank and card feeds connected and reconciling</li><li>Able to answer questions within a few business days</li></ul></div>
            <div className="card p-8"><h3 className="h3">Full Service</h3><p className="mt-2 text-ink/65">A named bookkeeper runs your whole close.</p><ul className="mt-5 space-y-2.5 text-[15px]">{['Full monthly close', 'Categorization and reconciliations', 'Accruals and prepaids handled', 'Financial statements', 'Named bookkeeper', 'Unlimited bookkeeping questions by email', 'Month-end summary'].map((i) => <li key={i} className="flex gap-2.5"><Check size={17} className="mt-0.5 text-violet" />{i}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">Add-ons</p><h2 className="h2 mt-3">Additional finance help when you need it.</h2>
        <p className="lead mt-3">Available with an active AutoLedger subscription.</p>
        {[['One-off and project-based support', ADDONS_ONE], ['Ongoing finance support', ADDONS_ON]].map(([t, list]: any) => (
          <div key={t} className="mt-12"><h3 className="h3">{t}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(([n, p, u, d]: string[]) => <div key={n} className="card flex flex-col p-6"><div className="font-semibold">{n}</div><div className="mt-2 text-3xl font-semibold tracking-tight">{p}</div><div className="text-xs text-ink/50">{u}</div><p className="mt-3 flex-1 text-sm text-ink/65">{d}</p><Link href="/book-a-demo" className="mt-4 text-sm font-semibold text-violet">Book a demo →</Link></div>)}</div>
          </div>
        ))}
      </section>
    </>
  );
}
