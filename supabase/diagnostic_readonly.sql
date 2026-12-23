-- =====================================================================
-- TÜRKÇE AKADEMİ — 100% READ-ONLY POSTGRESQL DIAGNOSTIC SCRIPT
-- Purpose: Inspect live Supabase database state BEFORE any migration.
-- Guarantees:
--   * Pure SELECT / WITH queries and read-only system catalog reads only.
--   * ZERO CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, TRUNCATE,
--     GRANT, REVOKE, NOTIFY, DO blocks, or temporary tables.
--   * Safe to run even if tables or columns are missing or have wrong types
--     (dynamic checks use CASE-guarded query_to_xml only when columns exist).
-- Note: In Supabase SQL Editor, run all sections individually or together
--       to inspect each result tab.
-- =====================================================================

-- =====================================================================
-- 1. ALL 13 REQUIRED TABLES (existence, RLS status, exact row count)
-- =====================================================================
with required(tbl, category) as (
  values
    ('profiles', 'student_data'),
    ('levels', 'curriculum'),
    ('lessons', 'curriculum'),
    ('vocabulary', 'curriculum'),
    ('exercises', 'answer_keys_sensitive'),
    ('audio_files', 'curriculum'),
    ('student_progress', 'student_data'),
    ('student_vocabulary', 'student_data'),
    ('exams', 'answer_keys_sensitive'),
    ('exam_results', 'student_data'),
    ('achievements', 'curriculum'),
    ('student_achievements', 'student_data'),
    ('certificates', 'student_data_sensitive')
)
select
  r.tbl as table_name,
  r.category,
  (c.oid is not null) as table_exists,
  coalesce(c.relrowsecurity, false) as rls_enabled,
  coalesce(c.relforcerowsecurity, false) as rls_forced,
  case
    when c.oid is not null then
      (xpath(
        '/table/row/n/text()',
        query_to_xml(format('select count(*)::bigint as n from public.%I', r.tbl), false, false, '')
      ))[1]::text::bigint
    else null
  end as exact_row_count
from required r
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl and c.relkind in ('r', 'p')
order by r.tbl;

-- =====================================================================
-- 2. EVERY EXISTING COLUMN (data type, nullable status, default)
-- =====================================================================
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select
  c.relname as table_name,
  a.attnum as ordinal_position,
  a.attname as column_name,
  format_type(a.atttypid, a.atttypmod) as data_type,
  (not a.attnotnull) as is_nullable,
  pg_get_expr(ad.adbin, ad.adrelid) as column_default,
  a.attidentity as identity_kind
from required r
join pg_namespace n on n.nspname = 'public'
join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl and c.relkind in ('r', 'p')
join pg_attribute a on a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
left join pg_attrdef ad on ad.adrelid = c.oid and ad.adnum = a.attnum
order by c.relname, a.attnum;

-- =====================================================================
-- 3A. MISSING REQUIRED COLUMNS (including ALL PK and FK columns)
--     AND DATA TYPE COMPATIBILITY FOR EXISTING REQUIRED COLUMNS
-- =====================================================================
with spec(tbl, col, role_tag, allowed_types, required_not_null) as (
  values
    ('profiles', 'id', 'PK/FK->auth.users.id', array['uuid'], true),
    ('profiles', 'full_name', 'REQUIRED', array['text','character varying'], true),
    ('profiles', 'email', 'UNIQUE/REQUIRED', array['text','character varying'], true),
    ('profiles', 'role', 'SECURITY/CHECK', array['text','character varying'], true),
    ('profiles', 'current_level', 'CHECK', array['text','character varying'], true),
    ('profiles', 'xp', 'SERVER_FIELD/CHECK', array['integer','bigint','smallint'], true),
    ('profiles', 'streak_days', 'SERVER_FIELD/CHECK', array['integer','bigint','smallint'], true),
    ('profiles', 'last_active_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),
    ('profiles', 'created_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('levels', 'code', 'PK/CHECK', array['text','character varying'], true),
    ('levels', 'order_index', 'UNIQUE', array['integer','smallint','bigint'], true),
    ('levels', 'title_tr', 'CONTENT', array['text','character varying'], false),
    ('levels', 'title_uz', 'CONTENT', array['text','character varying'], false),
    ('levels', 'description_uz', 'CONTENT', array['text','character varying'], false),
    ('levels', 'exam_pass_score', 'CHECK', array['integer','smallint','bigint'], true),

    ('lessons', 'id', 'PK', array['text','character varying'], true),
    ('lessons', 'level_code', 'FK->levels.code', array['text','character varying'], true),
    ('lessons', 'order_in_level', 'UNIQUE_PAIR/CHECK', array['integer','smallint','bigint'], true),
    ('lessons', 'global_order', 'UNIQUE/CHECK', array['integer','smallint','bigint'], true),
    ('lessons', 'category_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'duration_minutes', 'CHECK', array['integer','smallint','bigint'], true),
    ('lessons', 'title_tr', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'title_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'summary_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'grammar_title_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'grammar_explanation_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'grammar_examples', 'CONTENT_JSON', array['jsonb','json'], false),
    ('lessons', 'dialogue', 'CONTENT_JSON', array['jsonb','json'], false),
    ('lessons', 'listening_script_tr', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'listening_translation_uz', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'listening_question', 'ANSWER_KEY_JSON', array['jsonb','json'], false),
    ('lessons', 'image_url', 'CONTENT', array['text','character varying'], false),
    ('lessons', 'updated_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('vocabulary', 'id', 'PK', array['text','character varying'], true),
    ('vocabulary', 'lesson_id', 'FK->lessons.id', array['text','character varying'], true),
    ('vocabulary', 'word_tr', 'CONTENT', array['text','character varying'], false),
    ('vocabulary', 'pronunciation_uz', 'CONTENT', array['text','character varying'], false),
    ('vocabulary', 'meaning_uz', 'CONTENT', array['text','character varying'], false),
    ('vocabulary', 'example_tr', 'CONTENT', array['text','character varying'], false),
    ('vocabulary', 'example_uz', 'CONTENT', array['text','character varying'], false),

    ('exercises', 'id', 'PK', array['text','character varying'], true),
    ('exercises', 'lesson_id', 'FK->lessons.id', array['text','character varying'], true),
    ('exercises', 'type', 'CHECK', array['text','character varying'], true),
    ('exercises', 'prompt_uz', 'CONTENT', array['text','character varying'], false),
    ('exercises', 'sentence_tr', 'CONTENT', array['text','character varying'], false),
    ('exercises', 'options', 'CONTENT_JSON', array['jsonb','json'], false),
    ('exercises', 'correct_answer', 'ANSWER_KEY_SENSITIVE', array['text','character varying'], true),
    ('exercises', 'explanation_uz', 'ANSWER_KEY_SENSITIVE', array['text','character varying'], false),

    ('audio_files', 'id', 'PK', array['uuid'], true),
    ('audio_files', 'lesson_id', 'FK->lessons.id (nullable)', array['text','character varying'], false),
    ('audio_files', 'level_code', 'FK->levels.code', array['text','character varying'], true),
    ('audio_files', 'title_uz', 'UNIQUE_PAIR_REQUIRED', array['text','character varying'], true),
    ('audio_files', 'transcript_tr', 'CONTENT', array['text','character varying'], false),
    ('audio_files', 'translation_uz', 'CONTENT', array['text','character varying'], false),
    ('audio_files', 'storage_path', 'CONTENT', array['text','character varying'], false),
    ('audio_files', 'duration_label', 'CONTENT', array['text','character varying'], false),
    ('audio_files', 'created_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('student_progress', 'user_id', 'PK/FK->profiles.id', array['uuid'], true),
    ('student_progress', 'lesson_id', 'PK/FK->lessons.id', array['text','character varying'], true),
    ('student_progress', 'completed', 'REQUIRED', array['boolean'], false),
    ('student_progress', 'exercise_score', 'CHECK', array['integer','smallint','bigint'], true),
    ('student_progress', 'completed_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('student_vocabulary', 'user_id', 'PK/FK->profiles.id', array['uuid'], true),
    ('student_vocabulary', 'vocab_id', 'PK/FK->vocabulary.id', array['text','character varying'], true),
    ('student_vocabulary', 'xp_awarded', 'REQUIRED', array['boolean'], false),
    ('student_vocabulary', 'mastered_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('exams', 'level_code', 'PK/FK->levels.code', array['text','character varying'], true),
    ('exams', 'title_uz', 'CONTENT', array['text','character varying'], false),
    ('exams', 'duration_minutes', 'CHECK', array['integer','smallint','bigint'], true),
    ('exams', 'pass_score', 'CHECK', array['integer','smallint','bigint'], true),
    ('exams', 'questions', 'ANSWER_KEY_JSON', array['jsonb','json'], false),

    ('exam_results', 'id', 'PK', array['uuid'], true),
    ('exam_results', 'user_id', 'FK->profiles.id', array['uuid'], true),
    ('exam_results', 'level_code', 'FK->levels.code', array['text','character varying'], true),
    ('exam_results', 'score', 'CHECK', array['integer','smallint','bigint'], true),
    ('exam_results', 'passed', 'REQUIRED', array['boolean'], true),
    ('exam_results', 'correct_count', 'CHECK', array['integer','smallint','bigint'], true),
    ('exam_results', 'total_count', 'CHECK', array['integer','smallint','bigint'], true),
    ('exam_results', 'submitted_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('achievements', 'id', 'PK', array['text','character varying'], true),
    ('achievements', 'title_uz', 'CONTENT', array['text','character varying'], false),
    ('achievements', 'description_uz', 'CONTENT', array['text','character varying'], false),
    ('achievements', 'xp_reward', 'CHECK', array['integer','smallint','bigint'], true),

    ('student_achievements', 'user_id', 'PK/FK->profiles.id', array['uuid'], true),
    ('student_achievements', 'achievement_id', 'PK/FK->achievements.id', array['text','character varying'], true),
    ('student_achievements', 'unlocked_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),

    ('certificates', 'id', 'PK', array['text','character varying'], true),
    ('certificates', 'user_id', 'FK->profiles.id', array['uuid'], true),
    ('certificates', 'student_name', 'CONTENT', array['text','character varying'], false),
    ('certificates', 'level_code', 'CHECK (A1-C1/ALL)', array['text','character varying'], true),
    ('certificates', 'title_uz', 'CONTENT', array['text','character varying'], false),
    ('certificates', 'score', 'CHECK', array['integer','smallint','bigint'], true),
    ('certificates', 'issued_at', 'TIMESTAMP', array['timestamp with time zone','timestamp without time zone'], false),
    ('certificates', 'signature_hash', 'SECURITY_SIGNATURE', array['text','character varying'], true),
    ('certificates', 'status', 'CHECK', array['text','character varying'], true),
    ('certificates', 'storage_path', 'CONTENT', array['text','character varying'], false)
)
select
  s.tbl as table_name,
  s.col as column_name,
  s.role_tag,
  case
    when c.oid is null then 'TABLE_MISSING'
    when ic.column_name is null and (s.role_tag like 'PK%' or s.role_tag like 'FK%') then 'MISSING_CRITICAL_KEY_COLUMN'
    when ic.column_name is null then 'MISSING_COLUMN'
    when ic.data_type <> all(s.allowed_types) then 'INCOMPATIBLE_TYPE'
    else 'OK'
  end as status,
  ic.data_type as actual_type,
  array_to_string(s.allowed_types, ' | ') as expected_types,
  ic.is_nullable as actual_is_nullable,
  s.required_not_null as expected_not_null
from spec s
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = s.tbl and c.relkind in ('r', 'p')
left join information_schema.columns ic
  on ic.table_schema = 'public' and ic.table_name = s.tbl and ic.column_name = s.col
where c.oid is null
   or ic.column_name is null
   or ic.data_type <> all(s.allowed_types)
order by status, s.tbl, s.col;

-- =====================================================================
-- 3B. EXTRA / LEGACY COLUMNS (helps detect renamed columns like userId)
-- =====================================================================
with expected_cols(tbl, col) as (
  values
    ('profiles','id'),('profiles','full_name'),('profiles','email'),('profiles','role'),
    ('profiles','current_level'),('profiles','xp'),('profiles','streak_days'),
    ('profiles','last_active_at'),('profiles','created_at'),
    ('levels','code'),('levels','order_index'),('levels','title_tr'),
    ('levels','title_uz'),('levels','description_uz'),('levels','exam_pass_score'),
    ('lessons','id'),('lessons','level_code'),('lessons','order_in_level'),
    ('lessons','global_order'),('lessons','category_uz'),('lessons','duration_minutes'),
    ('lessons','title_tr'),('lessons','title_uz'),('lessons','summary_uz'),
    ('lessons','grammar_title_uz'),('lessons','grammar_explanation_uz'),
    ('lessons','grammar_examples'),('lessons','dialogue'),('lessons','listening_script_tr'),
    ('lessons','listening_translation_uz'),('lessons','listening_question'),
    ('lessons','image_url'),('lessons','updated_at'),
    ('vocabulary','id'),('vocabulary','lesson_id'),('vocabulary','word_tr'),
    ('vocabulary','pronunciation_uz'),('vocabulary','meaning_uz'),
    ('vocabulary','example_tr'),('vocabulary','example_uz'),
    ('exercises','id'),('exercises','lesson_id'),('exercises','type'),('exercises','prompt_uz'),
    ('exercises','sentence_tr'),('exercises','options'),('exercises','correct_answer'),
    ('exercises','explanation_uz'),
    ('audio_files','id'),('audio_files','lesson_id'),('audio_files','level_code'),
    ('audio_files','title_uz'),('audio_files','transcript_tr'),('audio_files','translation_uz'),
    ('audio_files','storage_path'),('audio_files','duration_label'),('audio_files','created_at'),
    ('student_progress','user_id'),('student_progress','lesson_id'),('student_progress','completed'),
    ('student_progress','exercise_score'),('student_progress','completed_at'),
    ('student_vocabulary','user_id'),('student_vocabulary','vocab_id'),
    ('student_vocabulary','xp_awarded'),('student_vocabulary','mastered_at'),
    ('exams','level_code'),('exams','title_uz'),('exams','duration_minutes'),
    ('exams','pass_score'),('exams','questions'),
    ('exam_results','id'),('exam_results','user_id'),('exam_results','level_code'),
    ('exam_results','score'),('exam_results','passed'),('exam_results','correct_count'),
    ('exam_results','total_count'),('exam_results','submitted_at'),
    ('achievements','id'),('achievements','title_uz'),('achievements','description_uz'),
    ('achievements','xp_reward'),
    ('student_achievements','user_id'),('student_achievements','achievement_id'),
    ('student_achievements','unlocked_at'),
    ('certificates','id'),('certificates','user_id'),('certificates','student_name'),
    ('certificates','level_code'),('certificates','title_uz'),('certificates','score'),
    ('certificates','issued_at'),('certificates','signature_hash'),('certificates','status'),
    ('certificates','storage_path')
)
select
  ic.table_name,
  ic.column_name as extra_or_legacy_column,
  ic.data_type,
  ic.is_nullable,
  ic.column_default
from information_schema.columns ic
where ic.table_schema = 'public'
  and ic.table_name in (select distinct tbl from expected_cols)
  and not exists (
    select 1 from expected_cols e where e.tbl = ic.table_name and e.col = ic.column_name
  )
order by ic.table_name, ic.column_name;

-- =====================================================================
-- 4A. EXISTING CONSTRAINTS (PRIMARY KEY, UNIQUE, FOREIGN KEY, CHECK)
-- =====================================================================
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select
  r.tbl as table_name,
  con.conname as constraint_name,
  case con.contype
    when 'p' then 'PRIMARY KEY'
    when 'u' then 'UNIQUE'
    when 'f' then 'FOREIGN KEY'
    when 'c' then 'CHECK'
    else con.contype::text
  end as constraint_type,
  con.convalidated as is_validated,
  pg_get_constraintdef(con.oid) as definition
from required r
join pg_namespace n on n.nspname = 'public'
join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl
join pg_constraint con on con.conrelid = c.oid
order by r.tbl, constraint_type, con.conname;

-- =====================================================================
-- 4B. TABLES MISSING A PRIMARY KEY
-- =====================================================================
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select
  r.tbl as table_name,
  case
    when c.oid is null then 'TABLE_MISSING'
    when not exists (
      select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'
    ) then 'MISSING_PRIMARY_KEY'
    else 'OK'
  end as pk_status
from required r
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl and c.relkind in ('r', 'p')
order by r.tbl;

-- =====================================================================
-- 4C. ALL EXISTING INDEXES ON THE 13 TABLES
-- =====================================================================
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select
  t.relname as table_name,
  ix.relname as index_name,
  i.indisprimary as is_primary,
  i.indisunique as is_unique,
  i.indisvalid as is_valid,
  pg_get_indexdef(ix.oid) as index_definition
from required r
join pg_namespace n on n.nspname = 'public'
join pg_class t on t.relnamespace = n.oid and t.relname = r.tbl
join pg_index i on i.indrelid = t.oid
join pg_class ix on ix.oid = i.indexrelid
order by t.relname, ix.relname;

-- =====================================================================
-- 5. DUPLICATE VALUES IN ALL COLUMNS REQUIRING UNIQUENESS (+ PK keys)
--    Uses CASE-guarded query_to_xml so missing tables/columns never error.
-- =====================================================================
with dup_checks(check_name, tbl, req_cols, sql_count) as (
  values
    ('profiles.id (PK)', 'profiles', array['id'],
     'select count(*)::bigint as n from (select 1 from public.profiles where id is not null group by id::text having count(*) > 1) d'),
    ('profiles.email (UNIQUE)', 'profiles', array['email'],
     'select count(*)::bigint as n from (select 1 from public.profiles where email is not null group by email::text having count(*) > 1) d'),
    ('levels.code (PK)', 'levels', array['code'],
     'select count(*)::bigint as n from (select 1 from public.levels where code is not null group by code::text having count(*) > 1) d'),
    ('levels.order_index (UNIQUE)', 'levels', array['order_index'],
     'select count(*)::bigint as n from (select 1 from public.levels where order_index is not null group by order_index::text having count(*) > 1) d'),
    ('lessons.id (PK)', 'lessons', array['id'],
     'select count(*)::bigint as n from (select 1 from public.lessons where id is not null group by id::text having count(*) > 1) d'),
    ('lessons.global_order (UNIQUE)', 'lessons', array['global_order'],
     'select count(*)::bigint as n from (select 1 from public.lessons where global_order is not null group by global_order::text having count(*) > 1) d'),
    ('lessons.(level_code, order_in_level) (UNIQUE)', 'lessons', array['level_code','order_in_level'],
     'select count(*)::bigint as n from (select 1 from public.lessons group by level_code::text, order_in_level::text having count(*) > 1) d'),
    ('vocabulary.id (PK)', 'vocabulary', array['id'],
     'select count(*)::bigint as n from (select 1 from public.vocabulary where id is not null group by id::text having count(*) > 1) d'),
    ('exercises.id (PK)', 'exercises', array['id'],
     'select count(*)::bigint as n from (select 1 from public.exercises where id is not null group by id::text having count(*) > 1) d'),
    ('audio_files.id (PK)', 'audio_files', array['id'],
     'select count(*)::bigint as n from (select 1 from public.audio_files where id is not null group by id::text having count(*) > 1) d'),
    ('audio_files.(level_code, lower(title_uz)) (UNIQUE IDX)', 'audio_files', array['level_code','title_uz'],
     'select count(*)::bigint as n from (select 1 from public.audio_files where title_uz is not null group by level_code::text, lower(title_uz::text) having count(*) > 1) d'),
    ('student_progress.(user_id, lesson_id) (PK)', 'student_progress', array['user_id','lesson_id'],
     'select count(*)::bigint as n from (select 1 from public.student_progress group by user_id::text, lesson_id::text having count(*) > 1) d'),
    ('student_vocabulary.(user_id, vocab_id) (PK)', 'student_vocabulary', array['user_id','vocab_id'],
     'select count(*)::bigint as n from (select 1 from public.student_vocabulary group by user_id::text, vocab_id::text having count(*) > 1) d'),
    ('student_achievements.(user_id, achievement_id) (PK)', 'student_achievements', array['user_id','achievement_id'],
     'select count(*)::bigint as n from (select 1 from public.student_achievements group by user_id::text, achievement_id::text having count(*) > 1) d'),
    ('exams.level_code (PK)', 'exams', array['level_code'],
     'select count(*)::bigint as n from (select 1 from public.exams where level_code is not null group by level_code::text having count(*) > 1) d'),
    ('exam_results.id (PK)', 'exam_results', array['id'],
     'select count(*)::bigint as n from (select 1 from public.exam_results where id is not null group by id::text having count(*) > 1) d'),
    ('achievements.id (PK)', 'achievements', array['id'],
     'select count(*)::bigint as n from (select 1 from public.achievements where id is not null group by id::text having count(*) > 1) d'),
    ('certificates.id (PK)', 'certificates', array['id'],
     'select count(*)::bigint as n from (select 1 from public.certificates where id is not null group by id::text having count(*) > 1) d')
)
select
  dc.check_name,
  case
    when (
      select count(*) from information_schema.columns ic
      where ic.table_schema = 'public' and ic.table_name = dc.tbl and ic.column_name = any(dc.req_cols)
    ) < array_length(dc.req_cols, 1) then 'SKIPPED_MISSING_TABLE_OR_COLUMN'
    else 'CHECKED'
  end as check_status,
  case
    when (
      select count(*) from information_schema.columns ic
      where ic.table_schema = 'public' and ic.table_name = dc.tbl and ic.column_name = any(dc.req_cols)
    ) = array_length(dc.req_cols, 1) then
      (xpath('/table/row/n/text()', query_to_xml(dc.sql_count, false, false, '')))[1]::text::bigint
    else null
  end as duplicate_group_count
from dup_checks dc
order by dc.check_name;

-- =====================================================================
-- 6. ORPHANED FOREIGN KEY RECORDS (all 16 FK relationships)
--    Uses text casts so checks succeed even if a column type differs.
-- =====================================================================
with fk_checks(fk_label, child_tbl, child_col, parent_schema, parent_tbl, parent_col, allow_null) as (
  values
    ('profiles.id -> auth.users.id', 'profiles', 'id', 'auth', 'users', 'id', false),
    ('lessons.level_code -> levels.code', 'lessons', 'level_code', 'public', 'levels', 'code', false),
    ('vocabulary.lesson_id -> lessons.id', 'vocabulary', 'lesson_id', 'public', 'lessons', 'id', false),
    ('exercises.lesson_id -> lessons.id', 'exercises', 'lesson_id', 'public', 'lessons', 'id', false),
    ('audio_files.lesson_id -> lessons.id', 'audio_files', 'lesson_id', 'public', 'lessons', 'id', true),
    ('audio_files.level_code -> levels.code', 'audio_files', 'level_code', 'public', 'levels', 'code', false),
    ('student_progress.user_id -> profiles.id', 'student_progress', 'user_id', 'public', 'profiles', 'id', false),
    ('student_progress.lesson_id -> lessons.id', 'student_progress', 'lesson_id', 'public', 'lessons', 'id', false),
    ('student_vocabulary.user_id -> profiles.id', 'student_vocabulary', 'user_id', 'public', 'profiles', 'id', false),
    ('student_vocabulary.vocab_id -> vocabulary.id', 'student_vocabulary', 'vocab_id', 'public', 'vocabulary', 'id', false),
    ('student_achievements.user_id -> profiles.id', 'student_achievements', 'user_id', 'public', 'profiles', 'id', false),
    ('student_achievements.achievement_id -> achievements.id', 'student_achievements', 'achievement_id', 'public', 'achievements', 'id', false),
    ('exams.level_code -> levels.code', 'exams', 'level_code', 'public', 'levels', 'code', false),
    ('exam_results.user_id -> profiles.id', 'exam_results', 'user_id', 'public', 'profiles', 'id', false),
    ('exam_results.level_code -> levels.code', 'exam_results', 'level_code', 'public', 'levels', 'code', false),
    ('certificates.user_id -> profiles.id', 'certificates', 'user_id', 'public', 'profiles', 'id', false)
),
ready as (
  select
    f.*,
    exists (
      select 1 from information_schema.columns ic
      where ic.table_schema = 'public' and ic.table_name = f.child_tbl and ic.column_name = f.child_col
    ) as child_ok,
    exists (
      select 1 from information_schema.columns ic
      where ic.table_schema = f.parent_schema and ic.table_name = f.parent_tbl and ic.column_name = f.parent_col
    ) as parent_ok
  from fk_checks f
)
select
  r.fk_label,
  case
    when not r.child_ok then 'SKIPPED_CHILD_MISSING'
    when not r.parent_ok then 'SKIPPED_PARENT_MISSING'
    else 'CHECKED'
  end as check_status,
  case
    when r.child_ok and r.parent_ok then
      (xpath(
        '/table/row/n/text()',
        query_to_xml(
          format(
            'select count(*)::bigint as n from public.%I ch where %s not exists (select 1 from %I.%I pr where pr.%I::text = ch.%I::text)',
            r.child_tbl,
            case when r.allow_null then format('ch.%I is not null and ', r.child_col) else '' end,
            r.parent_schema, r.parent_tbl, r.parent_col, r.child_col
          ),
          false, false, ''
        )
      ))[1]::text::bigint
    else null
  end as orphan_row_count
from ready r
order by r.fk_label;

-- =====================================================================
-- 7. NULL AND EMPTY / WHITESPACE-ONLY VALUES IN REQUIRED FIELDS
-- =====================================================================
with req_fields(tbl, col, is_text_like) as (
  values
    ('profiles','id',false), ('profiles','email',true), ('profiles','full_name',true),
    ('profiles','role',true), ('profiles','current_level',true), ('profiles','xp',false), ('profiles','streak_days',false),
    ('levels','code',true), ('levels','order_index',false), ('levels','exam_pass_score',false),
    ('lessons','id',true), ('lessons','level_code',true), ('lessons','order_in_level',false),
    ('lessons','global_order',false), ('lessons','duration_minutes',false),
    ('vocabulary','id',true), ('vocabulary','lesson_id',true),
    ('exercises','id',true), ('exercises','lesson_id',true), ('exercises','type',true), ('exercises','correct_answer',true),
    ('audio_files','id',false), ('audio_files','level_code',true), ('audio_files','title_uz',true),
    ('student_progress','user_id',false), ('student_progress','lesson_id',true), ('student_progress','exercise_score',false),
    ('student_vocabulary','user_id',false), ('student_vocabulary','vocab_id',true),
    ('student_achievements','user_id',false), ('student_achievements','achievement_id',true),
    ('exams','level_code',true), ('exams','duration_minutes',false), ('exams','pass_score',false),
    ('exam_results','id',false), ('exam_results','user_id',false), ('exam_results','level_code',true),
    ('exam_results','score',false), ('exam_results','passed',false), ('exam_results','correct_count',false), ('exam_results','total_count',false),
    ('achievements','id',true), ('achievements','xp_reward',false),
    ('certificates','id',true), ('certificates','user_id',false), ('certificates','level_code',true),
    ('certificates','score',false), ('certificates','status',true), ('certificates','signature_hash',true)
),
present as (
  select
    rf.*,
    exists (
      select 1 from information_schema.columns ic
      where ic.table_schema = 'public' and ic.table_name = rf.tbl and ic.column_name = rf.col
    ) as col_exists
  from req_fields rf
)
select
  p.tbl as table_name,
  p.col as column_name,
  case when p.col_exists then 'CHECKED' else 'SKIPPED_MISSING_TABLE_OR_COLUMN' end as check_status,
  case
    when p.col_exists then
      (xpath(
        '/table/row/n/text()',
        query_to_xml(format('select count(*)::bigint as n from public.%I where %I is null', p.tbl, p.col), false, false, '')
      ))[1]::text::bigint
    else null
  end as null_count,
  case
    when p.col_exists and p.is_text_like then
      (xpath(
        '/table/row/n/text()',
        query_to_xml(format('select count(*)::bigint as n from public.%I where %I is not null and btrim(%I::text) = ''''', p.tbl, p.col, p.col), false, false, '')
      ))[1]::text::bigint
    else null
  end as empty_or_whitespace_count
from present p
order by p.tbl, p.col;

-- =====================================================================
-- 8. ALL EXISTING RLS POLICIES ON PUBLIC TABLES (with recursion check)
-- =====================================================================
select
  tablename as table_name,
  policyname as policy_name,
  permissive,
  roles,
  cmd as command,
  qual as using_expression,
  with_check as with_check_expression,
  (
    tablename = 'profiles'
    and (
      coalesce(qual, '') ilike '%from public.profiles%'
      or coalesce(with_check, '') ilike '%from public.profiles%'
      or coalesce(qual, '') ilike '%join public.profiles%'
      or coalesce(with_check, '') ilike '%join public.profiles%'
    )
  ) as possible_profiles_self_recursion
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- =====================================================================
-- 9A. TABLE PRIVILEGES FOR anon, authenticated, AND service_role
-- =====================================================================
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
),
roles_list(role_name) as (
  values ('anon'), ('authenticated'), ('service_role')
)
select
  r.tbl as table_name,
  rl.role_name,
  case
    when c.oid is null then 'TABLE_MISSING'
    when pr.rolname is null then 'ROLE_MISSING'
    else 'OK'
  end as check_status,
  case when c.oid is not null and pr.rolname is not null then has_table_privilege(rl.role_name, c.oid, 'SELECT') end as can_select,
  case when c.oid is not null and pr.rolname is not null then has_table_privilege(rl.role_name, c.oid, 'INSERT') end as can_insert,
  case when c.oid is not null and pr.rolname is not null then has_table_privilege(rl.role_name, c.oid, 'UPDATE') end as can_update,
  case when c.oid is not null and pr.rolname is not null then has_table_privilege(rl.role_name, c.oid, 'DELETE') end as can_delete,
  case when c.oid is not null and pr.rolname is not null then has_table_privilege(rl.role_name, c.oid, 'TRUNCATE') end as can_truncate
from required r
cross join roles_list rl
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl and c.relkind in ('r', 'p')
left join pg_roles pr on pr.rolname = rl.role_name
order by r.tbl, rl.role_name;

-- =====================================================================
-- 9B. COLUMN-LEVEL UPDATE PRIVILEGES ON public.profiles
-- =====================================================================
select
  ic.column_name,
  has_column_privilege('anon', 'public.profiles', ic.column_name, 'UPDATE') as anon_can_update,
  has_column_privilege('authenticated', 'public.profiles', ic.column_name, 'UPDATE') as auth_can_update,
  case
    when exists (select 1 from pg_roles where rolname = 'service_role')
      then has_column_privilege('service_role', 'public.profiles', ic.column_name, 'UPDATE')
  end as service_can_update
from information_schema.columns ic
where ic.table_schema = 'public'
  and ic.table_name = 'profiles'
order by ic.ordinal_position;

-- =====================================================================
-- 10A. TRIGGERS ON public TABLES (profiles, auth, roles, security)
-- =====================================================================
select
  n.nspname as schema_name,
  c.relname as table_name,
  t.tgname as trigger_name,
  t.tgenabled as enabled_state,
  pg_get_triggerdef(t.oid) as trigger_definition
from pg_trigger t
join pg_class c on c.oid = t.tgrelid
join pg_namespace n on n.oid = c.relnamespace
where not t.tgisinternal
  and n.nspname in ('public', 'auth')
  and (
    c.relname in (
      'profiles', 'users', 'exercises', 'exams', 'exam_results', 'certificates',
      'student_progress', 'student_vocabulary', 'student_achievements'
    )
    or t.tgname ilike '%profile%'
    or t.tgname ilike '%role%'
    or t.tgname ilike '%admin%'
    or t.tgname ilike '%auth%'
  )
order by n.nspname, c.relname, t.tgname;

-- =====================================================================
-- 10B. SECURITY / PROFILE / ROLE FUNCTIONS & EXECUTE PRIVILEGES
-- =====================================================================
select
  n.nspname as schema_name,
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  pg_get_function_result(p.oid) as return_type,
  p.prosecdef as is_security_definer,
  p.proconfig as config_and_search_path,
  has_function_privilege('public', p.oid, 'EXECUTE') as public_exec,
  case when exists (select 1 from pg_roles where rolname = 'anon')
       then has_function_privilege('anon', p.oid, 'EXECUTE') end as anon_exec,
  case when exists (select 1 from pg_roles where rolname = 'authenticated')
       then has_function_privilege('authenticated', p.oid, 'EXECUTE') end as auth_exec,
  case when exists (select 1 from pg_roles where rolname = 'service_role')
       then has_function_privilege('service_role', p.oid, 'EXECUTE') end as service_exec,
  pg_get_functiondef(p.oid) as full_definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and (
    p.proname in (
      'is_admin', 'protect_profile_fields', 'enforce_student_role_on_insert',
      'set_user_role', 'handle_new_user'
    )
    or p.prosecdef = true
    or p.proname ilike '%admin%'
    or p.proname ilike '%role%'
    or p.proname ilike '%profile%'
  )
order by p.proname;

-- =====================================================================
-- 11. ALL STORAGE POLICIES & COMPLETE EXPRESSIONS (strictly read-only)
-- =====================================================================
select
  policyname as policy_name,
  permissive,
  roles,
  cmd as command,
  qual as using_expression,
  with_check as with_check_expression,
  case
    when coalesce(qual, '') not ilike '%bucket_id%'
     and coalesce(with_check, '') not ilike '%bucket_id%'
      then 'UNSCOPED_NO_BUCKET_ID_BLOCKER'
    when coalesce(qual, '') ~* '''(lesson-images|lesson-audio|certificates)'''
      or coalesce(with_check, '') ~* '''(lesson-images|lesson-audio|certificates)'''
      then 'TARGETS_ACADEMY_BUCKET'
    else 'OTHER_BUCKET_ONLY'
  end as scope_classification
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
order by scope_classification, policyname;

-- =====================================================================
-- 12. STORAGE BUCKETS VERIFICATION (3 target buckets + any other buckets)
-- =====================================================================
with target_buckets(bucket_id, expected_public) as (
  values
    ('lesson-images', true),
    ('lesson-audio', true),
    ('certificates', false)
)
select
  coalesce(tb.bucket_id, b.id) as bucket_id,
  (tb.bucket_id is not null) as is_academy_target,
  (b.id is not null) as bucket_exists,
  b.name,
  b.public as actual_public,
  tb.expected_public,
  case
    when tb.bucket_id is not null and b.id is null then 'MISSING_TARGET_BUCKET'
    when tb.bucket_id is not null and b.public is distinct from tb.expected_public then 'WRONG_VISIBILITY_SETTING'
    when tb.bucket_id is not null then 'OK'
    else 'OTHER_EXISTING_BUCKET'
  end as bucket_status,
  b.file_size_limit,
  b.allowed_mime_types,
  b.created_at
from target_buckets tb
full outer join storage.buckets b on b.id = tb.bucket_id
order by is_academy_target desc, bucket_id;

-- =====================================================================
-- 13. MIGRATION COMPATIBILITY SUMMARY REPORT
-- =====================================================================
with tbl_check as (
  select count(*) as missing_tables
  from unnest(array[
    'profiles','levels','lessons','vocabulary','exercises','audio_files',
    'student_progress','student_vocabulary','exams','exam_results',
    'achievements','student_achievements','certificates'
  ]) as t(tbl)
  where to_regclass('public.' || t.tbl) is null
),
crit_cols as (
  select count(*) as missing_key_cols
  from (values
    ('profiles','id'),('levels','code'),('lessons','id'),('lessons','level_code'),
    ('vocabulary','id'),('vocabulary','lesson_id'),('exercises','id'),('exercises','lesson_id'),
    ('audio_files','id'),('audio_files','level_code'),
    ('student_progress','user_id'),('student_progress','lesson_id'),
    ('student_vocabulary','user_id'),('student_vocabulary','vocab_id'),
    ('student_achievements','user_id'),('student_achievements','achievement_id'),
    ('exams','level_code'),('exam_results','id'),('exam_results','user_id'),('exam_results','level_code'),
    ('achievements','id'),('certificates','id'),('certificates','user_id'),('certificates','level_code')
  ) as cc(tbl, col)
  left join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = cc.tbl and ic.column_name = cc.col
  where ic.column_name is null
),
type_check as (
  select count(*) as bad_types
  from (values
    ('profiles','id',array['uuid']),
    ('profiles','xp',array['integer','bigint','smallint']),
    ('profiles','streak_days',array['integer','bigint','smallint']),
    ('levels','order_index',array['integer','smallint','bigint']),
    ('levels','exam_pass_score',array['integer','smallint','bigint']),
    ('lessons','order_in_level',array['integer','smallint','bigint']),
    ('lessons','global_order',array['integer','smallint','bigint']),
    ('lessons','duration_minutes',array['integer','smallint','bigint']),
    ('audio_files','id',array['uuid']),
    ('student_progress','user_id',array['uuid']),
    ('student_progress','exercise_score',array['integer','smallint','bigint']),
    ('student_vocabulary','user_id',array['uuid']),
    ('student_achievements','user_id',array['uuid']),
    ('exams','duration_minutes',array['integer','smallint','bigint']),
    ('exams','pass_score',array['integer','smallint','bigint']),
    ('exam_results','id',array['uuid']),
    ('exam_results','user_id',array['uuid']),
    ('exam_results','score',array['integer','smallint','bigint']),
    ('exam_results','correct_count',array['integer','smallint','bigint']),
    ('exam_results','total_count',array['integer','smallint','bigint']),
    ('achievements','xp_reward',array['integer','smallint','bigint']),
    ('certificates','user_id',array['uuid']),
    ('certificates','score',array['integer','smallint','bigint'])
  ) as et(tbl, col, allowed_types)
  join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = et.tbl and ic.column_name = et.col
  where ic.data_type <> all(et.allowed_types)
),
pk_check as (
  select count(*) as missing_pks
  from unnest(array[
    'profiles','levels','lessons','vocabulary','exercises','audio_files',
    'student_progress','student_vocabulary','exams','exam_results',
    'achievements','student_achievements','certificates'
  ]) as t(tbl)
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = t.tbl and c.relkind in ('r', 'p')
  where not exists (
    select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'
  )
),
unscoped_storage as (
  select count(*) as cnt
  from pg_policies
  where schemaname = 'storage' and tablename = 'objects'
    and coalesce(qual, '') not ilike '%bucket_id%'
    and coalesce(with_check, '') not ilike '%bucket_id%'
),
cert_bucket as (
  select count(*) as public_cert_bucket
  from storage.buckets
  where id = 'certificates' and public = true
),
self_ref_profiles as (
  select count(*) as cnt
  from pg_policies
  where schemaname = 'public' and tablename = 'profiles'
    and (
      coalesce(qual, '') ilike '%from public.profiles%'
      or coalesce(with_check, '') ilike '%from public.profiles%'
      or coalesce(qual, '') ilike '%join public.profiles%'
      or coalesce(with_check, '') ilike '%join public.profiles%'
    )
),
answer_key_exposure as (
  select count(*) as cnt
  from unnest(array['exercises','exams']) as t(tbl)
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = t.tbl
  where has_table_privilege('anon', c.oid, 'SELECT')
     or has_table_privilege('authenticated', c.oid, 'SELECT')
)
select
  gate,
  status,
  finding_count,
  guidance
from (
  select 1 as ord, '13 required tables present' as gate,
    case when missing_tables = 13 then 'FRESH_DATABASE'
         when missing_tables > 0 then 'BLOCKER'
         else 'PASS' end as status,
    missing_tables as finding_count,
    case when missing_tables = 13 then 'Use /supabase/schema.sql for fresh setup (after checking Storage section 11).'
         when missing_tables > 0 then 'Partial database: inspect section 1 and create missing tables manually before migrating.'
         else 'All 13 tables exist.' end as guidance
  from tbl_check
  union all
  select 2, 'Critical PK/FK columns present',
    case when missing_key_cols > 0 then 'BLOCKER' else 'PASS' end,
    missing_key_cols,
    case when missing_key_cols > 0 then 'Check section 3A for MISSING_CRITICAL_KEY_COLUMN rows.' else 'All 24 critical key columns exist.' end
  from crit_cols
  union all
  select 3, 'Column data types compatible',
    case when bad_types > 0 then 'BLOCKER' else 'PASS' end,
    bad_types,
    case when bad_types > 0 then 'Check section 3A for INCOMPATIBLE_TYPE rows.' else 'No incompatible column types found.' end
  from type_check
  union all
  select 4, 'Primary Keys on existing tables',
    case when missing_pks > 0 then 'BLOCKER' else 'PASS' end,
    missing_pks,
    case when missing_pks > 0 then 'Check section 4B and add missing PKs before migrating.' else 'All existing tables have a Primary Key.' end
  from pk_check
  union all
  select 5, 'No unscoped storage.objects policies',
    case when cnt > 0 then 'BLOCKER' else 'PASS' end,
    cnt,
    case when cnt > 0 then 'Check section 11 (UNSCOPED_NO_BUCKET_ID_BLOCKER); narrow policies to specific buckets.' else 'All storage.objects policies are scoped by bucket_id.' end
  from unscoped_storage
  union all
  select 6, 'certificates bucket is private',
    case when public_cert_bucket > 0 then 'WARN_WILL_FIX' else 'PASS' end,
    public_cert_bucket,
    case when public_cert_bucket > 0 then 'Migration will set certificates.public = false.' else 'Not publicly exposed.' end
  from cert_bucket
  union all
  select 7, 'No self-referencing profiles policies',
    case when cnt > 0 then 'WARN_WILL_FIX' else 'PASS' end,
    cnt,
    case when cnt > 0 then 'Migration replaces profiles policies with non-recursive auth.uid() checks.' else 'No self-referencing profiles policies found.' end
  from self_ref_profiles
  union all
  select 8, 'exercises/exams closed to anon & authenticated',
    case when cnt > 0 then 'WARN_WILL_FIX' else 'PASS' end,
    cnt,
    case when cnt > 0 then 'Migration revokes direct SELECT/ALL privileges from anon & authenticated.' else 'Already closed or tables missing.' end
  from answer_key_exposure
) summary
order by ord;
