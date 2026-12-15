import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
export const runtime = 'nodejs';
const PLAN_BY_AMOUNT: Record<number, string> = { 4700: 'starter', 5700: 'core', 9700: 'complete' };
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, key = process.env.STRIPE_SECRET_KEY, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !key || !svc) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  const stripe = new Stripe(key);
  let ev: Stripe.Event;
  try { ev = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature') || '', secret); }
  catch { return NextResponse.json({ error: 'Invalid signature' }, { status: 400 }); }
  if (ev.type === 'checkout.session.completed') {
    const s = ev.data.object as Stripe.Checkout.Session;
    const uid = s.client_reference_id; const plan = PLAN_BY_AMOUNT[s.amount_total ?? 0];
    if (uid && plan && s.payment_status === 'paid') {
      const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc);
      await sb.from('subscriptions').upsert({ user_id: uid, plan, stripe_session_id: s.id, amount_total: s.amount_total, status: 'active' }, { onConflict: 'stripe_session_id' });
      await sb.from('profiles').update({ plan, plan_status: 'active', stripe_customer_id: typeof s.customer === 'string' ? s.customer : null }).eq('id', uid);
      await sb.from('notifications').insert({ user_id: uid, title: 'Payment confirmed', body: `You are now on the ${plan} plan.` });
    }
  }
  return NextResponse.json({ received: true });
}
