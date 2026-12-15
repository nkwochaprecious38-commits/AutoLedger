import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
const Body = z.object({ name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(200).optional(), message: z.string().max(3000).optional(), kind: z.enum(['demo', 'contact']) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: 'Please check your details and try again.' }, { status: 400 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { error } = await sb.from('leads').insert(p.data);
  if (error) return NextResponse.json({ error: 'Could not save your request.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
