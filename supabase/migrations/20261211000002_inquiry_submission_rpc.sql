-- ============================================================
-- Inquiry submission through a rate-limited, duplicate-safe database function.
-- The website server calls it with INQUIRY_SERVER_SECRET; only a hash of that
-- secret is stored (see supabase/inquiry-secret.sql). No service-role key needed.
-- ============================================================

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.app_secrets (
  name        text primary key,
  secret_hash text not null,
  updated_at  timestamptz not null default now()
);
revoke all on private.app_secrets from public, anon, authenticated;

create or replace function private.set_app_secret(p_name text, p_secret text)
returns void language sql security definer set search_path = '' as $$
  insert into private.app_secrets (name, secret_hash)
  values (p_name, encode(extensions.digest(p_secret, 'sha256'), 'hex'))
  on conflict (name) do update set secret_hash = excluded.secret_hash, updated_at = now();
$$;
revoke all on function private.set_app_secret(text, text) from public, anon, authenticated;

create or replace function private.check_app_secret(p_name text, p_secret text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from private.app_secrets
    where name = p_name and secret_hash = encode(extensions.digest(coalesce(p_secret, ''), 'sha256'), 'hex')
  );
$$;
revoke all on function private.check_app_secret(text, text) from public, anon, authenticated;

create or replace function public.submit_inquiry(
  p_secret text, p_full_name text, p_email text, p_company_name text, p_project_type text,
  p_description text, p_estimated_budget text, p_preferred_timeline text, p_reference_url text,
  p_additional_information text, p_ip_hash text
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_recent_ip int;
  v_recent_email int;
begin
  if not private.check_app_secret('inquiry_server', p_secret) then
    raise exception 'unauthorized' using errcode = '42501';
  end if;

  -- duplicate: same email + same description within 24h
  select i.id into v_id from public.inquiries i
  where lower(i.email) = lower(p_email) and md5(i.description) = md5(p_description)
    and i.created_at > now() - interval '24 hours'
  order by i.created_at desc limit 1;
  if v_id is not null then
    return jsonb_build_object('status', 'duplicate', 'id', v_id);
  end if;

  -- rate limits: 3 per IP per 15 min, 3 per email per hour
  select count(*) into v_recent_ip from public.inquiries
   where p_ip_hash is not null and ip_hash = p_ip_hash and created_at > now() - interval '15 minutes';
  select count(*) into v_recent_email from public.inquiries
   where lower(email) = lower(p_email) and created_at > now() - interval '1 hour';
  if v_recent_ip >= 3 or v_recent_email >= 3 then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  insert into public.inquiries (full_name, email, company_name, project_type, description, estimated_budget,
                                preferred_timeline, reference_url, additional_information, ip_hash)
  values (btrim(p_full_name), lower(btrim(p_email)), nullif(btrim(p_company_name), ''), p_project_type,
          btrim(p_description), nullif(btrim(p_estimated_budget), ''), nullif(btrim(p_preferred_timeline), ''),
          nullif(btrim(p_reference_url), ''), nullif(btrim(p_additional_information), ''), p_ip_hash)
  returning id into v_id;

  return jsonb_build_object('status', 'created', 'id', v_id);
end;
$$;
revoke all on function public.submit_inquiry(text, text, text, text, text, text, text, text, text, text, text) from public;
grant execute on function public.submit_inquiry(text, text, text, text, text, text, text, text, text, text, text) to anon, authenticated;

create or replace function public.mark_inquiry_email(p_secret text, p_id uuid, p_status text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not private.check_app_secret('inquiry_server', p_secret) then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  if p_status not in ('sent', 'failed', 'skipped') then
    raise exception 'invalid status';
  end if;
  update public.inquiries set email_status = p_status where id = p_id;
end;
$$;
revoke all on function public.mark_inquiry_email(text, uuid, text) from public;
grant execute on function public.mark_inquiry_email(text, uuid, text) to anon, authenticated;

-- Dashboard counts in one call (admins only)
create or replace function public.admin_overview()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'total_inquiries',    (select count(*) from public.inquiries),
    'new_inquiries',      (select count(*) from public.inquiries where status = 'new'),
    'in_progress',        (select count(*) from public.inquiries where status in ('contacted','discussion','proposal_sent','in_progress')),
    'completed',          (select count(*) from public.inquiries where status = 'completed'),
    'published_projects', (select count(*) from public.projects where published),
    'draft_projects',     (select count(*) from public.projects where not published)
  );
end;
$$;
revoke all on function public.admin_overview() from public, anon;
grant execute on function public.admin_overview() to authenticated;

-- After applying: register your INQUIRY_SERVER_SECRET with supabase/inquiry-secret.sql
