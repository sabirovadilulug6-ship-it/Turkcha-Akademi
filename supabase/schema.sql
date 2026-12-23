-- TÜRKÇE AKADEMİ — Final Hardened Supabase PostgreSQL Schema & RLS
-- Project Owner: Dilnoza Sabirova
-- Safe to re-run (idempotent). Preserves all existing student, lesson, exam, and certificate data.
-- Do NOT execute automatically on production without reviewing pre-flight checks first.

create extension if not exists "pgcrypto";

-- =====================================================================
-- 1. Core Tables (13 tables)
-- =====================================================================

-- 1.1 User Profiles & Roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'student',
  current_level text not null default 'A1',
  xp integer not null default 0,
  streak_days integer not null default 1,
  last_active_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 1.2 Levels (A1 - C1)
create table if not exists public.levels (
  code text primary key,
  order_index integer not null unique,
  title_tr text not null,
  title_uz text not null,
  description_uz text not null,
  exam_pass_score integer not null default 70
);

-- 1.3 Lessons (50 Lessons, 10 per level)
create table if not exists public.lessons (
  id text primary key,
  level_code text not null references public.levels(code) on delete cascade,
  order_in_level integer not null,
  global_order integer not null unique,
  category_uz text not null,
  duration_minutes integer not null default 25,
  title_tr text not null,
  title_uz text not null,
  summary_uz text not null,
  grammar_title_uz text not null,
  grammar_explanation_uz text not null,
  grammar_examples jsonb not null default '[]'::jsonb,
  dialogue jsonb not null default '[]'::jsonb,
  listening_script_tr text not null,
  listening_translation_uz text not null,
  listening_question jsonb not null,
  image_url text,
  updated_at timestamptz not null default now(),
  unique(level_code, order_in_level)
);

-- 1.4 Vocabulary Items
create table if not exists public.vocabulary (
  id text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  word_tr text not null,
  pronunciation_uz text not null,
  meaning_uz text not null,
  example_tr text not null,
  example_uz text not null
);

-- 1.5 Exercises (answer keys strictly server/admin only — NO direct anon/authenticated SELECT)
create table if not exists public.exercises (
  id text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  type text not null,
  prompt_uz text not null,
  sentence_tr text,
  options jsonb,
  correct_answer text not null,
  explanation_uz text not null
);

-- 1.6 Audio Library
create table if not exists public.audio_files (
  id uuid primary key default gen_random_uuid(),
  lesson_id text references public.lessons(id) on delete set null,
  level_code text not null references public.levels(code),
  title_uz text not null,
  transcript_tr text not null,
  translation_uz text not null,
  storage_path text,
  duration_label text not null default '0:45',
  created_at timestamptz not null default now()
);

-- 1.7 Student Lesson Progress (server-controlled writes only)
create table if not exists public.student_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  exercise_score integer not null default 0,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

-- 1.8 Mastered Vocabulary (server-controlled writes only)
create table if not exists public.student_vocabulary (
  user_id uuid not null references public.profiles(id) on delete cascade,
  vocab_id text not null references public.vocabulary(id) on delete cascade,
  xp_awarded boolean not null default false,
  mastered_at timestamptz not null default now(),
  primary key (user_id, vocab_id)
);

-- 1.9 Final Level Examinations (answer keys strictly server/admin only)
create table if not exists public.exams (
  level_code text primary key references public.levels(code) on delete cascade,
  title_uz text not null,
  duration_minutes integer not null default 25,
  pass_score integer not null default 70,
  questions jsonb not null default '[]'::jsonb
);

-- 1.10 Examination Results (append-only via server service_role / admin)
create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  level_code text not null references public.levels(code),
  score integer not null,
  passed boolean not null,
  correct_count integer not null,
  total_count integer not null,
  submitted_at timestamptz not null default now()
);

-- 1.11 Achievements
create table if not exists public.achievements (
  id text primary key,
  title_uz text not null,
  description_uz text not null,
  xp_reward integer not null default 50
);

-- 1.12 Student Achievements (server-controlled writes only)
create table if not exists public.student_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- 1.13 Certificates (private by default; public verification runs strictly via backend API)
create table if not exists public.certificates (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  student_name text not null,
  level_code text not null,
  title_uz text not null,
  score integer not null,
  issued_at timestamptz not null default now(),
  signature_hash text not null,
  status text not null default 'active',
  storage_path text
);

-- =====================================================================
-- 2. Full Backward-Compatible Column Upgrades (ALL 13 tables)
-- CREATE TABLE IF NOT EXISTS does not alter existing tables.
-- Never deletes or overwrites existing values.
-- =====================================================================

alter table if exists public.profiles
  add column if not exists full_name text,
  add column if not exists email text,
  add column if not exists role text not null default 'student',
  add column if not exists current_level text not null default 'A1',
  add column if not exists xp integer not null default 0,
  add column if not exists streak_days integer not null default 1,
  add column if not exists last_active_at timestamptz not null default now(),
  add column if not exists created_at timestamptz not null default now();

alter table if exists public.levels
  add column if not exists order_index integer,
  add column if not exists title_tr text,
  add column if not exists title_uz text,
  add column if not exists description_uz text,
  add column if not exists exam_pass_score integer not null default 70;

alter table if exists public.lessons
  add column if not exists level_code text,
  add column if not exists order_in_level integer,
  add column if not exists global_order integer,
  add column if not exists category_uz text,
  add column if not exists duration_minutes integer not null default 25,
  add column if not exists title_tr text,
  add column if not exists title_uz text,
  add column if not exists summary_uz text,
  add column if not exists grammar_title_uz text,
  add column if not exists grammar_explanation_uz text,
  add column if not exists grammar_examples jsonb not null default '[]'::jsonb,
  add column if not exists dialogue jsonb not null default '[]'::jsonb,
  add column if not exists listening_script_tr text,
  add column if not exists listening_translation_uz text,
  add column if not exists listening_question jsonb,
  add column if not exists image_url text,
  add column if not exists updated_at timestamptz not null default now();

alter table if exists public.vocabulary
  add column if not exists lesson_id text,
  add column if not exists word_tr text,
  add column if not exists pronunciation_uz text,
  add column if not exists meaning_uz text,
  add column if not exists example_tr text,
  add column if not exists example_uz text;

alter table if exists public.exercises
  add column if not exists lesson_id text,
  add column if not exists type text,
  add column if not exists prompt_uz text,
  add column if not exists sentence_tr text,
  add column if not exists options jsonb,
  add column if not exists correct_answer text,
  add column if not exists explanation_uz text;

alter table if exists public.audio_files
  add column if not exists lesson_id text,
  add column if not exists level_code text,
  add column if not exists title_uz text,
  add column if not exists transcript_tr text,
  add column if not exists translation_uz text,
  add column if not exists storage_path text,
  add column if not exists duration_label text not null default '0:45',
  add column if not exists created_at timestamptz not null default now();

alter table if exists public.student_progress
  add column if not exists completed boolean not null default false,
  add column if not exists exercise_score integer not null default 0,
  add column if not exists completed_at timestamptz;

alter table if exists public.student_vocabulary
  add column if not exists xp_awarded boolean not null default false,
  add column if not exists mastered_at timestamptz not null default now();

alter table if exists public.exams
  add column if not exists title_uz text,
  add column if not exists duration_minutes integer not null default 25,
  add column if not exists pass_score integer not null default 70,
  add column if not exists questions jsonb not null default '[]'::jsonb;

alter table if exists public.exam_results
  add column if not exists user_id uuid,
  add column if not exists level_code text,
  add column if not exists score integer,
  add column if not exists passed boolean,
  add column if not exists correct_count integer,
  add column if not exists total_count integer,
  add column if not exists submitted_at timestamptz not null default now();

alter table if exists public.achievements
  add column if not exists title_uz text,
  add column if not exists description_uz text,
  add column if not exists xp_reward integer not null default 50;

alter table if exists public.student_achievements
  add column if not exists unlocked_at timestamptz not null default now();

alter table if exists public.certificates
  add column if not exists user_id uuid,
  add column if not exists student_name text,
  add column if not exists level_code text,
  add column if not exists title_uz text,
  add column if not exists score integer,
  add column if not exists issued_at timestamptz not null default now(),
  add column if not exists signature_hash text,
  add column if not exists status text not null default 'active',
  add column if not exists storage_path text;

-- =====================================================================
-- 3. Non-Destructive Primary Key, Unique & Foreign Key Audits
-- Checks existing tables without deleting or overwriting any records.
-- =====================================================================

do $$
declare
  rec record;
  bad_count bigint;
begin
  -- 3.1 Verify Primary Keys exist (emit NOTICE if missing on a legacy table)
  for rec in
    select * from (values
      ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
      ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
      ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
    ) as t(tbl)
  loop
    if to_regclass('public.' || rec.tbl) is not null and not exists (
      select 1
      from pg_constraint c
      join pg_class r on r.oid = c.conrelid
      join pg_namespace n on n.oid = r.relnamespace
      where n.nspname = 'public' and r.relname = rec.tbl and c.contype = 'p'
    ) then
      raise notice 'Table public.% is missing a PRIMARY KEY. Inspect existing duplicates before adding manually.', rec.tbl;
    end if;
  end loop;

  -- 3.2 Add missing UNIQUE constraints safely (skip with NOTICE if duplicates exist)
  for rec in
    select * from (values
      ('profiles', 'profiles_email_key', array['email']),
      ('levels', 'levels_order_index_key', array['order_index']),
      ('lessons', 'lessons_global_order_key', array['global_order']),
      ('lessons', 'lessons_level_code_order_in_level_key', array['level_code', 'order_in_level'])
    ) as t(tbl, cname, cols)
  loop
    if to_regclass('public.' || rec.tbl) is null then
      continue;
    end if;

    -- Skip if any UNIQUE constraint already covers the exact same column list
    if exists (
      select 1
      from pg_constraint c
      join pg_class r on r.oid = c.conrelid
      join pg_namespace n on n.oid = r.relnamespace
      where n.nspname = 'public'
        and r.relname = rec.tbl
        and c.contype = 'u'
        and (
          select array_agg(a.attname::text order by k.ord)
          from unnest(c.conkey) with ordinality as k(attnum, ord)
          join pg_attribute a on a.attrelid = r.oid and a.attnum = k.attnum
        ) = rec.cols
    ) then
      continue;
    end if;

    execute format(
      'select count(*) from (select 1 from public.%I group by %s having count(*) > 1) d',
      rec.tbl,
      (select string_agg(format('%I', col), ', ') from unnest(rec.cols) col)
    ) into bad_count;

    if bad_count = 0 then
      execute format(
        'alter table public.%I add constraint %I unique (%s)',
        rec.tbl,
        rec.cname,
        (select string_agg(format('%I', col), ', ') from unnest(rec.cols) col)
      );
    else
      raise notice 'Skipped UNIQUE constraint %.% (% duplicate group(s) found). Deduplicate manually without deleting student data.', rec.tbl, rec.cname, bad_count;
    end if;
  end loop;

  -- 3.3 Add missing FOREIGN KEY constraints safely (NOT VALID + NOTICE if orphaned rows exist)
  for rec in
    select * from (values
      ('profiles', 'profiles_id_fkey', 'id', 'auth', 'users', 'id', 'on delete cascade'),
      ('lessons', 'lessons_level_code_fkey', 'level_code', 'public', 'levels', 'code', 'on delete cascade'),
      ('vocabulary', 'vocabulary_lesson_id_fkey', 'lesson_id', 'public', 'lessons', 'id', 'on delete cascade'),
      ('exercises', 'exercises_lesson_id_fkey', 'lesson_id', 'public', 'lessons', 'id', 'on delete cascade'),
      ('audio_files', 'audio_files_lesson_id_fkey', 'lesson_id', 'public', 'lessons', 'id', 'on delete set null'),
      ('audio_files', 'audio_files_level_code_fkey', 'level_code', 'public', 'levels', 'code', ''),
      ('student_progress', 'student_progress_user_id_fkey', 'user_id', 'public', 'profiles', 'id', 'on delete cascade'),
      ('student_progress', 'student_progress_lesson_id_fkey', 'lesson_id', 'public', 'lessons', 'id', 'on delete cascade'),
      ('student_vocabulary', 'student_vocabulary_user_id_fkey', 'user_id', 'public', 'profiles', 'id', 'on delete cascade'),
      ('student_vocabulary', 'student_vocabulary_vocab_id_fkey', 'vocab_id', 'public', 'vocabulary', 'id', 'on delete cascade'),
      ('exams', 'exams_level_code_fkey', 'level_code', 'public', 'levels', 'code', 'on delete cascade'),
      ('exam_results', 'exam_results_user_id_fkey', 'user_id', 'public', 'profiles', 'id', 'on delete cascade'),
      ('exam_results', 'exam_results_level_code_fkey', 'level_code', 'public', 'levels', 'code', ''),
      ('student_achievements', 'student_achievements_user_id_fkey', 'user_id', 'public', 'profiles', 'id', 'on delete cascade'),
      ('student_achievements', 'student_achievements_achievement_id_fkey', 'achievement_id', 'public', 'achievements', 'id', 'on delete cascade'),
      ('certificates', 'certificates_user_id_fkey', 'user_id', 'public', 'profiles', 'id', 'on delete cascade')
    ) as t(tbl, cname, col, ref_schema, ref_tbl, ref_col, on_del)
  loop
    if to_regclass('public.' || rec.tbl) is null
       or to_regclass(rec.ref_schema || '.' || rec.ref_tbl) is null then
      continue;
    end if;

    -- Skip if any FK already exists on this column referencing target table
    if exists (
      select 1
      from pg_constraint c
      join pg_class r on r.oid = c.conrelid
      join pg_namespace n on n.oid = r.relnamespace
      join pg_class rr on rr.oid = c.confrelid
      join pg_namespace rn on rn.oid = rr.relnamespace
      join pg_attribute a on a.attrelid = r.oid and a.attnum = c.conkey[1]
      where n.nspname = 'public'
        and r.relname = rec.tbl
        and c.contype = 'f'
        and array_length(c.conkey, 1) = 1
        and a.attname::text = rec.col
        and rn.nspname = rec.ref_schema
        and rr.relname = rec.ref_tbl
    ) then
      continue;
    end if;

    execute format(
      'select count(*) from public.%I src where src.%I is not null and not exists (select 1 from %I.%I ref where ref.%I = src.%I)',
      rec.tbl, rec.col, rec.ref_schema, rec.ref_tbl, rec.ref_col, rec.col
    ) into bad_count;

    if bad_count = 0 then
      execute format(
        'alter table public.%I add constraint %I foreign key (%I) references %I.%I(%I) %s',
        rec.tbl, rec.cname, rec.col, rec.ref_schema, rec.ref_tbl, rec.ref_col, rec.on_del
      );
    else
      execute format(
        'alter table public.%I add constraint %I foreign key (%I) references %I.%I(%I) %s not valid',
        rec.tbl, rec.cname, rec.col, rec.ref_schema, rec.ref_tbl, rec.ref_col, rec.on_del
      );
      raise notice 'Foreign key %.% added as NOT VALID (% orphaned row(s) found). Review manually; no data was deleted.', rec.tbl, rec.cname, bad_count;
    end if;
  end loop;
end $$;

-- =====================================================================
-- 4. Safe Idempotent CHECK Constraints
-- =====================================================================

do $$
declare
  rec record;
  bad_count bigint;
begin
  for rec in
    select * from (values
      ('profiles', 'profiles_full_name_len_chk', 'char_length(trim(full_name)) between 2 and 100'),
      ('profiles', 'profiles_role_chk', 'role in (''student'', ''admin'')'),
      ('profiles', 'profiles_current_level_chk', 'current_level in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'')'),
      ('profiles', 'profiles_xp_nonneg_chk', 'xp >= 0'),
      ('profiles', 'profiles_streak_min_chk', 'streak_days >= 1'),
      ('levels', 'levels_code_chk', 'code in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'')'),
      ('levels', 'levels_exam_pass_score_chk', 'exam_pass_score between 50 and 100'),
      ('lessons', 'lessons_order_in_level_chk', 'order_in_level between 1 and 10'),
      ('lessons', 'lessons_global_order_chk', 'global_order between 1 and 50'),
      ('lessons', 'lessons_duration_chk', 'duration_minutes between 5 and 180'),
      ('exercises', 'exercises_type_chk', 'type in (''multiple_choice'', ''fill_blank'')'),
      ('student_progress', 'student_progress_score_chk', 'exercise_score between 0 and 100'),
      ('exams', 'exams_duration_chk', 'duration_minutes between 5 and 180'),
      ('exams', 'exams_pass_score_chk', 'pass_score between 50 and 100'),
      ('exam_results', 'exam_results_score_chk', 'score between 0 and 100'),
      ('exam_results', 'exam_results_correct_chk', 'correct_count >= 0'),
      ('exam_results', 'exam_results_total_chk', 'total_count > 0'),
      ('exam_results', 'exam_results_bounds_chk', 'correct_count <= total_count'),
      ('achievements', 'achievements_xp_reward_chk', 'xp_reward >= 0'),
      ('certificates', 'certificates_level_code_chk', 'level_code in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'', ''ALL'')'),
      ('certificates', 'certificates_score_chk', 'score between 70 and 100'),
      ('certificates', 'certificates_status_chk', 'status in (''active'', ''revoked'')')
    ) as t(tbl, cname, expr)
  loop
    if to_regclass('public.' || rec.tbl) is null then
      continue;
    end if;

    if exists (
      select 1
      from pg_constraint c
      join pg_class r on r.oid = c.conrelid
      join pg_namespace n on n.oid = r.relnamespace
      where n.nspname = 'public'
        and r.relname = rec.tbl
        and c.conname = rec.cname
    ) then
      continue;
    end if;

    execute format(
      'select count(*) from public.%I where not coalesce((%s), false)',
      rec.tbl,
      rec.expr
    ) into bad_count;

    if bad_count = 0 then
      execute format(
        'alter table public.%I add constraint %I check (%s)',
        rec.tbl,
        rec.cname,
        rec.expr
      );
    else
      execute format(
        'alter table public.%I add constraint %I check (%s) not valid',
        rec.tbl,
        rec.cname,
        rec.expr
      );
      raise notice 'Constraint %.% added as NOT VALID (% existing row(s) did not match). Review manually; no data was modified.', rec.tbl, rec.cname, bad_count;
    end if;
  end loop;
end $$;

-- =====================================================================
-- 5. Duplicate-Safe Unique Index on audio_files
-- =====================================================================

do $$
declare
  dup_groups integer;
begin
  if to_regclass('public.audio_files') is null then
    return;
  end if;

  select count(*) into dup_groups
  from (
    select level_code, lower(title_uz)
    from public.audio_files
    group by level_code, lower(title_uz)
    having count(*) > 1
  ) dups;

  if dup_groups > 0 then
    raise notice 'Skipped unique index audio_files_level_title_unique: found % duplicate (level_code, lower(title_uz)) group(s). Deduplicate manually without deleting student data.', dup_groups;
  else
    execute 'create unique index if not exists audio_files_level_title_unique on public.audio_files (level_code, lower(title_uz))';
  end if;
end $$;

-- =====================================================================
-- 6. SECURITY DEFINER Functions & Triggers (fixed search_path)
-- =====================================================================

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public, pg_catalog
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

-- Trigger: protect server-controlled profile fields & block direct admin self-demotion
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  jwt_claims_raw text := nullif(current_setting('request.jwt.claims', true), '');
  jwt_role text := coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    case
      when jwt_claims_raw is not null and jwt_claims_raw ~ '^\s*\{'
        then nullif(jwt_claims_raw::jsonb ->> 'role', '')
    end,
    ''
  );
  is_privileged_system boolean := (
    jwt_role = 'service_role'
    or (jwt_role = '' and current_setting('role', true) = 'service_role')
    or (jwt_role = '' and session_user in ('postgres', 'supabase_admin'))
  );
begin
  if is_privileged_system then
    return new;
  end if;

  if public.is_admin() then
    if auth.uid() is not null
       and old.id = auth.uid()
       and old.role = 'admin'
       and new.role is distinct from old.role then
      raise exception 'Administrators cannot demote their own account.'
        using errcode = '42501';
    end if;
    return new;
  end if;

  if new.id is distinct from old.id
     or new.email is distinct from old.email
     or new.role is distinct from old.role
     or new.xp is distinct from old.xp
     or new.streak_days is distinct from old.streak_days
     or new.created_at is distinct from old.created_at
     or new.last_active_at is distinct from old.last_active_at then
    raise exception 'Students may only update full_name and current_level on their profile.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke execute on function public.protect_profile_fields() from public, anon;

drop trigger if exists trg_protect_profile_fields on public.profiles;
create trigger trg_protect_profile_fields
  before update on public.profiles
  for each row
  execute function public.protect_profile_fields();

-- Trigger: enforce role = 'student' on any non-admin insert into profiles
create or replace function public.enforce_student_role_on_insert()
returns trigger
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  jwt_claims_raw text := nullif(current_setting('request.jwt.claims', true), '');
  jwt_role text := coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    case
      when jwt_claims_raw is not null and jwt_claims_raw ~ '^\s*\{'
        then nullif(jwt_claims_raw::jsonb ->> 'role', '')
    end,
    ''
  );
begin
  if jwt_role = 'service_role'
     or (jwt_role = '' and current_setting('role', true) = 'service_role')
     or (jwt_role = '' and session_user in ('postgres', 'supabase_admin'))
     or public.is_admin() then
    return new;
  end if;

  if new.role is distinct from 'student' or new.xp <> 0 or new.streak_days <> 1 then
    raise exception 'New profiles must start with student role and default progress values.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke execute on function public.enforce_student_role_on_insert() from public, anon;

drop trigger if exists trg_enforce_student_role_on_insert on public.profiles;
create trigger trg_enforce_student_role_on_insert
  before insert on public.profiles
  for each row
  execute function public.enforce_student_role_on_insert();

-- Admin-only RPC for role assignment (explicitly rejects NULL role & self-demotion)
create or replace function public.set_user_role(target_user_id uuid, new_role text)
returns void
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  jwt_claims_raw text := nullif(current_setting('request.jwt.claims', true), '');
  jwt_role text := coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    case
      when jwt_claims_raw is not null and jwt_claims_raw ~ '^\s*\{'
        then nullif(jwt_claims_raw::jsonb ->> 'role', '')
    end,
    ''
  );
  is_privileged_system boolean := (
    jwt_role = 'service_role'
    or (jwt_role = '' and current_setting('role', true) = 'service_role')
    or (jwt_role = '' and session_user in ('postgres', 'supabase_admin'))
  );
begin
  if not (is_privileged_system or public.is_admin()) then
    raise exception 'Only administrators may assign roles.' using errcode = '42501';
  end if;

  if target_user_id is null then
    raise exception 'Target user ID is required.' using errcode = '22023';
  end if;

  if new_role is null or new_role not in ('student', 'admin') then
    raise exception 'Invalid role: must be student or admin.' using errcode = '22023';
  end if;

  if auth.uid() is not null
     and target_user_id = auth.uid()
     and new_role <> 'admin' then
    raise exception 'Administrators cannot demote their own account.' using errcode = '42501';
  end if;

  update public.profiles
  set role = new_role
  where id = target_user_id;

  if not found then
    raise exception 'Profile not found for user %', target_user_id using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function public.set_user_role(uuid, text) from public, anon;
grant execute on function public.set_user_role(uuid, text) to authenticated, service_role;

-- =====================================================================
-- 7. Enable RLS & Enforce Strict Privilege Grants
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.levels enable row level security;
alter table public.lessons enable row level security;
alter table public.vocabulary enable row level security;
alter table public.exercises enable row level security;
alter table public.audio_files enable row level security;
alter table public.student_progress enable row level security;
alter table public.student_vocabulary enable row level security;
alter table public.exams enable row level security;
alter table public.exam_results enable row level security;
alter table public.achievements enable row level security;
alter table public.student_achievements enable row level security;
alter table public.certificates enable row level security;

-- Revoke ALL first on public catalog tables, then grant SELECT only
revoke all on public.levels, public.lessons, public.vocabulary, public.audio_files, public.achievements from anon, authenticated;
grant select on public.levels, public.lessons, public.vocabulary, public.audio_files, public.achievements to anon, authenticated;

-- Revoke ALL first on private & answer-key tables
revoke all on public.profiles, public.exercises, public.exams, public.student_progress, public.student_vocabulary, public.student_achievements, public.exam_results, public.certificates from anon, authenticated;

-- Minimal authenticated access (exercises & exams stay strictly closed)
grant select on public.profiles, public.student_progress, public.student_vocabulary, public.student_achievements, public.exam_results, public.certificates to authenticated;
grant update (full_name, current_level) on public.profiles to authenticated;

-- =====================================================================
-- 8. Clean Legacy Policies on Sensitive Tables & Recreate Canonical RLS
-- =====================================================================

do $$
declare
  pol record;
begin
  for pol in
    select tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in (
        'profiles',
        'exercises',
        'student_progress',
        'student_vocabulary',
        'student_achievements',
        'exams',
        'exam_results',
        'certificates'
      )
  loop
    execute format('drop policy if exists %I on public.%I', pol.policyname, pol.tablename);
  end loop;
end $$;

-- Profiles (non-recursive: relies on column-level GRANT UPDATE + trg_protect_profile_fields)
create policy "Profiles: own read"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "Profiles: own update safe fields"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "Profiles: admin manage"
  on public.profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Public Catalog Tables
drop policy if exists "Levels: public read" on public.levels;
create policy "Levels: public read" on public.levels for select to anon, authenticated using (true);
drop policy if exists "Levels: admin write" on public.levels;
create policy "Levels: admin write" on public.levels for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Lessons: public read" on public.lessons;
create policy "Lessons: public read" on public.lessons for select to anon, authenticated using (true);
drop policy if exists "Lessons: admin write" on public.lessons;
create policy "Lessons: admin write" on public.lessons for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Vocab: public read" on public.vocabulary;
create policy "Vocab: public read" on public.vocabulary for select to anon, authenticated using (true);
drop policy if exists "Vocab: admin write" on public.vocabulary;
create policy "Vocab: admin write" on public.vocabulary for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Audio: public read" on public.audio_files;
create policy "Audio: public read" on public.audio_files for select to anon, authenticated using (true);
drop policy if exists "Audio: admin write" on public.audio_files;
create policy "Audio: admin write" on public.audio_files for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Achievements: public read" on public.achievements;
create policy "Achievements: public read" on public.achievements for select to anon, authenticated using (true);
drop policy if exists "Achievements: admin write" on public.achievements;
create policy "Achievements: admin write" on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Exercises (contains correct_answer): strictly admin/service_role only
create policy "Exercises: admin only"
  on public.exercises for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Student progress / vocab / achievements: read-only for owner; writes strictly server/admin
create policy "Progress: own read"
  on public.student_progress for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Progress: admin write"
  on public.student_progress for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Student vocab: own read"
  on public.student_vocabulary for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Student vocab: admin write"
  on public.student_vocabulary for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Student achievements: own read"
  on public.student_achievements for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Student achievements: admin write"
  on public.student_achievements for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Exams (contains answer keys): strictly admin/service_role only
create policy "Exams: admin only"
  on public.exams for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Exam Results: students read own results only; server/admin insert only
create policy "Exam results: own read"
  on public.exam_results for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Exam results: admin write only"
  on public.exam_results for insert
  to authenticated
  with check (public.is_admin());

-- Certificates: NO public SELECT; owner or admin read; server/admin manage
create policy "Certificates: own or admin read"
  on public.certificates for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Certificates: admin manage"
  on public.certificates for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- =====================================================================
-- 9. Storage Buckets & Target-Only Policy Hardening
-- Forces lesson-images & lesson-audio PUBLIC, certificates PRIVATE.
-- Aborts if broad unscoped policies exist; drops ONLY policies
-- explicitly targeting 'lesson-images', 'lesson-audio', or 'certificates'.
-- Leaves unrelated buckets and policies completely untouched.
-- =====================================================================

insert into storage.buckets (id, name, public)
  values ('lesson-images', 'lesson-images', true)
  on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
  values ('lesson-audio', 'lesson-audio', true)
  on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
  values ('certificates', 'certificates', false)
  on conflict (id) do update set public = false;

do $$
declare
  unscoped_pols text[];
  pol record;
begin
  select array_agg(policyname order by policyname) into unscoped_pols
  from pg_policies
  where schemaname = 'storage'
    and tablename = 'objects'
    and coalesce(qual, '') not ilike '%bucket_id%'
    and coalesce(with_check, '') not ilike '%bucket_id%';

  if unscoped_pols is not null then
    raise exception
      'SCHEMA SETUP ABORTED: Broad unscoped storage.objects policy(ies) found without a bucket_id filter (would expose private certificates bucket): %. Scope or remove these deliberately without affecting unrelated buckets, then rerun.',
      array_to_string(unscoped_pols, ', ')
      using errcode = '42501';
  end if;

  for pol in
    select
      policyname,
      coalesce(qual, '') as qual_txt,
      coalesce(with_check, '') as check_txt
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
  loop
    if pol.qual_txt ~* '''(lesson-images|lesson-audio|certificates)'''
       or pol.check_txt ~* '''(lesson-images|lesson-audio|certificates)''' then
      execute format('drop policy if exists %I on storage.objects', pol.policyname);
    end if;
  end loop;
end $$;

create policy "Storage lesson-images: public read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'lesson-images');

create policy "Storage lesson-images: admin write"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'lesson-images' and public.is_admin())
  with check (bucket_id = 'lesson-images' and public.is_admin());

create policy "Storage lesson-audio: public read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'lesson-audio');

create policy "Storage lesson-audio: admin write"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'lesson-audio' and public.is_admin())
  with check (bucket_id = 'lesson-audio' and public.is_admin());

create policy "Storage certificates: admin only"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'certificates' and public.is_admin())
  with check (bucket_id = 'certificates' and public.is_admin());

-- Reload PostgREST schema cache immediately
notify pgrst, 'reload schema';
