-- =====================================================================
-- TÜRKÇE AKADEMİ — FINAL UNIFIED SUPABASE POSTGRESQL MIGRATION
-- File: /supabase/supabase_final_migration.sql
-- Project Owner: Dilnoza Sabirova
--
-- Handles BOTH:
--   * Fresh database (0/13 tables) -> creates complete 13-table schema.
--   * Existing database (13/13 tables) -> runs fail-closed pre-flight
--     validation, adds missing nullable columns (NO fake defaults),
--     enforces validated constraints/indexes, hardens functions/triggers,
--     RLS, privileges, and Storage policies.
--
-- Guarantees:
--   * Atomic: wrapped in BEGIN ... COMMIT (rolls back 100% on any error).
--   * Idempotent: safe to re-run without duplicating policies/constraints/indexes/triggers.
--   * Zero data loss: never drops tables/columns, never deletes/truncates rows,
--     never writes placeholder strings ('Talaba' / ''), never touches unrelated
--     Storage buckets or policies.
--   * Zero secrets in SQL: CERT_SIGNING_SECRET & SUPABASE_SECRET_KEY stay server-side only.
--
-- IMPORTANT: Run /supabase/diagnostic_report.sql BEFORE running this file.
-- =====================================================================

begin;

-- =====================================================================
-- 0. FAIL-CLOSED PRE-FLIGHT VALIDATION
-- =====================================================================

do $$
declare
  req_tbls text[] := array[
    'profiles', 'levels', 'lessons', 'vocabulary', 'exercises',
    'audio_files', 'student_progress', 'student_vocabulary', 'exams',
    'exam_results', 'achievements', 'student_achievements', 'certificates'
  ];
  existing_count integer := 0;
  missing_items text[];
  existing_items text[];
  type_errors text[];
  null_errors text := '';
  dup_errors text := '';
  orphan_errors text := '';
  chk_errors text := '';
  unscoped_pols text[];
  mixed_pols text[];
  rec record;
  bad_count bigint;
begin
  -- 0.0 Unscoped & mixed multi-bucket storage.objects policy checks ALWAYS run (fresh OR existing DB).
  -- Never silently delete policies lacking a bucket_id filter or shared with other buckets.
  select array_agg(policyname order by policyname) into unscoped_pols
  from pg_policies
  where schemaname = 'storage'
    and tablename = 'objects'
    and coalesce(qual, '') not ilike '%bucket_id%'
    and coalesce(with_check, '') not ilike '%bucket_id%';

  if unscoped_pols is not null then
    raise exception
      'MIGRATION ABORTED: Unscoped storage.objects policy(ies) found without a bucket_id filter (would expose private certificates bucket): %. Scope these deliberately to their own bucket(s), then rerun.',
      array_to_string(unscoped_pols, ', ')
      using errcode = '42501';
  end if;

  select array_agg(p.policyname order by p.policyname) into mixed_pols
  from pg_policies p
  where p.schemaname = 'storage'
    and p.tablename = 'objects'
    and (
      (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'bucket_id\s*(<>|!=)'
      or (
        (
          coalesce(p.qual, '') ~* '''(lesson-images|lesson-audio|certificates)'''
          or coalesce(p.with_check, '') ~* '''(lesson-images|lesson-audio|certificates)'''
        )
        and (
          regexp_replace(
            coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
            '''(lesson-images|lesson-audio|certificates)''',
            '',
            'gi'
          ) ~* 'bucket_id\s*(=|like|ilike)\s*''[^'']+'''
          or exists (
            select 1
            from regexp_matches(
              coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
              'bucket_id\s*=\s*any\s*\(\s*array\[([^\]]+)\]',
              'gi'
            ) as arr(body)
            where regexp_replace(arr.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi')
              ~* '''[^'']+'''
          )
          or exists (
            select 1
            from regexp_matches(
              coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
              'bucket_id\s+in\s*\(([^)]+)\)',
              'gi'
            ) as inl(body)
            where regexp_replace(inl.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi')
              ~* '''[^'']+'''
          )
        )
      )
    );

  if mixed_pols is not null then
    raise exception
      'MIGRATION ABORTED: Shared or negated storage.objects policy(ies) detected: %. Split these into separate single-bucket policies manually so other buckets are not affected, then rerun.',
      array_to_string(mixed_pols, ', ')
      using errcode = '42501';
  end if;

  -- 0.1 Detect fresh (0/13) vs complete existing (13/13) vs unsafe partial (1..12/13)
  select
    count(*) filter (where to_regclass('public.' || r.tbl) is not null),
    array_agg(r.tbl order by r.tbl) filter (where to_regclass('public.' || r.tbl) is null),
    array_agg(r.tbl order by r.tbl) filter (where to_regclass('public.' || r.tbl) is not null)
  into existing_count, missing_items, existing_items
  from unnest(req_tbls) as r(tbl);

  if existing_count = 0 then
    raise notice 'Pre-flight: fresh database detected (0/13 tables). Proceeding with full schema creation.';
    return;
  end if;

  if existing_count < 13 then
    raise exception
      'MIGRATION ABORTED: Partial database detected (%/13 tables). Existing: [%]. Missing: [%]. Create/restore missing tables manually without data loss before running this migration.',
      existing_count,
      array_to_string(existing_items, ', '),
      array_to_string(missing_items, ', ')
      using errcode = '42P01';
  end if;

  -- 0.2 All critical PK / FK / identity columns must exist
  select array_agg(cc.tbl || '.' || cc.col order by cc.tbl, cc.col) into missing_items
  from (values
    ('profiles', 'id'),
    ('levels', 'code'),
    ('lessons', 'id'),
    ('lessons', 'level_code'),
    ('vocabulary', 'id'),
    ('vocabulary', 'lesson_id'),
    ('exercises', 'id'),
    ('exercises', 'lesson_id'),
    ('audio_files', 'id'),
    ('audio_files', 'level_code'),
    ('student_progress', 'user_id'),
    ('student_progress', 'lesson_id'),
    ('student_vocabulary', 'user_id'),
    ('student_vocabulary', 'vocab_id'),
    ('student_achievements', 'user_id'),
    ('student_achievements', 'achievement_id'),
    ('exams', 'level_code'),
    ('exam_results', 'id'),
    ('exam_results', 'user_id'),
    ('exam_results', 'level_code'),
    ('achievements', 'id'),
    ('certificates', 'id'),
    ('certificates', 'user_id'),
    ('certificates', 'level_code')
  ) as cc(tbl, col)
  left join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = cc.tbl and ic.column_name = cc.col
  where ic.column_name is null;

  if missing_items is not null then
    raise exception
      'MIGRATION ABORTED: Missing critical PK/FK/identity column(s): %. Repair manually from authoritative data before migrating.',
      array_to_string(missing_items, ', ')
      using errcode = '42703';
  end if;

  -- 0.3 Incompatible existing column data types must abort
  select array_agg(et.tbl || '.' || et.col || ' (found ' || ic.data_type || ')' order by et.tbl, et.col)
    into type_errors
  from (values
    ('profiles','id',array['uuid']),
    ('profiles','full_name',array['text','character varying']),
    ('profiles','email',array['text','character varying']),
    ('profiles','role',array['text','character varying']),
    ('profiles','current_level',array['text','character varying']),
    ('profiles','xp',array['integer','bigint','smallint']),
    ('profiles','streak_days',array['integer','bigint','smallint']),
    ('profiles','last_active_at',array['timestamp with time zone','timestamp without time zone']),
    ('profiles','created_at',array['timestamp with time zone','timestamp without time zone']),
    ('levels','code',array['text','character varying']),
    ('levels','order_index',array['integer','smallint','bigint']),
    ('levels','exam_pass_score',array['integer','smallint','bigint']),
    ('lessons','id',array['text','character varying']),
    ('lessons','level_code',array['text','character varying']),
    ('lessons','order_in_level',array['integer','smallint','bigint']),
    ('lessons','global_order',array['integer','smallint','bigint']),
    ('lessons','duration_minutes',array['integer','smallint','bigint']),
    ('lessons','grammar_examples',array['jsonb','json']),
    ('lessons','dialogue',array['jsonb','json']),
    ('lessons','listening_question',array['jsonb','json']),
    ('vocabulary','id',array['text','character varying']),
    ('vocabulary','lesson_id',array['text','character varying']),
    ('exercises','id',array['text','character varying']),
    ('exercises','lesson_id',array['text','character varying']),
    ('exercises','options',array['jsonb','json']),
    ('audio_files','id',array['uuid']),
    ('audio_files','lesson_id',array['text','character varying']),
    ('audio_files','level_code',array['text','character varying']),
    ('student_progress','user_id',array['uuid']),
    ('student_progress','lesson_id',array['text','character varying']),
    ('student_progress','completed',array['boolean']),
    ('student_progress','exercise_score',array['integer','smallint','bigint']),
    ('student_vocabulary','user_id',array['uuid']),
    ('student_vocabulary','vocab_id',array['text','character varying']),
    ('student_vocabulary','xp_awarded',array['boolean']),
    ('student_achievements','user_id',array['uuid']),
    ('student_achievements','achievement_id',array['text','character varying']),
    ('exams','level_code',array['text','character varying']),
    ('exams','duration_minutes',array['integer','smallint','bigint']),
    ('exams','pass_score',array['integer','smallint','bigint']),
    ('exams','questions',array['jsonb','json']),
    ('exam_results','id',array['uuid']),
    ('exam_results','user_id',array['uuid']),
    ('exam_results','level_code',array['text','character varying']),
    ('exam_results','score',array['integer','smallint','bigint']),
    ('exam_results','passed',array['boolean']),
    ('exam_results','correct_count',array['integer','smallint','bigint']),
    ('exam_results','total_count',array['integer','smallint','bigint']),
    ('achievements','id',array['text','character varying']),
    ('achievements','xp_reward',array['integer','smallint','bigint']),
    ('certificates','id',array['text','character varying']),
    ('certificates','user_id',array['uuid']),
    ('certificates','level_code',array['text','character varying']),
    ('certificates','score',array['integer','smallint','bigint'])
  ) as et(tbl, col, allowed_types)
  join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = et.tbl and ic.column_name = et.col
  where ic.data_type <> all(et.allowed_types);

  if type_errors is not null then
    raise exception
      'MIGRATION ABORTED: Incompatible column data type(s): %. Convert manually after backup before migrating.',
      array_to_string(type_errors, ', ')
      using errcode = '42804';
  end if;

  -- 0.4 Primary Key must exist on all 13 tables
  select array_agg(r.tbl order by r.tbl) into missing_items
  from unnest(req_tbls) as r(tbl)
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl
  where not exists (
    select 1 from pg_constraint con
    where con.conrelid = c.oid and con.contype = 'p'
  );

  if missing_items is not null then
    raise exception
      'MIGRATION ABORTED: Table(s) missing a PRIMARY KEY: %. Add Primary Keys manually first.',
      array_to_string(missing_items, ', ')
      using errcode = '23505';
  end if;

  -- 0.5 No NULL values in required existing columns
  for rec in
    select * from (values
      ('profiles', 'id'), ('profiles', 'email'), ('profiles', 'full_name'),
      ('profiles', 'role'), ('profiles', 'current_level'), ('profiles', 'xp'), ('profiles', 'streak_days'),
      ('levels', 'code'), ('levels', 'order_index'), ('levels', 'exam_pass_score'),
      ('lessons', 'id'), ('lessons', 'level_code'), ('lessons', 'order_in_level'),
      ('lessons', 'global_order'), ('lessons', 'duration_minutes'),
      ('vocabulary', 'id'), ('vocabulary', 'lesson_id'),
      ('exercises', 'id'), ('exercises', 'lesson_id'), ('exercises', 'type'), ('exercises', 'correct_answer'),
      ('audio_files', 'id'), ('audio_files', 'level_code'), ('audio_files', 'title_uz'),
      ('student_progress', 'user_id'), ('student_progress', 'lesson_id'), ('student_progress', 'exercise_score'),
      ('student_vocabulary', 'user_id'), ('student_vocabulary', 'vocab_id'),
      ('student_achievements', 'user_id'), ('student_achievements', 'achievement_id'),
      ('exams', 'level_code'), ('exams', 'duration_minutes'), ('exams', 'pass_score'),
      ('exam_results', 'id'), ('exam_results', 'user_id'), ('exam_results', 'level_code'),
      ('exam_results', 'score'), ('exam_results', 'passed'), ('exam_results', 'correct_count'), ('exam_results', 'total_count'),
      ('achievements', 'id'), ('achievements', 'xp_reward'),
      ('certificates', 'id'), ('certificates', 'user_id'), ('certificates', 'level_code'),
      ('certificates', 'score'), ('certificates', 'status'), ('certificates', 'signature_hash')
    ) as t(tbl, col)
  loop
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = rec.tbl and column_name = rec.col
    ) then
      execute format('select count(*) from public.%I where %I is null', rec.tbl, rec.col) into bad_count;
      if bad_count > 0 then
        null_errors := null_errors || format('%s.%s (%s NULLs); ', rec.tbl, rec.col, bad_count);
      end if;
    end if;
  end loop;

  if null_errors <> '' then
    raise exception
      'MIGRATION ABORTED: NULL values found in required existing column(s): %. Backfill from authoritative data first.',
      null_errors
      using errcode = '23502';
  end if;

  -- 0.6 Duplicates blocking UNIQUE constraints / unique indexes (incl. active certificates)
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='profiles' and column_name='email') then
    execute 'select count(*) from (select 1 from public.profiles group by email having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('profiles.email (%s dup groups); ', bad_count); end if;
  end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='levels' and column_name='order_index') then
    execute 'select count(*) from (select 1 from public.levels group by order_index having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('levels.order_index (%s dup groups); ', bad_count); end if;
  end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='lessons' and column_name='global_order') then
    execute 'select count(*) from (select 1 from public.lessons group by global_order having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('lessons.global_order (%s dup groups); ', bad_count); end if;
  end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='lessons' and column_name='order_in_level') then
    execute 'select count(*) from (select 1 from public.lessons group by level_code, order_in_level having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('lessons(level_code,order_in_level) (%s dup groups); ', bad_count); end if;
  end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='audio_files' and column_name='title_uz') then
    execute 'select count(*) from (select 1 from public.audio_files group by level_code, lower(title_uz) having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('audio_files(level_code,lower(title_uz)) (%s dup groups); ', bad_count); end if;
  end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='certificates' and column_name='status') then
    execute 'select count(*) from (select 1 from public.certificates where status = ''active'' group by user_id, level_code having count(*) > 1) d' into bad_count;
    if bad_count > 0 then dup_errors := dup_errors || format('certificates active(user_id,level_code) (%s dup groups); ', bad_count); end if;
  end if;

  if dup_errors <> '' then
    raise exception
      'MIGRATION ABORTED: Duplicate rows block required UNIQUE constraints/indexes: %. Resolve manually without deleting student data.',
      dup_errors
      using errcode = '23505';
  end if;

  -- 0.7 Orphaned Foreign Key rows across all 16 relationships
  for rec in
    select * from (values
      ('profiles.id -> auth.users.id', 'select count(*) from public.profiles p where not exists (select 1 from auth.users u where u.id = p.id)'),
      ('lessons.level_code -> levels.code', 'select count(*) from public.lessons l where not exists (select 1 from public.levels lv where lv.code = l.level_code)'),
      ('vocabulary.lesson_id -> lessons.id', 'select count(*) from public.vocabulary v where not exists (select 1 from public.lessons l where l.id = v.lesson_id)'),
      ('exercises.lesson_id -> lessons.id', 'select count(*) from public.exercises e where not exists (select 1 from public.lessons l where l.id = e.lesson_id)'),
      ('audio_files.lesson_id -> lessons.id', 'select count(*) from public.audio_files a where a.lesson_id is not null and not exists (select 1 from public.lessons l where l.id = a.lesson_id)'),
      ('audio_files.level_code -> levels.code', 'select count(*) from public.audio_files a where not exists (select 1 from public.levels lv where lv.code = a.level_code)'),
      ('student_progress.user_id -> profiles.id', 'select count(*) from public.student_progress sp where not exists (select 1 from public.profiles p where p.id = sp.user_id)'),
      ('student_progress.lesson_id -> lessons.id', 'select count(*) from public.student_progress sp where not exists (select 1 from public.lessons l where l.id = sp.lesson_id)'),
      ('student_vocabulary.user_id -> profiles.id', 'select count(*) from public.student_vocabulary sv where not exists (select 1 from public.profiles p where p.id = sv.user_id)'),
      ('student_vocabulary.vocab_id -> vocabulary.id', 'select count(*) from public.student_vocabulary sv where not exists (select 1 from public.vocabulary v where v.id = sv.vocab_id)'),
      ('student_achievements.user_id -> profiles.id', 'select count(*) from public.student_achievements sa where not exists (select 1 from public.profiles p where p.id = sa.user_id)'),
      ('student_achievements.achievement_id -> achievements.id', 'select count(*) from public.student_achievements sa where not exists (select 1 from public.achievements a where a.id = sa.achievement_id)'),
      ('exams.level_code -> levels.code', 'select count(*) from public.exams ex where not exists (select 1 from public.levels lv where lv.code = ex.level_code)'),
      ('exam_results.user_id -> profiles.id', 'select count(*) from public.exam_results er where not exists (select 1 from public.profiles p where p.id = er.user_id)'),
      ('exam_results.level_code -> levels.code', 'select count(*) from public.exam_results er where not exists (select 1 from public.levels lv where lv.code = er.level_code)'),
      ('certificates.user_id -> profiles.id', 'select count(*) from public.certificates c where not exists (select 1 from public.profiles p where p.id = c.user_id)')
    ) as t(label, sql_txt)
  loop
    if rec.label = 'audio_files.lesson_id -> lessons.id' and not exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = 'audio_files' and column_name = 'lesson_id'
    ) then
      continue;
    end if;
    execute rec.sql_txt into bad_count;
    if bad_count > 0 then
      orphan_errors := orphan_errors || format('%s (%s orphans); ', rec.label, bad_count);
    end if;
  end loop;

  if orphan_errors <> '' then
    raise exception
      'MIGRATION ABORTED: Orphaned Foreign Key rows detected: %. Repair links manually before migrating.',
      orphan_errors
      using errcode = '23503';
  end if;

  -- 0.8 Invalid CHECK values in existing columns (column-guarded)
  for rec in
    select * from (values
      ('profiles', 'full_name', 'char_length(trim(full_name)) not between 2 and 100', 'profiles.full_name length 2..100'),
      ('profiles', 'role', 'role not in (''student'',''admin'')', 'profiles.role'),
      ('profiles', 'current_level', 'current_level not in (''A1'',''A2'',''B1'',''B2'',''C1'')', 'profiles.current_level'),
      ('profiles', 'xp', 'xp < 0', 'profiles.xp >= 0'),
      ('profiles', 'streak_days', 'streak_days < 1', 'profiles.streak_days >= 1'),
      ('levels', 'code', 'code not in (''A1'',''A2'',''B1'',''B2'',''C1'')', 'levels.code'),
      ('levels', 'exam_pass_score', 'exam_pass_score not between 50 and 100', 'levels.exam_pass_score 50..100'),
      ('lessons', 'order_in_level', 'order_in_level not between 1 and 10', 'lessons.order_in_level 1..10'),
      ('lessons', 'global_order', 'global_order not between 1 and 50', 'lessons.global_order 1..50'),
      ('lessons', 'duration_minutes', 'duration_minutes not between 5 and 180', 'lessons.duration_minutes 5..180'),
      ('exercises', 'type', 'type not in (''multiple_choice'',''fill_blank'')', 'exercises.type'),
      ('student_progress', 'exercise_score', 'exercise_score not between 0 and 100', 'student_progress.exercise_score 0..100'),
      ('exams', 'duration_minutes', 'duration_minutes not between 5 and 180', 'exams.duration_minutes 5..180'),
      ('exams', 'pass_score', 'pass_score not between 50 and 100', 'exams.pass_score 50..100'),
      ('exam_results', 'score', 'score not between 0 and 100', 'exam_results.score 0..100'),
      ('exam_results', 'correct_count', 'correct_count < 0', 'exam_results.correct_count >= 0'),
      ('exam_results', 'total_count', 'total_count <= 0', 'exam_results.total_count > 0'),
      ('achievements', 'xp_reward', 'xp_reward < 0', 'achievements.xp_reward >= 0'),
      ('certificates', 'level_code', 'level_code not in (''A1'',''A2'',''B1'',''B2'',''C1'',''ALL'')', 'certificates.level_code'),
      ('certificates', 'score', 'score not between 70 and 100', 'certificates.score 70..100'),
      ('certificates', 'status', 'status not in (''active'',''revoked'')', 'certificates.status')
    ) as t(tbl, col, bad_expr, label)
  loop
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = rec.tbl and column_name = rec.col
    ) then
      execute format('select count(*) from public.%I where %s', rec.tbl, rec.bad_expr) into bad_count;
      if bad_count > 0 then
        chk_errors := chk_errors || format('%s (%s invalid); ', rec.label, bad_count);
      end if;
    end if;
  end loop;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'exam_results' and column_name = 'correct_count'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'exam_results' and column_name = 'total_count'
  ) then
    execute 'select count(*) from public.exam_results where correct_count > total_count' into bad_count;
    if bad_count > 0 then
      chk_errors := chk_errors || format('exam_results.correct_count <= total_count (%s invalid); ', bad_count);
    end if;
  end if;

  if chk_errors <> '' then
    raise exception
      'MIGRATION ABORTED: Invalid existing values violate security/domain constraints: %. Repair manually first.',
      chk_errors
      using errcode = '23514';
  end if;
end $$;

-- =====================================================================
-- 1. CANONICAL 13 TABLES (no-op on existing DB; creates all on fresh DB)
-- =====================================================================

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

create table if not exists public.levels (
  code text primary key,
  order_index integer not null unique,
  title_tr text not null,
  title_uz text not null,
  description_uz text not null,
  exam_pass_score integer not null default 70
);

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
  unique (level_code, order_in_level)
);

create table if not exists public.vocabulary (
  id text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  word_tr text not null,
  pronunciation_uz text not null,
  meaning_uz text not null,
  example_tr text not null,
  example_uz text not null
);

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

create table if not exists public.student_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  exercise_score integer not null default 0,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

create table if not exists public.student_vocabulary (
  user_id uuid not null references public.profiles(id) on delete cascade,
  vocab_id text not null references public.vocabulary(id) on delete cascade,
  xp_awarded boolean not null default false,
  mastered_at timestamptz not null default now(),
  primary key (user_id, vocab_id)
);

create table if not exists public.exams (
  level_code text primary key references public.levels(code) on delete cascade,
  title_uz text not null,
  duration_minutes integer not null default 25,
  pass_score integer not null default 70,
  questions jsonb not null default '[]'::jsonb
);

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

create table if not exists public.achievements (
  id text primary key,
  title_uz text not null,
  description_uz text not null,
  xp_reward integer not null default 50
);

create table if not exists public.student_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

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
-- 2. SAFE NON-DESTRUCTIVE COLUMN UPGRADES (NO fake placeholder defaults!)
-- =====================================================================

alter table public.profiles
  add column if not exists full_name text,
  add column if not exists email text,
  add column if not exists role text not null default 'student',
  add column if not exists current_level text not null default 'A1',
  add column if not exists xp integer not null default 0,
  add column if not exists streak_days integer not null default 1,
  add column if not exists last_active_at timestamptz not null default now(),
  add column if not exists created_at timestamptz not null default now();

alter table public.levels
  add column if not exists order_index integer,
  add column if not exists title_tr text,
  add column if not exists title_uz text,
  add column if not exists description_uz text,
  add column if not exists exam_pass_score integer not null default 70;

alter table public.lessons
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

alter table public.vocabulary
  add column if not exists word_tr text,
  add column if not exists pronunciation_uz text,
  add column if not exists meaning_uz text,
  add column if not exists example_tr text,
  add column if not exists example_uz text;

alter table public.exercises
  add column if not exists type text,
  add column if not exists prompt_uz text,
  add column if not exists sentence_tr text,
  add column if not exists options jsonb,
  add column if not exists correct_answer text,
  add column if not exists explanation_uz text;

alter table public.audio_files
  add column if not exists lesson_id text,
  add column if not exists title_uz text,
  add column if not exists transcript_tr text,
  add column if not exists translation_uz text,
  add column if not exists storage_path text,
  add column if not exists duration_label text not null default '0:45',
  add column if not exists created_at timestamptz not null default now();

alter table public.student_progress
  add column if not exists completed boolean not null default false,
  add column if not exists exercise_score integer not null default 0,
  add column if not exists completed_at timestamptz;

alter table public.student_vocabulary
  add column if not exists xp_awarded boolean not null default false,
  add column if not exists mastered_at timestamptz not null default now();

alter table public.exams
  add column if not exists title_uz text,
  add column if not exists duration_minutes integer not null default 25,
  add column if not exists pass_score integer not null default 70,
  add column if not exists questions jsonb not null default '[]'::jsonb;

alter table public.exam_results
  add column if not exists score integer,
  add column if not exists passed boolean,
  add column if not exists correct_count integer,
  add column if not exists total_count integer,
  add column if not exists submitted_at timestamptz not null default now();

alter table public.achievements
  add column if not exists title_uz text,
  add column if not exists description_uz text,
  add column if not exists xp_reward integer not null default 50;

alter table public.student_achievements
  add column if not exists unlocked_at timestamptz not null default now();

alter table public.certificates
  add column if not exists student_name text,
  add column if not exists title_uz text,
  add column if not exists score integer,
  add column if not exists issued_at timestamptz not null default now(),
  add column if not exists signature_hash text,
  add column if not exists status text not null default 'active',
  add column if not exists storage_path text;

-- =====================================================================
-- 3. STRICT VALIDATED CONSTRAINTS & INDEXES
-- =====================================================================

do $$
declare
  rec record;
begin
  -- 3.1 UNIQUE constraints
  for rec in
    select * from (values
      ('profiles', 'profiles_email_key', array['email']),
      ('levels', 'levels_order_index_key', array['order_index']),
      ('lessons', 'lessons_global_order_key', array['global_order']),
      ('lessons', 'lessons_level_code_order_in_level_key', array['level_code', 'order_in_level'])
    ) as t(tbl, cname, cols)
  loop
    if not exists (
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
      execute format(
        'alter table public.%I add constraint %I unique (%s)',
        rec.tbl,
        rec.cname,
        (select string_agg(format('%I', col), ', ') from unnest(rec.cols) col)
      );
    end if;
  end loop;

  -- 3.2 FOREIGN KEY constraints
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
    if not exists (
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
      execute format(
        'alter table public.%I add constraint %I foreign key (%I) references %I.%I(%I) %s',
        rec.tbl, rec.cname, rec.col, rec.ref_schema, rec.ref_tbl, rec.ref_col, rec.on_del
      );
    end if;
  end loop;

  -- 3.3 CHECK constraints (skip only if already present by name)
  for rec in
    select * from (values
      ('profiles', 'profiles_full_name_len_chk', 'full_name is null or char_length(trim(full_name)) between 2 and 100'),
      ('profiles', 'profiles_role_chk', 'role in (''student'', ''admin'')'),
      ('profiles', 'profiles_current_level_chk', 'current_level in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'')'),
      ('profiles', 'profiles_xp_nonneg_chk', 'xp >= 0'),
      ('profiles', 'profiles_streak_min_chk', 'streak_days >= 1'),
      ('levels', 'levels_code_chk', 'code in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'')'),
      ('levels', 'levels_exam_pass_score_chk', 'exam_pass_score between 50 and 100'),
      ('lessons', 'lessons_order_in_level_chk', 'order_in_level is null or order_in_level between 1 and 10'),
      ('lessons', 'lessons_global_order_chk', 'global_order is null or global_order between 1 and 50'),
      ('lessons', 'lessons_duration_chk', 'duration_minutes between 5 and 180'),
      ('exercises', 'exercises_type_chk', 'type is null or type in (''multiple_choice'', ''fill_blank'')'),
      ('student_progress', 'student_progress_score_chk', 'exercise_score between 0 and 100'),
      ('exams', 'exams_duration_chk', 'duration_minutes between 5 and 180'),
      ('exams', 'exams_pass_score_chk', 'pass_score between 50 and 100'),
      ('exam_results', 'exam_results_score_chk', 'score is null or score between 0 and 100'),
      ('exam_results', 'exam_results_correct_chk', 'correct_count is null or correct_count >= 0'),
      ('exam_results', 'exam_results_total_chk', 'total_count is null or total_count > 0'),
      ('exam_results', 'exam_results_bounds_chk', 'correct_count is null or total_count is null or correct_count <= total_count'),
      ('achievements', 'achievements_xp_reward_chk', 'xp_reward >= 0'),
      ('certificates', 'certificates_level_code_chk', 'level_code in (''A1'', ''A2'', ''B1'', ''B2'', ''C1'', ''ALL'')'),
      ('certificates', 'certificates_score_chk', 'score is null or score between 70 and 100'),
      ('certificates', 'certificates_status_chk', 'status in (''active'', ''revoked'')')
    ) as t(tbl, cname, expr)
  loop
    if not exists (
      select 1
      from pg_constraint c
      join pg_class r on r.oid = c.conrelid
      join pg_namespace n on n.oid = r.relnamespace
      where n.nspname = 'public'
        and r.relname = rec.tbl
        and c.conname = rec.cname
    ) then
      execute format(
        'alter table public.%I add constraint %I check (%s)',
        rec.tbl, rec.cname, rec.expr
      );
    end if;
  end loop;
end $$;

-- Unique & anti-duplicate indexes
create unique index if not exists audio_files_level_title_unique
  on public.audio_files (level_code, lower(title_uz));

-- Prevents concurrent duplicate active certificates for the same student & level
create unique index if not exists certificates_active_user_level_unique
  on public.certificates (user_id, level_code)
  where status = 'active';

-- Foreign key & query performance indexes
create index if not exists idx_lessons_level_code on public.lessons (level_code);
create index if not exists idx_vocabulary_lesson_id on public.vocabulary (lesson_id);
create index if not exists idx_exercises_lesson_id on public.exercises (lesson_id);
create index if not exists idx_audio_files_lesson_id on public.audio_files (lesson_id);
create index if not exists idx_audio_files_level_code on public.audio_files (level_code);
create index if not exists idx_student_progress_lesson_id on public.student_progress (lesson_id);
create index if not exists idx_exam_results_user_id on public.exam_results (user_id, submitted_at desc);
create index if not exists idx_exam_results_level_code on public.exam_results (level_code);
create index if not exists idx_certificates_user_id on public.certificates (user_id, issued_at desc);

-- =====================================================================
-- 4. SECURITY DEFINER FUNCTIONS & TRIGGERS (fixed search_path)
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

-- Atomic server-only XP adjustment (prevents lost-update race conditions)
create or replace function public.award_xp_atomic(target_user_id uuid, delta integer)
returns integer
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
  next_xp integer;
begin
  if not is_privileged_system then
    raise exception 'Only server service_role may adjust XP.' using errcode = '42501';
  end if;

  if target_user_id is null or delta is null then
    raise exception 'target_user_id and delta are required.' using errcode = '22023';
  end if;

  update public.profiles
  set xp = greatest(0, xp + delta),
      last_active_at = now()
  where id = target_user_id
  returning xp into next_xp;

  if not found then
    raise exception 'Profile not found for user %', target_user_id using errcode = 'P0002';
  end if;

  return next_xp;
end;
$$;

revoke execute on function public.award_xp_atomic(uuid, integer) from public, anon, authenticated;
grant execute on function public.award_xp_atomic(uuid, integer) to service_role;

-- =====================================================================
-- 5. ENABLE RLS & ENFORCE LEAST-PRIVILEGE GRANTS / REVOKES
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

revoke all on public.levels, public.lessons, public.vocabulary, public.audio_files, public.achievements from anon, authenticated;
grant select on public.levels, public.vocabulary, public.audio_files, public.achievements to anon, authenticated;

-- Protect lessons.listening_question (contains correctIndex & explanationUz answer key):
-- expose only non-answer columns directly; server service_role reads & strips listening_question.
grant select (
  id, level_code, order_in_level, global_order, category_uz, duration_minutes,
  title_tr, title_uz, summary_uz, grammar_title_uz, grammar_explanation_uz,
  grammar_examples, dialogue, listening_script_tr, listening_translation_uz,
  image_url, updated_at
) on public.lessons to anon, authenticated;

revoke all on public.profiles, public.exercises, public.exams, public.student_progress, public.student_vocabulary, public.student_achievements, public.exam_results, public.certificates from anon, authenticated;

grant select on public.profiles, public.student_progress, public.student_vocabulary, public.student_achievements, public.exam_results, public.certificates to authenticated;
grant update (full_name, current_level) on public.profiles to authenticated;

-- Explicit server-side service_role privileges on all 13 tables
grant select, insert, update, delete on
  public.profiles,
  public.levels,
  public.lessons,
  public.vocabulary,
  public.exercises,
  public.audio_files,
  public.student_progress,
  public.student_vocabulary,
  public.exams,
  public.exam_results,
  public.achievements,
  public.student_achievements,
  public.certificates
to service_role;

-- =====================================================================
-- 6. CLEAN LEGACY POLICIES & RECREATE CANONICAL NON-RECURSIVE RLS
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
        'profiles', 'exercises', 'student_progress', 'student_vocabulary',
        'student_achievements', 'exams', 'exam_results', 'certificates'
      )
  loop
    execute format('drop policy if exists %I on public.%I', pol.policyname, pol.tablename);
  end loop;
end $$;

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

create policy "Exercises: admin only"
  on public.exercises for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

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

create policy "Exams: admin only"
  on public.exams for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Exam results: own read"
  on public.exam_results for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Exam results: admin write only"
  on public.exam_results for insert
  to authenticated
  with check (public.is_admin());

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
-- 7. STORAGE BUCKETS & TARGET-ONLY POLICY REPLACEMENT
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

-- Replace ONLY policies exclusively scoped to our 3 target buckets.
-- Section 0.0 already aborted if any unscoped, negated, or shared multi-bucket policy existed.
do $$
declare
  pol record;
begin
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

notify pgrst, 'reload schema';

commit;
