import { supabaseServer } from '@/lib/supabase/server';
import { summarize, byCategory } from '@/lib/finance';
import { usd } from '@/lib/format';
import { PageHead, Empty } from '@/components/app/ui';
import { CashChart } from '@/components/app/Charts';
export const metadata = { title: 'Reports' };
export default async function Reports() {
  const sb = supabaseServer();
  const { data } = await sb.from('transactions').select('*').limit(5000);
  const t = (data || []).map((x) => ({ ...x, amount: Number(x.amount) }));
  const s = summarize(t, 0); const cats = byCategory(t);
  if (!t.length) return (<><PageHead title="Reports" /><Empty>Import transactions to generate your profit & loss.</Empty></>);
  return (<><PageHead title="Reports" sub="Profit & loss, computed directly from your ledger." />
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card p-6"><div className="mb-3 font-semibold">Monthly income vs. spend</div><CashChart data={s.series} /></div>
      <div className="card p-6"><div className="mb-3 font-semibold">Profit &amp; loss</div>
        <div className="space-y-2 text-sm"><div className="flex justify-between"><span>Total revenue</span><b>{usd(s.totals.revenue, 2)}</b></div><div className="flex justify-between"><span>Total expenses</span><b>{usd(-s.totals.expense, 2)}</b></div><div className="flex justify-between border-t border-ink/10 pt-2 text-base"><span>Net income</span><b>{usd(s.totals.revenue - s.totals.expense, 2)}</b></div></div>
        <div className="mb-2 mt-6 font-semibold">By category</div><div className="divide-y divide-ink/10 text-sm">{cats.map((c) => <div key={c.name} className="flex justify-between py-2"><span>{c.name}</span><span className={c.total > 0 ? 'text-emerald-600' : ''}>{usd(c.total, 2)}</span></div>)}</div></div>
    </div>
    <div className="card mt-4 overflow-x-auto p-6"><div className="mb-3 font-semibold">Month by month</div><table className="w-full min-w-[480px] text-sm"><thead className="text-left text-xs uppercase text-ink/45"><tr><th>Month</th><th className="text-right">In</th><th className="text-right">Out</th><th className="text-right">Net</th></tr></thead><tbody className="divide-y divide-ink/10">{s.series.map((m) => <tr key={m.month}><td className="py-2">{m.month}</td><td className="text-right">{usd(m.revenue, 2)}</td><td className="text-right">{usd(m.expense, 2)}</td><td className="text-right font-medium">{usd(m.net, 2)}</td></tr>)}</tbody></table></div></>);
}
