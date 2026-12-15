import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { gemini, consumeCredits, aiConfigured } from '@/lib/ai';
import { detectSubscriptions } from '@/lib/finance';
// Detection is deterministic; AI only writes the review notes.
export async function POST() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { data: txs } = await sb.from('transactions').select('*').lt('amount', 0).order('date', { ascending: false }).limit(3000);
  const subs = detectSubscriptions((txs || []).map((x) => ({ ...x, amount: Number(x.amount) })));
  const total = subs.reduce((s, x) => s + x.monthly, 0);
  if (!subs.length) return NextResponse.json({ subs, total, notes: 'No recurring charges detected yet. Import at least two months of transactions.' });
  if (!aiConfigured()) return NextResponse.json({ error: 'AI is not configured. Set GEMINI_API_KEY on the server.' }, { status: 503 });
  const credit = await consumeCredits(sb, user.id, 'cowork');
  if (!credit.ok) return NextResponse.json({ error: credit.error }, { status: 402 });
  let notes = '';
  try { notes = await gemini(`These recurring charges were detected from the user's books: ${JSON.stringify(subs.slice(0, 25))}. Write 3-5 short bullet points flagging likely duplicates, large items, or things worth cancelling. Do not change any numbers.`); } catch (e: any) { notes = `AI notes unavailable: ${e.message}`; }
  await sb.from('notifications').insert({ user_id: user.id, title: 'Cowork finished', body: `Found ${subs.length} recurring charges totalling about $${Math.round(total)}/mo.` });
  return NextResponse.json({ subs, total, notes });
}
