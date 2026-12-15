import { supabaseServer } from '@/lib/supabase/server';
import { PageHead } from '@/components/app/ui';
import { Billing } from '@/components/app/Billing';
export const metadata = { title: 'Billing' };
export const dynamic = 'force-dynamic';
export default async function Page() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const [{ data: p }, { data: u }, { data: subs }] = await Promise.all([sb.from('profiles').select('*').single(), sb.from('usage_events').select('credits,created_at'), sb.from('subscriptions').select('*').order('created_at', { ascending: false })]);
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
  const used = (u || []).filter((x) => p?.plan !== 'complete' || x.created_at >= monthStart).reduce((a, x) => a + x.credits, 0);
  return (<><PageHead title="Billing" sub="Plan, usage and payments." /><Billing userId={user!.id} email={user!.email || ''} plan={p?.plan || 'trial'} status={p?.plan_status || ''} trialEnds={p?.trial_ends_at} used={used} subs={subs || []} /></>);
}
