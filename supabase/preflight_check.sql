-- =====================================================================
-- TÜRKÇE AKADEMİ — A. READ-ONLY PRE-FLIGHT AUDIT SCRIPT
-- Project Owner: Dilnoza Sabirova
-- 100% READ-ONLY: executes ZERO DDL or DML changes.
-- Run BEFORE /supabase/migrations/20261222_security_audit.sql.
-- =====================================================================

-- 1. Existing required 13 tables & RLS state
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

-- 2. Critical PK / FK / identity columns check (MUST return 0 rows)
with critical_cols(tbl, col, purpose) as (
  values
    ('profiles', 'id', 'PK / FK -> auth.users.id'),
    ('levels', 'code', 'PK'),
    ('lessons', 'id', 'PK'),
    ('lessons', 'level_code', 'FK -> levels.code'),
    ('vocabulary', 'id', 'PK'),
    ('vocabulary', 'lesson_id', 'FK -> lessons.id'),
    ('exercises', 'id', 'PK'),
    ('exercises', 'lesson_id', 'FK -> lessons.id'),
    ('audio_files', 'id', 'PK'),
    ('audio_files', 'level_code', 'FK -> levels.code'),
    ('student_progress', 'user_id', 'PK / FK -> profiles.id'),
    ('student_progress', 'lesson_id', 'PK / FK -> lessons.id'),
    ('student_vocabulary', 'user_id', 'PK / FK -> profiles.id'),
    ('student_vocabulary', 'vocab_id', 'PK / FK -> vocabulary.id'),
    ('student_achievements', 'user_id', 'PK / FK -> profiles.id'),
    ('student_achievements', 'achievement_id', 'PK / FK -> achievements.id'),
    ('exams', 'level_code', 'PK / FK -> levels.code'),
    ('exam_results', 'id', 'PK'),
    ('exam_results', 'user_id', 'FK -> profiles.id'),
    ('exam_results', 'level_code', 'FK -> levels.code'),
    ('achievements', 'id', 'PK'),
    ('certificates', 'id', 'PK'),
    ('certificates', 'user_id', 'FK -> profiles.id'),
    ('certificates', 'level_code', 'Level code (A1-C1/ALL)')
)
select cc.tbl as table_name, cc.col as missing_critical_column, cc.purpose
from critical_cols cc
left join information_schema.columns ic
  on ic.table_schema = 'public' and ic.table_name = cc.tbl and ic.column_name = cc.col
where ic.column_name is null
order by cc.tbl, cc.col;

-- 3. All non-identity backend columns missing (will be added NULLABLE, zero placeholder defaults)
with req_cols(tbl, col, expected_type) as (
  values
    ('profiles','full_name','text'), ('profiles','email','text'), ('profiles','role','text'),
    ('profiles','current_level','text'), ('profiles','xp','integer'), ('profiles','streak_days','integer'),
    ('profiles','last_active_at','timestamp with time zone'), ('profiles','created_at','timestamp with time zone'),
    ('levels','order_index','integer'), ('levels','title_tr','text'), ('levels','title_uz','text'),
    ('levels','description_uz','text'), ('levels','exam_pass_score','integer'),
    ('lessons','order_in_level','integer'), ('lessons','global_order','integer'), ('lessons','category_uz','text'),
    ('lessons','duration_minutes','integer'), ('lessons','title_tr','text'), ('lessons','title_uz','text'),
    ('lessons','summary_uz','text'), ('lessons','grammar_title_uz','text'), ('lessons','grammar_explanation_uz','text'),
    ('lessons','grammar_examples','jsonb'), ('lessons','dialogue','jsonb'), ('lessons','listening_script_tr','text'),
    ('lessons','listening_translation_uz','text'), ('lessons','listening_question','jsonb'),
    ('lessons','image_url','text'), ('lessons','updated_at','timestamp with time zone'),
    ('vocabulary','word_tr','text'), ('vocabulary','pronunciation_uz','text'), ('vocabulary','meaning_uz','text'),
    ('vocabulary','example_tr','text'), ('vocabulary','example_uz','text'),
    ('exercises','type','text'), ('exercises','prompt_uz','text'), ('exercises','sentence_tr','text'),
    ('exercises','options','jsonb'), ('exercises','correct_answer','text'), ('exercises','explanation_uz','text'),
    ('audio_files','lesson_id','text'), ('audio_files','title_uz','text'), ('audio_files','transcript_tr','text'),
    ('audio_files','translation_uz','text'), ('audio_files','storage_path','text'),
    ('audio_files','duration_label','text'), ('audio_files','created_at','timestamp with time zone'),
    ('student_progress','completed','boolean'), ('student_progress','exercise_score','integer'),
    ('student_progress','completed_at','timestamp with time zone'),
    ('student_vocabulary','xp_awarded','boolean'), ('student_vocabulary','mastered_at','timestamp with time zone'),
    ('exams','title_uz','text'), ('exams','duration_minutes','integer'),
    ('exams','pass_score','integer'), ('exams','questions','jsonb'),
    ('exam_results','score','integer'), ('exam_results','passed','boolean'),
    ('exam_results','correct_count','integer'), ('exam_results','total_count','integer'),
    ('exam_results','submitted_at','timestamp with time zone'),
    ('achievements','title_uz','text'), ('achievements','description_uz','text'), ('achievements','xp_reward','integer'),
    ('student_achievements','unlocked_at','timestamp with time zone'),
    ('certificates','student_name','text'), ('certificates','title_uz','text'), ('certificates','score','integer'),
    ('certificates','issued_at','timestamp with time zone'), ('certificates','signature_hash','text'),
    ('certificates','status','text'), ('certificates','storage_path','text')
)
select rc.tbl as table_name, rc.col as missing_column, rc.expected_type
from req_cols rc
left join information_schema.columns ic
  on ic.table_schema = 'public' and ic.table_name = rc.tbl and ic.column_name = rc.col
where ic.column_name is null
order by rc.tbl, rc.col;

-- 4. Incompatible existing column data types audit (MUST return 0 rows)
with expected_types(tbl, col, allowed_types) as (
  values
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
)
select
  et.tbl as table_name,
  et.col as column_name,
  ic.data_type as actual_type,
  array_to_string(et.allowed_types, ' | ') as expected_types
from expected_types et
join information_schema.columns ic
  on ic.table_schema = 'public' and ic.table_name = et.tbl and ic.column_name = et.col
where ic.data_type <> all(et.allowed_types)
order by et.tbl, et.col;

-- 5. Primary Key presence check across all 13 tables (MUST return 0 rows)
with required(tbl) as (
  values
    ('profiles'), ('levels'), ('lessons'), ('vocabulary'), ('exercises'),
    ('audio_files'), ('student_progress'), ('student_vocabulary'), ('exams'),
    ('exam_results'), ('achievements'), ('student_achievements'), ('certificates')
)
select r.tbl as table_missing_primary_key
from required r
join pg_namespace n on n.nspname = 'public'
join pg_class c on c.relnamespace = n.oid and c.relname = r.tbl
where not exists (
  select 1 from pg_constraint con
  where con.conrelid = c.oid and con.contype = 'p'
)
order by r.tbl;

-- 6. NULL values in critical NOT NULL columns (MUST return 0 rows or inspect before migrating)
-- Note: Sections 6-9 query tables/columns directly; if Sections 1-3 reported missing tables or columns, repair those first.
select 'profiles.id IS NULL' as check_name, count(*) as null_count from public.profiles where id is null
union all select 'profiles.email IS NULL', count(*) from public.profiles where email is null
union all select 'profiles.full_name IS NULL', count(*) from public.profiles where full_name is null
union all select 'profiles.role IS NULL', count(*) from public.profiles where role is null
union all select 'profiles.current_level IS NULL', count(*) from public.profiles where current_level is null
union all select 'profiles.xp IS NULL', count(*) from public.profiles where xp is null
union all select 'profiles.streak_days IS NULL', count(*) from public.profiles where streak_days is null
union all select 'levels.code IS NULL', count(*) from public.levels where code is null
union all select 'lessons.id IS NULL', count(*) from public.lessons where id is null
union all select 'lessons.level_code IS NULL', count(*) from public.lessons where level_code is null
union all select 'vocabulary.id IS NULL', count(*) from public.vocabulary where id is null
union all select 'vocabulary.lesson_id IS NULL', count(*) from public.vocabulary where lesson_id is null
union all select 'exercises.id IS NULL', count(*) from public.exercises where id is null
union all select 'exercises.lesson_id IS NULL', count(*) from public.exercises where lesson_id is null
union all select 'exercises.correct_answer IS NULL', count(*) from public.exercises where correct_answer is null
union all select 'audio_files.id IS NULL', count(*) from public.audio_files where id is null
union all select 'audio_files.level_code IS NULL', count(*) from public.audio_files where level_code is null
union all select 'audio_files.title_uz IS NULL', count(*) from public.audio_files where title_uz is null
union all select 'student_progress.user_id IS NULL', count(*) from public.student_progress where user_id is null
union all select 'student_progress.lesson_id IS NULL', count(*) from public.student_progress where lesson_id is null
union all select 'student_vocabulary.user_id IS NULL', count(*) from public.student_vocabulary where user_id is null
union all select 'student_vocabulary.vocab_id IS NULL', count(*) from public.student_vocabulary where vocab_id is null
union all select 'student_achievements.user_id IS NULL', count(*) from public.student_achievements where user_id is null
union all select 'student_achievements.achievement_id IS NULL', count(*) from public.student_achievements where achievement_id is null
union all select 'exams.level_code IS NULL', count(*) from public.exams where level_code is null
union all select 'exam_results.id IS NULL', count(*) from public.exam_results where id is null
union all select 'exam_results.user_id IS NULL', count(*) from public.exam_results where user_id is null
union all select 'exam_results.level_code IS NULL', count(*) from public.exam_results where level_code is null
union all select 'achievements.id IS NULL', count(*) from public.achievements where id is null
union all select 'certificates.id IS NULL', count(*) from public.certificates where id is null
union all select 'certificates.user_id IS NULL', count(*) from public.certificates where user_id is null
union all select 'certificates.level_code IS NULL', count(*) from public.certificates where level_code is null
union all select 'certificates.score IS NULL', count(*) from public.certificates where score is null
union all select 'certificates.status IS NULL', count(*) from public.certificates where status is null;

-- 7. Duplicate records check for UNIQUE keys & audio index (MUST return 0 rows)
select 'profiles.email' as check_name, email::text as dup_key, count(*) as row_count
from public.profiles where email is not null group by email having count(*) > 1
union all
select 'levels.order_index', order_index::text, count(*)
from public.levels where order_index is not null group by order_index having count(*) > 1
union all
select 'lessons.global_order', global_order::text, count(*)
from public.lessons where global_order is not null group by global_order having count(*) > 1
union all
select 'lessons.(level_code,order_in_level)', level_code || '|' || order_in_level::text, count(*)
from public.lessons group by level_code, order_in_level having count(*) > 1
union all
select 'audio_files.(level_code,lower(title_uz))', level_code || '|' || lower(title_uz), count(*)
from public.audio_files where title_uz is not null group by level_code, lower(title_uz) having count(*) > 1;

-- 8. Orphaned Foreign Key rows audit (MUST return 0 rows)
select 'profiles.id -> auth.users.id' as fk_check, count(*) as orphan_count
from public.profiles p where not exists (select 1 from auth.users u where u.id = p.id)
union all select 'lessons.level_code -> levels.code', count(*) from public.lessons l where l.level_code is not null and not exists (select 1 from public.levels lv where lv.code = l.level_code)
union all select 'vocabulary.lesson_id -> lessons.id', count(*) from public.vocabulary v where v.lesson_id is not null and not exists (select 1 from public.lessons l where l.id = v.lesson_id)
union all select 'exercises.lesson_id -> lessons.id', count(*) from public.exercises e where e.lesson_id is not null and not exists (select 1 from public.lessons l where l.id = e.lesson_id)
union all select 'audio_files.lesson_id -> lessons.id', count(*) from public.audio_files a where a.lesson_id is not null and not exists (select 1 from public.lessons l where l.id = a.lesson_id)
union all select 'audio_files.level_code -> levels.code', count(*) from public.audio_files a where a.level_code is not null and not exists (select 1 from public.levels lv where lv.code = a.level_code)
union all select 'student_progress.user_id -> profiles.id', count(*) from public.student_progress sp where not exists (select 1 from public.profiles p where p.id = sp.user_id)
union all select 'student_progress.lesson_id -> lessons.id', count(*) from public.student_progress sp where not exists (select 1 from public.lessons l where l.id = sp.lesson_id)
union all select 'student_vocabulary.user_id -> profiles.id', count(*) from public.student_vocabulary sv where not exists (select 1 from public.profiles p where p.id = sv.user_id)
union all select 'student_vocabulary.vocab_id -> vocabulary.id', count(*) from public.student_vocabulary sv where not exists (select 1 from public.vocabulary v where v.id = sv.vocab_id)
union all select 'student_achievements.user_id -> profiles.id', count(*) from public.student_achievements sa where not exists (select 1 from public.profiles p where p.id = sa.user_id)
union all select 'student_achievements.achievement_id -> achievements.id', count(*) from public.student_achievements sa where not exists (select 1 from public.achievements a where a.id = sa.achievement_id)
union all select 'exams.level_code -> levels.code', count(*) from public.exams ex where not exists (select 1 from public.levels lv where lv.code = ex.level_code)
union all select 'exam_results.user_id -> profiles.id', count(*) from public.exam_results er where not exists (select 1 from public.profiles p where p.id = er.user_id)
union all select 'exam_results.level_code -> levels.code', count(*) from public.exam_results er where not exists (select 1 from public.levels lv where lv.code = er.level_code)
union all select 'certificates.user_id -> profiles.id', count(*) from public.certificates c where not exists (select 1 from public.profiles p where p.id = c.user_id);

-- 9. Invalid CHECK values preview (MUST return 0 rows)
select 'profiles.full_name length' as check_name, count(*) as invalid_count from public.profiles where full_name is not null and char_length(trim(full_name)) not between 2 and 100
union all select 'profiles.role', count(*) from public.profiles where role not in ('student','admin')
union all select 'profiles.current_level', count(*) from public.profiles where current_level not in ('A1','A2','B1','B2','C1')
union all select 'profiles.xp < 0', count(*) from public.profiles where xp < 0
union all select 'profiles.streak_days < 1', count(*) from public.profiles where streak_days < 1
union all select 'levels.code', count(*) from public.levels where code not in ('A1','A2','B1','B2','C1')
union all select 'levels.exam_pass_score', count(*) from public.levels where exam_pass_score not between 50 and 100
union all select 'lessons.order_in_level', count(*) from public.lessons where order_in_level not between 1 and 10
union all select 'lessons.global_order', count(*) from public.lessons where global_order not between 1 and 50
union all select 'lessons.duration_minutes', count(*) from public.lessons where duration_minutes not between 5 and 180
union all select 'exercises.type', count(*) from public.exercises where type not in ('multiple_choice','fill_blank')
union all select 'student_progress.exercise_score', count(*) from public.student_progress where exercise_score not between 0 and 100
union all select 'exams.duration_minutes', count(*) from public.exams where duration_minutes not between 5 and 180
union all select 'exams.pass_score', count(*) from public.exams where pass_score not between 50 and 100
union all select 'exam_results.score/bounds', count(*) from public.exam_results where score not between 0 and 100 or correct_count < 0 or total_count <= 0 or correct_count > total_count
union all select 'achievements.xp_reward', count(*) from public.achievements where xp_reward < 0
union all select 'certificates.level_code', count(*) from public.certificates where level_code not in ('A1','A2','B1','B2','C1','ALL')
union all select 'certificates.score', count(*) from public.certificates where score not between 70 and 100
union all select 'certificates.status', count(*) from public.certificates where status not in ('active','revoked');

-- 10. Existing policies, triggers, indexes, and constraints snapshot
select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname in ('public', 'storage')
order by schemaname, tablename, policyname;

select event_object_table as table_name, trigger_name, action_timing, event_manipulation
from information_schema.triggers
where trigger_schema = 'public'
order by event_object_table, trigger_name;

select tablename, indexname, indexdef
from pg_indexes
where schemaname = 'public'
order by tablename, indexname;

select
  r.relname as table_name,
  c.conname as constraint_name,
  c.contype as constraint_type,
  c.convalidated as is_validated,
  pg_get_constraintdef(c.oid) as definition
from pg_constraint c
join pg_class r on r.oid = c.conrelid
join pg_namespace n on n.oid = r.relnamespace
where n.nspname = 'public'
order by r.relname, c.contype, c.conname;

-- 11. Flag any UNSCOPED storage.objects policy (no bucket_id filter — blocks migration!)
select policyname as unscoped_storage_policy, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
  and coalesce(qual, '') not ilike '%bucket_id%'
  and coalesce(with_check, '') not ilike '%bucket_id%';

-- 12. Existing Storage buckets snapshot
select id, name, public from storage.buckets order by id;

-- 13. Row counts baseline (compare with post-migration verify_security.sql)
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
