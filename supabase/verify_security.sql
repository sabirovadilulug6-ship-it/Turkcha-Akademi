-- =====================================================================
-- TÜRKÇE AKADEMİ — C. POST-MIGRATION READ-ONLY VERIFICATION SCRIPT
-- Run AFTER /supabase/supabase_final_migration.sql.
-- 100% READ-ONLY: verifies all 13 tables, columns, data types, constraints,
-- indexes, RLS, grants, policies, triggers, functions, and Storage buckets.
-- =====================================================================

-- 1. All 13 tables exist & RLS enabled
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select
  r.tbl as table_name,
  (c.oid is not null) as table_exists,
  coalesce(c.relrowsecurity, false) as rls_enabled
from required r
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl
order by r.tbl;

-- 2. Missing required columns (expect 0 rows)
with req_cols(tbl, col) as (
  values
    ('profiles','id'), ('profiles','full_name'), ('profiles','email'), ('profiles','role'),
    ('profiles','current_level'), ('profiles','xp'), ('profiles','streak_days'),
    ('profiles','last_active_at'), ('profiles','created_at'),
    ('levels','code'), ('levels','order_index'), ('levels','title_tr'),
    ('levels','title_uz'), ('levels','description_uz'), ('levels','exam_pass_score'),
    ('lessons','id'), ('lessons','level_code'), ('lessons','order_in_level'),
    ('lessons','global_order'), ('lessons','category_uz'), ('lessons','duration_minutes'),
    ('lessons','title_tr'), ('lessons','title_uz'), ('lessons','summary_uz'),
    ('lessons','grammar_title_uz'), ('lessons','grammar_explanation_uz'),
    ('lessons','grammar_examples'), ('lessons','dialogue'),
    ('lessons','listening_script_tr'), ('lessons','listening_translation_uz'),
    ('lessons','listening_question'), ('lessons','image_url'), ('lessons','updated_at'),
    ('vocabulary','id'), ('vocabulary','lesson_id'), ('vocabulary','word_tr'),
    ('vocabulary','pronunciation_uz'), ('vocabulary','meaning_uz'),
    ('vocabulary','example_tr'), ('vocabulary','example_uz'),
    ('exercises','id'), ('exercises','lesson_id'), ('exercises','type'),
    ('exercises','prompt_uz'), ('exercises','sentence_tr'), ('exercises','options'),
    ('exercises','correct_answer'), ('exercises','explanation_uz'),
    ('audio_files','id'), ('audio_files','lesson_id'), ('audio_files','level_code'),
    ('audio_files','title_uz'), ('audio_files','transcript_tr'),
    ('audio_files','translation_uz'), ('audio_files','storage_path'),
    ('audio_files','duration_label'), ('audio_files','created_at'),
    ('student_progress','user_id'), ('student_progress','lesson_id'),
    ('student_progress','completed'), ('student_progress','exercise_score'),
    ('student_progress','completed_at'),
    ('student_vocabulary','user_id'), ('student_vocabulary','vocab_id'),
    ('student_vocabulary','xp_awarded'), ('student_vocabulary','mastered_at'),
    ('exams','level_code'), ('exams','title_uz'), ('exams','duration_minutes'),
    ('exams','pass_score'), ('exams','questions'),
    ('exam_results','id'), ('exam_results','user_id'), ('exam_results','level_code'),
    ('exam_results','score'), ('exam_results','passed'),
    ('exam_results','correct_count'), ('exam_results','total_count'),
    ('exam_results','submitted_at'),
    ('achievements','id'), ('achievements','title_uz'),
    ('achievements','description_uz'), ('achievements','xp_reward'),
    ('student_achievements','user_id'), ('student_achievements','achievement_id'),
    ('student_achievements','unlocked_at'),
    ('certificates','id'), ('certificates','user_id'), ('certificates','student_name'),
    ('certificates','level_code'), ('certificates','title_uz'), ('certificates','score'),
    ('certificates','issued_at'), ('certificates','signature_hash'),
    ('certificates','status'), ('certificates','storage_path')
)
select rc.tbl as missing_table, rc.col as missing_column
from req_cols rc
left join information_schema.columns ic
  on ic.table_schema = 'public' and ic.table_name = rc.tbl and ic.column_name = rc.col
where ic.column_name is null
order by rc.tbl, rc.col;

-- 3. All constraints (PK, FK, UNIQUE, CHECK) & validation status (expect all is_validated = true)
select
  r.relname as table_name,
  c.conname as constraint_name,
  case c.contype
    when 'p' then 'PRIMARY KEY'
    when 'f' then 'FOREIGN KEY'
    when 'u' then 'UNIQUE'
    when 'c' then 'CHECK'
    else c.contype::text
  end as constraint_type,
  c.convalidated as is_validated,
  pg_get_constraintdef(c.oid) as definition
from pg_constraint c
join pg_class r on r.oid = c.conrelid
join pg_namespace n on n.oid = r.relnamespace
where n.nspname = 'public'
order by r.relname, constraint_type, c.conname;

-- 4. Indexes (expect audio_files_level_title_unique, certificates_active_user_level_unique,
--    and all 9 FK/query performance indexes)
select tablename, indexname, indexdef
from pg_indexes
where schemaname = 'public'
order by tablename, indexname;

-- 5. Verify direct table privileges for anon & authenticated
-- Expected: exercises & exams = ALL FALSE. Public catalogs = SELECT true, writes false.
select
  tbl,
  has_table_privilege('anon', format('public.%I', tbl), 'SELECT') as anon_select,
  has_table_privilege('anon', format('public.%I', tbl), 'INSERT') as anon_insert,
  has_table_privilege('authenticated', format('public.%I', tbl), 'SELECT') as auth_select,
  has_table_privilege('authenticated', format('public.%I', tbl), 'INSERT') as auth_insert,
  has_table_privilege('authenticated', format('public.%I', tbl), 'UPDATE') as auth_update,
  has_table_privilege('authenticated', format('public.%I', tbl), 'DELETE') as auth_delete
from unnest(array[
  'levels','lessons','vocabulary','audio_files','achievements',
  'profiles','exercises','exams','student_progress','student_vocabulary',
  'student_achievements','exam_results','certificates'
]) as tbl
order by tbl;

-- 6. Verify column-level UPDATE privileges on public.profiles
-- Expected: ONLY full_name and current_level = true; all others = false.
select
  column_name,
  has_column_privilege('authenticated', 'public.profiles', column_name, 'UPDATE') as auth_can_update
from information_schema.columns
where table_schema = 'public' and table_name = 'profiles'
order by ordinal_position;

-- 7. Active RLS policies on public tables
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- 8. Confirm zero self-referencing profiles policies (expect 0 rows)
select policyname, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'profiles'
  and (
    coalesce(qual, '') ilike '%from public.profiles%'
    or coalesce(with_check, '') ilike '%from public.profiles%'
  );

-- 9. SECURITY DEFINER functions, search_path, and EXECUTE privileges
-- Expected:
--   is_admin, set_user_role: public=false, anon=false, auth=true, service=true
--   protect_profile_fields, enforce_student_role_on_insert: public=false, anon=false
--   award_xp_atomic: public=false, anon=false, auth=false, service=true
select
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as args,
  p.prosecdef as is_security_definer,
  p.proconfig as config_settings,
  has_function_privilege('public', p.oid, 'EXECUTE') as public_exec,
  has_function_privilege('anon', p.oid, 'EXECUTE') as anon_exec,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') as auth_exec,
  has_function_privilege('service_role', p.oid, 'EXECUTE') as service_exec
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'is_admin',
    'protect_profile_fields',
    'enforce_student_role_on_insert',
    'set_user_role',
    'award_xp_atomic'
  )
order by p.proname;

-- 10. Triggers attached to public.profiles
select tgname, tgenabled, pg_get_triggerdef(oid) as trigger_definition
from pg_trigger
where tgrelid = 'public.profiles'::regclass
  and not tgisinternal
order by tgname;

-- 11. Storage buckets (expected: lesson-images=true, lesson-audio=true, certificates=false)
select id, name, public
from storage.buckets
where id in ('lesson-images', 'lesson-audio', 'certificates')
order by id;

-- 12. Storage policies (expect scoped policies for all 3 target buckets; 0 unscoped)
select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by policyname;

-- 13. Row counts comparison (MUST match pre-migration diagnostic_report.sql / preflight_check.sql)
select 'profiles' as table_name, count(*) as row_count from public.profiles
union all select 'levels', count(*) from public.levels
union all select 'lessons', count(*) from public.lessons
union all select 'vocabulary', count(*) from public.vocabulary
union all select 'exercises', count(*) from public.exercises
union all select 'audio_files', count(*) from public.audio_files
union all select 'student_progress', count(*) from public.student_progress
union all select 'student_vocabulary', count(*) from public.student_vocabulary
union all select 'exams', count(*) from public.exams
union all select 'exam_results', count(*) from public.exam_results
union all select 'achievements', count(*) from public.achievements
union all select 'student_achievements', count(*) from public.student_achievements
union all select 'certificates', count(*) from public.certificates
order by table_name;

-- 14. Optional rollback-safe manual negative tests (uncomment and supply real UUIDs)
/*
begin;
  select public.set_user_role('<ADMIN_UUID>'::uuid, null); -- expect ERROR 22023
rollback;

begin;
  set local role authenticated;
  set local request.jwt.claim.role = 'authenticated';
  set local request.jwt.claim.sub = '<ADMIN_UUID>';
  select public.set_user_role('<ADMIN_UUID>'::uuid, 'student'); -- expect ERROR 42501
rollback;

begin;
  set local role authenticated;
  set local request.jwt.claim.role = 'authenticated';
  set local request.jwt.claim.sub = '<STUDENT_UUID>';
  select count(*) from public.exercises; -- expect permission denied
  select count(*) from public.exams; -- expect permission denied
  select public.award_xp_atomic('<STUDENT_UUID>'::uuid, 999); -- expect permission denied
  update public.profiles set role = 'admin' where id = '<STUDENT_UUID>'::uuid; -- expect permission denied
rollback;
*/
