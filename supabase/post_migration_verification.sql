-- =====================================================================
-- TÜRKÇE AKADEMİ — YAKUNIY READ-ONLY POST-MIGRATION VERIFICATION SKRIPTI
-- File: /supabase/post_migration_verification.sql
--
-- Qachon ishga tushiriladi: /supabase/supabase_final_migration.sql dan KEYIN.
-- Kafolatlar:
--   * 100% READ-ONLY: faqat 1 ta WITH ... SELECT so'rovi.
--   * CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, TRUNCATE, GRANT, REVOKE,
--     NOTIFY, DO bloklari yoki vaqtinchalik jadvallar YO'Q.
--   * Yetishmayotgan jadval, ustun, rol, funksiya, trigger yoki Storage
--     obyektida ham xatosiz ishlaydi va aniq FAIL/WARNING qaytaradi.
--   * Bitta jadval ko'rinishida 0_SUMMARY va har bir tekshiruv uchun
--     PASS / WARNING / FAIL natijasini o'zbek tilida ko'rsatadi.
--   * Qayta-qayta ishga tushirish xavfsiz.
-- =====================================================================

with
-- ---------------------------------------------------------------------
-- 1. 13 ta jadval mavjudligi, RLS=ON va xavfsiz qator soni
-- ---------------------------------------------------------------------
req_tables(tbl, is_sensitive, is_answer_table) as (
  values
    ('profiles', true, false),
    ('levels', false, false),
    ('lessons', false, false),
    ('vocabulary', false, false),
    ('exercises', true, true),
    ('audio_files', false, false),
    ('student_progress', true, false),
    ('student_vocabulary', true, false),
    ('exams', true, true),
    ('exam_results', true, false),
    ('achievements', false, false),
    ('student_achievements', true, false),
    ('certificates', true, false)
),
r_tables as (
  select
    1 as ord,
    '1_TABLES_RLS'::text as category,
    ('public.' || rt.tbl)::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when not c.relrowsecurity then 'FAIL'
      when not has_table_privilege(current_user, c.oid, 'SELECT') then 'WARNING'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'Jadval mavjud emas.'
      when not has_table_privilege(current_user, c.oid, 'SELECT') then
        format(
          'Jadval mavjud; RLS=%s; row_count=tekshirilmadi (joriy rolda SELECT huquqi yo''q).',
          case when c.relrowsecurity then 'ON' else 'OFF' end
        )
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
      when c.oid is null then 'supabase_final_migration.sql to''liq bajarilmagan — jadvalni yarating yoki tiklang.'
      when not c.relrowsecurity then 'Ushbu jadvalda RLS ni yoqish shart (ENABLE ROW LEVEL SECURITY).'
      when not has_table_privilege(current_user, c.oid, 'SELECT')
        then 'Qator sonini ko''rish uchun skriptni postgres/supabase_admin rolida ishga tushiring.'
      else 'OK — qator sonini pre-flight diagnostic_report.sql natijasi bilan solishtiring.'
    end::text as required_action
  from req_tables rt
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
),

-- ---------------------------------------------------------------------
-- 2. Barcha majburiy ustunlar va ularning turlari
-- ---------------------------------------------------------------------
col_spec(tbl, col, allowed_types) as (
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
    ('levels','title_tr',array['text','character varying']),
    ('levels','title_uz',array['text','character varying']),
    ('levels','description_uz',array['text','character varying']),
    ('levels','exam_pass_score',array['integer','smallint','bigint']),
    ('lessons','id',array['text','character varying']),
    ('lessons','level_code',array['text','character varying']),
    ('lessons','order_in_level',array['integer','smallint','bigint']),
    ('lessons','global_order',array['integer','smallint','bigint']),
    ('lessons','category_uz',array['text','character varying']),
    ('lessons','duration_minutes',array['integer','smallint','bigint']),
    ('lessons','title_tr',array['text','character varying']),
    ('lessons','title_uz',array['text','character varying']),
    ('lessons','summary_uz',array['text','character varying']),
    ('lessons','grammar_title_uz',array['text','character varying']),
    ('lessons','grammar_explanation_uz',array['text','character varying']),
    ('lessons','grammar_examples',array['jsonb','json']),
    ('lessons','dialogue',array['jsonb','json']),
    ('lessons','listening_script_tr',array['text','character varying']),
    ('lessons','listening_translation_uz',array['text','character varying']),
    ('lessons','listening_question',array['jsonb','json']),
    ('lessons','image_url',array['text','character varying']),
    ('lessons','updated_at',array['timestamp with time zone','timestamp without time zone']),
    ('vocabulary','id',array['text','character varying']),
    ('vocabulary','lesson_id',array['text','character varying']),
    ('vocabulary','word_tr',array['text','character varying']),
    ('vocabulary','pronunciation_uz',array['text','character varying']),
    ('vocabulary','meaning_uz',array['text','character varying']),
    ('vocabulary','example_tr',array['text','character varying']),
    ('vocabulary','example_uz',array['text','character varying']),
    ('exercises','id',array['text','character varying']),
    ('exercises','lesson_id',array['text','character varying']),
    ('exercises','type',array['text','character varying']),
    ('exercises','prompt_uz',array['text','character varying']),
    ('exercises','sentence_tr',array['text','character varying']),
    ('exercises','options',array['jsonb','json']),
    ('exercises','correct_answer',array['text','character varying']),
    ('exercises','explanation_uz',array['text','character varying']),
    ('audio_files','id',array['uuid']),
    ('audio_files','lesson_id',array['text','character varying']),
    ('audio_files','level_code',array['text','character varying']),
    ('audio_files','title_uz',array['text','character varying']),
    ('audio_files','transcript_tr',array['text','character varying']),
    ('audio_files','translation_uz',array['text','character varying']),
    ('audio_files','storage_path',array['text','character varying']),
    ('audio_files','duration_label',array['text','character varying']),
    ('audio_files','created_at',array['timestamp with time zone','timestamp without time zone']),
    ('student_progress','user_id',array['uuid']),
    ('student_progress','lesson_id',array['text','character varying']),
    ('student_progress','completed',array['boolean']),
    ('student_progress','exercise_score',array['integer','smallint','bigint']),
    ('student_progress','completed_at',array['timestamp with time zone','timestamp without time zone']),
    ('student_vocabulary','user_id',array['uuid']),
    ('student_vocabulary','vocab_id',array['text','character varying']),
    ('student_vocabulary','xp_awarded',array['boolean']),
    ('student_vocabulary','mastered_at',array['timestamp with time zone','timestamp without time zone']),
    ('exams','level_code',array['text','character varying']),
    ('exams','title_uz',array['text','character varying']),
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
    ('exam_results','submitted_at',array['timestamp with time zone','timestamp without time zone']),
    ('achievements','id',array['text','character varying']),
    ('achievements','title_uz',array['text','character varying']),
    ('achievements','description_uz',array['text','character varying']),
    ('achievements','xp_reward',array['integer','smallint','bigint']),
    ('student_achievements','user_id',array['uuid']),
    ('student_achievements','achievement_id',array['text','character varying']),
    ('student_achievements','unlocked_at',array['timestamp with time zone','timestamp without time zone']),
    ('certificates','id',array['text','character varying']),
    ('certificates','user_id',array['uuid']),
    ('certificates','student_name',array['text','character varying']),
    ('certificates','level_code',array['text','character varying']),
    ('certificates','title_uz',array['text','character varying']),
    ('certificates','score',array['integer','smallint','bigint']),
    ('certificates','issued_at',array['timestamp with time zone','timestamp without time zone']),
    ('certificates','signature_hash',array['text','character varying']),
    ('certificates','status',array['text','character varying']),
    ('certificates','storage_path',array['text','character varying'])
),
r_missing_cols as (
  select
    2 as ord,
    '2_COLUMNS_TYPES'::text as category,
    (cs.tbl || '.' || cs.col)::text as object_name,
    'FAIL'::text as status,
    case
      when c.oid is null then format('Jadval mavjud emas (public.%s).', cs.tbl)
      when ic.column_name is null then format('Ustun topilmadi (kutilgan tur: %s).', array_to_string(cs.allowed_types, '|'))
      else format('Noto''g''ri tur: %s (kutilgan: %s).', ic.data_type, array_to_string(cs.allowed_types, '|'))
    end::text as details,
    'supabase_final_migration.sql natijasini tekshiring va yetishmayotgan/mos bo''lmagan ustunni tuzating.'::text as required_action
  from col_spec cs
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = cs.tbl and c.relkind in ('r', 'p')
  left join information_schema.columns ic
    on ic.table_schema = 'public' and ic.table_name = cs.tbl and ic.column_name = cs.col
  where c.oid is null
     or ic.column_name is null
     or ic.data_type <> all(cs.allowed_types)
),
r_cols_ok as (
  select
    2 as ord,
    '2_COLUMNS_TYPES'::text as category,
    'ALL_REQUIRED_COLUMNS'::text as object_name,
    case when (select count(*) from r_missing_cols) = 0 then 'PASS' else 'FAIL' end::text as status,
    format('Kutilgan=%s; muammoli=%s', (select count(*) from col_spec), (select count(*) from r_missing_cols))::text as details,
    case when (select count(*) from r_missing_cols) = 0
         then 'Barcha majburiy ustunlar va turlar mavjud.'
         else 'Yuqoridagi FAIL ustunlarni ko''rib chiqing.' end::text as required_action
),

-- ---------------------------------------------------------------------
-- 3. PK, UNIQUE, FK, CHECK constraintlar (faqat loyiha talab qiladiganlar)
-- ---------------------------------------------------------------------
r_pks as (
  select
    3 as ord,
    '3_PRIMARY_KEY'::text as category,
    ('public.' || rt.tbl)::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when not exists (
        select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p' and con.convalidated
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'Jadval mavjud emas — Primary Key tekshirib bo''lmadi.'
      else coalesce(
        (select string_agg(pg_get_constraintdef(con.oid) || format(' (validated=%s)', con.convalidated), '; ')
         from pg_constraint con where con.conrelid = c.oid and con.contype = 'p'),
        'Primary Key mavjud emas.'
      )
    end::text as details,
    case
      when c.oid is null then 'Avval jadvalni yarating yoki tiklang.'
      when not exists (
        select 1 from pg_constraint con where con.conrelid = c.oid and con.contype = 'p' and con.convalidated
      ) then 'Primary Key qo''shing va validate qiling.'
      else 'OK.'
    end::text as required_action
  from req_tables rt
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
),
req_uniques(tbl, cols) as (
  values
    ('profiles', array['email']),
    ('levels', array['order_index']),
    ('lessons', array['global_order']),
    ('lessons', array['level_code', 'order_in_level'])
),
r_uniques as (
  select
    3 as ord,
    '3_UNIQUE'::text as category,
    (ru.tbl || '(' || array_to_string(ru.cols, ',') || ')')::text as object_name,
    case
      when r.oid is null then 'FAIL'
      when not exists (
        select 1
        from pg_constraint con
        where con.conrelid = r.oid
          and con.contype = 'u'
          and con.convalidated
          and (
            select array_agg(a.attname::text order by k.ord)
            from unnest(con.conkey) with ordinality as k(attnum, ord)
            join pg_attribute a on a.attrelid = r.oid and a.attnum = k.attnum
          ) = ru.cols
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when r.oid is null then format('Jadval mavjud emas (public.%s).', ru.tbl)
      else coalesce(
        (select string_agg(con.conname || format(' (validated=%s)', con.convalidated), '; ')
         from pg_constraint con
         where con.conrelid = r.oid
           and con.contype = 'u'
           and (
             select array_agg(a.attname::text order by k.ord)
             from unnest(con.conkey) with ordinality as k(attnum, ord)
             join pg_attribute a on a.attrelid = r.oid and a.attnum = k.attnum
           ) = ru.cols),
        'UNIQUE constraint topilmadi.'
      )
    end::text as details,
    case
      when r.oid is null then 'Avval jadvalni yarating.'
      when not exists (
        select 1
        from pg_constraint con
        where con.conrelid = r.oid
          and con.contype = 'u'
          and con.convalidated
          and (
            select array_agg(a.attname::text order by k.ord)
            from unnest(con.conkey) with ordinality as k(attnum, ord)
            join pg_attribute a on a.attrelid = r.oid and a.attnum = k.attnum
          ) = ru.cols
      ) then 'supabase_final_migration.sql 3.1-bo''limini tekshiring (UNIQUE va VALIDATED).'
      else 'OK.'
    end::text as required_action
  from req_uniques ru
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class r on r.relnamespace = n.oid and r.relname = ru.tbl and r.relkind in ('r', 'p')
),
req_fks(tbl, col, ref_schema, ref_tbl) as (
  values
    ('profiles', 'id', 'auth', 'users'),
    ('lessons', 'level_code', 'public', 'levels'),
    ('vocabulary', 'lesson_id', 'public', 'lessons'),
    ('exercises', 'lesson_id', 'public', 'lessons'),
    ('audio_files', 'lesson_id', 'public', 'lessons'),
    ('audio_files', 'level_code', 'public', 'levels'),
    ('student_progress', 'user_id', 'public', 'profiles'),
    ('student_progress', 'lesson_id', 'public', 'lessons'),
    ('student_vocabulary', 'user_id', 'public', 'profiles'),
    ('student_vocabulary', 'vocab_id', 'public', 'vocabulary'),
    ('exams', 'level_code', 'public', 'levels'),
    ('exam_results', 'user_id', 'public', 'profiles'),
    ('exam_results', 'level_code', 'public', 'levels'),
    ('student_achievements', 'user_id', 'public', 'profiles'),
    ('student_achievements', 'achievement_id', 'public', 'achievements'),
    ('certificates', 'user_id', 'public', 'profiles')
),
r_fks as (
  select
    3 as ord,
    '3_FOREIGN_KEY'::text as category,
    (rf.tbl || '.' || rf.col || ' -> ' || rf.ref_schema || '.' || rf.ref_tbl)::text as object_name,
    case
      when r.oid is null then 'FAIL'
      when not exists (
        select 1
        from pg_constraint con
        join pg_class rr on rr.oid = con.confrelid
        join pg_namespace rn on rn.oid = rr.relnamespace
        join pg_attribute a on a.attrelid = r.oid and a.attnum = con.conkey[1]
        where con.conrelid = r.oid
          and con.contype = 'f'
          and con.convalidated
          and array_length(con.conkey, 1) = 1
          and a.attname::text = rf.col
          and rn.nspname = rf.ref_schema
          and rr.relname = rf.ref_tbl
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when r.oid is null then format('Jadval mavjud emas (public.%s).', rf.tbl)
      else coalesce(
        (select string_agg(con.conname || format(' (validated=%s)', con.convalidated), '; ')
         from pg_constraint con
         join pg_class rr on rr.oid = con.confrelid
         join pg_namespace rn on rn.oid = rr.relnamespace
         join pg_attribute a on a.attrelid = r.oid and a.attnum = con.conkey[1]
         where con.conrelid = r.oid
           and con.contype = 'f'
           and array_length(con.conkey, 1) = 1
           and a.attname::text = rf.col
           and rn.nspname = rf.ref_schema
           and rr.relname = rf.ref_tbl),
        'FOREIGN KEY topilmadi.'
      )
    end::text as details,
    case
      when r.oid is null then 'Avval jadvalni yarating.'
      when not exists (
        select 1
        from pg_constraint con
        join pg_class rr on rr.oid = con.confrelid
        join pg_namespace rn on rn.oid = rr.relnamespace
        join pg_attribute a on a.attrelid = r.oid and a.attnum = con.conkey[1]
        where con.conrelid = r.oid
          and con.contype = 'f'
          and con.convalidated
          and array_length(con.conkey, 1) = 1
          and a.attname::text = rf.col
          and rn.nspname = rf.ref_schema
          and rr.relname = rf.ref_tbl
      ) then 'supabase_final_migration.sql 3.2-bo''limini tekshiring (FK va VALIDATED).'
      else 'OK.'
    end::text as required_action
  from req_fks rf
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class r on r.relnamespace = n.oid and r.relname = rf.tbl and r.relkind in ('r', 'p')
),
req_checks(tbl, cname) as (
  values
    ('profiles', 'profiles_full_name_len_chk'),
    ('profiles', 'profiles_role_chk'),
    ('profiles', 'profiles_current_level_chk'),
    ('profiles', 'profiles_xp_nonneg_chk'),
    ('profiles', 'profiles_streak_min_chk'),
    ('levels', 'levels_code_chk'),
    ('levels', 'levels_exam_pass_score_chk'),
    ('lessons', 'lessons_order_in_level_chk'),
    ('lessons', 'lessons_global_order_chk'),
    ('lessons', 'lessons_duration_chk'),
    ('exercises', 'exercises_type_chk'),
    ('student_progress', 'student_progress_score_chk'),
    ('exams', 'exams_duration_chk'),
    ('exams', 'exams_pass_score_chk'),
    ('exam_results', 'exam_results_score_chk'),
    ('exam_results', 'exam_results_correct_chk'),
    ('exam_results', 'exam_results_total_chk'),
    ('exam_results', 'exam_results_bounds_chk'),
    ('achievements', 'achievements_xp_reward_chk'),
    ('certificates', 'certificates_level_code_chk'),
    ('certificates', 'certificates_score_chk'),
    ('certificates', 'certificates_status_chk')
),
r_checks as (
  select
    3 as ord,
    '3_CHECK'::text as category,
    (rc.tbl || '.' || rc.cname)::text as object_name,
    case
      when r.oid is null then 'FAIL'
      when con.oid is null then 'FAIL'
      when not con.convalidated then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when r.oid is null then format('Jadval mavjud emas (public.%s).', rc.tbl)
      when con.oid is null then 'CHECK constraint topilmadi.'
      else format('validated=%s; %s', con.convalidated, pg_get_constraintdef(con.oid))
    end::text as details,
    case
      when r.oid is null or con.oid is null or not con.convalidated
        then 'supabase_final_migration.sql 3.3-bo''limini tekshiring (CHECK va VALIDATED).'
      else 'OK.'
    end::text as required_action
  from req_checks rc
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class r on r.relnamespace = n.oid and r.relname = rc.tbl and r.relkind in ('r', 'p')
  left join pg_constraint con on con.conrelid = r.oid and con.conname = rc.cname and con.contype = 'c'
),
-- Faqat loyiha talab qiladigan constraintlar bo'yicha validation xulosasi
-- (begona yoki aloqasiz jadvallar/constraintlar FAIL bermaydi)
r_unvalidated as (
  select
    3 as ord,
    '3_REQUIRED_VALIDATION'::text as category,
    (r.relname || '.' || con.conname)::text as object_name,
    'FAIL'::text as status,
    format('type=%s; validated=false; %s', con.contype, pg_get_constraintdef(con.oid))::text as details,
    'Ushbu loyiha constrainti validate qilinmagan — ma''lumotlarni tuzatib qayta VALIDATE qiling.'::text as required_action
  from pg_constraint con
  join pg_class r on r.oid = con.conrelid
  join pg_namespace n on n.oid = r.relnamespace
  where n.nspname = 'public'
    and not con.convalidated
    and (
      -- 13 jadvalning Primary Key constraintlari
      (con.contype = 'p' and exists (select 1 from req_tables rt where rt.tbl = r.relname))
      -- Loyiha talab qilgan UNIQUE constraintlar
      or (con.contype = 'u' and exists (
        select 1 from req_uniques ru
        where ru.tbl = r.relname
          and (
            select array_agg(a.attname::text order by k.ord)
            from unnest(con.conkey) with ordinality as k(attnum, ord)
            join pg_attribute a on a.attrelid = r.oid and a.attnum = k.attnum
          ) = ru.cols
      ))
      -- Loyiha talab qilgan 16 ta Foreign Key
      or (con.contype = 'f' and array_length(con.conkey, 1) = 1 and exists (
        select 1
        from req_fks rf
        join pg_class rr on rr.oid = con.confrelid
        join pg_namespace rn on rn.oid = rr.relnamespace
        join pg_attribute a on a.attrelid = r.oid and a.attnum = con.conkey[1]
        where rf.tbl = r.relname
          and rf.col = a.attname::text
          and rf.ref_schema = rn.nspname
          and rf.ref_tbl = rr.relname
      ))
      -- Loyiha talab qilgan 22 ta CHECK constraint
      or (con.contype = 'c' and exists (
        select 1 from req_checks rc where rc.tbl = r.relname and rc.cname = con.conname
      ))
    )
),

-- ---------------------------------------------------------------------
-- 4. Barcha 11 ta majburiy indeks (2 unique + 9 FK/unumdorlik)
-- ---------------------------------------------------------------------
req_indexes(idx_name, must_be_unique) as (
  values
    ('audio_files_level_title_unique', true),
    ('certificates_active_user_level_unique', true),
    ('idx_lessons_level_code', false),
    ('idx_vocabulary_lesson_id', false),
    ('idx_exercises_lesson_id', false),
    ('idx_audio_files_lesson_id', false),
    ('idx_audio_files_level_code', false),
    ('idx_student_progress_lesson_id', false),
    ('idx_exam_results_user_id', false),
    ('idx_exam_results_level_code', false),
    ('idx_certificates_user_id', false)
),
r_indexes as (
  select
    4 as ord,
    '4_INDEXES'::text as category,
    ('public.' || ri.idx_name)::text as object_name,
    case
      when ix.oid is null then 'FAIL'
      when not i.indisvalid or not i.indisready then 'FAIL'
      when ri.must_be_unique and not i.indisunique then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when ix.oid is null then 'Indeks mavjud emas.'
      else format('unique=%s; valid=%s; ready=%s; %s', i.indisunique, i.indisvalid, i.indisready, pg_get_indexdef(ix.oid))
    end::text as details,
    case
      when ix.oid is null or not i.indisvalid or not i.indisready or (ri.must_be_unique and not i.indisunique)
        then 'supabase_final_migration.sql 3-bo''limidagi indeksni qayta yarating.'
      else 'OK.'
    end::text as required_action
  from req_indexes ri
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class ix on ix.relnamespace = n.oid and ix.relname = ri.idx_name and ix.relkind = 'i'
  left join pg_index i on i.indexrelid = ix.oid
),

-- ---------------------------------------------------------------------
-- 5. Table-level va column-level huquqlar (anon, authenticated, service_role)
-- ---------------------------------------------------------------------
req_roles(role_name) as (
  values ('anon'), ('authenticated'), ('service_role')
),
r_table_privs as (
  select
    5 as ord,
    '5_TABLE_PRIVILEGE'::text as category,
    ('public.' || rt.tbl || ' (' || rr.role_name || ')')::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when pr.oid is null then 'FAIL'
      -- exercises & exams: anon va authenticated uchun ZERO privilege
      when rt.is_answer_table and rr.role_name in ('anon', 'authenticated')
           and (has_table_privilege(pr.oid, c.oid, 'SELECT')
                or has_table_privilege(pr.oid, c.oid, 'INSERT')
                or has_table_privilege(pr.oid, c.oid, 'UPDATE')
                or has_table_privilege(pr.oid, c.oid, 'DELETE')) then 'FAIL'
      -- lessons: table-level SELECT/write yo'q (faqat column-level listening_question siz SELECT)
      when rt.tbl = 'lessons' and rr.role_name in ('anon', 'authenticated')
           and (has_table_privilege(pr.oid, c.oid, 'SELECT')
                or has_table_privilege(pr.oid, c.oid, 'INSERT')
                or has_table_privilege(pr.oid, c.oid, 'UPDATE')
                or has_table_privilege(pr.oid, c.oid, 'DELETE')) then 'FAIL'
      -- sensitive tables: anon uchun ZERO privilege
      when rt.is_sensitive and rr.role_name = 'anon'
           and (has_table_privilege(pr.oid, c.oid, 'SELECT')
                or has_table_privilege(pr.oid, c.oid, 'INSERT')
                or has_table_privilege(pr.oid, c.oid, 'UPDATE')
                or has_table_privilege(pr.oid, c.oid, 'DELETE')) then 'FAIL'
      -- anon/authenticated uchun table-level yozish (INSERT/UPDATE/DELETE) taqiqlangan
      when rr.role_name in ('anon', 'authenticated')
           and (has_table_privilege(pr.oid, c.oid, 'INSERT')
                or has_table_privilege(pr.oid, c.oid, 'UPDATE')
                or has_table_privilege(pr.oid, c.oid, 'DELETE')) then 'FAIL'
      -- sensitive (exercises/exams dan tashqari): authenticated SELECT=true bo'lishi kerak
      when rt.is_sensitive and not rt.is_answer_table and rr.role_name = 'authenticated'
           and not has_table_privilege(pr.oid, c.oid, 'SELECT') then 'FAIL'
      -- public kataloglar (levels, vocabulary, audio_files, achievements): SELECT=true
      when not rt.is_sensitive and rt.tbl <> 'lessons' and rr.role_name in ('anon', 'authenticated')
           and not has_table_privilege(pr.oid, c.oid, 'SELECT') then 'FAIL'
      -- service_role: barcha 13 jadvalda to'liq CRUD bo'lishi shart
      when rr.role_name = 'service_role'
           and not (has_table_privilege(pr.oid, c.oid, 'SELECT')
                    and has_table_privilege(pr.oid, c.oid, 'INSERT')
                    and has_table_privilege(pr.oid, c.oid, 'UPDATE')
                    and has_table_privilege(pr.oid, c.oid, 'DELETE')) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then format('Jadval mavjud emas (public.%s).', rt.tbl)
      when pr.oid is null then format('Rol mavjud emas (%s).', rr.role_name)
      else format(
        'SELECT=%s; INSERT=%s; UPDATE=%s; DELETE=%s',
        has_table_privilege(pr.oid, c.oid, 'SELECT'),
        has_table_privilege(pr.oid, c.oid, 'INSERT'),
        has_table_privilege(pr.oid, c.oid, 'UPDATE'),
        has_table_privilege(pr.oid, c.oid, 'DELETE')
      )
    end::text as details,
    case
      when c.oid is null then 'Avval jadvalni yarating.'
      when pr.oid is null then 'Kerakli PostgreSQL/Supabase roli topilmadi.'
      when rr.role_name = 'service_role' then 'Server service_role barcha 13 jadvalda CRUD huquqlariga ega bo''lishi shart.'
      when rt.is_answer_table then 'exercises va exams anon/authenticated dan to''liq yopiq bo''lishi shart.'
      when rt.tbl = 'lessons' then 'lessons da table-level SELECT yo''q; listening_question siz column-level SELECT bo''lishi shart.'
      else 'Least-privilege talabiga muvofiq.'
    end::text as required_action
  from req_tables rt
  cross join req_roles rr
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = rt.tbl and c.relkind in ('r', 'p')
  left join pg_roles pr on pr.rolname = rr.role_name
),
-- Maxfiy ustunlar: exercises.correct_answer, exams.questions, lessons.listening_question
req_secret_cols(tbl, col, label_uz) as (
  values
    ('exercises', 'correct_answer', 'Mashq javob kaliti'),
    ('exams', 'questions', 'Imtihon savollari va javoblari'),
    ('lessons', 'listening_question', 'Tinglash savoli javob kaliti (correctIndex)')
),
r_secret_col_privs as (
  select
    5 as ord,
    '5_COLUMN_PRIVILEGE'::text as category,
    (sc.tbl || '.' || sc.col)::text as object_name,
    case
      when c.oid is null or a.attnum is null then 'FAIL'
      when r_anon.oid is null or r_auth.oid is null or r_srv.oid is null then 'FAIL'
      when has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT')
        or has_column_privilege(r_anon.oid, c.oid, a.attname, 'INSERT')
        or has_column_privilege(r_anon.oid, c.oid, a.attname, 'UPDATE')
        or has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT')
        or has_column_privilege(r_auth.oid, c.oid, a.attname, 'INSERT')
        or has_column_privilege(r_auth.oid, c.oid, a.attname, 'UPDATE')
        or not has_column_privilege(r_srv.oid, c.oid, a.attname, 'SELECT')
        or not has_column_privilege(r_srv.oid, c.oid, a.attname, 'INSERT')
        or not has_column_privilege(r_srv.oid, c.oid, a.attname, 'UPDATE')
        then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then format('%s: public.%s jadvali topilmadi.', sc.label_uz, sc.tbl)
      when a.attnum is null then format('%s: %s.%s ustuni topilmadi.', sc.label_uz, sc.tbl, sc.col)
      when r_anon.oid is null or r_auth.oid is null or r_srv.oid is null then 'anon/authenticated/service_role rollaridan biri topilmadi.'
      else format(
        '%s — anon(S=%s,W=%s); auth(S=%s,W=%s); service_role(S=%s,I=%s,U=%s)',
        sc.label_uz,
        has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT'),
        (has_column_privilege(r_anon.oid, c.oid, a.attname, 'INSERT') or has_column_privilege(r_anon.oid, c.oid, a.attname, 'UPDATE')),
        has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT'),
        (has_column_privilege(r_auth.oid, c.oid, a.attname, 'INSERT') or has_column_privilege(r_auth.oid, c.oid, a.attname, 'UPDATE')),
        has_column_privilege(r_srv.oid, c.oid, a.attname, 'SELECT'),
        has_column_privilege(r_srv.oid, c.oid, a.attname, 'INSERT'),
        has_column_privilege(r_srv.oid, c.oid, a.attname, 'UPDATE')
      )
    end::text as details,
    'anon va authenticated uchun SELECT/WRITE=false; faqat service_role uchun true bo''lishi shart.'::text as required_action
  from req_secret_cols sc
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = sc.tbl and c.relkind in ('r', 'p')
  left join pg_attribute a on a.attrelid = c.oid and a.attname = sc.col and a.attnum > 0 and not a.attisdropped
  left join pg_roles r_anon on r_anon.rolname = 'anon'
  left join pg_roles r_auth on r_auth.rolname = 'authenticated'
  left join pg_roles r_srv on r_srv.rolname = 'service_role'
),
-- lessons.id (namuna ochiq ustun): anon va authenticated SELECT=true bo'lishi kerak
r_lessons_public_col as (
  select
    5 as ord,
    '5_COLUMN_PRIVILEGE'::text as category,
    'lessons.public_columns'::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when r_anon.oid is null or r_auth.oid is null then 'FAIL'
      when exists (
        select 1
        from unnest(array[
          'id','level_code','order_in_level','global_order','category_uz','duration_minutes',
          'title_tr','title_uz','summary_uz','grammar_title_uz','grammar_explanation_uz',
          'grammar_examples','dialogue','listening_script_tr','listening_translation_uz',
          'image_url','updated_at'
        ]) as col(name)
        left join pg_attribute a on a.attrelid = c.oid and a.attname = col.name and a.attnum > 0 and not a.attisdropped
        where a.attnum is null
           or not has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT')
           or not has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT')
      ) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'public.lessons jadvali topilmadi.'
      when r_anon.oid is null or r_auth.oid is null then 'anon yoki authenticated roli topilmadi.'
      else format(
        'Ochiq ustunlarda SELECT yetishmayotgan/yo''q soni=%s',
        (
          select count(*)
          from unnest(array[
            'id','level_code','order_in_level','global_order','category_uz','duration_minutes',
            'title_tr','title_uz','summary_uz','grammar_title_uz','grammar_explanation_uz',
            'grammar_examples','dialogue','listening_script_tr','listening_translation_uz',
            'image_url','updated_at'
          ]) as col(name)
          left join pg_attribute a on a.attrelid = c.oid and a.attname = col.name and a.attnum > 0 and not a.attisdropped
          where a.attnum is null
             or not has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT')
             or not has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT')
        )
      )
    end::text as details,
    'listening_question dan tashqari 17 ta dars ustunida anon va authenticated SELECT=true bo''lishi shart.'::text as required_action
  from (values ('lessons')) as anchor(tbl)
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = anchor.tbl and c.relkind in ('r', 'p')
  left join pg_roles r_anon on r_anon.rolname = 'anon'
  left join pg_roles r_auth on r_auth.rolname = 'authenticated'
),
-- profiles ustunlari: faqat full_name va current_level (authenticated UPDATE=true), qolganlari false
req_profile_cols(col) as (
  values
    ('id'), ('full_name'), ('email'), ('role'), ('current_level'),
    ('xp'), ('streak_days'), ('last_active_at'), ('created_at')
),
profile_all_cols as (
  select rc.col as col_name
  from req_profile_cols rc
  union
  select a.attname::text as col_name
  from pg_namespace n
  join pg_class c on c.relnamespace = n.oid and c.relname = 'profiles' and c.relkind in ('r', 'p')
  join pg_attribute a on a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
  where n.nspname = 'public'
),
r_profile_col_privs as (
  select
    5 as ord,
    '5_COLUMN_PRIVILEGE'::text as category,
    ('profiles.' || pc.col_name)::text as object_name,
    case
      when c.oid is null or a.attnum is null then 'FAIL'
      when r_anon.oid is null or r_auth.oid is null or r_srv.oid is null then 'FAIL'
      when pc.col_name in ('full_name', 'current_level')
           and has_column_privilege(r_auth.oid, c.oid, a.attname, 'UPDATE')
           and not has_column_privilege(r_anon.oid, c.oid, a.attname, 'UPDATE')
           and has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT')
           and not has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT')
           and has_column_privilege(r_srv.oid, c.oid, a.attname, 'UPDATE') then 'PASS'
      when pc.col_name not in ('full_name', 'current_level')
           and not has_column_privilege(r_auth.oid, c.oid, a.attname, 'UPDATE')
           and not has_column_privilege(r_anon.oid, c.oid, a.attname, 'UPDATE')
           and not has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT')
           and has_column_privilege(r_srv.oid, c.oid, a.attname, 'UPDATE') then 'PASS'
      else 'FAIL'
    end::text as status,
    case
      when c.oid is null then 'public.profiles jadvali topilmadi.'
      when a.attnum is null then format('profiles.%s ustuni topilmadi.', pc.col_name)
      when r_anon.oid is null or r_auth.oid is null or r_srv.oid is null then 'anon/authenticated/service_role rollaridan biri topilmadi.'
      else format(
        'auth(S=%s,U=%s); anon(S=%s,U=%s); service_role(U=%s)',
        has_column_privilege(r_auth.oid, c.oid, a.attname, 'SELECT'),
        has_column_privilege(r_auth.oid, c.oid, a.attname, 'UPDATE'),
        has_column_privilege(r_anon.oid, c.oid, a.attname, 'SELECT'),
        has_column_privilege(r_anon.oid, c.oid, a.attname, 'UPDATE'),
        has_column_privilege(r_srv.oid, c.oid, a.attname, 'UPDATE')
      )
    end::text as details,
    case
      when pc.col_name in ('full_name', 'current_level')
        then 'Ruxsat etilgan profil maydoni: authenticated UPDATE=true, anon=false, service_role=true.'
      else 'Himoyalangan maydon: authenticated va anon UPDATE=false, anon SELECT=false, service_role=true.'
    end::text as required_action
  from profile_all_cols pc
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = 'profiles' and c.relkind in ('r', 'p')
  left join pg_attribute a on a.attrelid = c.oid and a.attname = pc.col_name and a.attnum > 0 and not a.attisdropped
  left join pg_roles r_anon on r_anon.rolname = 'anon'
  left join pg_roles r_auth on r_auth.rolname = 'authenticated'
  left join pg_roles r_srv on r_srv.rolname = 'service_role'
),

-- ---------------------------------------------------------------------
-- 6. Public RLS siyosatlari (nom mosligi, rekursiyasiz, maxfiylik)
-- ---------------------------------------------------------------------
req_public_pols(tbl, pol_name) as (
  values
    ('profiles', 'Profiles: own read'),
    ('profiles', 'Profiles: own update safe fields'),
    ('profiles', 'Profiles: admin manage'),
    ('levels', 'Levels: public read'),
    ('levels', 'Levels: admin write'),
    ('lessons', 'Lessons: public read'),
    ('lessons', 'Lessons: admin write'),
    ('vocabulary', 'Vocab: public read'),
    ('vocabulary', 'Vocab: admin write'),
    ('audio_files', 'Audio: public read'),
    ('audio_files', 'Audio: admin write'),
    ('achievements', 'Achievements: public read'),
    ('achievements', 'Achievements: admin write'),
    ('exercises', 'Exercises: admin only'),
    ('student_progress', 'Progress: own read'),
    ('student_progress', 'Progress: admin write'),
    ('student_vocabulary', 'Student vocab: own read'),
    ('student_vocabulary', 'Student vocab: admin write'),
    ('student_achievements', 'Student achievements: own read'),
    ('student_achievements', 'Student achievements: admin write'),
    ('exams', 'Exams: admin only'),
    ('exam_results', 'Exam results: own read'),
    ('exam_results', 'Exam results: admin write only'),
    ('certificates', 'Certificates: own or admin read'),
    ('certificates', 'Certificates: admin manage')
),
r_req_public_pols as (
  select
    6 as ord,
    '6_REQUIRED_PUBLIC_POLICY'::text as category,
    (rp.tbl || ' :: ' || rp.pol_name)::text as object_name,
    case when p.policyname is not null then 'PASS' else 'FAIL' end::text as status,
    case
      when p.policyname is not null then format('cmd=%s; roles=%s', p.cmd, array_to_string(p.roles, ','))
      else 'Kanonik RLS siyosati topilmadi.'
    end::text as details,
    case
      when p.policyname is not null then 'OK.'
      else 'supabase_final_migration.sql 6-bo''limini tekshiring.'
    end::text as required_action
  from req_public_pols rp
  left join pg_policies p
    on p.schemaname = 'public' and p.tablename = rp.tbl and p.policyname = rp.pol_name
),
r_policies as (
  select
    6 as ord,
    '6_PUBLIC_POLICY_AUDIT'::text as category,
    (p.tablename || ' :: ' || p.policyname)::text as object_name,
    case
      when p.tablename = 'profiles' and (
        coalesce(p.qual, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
        or coalesce(p.with_check, '') ~* '\m(from|join)\s+(public\.)?profiles\M'
      ) then 'FAIL'
      when p.tablename in ('exercises', 'exams', 'certificates') and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'FAIL'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'is_admin\s*\('
       and not (p.roles @> array['authenticated']::name[] and not (p.roles && array['anon','public']::name[]))
        then 'FAIL'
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
      ) then 'Self-referencing recursion xavfi: auth.uid() bilan almashtiring.'
      when p.tablename in ('exercises', 'exams', 'certificates') and (
        p.roles && array['anon','public']::name[]
        or regexp_replace(lower(coalesce(p.qual, '')), '[\(\)\s]', '', 'g') = 'true'
        or regexp_replace(lower(coalesce(p.with_check, '')), '[\(\)\s]', '', 'g') = 'true'
      ) then 'Maxfiy jadval ommaga ochiq — anon/public kirishini yoping.'
      when (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'is_admin\s*\('
       and not (p.roles @> array['authenticated']::name[] and not (p.roles && array['anon','public']::name[]))
        then 'is_admin() ishlatadigan siyosat faqat TO authenticated bo''lishi shart.'
      else 'OK.'
    end::text as required_action
  from pg_policies p
  where p.schemaname = 'public'
    and exists (select 1 from req_tables rt where rt.tbl = p.tablename)
),

-- ---------------------------------------------------------------------
-- 7. SECURITY DEFINER funksiyalar (argument imzosi + aclexplode PUBLIC)
--    va triggerlar
-- ---------------------------------------------------------------------
req_funcs(fn_name, arg_types, expect_auth_exec, expect_service_exec) as (
  values
    ('is_admin', '', true, true),
    ('protect_profile_fields', '', false, false),
    ('enforce_student_role_on_insert', '', false, false),
    ('set_user_role', 'uuid, text', true, true),
    ('award_xp_atomic', 'uuid, integer', false, true)
),
func_eval as (
  select
    rf.fn_name,
    rf.arg_types,
    rf.expect_auth_exec,
    rf.expect_service_exec,
    p.oid as fn_oid,
    p.prosecdef,
    p.proconfig,
    pg_get_function_identity_arguments(p.oid) as id_args,
    -- PUBLIC (grantee = 0) EXECUTE huquqi aclexplode() orqali tekshiriladi
    case when p.oid is not null then
      exists (
        select 1
        from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
        where acl.grantee = 0
          and acl.privilege_type = 'EXECUTE'
      )
    else null end as public_exec,
    case when p.oid is not null and r_anon.oid is not null
         then has_function_privilege(r_anon.oid, p.oid, 'EXECUTE') else null end as anon_exec,
    case when p.oid is not null and r_auth.oid is not null
         then has_function_privilege(r_auth.oid, p.oid, 'EXECUTE') else null end as auth_exec,
    case when p.oid is not null and r_srv.oid is not null
         then has_function_privilege(r_srv.oid, p.oid, 'EXECUTE') else null end as service_exec
  from req_funcs rf
  left join pg_namespace n on n.nspname = 'public'
  left join pg_proc p
    on p.pronamespace = n.oid
   and p.proname = rf.fn_name
   and oidvectortypes(p.proargtypes) = rf.arg_types
  left join pg_roles r_anon on r_anon.rolname = 'anon'
  left join pg_roles r_auth on r_auth.rolname = 'authenticated'
  left join pg_roles r_srv on r_srv.rolname = 'service_role'
),
r_funcs as (
  select
    7 as ord,
    '7_SECURITY_FUNC'::text as category,
    format('public.%s(%s)', fe.fn_name, fe.arg_types)::text as object_name,
    case
      when fe.fn_oid is null then 'FAIL'
      when not fe.prosecdef then 'FAIL'
      when fe.proconfig is null or not exists (
        select 1 from unnest(fe.proconfig) cfg
        where regexp_replace(lower(cfg), '[\s"]', '', 'g') = 'search_path=public,pg_catalog'
      ) then 'FAIL'
      when fe.public_exec is distinct from false then 'FAIL'
      when fe.anon_exec is null or fe.anon_exec is true then 'FAIL'
      when fe.fn_name in ('is_admin', 'set_user_role')
           and (fe.auth_exec is distinct from true or fe.service_exec is distinct from true) then 'FAIL'
      when fe.fn_name = 'award_xp_atomic'
           and (fe.auth_exec is distinct from false or fe.service_exec is distinct from true) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when fe.fn_oid is null then 'Kutilgan argument imzosi bilan funksiya topilmadi.'
      else format(
        'args=(%s); secdef=%s; config=%s; PUBLIC(acl)=%s; anon=%s; auth=%s; service=%s',
        fe.id_args,
        fe.prosecdef,
        coalesce(array_to_string(fe.proconfig, ', '), 'NONE'),
        fe.public_exec,
        coalesce(fe.anon_exec::text, 'rol_yo''q'),
        coalesce(fe.auth_exec::text, 'rol_yo''q'),
        coalesce(fe.service_exec::text, 'rol_yo''q')
      )
    end::text as details,
    case
      when fe.fn_oid is null then 'supabase_final_migration.sql 4-bo''limini bajaring.'
      when not fe.prosecdef then 'Funksiya SECURITY DEFINER bo''lishi shart.'
      when fe.proconfig is null or not exists (
        select 1 from unnest(fe.proconfig) cfg
        where regexp_replace(lower(cfg), '[\s"]', '', 'g') = 'search_path=public,pg_catalog'
      ) then 'search_path = public, pg_catalog qilib belgilang.'
      when fe.public_exec is distinct from false or fe.anon_exec is true
        then 'PUBLIC va anon dan EXECUTE huquqini REVOKE qiling.'
      when fe.fn_name = 'award_xp_atomic' and fe.auth_exec is true
        then 'award_xp_atomic dan authenticated EXECUTE huquqini REVOKE qiling.'
      when fe.service_exec is distinct from true and fe.fn_name in ('is_admin','set_user_role','award_xp_atomic')
        then 'service_role ga EXECUTE huquqini GRANT qiling.'
      else 'OK.'
    end::text as required_action
  from func_eval fe
),
-- Bir xil nomli, lekin boshqa argument imzoli ortiqcha overload funksiyalar
r_func_overloads as (
  select
    7 as ord,
    '7_FUNC_OVERLOAD'::text as category,
    format('public.%s(%s)', p.proname, oidvectortypes(p.proargtypes))::text as object_name,
    case
      when exists (
        select 1 from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
        where acl.grantee = 0 and acl.privilege_type = 'EXECUTE'
      )
      or (r_anon.oid is not null and has_function_privilege(r_anon.oid, p.oid, 'EXECUTE'))
      or (p.prosecdef and (p.proconfig is null or not exists (
        select 1 from unnest(p.proconfig) cfg where cfg ilike 'search_path=%'
      ))) then 'FAIL'
      else 'WARNING'
    end::text as status,
    format(
      'Kutilmagan overload: args=(%s); secdef=%s; config=%s; PUBLIC(acl)=%s',
      pg_get_function_identity_arguments(p.oid),
      p.prosecdef,
      coalesce(array_to_string(p.proconfig, ', '), 'NONE'),
      exists (
        select 1 from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
        where acl.grantee = 0 and acl.privilege_type = 'EXECUTE'
      )
    )::text as details,
    'Bir xil nomli eski/ortiqcha overload funksiya xavfsizlikni aylanib o''tmasligini tekshiring.'::text as required_action
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace and n.nspname = 'public'
  left join pg_roles r_anon on r_anon.rolname = 'anon'
  where exists (select 1 from req_funcs rf where rf.fn_name = p.proname)
    and not exists (
      select 1 from req_funcs rf
      where rf.fn_name = p.proname and rf.arg_types = oidvectortypes(p.proargtypes)
    )
),
req_triggers(trg_name, fn_name) as (
  values
    ('trg_protect_profile_fields', 'protect_profile_fields'),
    ('trg_enforce_student_role_on_insert', 'enforce_student_role_on_insert')
),
r_triggers as (
  select
    7 as ord,
    '7_TRIGGER'::text as category,
    ('public.profiles :: ' || rt.trg_name)::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when t.oid is null then 'FAIL'
      when t.tgenabled = 'D' then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'public.profiles jadvali mavjud emas.'
      when t.oid is null then 'Trigger topilmadi.'
      else format('enabled=%s; %s', t.tgenabled, pg_get_triggerdef(t.oid))
    end::text as details,
    case
      when c.oid is null or t.oid is null or t.tgenabled = 'D'
        then 'Trigger mavjud va faol bo''lishi shart (supabase_final_migration.sql 4-bo''lim).'
      else 'OK.'
    end::text as required_action
  from req_triggers rt
  left join pg_namespace n on n.nspname = 'public'
  left join pg_class c on c.relnamespace = n.oid and c.relname = 'profiles' and c.relkind in ('r', 'p')
  left join pg_trigger t on t.tgrelid = c.oid and t.tgname = rt.trg_name and not t.tgisinternal
),

-- ---------------------------------------------------------------------
-- 8. Storage bucketlar, storage.objects RLS va bucket-bo'yicha siyosatlar
-- ---------------------------------------------------------------------
target_buckets(bucket_id, expected_public) as (
  values
    ('lesson-images', true),
    ('lesson-audio', true),
    ('certificates', false)
),
r_buckets as (
  select
    8 as ord,
    '8_STORAGE_BUCKET'::text as category,
    ('bucket:' || tb.bucket_id)::text as object_name,
    case
      when to_regclass('storage.buckets') is null then 'FAIL'
      when not has_table_privilege(current_user, to_regclass('storage.buckets'), 'SELECT') then 'WARNING'
      when pub_val.pub is null then 'FAIL'
      when (pub_val.pub = 'true') is distinct from tb.expected_public then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when to_regclass('storage.buckets') is null then 'storage.buckets jadvali mavjud emas.'
      when not has_table_privilege(current_user, to_regclass('storage.buckets'), 'SELECT')
        then 'storage.buckets da SELECT ruxsati yo''q — bucket holatini tekshirib bo''lmadi.'
      when pub_val.pub is null then format('Bucket topilmadi (kutilgan public=%s).', tb.expected_public)
      else format('mavjud=true; public=%s (kutilgan=%s)', pub_val.pub, tb.expected_public)
    end::text as details,
    case
      when to_regclass('storage.buckets') is null then 'Supabase Storage schema faolligini tekshiring.'
      when not has_table_privilege(current_user, to_regclass('storage.buckets'), 'SELECT')
        then 'Skriptni postgres/supabase_admin rolida ishga tushiring.'
      when pub_val.pub is null then 'supabase_final_migration.sql 7-bo''limi bucketni yaratadi.'
      when (pub_val.pub = 'true') is distinct from tb.expected_public
        then 'certificates=false, lesson-images/lesson-audio=true bo''lishi shart.'
      else 'OK.'
    end::text as required_action
  from target_buckets tb
  left join lateral (
    select
      case
        when to_regclass('storage.buckets') is not null
         and has_table_privilege(current_user, to_regclass('storage.buckets'), 'SELECT')
        then (xpath(
          '/table/row/pub/text()',
          query_to_xml(
            format('select public::text as pub from storage.buckets where id = %L', tb.bucket_id),
            false, false, ''
          )
        ))[1]::text
        else null
      end as pub
  ) pub_val on true
),
r_storage_rls as (
  select
    8 as ord,
    '8_STORAGE_RLS'::text as category,
    'storage.objects'::text as object_name,
    case
      when c.oid is null then 'FAIL'
      when not coalesce(c.relrowsecurity, false) then 'FAIL'
      else 'PASS'
    end::text as status,
    case
      when c.oid is null then 'storage.objects jadvali mavjud emas.'
      else format('RLS=%s', case when coalesce(c.relrowsecurity, false) then 'ON' else 'OFF' end)
    end::text as details,
    case
      when c.oid is null then 'Supabase Storage schema faolligini tekshiring.'
      when not coalesce(c.relrowsecurity, false) then 'storage.objects da RLS o''chirilgan — zudlik bilan yoqing.'
      else 'OK.'
    end::text as required_action
  from (values ('storage', 'objects')) as anchor(sch, rel)
  left join pg_namespace n on n.nspname = anchor.sch
  left join pg_class c on c.relnamespace = n.oid and c.relname = anchor.rel
),
storage_pol_eval as (
  select
    p.policyname,
    p.cmd,
    p.roles,
    coalesce(p.qual, '') as qual_txt,
    coalesce(p.with_check, '') as check_txt,
    (coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) as expr_all,
    (coalesce(p.qual, '') not ilike '%bucket_id%' and coalesce(p.with_check, '') not ilike '%bucket_id%') as is_unscoped,
    ((coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* 'bucket_id\s*(<>|!=)') as is_negated,
    ((coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* '''certificates''') as mentions_cert,
    ((coalesce(p.qual, '') || ' ' || coalesce(p.with_check, '')) ~* '''(lesson-images|lesson-audio)''') as mentions_media,
    (
      (
        coalesce(p.qual, '') ~* '''(lesson-images|lesson-audio|certificates)'''
        or coalesce(p.with_check, '') ~* '''(lesson-images|lesson-audio|certificates)'''
      )
      and (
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
      )
    ) as is_mixed_with_other_bucket
  from pg_policies p
  where p.schemaname = 'storage' and p.tablename = 'objects'
),
r_storage_policies as (
  select
    8 as ord,
    '8_STORAGE_POLICY'::text as category,
    ('storage.objects :: ' || sp.policyname)::text as object_name,
    case
      -- bucket_id filtri yo'q yoki negativ filtr certificates ga ham ta'sir qiladi
      when sp.is_unscoped or sp.is_negated then 'FAIL'
      -- boshqa bucket bilan umumiy siyosat
      when sp.is_mixed_with_other_bucket then 'FAIL'
      -- certificates bucket: faqat admin (authenticated) / server (service_role)
      when sp.mentions_cert and (
        sp.roles && array['anon','public']::name[]
        or (sp.cmd in ('SELECT', 'DELETE', 'ALL') and sp.qual_txt !~* 'is_admin\s*\(')
        or (sp.cmd in ('INSERT', 'UPDATE', 'ALL') and sp.check_txt !~* 'is_admin\s*\(')
      ) then 'FAIL'
      -- lesson-images / lesson-audio: yozish faqat admin (authenticated), o'qish public bo'lishi mumkin
      when sp.mentions_media and not sp.mentions_cert and sp.cmd <> 'SELECT' and (
        sp.roles && array['anon','public']::name[]
        or (sp.cmd in ('DELETE', 'ALL', 'UPDATE') and sp.qual_txt !~* 'is_admin\s*\(')
        or (sp.cmd in ('INSERT', 'ALL', 'UPDATE') and sp.check_txt !~* 'is_admin\s*\(')
      ) then 'FAIL'
      -- Boshqa aloqasiz bucketlarning aniq bucket_id li siyosatlari noto'g'ri FAIL qilinmaydi
      else 'PASS'
    end::text as status,
    format(
      'scope=%s; cmd=%s; roles=%s; USING=%s; WITH CHECK=%s',
      case
        when sp.is_unscoped then 'UNSCOPED'
        when sp.is_negated then 'NEGATED'
        when sp.is_mixed_with_other_bucket then 'MIXED'
        when sp.mentions_cert then 'certificates'
        when sp.mentions_media then 'lesson-images/audio'
        else 'boshqa_bucket'
      end,
      sp.cmd,
      array_to_string(sp.roles, ','),
      nullif(sp.qual_txt, ''),
      nullif(sp.check_txt, '')
    )::text as details,
    case
      when sp.is_unscoped then 'bucket_id filtri yo''q — private certificates bucketini ochib yuboradi!'
      when sp.is_negated then 'Negativ bucket_id filtri — alohida bucket siyosatlariga ajrating.'
      when sp.is_mixed_with_other_bucket then 'Boshqa bucket bilan umumiy siyosat — alohida siyosatlarga ajrating.'
      when sp.mentions_cert and (
        sp.roles && array['anon','public']::name[]
        or (sp.cmd in ('SELECT', 'DELETE', 'ALL') and sp.qual_txt !~* 'is_admin\s*\(')
        or (sp.cmd in ('INSERT', 'UPDATE', 'ALL') and sp.check_txt !~* 'is_admin\s*\(')
      ) then 'certificates bucketi faqat admin (is_admin()) va service_role uchun yopiq bo''lishi shart.'
      when sp.mentions_media and not sp.mentions_cert and sp.cmd <> 'SELECT' and (
        sp.roles && array['anon','public']::name[]
        or (sp.cmd in ('DELETE', 'ALL', 'UPDATE') and sp.qual_txt !~* 'is_admin\s*\(')
        or (sp.cmd in ('INSERT', 'ALL', 'UPDATE') and sp.check_txt !~* 'is_admin\s*\(')
      ) then 'lesson-images/lesson-audio ga yozish faqat admin (is_admin()) uchun ruxsat etilishi shart.'
      when not sp.mentions_cert and not sp.mentions_media
        then 'Boshqa bucketga tegishli siyosat — saqlangan, o''zgartirish talab etilmaydi.'
      else 'OK.'
    end::text as required_action
  from storage_pol_eval sp
),
req_storage_pols(pol_name, expected_bucket) as (
  values
    ('Storage lesson-images: public read', 'lesson-images'),
    ('Storage lesson-images: admin write', 'lesson-images'),
    ('Storage lesson-audio: public read', 'lesson-audio'),
    ('Storage lesson-audio: admin write', 'lesson-audio'),
    ('Storage certificates: admin only', 'certificates')
),
r_req_storage_pols as (
  select
    8 as ord,
    '8_REQUIRED_STORAGE_POLICY'::text as category,
    ('storage.objects :: ' || rsp.pol_name)::text as object_name,
    case when p.policyname is not null then 'PASS' else 'FAIL' end::text as status,
    case
      when to_regclass('storage.objects') is null then 'storage.objects jadvali mavjud emas.'
      when p.policyname is not null then format('bucket=%s; cmd=%s; roles=%s', rsp.expected_bucket, p.cmd, array_to_string(p.roles, ','))
      else 'Kanonik Storage siyosati topilmadi.'
    end::text as details,
    case
      when p.policyname is not null then 'OK.'
      else 'supabase_final_migration.sql 7-bo''limini tekshiring.'
    end::text as required_action
  from req_storage_pols rsp
  left join pg_policies p
    on p.schemaname = 'storage' and p.tablename = 'objects' and p.policyname = rsp.pol_name
),

-- ---------------------------------------------------------------------
-- Barcha natijalarni birlashtirish + 0_SUMMARY qatori
-- ---------------------------------------------------------------------
all_rows as (
  select * from r_tables
  union all select * from r_missing_cols
  union all select * from r_cols_ok
  union all select * from r_pks
  union all select * from r_uniques
  union all select * from r_fks
  union all select * from r_checks
  union all select * from r_unvalidated
  union all select * from r_indexes
  union all select * from r_table_privs
  union all select * from r_secret_col_privs
  union all select * from r_lessons_public_col
  union all select * from r_profile_col_privs
  union all select * from r_req_public_pols
  union all select * from r_policies
  union all select * from r_funcs
  union all select * from r_func_overloads
  union all select * from r_triggers
  union all select * from r_buckets
  union all select * from r_storage_rls
  union all select * from r_storage_policies
  union all select * from r_req_storage_pols
),
summary_row as (
  select
    0 as ord,
    '0_SUMMARY'::text as category,
    'POST_MIGRATION_XULOSA'::text as object_name,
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
      when count(*) filter (where status = 'FAIL') > 0
        then 'FAIL qatorlar mavjud — migratsiya to''liq yakunlanmagan, FAIL bandlarni bartaraf eting.'
      when count(*) filter (where status = 'WARNING') > 0
        then 'FAIL yo''q; WARNING bandlarni tekshirib, qator sonlarini pre-flight bilan solishtiring.'
      else 'Barcha post-migration tekshiruvlar PASS (qator sonlarini diagnostic_report.sql bilan solishtiring).'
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
