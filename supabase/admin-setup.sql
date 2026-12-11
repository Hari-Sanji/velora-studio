-- ============================================================
-- Make a Supabase Auth user an administrator of the VÉLORA dashboard.
--
-- 1. Supabase Dashboard → Authentication → Users → "Add user" → "Create new user"
--    (enter the email + a strong password, tick "Auto Confirm User").
-- 2. Supabase Dashboard → SQL Editor → paste this, change the email, Run.
-- Repeat for each founder who should have access.
-- ============================================================
insert into public.admin_users (user_id, role)
select id, 'owner' from auth.users where email = 'replace-with-your-email@example.com'
on conflict (user_id) do nothing;

-- Check who has access:
-- select u.email, a.role, a.created_at from public.admin_users a join auth.users u on u.id = a.user_id;
