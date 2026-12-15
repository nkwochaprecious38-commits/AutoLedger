-- Run once if you see "permission denied for table ..." (error 42501).
-- Some Supabase projects do not auto-grant table privileges; RLS policies still restrict rows per user.
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
-- tighter rules where users must not write directly
revoke insert, delete on profiles from authenticated;
revoke insert, update, delete on subscriptions from authenticated;
revoke update, delete on usage_events from authenticated;
revoke select, update, delete on leads from authenticated;
grant insert on leads to anon, authenticated;
grant usage on all sequences in schema public to authenticated, service_role;
