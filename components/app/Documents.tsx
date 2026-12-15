'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { fmtDate } from '@/lib/format';
import { Empty } from './ui';
export function Documents() {
  const sb = supabaseBrowser(); const [docs, setDocs] = useState<any[]>([]); const [msg, setMsg] = useState('');
  const load = useCallback(async () => { const { data } = await sb.from('documents').select('*').order('created_at', { ascending: false }); setDocs(data || []); }, []); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  async function up(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; if (f.size > 10 * 1024 * 1024) { setMsg('Files must be under 10 MB.'); return; }
    const { data: { user } } = await sb.auth.getUser(); const path = `${user!.id}/${Date.now()}-${f.name.replace(/[^\w.\-]/g, '_')}`;
    const { error } = await sb.storage.from('documents').upload(path, f); if (error) { setMsg(error.message); return; }
    await sb.from('documents').insert({ user_id: user!.id, path, name: f.name, size: f.size }); setMsg('Uploaded.'); load(); e.target.value = '';
  }
  async function open(p: string) { const { data } = await sb.storage.from('documents').createSignedUrl(p, 60); if (data) window.open(data.signedUrl, '_blank'); }
  async function del(d: any) { await sb.storage.from('documents').remove([d.path]); await sb.from('documents').delete().eq('id', d.id); load(); }
  return (<><div className="card mb-4 flex items-center justify-between gap-4 p-5"><p className="text-sm text-ink/60">Store receipts and bank statements securely. Private to your account.</p><label className="btn btn-primary cursor-pointer !py-2.5">Upload<input type="file" onChange={up} className="hidden" /></label></div>{msg && <p className="mb-3 text-sm text-violet-deep">{msg}</p>}
    <div className="card divide-y divide-ink/10">{!docs.length ? <Empty>No documents yet.</Empty> : docs.map((d) => <div key={d.id} className="flex items-center justify-between gap-4 p-4 text-sm"><span className="truncate font-medium">{d.name}</span><span className="text-ink/50">{fmtDate(d.created_at.slice(0, 10))}</span><span className="space-x-3"><button onClick={() => open(d.path)} className="font-semibold text-violet">Open</button><button onClick={() => del(d)} className="text-ink/40 hover:text-red-600">Delete</button></span></div>)}</div></>);
}
