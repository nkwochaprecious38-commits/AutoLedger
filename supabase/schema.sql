-- AutoLedger schema. Run in the Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, company text,
  plan text not null default 'trial' check (plan in ('trial','starter','core','complete')),
  plan_status text not null default 'trialing',
  trial_ends_at timestamptz default (now() + interval '14 days'),
  ai_credits_used int not null default 0,
  ai_credits_period_start timestamptz not null default date_trunc('month', now()),
  stripe_customer_id text,
  created_at timestamptz default now()
);
create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null, kind text not null default 'bank', balance numeric(14,2) not null default 0,
  created_at timestamptz default now()
);
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null, type text not null check (type in ('revenue','expense','cogs','other'))
);
create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  account_id uuid references accounts on delete set null,
  date date not null, description text not null, amount numeric(14,2) not null, -- negative = money out
  category text, ai_category text, ai_confidence numeric(4,3), status text not null default 'pending' check (status in ('pending','suggested','approved')),
  source text default 'manual', created_at timestamptz default now()
);
create index if not exists tx_user_date on transactions(user_id, date desc);
create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  number text not null, customer text not null, amount numeric(14,2) not null,
  issue_date date not null default current_date, due_date date not null,
  status text not null default 'draft' check (status in ('draft','sent','paid','overdue')),
  notes text, created_at timestamptz default now()
);
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  path text not null, name text not null, size bigint, created_at timestamptz default now()
);
create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('user','assistant')), content text not null, created_at timestamptz default now()
);
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null, body text, read boolean default false, created_at timestamptz default now()
);
create table if not exists usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  kind text not null, credits int not null default 1, created_at timestamptz default now()
);
create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  plan text not null, stripe_session_id text unique, amount_total int, status text not null default 'active',
  created_at timestamptz default now()
);
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text, email text not null, company text, message text, kind text default 'demo', created_at timestamptz default now()
);

-- RLS
do $$ declare t text; begin
  foreach t in array array['profiles','accounts','categories','transactions','invoices','documents','chat_messages','notifications','usage_events','subscriptions'] loop
    execute format('alter table %I enable row level security', t);
  end loop;
end $$;
create policy "own profile read" on profiles for select using (auth.uid() = id);
create policy "own profile update" on profiles for update using (auth.uid() = id) with check (auth.uid() = id and plan = (select plan from profiles where id = auth.uid()));
create policy "own accounts" on accounts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own categories" on categories for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own transactions" on transactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own invoices" on invoices for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own documents" on documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own chat" on chat_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own notifications" on notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on usage_events for insert with check (auth.uid() = user_id);
create policy "own subscriptions read" on subscriptions for select using (auth.uid() = user_id);
-- usage_events / subscriptions are written only by server (service role). Leads: insert via service role route.
alter table leads enable row level security;

-- auto-create profile
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles(id, full_name, company) values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company');
  insert into categories(user_id,name,type) values
   (new.id,'Revenue','revenue'),(new.id,'Software & SaaS','expense'),(new.id,'Payroll','expense'),(new.id,'Marketing','expense'),
   (new.id,'Office & Rent','expense'),(new.id,'Travel & Meals','expense'),(new.id,'Professional Services','expense'),(new.id,'Cloud Hosting','cogs'),(new.id,'Taxes & Fees','other');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- storage bucket for statements/receipts
insert into storage.buckets (id, name, public) values ('documents','documents', false) on conflict do nothing;
create policy "own files read" on storage.objects for select using (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files write" on storage.objects for insert with check (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files delete" on storage.objects for delete using (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "anyone can submit lead" on leads for insert to anon, authenticated with check (true);

-- Table privileges (needed on projects without default grants)
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
revoke insert, delete on profiles from authenticated;
revoke insert, update, delete on subscriptions from authenticated;
revoke update, delete on usage_events from authenticated;
revoke select, update, delete on leads from authenticated;
grant insert on leads to anon, authenticated;
grant usage on all sequences in schema public to authenticated, service_role;
