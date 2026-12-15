'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { parseCsv } from '@/lib/finance';
import { usd, fmtDate } from '@/lib/format';
import { Empty } from './ui';

type Tx = { id: string; date: string; description: string; amount: number; category: string | null; ai_category: string | null; ai_confidence: number | null; status: string };
export function Transactions() {
  const sb = supabaseBrowser();
  const [rows, setRows] = useState<Tx[]>([]); const [cats, setCats] = useState<string[]>([]); const [accts, setAccts] = useState<{ id: string; name: string }[]>([]);
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false); const [loading, setLoading] = useState(true); const [q, setQ] = useState('');
  const load = useCallback(async () => {
    const [t, c, a] = await Promise.all([sb.from('transactions').select('*').order('date', { ascending: false }).limit(1000), sb.from('categories').select('name').order('name'), sb.from('accounts').select('id,name')]);
    setRows((t.data || []).map((x: any) => ({ ...x, amount: Number(x.amount) }))); setCats((c.data || []).map((x: any) => x.name)); setAccts(a.data || []); setLoading(false);
  }, []); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser();
    const type = f.get('type'); const amt = Math.abs(Number(f.get('amount'))) * (type === 'in' ? 1 : -1);
    const { error } = await sb.from('transactions').insert({ user_id: user!.id, date: f.get('date'), description: f.get('description'), amount: amt, account_id: f.get('account') || null });
    if (error) setMsg(error.message); else { setMsg('Transaction added.'); (e.target as HTMLFormElement).reset(); load(); }
  }
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return; setBusy(true); setMsg('');
    try {
      const parsed = parseCsv(await file.text()); if (!parsed.length) throw new Error('No rows found. Expected columns: date, description, amount.');
      const { data: { user } } = await sb.auth.getUser();
      for (let i = 0; i < parsed.length; i += 500) { const { error } = await sb.from('transactions').insert(parsed.slice(i, i + 500).map((r) => ({ ...r, user_id: user!.id, source: 'csv' }))); if (error) throw error; }
      setMsg(`Imported ${parsed.length} transactions. Run AI categorize next.`); load();
    } catch (err: any) { setMsg(err.message); } finally { setBusy(false); e.target.value = ''; }
  }
  async function categorize() {
    setBusy(true); setMsg('AI is categorizing…');
    const r = await fetch('/api/ai/categorize', { method: 'POST' }); const j = await r.json();
    setMsg(r.ok ? (j.message || `${j.updated} suggestions ready to approve.`) : j.error); setBusy(false); load();
  }
  const approve = async (t: Tx, cat?: string) => { const c = cat || t.ai_category || t.category; if (!c) return; await sb.from('transactions').update({ category: c, status: 'approved' }).eq('id', t.id); load(); };
  const approveAll = async () => { for (const t of rows.filter((r) => r.status === 'suggested')) await sb.from('transactions').update({ category: t.ai_category, status: 'approved' }).eq('id', t.id); load(); };
  const del = async (id: string) => { await sb.from('transactions').delete().eq('id', id); load(); };
  const shown = rows.filter((r) => r.description.toLowerCase().includes(q.toLowerCase()));
  const nSug = rows.filter((r) => r.status === 'suggested').length;
  return (<>
    <div className="card mb-4 p-5">
      <form onSubmit={add} className="grid gap-3 md:grid-cols-[1fr_2fr_1fr_1fr_1fr_auto]">
        <input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} className="input" aria-label="Date" />
        <input name="description" required placeholder="Description" className="input" />
        <input name="amount" type="number" step="0.01" min="0.01" required placeholder="Amount" className="input" />
        <select name="type" className="input"><option value="out">Money out</option><option value="in">Money in</option></select>
        <select name="account" className="input"><option value="">No account</option>{accts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        <button className="btn btn-primary !py-3">Add</button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="btn btn-ghost cursor-pointer !py-2.5">Import CSV<input type="file" accept=".csv,text/csv" onChange={upload} className="hidden" /></label>
        <button onClick={categorize} disabled={busy} className="btn btn-dark !py-2.5">AI categorize pending</button>
        {nSug > 0 && <button onClick={approveAll} className="btn btn-mint !py-2.5">Approve {nSug} suggestions</button>}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="input !w-48 !py-2.5 md:ml-auto" />
      </div>
      {msg && <p role="status" className="mt-3 text-sm text-violet-deep">{msg}</p>}
    </div>
    <div className="card overflow-x-auto">
      {loading ? <div className="p-10 text-center text-ink/50">Loading…</div> : !shown.length ? <Empty>No transactions. Add one above or import a CSV with date, description and amount columns.</Empty> : (
        <table className="w-full min-w-[720px] text-sm"><thead className="text-left text-xs uppercase tracking-wide text-ink/45"><tr><th className="p-4">Date</th><th>Description</th><th>Category</th><th className="text-right">Amount</th><th className="p-4 text-right">Action</th></tr></thead>
          <tbody className="divide-y divide-ink/10">{shown.map((t) => (
            <tr key={t.id}><td className="whitespace-nowrap p-4 text-ink/60">{fmtDate(t.date)}</td><td className="max-w-[280px] truncate font-medium">{t.description}</td>
              <td><select value={t.category || ''} onChange={(e) => approve(t, e.target.value)} className="rounded-lg border border-ink/10 bg-white px-2 py-1.5 text-xs"><option value="">{t.ai_category ? `✨ ${t.ai_category} (${Math.round((t.ai_confidence || 0) * 100)}%)` : 'Uncategorized'}</option>{cats.map((c) => <option key={c}>{c}</option>)}</select></td>
              <td className={`text-right font-medium ${t.amount > 0 ? 'text-emerald-600' : ''}`}>{usd(t.amount, 2)}</td>
              <td className="space-x-3 p-4 text-right">{t.status === 'suggested' && <button onClick={() => approve(t)} className="font-semibold text-violet">Approve</button>}<button onClick={() => del(t.id)} className="text-ink/40 hover:text-red-600">Delete</button></td></tr>))}</tbody></table>)}
    </div>
  </>);
}
