'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { fmtDate } from '@/lib/format';
export function Settings() {
  const sb = supabaseBrowser(); const [p, setP] = useState<any>(null); const [accts, setAccts] = useState<any[]>([]); const [notes, setNotes] = useState<any[]>([]); const [msg, setMsg] = useState('');
  const load = async () => { const [a, b, c] = await Promise.all([sb.from('profiles').select('*').single(), sb.from('accounts').select('*').order('created_at'), sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(20)]); setP(a.data); setAccts(b.data || []); setNotes(c.data || []); };
  useEffect(() => { load(); }, []); // eslint-disable-line
  async function save(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const { error } = await sb.from('profiles').update({ full_name: f.get('name'), company: f.get('company') }).eq('id', p.id); setMsg(error ? error.message : 'Profile saved.'); }
  async function addAcct(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from('accounts').insert({ user_id: user!.id, name: f.get('name'), kind: f.get('kind'), balance: f.get('balance') || 0 }); setMsg(error ? error.message : 'Account added.'); (e.target as HTMLFormElement).reset(); load(); }
  async function pw(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const { error } = await sb.auth.updateUser({ password: String(f.get('password')) }); setMsg(error ? error.message : 'Password updated.'); (e.target as HTMLFormElement).reset(); }
  if (!p) return <div className="text-ink/50">Loading…</div>;
  return (<div className="grid gap-4 lg:grid-cols-2">
    {msg && <p role="status" className="rounded-xl bg-violet-mist p-3 text-sm text-violet-deep lg:col-span-2">{msg}</p>}
    <form onSubmit={save} className="card space-y-4 p-6"><div className="font-semibold">Profile</div><div><label className="label">Name</label><input name="name" defaultValue={p.full_name || ''} className="input" /></div><div><label className="label">Company</label><input name="company" defaultValue={p.company || ''} className="input" /></div><button className="btn btn-primary">Save</button></form>
    <form onSubmit={pw} className="card space-y-4 p-6"><div className="font-semibold">Change password</div><div><label className="label">New password</label><input name="password" type="password" minLength={8} required className="input" /></div><button className="btn btn-dark">Update password</button></form>
    <div className="card p-6"><div className="font-semibold">Accounts</div><div className="mt-3 divide-y divide-ink/10 text-sm">{accts.map((a) => <div key={a.id} className="flex items-center justify-between py-2.5"><span>{a.name} <span className="text-ink/45">· {a.kind}</span></span><span className="flex gap-3"><span>${Number(a.balance).toLocaleString()}</span><button onClick={async () => { await sb.from('accounts').delete().eq('id', a.id); load(); }} className="text-ink/40 hover:text-red-600">×</button></span></div>)}</div>
      <form onSubmit={addAcct} className="mt-4 grid grid-cols-2 gap-3"><input name="name" required placeholder="Account name" className="input col-span-2" /><select name="kind" className="input"><option value="bank">Bank</option><option value="card">Credit card</option></select><input name="balance" type="number" step="0.01" placeholder="Balance" className="input" /><button className="btn btn-ghost col-span-2">Add account</button></form></div>
    <div className="card p-6" id="notifications"><div className="flex justify-between"><div className="font-semibold">Notifications</div><button onClick={async () => { await sb.from('notifications').update({ read: true }).eq('read', false); load(); }} className="text-sm font-semibold text-violet">Mark all read</button></div>
      <div className="mt-3 divide-y divide-ink/10 text-sm">{!notes.length && <p className="py-3 text-ink/50">Nothing yet.</p>}{notes.map((n) => <div key={n.id} className="py-3"><div className={n.read ? '' : 'font-semibold'}>{n.title}</div><div className="text-ink/55">{n.body} · {fmtDate(n.created_at)}</div></div>)}</div></div>
  </div>);
}
