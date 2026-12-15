import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase/server';
import { summarize } from '@/lib/finance';
import { usd, fmtDate } from '@/lib/format';
import { PageHead, Stat, Empty } from '@/components/app/ui';
import { CashChart } from '@/components/app/Charts';
import { creditLimitFor } from '@/lib/plans';
export default async function Overview() {
  const sb = supabaseServer();
  const [{ data: txs }, { data: accts }, { data: prof }, { data: usage }, { data: inv }] = await Promise.all([
    sb.from('transactions').select('*').order('date', { ascending: false }).limit(2000),
    sb.from('accounts').select('balance'), sb.from('profiles').select('plan').single(), sb.from('usage_events').select('credits'),
    sb.from('invoices').select('amount,status'),
  ]);
  const cash = (accts || []).reduce((s, a) => s + Number(a.balance), 0);
  const t = (txs || []).map((x) => ({ ...x, amount: Number(x.amount) }));
  const s = summarize(t, cash);
  const used = (usage || []).reduce((a, u) => a + u.credits, 0);
  const pending = t.filter((x) => x.status !== 'approved').length;
  const open = (inv || []).filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((a, i) => a + Number(i.amount), 0);
  return (<>
    <PageHead title="Overview" sub="Your books at a glance."><Link href="/app/transactions" className="btn btn-primary !py-2.5">Add transactions</Link></PageHead>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Cash" value={usd(cash)} note={`${accts?.length || 0} accounts`} />
      <Stat label="Monthly burn" value={usd(s.burn)} note="3-month average net outflow" />
      <Stat label="Runway" value={s.runway ? s.runway.toFixed(1) + ' mo' : '—'} note={s.runway ? 'Cash ÷ burn' : 'No net burn detected'} />
      <Stat label="Margin" value={s.margin === null ? '—' : (s.margin * 100).toFixed(1) + '%'} note="All imported activity" />
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
      <div className="card p-6"><div className="mb-3 font-semibold">Money in vs. out</div>{s.series.length ? <CashChart data={s.series} /> : <Empty>No transactions yet. <Link className="font-semibold text-violet" href="/app/transactions">Import a CSV</Link> to see your numbers.</Empty>}</div>
      <div className="space-y-4">
        <div className="card p-6"><div className="font-semibold">To review</div><div className="mt-2 text-4xl font-semibold">{pending}</div><p className="text-sm text-ink/55">transactions awaiting approval</p><Link href="/app/transactions" className="mt-3 inline-block text-sm font-semibold text-violet">Review →</Link></div>
        <div className="card p-6"><div className="font-semibold">Open invoices</div><div className="mt-2 text-3xl font-semibold">{usd(open)}</div></div>
        <div className="card p-6"><div className="font-semibold">AI credits</div><div className="mt-2 text-3xl font-semibold">{used}<span className="text-base text-ink/45"> / {creditLimitFor(prof?.plan || 'trial')}</span></div><div className="mt-3 h-2 rounded-full bg-ink/10"><div className="h-2 rounded-full bg-violet" style={{ width: `${Math.min(100, (used / creditLimitFor(prof?.plan || 'trial')) * 100)}%` }} /></div></div>
      </div>
    </div>
    <div className="card mt-4 p-6"><div className="mb-3 font-semibold">Recent transactions</div>
      {t.length ? <div className="divide-y divide-ink/10">{t.slice(0, 6).map((x) => <div key={x.id} className="flex items-center justify-between gap-4 py-3 text-sm"><div className="min-w-0"><div className="truncate font-medium">{x.description}</div><div className="text-xs text-ink/50">{fmtDate(x.date)}</div></div><span className="chip">{x.category || x.ai_category || 'Uncategorized'}</span><span className={`w-28 text-right font-medium ${x.amount > 0 ? 'text-emerald-600' : ''}`}>{usd(x.amount, 2)}</span></div>)}</div> : <Empty>Nothing here yet.</Empty>}
    </div>
  </>);
}
