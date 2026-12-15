'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

export function AuthForm({ mode }: { mode: 'login' | 'signup' | 'forgot' | 'reset' }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const titles = { login: 'Welcome back', signup: 'Start your free trial', forgot: 'Reset your password', reset: 'Choose a new password' };
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setMsg(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') || ''); const password = String(f.get('password') || '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        const next = sp.get('next'); router.replace(next && next.startsWith('/app') ? next : '/app'); router.refresh();
      } else if (mode === 'signup') {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback`, data: { full_name: f.get('name'), company: f.get('company') } } });
        if (error) throw error;
        if (data.session) { router.replace('/app'); router.refresh(); } else setMsg('Check your inbox to confirm your email, then sign in.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg('If that email has an account, a reset link is on its way.');
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error; router.replace('/app');
      }
    } catch (e: any) { setErr(e.message || 'Something went wrong'); } finally { setBusy(false); }
  }
  return (<>
    <h1 className="text-[32px] font-semibold tracking-tight">{titles[mode]}</h1>
    <p className="mt-2 text-ink/60">{mode === 'signup' ? '14 days free. No credit card required.' : mode === 'forgot' ? 'We\'ll email you a reset link.' : mode === 'login' ? 'Sign in to your AutoLedger workspace.' : ''}</p>
    <form onSubmit={submit} className="mt-8 space-y-4">
      {mode === 'signup' && <><div><label className="label">Full name</label><input name="name" required className="input" /></div><div><label className="label">Company</label><input name="company" className="input" /></div></>}
      {mode !== 'reset' && <div><label className="label">Email</label><input name="email" type="email" required className="input" autoComplete="email" /></div>}
      {mode !== 'forgot' && <div><label className="label">Password</label><input name="password" type="password" required minLength={8} className="input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></div>}
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {msg && <p className="rounded-xl bg-violet-mist px-4 py-3 text-sm text-violet-deep">{msg}</p>}
      <button disabled={busy} className="btn btn-primary w-full">{busy ? 'Please wait…' : { login: 'Sign in', signup: 'Create account', forgot: 'Send reset link', reset: 'Update password' }[mode]}</button>
    </form>
    <div className="mt-6 space-y-2 text-sm text-ink/60">
      {mode === 'login' && <><div><Link className="font-semibold text-violet" href="/forgot-password">Forgot password?</Link></div><div>New here? <Link className="font-semibold text-violet" href="/signup">Create an account</Link></div></>}
      {mode === 'signup' && <div>Already have an account? <Link className="font-semibold text-violet" href="/login">Sign in</Link></div>}
      {mode === 'forgot' && <div><Link className="font-semibold text-violet" href="/login">Back to sign in</Link></div>}
    </div>
  </>);
}
