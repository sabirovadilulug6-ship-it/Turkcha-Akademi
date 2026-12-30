import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import {
  createCertificateSignature,
  isCertSigningConfigured,
  toPublicCertificateVerification,
} from './cert-crypto.ts';
import {
  ACHIEVEMENTS_SEED,
  AUDIO_LIBRARY_SEED,
  EXAMS_SEED,
  LESSONS_SEED,
  LEVELS_META,
} from './curriculum-data.ts';
import { computeExamSections } from './data/exams.ts';
import { isFounderEmail } from './founder-chat.ts';
import type {
  Achievement,
  AdminOverview,
  AdminStudentRow,
  AudioTrack,
  CertificateLevel,
  CertificateRecord,
  CertificateVerificationRecord,
  DashboardData,
  ExamAttemptResult,
  ExamQuestionFull,
  ExerciseCheckResult,
  Lesson,
  LessonSummary,
  LevelCode,
  LevelExamFull,
  ListeningCheckResult,
  LevelExamPublic,
  LevelInfo,
  UserProfile,
  UserRole,
} from '../src/types/academy.ts';

function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
  const publishableKey =
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() || process.env.SUPABASE_ANON_KEY?.trim();
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const jwksUrl =
    process.env.SUPABASE_JWKS_URL?.trim() || (url ? `${url}/auth/v1/.well-known/jwks.json` : '');
  return { url, publishableKey, secretKey, jwksUrl };
}

export function isSupabaseConfigured(): boolean {
  const env = getSupabaseEnv();
  return Boolean(env.url && env.publishableKey && env.secretKey);
}

let cachedAdminClient: SupabaseClient | null = null;
let cachedJwks: ReturnType<typeof createRemoteJWKSet> | null = null;
let cachedJwksUrl = '';

function getAdminClient(): SupabaseClient {
  const { url, secretKey } = getSupabaseEnv();
  if (!url || !secretKey) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url, secretKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return cachedAdminClient;
}

function getAuthClient(): SupabaseClient {
  const { url, publishableKey } = getSupabaseEnv();
  if (!url || !publishableKey) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  return createClient(url, publishableKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function getUserScopedClient(accessToken: string): SupabaseClient {
  const { url, publishableKey } = getSupabaseEnv();
  if (!url || !publishableKey) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  return createClient(url, publishableKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function classifyAuthError(error: { message?: string; code?: string; status?: number } | null): Error {
  const msg = (error?.message || '').toLowerCase();
  const code = (error?.code || '').toLowerCase();
  const status = error?.status;

  if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
    return new Error('EMAIL_NOT_CONFIRMED');
  }
  if (code === 'user_banned' || msg.includes('banned')) {
    return new Error('USER_BANNED');
  }
  if (status === 429 || code.includes('rate_limit') || msg.includes('rate limit') || msg.includes('too many')) {
    return new Error('RATE_LIMITED');
  }
  if (
    msg.includes('invalid api key') ||
    msg.includes('api key') ||
    msg.includes('jwt') ||
    status === 403 ||
    msg.includes('not enabled') ||
    msg.includes('provider is disabled')
  ) {
    return new Error(`AUTH_SERVICE_CONFIG_ERROR: ${error?.message || code || status}`);
  }
  if (status && status >= 500) {
    return new Error(`AUTH_SERVICE_UNAVAILABLE: ${error?.message || status}`);
  }
  return new Error('INVALID_CREDENTIALS');
}

function getJwksVerifier() {
  const { jwksUrl } = getSupabaseEnv();
  if (!jwksUrl) throw new Error('SUPABASE_JWKS_NOT_CONFIGURED');
  if (!cachedJwks || cachedJwksUrl !== jwksUrl) {
    cachedJwks = createRemoteJWKSet(new URL(jwksUrl));
    cachedJwksUrl = jwksUrl;
  }
  return cachedJwks;
}

const LESSON_AUDIO_BUCKET = 'lesson-audio';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LESSON_ID_REGEX = /^[a-z0-9-]+$/i;
const CERT_ID_REGEX = /^TA-(A1|A2|B1|B2|C1|ALL)-[A-F0-9]{6}$/i;
const ALLOWED_AUDIO_MIME_TYPES: Record<string, string> = {
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/ogg': 'ogg',
  'audio/webm': 'webm',
  'audio/mp4': 'm4a',
  'audio/x-m4a': 'm4a',
};
const MAX_AUDIO_BYTES = 8 * 1024 * 1024; // 8 MB

function assertUuid(id: string, label = 'INVALID_USER_ID'): void {
  if (!UUID_REGEX.test(id.trim())) {
    throw new Error(label);
  }
}

function assertLessonId(id: string): void {
  if (!LESSON_ID_REGEX.test(id.trim()) || id.length > 60) {
    throw new Error('LESSON_NOT_FOUND');
  }
}

function generateCertificateId(levelCode: CertificateLevel): string {
  return `TA-${levelCode}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

function getCertificateTitle(level: CertificateLevel): string {
  switch (level) {
    case 'A1':
      return 'Türkçe — A1 Başlangıç Düzeyi Sertifikası';
    case 'A2':
      return 'Türkçe — A2 Temel Düzey Sertifikası';
    case 'B1':
      return 'Türkçe — B1 Orta Düzey Sertifikası';
    case 'B2':
      return 'Türkçe — B2 Orta Üstü Düzey Sertifikası';
    case 'C1':
      return 'Türkçe — C1 Akademik Düzey Sertifikası';
    default:
      return 'Türkçe — A1–C1 Genel Mükemmellik Sertifikası';
  }
}

function getLevelOrder(level: LevelCode): number {
  return LEVELS_META.find((l) => l.code === level)?.orderIndex ?? 1;
}

function mapProfile(row: Record<string, unknown>): UserProfile {
  const email = String(row.email || '');
  return {
    id: String(row.id),
    fullName: String(row.full_name || ''),
    email,
    role: row.role === 'admin' || isFounderEmail(email) ? 'admin' : 'student',
    currentLevel: (row.current_level as LevelCode) || 'A1',
    xp: Number(row.xp || 0),
    streakDays: Number(row.streak_days || 1),
    createdAt: String(row.created_at || new Date().toISOString()),
    lastActiveAt: String(row.last_active_at || new Date().toISOString()),
  };
}

function mapCert(row: Record<string, unknown>): CertificateRecord {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    studentName: String(row.student_name),
    levelCode: row.level_code as CertificateLevel,
    titleUz: String(row.title_uz),
    score: Number(row.score),
    issuedAt: String(row.issued_at),
    signatureHash: String(row.signature_hash),
    status: row.status === 'revoked' ? 'revoked' : 'active',
  };
}

function resolvePublicAudioUrl(storagePath: string | null | undefined): string | undefined {
  if (!storagePath || !isSupabaseConfigured()) return undefined;
  const admin = getAdminClient();
  const { data } = admin.storage.from(LESSON_AUDIO_BUCKET).getPublicUrl(storagePath);
  return data?.publicUrl || undefined;
}

function mapAudioTrack(row: Record<string, unknown>): AudioTrack {
  const storagePath = row.storage_path ? String(row.storage_path) : undefined;
  return {
    id: String(row.id),
    lessonId: row.lesson_id ? String(row.lesson_id) : undefined,
    levelCode: row.level_code as LevelCode,
    titleUz: String(row.title_uz),
    transcriptTr: String(row.transcript_tr),
    translationUz: String(row.translation_uz),
    durationLabel: String(row.duration_label || '0:30'),
    storagePath,
    audioUrl: resolvePublicAudioUrl(storagePath),
    createdAt: String(row.created_at),
  };
}

// ---------- JWKS Token Verification ----------

const FOUNDER_ROLE_SYNC_COOLDOWN_MS = 15 * 60 * 1000;
const founderRoleSyncSkipUntil = new Map<string, number>();
let staleProfileTriggerDetected = false;

function isStaleProfileTriggerError(err: unknown): boolean {
  const msg = formatSupabaseError(err).toLowerCase();
  return msg.includes('42501') && msg.includes('students may only update full_name and current_level');
}

function isRoleUpdateBlockedError(err: unknown): boolean {
  const msg = formatSupabaseError(err).toLowerCase();
  return (
    isStaleProfileTriggerError(err) ||
    (msg.includes('42501') && msg.includes('only administrators may assign roles'))
  );
}

async function syncFounderAdminRole(admin: SupabaseClient, uid: string): Promise<boolean> {
  const now = Date.now();
  const skipUntil = founderRoleSyncSkipUntil.get(uid) ?? 0;
  if (now < skipUntil) return false;

  try {
    const { error: rpcErr } = await admin.rpc('set_user_role', {
      target_user_id: uid,
      new_role: 'admin',
    });
    if (!rpcErr) {
      founderRoleSyncSkipUntil.delete(uid);
      return true;
    }
    if (isRoleUpdateBlockedError(rpcErr)) {
      // Remote database has a stale role/trigger check rejecting service_role updates.
      // Runtime access control remains enforced server-side after verified JWT/password login.
      founderRoleSyncSkipUntil.set(uid, now + FOUNDER_ROLE_SYNC_COOLDOWN_MS);
      if (isStaleProfileTriggerError(rpcErr)) {
        staleProfileTriggerDetected = true;
      }
      return false;
    }
    founderRoleSyncSkipUntil.set(uid, now + FOUNDER_ROLE_SYNC_COOLDOWN_MS);
    console.warn('[auth/verify] non-fatal admin role sync failed:', formatSupabaseError(rpcErr));
    return false;
  } catch (syncErr) {
    founderRoleSyncSkipUntil.set(uid, now + FOUNDER_ROLE_SYNC_COOLDOWN_MS);
    console.warn('[auth/verify] non-fatal admin role sync rejected:', formatSupabaseError(syncErr));
    return false;
  }
}

export async function sbVerifyAccessToken(
  token: string | undefined
): Promise<{ uid: string; role: UserRole; email: string } | null> {
  if (!token || !isSupabaseConfigured()) return null;
  try {
    const jwks = getJwksVerifier();
    const { url } = getSupabaseEnv();
    const { payload } = await jwtVerify(token, jwks, {
      issuer: `${url}/auth/v1`,
    });
    const uid = typeof payload.sub === 'string' ? payload.sub : '';
    const email = typeof payload.email === 'string' ? payload.email : '';
    if (!uid || !UUID_REGEX.test(uid)) return null;

    const admin = getAdminClient();
    const { data: profile, error } = await admin
      .from('profiles')
      .select('role, email')
      .eq('id', uid)
      .maybeSingle();
    if (error || !profile) return null;

    const resolvedEmail = String(profile.email || email);
    const shouldBeAdmin = profile.role === 'admin' || isFounderEmail(resolvedEmail);
    const role: UserRole = shouldBeAdmin ? 'admin' : 'student';
    if (shouldBeAdmin && profile.role !== 'admin') {
      void syncFounderAdminRole(admin, uid);
    }
    return { uid, role, email: resolvedEmail };
  } catch {
    return null;
  }
}

// ---------- Error Formatting & Schema Readiness ----------

const REQUIRED_TABLES = [
  'profiles',
  'levels',
  'lessons',
  'vocabulary',
  'exercises',
  'audio_files',
  'student_progress',
  'student_vocabulary',
  'exams',
  'exam_results',
  'achievements',
  'student_achievements',
  'certificates',
] as const;

export function formatSupabaseError(err: unknown): string {
  if (!err) return 'Unknown Supabase error';
  if (err instanceof Error) return err.message;
  if (typeof err === 'object') {
    const e = err as Record<string, unknown>;
    const code = typeof e.code === 'string' ? e.code : '';
    const message = typeof e.message === 'string' ? e.message : '';
    const details = typeof e.details === 'string' && e.details ? ` (${e.details})` : '';
    const hint = typeof e.hint === 'string' && e.hint ? ` — ${e.hint}` : '';
    if (message || code) {
      return `${code ? `[${code}] ` : ''}${message}${details}${hint}`.trim();
    }
    try {
      return JSON.stringify(err);
    } catch {
      return 'Unserializable Supabase error';
    }
  }
  return String(err);
}

export function isSchemaMissingError(err: unknown): boolean {
  const text = formatSupabaseError(err).toLowerCase();
  return (
    text.includes('pgrst205') ||
    text.includes('42p01') ||
    text.includes('could not find the table') ||
    text.includes('does not exist')
  );
}

let seedAttempted = false;
let seedInFlight: Promise<void> | null = null;
let lastSchemaCheckAt = 0;
let schemaReady = false;
let lastMissingTables: string[] = [];
let schemaWarningLogged = false;
const SCHEMA_RETRY_COOLDOWN_MS = 15_000;

export function getSupabaseSchemaStatus(): {
  ready: boolean;
  missingTables: string[];
} {
  return { ready: schemaReady, missingTables: lastMissingTables };
}

export function markSchemaMissing(tableOrMessage?: string) {
  schemaReady = false;
  lastSchemaCheckAt = Date.now();
  if (tableOrMessage && !lastMissingTables.includes(tableOrMessage)) {
    lastMissingTables = [...lastMissingTables, tableOrMessage];
  }
}

export async function sbEnsureSeeded(forceRecheck = false): Promise<void> {
  if (!isSupabaseConfigured()) return;
  if (seedAttempted && schemaReady && !forceRecheck) return;
  if (seedInFlight) return seedInFlight;

  const now = Date.now();
  if (
    !forceRecheck &&
    !schemaReady &&
    lastSchemaCheckAt > 0 &&
    now - lastSchemaCheckAt < SCHEMA_RETRY_COOLDOWN_MS
  ) {
    return;
  }

  seedInFlight = (async () => {
    const admin = getAdminClient();
    lastSchemaCheckAt = Date.now();
    try {
      const checks = await Promise.all(
        REQUIRED_TABLES.map(async (table) => {
          // Use GET with limit(1) instead of head:true so PostgREST returns full JSON PGRST205 error bodies.
          const { error } = await admin.from(table).select('*').limit(1);
          return { table, error };
        })
      );

      const missing = checks
        .filter((c) => c.error && isSchemaMissingError(c.error))
        .map((c) => c.table);
      const otherError = checks.find((c) => c.error && !isSchemaMissingError(c.error))?.error;

      if (missing.length > 0) {
        schemaReady = false;
        lastMissingTables = missing;
        if (!schemaWarningLogged || forceRecheck) {
          schemaWarningLogged = true;
          console.warn(
            `Supabase schema not initialized (${missing.join(', ')}). Run /supabase/supabase_final_migration.sql in your Supabase SQL Editor.`
          );
        }
        return;
      }

      if (otherError) {
        schemaReady = false;
        console.error('Supabase schema check failed:', formatSupabaseError(otherError));
        return;
      }

      schemaReady = true;
      lastMissingTables = [];
      schemaWarningLogged = false;

      // Paginate vocabulary reads because PostgREST caps responses at 1,000 rows by default
      const fetchAllVocabIds = async (): Promise<Set<string>> => {
        const ids = new Set<string>();
        const pageSize = 1000;
        for (let from = 0; ; from += pageSize) {
          const { data, error } = await admin
            .from('vocabulary')
            .select('id')
            .order('id')
            .range(from, from + pageSize - 1);
          if (error) throw new Error(formatSupabaseError(error));
          const rows = data || [];
          for (const r of rows) ids.add(String(r.id));
          if (rows.length < pageSize) break;
        }
        return ids;
      };

      // Resilient per-table seeding so partially populated databases finish cleanly without duplicates
      const [
        existingLevelsRes,
        existingAchRes,
        existingLessonsRes,
        existingVocabIds,
        existingExRes,
        existingExamsRes,
        existingAudioRes,
      ] = await Promise.all([
        admin.from('levels').select('code'),
        admin.from('achievements').select('id'),
        admin.from('lessons').select('id, grammar_explanation_uz, dialogue, listening_script_tr, listening_question'),
        fetchAllVocabIds(),
        admin.from('exercises').select('id'),
        admin.from('exams').select('level_code, questions'),
        admin.from('audio_files').select('level_code, title_uz'),
      ]);

      for (const r of [
        existingLevelsRes,
        existingAchRes,
        existingLessonsRes,
        existingExRes,
        existingExamsRes,
        existingAudioRes,
      ]) {
        if (r.error) throw new Error(formatSupabaseError(r.error));
      }

      const existingLevelCodes = new Set((existingLevelsRes.data || []).map((r) => String(r.code)));
      const missingLevels = LEVELS_META.filter((l) => !existingLevelCodes.has(l.code));
      if (missingLevels.length > 0) {
        const res = await admin.from('levels').upsert(
          missingLevels.map((l) => ({
            code: l.code,
            order_index: l.orderIndex,
            title_tr: l.titleTr,
            title_uz: l.titleUz,
            description_uz: l.descriptionUz,
            exam_pass_score: l.examPassScore,
          })),
          { onConflict: 'code' }
        );
        if (res.error) throw new Error(formatSupabaseError(res.error));
      }

      const existingAchIds = new Set((existingAchRes.data || []).map((r) => String(r.id)));
      const missingAch = ACHIEVEMENTS_SEED.filter((a) => !existingAchIds.has(a.id));
      if (missingAch.length > 0) {
        const res = await admin.from('achievements').upsert(
          missingAch.map((a) => ({
            id: a.id,
            title_uz: a.titleUz,
            description_uz: a.descriptionUz,
            xp_reward: a.xpReward,
          })),
          { onConflict: 'id' }
        );
        if (res.error) throw new Error(formatSupabaseError(res.error));
      }

      const existingLessonIds = new Set((existingLessonsRes.data || []).map((r) => String(r.id)));
      const missingLessons = LESSONS_SEED.filter((l) => !existingLessonIds.has(l.id));
      if (missingLessons.length > 0) {
        const res = await admin.from('lessons').upsert(
          missingLessons.map((l) => ({
            id: l.id,
            level_code: l.levelCode,
            order_in_level: l.orderInLevel,
            global_order: l.globalOrder,
            category_uz: l.categoryUz,
            duration_minutes: l.durationMinutes,
            title_tr: l.titleTr,
            title_uz: l.titleUz,
            summary_uz: l.summaryUz,
            grammar_title_uz: l.grammarTitleUz,
            grammar_explanation_uz: l.grammarExplanationUz,
            grammar_examples: l.grammarExamples,
            dialogue: l.dialogue,
            listening_script_tr: l.listeningScriptTr,
            listening_translation_uz: l.listeningTranslationUz,
            listening_question: l.listeningQuestion,
          })),
          { onConflict: 'id' }
        );
        if (res.error) throw new Error(formatSupabaseError(res.error));
      }

      const listeningQuestionMatchesSeed = (
        curQ: {
          promptUz?: unknown;
          options?: unknown;
          correctIndex?: unknown;
          questions?: unknown;
        } | null | undefined,
        seedQ: {
          promptUz: string;
          options: string[];
          correctIndex?: number;
          questions?: Array<{ promptUz: string; options: string[]; correctIndex?: number }>;
        }
      ): boolean => {
        if (!curQ || typeof curQ !== 'object') return false;
        const singleMatches = (
          a: { promptUz?: unknown; options?: unknown; correctIndex?: unknown } | null | undefined,
          b: { promptUz: string; options: string[]; correctIndex?: number }
        ): boolean => {
          if (!a || typeof a !== 'object') return false;
          if (String(a.promptUz ?? '') !== b.promptUz) return false;
          if (Number(a.correctIndex ?? -1) !== Number(b.correctIndex ?? -1)) return false;
          if (!Array.isArray(a.options) || a.options.length !== b.options.length) return false;
          return a.options.every((opt, idx) => String(opt ?? '') === b.options[idx]);
        };
        if (!singleMatches(curQ, seedQ)) return false;
        const seedList = Array.isArray(seedQ.questions) ? seedQ.questions : [];
        const curList = Array.isArray(curQ.questions) ? curQ.questions : [];
        if (seedList.length !== curList.length) return false;
        return seedList.every((item, idx) =>
          singleMatches(
            curList[idx] as { promptUz?: unknown; options?: unknown; correctIndex?: unknown },
            item
          )
        );
      };

      // Upgrade earlier seed explanations, dialogues, and listening scripts/questions without overwriting longer custom admin edits
      const existingLessonRows = (existingLessonsRes.data || []) as Array<{
        id: string;
        grammar_explanation_uz?: string | null;
        dialogue?: unknown[] | null;
        listening_script_tr?: string | null;
        listening_question?: {
          promptUz?: unknown;
          options?: unknown;
          correctIndex?: unknown;
          questions?: unknown[];
        } | null;
      }>;
      const existingLessonMap = new Map(existingLessonRows.map((r) => [String(r.id), r]));
      const lessonUpdates: Array<{ id: string; payload: Record<string, unknown> }> = [];
      for (const l of LESSONS_SEED) {
        const cur = existingLessonMap.get(l.id);
        if (!cur) continue;
        const payload: Record<string, unknown> = {};
        const curExp = String(cur.grammar_explanation_uz ?? '').trim();
        const seedExp = l.grammarExplanationUz.trim();
        if (curExp !== seedExp) {
          payload.grammar_explanation_uz = l.grammarExplanationUz;
          payload.grammar_examples = l.grammarExamples;
        }
        const curDialogueLen = Array.isArray(cur.dialogue) ? cur.dialogue.length : 0;
        if (curDialogueLen < 5 && l.dialogue.length >= 6) {
          payload.dialogue = l.dialogue;
        }
        const curListenLen = String(cur.listening_script_tr ?? '').trim().length;
        const curListenQCount = Array.isArray(cur.listening_question?.questions)
          ? cur.listening_question.questions.length
          : 1;
        const seedListenQCount = Array.isArray(l.listeningQuestion.questions)
          ? l.listeningQuestion.questions.length
          : 1;
        const listenQChanged = !listeningQuestionMatchesSeed(
          cur.listening_question,
          l.listeningQuestion
        );
        if (
          (curListenLen < 200 && l.listeningScriptTr.trim().length >= 260) ||
          (curListenQCount < 3 && seedListenQCount >= 4) ||
          listenQChanged
        ) {
          if (curListenLen < 200 && l.listeningScriptTr.trim().length >= 260) {
            payload.listening_script_tr = l.listeningScriptTr;
            payload.listening_translation_uz = l.listeningTranslationUz;
          }
          payload.listening_question = l.listeningQuestion;
        }
        if (Object.keys(payload).length > 0) {
          payload.updated_at = new Date().toISOString();
          lessonUpdates.push({ id: l.id, payload });
        }
      }
      if (lessonUpdates.length > 0) {
        const chunkSize = 10;
        for (let i = 0; i < lessonUpdates.length; i += chunkSize) {
          const chunk = lessonUpdates.slice(i, i + chunkSize);
          await Promise.all(
            chunk.map((item) => admin.from('lessons').update(item.payload).eq('id', item.id))
          );
        }
      }

      const missingVocabRows = LESSONS_SEED.flatMap((l) =>
        l.vocabulary
          .filter((v) => !existingVocabIds.has(v.id))
          .map((v) => ({
            id: v.id,
            lesson_id: l.id,
            word_tr: v.wordTr,
            pronunciation_uz: v.pronunciationUz,
            meaning_uz: v.meaningUz,
            example_tr: v.exampleTr,
            example_uz: v.exampleUz,
          }))
      );
      if (missingVocabRows.length > 0) {
        const chunkSize = 300;
        for (let i = 0; i < missingVocabRows.length; i += chunkSize) {
          const chunk = missingVocabRows.slice(i, i + chunkSize);
          const res = await admin.from('vocabulary').upsert(chunk, { onConflict: 'id' });
          if (res.error) throw new Error(formatSupabaseError(res.error));
        }
      }

      const existingExIds = new Set((existingExRes.data || []).map((r) => String(r.id)));
      const missingExRows = LESSONS_SEED.flatMap((l) =>
        l.exercises
          .filter((ex) => !existingExIds.has(ex.id))
          .map((ex) => ({
            id: ex.id,
            lesson_id: l.id,
            type: ex.type,
            prompt_uz: ex.promptUz,
            sentence_tr: ex.sentenceTr ?? null,
            options: ex.options ?? null,
            correct_answer: ex.correctAnswer ?? '',
            explanation_uz: ex.explanationUz,
          }))
      );
      if (missingExRows.length > 0) {
        const res = await admin.from('exercises').upsert(missingExRows, { onConflict: 'id' });
        if (res.error) throw new Error(formatSupabaseError(res.error));
      }

      const existingExamMap = new Map<string, Array<Record<string, unknown>>>(
        (existingExamsRes.data || []).map((r) => [
          String(r.level_code),
          Array.isArray(r.questions) ? (r.questions as Array<Record<string, unknown>>) : [],
        ])
      );
      const examDinlemeMatchesSeed = (
        curQuestions: Array<Record<string, unknown>>,
        seedQuestions: Array<{
          sectionUz?: string;
          promptUz: string;
          options: string[];
          correctIndex: number;
        }>
      ): boolean => {
        const curDinleme = curQuestions.filter((q) => String(q.sectionUz ?? '') === 'Dinleme');
        const seedDinleme = seedQuestions.filter((q) => String(q.sectionUz ?? '') === 'Dinleme');
        if (curDinleme.length !== seedDinleme.length) return false;
        return seedDinleme.every((sq, idx) => {
          const cq = curDinleme[idx];
          if (!cq) return false;
          if (String(cq.promptUz ?? '') !== sq.promptUz) return false;
          if (Number(cq.correctIndex) !== sq.correctIndex) return false;
          const cOpts = Array.isArray(cq.options) ? cq.options : [];
          if (cOpts.length !== sq.options.length) return false;
          return sq.options.every((opt, oIdx) => String(cOpts[oIdx] ?? '') === opt);
        });
      };
      const examsToUpsert = EXAMS_SEED.filter((ex) => {
        const curQs = existingExamMap.get(ex.levelCode);
        if (!curQs || curQs.length < ex.questions.length) return true;
        return !examDinlemeMatchesSeed(curQs, ex.questions);
      });
      if (examsToUpsert.length > 0) {
        const res = await admin.from('exams').upsert(
          examsToUpsert.map((ex) => ({
            level_code: ex.levelCode,
            title_uz: ex.titleUz,
            duration_minutes: ex.durationMinutes,
            pass_score: ex.passScore,
            questions: ex.questions,
          })),
          { onConflict: 'level_code' }
        );
        if (res.error) throw new Error(formatSupabaseError(res.error));
      }

      const existingAudioKeys = new Set(
        (existingAudioRes.data || []).map(
          (a) => `${String(a.level_code)}|${String(a.title_uz).trim().toLowerCase()}`
        )
      );
      const missingAudio = AUDIO_LIBRARY_SEED.filter(
        (t) => !existingAudioKeys.has(`${t.levelCode}|${t.titleUz.trim().toLowerCase()}`)
      );
      if (missingAudio.length > 0) {
        const res = await admin.from('audio_files').insert(
          missingAudio.map((t) => ({
            lesson_id: t.lessonId ?? null,
            level_code: t.levelCode,
            title_uz: t.titleUz,
            transcript_tr: t.transcriptTr,
            translation_uz: t.translationUz,
            duration_label: t.durationLabel,
          }))
        );
        // Ignore 23505 unique conflict when two server instances seed concurrently
        if (res.error && res.error.code !== '23505') {
          throw new Error(formatSupabaseError(res.error));
        }
      }

      seedAttempted = true;
    } catch (err) {
      console.error('Supabase seed error:', formatSupabaseError(err));
    } finally {
      seedInFlight = null;
    }
  })();

  return seedInFlight;
}

// ---------- Auth & Profile ----------

export async function sbRegisterStudent(params: {
  fullName: string;
  email: string;
  password: string;
  startingLevel?: LevelCode;
}): Promise<{ token: string; user: UserProfile }> {
  const admin = getAdminClient();
  const auth = getAuthClient();
  const email = params.email.trim().toLowerCase();

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password: params.password,
    email_confirm: true,
    user_metadata: { full_name: params.fullName.trim() },
  });
  if (createErr || !created.user) {
    if (createErr?.message?.toLowerCase().includes('already')) {
      throw new Error('EMAIL_EXISTS');
    }
    throw new Error(`SUPABASE_REGISTER_ERROR: ${formatSupabaseError(createErr)}`);
  }

  const now = new Date().toISOString();
  // Role is ALWAYS hardcoded to 'student' on public registration.
  const { data: profile, error: profErr } = await admin
    .from('profiles')
    .upsert(
      {
        id: created.user.id,
        full_name: params.fullName.trim(),
        email,
        role: 'student',
        current_level: params.startingLevel || 'A1',
        xp: 0,
        streak_days: 1,
        last_active_at: now,
      },
      { onConflict: 'id' }
    )
    .select('*')
    .single();
  if (profErr || !profile) {
    throw new Error(`SUPABASE_PROFILE_CREATE_ERROR: ${formatSupabaseError(profErr)}`);
  }

  const { data: sessionData, error: signInErr } = await auth.auth.signInWithPassword({
    email,
    password: params.password,
  });
  if (signInErr || !sessionData.session) {
    throw new Error(`SUPABASE_SIGNIN_ERROR: ${formatSupabaseError(signInErr)}`);
  }

  return {
    token: sessionData.session.access_token,
    user: { ...mapProfile(profile), role: 'student' },
  };
}

export async function sbLoginUser(params: {
  email: string;
  password: string;
}): Promise<{ token: string; user: UserProfile }> {
  const auth = getAuthClient();
  const admin = getAdminClient();
  const email = params.email.trim().toLowerCase();

  const { data, error } = await auth.auth.signInWithPassword({
    email,
    password: params.password,
  });
  if (error || !data.session || !data.user) {
    const classified = classifyAuthError(error);
    console.warn('[auth/login] signInWithPassword failed:', {
      code: error?.code || null,
      status: error?.status || null,
      classified: classified.message,
    });
    throw classified;
  }

  let profileRow: Record<string, unknown> | null = null;
  const { data: existing, error: fetchErr } = await admin
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .maybeSingle();

  if (fetchErr) {
    console.error('[auth/login] admin profiles select failed:', formatSupabaseError(fetchErr));
    // Fallback strictly to the authenticated user's own RLS-scoped row
    const userClient = getUserScopedClient(data.session.access_token);
    const { data: ownRow, error: ownErr } = await userClient
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();
    if (ownErr) {
      console.error('[auth/login] user-scoped profiles select failed:', formatSupabaseError(ownErr));
      throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(fetchErr)}`);
    }
    profileRow = ownRow;
  } else {
    profileRow = existing;
  }

  const founderAccount = isFounderEmail(email);

  if (!profileRow) {
    const newProfilePayload = {
      id: data.user.id,
      full_name: String(data.user.user_metadata?.full_name || email.split('@')[0]),
      email,
      role: founderAccount ? 'admin' : 'student',
      current_level: 'A1',
    };
    const { data: created, error: createErr } = await admin
      .from('profiles')
      .insert(newProfilePayload)
      .select('*')
      .single();

    if (createErr || !created) {
      const errCode = (createErr as { code?: string } | null)?.code;
      if (errCode === '23505') {
        // Race condition or pre-existing row: re-fetch by verified id
        const { data: refetched } = await admin
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();
        if (refetched) {
          profileRow = refetched;
        }
      }
      if (!profileRow) {
        console.error('[auth/login] profiles insert failed:', formatSupabaseError(createErr));
        throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(createErr)}`);
      }
    } else {
      profileRow = created;
    }
  } else {
    if (founderAccount && profileRow.role !== 'admin') {
      await syncFounderAdminRole(admin, data.user.id);
      profileRow = { ...profileRow, role: 'admin' };
    }
    // Non-fatal: never block a verified login because of a cosmetic timestamp update
    if (!staleProfileTriggerDetected) {
      const nextActiveAt = new Date().toISOString();
      const { error: updErr } = await admin
        .from('profiles')
        .update({ last_active_at: nextActiveAt })
        .eq('id', data.user.id);
      if (updErr) {
        if (isStaleProfileTriggerError(updErr)) {
          // Remote DB trigger still blocks direct service_role updates on last_active_at
          staleProfileTriggerDetected = true;
        } else {
          console.warn('[auth/login] non-fatal profile update failed:', formatSupabaseError(updErr));
        }
      } else {
        profileRow = { ...profileRow, last_active_at: nextActiveAt };
      }
    }
  }

  if (!profileRow) {
    throw new Error('SUPABASE_PROFILE_ERROR: Profile row not found');
  }

  if (founderAccount && profileRow.role !== 'admin') {
    profileRow = { ...profileRow, role: 'admin' };
  }

  return {
    token: data.session.access_token,
    user: mapProfile(profileRow),
  };
}

export async function sbRequestPasswordReset(email: string): Promise<void> {
  const auth = getAuthClient();
  const redirectTo = process.env.APP_URL?.trim() || undefined;
  const { error } = await auth.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
    redirectTo,
  });
  if (error) throw new Error(formatSupabaseError(error));
}

export async function sbGetUserById(userId: string): Promise<UserProfile | null> {
  assertUuid(userId);
  const admin = getAdminClient();
  const { data, error } = await admin.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(error)}`);
  if (!data) return null;
  const mapped = mapProfile(data);
  if (isFounderEmail(mapped.email) && mapped.role !== 'admin') {
    return { ...mapped, role: 'admin' };
  }
  return mapped;
}

export async function sbUpdateOwnProfile(
  userId: string,
  patch: { fullName?: string; currentLevel?: LevelCode }
): Promise<UserProfile> {
  assertUuid(userId);
  const admin = getAdminClient();
  const updatePayload: Record<string, unknown> = {};
  if (patch.fullName !== undefined) updatePayload.full_name = patch.fullName.trim();
  if (patch.currentLevel !== undefined) updatePayload.current_level = patch.currentLevel;
  if (Object.keys(updatePayload).length === 0) {
    const existing = await sbGetUserById(userId);
    if (!existing) throw new Error('USER_NOT_FOUND');
    return existing;
  }
  const { data, error } = await admin
    .from('profiles')
    .update(updatePayload)
    .eq('id', userId)
    .select('*')
    .single();
  if (error || !data) throw new Error(`SUPABASE_PROFILE_UPDATE_ERROR: ${formatSupabaseError(error)}`);
  return mapProfile(data);
}

// ---------- Levels, Lessons & Audio ----------

export async function sbGetLevels(): Promise<LevelInfo[]> {
  const admin = getAdminClient();
  const { data, error } = await admin.from('levels').select('*').order('order_index');
  if (error) throw new Error(`SUPABASE_LEVELS_ERROR: ${formatSupabaseError(error)}`);
  return (data || []).map((row) => ({
    code: row.code as LevelCode,
    orderIndex: Number(row.order_index),
    titleTr: String(row.title_tr),
    titleUz: String(row.title_uz),
    descriptionUz: String(row.description_uz),
    examPassScore: Number(row.exam_pass_score || 70),
    totalLessons: 10,
  }));
}

export async function sbListLessonSummaries(userId?: string): Promise<LessonSummary[]> {
  if (userId) assertUuid(userId);
  const admin = getAdminClient();
  const fetchAllVocabLessonIds = async (): Promise<string[]> => {
    const lessonIds: string[] = [];
    const pageSize = 1000;
    for (let from = 0; ; from += pageSize) {
      const { data, error } = await admin
        .from('vocabulary')
        .select('lesson_id')
        .order('id')
        .range(from, from + pageSize - 1);
      if (error) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(error)}`);
      const rows = data || [];
      for (const v of rows) lessonIds.push(String(v.lesson_id));
      if (rows.length < pageSize) break;
    }
    return lessonIds;
  };

  const [lessonsRes, vocabLessonIds, exRes] = await Promise.all([
    admin.from('lessons').select('*').order('global_order'),
    fetchAllVocabLessonIds(),
    admin.from('exercises').select('lesson_id'),
  ]);
  if (lessonsRes.error) throw new Error(`SUPABASE_LESSONS_ERROR: ${formatSupabaseError(lessonsRes.error)}`);
  if (exRes.error) throw new Error(`SUPABASE_EXERCISES_ERROR: ${formatSupabaseError(exRes.error)}`);
  const lessonsData = lessonsRes.data || [];
  if (lessonsData.length === 0) return [];

  const vocabCounts = new Map<string, number>();
  for (const lessonId of vocabLessonIds) {
    vocabCounts.set(lessonId, (vocabCounts.get(lessonId) || 0) + 1);
  }
  const exCounts = new Map<string, number>();
  for (const e of exRes.data || []) {
    exCounts.set(e.lesson_id, (exCounts.get(e.lesson_id) || 0) + 1);
  }

  const progMap = new Map<string, { completed: boolean; score: number }>();
  if (userId) {
    const { data: progRows, error: progErr } = await admin
      .from('student_progress')
      .select('lesson_id, completed, exercise_score')
      .eq('user_id', userId);
    if (progErr) throw new Error(`SUPABASE_PROGRESS_ERROR: ${formatSupabaseError(progErr)}`);
    for (const p of progRows || []) {
      progMap.set(p.lesson_id, { completed: Boolean(p.completed), score: Number(p.exercise_score || 0) });
    }
  }

  return lessonsData.map((l) => ({
    id: String(l.id),
    levelCode: l.level_code as LevelCode,
    orderInLevel: Number(l.order_in_level),
    globalOrder: Number(l.global_order),
    categoryUz: String(l.category_uz),
    durationMinutes: Number(l.duration_minutes || 25),
    titleTr: String(l.title_tr),
    titleUz: String(l.title_uz),
    summaryUz: String(l.summary_uz),
    vocabCount: vocabCounts.get(l.id) || 0,
    exerciseCount: exCounts.get(l.id) || 0,
    completed: progMap.get(l.id)?.completed || false,
    exerciseScore: progMap.get(l.id)?.score,
  }));
}

export async function sbGetLessonById(lessonId: string): Promise<Lesson | null> {
  assertLessonId(lessonId);
  const admin = getAdminClient();
  const [lessonRes, vocabRes, exRes] = await Promise.all([
    admin.from('lessons').select('*').eq('id', lessonId).maybeSingle(),
    admin.from('vocabulary').select('*').eq('lesson_id', lessonId).order('id'),
    // Explicitly omit correct_answer and explanation_uz from student lesson payload
    admin
      .from('exercises')
      .select('id, type, prompt_uz, sentence_tr, options')
      .eq('lesson_id', lessonId),
  ]);
  if (lessonRes.error) throw new Error(`SUPABASE_LESSONS_ERROR: ${formatSupabaseError(lessonRes.error)}`);
  if (vocabRes.error) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(vocabRes.error)}`);
  if (exRes.error) throw new Error(`SUPABASE_EXERCISES_ERROR: ${formatSupabaseError(exRes.error)}`);
  const l = lessonRes.data;
  if (!l) return null;
  const rawListening = l.listening_question as {
    promptUz?: string;
    options?: string[];
    questions?: Array<{ promptUz?: string; options?: string[] }>;
  } | null;
  return {
    id: String(l.id),
    levelCode: l.level_code as LevelCode,
    orderInLevel: Number(l.order_in_level),
    globalOrder: Number(l.global_order),
    categoryUz: String(l.category_uz),
    durationMinutes: Number(l.duration_minutes || 25),
    titleTr: String(l.title_tr),
    titleUz: String(l.title_uz),
    summaryUz: String(l.summary_uz),
    grammarTitleUz: String(l.grammar_title_uz),
    grammarExplanationUz: String(l.grammar_explanation_uz),
    grammarExamples: (l.grammar_examples as Lesson['grammarExamples']) || [],
    dialogue: (l.dialogue as Lesson['dialogue']) || [],
    listeningScriptTr: String(l.listening_script_tr),
    listeningTranslationUz: String(l.listening_translation_uz),
    // Strip correctIndex from public/student response (both top-level and sequential questions)
    listeningQuestion: {
      promptUz: String(rawListening?.promptUz || ''),
      options: Array.isArray(rawListening?.options) ? rawListening.options.map(String) : [],
      questions: Array.isArray(rawListening?.questions)
        ? rawListening.questions.map((item) => ({
            promptUz: String(item?.promptUz || ''),
            options: Array.isArray(item?.options) ? item.options.map(String) : [],
          }))
        : undefined,
    },
    vocabulary: (vocabRes.data || []).map((v) => ({
      id: String(v.id),
      wordTr: String(v.word_tr),
      pronunciationUz: String(v.pronunciation_uz),
      meaningUz: String(v.meaning_uz),
      exampleTr: String(v.example_tr),
      exampleUz: String(v.example_uz),
    })),
    exercises: (exRes.data || []).map((item) => ({
      id: String(item.id),
      type: item.type as 'multiple_choice' | 'fill_blank',
      promptUz: String(item.prompt_uz),
      sentenceTr: item.sentence_tr ?? undefined,
      options: (item.options as string[] | null) ?? undefined,
    })),
    updatedAt: l.updated_at ? String(l.updated_at) : undefined,
  };
}

export async function sbCheckLessonExercises(
  lessonId: string,
  answers: Record<string, string>
): Promise<ExerciseCheckResult> {
  assertLessonId(lessonId);
  const admin = getAdminClient();
  const [lessonRes, exRes] = await Promise.all([
    admin.from('lessons').select('id').eq('id', lessonId).maybeSingle(),
    admin
      .from('exercises')
      .select('id, correct_answer, explanation_uz')
      .eq('lesson_id', lessonId),
  ]);
  if (lessonRes.error) throw new Error(`SUPABASE_LESSONS_ERROR: ${formatSupabaseError(lessonRes.error)}`);
  if (exRes.error) throw new Error(`SUPABASE_EXERCISES_ERROR: ${formatSupabaseError(exRes.error)}`);
  if (!lessonRes.data) throw new Error('LESSON_NOT_FOUND');

  const rows = exRes.data || [];
  const validIds = new Set(rows.map((r) => String(r.id)));
  for (const key of Object.keys(answers)) {
    if (!validIds.has(key)) {
      throw new Error('INVALID_EXERCISE_KEY');
    }
  }

  const normEx = (s: string) =>
    s
      .normalize('NFC')
      .replace(/[’‘`´]/g, "'")
      .replace(/\s+/g, ' ')
      .toLocaleLowerCase('tr-TR')
      .trim();

  let correctCount = 0;
  const feedback = rows.map((r) => {
    const id = String(r.id);
    const target = normEx(String(r.correct_answer || ''));
    const given = normEx(String(answers[id] || ''));
    const isCorrect = Boolean(given && target && given === target);
    if (isCorrect) correctCount += 1;
    return {
      exerciseId: id,
      isCorrect,
      correctAnswer: String(r.correct_answer || ''),
      explanationUz: String(r.explanation_uz || ''),
    };
  });

  const totalCount = rows.length;
  const score = totalCount === 0 ? 100 : Math.round((correctCount / totalCount) * 100);
  return { score, correctCount, totalCount, feedback };
}

/**
 * Server-only helper returning exercises WITH correctAnswer and explanationUz for authoritative grading.
 * Never send these fields directly to clients before submission.
 */
export async function sbGetLessonExercisesWithAnswers(
  lessonId: string,
): Promise<Lesson['exercises']> {
  assertLessonId(lessonId);
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('exercises')
    .select('id, type, prompt_uz, sentence_tr, options, correct_answer, explanation_uz')
    .eq('lesson_id', lessonId);
  if (error) throw new Error(`SUPABASE_EXERCISES_ERROR: ${formatSupabaseError(error)}`);
  return (data || []).map((item) => ({
    id: String(item.id),
    type: item.type as 'multiple_choice' | 'fill_blank',
    promptUz: String(item.prompt_uz),
    sentenceTr: item.sentence_tr ?? undefined,
    options: (item.options as string[] | null) ?? undefined,
    correctAnswer: String(item.correct_answer ?? ''),
    explanationUz: String(item.explanation_uz ?? ''),
  }));
}

export async function sbCheckLessonListening(
  lessonId: string,
  selectedIndex: number,
  questionIndex = 0
): Promise<ListeningCheckResult> {
  assertLessonId(lessonId);
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('lessons')
    .select('listening_question')
    .eq('id', lessonId)
    .maybeSingle();
  if (error) throw new Error(`SUPABASE_LESSONS_ERROR: ${formatSupabaseError(error)}`);
  if (!data) throw new Error('LESSON_NOT_FOUND');

  const raw = data.listening_question as {
    options?: string[];
    correctIndex?: number;
    questions?: Array<{ options?: string[]; correctIndex?: number }>;
  } | null;
  const items =
    Array.isArray(raw?.questions) && raw.questions.length > 0
      ? raw.questions
      : raw
        ? [raw]
        : [];
  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= items.length) {
    throw new Error('INVALID_ANSWER_INDEX');
  }
  const q = items[questionIndex];
  const optionsLen = Array.isArray(q?.options) ? q.options.length : 0;
  const correctIndex = Number(q?.correctIndex ?? -1);
  if (
    !Number.isInteger(selectedIndex) ||
    selectedIndex < 0 ||
    selectedIndex >= optionsLen
  ) {
    throw new Error('INVALID_ANSWER_INDEX');
  }
  return {
    isCorrect: selectedIndex === correctIndex,
    correctIndex,
    questionIndex,
  };
}

export async function sbListAudioTracks(): Promise<AudioTrack[]> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('audio_files')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(`SUPABASE_AUDIO_ERROR: ${formatSupabaseError(error)}`);
  return (data || []).map((t) => mapAudioTrack(t));
}

export async function sbGetCurriculumOutlineForAI(): Promise<string> {
  const summaries = await sbListLessonSummaries();
  return summaries
    .map((l) => `${l.levelCode} #${l.orderInLevel} (${l.id}): ${l.titleTr} — ${l.titleUz}`)
    .join('\n');
}

// ---------- Progress, Achievements & Dashboard ----------

async function adjustProfileXpAtomic(userId: string, delta: number): Promise<number> {
  const admin = getAdminClient();
  const { data, error } = await admin.rpc('award_xp_atomic', {
    target_user_id: userId,
    delta,
  });
  if (!error) {
    return Number(data ?? 0);
  }

  const formatted = formatSupabaseError(error);
  const isStaleRoleCheckError =
    formatted.includes('[42501]') && formatted.toLowerCase().includes('only server service_role may adjust xp');

  if (!isStaleRoleCheckError) {
    throw new Error(`SUPABASE_XP_RPC_ERROR: ${formatted}`);
  }

  // Fallback for remote databases whose award_xp_atomic still checks only the deprecated
  // request.jwt.claim.role GUC instead of request.jwt.claims / current_setting('role', true).
  // Uses optimistic concurrency (compare-and-swap on xp) to prevent lost updates.
  const now = new Date().toISOString();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: prof, error: readErr } = await admin
      .from('profiles')
      .select('xp')
      .eq('id', userId)
      .single();
    if (readErr || !prof) {
      throw new Error(`SUPABASE_XP_RPC_ERROR: ${formatSupabaseError(readErr || error)}`);
    }
    const currentXp = Number(prof.xp ?? 0);
    const nextXp = Math.max(0, currentXp + delta);
    const { data: updated, error: updErr } = await admin
      .from('profiles')
      .update({ xp: nextXp, last_active_at: now })
      .eq('id', userId)
      .eq('xp', currentXp)
      .select('xp')
      .maybeSingle();
    if (updErr) {
      throw new Error(`SUPABASE_XP_RPC_ERROR: ${formatted} | Fallback failed: ${formatSupabaseError(updErr)}`);
    }
    if (updated) {
      return Number(updated.xp ?? nextXp);
    }
  }

  throw new Error(`SUPABASE_XP_RPC_ERROR: ${formatted} | Concurrent XP update conflict`);
}

async function unlockAchievementSb(userId: string, achId: string): Promise<Achievement | null> {
  const admin = getAdminClient();
  const meta = ACHIEVEMENTS_SEED.find((a) => a.id === achId);
  if (!meta) return null;
  const now = new Date().toISOString();

  // Atomic insert-or-ignore: only awards XP if THIS call actually unlocked the achievement
  const { data: inserted, error: insErr } = await admin
    .from('student_achievements')
    .upsert(
      { user_id: userId, achievement_id: achId, unlocked_at: now },
      { onConflict: 'user_id,achievement_id', ignoreDuplicates: true }
    )
    .select('achievement_id');
  if (insErr) throw new Error(`SUPABASE_ACHIEVEMENT_INSERT_ERROR: ${formatSupabaseError(insErr)}`);
  if (!inserted || inserted.length === 0) return null;

  await adjustProfileXpAtomic(userId, meta.xpReward);
  return { ...meta, unlocked: true, unlockedAt: now };
}

export async function sbGetStudentDashboard(userId: string): Promise<DashboardData> {
  assertUuid(userId);
  const admin = getAdminClient();
  const [profRes, progRes, vocabRes, examRes, certRes, achRes, summaries] = await Promise.all([
    admin.from('profiles').select('*').eq('id', userId).maybeSingle(),
    admin.from('student_progress').select('*').eq('user_id', userId),
    admin.from('student_vocabulary').select('vocab_id').eq('user_id', userId),
    admin.from('exam_results').select('*').eq('user_id', userId).order('submitted_at', { ascending: false }),
    admin.from('certificates').select('*').eq('user_id', userId).order('issued_at', { ascending: false }),
    admin.from('student_achievements').select('*').eq('user_id', userId),
    sbListLessonSummaries(userId),
  ]);

  for (const r of [profRes, progRes, vocabRes, examRes, certRes, achRes]) {
    if (r.error) throw new Error(`SUPABASE_DASHBOARD_ERROR: ${formatSupabaseError(r.error)}`);
  }
  if (!profRes.data) throw new Error('USER_NOT_FOUND');

  const progRows = progRes.data || [];
  const vocabRows = vocabRes.data || [];
  const examRows = examRes.data || [];
  const certRows = certRes.data || [];
  const achRows = achRes.data || [];

  const completedIds = progRows.filter((p) => p.completed).map((p) => String(p.lesson_id));
  const lessonScores: Record<string, number> = {};
  for (const p of progRows) {
    lessonScores[String(p.lesson_id)] = Number(p.exercise_score || 0);
  }
  const masteredVocabIds = vocabRows.map((v) => String(v.vocab_id));
  const attempts: ExamAttemptResult[] = examRows.map((r) => ({
    id: String(r.id),
    userId: String(r.user_id),
    levelCode: r.level_code as LevelCode,
    score: Number(r.score),
    passed: Boolean(r.passed),
    correctCount: Number(r.correct_count),
    totalCount: Number(r.total_count),
    submittedAt: String(r.submitted_at),
  }));
  const certificates = certRows.map((c) => mapCert(c));

  const levelProgress = LEVELS_META.map((lvl) => {
    const levelLessons = summaries.filter((l) => l.levelCode === lvl.code);
    const completedCount = levelLessons.filter((l) => completedIds.includes(l.id)).length;
    const lvlAttempts = attempts.filter((a) => a.levelCode === lvl.code);
    const bestExamScore = lvlAttempts.length > 0 ? Math.max(...lvlAttempts.map((a) => a.score)) : null;
    const examPassed = lvlAttempts.some((a) => a.passed);
    return {
      code: lvl.code,
      titleUz: lvl.titleUz,
      completedCount,
      totalCount: levelLessons.length || 10,
      bestExamScore,
      examPassed,
    };
  });

  const unlockedMap = new Map<string, string>();
  for (const a of achRows) unlockedMap.set(String(a.achievement_id), String(a.unlocked_at));
  const achievements: Achievement[] = ACHIEVEMENTS_SEED.map((a) => ({
    ...a,
    unlocked: unlockedMap.has(a.id),
    unlockedAt: unlockedMap.get(a.id),
  }));

  const nextLesson = summaries.find((l) => !completedIds.includes(l.id)) ?? null;
  const totalLessons = summaries.length || 50;

  return {
    profile: mapProfile(profRes.data),
    completedLessonIds: completedIds,
    masteredVocabIds,
    lessonScores,
    levelProgress,
    examHistory: attempts,
    certificates,
    achievements,
    nextLesson,
    totalLessons,
    overallPercent: Math.round((completedIds.length / totalLessons) * 100),
  };
}

export async function sbCompleteLesson(
  userId: string,
  lessonId: string,
  exerciseAnswers?: Record<string, string>
) {
  assertUuid(userId);
  assertLessonId(lessonId);
  const admin = getAdminClient();

  // Verify the lesson actually exists before recording progress or XP
  const { data: lessonExists, error: lessonErr } = await admin
    .from('lessons')
    .select('id')
    .eq('id', lessonId)
    .maybeSingle();
  if (lessonErr) throw new Error(`SUPABASE_LESSONS_ERROR: ${formatSupabaseError(lessonErr)}`);
  if (!lessonExists) throw new Error('LESSON_NOT_FOUND');

  const { data: existing, error: existErr } = await admin
    .from('student_progress')
    .select('completed, exercise_score')
    .eq('user_id', userId)
    .eq('lesson_id', lessonId)
    .maybeSingle();
  if (existErr) throw new Error(`SUPABASE_PROGRESS_ERROR: ${formatSupabaseError(existErr)}`);

  // Compute exercise score strictly on the server when answers are submitted
  let score = Number(existing?.exercise_score || 0);
  if (exerciseAnswers && Object.keys(exerciseAnswers).length > 0) {
    const checked = await sbCheckLessonExercises(lessonId, exerciseAnswers);
    score = Math.max(score, checked.score);
  }

  const now = new Date().toISOString();
  let newlyCompleted = false;

  if (!existing) {
    const { data: inserted, error: insErr } = await admin
      .from('student_progress')
      .upsert(
        {
          user_id: userId,
          lesson_id: lessonId,
          completed: true,
          exercise_score: score,
          completed_at: now,
        },
        { onConflict: 'user_id,lesson_id', ignoreDuplicates: true }
      )
      .select('lesson_id');
    if (insErr) throw new Error(`SUPABASE_PROGRESS_UPDATE_ERROR: ${formatSupabaseError(insErr)}`);
    newlyCompleted = Boolean(inserted && inserted.length > 0);
  } else if (!existing.completed) {
    const { data: transitioned, error: trErr } = await admin
      .from('student_progress')
      .update({ completed: true, exercise_score: score, completed_at: now })
      .eq('user_id', userId)
      .eq('lesson_id', lessonId)
      .eq('completed', false)
      .select('lesson_id');
    if (trErr) throw new Error(`SUPABASE_PROGRESS_UPDATE_ERROR: ${formatSupabaseError(trErr)}`);
    newlyCompleted = Boolean(transitioned && transitioned.length > 0);
  }

  if (!newlyCompleted && score > Number(existing?.exercise_score || 0)) {
    const { error: scoreUpdErr } = await admin
      .from('student_progress')
      .update({ exercise_score: score })
      .eq('user_id', userId)
      .eq('lesson_id', lessonId);
    if (scoreUpdErr) throw new Error(`SUPABASE_PROGRESS_UPDATE_ERROR: ${formatSupabaseError(scoreUpdErr)}`);
  }

  let nextXp: number;
  if (newlyCompleted) {
    nextXp = await adjustProfileXpAtomic(userId, 40);
  } else {
    const { data: prof, error: profErr } = await admin
      .from('profiles')
      .select('xp')
      .eq('id', userId)
      .single();
    if (profErr) throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(profErr)}`);
    nextXp = Number(prof?.xp || 0);
  }

  const { data: completedRows, error: countErr } = await admin
    .from('student_progress')
    .select('lesson_id')
    .eq('user_id', userId)
    .eq('completed', true);
  if (countErr) throw new Error(`SUPABASE_PROGRESS_ERROR: ${formatSupabaseError(countErr)}`);
  const completedCount = completedRows?.length ?? 0;

  const unlockedAchievements: Achievement[] = [];
  if (completedCount >= 1) {
    const a = await unlockAchievementSb(userId, 'first-lesson');
    if (a) unlockedAchievements.push(a);
  }
  if (completedCount >= 10) {
    const a = await unlockAchievementSb(userId, 'ten-lessons');
    if (a) unlockedAchievements.push(a);
  }

  return {
    completed: true,
    xp: nextXp,
    completedCount,
    unlockedAchievements,
  };
}

export async function sbToggleMasteredVocab(userId: string, vocabId: string) {
  assertUuid(userId);
  const cleanVocabId = vocabId.trim();
  const admin = getAdminClient();

  // Verify vocab item exists before mutating mastery or XP
  const { data: vocabExists, error: vErr } = await admin
    .from('vocabulary')
    .select('id')
    .eq('id', cleanVocabId)
    .maybeSingle();
  if (vErr) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(vErr)}`);
  if (!vocabExists) throw new Error('VOCAB_NOT_FOUND');

  let mastered = false;
  // Atomic delete first: reclaim 5 XP only if this request actually removed an awarded row
  const { data: deletedRows, error: delErr } = await admin
    .from('student_vocabulary')
    .delete()
    .eq('user_id', userId)
    .eq('vocab_id', cleanVocabId)
    .select('xp_awarded');
  if (delErr) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(delErr)}`);

  if (deletedRows && deletedRows.length > 0) {
    if (deletedRows[0].xp_awarded) {
      await adjustProfileXpAtomic(userId, -5);
    }
  } else {
    const { data: insertedRows, error: insErr } = await admin
      .from('student_vocabulary')
      .upsert(
        { user_id: userId, vocab_id: cleanVocabId, xp_awarded: true },
        { onConflict: 'user_id,vocab_id', ignoreDuplicates: true }
      )
      .select('vocab_id');
    if (insErr) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(insErr)}`);
    mastered = true;
    if (insertedRows && insertedRows.length > 0) {
      await adjustProfileXpAtomic(userId, 5);
    }
  }

  const { data: allRows, error: cntErr } = await admin
    .from('student_vocabulary')
    .select('vocab_id')
    .eq('user_id', userId);
  if (cntErr) throw new Error(`SUPABASE_VOCAB_ERROR: ${formatSupabaseError(cntErr)}`);
  const masteredCount = allRows?.length ?? 0;

  const unlockedAchievements: Achievement[] = [];
  if (masteredCount >= 25) {
    const a = await unlockAchievementSb(userId, 'vocab-25');
    if (a) unlockedAchievements.push(a);
  }
  return { mastered, masteredCount, unlockedAchievements };
}

export async function sbRecordAiInteraction(userId: string): Promise<Achievement[]> {
  assertUuid(userId);
  const a = await unlockAchievementSb(userId, 'ai-partner');
  return a ? [a] : [];
}

// ---------- Exams & Automated Certificates ----------

export async function sbListPublicExams() {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('exams')
    .select('level_code, title_uz, duration_minutes, pass_score, questions');
  if (error) throw new Error(`SUPABASE_EXAMS_ERROR: ${formatSupabaseError(error)}`);
  const order = new Map(LEVELS_META.map((l) => [l.code, l.orderIndex]));
  return (data || [])
    .map((e) => {
      const qs = Array.isArray(e.questions) ? (e.questions as ExamQuestionFull[]) : [];
      const topicSet = new Set(qs.map((q) => q.lessonId || q.topicUz).filter(Boolean));
      return {
        levelCode: e.level_code as LevelCode,
        titleUz: String(e.title_uz),
        descriptionUz: EXAMS_SEED.find((s) => s.levelCode === e.level_code)?.descriptionUz || '',
        durationMinutes: Number(e.duration_minutes || 60),
        passScore: Number(e.pass_score || 70),
        questionCount: qs.length,
        topicCount: topicSet.size || undefined,
        sections: computeExamSections(qs),
      };
    })
    .sort((a, b) => (order.get(a.levelCode) || 0) - (order.get(b.levelCode) || 0));
}

export async function sbGetPublicExamByLevel(levelCode: LevelCode): Promise<LevelExamPublic | null> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('exams')
    .select('*')
    .eq('level_code', levelCode)
    .maybeSingle();
  if (error) throw new Error(`SUPABASE_EXAMS_ERROR: ${formatSupabaseError(error)}`);
  if (!data) return null;
  const fullQuestions = (data.questions as ExamQuestionFull[]) || [];
  const topicSet = new Set(fullQuestions.map((q) => q.lessonId || q.topicUz).filter(Boolean));
  // Strictly strip correctIndex, explanationUz, and transcriptTr before sending to student clients!
  return {
    levelCode: data.level_code as LevelCode,
    titleUz: String(data.title_uz),
    descriptionUz: EXAMS_SEED.find((s) => s.levelCode === levelCode)?.descriptionUz || '',
    durationMinutes: Number(data.duration_minutes || 60),
    passScore: Number(data.pass_score || 70),
    questionCount: fullQuestions.length,
    topicCount: topicSet.size || undefined,
    sections: computeExamSections(fullQuestions),
    questions: fullQuestions.map((q) => ({
      id: q.id,
      sectionUz: q.sectionUz,
      topicUz: q.topicUz,
      lessonId: q.lessonId,
      promptUz: q.promptUz,
      contextTr: q.contextTr,
      passageTitleUz: q.passageTitleUz,
      audioTextTr: q.audioTextTr,
      options: q.options,
    })),
  };
}

async function issueCertSb(params: {
  userId: string;
  studentName: string;
  levelCode: CertificateLevel;
  score: number;
}): Promise<CertificateRecord> {
  if (!isCertSigningConfigured()) {
    throw new Error('CERT_SIGNING_SECRET_MISSING');
  }
  const admin = getAdminClient();
  const { data: existing, error: existErr } = await admin
    .from('certificates')
    .select('*')
    .eq('user_id', params.userId)
    .eq('level_code', params.levelCode)
    .eq('status', 'active')
    .maybeSingle();
  if (existErr) throw new Error(`SUPABASE_CERT_ERROR: ${formatSupabaseError(existErr)}`);

  const safeScore = Math.min(100, Math.max(70, Math.round(params.score)));
  if (existing) {
    if (safeScore > Number(existing.score)) {
      const sig = createCertificateSignature(existing.id, existing.student_name, existing.level_code, safeScore);
      const { data: updated, error: updErr } = await admin
        .from('certificates')
        .update({ score: safeScore, signature_hash: sig })
        .eq('id', existing.id)
        .select('*')
        .single();
      if (updErr || !updated) {
        throw new Error(`SUPABASE_CERT_UPDATE_ERROR: ${formatSupabaseError(updErr)}`);
      }
      return mapCert(updated);
    }
    return mapCert(existing);
  }

  const id = generateCertificateId(params.levelCode);
  const sig = createCertificateSignature(id, params.studentName, params.levelCode, safeScore);
  const { data: created, error } = await admin
    .from('certificates')
    .insert({
      id,
      user_id: params.userId,
      student_name: params.studentName,
      level_code: params.levelCode,
      title_uz: getCertificateTitle(params.levelCode),
      score: safeScore,
      signature_hash: sig,
      status: 'active',
    })
    .select('*')
    .single();
  if (error) {
    // Handle concurrent issuance conflict cleanly via partial unique index
    if (error.code === '23505') {
      const { data: winner, error: winErr } = await admin
        .from('certificates')
        .select('*')
        .eq('user_id', params.userId)
        .eq('level_code', params.levelCode)
        .eq('status', 'active')
        .single();
      if (!winErr && winner) {
        if (safeScore > Number(winner.score)) {
          const updatedSig = createCertificateSignature(
            winner.id,
            winner.student_name,
            winner.level_code,
            safeScore
          );
          const { data: upgraded } = await admin
            .from('certificates')
            .update({ score: safeScore, signature_hash: updatedSig })
            .eq('id', winner.id)
            .select('*')
            .single();
          if (upgraded) return mapCert(upgraded);
        }
        return mapCert(winner);
      }
    }
    throw new Error(`SUPABASE_CERT_INSERT_ERROR: ${formatSupabaseError(error)}`);
  }
  if (!created) {
    throw new Error('SUPABASE_CERT_INSERT_ERROR: Missing created certificate row');
  }
  return mapCert(created);
}

export async function sbGradeExamSubmission(
  userId: string,
  levelCode: LevelCode,
  answers: Record<string, number>
): Promise<ExamAttemptResult> {
  assertUuid(userId);
  const admin = getAdminClient();
  const [profRes, examRes] = await Promise.all([
    admin.from('profiles').select('*').eq('id', userId).maybeSingle(),
    admin.from('exams').select('*').eq('level_code', levelCode).maybeSingle(),
  ]);
  if (profRes.error) throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(profRes.error)}`);
  if (examRes.error) throw new Error(`SUPABASE_EXAMS_ERROR: ${formatSupabaseError(examRes.error)}`);
  if (!profRes.data) throw new Error('USER_NOT_FOUND');
  if (!examRes.data) throw new Error('EXAM_NOT_FOUND');

  const prof = profRes.data;
  const examRow = examRes.data;
  const questions = (examRow.questions as ExamQuestionFull[]) || [];
  if (questions.length === 0) throw new Error('EXAM_NOT_FOUND');

  // Strict payload validation: reject unknown question IDs and out-of-range answer indices
  const questionMap = new Map(questions.map((q) => [q.id, q]));
  for (const [qId, selected] of Object.entries(answers)) {
    const q = questionMap.get(qId);
    if (!q) {
      throw new Error('INVALID_ANSWER_KEY');
    }
    if (!Number.isInteger(selected) || selected < 0 || selected >= q.options.length) {
      throw new Error('INVALID_ANSWER_INDEX');
    }
  }

  let correctCount = 0;
  const secMap = new Map<string, { correctCount: number; totalCount: number }>();
  const topicMap = new Map<
    string,
    { lessonId: string; topicUz: string; correctCount: number; totalCount: number }
  >();
  const feedback = questions.map((q) => {
    const selectedIndex = Object.prototype.hasOwnProperty.call(answers, q.id) ? answers[q.id] : -1;
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) correctCount += 1;
    const bucket = secMap.get(q.sectionUz) ?? { correctCount: 0, totalCount: 0 };
    bucket.totalCount += 1;
    if (isCorrect) bucket.correctCount += 1;
    secMap.set(q.sectionUz, bucket);
    if (q.topicUz) {
      const tKey = q.lessonId || q.topicUz;
      const tBucket = topicMap.get(tKey) ?? {
        lessonId: q.lessonId || tKey,
        topicUz: q.topicUz,
        correctCount: 0,
        totalCount: 0,
      };
      tBucket.totalCount += 1;
      if (isCorrect) tBucket.correctCount += 1;
      topicMap.set(tKey, tBucket);
    }
    return {
      questionId: q.id,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanationUz: q.explanationUz,
      transcriptTr: q.transcriptTr,
    };
  });
  const sectionScores = Array.from(secMap.entries()).map(([sectionUz, b]) => ({
    sectionUz,
    correctCount: b.correctCount,
    totalCount: b.totalCount,
    score: b.totalCount > 0 ? Math.round((b.correctCount / b.totalCount) * 100) : 0,
  }));
  const topicScores = Array.from(topicMap.values())
    .sort((a, b) => a.lessonId.localeCompare(b.lessonId))
    .map((t) => ({
      lessonId: t.lessonId,
      topicUz: t.topicUz,
      correctCount: t.correctCount,
      totalCount: t.totalCount,
      score: t.totalCount > 0 ? Math.round((t.correctCount / t.totalCount) * 100) : 0,
    }));

  const totalCount = questions.length;
  const score = Math.round((correctCount / totalCount) * 100);
  const passed = score >= Number(examRow.pass_score || 70);

  const { data: attemptRow, error: attemptErr } = await admin
    .from('exam_results')
    .insert({
      user_id: userId,
      level_code: levelCode,
      score,
      passed,
      correct_count: correctCount,
      total_count: totalCount,
    })
    .select('*')
    .single();
  if (attemptErr || !attemptRow) {
    throw new Error(`SUPABASE_EXAM_RESULT_ERROR: ${formatSupabaseError(attemptErr)}`);
  }

  let issuedCertificate: CertificateRecord | null = null;
  let issuedMasterCertificate: CertificateRecord | null = null;
  const unlockedAchievements: Achievement[] = [];

  if (passed) {
    if (isCertSigningConfigured()) {
      issuedCertificate = await issueCertSb({
        userId,
        studentName: String(prof.full_name),
        levelCode,
        score,
      });
    }

    const a = await unlockAchievementSb(userId, `exam-${levelCode.toLowerCase()}`);
    if (a) unlockedAchievements.push(a);
    if (score >= 90) {
      const p = await unlockAchievementSb(userId, 'perfect-exam');
      if (p) unlockedAchievements.push(p);
    }

    // Advance student's level if higher
    const nextOrder = Math.min(5, getLevelOrder(levelCode) + 1);
    const nextLevel = LEVELS_META.find((l) => l.orderIndex === nextOrder)?.code;
    if (nextLevel && getLevelOrder(nextLevel) > getLevelOrder(prof.current_level as LevelCode)) {
      const patch = staleProfileTriggerDetected
        ? { current_level: nextLevel }
        : { current_level: nextLevel, last_active_at: new Date().toISOString() };
      const { error: lvlErr } = await admin
        .from('profiles')
        .update(patch)
        .eq('id', userId);
      if (lvlErr && isStaleProfileTriggerError(lvlErr)) {
        staleProfileTriggerDetected = true;
        await admin.from('profiles').update({ current_level: nextLevel }).eq('id', userId);
      }
    }

    const { data: allPassedRows, error: passErr } = await admin
      .from('exam_results')
      .select('level_code, score, passed')
      .eq('user_id', userId)
      .eq('passed', true);
    if (passErr) throw new Error(`SUPABASE_EXAM_RESULT_ERROR: ${formatSupabaseError(passErr)}`);

    const levels: LevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const everyPassed = levels.every((lv) => (allPassedRows || []).some((r) => r.level_code === lv));
    if (everyPassed) {
      if (isCertSigningConfigured()) {
        const bests = levels.map((lv) =>
          Math.max(
            ...(allPassedRows || [])
              .filter((r) => r.level_code === lv)
              .map((r) => Number(r.score))
          )
        );
        const avgScore = Math.round(bests.reduce((s, n) => s + n, 0) / bests.length);
        issuedMasterCertificate = await issueCertSb({
          userId,
          studentName: String(prof.full_name),
          levelCode: 'ALL',
          score: avgScore,
        });
      }
      const m = await unlockAchievementSb(userId, 'master-a1-c1');
      if (m) unlockedAchievements.push(m);
    }
  }

  return {
    id: String(attemptRow.id),
    userId,
    levelCode,
    score,
    passed,
    correctCount,
    totalCount,
    submittedAt: String(attemptRow.submitted_at),
    sectionScores,
    topicScores,
    feedback,
    issuedCertificate,
    issuedMasterCertificate,
    unlockedAchievements,
  };
}

export async function sbVerifyCertificateById(
  certId: string
): Promise<CertificateVerificationRecord | null> {
  const cleanId = certId.trim().toUpperCase();
  if (!CERT_ID_REGEX.test(cleanId)) return null;
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('certificates')
    .select('id, user_id, student_name, level_code, title_uz, score, issued_at, signature_hash, status')
    .eq('id', cleanId)
    .maybeSingle();
  if (error) throw new Error(`SUPABASE_CERT_VERIFY_ERROR: ${formatSupabaseError(error)}`);
  if (!data) return null;
  return toPublicCertificateVerification(mapCert(data));
}

export async function sbListUserCertificates(userId: string): Promise<CertificateRecord[]> {
  assertUuid(userId);
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('certificates')
    .select('*')
    .eq('user_id', userId)
    .order('issued_at', { ascending: false });
  if (error) throw new Error(`SUPABASE_CERT_ERROR: ${formatSupabaseError(error)}`);
  return (data || []).map((c) => mapCert(c));
}

// ---------- Admin Operations ----------

export async function sbGetPublicStudentCount(): Promise<number> {
  const admin = getAdminClient();
  const { count, error } = await admin
    .from('profiles')
    .select('id', { count: 'exact', head: true })
    .eq('role', 'student');
  if (error) throw new Error(`SUPABASE_COUNT_ERROR: ${formatSupabaseError(error)}`);
  return count ?? 0;
}

export async function sbGetAdminOverview(): Promise<AdminOverview> {
  const admin = getAdminClient();
  const [studentsRes, lessonsRes, certsRes, resultsRes, audioRes, progressRes, lessonMetaRes] =
    await Promise.all([
      admin.from('profiles').select('id').eq('role', 'student'),
      admin.from('lessons').select('id'),
      admin.from('certificates').select('level_code, status'),
      admin.from('exam_results').select('level_code, score, passed'),
      admin.from('audio_files').select('id'),
      admin.from('student_progress').select('lesson_id, completed').eq('completed', true),
      admin.from('lessons').select('id, level_code'),
    ]);

  for (const r of [studentsRes, lessonsRes, certsRes, resultsRes, audioRes, progressRes, lessonMetaRes]) {
    if (r.error) throw new Error(`SUPABASE_ADMIN_ERROR: ${formatSupabaseError(r.error)}`);
  }

  const certs = certsRes.data || [];
  const results = resultsRes.data || [];
  const progress = progressRes.data || [];

  const lessonLevelMap = new Map<string, string>();
  for (const l of lessonMetaRes.data || []) lessonLevelMap.set(l.id, l.level_code);

  const avgScore =
    results.length > 0
      ? Math.round(results.reduce((s, r) => s + Number(r.score), 0) / results.length)
      : 0;

  const levelStats = LEVELS_META.map((lvl) => ({
    code: lvl.code,
    completions: progress.filter((p) => lessonLevelMap.get(p.lesson_id) === lvl.code).length,
    examPassCount: results.filter((r) => r.level_code === lvl.code && r.passed).length,
    certificatesIssued: certs.filter((c) => c.level_code === lvl.code).length,
  }));

  return {
    totalStudents: studentsRes.data?.length ?? 0,
    totalLessons: lessonsRes.data?.length ?? 0,
    totalCertificates: certs.length,
    activeCertificates: certs.filter((c) => c.status === 'active').length,
    totalExamAttempts: results.length,
    averageExamScore: avgScore,
    totalAudioTracks: audioRes.data?.length ?? 0,
    levelStats,
    storageMode: 'supabase',
  };
}

export async function sbListAdminStudents(): Promise<AdminStudentRow[]> {
  const admin = getAdminClient();
  const [profRes, progRes, certRes, examRes] = await Promise.all([
    admin.from('profiles').select('*').order('created_at', { ascending: false }),
    admin.from('student_progress').select('user_id, completed').eq('completed', true),
    admin.from('certificates').select('user_id, status').eq('status', 'active'),
    admin.from('exam_results').select('user_id, score'),
  ]);
  for (const r of [profRes, progRes, certRes, examRes]) {
    if (r.error) throw new Error(`SUPABASE_ADMIN_ERROR: ${formatSupabaseError(r.error)}`);
  }

  const progress = progRes.data || [];
  const certs = certRes.data || [];
  const results = examRes.data || [];

  return (profRes.data || []).map((u) => {
    const scores = results.filter((r) => r.user_id === u.id).map((r) => Number(r.score));
    return {
      id: String(u.id),
      fullName: String(u.full_name),
      email: String(u.email),
      role: isFounderEmail(String(u.email)) || u.role === 'admin' ? 'admin' : 'student',
      currentLevel: (u.current_level as LevelCode) || 'A1',
      xp: Number(u.xp || 0),
      completedLessons: progress.filter((p) => p.user_id === u.id).length,
      certificatesCount: certs.filter((c) => c.user_id === u.id).length,
      bestExamScore: scores.length > 0 ? Math.max(...scores) : null,
      createdAt: String(u.created_at),
      lastActiveAt: String(u.last_active_at || u.created_at),
    };
  });
}

export async function sbSetUserRoleAdmin(
  actorUserId: string,
  targetUserId: string,
  newRole: UserRole
): Promise<UserProfile> {
  assertUuid(actorUserId);
  assertUuid(targetUserId);
  if (actorUserId === targetUserId && newRole !== 'admin') {
    throw new Error('CANNOT_DEMOTE_SELF');
  }
  const admin = getAdminClient();
  if (newRole !== 'admin') {
    const { data: targetRow } = await admin
      .from('profiles')
      .select('email')
      .eq('id', targetUserId)
      .maybeSingle();
    if (targetRow && isFounderEmail(String(targetRow.email))) {
      throw new Error('CANNOT_DEMOTE_FOUNDER');
    }
  }
  const { error: rpcErr } = await admin.rpc('set_user_role', {
    target_user_id: targetUserId,
    new_role: newRole,
  });
  if (rpcErr) {
    if (rpcErr.code === 'P0002') throw new Error('USER_NOT_FOUND');
    if (rpcErr.code === '42501') throw new Error('CANNOT_DEMOTE_SELF');
    throw new Error(`SUPABASE_ROLE_UPDATE_ERROR: ${formatSupabaseError(rpcErr)}`);
  }
  const { data, error } = await admin
    .from('profiles')
    .select('*')
    .eq('id', targetUserId)
    .single();
  if (error || !data) throw new Error('USER_NOT_FOUND');
  return mapProfile(data);
}

export async function sbUpdateLessonAdmin(lessonId: string, patch: Partial<Lesson>): Promise<Lesson> {
  assertLessonId(lessonId);
  const admin = getAdminClient();
  const updatePayload: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (patch.titleTr !== undefined) updatePayload.title_tr = patch.titleTr;
  if (patch.titleUz !== undefined) updatePayload.title_uz = patch.titleUz;
  if (patch.categoryUz !== undefined) updatePayload.category_uz = patch.categoryUz;
  if (patch.durationMinutes !== undefined) updatePayload.duration_minutes = patch.durationMinutes;
  if (patch.summaryUz !== undefined) updatePayload.summary_uz = patch.summaryUz;
  if (patch.grammarTitleUz !== undefined) updatePayload.grammar_title_uz = patch.grammarTitleUz;
  if (patch.grammarExplanationUz !== undefined)
    updatePayload.grammar_explanation_uz = patch.grammarExplanationUz;
  if (patch.listeningScriptTr !== undefined)
    updatePayload.listening_script_tr = patch.listeningScriptTr;
  if (patch.listeningTranslationUz !== undefined)
    updatePayload.listening_translation_uz = patch.listeningTranslationUz;

  const { error } = await admin.from('lessons').update(updatePayload).eq('id', lessonId);
  if (error) throw new Error(`SUPABASE_LESSON_UPDATE_ERROR: ${formatSupabaseError(error)}`);
  const updated = await sbGetLessonById(lessonId);
  if (!updated) throw new Error('LESSON_NOT_FOUND');
  return updated;
}

export async function sbGetFullExamAdmin(levelCode: LevelCode): Promise<LevelExamFull | null> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('exams')
    .select('*')
    .eq('level_code', levelCode)
    .maybeSingle();
  if (error) throw new Error(`SUPABASE_EXAMS_ERROR: ${formatSupabaseError(error)}`);
  if (!data) return null;
  const qs = (data.questions as ExamQuestionFull[]) || [];
  return {
    levelCode: data.level_code as LevelCode,
    titleUz: String(data.title_uz),
    descriptionUz: EXAMS_SEED.find((s) => s.levelCode === levelCode)?.descriptionUz || '',
    durationMinutes: Number(data.duration_minutes || 25),
    passScore: Number(data.pass_score || 70),
    questionCount: qs.length,
    questions: qs,
  };
}

export async function sbUpdateExamQuestionsAdmin(
  levelCode: LevelCode,
  questions: ExamQuestionFull[]
): Promise<LevelExamFull> {
  const seenIds = new Set<string>();
  for (const q of questions) {
    if (seenIds.has(q.id)) throw new Error('DUPLICATE_QUESTION_ID');
    seenIds.add(q.id);
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      throw new Error('INVALID_CORRECT_INDEX');
    }
  }
  const admin = getAdminClient();
  const { error } = await admin.from('exams').update({ questions }).eq('level_code', levelCode);
  if (error) throw new Error(`SUPABASE_EXAMS_UPDATE_ERROR: ${formatSupabaseError(error)}`);
  const updated = await sbGetFullExamAdmin(levelCode);
  if (!updated) throw new Error('EXAM_NOT_FOUND');
  return updated;
}

export async function sbAddAudioTrackAdmin(input: {
  lessonId?: string;
  levelCode: LevelCode;
  titleUz: string;
  transcriptTr: string;
  translationUz: string;
  durationLabel: string;
  storagePath?: string;
}): Promise<AudioTrack> {
  if (input.lessonId) assertLessonId(input.lessonId);
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('audio_files')
    .insert({
      lesson_id: input.lessonId ?? null,
      level_code: input.levelCode,
      title_uz: input.titleUz.trim(),
      transcript_tr: input.transcriptTr.trim(),
      translation_uz: input.translationUz.trim(),
      duration_label: input.durationLabel.trim() || '0:30',
      storage_path: input.storagePath ?? null,
    })
    .select('*')
    .single();
  if (error || !data) {
    throw new Error(`SUPABASE_AUDIO_INSERT_ERROR: ${formatSupabaseError(error)}`);
  }
  return mapAudioTrack(data);
}

export async function sbUploadAudioTrackAdmin(input: {
  lessonId?: string;
  levelCode: LevelCode;
  titleUz: string;
  transcriptTr: string;
  translationUz: string;
  durationLabel: string;
  fileName: string;
  mimeType: string;
  dataBase64: string;
}): Promise<AudioTrack> {
  if (input.lessonId) assertLessonId(input.lessonId);
  const normalizedMime = input.mimeType.trim().toLowerCase().split(';')[0];
  const ext = ALLOWED_AUDIO_MIME_TYPES[normalizedMime];
  if (!ext) {
    throw new Error('INVALID_AUDIO_TYPE');
  }

  const cleanBase64 = input.dataBase64.replace(/^data:audio\/[a-z0-9.+-]+;base64,/i, '');
  const buffer = Buffer.from(cleanBase64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_AUDIO_BYTES) {
    throw new Error('INVALID_AUDIO_SIZE');
  }

  const safeBaseName = input.fileName
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'audio';
  const storagePath = `${input.levelCode}/${crypto.randomUUID()}-${safeBaseName}.${ext}`;

  const admin = getAdminClient();
  const { error: uploadErr } = await admin.storage
    .from(LESSON_AUDIO_BUCKET)
    .upload(storagePath, buffer, {
      contentType: normalizedMime,
      upsert: false,
    });
  if (uploadErr) {
    throw new Error(`SUPABASE_STORAGE_UPLOAD_ERROR: ${formatSupabaseError(uploadErr)}`);
  }

  try {
    return await sbAddAudioTrackAdmin({
      lessonId: input.lessonId,
      levelCode: input.levelCode,
      titleUz: input.titleUz,
      transcriptTr: input.transcriptTr,
      translationUz: input.translationUz,
      durationLabel: input.durationLabel,
      storagePath,
    });
  } catch (err) {
    // Roll back uploaded file if metadata insert fails
    await admin.storage.from(LESSON_AUDIO_BUCKET).remove([storagePath]).catch(() => {});
    throw err;
  }
}

export async function sbDeleteAudioTrackAdmin(audioId: string): Promise<boolean> {
  assertUuid(audioId, 'INVALID_AUDIO_ID');
  const admin = getAdminClient();
  // Delete DB metadata FIRST so a DB error never leaves metadata pointing to a missing file
  const { data: deleted, error } = await admin
    .from('audio_files')
    .delete()
    .eq('id', audioId)
    .select('id, storage_path')
    .maybeSingle();
  if (error) throw new Error(`SUPABASE_AUDIO_DELETE_ERROR: ${formatSupabaseError(error)}`);
  if (!deleted) return false;

  if (deleted.storage_path) {
    await admin.storage
      .from(LESSON_AUDIO_BUCKET)
      .remove([String(deleted.storage_path)])
      .catch(() => {});
  }
  return true;
}

export async function sbListAllCertificatesAdmin(): Promise<CertificateRecord[]> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('certificates')
    .select('*')
    .order('issued_at', { ascending: false });
  if (error) throw new Error(`SUPABASE_CERT_ERROR: ${formatSupabaseError(error)}`);
  return (data || []).map((c) => mapCert(c));
}

export async function sbIssueCertificateAdmin(params: {
  userId: string;
  levelCode: CertificateLevel;
  score: number;
}): Promise<CertificateRecord> {
  assertUuid(params.userId);
  const admin = getAdminClient();
  const [profRes, passedRes] = await Promise.all([
    admin.from('profiles').select('full_name').eq('id', params.userId).maybeSingle(),
    admin.from('exam_results').select('level_code, score, passed').eq('user_id', params.userId).eq('passed', true),
  ]);
  if (profRes.error) throw new Error(`SUPABASE_PROFILE_ERROR: ${formatSupabaseError(profRes.error)}`);
  if (passedRes.error) throw new Error(`SUPABASE_EXAM_RESULT_ERROR: ${formatSupabaseError(passedRes.error)}`);
  if (!profRes.data) throw new Error('USER_NOT_FOUND');

  const passedRows = passedRes.data || [];
  let verifiedScore: number;
  if (params.levelCode === 'ALL') {
    const levels: LevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const allPassed = levels.every((lv) => passedRows.some((r) => r.level_code === lv));
    if (!allPassed) {
      throw new Error('EXAM_REQUIREMENT_NOT_MET');
    }
    const bests = levels.map((lv) =>
      Math.max(...passedRows.filter((r) => r.level_code === lv).map((r) => Number(r.score)))
    );
    verifiedScore = Math.round(bests.reduce((s, n) => s + n, 0) / bests.length);
  } else {
    const levelPasses = passedRows.filter((r) => r.level_code === params.levelCode);
    if (levelPasses.length === 0) {
      throw new Error('EXAM_REQUIREMENT_NOT_MET');
    }
    verifiedScore = Math.max(...levelPasses.map((r) => Number(r.score)));
  }

  return issueCertSb({
    userId: params.userId,
    studentName: String(profRes.data.full_name),
    levelCode: params.levelCode,
    score: verifiedScore,
  });
}

export async function sbRevokeCertificateAdmin(
  certId: string,
  status: 'active' | 'revoked'
): Promise<CertificateRecord> {
  const cleanId = certId.trim().toUpperCase();
  if (!CERT_ID_REGEX.test(cleanId)) throw new Error('CERT_NOT_FOUND');
  const admin = getAdminClient();
  const { data, error } = await admin
    .from('certificates')
    .update({ status })
    .eq('id', cleanId)
    .select('*')
    .single();
  if (error || !data) throw new Error('CERT_NOT_FOUND');
  return mapCert(data);
}
