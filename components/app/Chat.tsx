'use client';
import { useEffect, useRef, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
type M = { role: 'user' | 'assistant'; content: string };
export function Chat() {
  const sb = supabaseBrowser(); const [m, setM] = useState<M[]>([]); const [v, setV] = useState(''); const [busy, setBusy] = useState(false); const end = useRef<HTMLDivElement>(null);
  useEffect(() => { sb.from('chat_messages').select('role,content').order('created_at').limit(100).then(({ data }) => setM((data as M[]) || [])); }, []); // eslint-disable-line
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [m]);
  async function send(text: string) {
    if (!text.trim() || busy) return; setV(''); setBusy(true); setM((x) => [...x, { role: 'user', content: text }]);
    const r = await fetch('/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: text }) }); const j = await r.json();
    setM((x) => [...x, { role: 'assistant', content: r.ok ? j.answer : `⚠️ ${j.error}` }]); setBusy(false);
  }
  const ex = ['How is my cash trending and what is my runway?', 'What are my biggest expense categories?', 'Which vendors cost me the most?'];
  return (<div className="card flex h-[calc(100vh-240px)] min-h-[420px] flex-col">
    <div className="flex-1 space-y-3 overflow-y-auto p-5">
      {!m.length && <div className="py-10 text-center text-ink/55"><p>Ask anything about your books.</p><div className="mt-4 flex flex-wrap justify-center gap-2">{ex.map((e) => <button key={e} onClick={() => send(e)} className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-violet">{e}</button>)}</div></div>}
      {m.map((x, i) => <div key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] ${x.role === 'user' ? 'ml-auto bg-violet text-white' : 'bg-paper'}`}>{x.content}</div>)}
      {busy && <div className="w-fit rounded-2xl bg-paper px-4 py-3 text-ink/50">Thinking…</div>}<div ref={end} />
    </div>
    <form onSubmit={(e) => { e.preventDefault(); send(v); }} className="flex gap-3 border-t border-ink/10 p-4"><input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask about cash, burn, vendors…" className="input" /><button disabled={busy} className="btn btn-primary">Send</button></form>
  </div>);
}
