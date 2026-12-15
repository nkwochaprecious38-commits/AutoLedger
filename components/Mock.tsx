import { TrendingUp } from 'lucide-react';
export function DashboardMock() {
  const bars = [38, 52, 44, 61, 58, 72, 66, 84, 78, 92, 88, 100];
  return (
    <div className="card overflow-hidden text-left">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="ml-3 rounded-md bg-white px-3 py-1 text-xs text-ink/50">app.autoledger.io / overview</span>
      </div>
      <div className="grid md:grid-cols-[190px_1fr]">
        <aside className="hidden space-y-1 border-r border-ink/10 bg-paper/60 p-4 text-sm md:block">
          {['Overview', 'Transactions', 'Invoices', 'Reports', 'AI Chat', 'Cowork', 'Close'].map((x, i) => <div key={x} className={`rounded-lg px-3 py-2 ${i === 0 ? 'bg-violet-mist font-semibold text-violet-deep' : 'text-ink/60'}`}>{x}</div>)}
        </aside>
        <div className="p-5 md:p-7">
          <div className="grid grid-cols-3 gap-3">
            {[['Cash', '$1.84M', '+4.2%'], ['Burn', '$118K', '-6%'], ['Runway', '15.6 mo', '']].map(([a, b, c]) => (
              <div key={a} className="rounded-2xl border border-ink/10 p-4"><div className="text-xs text-ink/50">{a}</div><div className="mt-1 text-xl font-semibold md:text-2xl">{b}</div>{c && <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600"><TrendingUp size={12} />{c}</div>}</div>
            ))}
          </div>
          <div className="mt-4 flex h-44 items-end gap-2 rounded-2xl bg-violet-mist/60 p-4">
            {bars.map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-violet" style={{ height: `${h}%`, opacity: 0.35 + i * 0.055 }} />)}
          </div>
          <div className="mt-4 space-y-2 text-sm">
            {[['Stripe payout', '+$24,180.00', 'Revenue'], ['AWS', '-$3,412.19', 'Cloud Hosting'], ['Gusto payroll', '-$41,900.00', 'Payroll']].map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between rounded-xl border border-ink/10 px-4 py-2.5"><span className="font-medium">{a}</span><span className="chip">{c}</span><span className={b.startsWith('+') ? 'text-emerald-600' : ''}>{b}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
