-- ============================================================================
-- SIDEP v2 — 0001_init.sql
-- Schema completo: extensiones, enums, tablas, índices, triggers, RLS.
-- Lecciones de v1:
--   • CHECK/enum con TODOS los valores desde el inicio (no ALTER después).
--   • RLS profiles: UNA policy abierta. Authz fina vive en Server Actions.
--   • No-overlap por facility con tstzrange + GIST.
--   • Email @potros.itson.edu.mx forzado en trigger (no solo CHECK; permite mensaje claro).
-- ============================================================================

-- ---------- EXTENSIONES ----------
create extension if not exists "pgcrypto";   -- gen_random_uuid()
create extension if not exists "btree_gist"; -- exclusion constraint con uuid + tstzrange
create extension if not exists "citext";     -- emails case-insensitive

-- ---------- ENUMS ----------
create type verification_status as enum (
  'sin_fotos',
  'foto_basica',
  'verificado'
);

create type booking_status as enum (
  'pending_review',
  'approved',
  'auto_approved',
  'cancelled',
  'completed',
  'no_show'
);

create type campus as enum (
  'sur',
  'centro'
);

create type user_role as enum (
  'student',
  'admin'
);

create type sport as enum (
  'futbol',
  'basquetbol',
  'voleibol',
  'tenis',
  'natacion',
  'gimnasio',
  'atletismo',
  'beisbol'
);

create type verification_decision as enum (
  'pending',
  'approved',
  'rejected'
);

-- ---------- UTIL: updated_at ----------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- TABLAS
-- ============================================================================

-- ---------- profiles ----------
create table profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  email               citext not null unique,
  full_name           text,
  student_id          text unique,                  -- matrícula
  phone               text,
  role                user_role not null default 'student',
  verification_status verification_status not null default 'sin_fotos',
  absences            integer not null default 0,
  is_problematic      boolean not null default false,  -- bloqueado tras >=3 no-shows
  blocked_until       timestamptz,
  avatar_url          text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index profiles_role_idx               on profiles(role);
create index profiles_verification_idx       on profiles(verification_status);
create index profiles_is_problematic_idx     on profiles(is_problematic) where is_problematic;

create trigger profiles_set_updated_at
  before update on profiles
  for each row execute function set_updated_at();

-- ---------- facilities ----------
create table facilities (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  campus          campus not null,
  sport           sport not null,
  capacity        integer not null default 1 check (capacity > 0),
  slot_minutes    integer not null default 60 check (slot_minutes between 15 and 240),
  opens_at        time not null default '07:00',
  closes_at       time not null default '22:00',
  active          boolean not null default true,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index facilities_campus_sport_idx on facilities(campus, sport) where active;
create index facilities_active_idx       on facilities(active);

create trigger facilities_set_updated_at
  before update on facilities
  for each row execute function set_updated_at();

-- ---------- bookings ----------
create table bookings (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references profiles(id) on delete cascade,
  facility_id     uuid not null references facilities(id) on delete restrict,
  starts_at       timestamptz not null,
  ends_at         timestamptz not null,
  during          tstzrange generated always as (tstzrange(starts_at, ends_at, '[)')) stored,
  status          booking_status not null,
  qr_token        text unique,                       -- firmado, set cuando approved/auto_approved
  cancelled_at    timestamptz,
  cancelled_by    uuid references profiles(id),
  cancel_reason   text,
  reminded_at     timestamptz,                       -- cron 15min marca aquí
  checked_in_at   timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  constraint bookings_time_order check (ends_at > starts_at),
  -- No overlap en la misma facility para reservas vivas (pending/approved/auto_approved):
  constraint bookings_no_overlap exclude using gist (
    facility_id with =,
    during      with &&
  ) where (status in ('pending_review','approved','auto_approved'))
);

create index bookings_user_starts_idx     on bookings(user_id, starts_at desc);
create index bookings_facility_starts_idx on bookings(facility_id, starts_at);
create index bookings_status_starts_idx   on bookings(status, starts_at);
-- Multicolumn parcial: filtra por usuario + estado vivo, ordenado por timestamp.
-- Sin cast::date para mantener IMMUTABLE (Postgres rechaza casts STABLE en indexes).
-- La query del trigger enforce_daily_booking_limit usa este índice por user_id+status,
-- luego filtra in-memory por fecha (volumen esperado bajo).
create index bookings_active_day_idx      on bookings(user_id, starts_at)
  where status in ('pending_review','approved','auto_approved');

create trigger bookings_set_updated_at
  before update on bookings
  for each row execute function set_updated_at();

-- ---------- verification_requests ----------
create table verification_requests (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references profiles(id) on delete cascade,
  basic_photo_url text not null,                     -- selfie / credencial básica
  id_photo_url    text,                              -- credencial oficial (opcional)
  decision        verification_decision not null default 'pending',
  decided_by      uuid references profiles(id),
  decided_at      timestamptz,
  reject_reason   text,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index verification_pending_idx on verification_requests(created_at)
  where decision = 'pending';
create index verification_user_idx    on verification_requests(user_id, created_at desc);

-- Solo una request 'pending' por usuario a la vez:
create unique index verification_one_pending_per_user
  on verification_requests(user_id) where decision = 'pending';

create trigger verification_set_updated_at
  before update on verification_requests
  for each row execute function set_updated_at();

-- ---------- audit_log ----------
create table audit_log (
  id          bigserial primary key,
  actor_id    uuid references profiles(id) on delete set null,
  action      text not null,                          -- 'booking.create','verification.approve',...
  entity      text not null,                          -- 'booking','profile','verification_request'
  entity_id   uuid,
  metadata    jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);

create index audit_log_entity_idx     on audit_log(entity, entity_id);
create index audit_log_actor_idx      on audit_log(actor_id, created_at desc);
create index audit_log_created_at_idx on audit_log(created_at desc);

-- ============================================================================
-- TRIGGERS DE NEGOCIO
-- ============================================================================

-- ---------- 1. Email @potros.itson.edu.mx ----------
create or replace function enforce_potros_domain()
returns trigger
language plpgsql
as $$
begin
  if new.email is null or lower(new.email) !~ '@potros\.itson\.edu\.mx$' then
    raise exception 'Email debe terminar en @potros.itson.edu.mx (recibido: %)', new.email
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger profiles_enforce_potros_domain
  before insert or update of email on profiles
  for each row execute function enforce_potros_domain();

-- ---------- 2. Auto-crear profile cuando entra usuario en auth.users ----------
create or replace function handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_auth_user();

-- ---------- 3. Max 2 bookings activas por día por user ----------
create or replace function enforce_daily_booking_limit()
returns trigger
language plpgsql
as $$
declare
  active_count integer;
begin
  if new.status not in ('pending_review','approved','auto_approved') then
    return new;
  end if;

  select count(*) into active_count
    from bookings
   where user_id = new.user_id
     and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid)
     and status in ('pending_review','approved','auto_approved')
     and starts_at::date = new.starts_at::date;

  if active_count >= 2 then
    raise exception 'Límite de 2 reservas activas por día alcanzado'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger bookings_enforce_daily_limit
  before insert or update of status, starts_at on bookings
  for each row execute function enforce_daily_booking_limit();

-- ---------- 4. Bloqueo si is_problematic / blocked_until ----------
create or replace function enforce_user_not_blocked()
returns trigger
language plpgsql
as $$
declare
  p record;
begin
  if tg_op = 'UPDATE' and new.status not in ('pending_review','approved','auto_approved') then
    return new;
  end if;

  select is_problematic, blocked_until into p from profiles where id = new.user_id;
  if p.is_problematic then
    raise exception 'Usuario bloqueado por inasistencias reiteradas'
      using errcode = 'check_violation';
  end if;
  if p.blocked_until is not null and p.blocked_until > now() then
    raise exception 'Usuario bloqueado hasta %', p.blocked_until
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger bookings_enforce_user_not_blocked
  before insert on bookings
  for each row execute function enforce_user_not_blocked();

-- ---------- 5. Slots dentro del horario de la facility ----------
create or replace function enforce_facility_window()
returns trigger
language plpgsql
as $$
declare
  f record;
begin
  select opens_at, closes_at, active into f from facilities where id = new.facility_id;
  if not f.active then
    raise exception 'Instalación inactiva' using errcode = 'check_violation';
  end if;
  if (new.starts_at at time zone 'America/Hermosillo')::time < f.opens_at
     or (new.ends_at   at time zone 'America/Hermosillo')::time > f.closes_at then
    raise exception 'Horario fuera del rango de la instalación (% - %)', f.opens_at, f.closes_at
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger bookings_enforce_facility_window
  before insert or update of starts_at, ends_at, facility_id on bookings
  for each row execute function enforce_facility_window();

-- ============================================================================
-- RLS
-- ============================================================================

alter table profiles              enable row level security;
alter table facilities            enable row level security;
alter table bookings              enable row level security;
alter table verification_requests enable row level security;
alter table audit_log             enable row level security;

-- ---------- profiles: UNA policy abierta para usuarios autenticados ----------
-- Lección v1: cualquier policy que consulte profiles desde profiles → recursión infinita.
-- Authz fino (admin vs student, propio vs ajeno) se resuelve en Server Actions con service role
-- o con select directo + checks en TypeScript.
create policy profiles_authenticated_all
  on profiles
  for all
  to authenticated
  using (true)
  with check (true);

-- ---------- facilities: lectura pública autenticada, escritura solo service role ----------
create policy facilities_read_authenticated
  on facilities
  for select
  to authenticated
  using (true);
-- (insert/update/delete: sin policy → solo service role pasa)

-- ---------- bookings: dueño lee/escribe lo suyo; admin via service role ----------
create policy bookings_owner_select
  on bookings
  for select
  to authenticated
  using (user_id = auth.uid());

create policy bookings_owner_insert
  on bookings
  for insert
  to authenticated
  with check (user_id = auth.uid());

create policy bookings_owner_update
  on bookings
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- verification_requests: dueño lee/inserta; decisiones via service role ----------
create policy verification_owner_select
  on verification_requests
  for select
  to authenticated
  using (user_id = auth.uid());

create policy verification_owner_insert
  on verification_requests
  for insert
  to authenticated
  with check (user_id = auth.uid());

-- ---------- audit_log: nadie lee desde cliente (solo service role) ----------
-- (sin policies → bloqueado para 'authenticated')

-- ============================================================================
-- STORAGE BUCKETS (ejecutar en SQL Editor de Supabase tras crear el proyecto)
-- ============================================================================
-- insert into storage.buckets (id, name, public) values ('verifications','verifications', false);
-- insert into storage.buckets (id, name, public) values ('avatars','avatars', true);
--
-- create policy "verifications_owner_rw" on storage.objects
--   for all to authenticated
--   using  (bucket_id = 'verifications' and (storage.foldername(name))[1] = auth.uid()::text)
--   with check (bucket_id = 'verifications' and (storage.foldername(name))[1] = auth.uid()::text);
--
-- create policy "avatars_public_read" on storage.objects
--   for select to public using (bucket_id = 'avatars');
-- create policy "avatars_owner_write" on storage.objects
--   for insert to authenticated
--   with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
