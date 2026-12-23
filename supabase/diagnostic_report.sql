-- =====================================================================
-- TÜRKÇE AKADEMİ — YAGONA READ-ONLY DIAGNOSTIKA SKRIPTI (Supabase SQL Editor)
-- Maqsad: Mavjud Supabase bazasining real holatini HECH NARSA O'ZGARTIRMASDAN
--         bitta jadval ko'rinishida (PASS / WARNING / FAIL) ko'rsatish.
-- Kafolatlar:
--   * Faqat 1 ta WITH ... SELECT so'rovi (SQL Editor barcha natijani 1 jadvalda chiqaradi).
--   * CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, TRUNCATE, GRANT, REVOKE,
--     NOTIFY, DO bloklari yoki vaqtinchalik jadvallar YO'Q.
--   * Yetishmayotgan jadval yoki ustunlarda ham xatosiz ishlaydi (CASE-guarded query_to_xml).
-- =====================================================================

with
-- ---------------------------------------------------------------------
-- 1. 13 ta majburiy jadval va RLS holati
-- ---------------------------------------------------------------------
req_tables(tbl, is_sensitive) as (
  values
    ('profiles', true),
    ('levels', false),
    ('lessons', false),
    ('vocabulary', false),
    ('exercises', true),
    ('audio_files', false),
    ('student_progress', true),
    ('student_vocabulary', true),
    ('exams', true),
    ('exam_results', true),
    ('achievements', false),
    ('student_achievements', true),
    ('certificates', true)
),
r_tables as (
  select
    1 as ord,
    '1_TABLES_RLS'::text as category,
    ('public.' || rt.tbl)::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when not c.relrowsecurity then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'Jadval mavjud emas.'
      else format(
        'Jadval mavjud; RLS=%s; row_count=%s',
        case when c.relrowsecurity then 'ON' else 'OFF' end,
        coalesce(
          (xpath(
            '/table/row/n/text()',
            query_to_xml(format('select count(*)::bigint as n from public.%I', rt.tbl), false, false, '')
          ))[1]::text,
          '?'
        )
      )
    end::text as details,
    case
      when c.oid is null then 'Yangi baza bo''lsa supabase_final_migration.sql bajaring; qisman baza bo''lsa jadvalni qo''lda yarating.'
      when not c.relrowsecurity then 'Migratsiya ushbu jadvalda RLS ni yoqadi (ENABLE ROW LEVEL SECURITY).'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from req_tables rt
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
),

-- ---------------------------------------------------------------------
-- 2. Barcha kerakli ustunlar (PK/FK/backend) va ma'lumot turlari
-- ---------------------------------------------------------------------
col_spec(tbl, col, role_tag, allowed_types) as (
  values
    ('profiles','id','PK/FK->auth.users.id',array['uuid']),
    ('profiles','full_name','REQUIRED',array['text','character varying']),
    ('profiles','email','UNIQUE',array['text','character varying']),
    ('profiles','role','SECURITY',array['text','character varying']),
    ('profiles','current_level','CHECK',array['text','character varying']),
    ('profiles','xp','SERVER_FIELD',array['integer','bigint','smallint']),
    ('profiles','streak_days','SERVER_FIELD',array['integer','bigint','smallint']),
    ('profiles','last_active_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('profiles','created_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('levels','code','PK/CHECK',array['text','character varying']),
    ('levels','order_index','UNIQUE',array['integer','smallint','bigint']),
    ('levels','title_tr','CONTENT',array['text','character varying']),
    ('levels','title_uz','CONTENT',array['text','character varying']),
    ('levels','description_uz','CONTENT',array['text','character varying']),
    ('levels','exam_pass_score','CHECK',array['integer','smallint','bigint']),
    ('lessons','id','PK',array['text','character varying']),
    ('lessons','level_code','FK->levels.code',array['text','character varying']),
    ('lessons','order_in_level','UNIQUE_PAIR',array['integer','smallint','bigint']),
    ('lessons','global_order','UNIQUE',array['integer','smallint','bigint']),
    ('lessons','category_uz','CONTENT',array['text','character varying']),
    ('lessons','duration_minutes','CHECK',array['integer','smallint','bigint']),
    ('lessons','title_tr','CONTENT',array['text','character varying']),
    ('lessons','title_uz','CONTENT',array['text','character varying']),
    ('lessons','summary_uz','CONTENT',array['text','character varying']),
    ('lessons','grammar_title_uz','CONTENT',array['text','character varying']),
    ('lessons','grammar_explanation_uz','CONTENT',array['text','character varying']),
    ('lessons','grammar_examples','CONTENT_JSON',array['jsonb','json']),
    ('lessons','dialogue','CONTENT_JSON',array['jsonb','json']),
    ('lessons','listening_script_tr','CONTENT',array['text','character varying']),
    ('lessons','listening_translation_uz','CONTENT',array['text','character varying']),
    ('lessons','listening_question','ANSWER_KEY_JSON',array['jsonb','json']),
    ('lessons','image_url','CONTENT',array['text','character varying']),
    ('lessons','updated_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('vocabulary','id','PK',array['text','character varying']),
    ('vocabulary','lesson_id','FK->lessons.id',array['text','character varying']),
    ('vocabulary','word_tr','CONTENT',array['text','character varying']),
    ('vocabulary','pronunciation_uz','CONTENT',array['text','character varying']),
    ('vocabulary','meaning_uz','CONTENT',array['text','character varying']),
    ('vocabulary','example_tr','CONTENT',array['text','character varying']),
    ('vocabulary','example_uz','CONTENT',array['text','character varying']),
    ('exercises','id','PK',array['text','character varying']),
    ('exercises','lesson_id','FK->lessons.id',array['text','character varying']),
    ('exercises','type','CHECK',array['text','character varying']),
    ('exercises','prompt_uz','CONTENT',array['text','character varying']),
    ('exercises','sentence_tr','CONTENT',array['text','character varying']),
    ('exercises','options','CONTENT_JSON',array['jsonb','json']),
    ('exercises','correct_answer','ANSWER_KEY',array['text','character varying']),
    ('exercises','explanation_uz','ANSWER_KEY',array['text','character varying']),
    ('audio_files','id','PK',array['uuid']),
    ('audio_files','lesson_id','FK->lessons.id',array['text','character varying']),
    ('audio_files','level_code','FK->levels.code',array['text','character varying']),
    ('audio_files','title_uz','UNIQUE_PAIR',array['text','character varying']),
    ('audio_files','transcript_tr','CONTENT',array['text','character varying']),
    ('audio_files','translation_uz','CONTENT',array['text','character varying']),
    ('audio_files','storage_path','CONTENT',array['text','character varying']),
    ('audio_files','duration_label','CONTENT',array['text','character varying']),
    ('audio_files','created_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('student_progress','user_id','PK/FK->profiles.id',array['uuid']),
    ('student_progress','lesson_id','PK/FK->lessons.id',array['text','character varying']),
    ('student_progress','completed','REQUIRED',array['boolean']),
    ('student_progress','exercise_score','CHECK',array['integer','smallint','bigint']),
    ('student_progress','completed_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('student_vocabulary','user_id','PK/FK->profiles.id',array['uuid']),
    ('student_vocabulary','vocab_id','PK/FK->vocabulary.id',array['text','character varying']),
    ('student_vocabulary','xp_awarded','REQUIRED',array['boolean']),
    ('student_vocabulary','mastered_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('exams','level_code','PK/FK->levels.code',array['text','character varying']),
    ('exams','title_uz','CONTENT',array['text','character varying']),
    ('exams','duration_minutes','CHECK',array['integer','smallint','bigint']),
    ('exams','pass_score','CHECK',array['integer','smallint','bigint']),
    ('exams','questions','ANSWER_KEY_JSON',array['jsonb','json']),
    ('exam_results','id','PK',array['uuid']),
    ('exam_results','user_id','FK->profiles.id',array['uuid']),
    ('exam_results','level_code','FK->levels.code',array['text','character varying']),
    ('exam_results','score','CHECK',array['integer','smallint','bigint']),
    ('exam_results','passed','REQUIRED',array['boolean']),
    ('exam_results','correct_count','CHECK',array['integer','smallint','bigint']),
    ('exam_results','total_count','CHECK',array['integer','smallint','bigint']),
    ('exam_results','submitted_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('achievements','id','PK',array['text','character varying']),
    ('achievements','title_uz','CONTENT',array['text','character varying']),
    ('achievements','description_uz','CONTENT',array['text','character varying']),
    ('achievements','xp_reward','CHECK',array['integer','smallint','bigint']),
    ('student_achievements','user_id','PK/FK->profiles.id',array['uuid']),
    ('student_achievements','achievement_id','PK/FK->achievements.id',array['text','character varying']),
    ('student_achievements','unlocked_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('certificates','id','PK',array['text','character varying']),
    ('certificates','user_id','FK->profiles.id',array['uuid']),
    ('certificates','student_name','CONTENT',array['text','character varying']),
    ('certificates','level_code','CHECK',array['text','character varying']),
    ('certificates','title_uz','CONTENT',array['text','character varying']),
    ('certificates','score','CHECK',array['integer','smallint','bigint']),
    ('certificates','issued_at','TIMESTAMP',array['timestamp with time zone','timestamp without time zone']),
    ('certificates','signature_hash','SECURITY_SIG',array['text','character varying']),
    ('certificates','status','CHECK',array['text','character varying']),
    ('certificates','storage_path','CONTENT',array['text','character varying'])
),
r_columns as (
  select
    2 as ord,
    '2_COLUMNS_TYPES'::text as category,
    (cs.tbl || '.' || cs.col)::text as object_name,
    case
      when ic.column_name is null and (cs.role_tag like 'PK%' or cs.role_tag like 'FK%') then 'FAIL'
      when ic.column_name is null then 'WARNING'
      when ic.data_type <> all(cs.allowed_types) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when ic.column_name is null then format('Ustun yo''q (rol: %s; kutilgan tur: %s)', cs.role_tag, array_to_string(cs.allowed_types, '|'))
      when ic.data_type <> all(cs.allowed_types) then format('Noto''g''ri tur: %s (kutilgan: %s)', ic.data_type, array_to_string(cs.allowed_types, '|'))
      else format('tur=%s; nullable=%s; default=%s', ic.data_type, ic.is_nullable, coalesce(ic.column_default, 'NULL'))
    end::text as details,
    case
      when ic.column_name is null and (cs.role_tag like 'PK%' or cs.role_tag like 'FK%')
        then 'Migratsiyadan OLDIN ushbu muhim PK/FK ustunni qo''lda qo''shib, real qiymat bilan to''ldiring.'
      when ic.column_name is null
        then 'Migratsiya ushbu ustunni xavfsiz (NULLABLE yoki tizim default bilan) qo''shadi.'
      when ic.data_type <> all(cs.allowed_types)
        then 'Ma''lumotni zaxiralab, ustun turini migratsiyadan oldin mos turga o''tkazing.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from col_spec cs
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = cs.tbl and c.relkind in ('r', 'p')
  left join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = cs.tbl and ic.column_name = cs.col
  where ic.column_name is null
     or ic.data_type <> all(cs.allowed_types)
),
r_extra_columns as (
  select
    2 as ord,
    '2_EXTRA_COLUMNS'::text as category,
    (ic.table_name || '.' || ic.column_name)::text as object_name,
    'WARNING'::text as status,
    format('Kutilmagan/eski ustun: tur=%s; nullable=%s; default=%s', ic.data_type, ic.is_nullable, coalesce(ic.column_default, 'NULL'))::text as details,
    'Eski ma''lumot boshqa nomli ustunda saqlanmaganini tekshiring (o''chirmang!).'::text as required_action
  from information_schema.columns ic
  join req_tables rt on rt.tbl = ic.table_name
  where ic.table_schema = 'public'
    and not exists (
      select 1 from col_spec cs where cs.tbl = ic.table_name and cs.col = ic.column_name
    )
),

-- ---------------------------------------------------------------------
-- 3. Mavjud jadval ustunlarining umumiy inventarizatsiyasi (har jadval 1 qator)
-- ---------------------------------------------------------------------
r_col_inventory as (
  select
    2 as ord,
    '2_COLUMN_INVENTORY'::text as category,
    ('public.' || c.relname)::text as object_name,
    'PASS'::text as status,
    (
      select string_agg(
        format(
          '%s:%s(%s%s)',
          a.attname,
          format_type(a.atttypid, a.atttypmod),
          case when a.attnotnull then 'NOT NULL' else 'NULL' end,
          case when ad.adbin is not null then ',def=' || pg_get_expr(ad.adbin, ad.adrelid) else '' end
        ),
        ', ' order by a.attnum
      )
      from pg_attribute a
      left join pg_attrdef ad on ad.adrelid = c.oid and ad.adnum = a.attnum
      where a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
    )::text as details,
    'Faqat ma''lumot uchun (ustunlar ro''yxati).'::text as required_action
  from req_tables rt
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
),

-- ---------------------------------------------------------------------
-- 4. Primary Key, Unique, Foreign Key, Check constraints va Indexes
-- ---------------------------------------------------------------------
r_pks as (
  select
    3 as ord,
    '3_PRIMARY_KEY'::text as category,
    ('public.' || rt.tbl)::text as object_name,
    case when exists (
      select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'
    ) then 'PASS' else 'FAIL' end::text as status,
    coalesce(
      (select string_agg(pg_get_constraintdef(con.oid), '; ')
       from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'),
      'Primary Key mavjud emas.'
    )::text as details,
    case when exists (
      select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'
    ) then 'O''zgartirish talab etilmaydi.'
    else 'Migratsiyadan OLDIN dublikat/NULL yo''qligini tekshirib Primary Key qo''shing.' end::text as required_action
  from req_tables rt
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
),
r_constraints as (
  select
    3 as ord,
    ('3_' || case con.contype when 'u' then 'UNIQUE' when 'f' then 'FOREIGN_KEY' when 'c' then 'CHECK' else 'CONSTRAINT' end)::text as category,
    (c.relname || '.' || con.conname)::text as object_name,
    case when con.convalidated then 'PASS' else 'WARNING' end::text as status,
    format('validated=%s; %s', con.convalidated, pg_get_constraintdef(con.oid))::text as details,
    case when con.convalidated then 'O''zgartirish talab etilmaydi.'
         else 'Constraint VALIDATE qilinmagan; ma''lumotlarni tekshirib qayta validatsiya qiling.' end::text as required_action
  from req_tables rt
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
  join pg_constraint con on con.conrelid = c.oid and con.contype in ('u', 'f', 'c')
),
r_indexes as (
  select
    3 as ord,
    '3_INDEXES'::text as category,
    (t.relname || '.' || ix.relname)::text as object_name,
    case when i.indisvalid then 'PASS' else 'FAIL' end::text as status,
    format('unique=%s; primary=%s; valid=%s; %s', i.indisunique, i.indisprimary, i.indisvalid, pg_get_indexdef(ix.oid))::text as details,
    case when i.indisvalid then 'O''zgartirish talab etilmaydi.'
         else 'Noto''g''ri (invalid) index: tekshirib qayta yarating.' end::text as required_action
  from req_tables rt
  join pg_namespace n on n.nspname = 'public'
  join pg_class t on t.relnamespace = n.oid and t.relname = rt.tbl and t.relkind in ('r', 'p')
  join pg_index i on i.indrelid = t.oid
  join pg_class ix on ix.oid = i.indexrelid
),
r_audio_idx as (
  select
    3 as ord,
    '3_REQUIRED_INDEX'::text as category,
    'audio_files.audio_files_level_title_unique'::text as object_name,
    case when to_regclass('public.audio_files_level_title_unique') is not null then 'PASS' else 'WARNING' end::text as status,
    case when to_regclass('public.audio_files_level_title_unique') is not null
         then 'Unique index mavjud.'
         else 'audio_files(level_code, lower(title_uz)) unique index hali yaratilmagan.' end::text as details,
    case when to_regclass('public.audio_files_level_title_unique') is not null
         then 'O''zgartirish talab etilmaydi.'
         else 'Dublikatlar bo''lmasa migratsiya uni avtomatik yaratadi.' end::text as required_action
  where to_regclass('public.audio_files') is not null
  union all
  select
    3 as ord,
    '3_REQUIRED_INDEX'::text as category,
    'certificates.certificates_active_user_level_unique'::text as object_name,
    case when to_regclass('public.certificates_active_user_level_unique') is not null then 'PASS' else 'WARNING' end::text as status,
    case when to_regclass('public.certificates_active_user_level_unique') is not null
         then 'Partial unique index mavjud (WHERE status = ''active'').'
         else 'certificates(user_id, level_code) WHERE status = ''active'' unique index hali yaratilmagan.' end::text as details,
    case when to_regclass('public.certificates_active_user_level_unique') is not null
         then 'O''zgartirish talab etilmaydi.'
         else 'Dublikat active sertifikat bo''lmasa migratsiya uni yaratadi.' end::text as required_action
  where to_regclass('public.certificates') is not null
),

-- ---------------------------------------------------------------------
-- 5. NULL va bo'sh qiymatlar tekshiruvi
-- ---------------------------------------------------------------------
null_spec(tbl, col, check_empty) as (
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
null_eval as (
  select
    ns.tbl, ns.col,
    (xpath('/table/row/n/text()', query_to_xml(format('select count(*)::bigint as n from public.%I where %I is null', ns.tbl, ns.col), false, false, '')))[1]::text::bigint as null_cnt,
    case when ns.check_empty then
      (xpath('/table/row/n/text()', query_to_xml(format('select count(*)::bigint as n from public.%I where %I is not null and btrim(%I::text) = ''''', ns.tbl, ns.col, ns.col), false, false, '')))[1]::text::bigint
    else 0 end as empty_cnt
  from null_spec ns
  join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = ns.tbl and ic.column_name = ns.col
),
r_nulls as (
  select
    4 as ord,
    '4_NULL_EMPTY'::text as category,
    (tbl || '.' || col)::text as object_name,
    'FAIL'::text as status,
    format('NULL=%s; bo''sh/probel=%s', null_cnt, empty_cnt)::text as details,
    'Fake default qo''ymasdan, ishonchli manba asosida qo''lda to''ldiring.'::text as required_action
  from null_eval
  where null_cnt > 0 or empty_cnt > 0
),

-- ---------------------------------------------------------------------
-- 6. Takroriy (dublikat) yozuvlar tekshiruvi
-- ---------------------------------------------------------------------
dup_spec(label, tbl, req_cols, sql_txt) as (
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
    ('lessons.(level_code,order_in_level)', 'lessons', array['level_code','order_in_level'],
     'select count(*)::bigint as n from (select 1 from public.lessons group by level_code::text, order_in_level::text having count(*) > 1) d'),
    ('vocabulary.id (PK)', 'vocabulary', array['id'],
     'select count(*)::bigint as n from (select 1 from public.vocabulary where id is not null group by id::text having count(*) > 1) d'),
    ('exercises.id (PK)', 'exercises', array['id'],
     'select count(*)::bigint as n from (select 1 from public.exercises where id is not null group by id::text having count(*) > 1) d'),
    ('audio_files.id (PK)', 'audio_files', array['id'],
     'select count(*)::bigint as n from (select 1 from public.audio_files where id is not null group by id::text having count(*) > 1) d'),
    ('audio_files.(level_code,lower(title_uz))', 'audio_files', array['level_code','title_uz'],
     'select count(*)::bigint as n from (select 1 from public.audio_files where title_uz is not null group by level_code::text, lower(title_uz::text) having count(*) > 1) d'),
    ('student_progress.(user_id,lesson_id)', 'student_progress', array['user_id','lesson_id'],
     'select count(*)::bigint as n from (select 1 from public.student_progress group by user_id::text, lesson_id::text having count(*) > 1) d'),
    ('student_vocabulary.(user_id,vocab_id)', 'student_vocabulary', array['user_id','vocab_id'],
     'select count(*)::bigint as n from (select 1 from public.student_vocabulary group by user_id::text, vocab_id::text having count(*) > 1) d'),
    ('student_achievements.(user_id,achievement_id)', 'student_achievements', array['user_id','achievement_id'],
     'select count(*)::bigint as n from (select 1 from public.student_achievements group by user_id::text, achievement_id::text having count(*) > 1) d'),
    ('exams.level_code (PK)', 'exams', array['level_code'],
     'select count(*)::bigint as n from (select 1 from public.exams where level_code is not null group by level_code::text having count(*) > 1) d'),
    ('exam_results.id (PK)', 'exam_results', array['id'],
     'select count(*)::bigint as n from (select 1 from public.exam_results where id is not null group by id::text having count(*) > 1) d'),
    ('achievements.id (PK)', 'achievements', array['id'],
     'select count(*)::bigint as n from (select 1 from public.achievements where id is not null group by id::text having count(*) > 1) d'),
    ('certificates.id (PK)', 'certificates', array['id'],
     'select count(*)::bigint as n from (select 1 from public.certificates where id is not null group by id::text having count(*) > 1) d'),
    ('certificates active(user_id,level_code)', 'certificates', array['user_id','level_code','status'],
     'select count(*)::bigint as n from (select 1 from public.certificates where status::text = ''active'' group by user_id::text, level_code::text having count(*) > 1) d')
),
dup_eval as (
  select
    ds.label,
    (xpath('/table/row/n/text()', query_to_xml(ds.sql_txt, false, false, '')))[1]::text::bigint as dup_groups
  from dup_spec ds
  where (
    select count(*) from information_schema.columns ic
    where ic.table_schema = 'public' and ic.table_name = ds.tbl and ic.column_name = any(ds.req_cols)
  ) = array_length(ds.req_cols, 1)
),
r_dups as (
  select
    5 as ord,
    '5_DUPLICATES'::text as category,
    label::text as object_name,
    'FAIL'::text as status,
    format('%s ta takroriy guruh topildi.', dup_groups)::text as details,
    'Talaba ma''lumotlarini o''chirmasdan, dublikatlarni qo''lda ajrating/birlashtiring.'::text as required_action
  from dup_eval
  where dup_groups > 0
),

-- ---------------------------------------------------------------------
-- 7. Orphan (bog'lanishi uzilgan) Foreign Key yozuvlar
-- ---------------------------------------------------------------------
fk_spec(label, child_tbl, child_col, parent_schema, parent_tbl, parent_col, allow_null) as (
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
fk_eval as (
  select
    f.label,
    (xpath(
      '/table/row/n/text()',
      query_to_xml(
        format(
          'select count(*)::bigint as n from public.%I ch where %s not exists (select 1 from %I.%I pr where pr.%I::text = ch.%I::text)',
          f.child_tbl,
          case when f.allow_null then format('ch.%I is not null and ', f.child_col) else '' end,
          f.parent_schema, f.parent_tbl, f.parent_col, f.child_col
        ),
        false, false, ''
      )
    ))[1]::text::bigint as orphan_cnt
  from fk_spec f
  where exists (
    select 1 from information_schema.columns ic
    where ic.table_schema = 'public' and ic.table_name = f.child_tbl and ic.column_name = f.child_col
  ) and exists (
    select 1 from information_schema.columns ic
    where ic.table_schema = f.parent_schema and ic.table_name = f.parent_tbl and ic.column_name = f.parent_col
  )
),
r_orphans as (
  select
    6 as ord,
    '6_ORPHAN_FK'::text as category,
    label::text as object_name,
    'FAIL'::text as status,
    format('%s ta orphan yozuv topildi.', orphan_cnt)::text as details,
    'Migratsiyadan oldin uzilgan bog''lanishlarni tiklang yoki arxiv jadvalga ko''chiring.'::text as required_action
  from fk_eval
  where orphan_cnt > 0
),

-- ---------------------------------------------------------------------
-- 8. Mavjud RLS policylar (public)
-- ---------------------------------------------------------------------
r_policies as (
  select
    7 as ord,
    '7_PUBLIC_POLICY'::text as category,
    (p.tablename || ' :: ' || p.policyname)::text as object_name,
    case
      when p.tablename = 'profiles' and (
        coalesce(p.qual, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
        or coalesce(p.with_check, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
      ) then 'FAIL'
      when p.tablename in ('exercises', 'exams') and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'FAIL'
      when p.tablename = 'certificates' and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    format(
      'cmd=%s; roles=%s; USING=%s; WITH CHECK=%s',
      p.cmd, array_to_string(p.roles, ','), coalesce(p.qual, 'NONE'), coalesce(p.with_check, 'NONE')
    )::text as details,
    case
      when p.tablename = 'profiles' and (
        coalesce(p.qual, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
        or coalesce(p.with_check, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
      ) then 'Self-referencing recursion xavfi: auth.uid() bilan almashtirish zarur.'
      when p.tablename in ('exercises', 'exams') and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'Javob kalitlari ochiq: migratsiya faqat admin/service_role ga cheklaydi.'
      when p.tablename = 'certificates' and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'Sertifikatlar ommaga ochiq: migratsiya egasi/admin bilan cheklaydi.'
      else 'Migratsiya tekshiruvidan o''tadi.'
    end::text as required_action
  from pg_policies p
  where p.schemaname = 'public'
),

-- ---------------------------------------------------------------------
-- 9. Table-level va column-level privileges
-- ---------------------------------------------------------------------
r_table_privs as (
  select
    8 as ord,
    '8_TABLE_PRIVILEGE'::text as category,
    ('public.' || rt.tbl || ' (' || rl.role_name || ')')::text as object_name,
    case
      when rt.tbl in ('exercises', 'exams') and rl.role_name in ('anon', 'authenticated')
           and has_table_privilege(rl.role_name, c.oid, 'SELECT') then 'FAIL'
      when rl.role_name = 'anon' and rt.is_sensitive
           and has_table_privilege('anon', c.oid, 'SELECT') then 'FAIL'
      when rl.role_name = 'service_role'
           and not (has_table_privilege('service_role', c.oid, 'SELECT')
                    and has_table_privilege('service_role', c.oid, 'INSERT')
                    and has_table_privilege('service_role', c.oid, 'UPDATE')
                    and has_table_privilege('service_role', c.oid, 'DELETE')) then 'WARNING'
      when rl.role_name in ('anon', 'authenticated')
           and (has_table_privilege(rl.role_name, c.oid, 'INSERT')
                or has_table_privilege(rl.role_name, c.oid, 'UPDATE')
                or has_table_privilege(rl.role_name, c.oid, 'DELETE')) then 'WARNING'
      else 'PASS'
    end::text as status,
    format(
      'SELECT=%s; INSERT=%s; UPDATE=%s; DELETE=%s',
      has_table_privilege(rl.role_name, c.oid, 'SELECT'),
      has_table_privilege(rl.role_name, c.oid, 'INSERT'),
      has_table_privilege(rl.role_name, c.oid, 'UPDATE'),
      has_table_privilege(rl.role_name, c.oid, 'DELETE')
    )::text as details,
    case
      when rt.tbl in ('exercises', 'exams') and rl.role_name in ('anon', 'authenticated')
           and has_table_privilege(rl.role_name, c.oid, 'SELECT')
        then 'Migratsiya exercises/exams dan anon va authenticated huquqlarini REVOKE qiladi.'
      when rl.role_name = 'anon' and rt.is_sensitive
           and has_table_privilege('anon', c.oid, 'SELECT')
        then 'Migratsiya anon SELECT huquqini REVOKE qiladi.'
      when rl.role_name = 'service_role'
           and not (has_table_privilege('service_role', c.oid, 'SELECT')
                    and has_table_privilege('service_role', c.oid, 'INSERT')
                    and has_table_privilege('service_role', c.oid, 'UPDATE')
                    and has_table_privilege('service_role', c.oid, 'DELETE'))
        then 'Migratsiya service_role ga to''liq CRUD huquqlarini beradi.'
      when rl.role_name in ('anon', 'authenticated')
           and (has_table_privilege(rl.role_name, c.oid, 'INSERT')
                or has_table_privilege(rl.role_name, c.oid, 'UPDATE')
                or has_table_privilege(rl.role_name, c.oid, 'DELETE'))
        then 'Migratsiya REVOKE ALL qilib, faqat minimal GRANT beradi.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from req_tables rt
  join pg_namespace n on n.nspname = 'public'
  join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
  cross join (values ('anon'), ('authenticated'), ('service_role')) as rl(role_name)
  where exists (select 1 from pg_roles pr where pr.rolname = rl.role_name)
),
r_profile_col_privs as (
  select
    8 as ord,
    '8_COLUMN_PRIVILEGE'::text as category,
    ('profiles.' || ic.column_name)::text as object_name,
    case
      when ic.column_name not in ('full_name', 'current_level')
           and has_column_privilege('authenticated', 'public.profiles', ic.column_name, 'UPDATE')
        then 'FAIL'
      else 'PASS'
    end::text as status,
    format(
      'authenticated UPDATE=%s; anon UPDATE=%s',
      has_column_privilege('authenticated', 'public.profiles', ic.column_name, 'UPDATE'),
      has_column_privilege('anon', 'public.profiles', ic.column_name, 'UPDATE')
    )::text as details,
    case
      when ic.column_name not in ('full_name', 'current_level')
           and has_column_privilege('authenticated', 'public.profiles', ic.column_name, 'UPDATE')
        then 'Migratsiya UPDATE huquqini faqat full_name va current_level ga cheklaydi.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from information_schema.columns ic
  where ic.table_schema = 'public' and ic.table_name = 'profiles'
  union all
  select
    8 as ord,
    '8_COLUMN_PRIVILEGE'::text as category,
    'lessons.listening_question'::text as object_name,
    case
      when has_column_privilege('anon', 'public.lessons', 'listening_question', 'SELECT')
        or has_column_privilege('authenticated', 'public.lessons', 'listening_question', 'SELECT')
        then 'WARNING'
      else 'PASS'
    end::text as status,
    format(
      'anon SELECT=%s; authenticated SELECT=%s',
      has_column_privilege('anon', 'public.lessons', 'listening_question', 'SELECT'),
      has_column_privilege('authenticated', 'public.lessons', 'listening_question', 'SELECT')
    )::text as details,
    case
      when has_column_privilege('anon', 'public.lessons', 'listening_question', 'SELECT')
        or has_column_privilege('authenticated', 'public.lessons', 'listening_question', 'SELECT')
        then 'Migratsiya listening_question (correctIndex) ustunini anon/authenticated dan yopadi.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  where exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'lessons' and column_name = 'listening_question'
  )
),

-- ---------------------------------------------------------------------
-- 10. Storage bucketlar va storage.objects policylari
-- ---------------------------------------------------------------------
r_buckets as (
  select
    9 as ord,
    '9_STORAGE_BUCKET'::text as category,
    ('bucket:' || coalesce(tb.bucket_id, b.id))::text as object_name,
    case
      when tb.bucket_id is not null and b.id is null then 'WARNING'
      when tb.bucket_id is not null and b.public is distinct from tb.expected_public then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when tb.bucket_id is not null and b.id is null
        then format('Target bucket yo''q (kutilgan public=%s).', tb.expected_public)
      when tb.bucket_id is not null
        then format('mavjud=true; public=%s (kutilgan=%s)', b.public, tb.expected_public)
      else format('Boshqa bucket: public=%s (tegilmaydi)', b.public)
    end::text as details,
    case
      when tb.bucket_id is not null and b.id is null
        then 'Migratsiya ushbu bucketni kerakli public sozlamasi bilan yaratadi.'
      when tb.bucket_id is not null and b.public is distinct from tb.expected_public
        then 'Migratsiya public qiymatini xavfsiz holatga o''zgartiradi (certificates=false).'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from (values ('lesson-images', true), ('lesson-audio', true), ('certificates', false)) as tb(bucket_id, expected_public)
  full outer join storage.buckets b on b.id = tb.bucket_id
),
r_storage_policies as (
  select
    9 as ord,
    '9_STORAGE_RLS'::text as category,
    'storage.objects'::text as object_name,
    case when coalesce(c.relrowsecurity, false) then 'PASS' else 'FAIL' end::text as status,
    format('RLS=%s', case when coalesce(c.relrowsecurity, false) then 'ON' else 'OFF' end)::text as details,
    case when coalesce(c.relrowsecurity, false)
         then 'O''zgartirish talab etilmaydi.'
         else 'storage.objects da RLS o''chirilgan — Supabase Dashboard orqali tekshiring.' end::text as required_action
  from pg_namespace n
  join pg_class c on c.relnamespace = n.oid and c.relname = 'objects'
  where n.nspname = 'storage'
  union all
  select
    9 as ord,
    '9_STORAGE_POLICY'::text as category,
    ('storage.objects :: ' || p.policyname)::text as object_name,
    case
      when coalesce(p.qual, '') not ilike '%bucket_id%'
       and coalesce(p.with_check, '') not ilike '%bucket_id%' then 'FAIL'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'bucket_id\s*(<>|!=)' then 'FAIL'
      when (
        coalesce(p.qual, '') ~* '''(lesson-images|lesson-audio|certificates)'''
        or coalesce(p.with_check, '') ~* '''(lesson-images|lesson-audio|certificates)'''
      ) and (
        regexp_replace(
          coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
          '''(lesson-images|lesson-audio|certificates)''', '', 'gi'
        ) ~* 'bucket_id\s*(=|like|ilike)\s*''[^'']+'''
        or exists (
          select 1
          from regexp_matches(
            coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
            'bucket_id\s*=\s*any\s*\(\s*array\[([^\]]+)\]', 'gi'
          ) as arr(body)
          where regexp_replace(arr.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi') ~* '''[^'']+'''
        )
        or exists (
          select 1
          from regexp_matches(
            coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
            'bucket_id\s+in\s*\(([^)]+)\)', 'gi'
          ) as inl(body)
          where regexp_replace(inl.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi') ~* '''[^'']+'''
        )
      ) then 'FAIL'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* '''certificates'''
       and (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) !~* 'is_admin' then 'WARNING'
      else 'PASS'
    end::text as status,
    format(
      'cmd=%s; roles=%s; USING=%s; WITH CHECK=%s',
      p.cmd, array_to_string(p.roles, ','), coalesce(p.qual, 'NONE'), coalesce(p.with_check, 'NONE')
    )::text as details,
    case
      when coalesce(p.qual, '') not ilike '%bucket_id%'
       and coalesce(p.with_check, '') not ilike '%bucket_id%'
        then 'BLOKER: bucket_id filtri yo''q. Migratsiya to''xtaydi — boshqa bucketlarga zarar bermay qo''lda cheklang.'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'bucket_id\s*(<>|!=)'
        then 'BLOKER: Negativ bucket_id filtri. Migratsiya to''xtaydi — qo''lda alohida siyosatlarga ajrating.'
      when (
        coalesce(p.qual, '') ~* '''(lesson-images|lesson-audio|certificates)'''
        or coalesce(p.with_check, '') ~* '''(lesson-images|lesson-audio|certificates)'''
      ) and (
        regexp_replace(
          coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
          '''(lesson-images|lesson-audio|certificates)''', '', 'gi'
        ) ~* 'bucket_id\s*(=|like|ilike)\s*''[^'']+'''
        or exists (
          select 1
          from regexp_matches(
            coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
            'bucket_id\s*=\s*any\s*\(\s*array\[([^\]]+)\]', 'gi'
          ) as arr(body)
          where regexp_replace(arr.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi') ~* '''[^'']+'''
        )
        or exists (
          select 1
          from regexp_matches(
            coalesce(p.qual, '') || ' ' || coalesce(p.with_check, ''),
            'bucket_id\s+in\s*\(([^)]+)\)', 'gi'
          ) as inl(body)
          where regexp_replace(inl.body[1], '''(lesson-images|lesson-audio|certificates)''', '', 'gi') ~* '''[^'']+'''
        )
      ) then 'BLOKER: Boshqa bucket bilan umumiy (shared) siyosat. Migratsiya to''xtaydi — qo''lda ajrating.'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* '''certificates'''
       and (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) !~* 'is_admin'
        then 'Migratsiya ushbu eski certificates siyosatini admin-only bilan almashtiradi.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from pg_policies p
  where p.schemaname = 'storage' and p.tablename = 'objects'
),

-- ---------------------------------------------------------------------
-- 11. is_admin(), security-definer funksiyalar va triggerlar
-- ---------------------------------------------------------------------
req_funcs(fn_name) as (
  values
    ('is_admin'),
    ('protect_profile_fields'),
    ('enforce_student_role_on_insert'),
    ('set_user_role'),
    ('award_xp_atomic')
),
r_funcs as (
  select
    10 as ord,
    '10_SECURITY_FUNC'::text as category,
    ('public.' || coalesce(rf.fn_name, p.proname))::text as object_name,
    case
      when p.oid is null then 'WARNING'
      when p.prosecdef and (p.proconfig is null or not exists (
        select 1 from unnest(p.proconfig) cfg where cfg ilike 'search_path=%'
      )) then 'FAIL'
      when p.proname in ('is_admin', 'set_user_role') and (
        has_function_privilege('public', p.oid, 'EXECUTE')
        or (exists (select 1 from pg_roles where rolname = 'anon') and has_function_privilege('anon', p.oid, 'EXECUTE'))
      ) then 'FAIL'
      when p.proname = 'award_xp_atomic' and (
        has_function_privilege('public', p.oid, 'EXECUTE')
        or (exists (select 1 from pg_roles where rolname = 'anon') and has_function_privilege('anon', p.oid, 'EXECUTE'))
        or (exists (select 1 from pg_roles where rolname = 'authenticated') and has_function_privilege('authenticated', p.oid, 'EXECUTE'))
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when p.oid is null then 'Funksiya hali yaratilmagan.'
      else format(
        'args=(%s); secdef=%s; config=%s; public_exec=%s; anon_exec=%s; auth_exec=%s; service_exec=%s',
        pg_get_function_identity_arguments(p.oid),
        p.prosecdef,
        coalesce(array_to_string(p.proconfig, ', '), 'NONE'),
        has_function_privilege('public', p.oid, 'EXECUTE'),
        case when exists (select 1 from pg_roles where rolname = 'anon') then has_function_privilege('anon', p.oid, 'EXECUTE')::text else 'n/a' end,
        case when exists (select 1 from pg_roles where rolname = 'authenticated') then has_function_privilege('authenticated', p.oid, 'EXECUTE')::text else 'n/a' end,
        case when exists (select 1 from pg_roles where rolname = 'service_role') then has_function_privilege('service_role', p.oid, 'EXECUTE')::text else 'n/a' end
      )
    end::text as details,
    case
      when p.oid is null then 'Migratsiya ushbu himoya funksiyasini yaratadi.'
      when p.prosecdef and (p.proconfig is null or not exists (
        select 1 from unnest(p.proconfig) cfg where cfg ilike 'search_path=%'
      )) then 'search_path belgilanmagan: migratsiya public, pg_catalog qilib qattiqlaydi.'
      when p.proname in ('is_admin', 'set_user_role') and (
        has_function_privilege('public', p.oid, 'EXECUTE')
        or (exists (select 1 from pg_roles where rolname = 'anon') and has_function_privilege('anon', p.oid, 'EXECUTE'))
      ) then 'Migratsiya public/anon EXECUTE huquqini REVOKE qiladi.'
      when p.proname = 'award_xp_atomic' and (
        has_function_privilege('public', p.oid, 'EXECUTE')
        or (exists (select 1 from pg_roles where rolname = 'anon') and has_function_privilege('anon', p.oid, 'EXECUTE'))
        or (exists (select 1 from pg_roles where rolname = 'authenticated') and has_function_privilege('authenticated', p.oid, 'EXECUTE'))
      ) then 'Migratsiya award_xp_atomic ni faqat service_role ga cheklaydi.'
      else 'O''zgartirish talab etilmaydi.'
    end::text as required_action
  from req_funcs rf
  full outer join (
    select p.*
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and (p.proname in ('is_admin','protect_profile_fields','enforce_student_role_on_insert','set_user_role','award_xp_atomic','handle_new_user') or p.prosecdef = true)
  ) p on p.proname = rf.fn_name
),
r_triggers as (
  select
    10 as ord,
    '10_TRIGGER'::text as category,
    (n.nspname || '.' || c.relname || ' :: ' || t.tgname)::text as object_name,
    case when t.tgenabled = 'D' then 'WARNING' else 'PASS' end::text as status,
    format('enabled=%s; %s', t.tgenabled, pg_get_triggerdef(t.oid))::text as details,
    case when t.tgenabled = 'D' then 'Trigger o''chirilgan (disabled) — tekshiring.'
         else 'O''zgartirish talab etilmaydi.' end::text as required_action
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  where not t.tgisinternal
    and n.nspname in ('public', 'auth')
    and (
      c.relname in ('profiles','users','exercises','exams','exam_results','certificates','student_progress','student_vocabulary','student_achievements')
      or t.tgname ilike '%profile%' or t.tgname ilike '%role%' or t.tgname ilike '%admin%'
    )
),

-- ---------------------------------------------------------------------
-- Barcha natijalarni birlashtirish + yakuniy xulosa qatori
-- ---------------------------------------------------------------------
all_rows as (
  select * from r_tables
  union all select * from r_columns
  union all select * from r_extra_columns
  union all select * from r_col_inventory
  union all select * from r_pks
  union all select * from r_constraints
  union all select * from r_indexes
  union all select * from r_audio_idx
  union all select * from r_nulls
  union all select * from r_dups
  union all select * from r_orphans
  union all select * from r_policies
  union all select * from r_table_privs
  union all select * from r_profile_col_privs
  union all select * from r_buckets
  union all select * from r_storage_policies
  union all select * from r_funcs
  union all select * from r_triggers
),
summary_row as (
  select
    0 as ord,
    '0_SUMMARY'::text as category,
    'UMUMIY_XULOSA'::text as object_name,
    case
      when count(*) filter (where status = 'FAIL') > 0 then 'FAIL'
      when count(*) filter (where status = 'WARNING') > 0 then 'WARNING'
      else 'PASS'
    end::text as status,
    format(
      'PASS=%s; WARNING=%s; FAIL=%s',
      count(*) filter (where status = 'PASS'),
      count(*) filter (where status = 'WARNING'),
      count(*) filter (where status = 'FAIL')
    )::text as details,
    case
      when (select count(*) from r_tables where details = 'Jadval mavjud emas.') = 13
        then 'YANGI BAZA (0/13 jadval): supabase_final_migration.sql bajarish kerak (Storage FAIL bo''lmasa).'
      when count(*) filter (where status = 'FAIL') > 0
        then 'FAIL qatorlarni avval ko''rib chiqing va zarur qo''lda tuzatishlarni bajaring.'
      when count(*) filter (where status = 'WARNING') > 0
        then 'Jiddiy bloker yo''q: WARNING bandlarni tekshirib, migratsiyaga tayyorlang.'
      else 'Baza to''liq mos va xavfsiz holatda.'
    end::text as required_action
  from all_rows
)
select category, object_name, status, details, required_action
from (
  select * from summary_row
  union all
  select * from all_rows
) final_report
order by
  case when category = '0_SUMMARY' then 0
       when status = 'FAIL' then 1
       when status = 'WARNING' then 2
       else 3 end,
  ord,
  category,
  object_name;
