import { GoogleGenerativeAI } from '@google/generative-ai';
import { creditLimitFor } from './plans';
export const aiConfigured = () => !!process.env.GEMINI_API_KEY;
export async function gemini(prompt: string, opts: { json?: boolean; system?: string } = {}) {
  if (!process.env.GEMINI_API_KEY) throw new Error('AI is not configured. Set GEMINI_API_KEY on the server.');
  const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({
    model: process.env.GEMINI_MODEL || 'gemini-2.0-flash', systemInstruction: opts.system,
    generationConfig: { temperature: 0.2, ...(opts.json ? { responseMimeType: 'application/json' } : {}) },
  });
  return (await model.generateContent(prompt)).response.text();
}
/** Check and consume AI credits. Starter/Core/trial are lifetime; Complete is monthly. */
export async function consumeCredits(sb: any, userId: string, kind: string, credits = 1) {
  const { data: p } = await sb.from('profiles').select('plan,trial_ends_at').eq('id', userId).single();
  if (!p) throw new Error('Profile not found');
  if (p.plan === 'trial' && new Date(p.trial_ends_at) < new Date()) return { ok: false as const, error: 'Your free trial has ended. Choose a plan in Billing to keep using AI.' };
  const limit = creditLimitFor(p.plan);
  let q = sb.from('usage_events').select('credits').eq('user_id', userId);
  if (p.plan === 'complete') q = q.gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString());
  const { data: rows } = await q; const used = (rows || []).reduce((s: number, r: any) => s + r.credits, 0);
  if (used + credits > limit) return { ok: false as const, error: `AI credit limit reached (${used}/${limit}). Upgrade your plan in Billing.` };
  await sb.from('usage_events').insert({ user_id: userId, kind, credits });
  return { ok: true as const, used: used + credits, limit };
}
