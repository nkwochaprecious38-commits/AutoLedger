import { PricingClient } from '@/components/PricingClient';
import { Faq } from '@/components/Faq';
import { Cta } from '@/components/Cta';
import { PRICING_FAQ } from '@/lib/content';
import { supabaseServer } from '@/lib/supabase/server';
export const metadata = { title: 'Pricing' };
export const dynamic = 'force-dynamic';
export default async function Pricing() {
  let loggedIn = false;
  try { loggedIn = !!(await supabaseServer().auth.getUser()).data.user; } catch {}
  return (<>
    <PricingClient loggedIn={loggedIn} />
    <Cta title="Ready to see your finances in real time?" sub="Real-time books, automated workflows and total clarity." />
    <section id="faq" className="wrap py-16 md:py-24"><div className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><p className="eyebrow">FAQs</p><h2 className="h2 mt-3">Pricing questions.</h2></div><Faq items={PRICING_FAQ} /></div></section>
  </>);
}
