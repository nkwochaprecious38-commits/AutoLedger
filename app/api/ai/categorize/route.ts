import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { gemini, consumeCredits, aiConfigured } from '@/lib/ai';
const Out = z.array(z.object({ id: z.string(), category: z.string(), confidence: z.number().min(0).max(1) }));
export async function POST() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { data: cats } = await sb.from('categories').select('name');
  const { data: txs } = await sb.from('transactions').select('id,description,amount').eq('status', 'pending').limit(40);
  if (!txs?.length) return NextResponse.json({ updated: 0, message: 'No uncategorized transactions.' });
  if (!aiConfigured()) return NextResponse.json({ error: 'AI is not configured. Set GEMINI_API_KEY on the server.' }, { status: 503 });
  const credit = await consumeCredits(sb, user.id, 'categorize');
  if (!credit.ok) return NextResponse.json({ error: credit.error }, { status: 402 });
  try {
    const names = (cats || []).map((c) => c.name);
    const raw = await gemini(`You are a bookkeeper. Assign each transaction to exactly one of these categories: ${JSON.stringify(names)}. Negative amounts are money out. Respond with JSON array of {id, category, confidence 0-1}.\n${JSON.stringify(txs)}`, { json: true });
    const parsed = Out.parse(JSON.parse(raw));
    let n = 0;
    for (const r of parsed) {
      if (!names.includes(r.category) || !txs.some((t) => t.id === r.id)) continue;
      const { error } = await sb.from('transactions').update({ ai_category: r.category, ai_confidence: r.confidence, status: 'suggested' }).eq('id', r.id);
      if (!error) n++;
    }
    if (n) await sb.from('notifications').insert({ user_id: user.id, title: 'AI categorization ready', body: `${n} transactions are waiting for your approval.` });
    return NextResponse.json({ updated: n });
  } catch (e: any) { return NextResponse.json({ error: e.message || 'AI request failed' }, { status: 500 }); }
}
