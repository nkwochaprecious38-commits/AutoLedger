'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { usd, fmtDate } from '@/lib/format';
import { Empty } from './ui';
type Inv = { id: string; number: string; customer: string; amount: number; due_date: string; status: string };
export function Invoices() {
  const sb = supabaseBrowser(); const [rows, setRows] = useState<Inv[]>([]); const [err, setErr] = useState('');
  const load = useCallback(async () => { const { data } = await sb.from('invoices').select('*').order('created_at', { ascending: false }); setRows((data || []).map((x: any) => ({ ...x, amount: Number(x.amount) }))); }, []); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('invoices').insert({ user_id: user!.id, number: `INV-${String(rows.length + 1001)}`, customer: f.get('customer'), amount: f.get('amount'), due_date: f.get('due'), notes: f.get('notes') || null, status: 'draft' });
    setErr(error?.message || ''); if (!error) { (e.target as HTMLFormElement).reset(); load(); }
  }
  const set = async (id: string, status: string) => { await sb.from('invoices').update({ status }).eq('id', id); load(); };
  const eff = (i: Inv) => (i.status === 'sent' && new Date(i.due_date) < new Date(new Date().toDateString()) ? 'overdue' : i.status);
  return (<>
    <form onSubmit={add} className="card mb-4 grid gap-3 p-5 md:grid-cols-[2fr_1fr_1fr_2fr_auto]">
      <input name="customer" required placeholder="Customer" className="input" /><input name="amount" type="number" step="0.01" min="0.01" required placeholder="Amount" className="input" />
      <input name="due" type="date" required className="input" aria-label="Due date" /><input name="notes" placeholder="Notes (optional)" className="input" /><button className="btn btn-primary !py-3">Create</button>
      {err && <p className="text-sm text-red-600 md:col-span-5">{err}</p>}
    </form>
    <div className="card overflow-x-auto">{!rows.length ? <Empty>No invoices yet.</Empty> : (
      <table className="w-full min-w-[640px] text-sm"><thead className="text-left text-xs uppercase tracking-wide text-ink/45"><tr><th className="p-4">Number</th><th>Customer</th><th>Due</th><th>Status</th><th className="text-right">Amount</th><th className="p-4 text-right">Action</th></tr></thead>
        <tbody className="divide-y divide-ink/10">{rows.map((i) => <tr key={i.id}><td className="p-4 font-mono text-xs">{i.number}</td><td className="font-medium">{i.customer}</td><td>{fmtDate(i.due_date)}</td><td><span className={`chip ${eff(i) === 'overdue' ? '!bg-red-100 !text-red-700' : eff(i) === 'paid' ? '!bg-mint/40 !text-ink' : ''}`}>{eff(i)}</span></td><td className="text-right font-medium">{usd(i.amount, 2)}</td>
          <td className="space-x-3 p-4 text-right">{i.status === 'draft' && <button onClick={() => set(i.id, 'sent')} className="font-semibold text-violet">Send</button>}{i.status !== 'paid' && <button onClick={() => set(i.id, 'paid')} className="font-semibold text-violet">Mark paid</button>}<button onClick={async () => { await sb.from('invoices').delete().eq('id', i.id); load(); }} className="text-ink/40 hover:text-red-600">Delete</button></td></tr>)}</tbody></table>)}</div>
  </>);
}
