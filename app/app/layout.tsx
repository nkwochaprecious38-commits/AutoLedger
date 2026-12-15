import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Nav } from '@/components/app/Nav';
import { supabaseServer } from '@/lib/supabase/server';
export const dynamic = 'force-dynamic';
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const { data: p } = await sb.from('profiles').select('full_name,plan,trial_ends_at').eq('id', user.id).single();
  const { count } = await sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false);
  const trialDays = p?.plan === 'trial' ? Math.max(0, Math.ceil((+new Date(p.trial_ends_at) - Date.now()) / 864e5)) : null;
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]">
      <aside className="border-b border-ink/10 bg-white md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-5 py-4 md:block"><Link href="/app"><Logo /></Link></div>
        <Nav />
        <div className="hidden px-4 pb-5 md:absolute md:bottom-0 md:block md:w-full">
          {trialDays !== null && <Link href="/app/billing" className="mb-3 block rounded-2xl bg-violet-mist p-4 text-sm"><b>{trialDays} days left</b> in your trial<div className="text-violet">Choose a plan →</div></Link>}
          <div className="truncate text-sm font-medium">{p?.full_name || user.email}</div>
          <div className="text-xs capitalize text-ink/50">{p?.plan} plan</div>
          <form action="/auth/signout" method="post"><button className="mt-2 text-sm font-semibold text-violet">Sign out</button></form>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex items-center justify-end gap-4 border-b border-ink/10 bg-white px-5 py-3 text-sm md:px-8">
          <Link href="/app/settings#notifications" className="relative text-ink/70">Notifications{!!count && <span className="ml-1.5 rounded-full bg-violet px-1.5 py-0.5 text-[11px] text-white">{count}</span>}</Link>
          <form action="/auth/signout" method="post" className="md:hidden"><button className="font-semibold text-violet">Sign out</button></form>
        </div>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
