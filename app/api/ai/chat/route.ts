import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { gemini, consumeCredits, aiConfigured } from '@/lib/ai';
import { summarize, byCategory } from '@/lib/finance';
export async function POST(req: Request) {
  const body = z.object({ message: z.string().min(1).max(2000) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!aiConfigured()) return NextResponse.json({ error: 'AI is not configured. Set GEMINI_API_KEY on the server.' }, { status: 503 });
  const credit = await consumeCredits(sb, user.id, 'chat');
  if (!credit.ok) return NextResponse.json({ error: credit.error }, { status: 402 });
  const [{ data: txs }, { data: accts }, { data: hist }] = await Promise.all([
    sb.from('transactions').select('*').order('date', { ascending: false }).limit(1500),
    sb.from('accounts').select('name,balance'),
    sb.from('chat_messages').select('role,content').order('created_at', { ascending: false }).limit(8),
  ]);
  const t = (txs || []).map((x) => ({ ...x, amount: Number(x.amount) }));
  const cash = (accts || []).reduce((s, a) => s + Number(a.balance), 0);
  const s = summarize(t, cash);
  // All figures are precomputed deterministically; the model only explains them.
  const facts = { cash, accounts: accts, monthlyBurn: s.burn, runwayMonths: s.runway, margin: s.margin, totals: s.totals, monthly: s.series, topCategories: byCategory(t).slice(0, 12), recent: t.slice(0, 25).map((x) => ({ d: x.date, desc: x.description, amt: x.amount, cat: x.category || x.ai_category })) };
  try {
    const answer = await gemini(`Conversation so far: ${JSON.stringify((hist || []).reverse())}\n\nUser question: ${body.data.message}`, { system: `You are AutoLedger's finance assistant. Answer ONLY from this data, quoting the precomputed figures exactly; never do your own arithmetic. If the data cannot answer, say so. Be concise.\nDATA: ${JSON.stringify(facts)}` });
    await sb.from('chat_messages').insert([{ user_id: user.id, role: 'user', content: body.data.message }, { user_id: user.id, role: 'assistant', content: answer }]);
    return NextResponse.json({ answer, creditsUsed: credit.used, creditLimit: credit.limit });
  } catch (e: any) { return NextResponse.json({ error: e.message || 'AI request failed' }, { status: 500 }); }
}
