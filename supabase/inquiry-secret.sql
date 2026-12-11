-- ============================================================
-- Register (or rotate) the server secret used by the website to submit inquiries.
-- The database stores only a SHA-256 hash of it.
--
-- 1. Generate a long random string, e.g. in a terminal:
--      node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
-- 2. Put it in .env.local (and in Vercel) as INQUIRY_SERVER_SECRET.
-- 3. Run this in the Supabase SQL Editor with the same value:
-- ============================================================
select private.set_app_secret('inquiry_server', 'paste-the-same-secret-here');
