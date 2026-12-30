import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { z } from 'zod';
import {
  FOUNDER_DISPLAY_NAME,
  appendFounderMessage,
  attachFounderChatWs,
  broadcastFounderMessage,
  broadcastFounderRead,
  getFounderThreadMessages,
  getUnreadCountForUser,
  isFounderEmail,
  listFounderThreads,
  markFounderThreadRead,
} from './server/founder-chat.ts';
import {
  buildReviewsSummary,
  deleteStudentReview,
  upsertStudentReview,
} from './server/reviews.ts';
import { getOrTranslateLesson, readStaticTemplate } from './server/lesson-i18n.ts';
import { getOrTranslateLessonTasks, readStaticTaskTemplate } from './server/task-i18n.ts';
import { SERVER_ERROR_I18N } from './server/data/checker-i18n.ts';
import { generateTurkishSpeechWav } from './server/tts.ts';
import {
  checkLessonReading,
  getPublicReadingByLessonId,
} from './server/data/reading/index.ts';
import {
  checkLessonWriting,
  getPublicWritingByLessonId,
  getWritingModelByLessonId,
} from './server/data/writing/index.ts';
import {
  checkLessonRoleplay,
  checkLessonSpeaking,
  getSpeakingByLessonId,
} from './server/data/speaking/index.ts';
import {
  buildVocabQuiz,
  checkVocabQuiz,
} from './server/data/vocab-quiz.ts';
import {
  buildGrammarQuiz,
  checkGrammarQuiz,
} from './server/data/grammar-quiz.ts';
import { normalizeQuizLang, type QuizLang } from './server/data/quiz-i18n.ts';
import {
  addAudioTrackAdmin,
  checkLessonExercises,
  checkLessonListening,
  claimFirstRunAdmin,
  completeLesson,
  deleteAudioTrackAdmin,
  getAdminBootstrapStatus,
  getAdminOverview,
  getCurriculumOutlineForAI,
  getFullExamAdmin,
  getLessonById,
  getLevels,
  getPublicExamByLevel,
  getPublicStudentCount,
  getStudentDashboard,
  getUserById,
  gradeExamSubmission,
  issueCertificateAdmin,
  listAdminStudents,
  listAllCertificatesAdmin,
  listAudioTracks,
  listLessonSummaries,
  listPublicExams,
  listUserCertificates,
  loginAdminWithPasscode,
  loginUser,
  recordAiInteraction,
  recordPasswordResetRequest,
  registerStudent,
  revokeCertificateAdmin,
  setUserRoleAdmin,
  toggleMasteredVocab,
  updateExamQuestionsAdmin,
  updateLessonAdmin,
  updateOwnProfile,
  verifyCertificateById,
  verifySessionToken,
} from './server/store.ts';
import {
  getSupabaseSchemaStatus,
  isSchemaMissingError,
  isSupabaseConfigured,
  markSchemaMissing,
  sbAddAudioTrackAdmin,
  sbCheckLessonExercises,
  sbCheckLessonListening,
  sbCompleteLesson,
  sbDeleteAudioTrackAdmin,
  sbEnsureSeeded,
  sbGetAdminOverview,
  sbGetCurriculumOutlineForAI,
  sbGetFullExamAdmin,
  sbGetLessonById,
  sbGetLessonExercisesWithAnswers,
  sbGetLevels,
  sbGetPublicExamByLevel,
  sbGetPublicStudentCount,
  sbGetStudentDashboard,
  sbGetUserById,
  sbGradeExamSubmission,
  sbIssueCertificateAdmin,
  sbListAdminStudents,
  sbListAllCertificatesAdmin,
  sbListAudioTracks,
  sbListLessonSummaries,
  sbListPublicExams,
  sbListUserCertificates,
  sbLoginUser,
  sbRecordAiInteraction,
  sbRegisterStudent,
  sbRequestPasswordReset,
  sbRevokeCertificateAdmin,
  sbSetUserRoleAdmin,
  sbToggleMasteredVocab,
  sbUpdateExamQuestionsAdmin,
  sbUpdateLessonAdmin,
  sbUpdateOwnProfile,
  sbUploadAudioTrackAdmin,
  sbVerifyAccessToken,
  sbVerifyCertificateById,
} from './server/supabase.ts';
import type { LevelCode, UserRole } from './src/types/academy.ts';

interface AuthRequest extends Request {
  user?: { uid: string; role: UserRole; email: string };
}

const LevelEnum = z.enum(['A1', 'A2', 'B1', 'B2', 'C1']);
const CertLevelEnum = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL']);

function extractBearer(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice(7).trim();
}

function handleDbError(res: Response, err: unknown, fallbackMsg: string) {
  const msg = err instanceof Error ? err.message : '';
  if (isSchemaMissingError(err)) {
    res.status(503).json({
      error:
        'Supabase jadvallari hali yaratilmagan. Loyiha egasi /supabase/supabase_final_migration.sql skriptini Supabase SQL Editor boʻlimida bir marta ishga tushirishi kerak.',
      schemaPending: true,
    });
    return;
  }
  if (msg.startsWith('SUPABASE_')) {
    console.error('Supabase error:', msg);
    res.status(503).json({
      error:
        'Supabase maʼlumotlar bazasi bilan bogʻlanishda xatolik. supabase/supabase_final_migration.sql skripti bajarilganini va kalitlarni tekshiring.',
    });
    return;
  }
  res.status(500).json({ error: fallbackMsg });
}

async function resolveAuthToken(
  token: string | undefined
): Promise<{ uid: string; role: UserRole; email: string } | null> {
  if (!token) return null;
  if (isSupabaseConfigured()) {
    return sbVerifyAccessToken(token);
  }
  return verifySessionToken(token);
}

async function resolveAuthUser(req: Request): Promise<{ uid: string; role: UserRole; email: string } | null> {
  return resolveAuthToken(extractBearer(req));
}

async function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction) {
  try {
    const payload = await resolveAuthUser(req);
    if (payload) req.user = payload;
  } catch {
    // ignore invalid optional auth
  }
  next();
}

async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const payload = await resolveAuthUser(req);
    if (!payload) {
      res.status(401).json({ error: 'Iltimos, avval tizimga kiring.' });
      return;
    }
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: 'Iltimos, avval tizimga kiring.' });
  }
}

async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const payload = await resolveAuthUser(req);
    if (!payload || payload.role !== 'admin') {
      res.status(403).json({ error: 'Ushbu boʻlimga faqat administrator kirishi mumkin.' });
      return;
    }
    req.user = payload;
    next();
  } catch {
    res.status(403).json({ error: 'Ushbu boʻlimga faqat administrator kirishi mumkin.' });
  }
}

async function requireFounder(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const payload = await resolveAuthUser(req);
    if (!payload) {
      res.status(401).json({ error: 'Iltimos, avval tizimga kiring.' });
      return;
    }
    if (!isFounderEmail(payload.email)) {
      res.status(403).json({
        error: 'Ushbu murojaatlar boʻlimiga faqat akademiya asoschisi kira oladi.',
      });
      return;
    }
    req.user = payload;
    next();
  } catch {
    res.status(403).json({
      error: 'Ushbu murojaatlar boʻlimiga faqat akademiya asoschisi kira oladi.',
    });
  }
}

async function createServer() {
  const app = express();
  const defaultJsonParser = express.json({ limit: '1mb' });
  app.use((req, res, next) => {
    if (
      req.method === 'POST' &&
      /^\/api\/lessons\/[^/]+\/speaking\/analyze-audio$/.test(req.path)
    ) {
      next();
      return;
    }
    defaultJsonParser(req, res, next);
  });

  const useSupabase = () => isSupabaseConfigured();

  if (useSupabase()) {
    void sbEnsureSeeded();
  }

  async function ensureSeededIfSupabase() {
    if (useSupabase()) {
      await sbEnsureSeeded();
    }
  }

  // ---------- Health / Config Status ----------
  app.get('/api/meta', async (req, res) => {
    const supabaseActive = useSupabase();
    const forceRecheck = req.query.recheck === '1';
    let totalLessons = 50;
    let schemaStatus = { ready: true, missingTables: [] as string[] };
    try {
      if (supabaseActive) {
        await sbEnsureSeeded(forceRecheck);
        schemaStatus = getSupabaseSchemaStatus();
        if (schemaStatus.ready) {
          totalLessons = (await sbListLessonSummaries()).length;
        } else {
          totalLessons = listLessonSummaries().length;
        }
      } else {
        totalLessons = listLessonSummaries().length;
      }
    } catch {
      totalLessons = 50;
    }

    const adminStatus = supabaseActive
      ? { envConfigured: true, claimed: true }
      : getAdminBootstrapStatus();

    res.json({
      academyName: 'TÜRKÇE AKADEMİ',
      owner: 'Dilnoza Sabirova',
      supabaseConfigured: supabaseActive,
      supabaseSchemaReady: supabaseActive ? schemaStatus.ready : true,
      missingTables: supabaseActive ? schemaStatus.missingTables : [],
      storageMode: supabaseActive ? 'supabase' : 'local_server_store',
      adminEnvConfigured: adminStatus.envConfigured,
      adminClaimed: adminStatus.claimed,
      totalLessons,
    });
  });

  // ---------- Authentication ----------
  app.post('/api/auth/register', async (req, res) => {
    const schema = z.object({
      fullName: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(150),
      password: z.string().min(6).max(120),
      startingLevel: LevelEnum.optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Iltimos, ism, toʻgʻri elektron pochta va kamida 6 belgili parol kiriting.' });
      return;
    }
    try {
      await ensureSeededIfSupabase();
      const result = useSupabase()
        ? await sbRegisterStudent(parsed.data)
        : registerStudent(parsed.data);
      res.status(201).json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'EMAIL_EXISTS') {
        res.status(409).json({ error: 'Ushbu elektron pochta allaqachon roʻyxatdan oʻtgan.' });
        return;
      }
      handleDbError(res, err, 'Roʻyxatdan oʻtishda xatolik yuz berdi.');
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    const schema = z.object({
      email: z.string().trim().email().max(150),
      password: z.string().min(1).max(120),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Elektron pochta va parolni kiriting.' });
      return;
    }
    try {
      const result = useSupabase()
        ? await sbLoginUser(parsed.data)
        : loginUser(parsed.data);
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'EMAIL_NOT_CONFIRMED') {
        res.status(403).json({
          error: 'Elektron pochtangiz hali tasdiqlanmagan. Pochtadagi tasdiqlash havolasini bosing.',
        });
        return;
      }
      if (msg === 'USER_BANNED') {
        res.status(403).json({ error: 'Ushbu hisob vaqtincha bloklangan.' });
        return;
      }
      if (msg === 'RATE_LIMITED') {
        res.status(429).json({ error: 'Juda koʻp urinish qilindi. Biroz kutib, qayta urinib koʻring.' });
        return;
      }
      if (msg === 'INVALID_CREDENTIALS') {
        res.status(401).json({ error: 'Elektron pochta yoki parol notoʻgʻri.' });
        return;
      }
      if (msg.startsWith('AUTH_SERVICE_')) {
        console.error('[auth/login] auth service error:', msg);
        res.status(503).json({ error: 'Kirish xizmatida vaqtinchalik texnik muammo yuz berdi.' });
        return;
      }
      handleDbError(res, err, 'Kirishda texnik xatolik yuz berdi.');
    }
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireAuth, async (req: AuthRequest, res) => {
    try {
      const user = useSupabase()
        ? await sbGetUserById(req.user!.uid)
        : getUserById(req.user!.uid);
      if (!user) {
        res.status(404).json({ error: 'Foydalanuvchi topilmadi.' });
        return;
      }
      res.json({ user });
    } catch (err) {
      handleDbError(res, err, 'Profilni yuklashda xatolik.');
    }
  });

  // Strict allowlist: students may update ONLY fullName and currentLevel (role/xp/streak/email rejected)
  app.patch('/api/profile', requireAuth, async (req: AuthRequest, res) => {
    const schema = z
      .object({
        fullName: z.string().trim().min(2).max(100).optional(),
        currentLevel: LevelEnum.optional(),
      })
      .strict();
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Faqat ism-familiya va boshlangʻich daraja maydonlarini yangilash mumkin.',
      });
      return;
    }
    try {
      const user = useSupabase()
        ? await sbUpdateOwnProfile(req.user!.uid, parsed.data)
        : updateOwnProfile(req.user!.uid, parsed.data);
      res.json({ user });
    } catch (err) {
      if (err instanceof Error && err.message === 'USER_NOT_FOUND') {
        res.status(404).json({ error: 'Foydalanuvchi topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Profilni yangilashda xatolik.');
    }
  });

  app.post('/api/auth/password-reset-request', async (req, res) => {
    const schema = z.object({ email: z.string().trim().email().max(150) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Toʻgʻri elektron pochta kiriting.' });
      return;
    }
    try {
      if (useSupabase()) {
        await sbRequestPasswordReset(parsed.data.email);
        res.json({
          ok: true,
          message: 'Parolni tiklash havolasi elektron pochta manzilingizga yuborildi.',
        });
        return;
      }
      recordPasswordResetRequest(parsed.data.email);
      res.json({
        ok: true,
        message:
          'Soʻrov qabul qilindi. Email yuborish xizmati ulangandan soʻng tiklash havolasi avtomatik yuboriladi; hozircha administratorga murojaat qilishingiz mumkin.',
      });
    } catch {
      res.json({
        ok: true,
        message: 'Agar ushbu elektron pochta mavjud boʻlsa, tiklash havolasi yuboriladi.',
      });
    }
  });

  // ---------- Admin Setup / Claim & Login ----------
  app.get('/api/admin/bootstrap-status', (_req, res) => {
    if (useSupabase()) {
      res.json({
        envConfigured: true,
        claimed: true,
        storageMode: 'supabase',
      });
      return;
    }
    res.json({
      ...getAdminBootstrapStatus(),
      storageMode: 'local_server_store',
    });
  });

  app.post('/api/admin/claim', (req, res) => {
    if (useSupabase()) {
      res.status(403).json({
        error:
          'Supabase rejimida administrator huquqi SQL Editor orqali profiles.role = "admin" qilib beriladi.',
      });
      return;
    }
    const schema = z.object({
      fullName: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(150),
      password: z.string().min(8).max(120),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Ism, email va kamida 8 belgili kuchli parol kiriting.' });
      return;
    }
    try {
      const result = claimFirstRunAdmin(parsed.data);
      res.status(201).json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'ADMIN_ALREADY_CONFIGURED') {
        res.status(403).json({ error: 'Administrator paroli server muhitida allaqachon sozlangan.' });
        return;
      }
      if (err instanceof Error && err.message === 'ADMIN_ALREADY_CLAIMED') {
        res.status(403).json({ error: 'Administrator hisobi allaqachon faollashtirilgan.' });
        return;
      }
      res.status(500).json({ error: 'Administrator sozlashda xatolik.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    const schema = z.object({
      email: z.string().trim().email().max(150).optional(),
      passcode: z.string().min(1).max(120),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Administrator maʼlumotlarini kiriting.' });
      return;
    }
    if (useSupabase()) {
      if (!parsed.data.email) {
        res.status(400).json({ error: 'Administrator elektron pochta manzilini kiriting.' });
        return;
      }
      try {
        const result = await sbLoginUser({
          email: parsed.data.email,
          password: parsed.data.passcode,
        });
        if (result.user.role !== 'admin') {
          res.status(403).json({ error: 'Ushbu hisobda administrator huquqi mavjud emas.' });
          return;
        }
        res.json(result);
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (msg === 'EMAIL_NOT_CONFIRMED') {
          res.status(403).json({
            error: 'Elektron pochtangiz hali tasdiqlanmagan. Pochtadagi tasdiqlash havolasini bosing.',
          });
          return;
        }
        if (msg === 'RATE_LIMITED') {
          res.status(429).json({ error: 'Juda koʻp urinish qilindi. Biroz kutib, qayta urinib koʻring.' });
          return;
        }
        if (msg === 'INVALID_CREDENTIALS') {
          res.status(401).json({ error: 'Elektron pochta yoki parol notoʻgʻri.' });
          return;
        }
        if (msg.startsWith('AUTH_SERVICE_')) {
          console.error('[admin/login] auth service error:', msg);
          res.status(503).json({ error: 'Kirish xizmatida vaqtinchalik texnik muammo yuz berdi.' });
          return;
        }
        handleDbError(res, err, 'Kirishda texnik xatolik yuz berdi.');
      }
      return;
    }
    if (parsed.data.email && isFounderEmail(parsed.data.email)) {
      try {
        const result = loginUser({
          email: parsed.data.email,
          password: parsed.data.passcode,
        });
        if (result.user.role === 'admin') {
          res.json(result);
          return;
        }
      } catch {
        // Fall back to passcode check when using ADMIN_PASSCODE / claim passcode
      }
    }
    try {
      const result = loginAdminWithPasscode(parsed.data);
      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'ADMIN_NOT_INITIALIZED') {
        res.status(409).json({ error: 'Avval birinchi administrator parolini yarating.' });
        return;
      }
      res.status(401).json({ error: 'Administrator paroli notoʻgʻri.' });
    }
  });

  // ---------- Public Curriculum & Audio ----------
  app.get('/api/levels', async (_req, res) => {
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const levels = useDb ? await sbGetLevels() : getLevels();
      res.json({ levels, schemaPending: useSupabase() && !useDb });
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        res.json({ levels: getLevels(), schemaPending: true });
        return;
      }
      handleDbError(res, err, 'Darajalarni yuklashda xatolik.');
    }
  });

  app.get('/api/curriculum', optionalAuth, async (req: AuthRequest, res) => {
    const levelFilter = typeof req.query.level === 'string' ? req.query.level : undefined;
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const [levels, allLessons] = useDb
        ? await Promise.all([sbGetLevels(), sbListLessonSummaries(req.user?.uid)])
        : [getLevels(), listLessonSummaries()];
      const lessons =
        levelFilter && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(levelFilter)
          ? allLessons.filter((l) => l.levelCode === levelFilter)
          : allLessons;
      res.json({ levels, lessons, schemaPending: useSupabase() && !useDb });
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        const allLessons = listLessonSummaries();
        const lessons =
          levelFilter && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(levelFilter)
            ? allLessons.filter((l) => l.levelCode === levelFilter)
            : allLessons;
        res.json({ levels: getLevels(), lessons, schemaPending: true });
        return;
      }
      handleDbError(res, err, 'Oʻquv dasturini yuklashda xatolik.');
    }
  });

  app.get('/api/lessons/:id', async (req, res) => {
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const reqLang = typeof req.query.lang === 'string' ? req.query.lang : '';
      const validLang = ['ru', 'en', 'tg', 'kaa', 'kk', 'az', 'tr'].includes(reqLang) ? reqLang : '';
      const staticTranslated = validLang ? readStaticTemplate(lesson.id, validLang) : null;
      res.json({
        lesson: {
          ...lesson,
          reading: getPublicReadingByLessonId(lesson.id),
          writing: getPublicWritingByLessonId(lesson.id),
          speaking: getSpeakingByLessonId(lesson.id),
        },
        translated: staticTranslated,
        schemaPending: useSupabase() && !useDb,
      });
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        const lesson = getLessonById(req.params.id);
        if (!lesson) {
          res.status(404).json({ error: 'Dars topilmadi.' });
          return;
        }
        const reqLang = typeof req.query.lang === 'string' ? req.query.lang : '';
        const validLang = ['ru', 'en', 'tg', 'kaa', 'kk', 'az', 'tr'].includes(reqLang) ? reqLang : '';
        const staticTranslated = validLang ? readStaticTemplate(lesson.id, validLang) : null;
        res.json({
          lesson: {
            ...lesson,
            reading: getPublicReadingByLessonId(lesson.id),
            writing: getPublicWritingByLessonId(lesson.id),
            speaking: getSpeakingByLessonId(lesson.id),
          },
          translated: staticTranslated,
          schemaPending: true,
        });
        return;
      }
      handleDbError(res, err, 'Darsni yuklashda xatolik.');
    }
  });

  const TranslateLessonSchema = z.object({
    language: z.enum(['ru', 'en', 'tg', 'kaa', 'kk', 'az', 'tr']),
  });

  app.post('/api/lessons/:id/translate', async (req, res) => {
    const parsed = TranslateLessonSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Notoʻgʻri til kodi.' });
      return;
    }
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const translated = await getOrTranslateLesson(lesson, parsed.data.language);
      res.json(translated);
    } catch (err) {
      const errs = SERVER_ERROR_I18N[parsed.data.language] || SERVER_ERROR_I18N.uz;
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'GEMINI_KEY_MISSING') {
        res.status(503).json({ error: errs.translateMissingKey });
        return;
      }
      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        res.status(429).json({ error: errs.translateBusy });
        return;
      }
      console.error('[LESSON TRANSLATE] Error:', msg.slice(0, 300));
      res.status(500).json({ error: errs.translateFailed });
    }
  });

  app.post('/api/lessons/:id/tasks/translate', async (req, res) => {
    const parsed = TranslateLessonSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Notoʻgʻri til kodi.' });
      return;
    }
    const lang = parsed.data.language;
    try {
      const translated = await getOrTranslateLessonTasks(req.params.id, lang);
      res.json(translated);
    } catch (err) {
      const errs = SERVER_ERROR_I18N[lang] || SERVER_ERROR_I18N.uz;
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        res.status(429).json({ error: errs.translateBusy });
        return;
      }
      console.error('[TASK TRANSLATE] Error:', msg.slice(0, 300));
      res.status(500).json({ error: errs.taskTranslateFailed });
    }
  });

  app.get('/api/audio-library', async (_req, res) => {
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const tracks = useDb ? await sbListAudioTracks() : listAudioTracks();
      res.json({ tracks, schemaPending: useSupabase() && !useDb });
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        res.json({ tracks: listAudioTracks(), schemaPending: true });
        return;
      }
      handleDbError(res, err, 'Audio kutubxonani yuklashda xatolik.');
    }
  });

  app.get('/api/certificates/verify/:certId', async (req, res) => {
    try {
      const cert = useSupabase()
        ? await sbVerifyCertificateById(req.params.certId)
        : verifyCertificateById(req.params.certId);
      if (!cert) {
        res.status(404).json({ valid: false, error: 'Ushbu raqamli sertifikat bazadan topilmadi.' });
        return;
      }
      res.json({
        valid: cert.status === 'active' && cert.signatureValid,
        certificate: cert,
      });
    } catch (err) {
      handleDbError(res, err, 'Sertifikatni tekshirishda xatolik.');
    }
  });

  // ---------- Public Student Reviews & Count ----------
  async function getSafeStudentCount(): Promise<number> {
    try {
      if (useSupabase()) {
        return await sbGetPublicStudentCount();
      }
      return getPublicStudentCount();
    } catch {
      return getPublicStudentCount();
    }
  }

  app.get('/api/reviews', optionalAuth, async (req: AuthRequest, res) => {
    try {
      const studentCount = await getSafeStudentCount();
      res.json(buildReviewsSummary(studentCount, req.user?.uid));
    } catch (err) {
      handleDbError(res, err, 'Foydalanuvchilar fikrlarini yuklashda xatolik.');
    }
  });

  const ReviewInputSchema = z.object({
    rating: z.number().int().min(1).max(5),
    comment: z.string().trim().min(5, 'Fikr kamida 5 ta belgidan iborat boʻlsin.').max(800, 'Fikr 800 ta belgidan oshmasin.'),
  });

  app.post('/api/reviews', requireAuth, async (req: AuthRequest, res) => {
    const parsed = ReviewInputSchema.safeParse(req.body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || 'Baho (1–5) va fikr matnini toʻgʻri kiriting.';
      res.status(400).json({ error: msg });
      return;
    }
    try {
      const userId = req.user!.uid;
      const profile = useSupabase()
        ? await sbGetUserById(userId)
        : getUserById(userId);
      if (!profile) {
        res.status(404).json({ error: 'Foydalanuvchi profili topilmadi.' });
        return;
      }
      const saved = upsertStudentReview({
        userId,
        authorName: profile.fullName,
        levelCode: profile.currentLevel,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
      });
      const studentCount = await getSafeStudentCount();
      res.status(201).json({
        review: saved,
        summary: buildReviewsSummary(studentCount, userId),
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_RATING') {
        res.status(400).json({ error: 'Baho 1 dan 5 gacha boʻlishi kerak.' });
        return;
      }
      if (err instanceof Error && err.message === 'COMMENT_TOO_SHORT') {
        res.status(400).json({ error: 'Fikr kamida 5 ta belgidan iborat boʻlsin.' });
        return;
      }
      handleDbError(res, err, 'Fikrni saqlashda xatolik.');
    }
  });

  app.delete('/api/reviews/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      const reviewId = String(req.params.id || '').trim();
      if (!reviewId) {
        res.status(400).json({ error: 'Fikr identifikatori notoʻgʻri.' });
        return;
      }
      const deleted = deleteStudentReview({
        reviewId,
        requesterId: req.user!.uid,
        isAdmin: req.user!.role === 'admin',
      });
      if (!deleted) {
        res.status(404).json({ error: 'Fikr topilmadi.' });
        return;
      }
      const studentCount = await getSafeStudentCount();
      res.json({
        deleted: true,
        summary: buildReviewsSummary(studentCount, req.user!.uid),
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'FORBIDDEN') {
        res.status(403).json({ error: 'Faqat oʻz fikringizni oʻchirishingiz mumkin.' });
        return;
      }
      handleDbError(res, err, 'Fikrni oʻchirishda xatolik.');
    }
  });

  // ---------- Student Protected Routes ----------
  app.get('/api/dashboard', requireAuth, async (req: AuthRequest, res) => {
    try {
      await ensureSeededIfSupabase();
      const data = useSupabase()
        ? await sbGetStudentDashboard(req.user!.uid)
        : getStudentDashboard(req.user!.uid);
      res.json(data);
    } catch (err) {
      if (err instanceof Error && err.message === 'USER_NOT_FOUND') {
        res.status(404).json({ error: 'Profil topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Shaxsiy kabinetni yuklashda xatolik.');
    }
  });

  // Server-side exercise checking (never exposes answer keys before submission)
  app.post('/api/lessons/:id/exercises/check', async (req, res) => {
    const schema = z.object({
      answers: z.record(z.string().min(1).max(80), z.string().max(300)),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javoblar formati notoʻgʻri.' });
      return;
    }
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const result = useDb
        ? await sbCheckLessonExercises(req.params.id, parsed.data.answers)
        : checkLessonExercises(req.params.id, parsed.data.answers);
      res.json(result);
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        try {
          res.json(checkLessonExercises(req.params.id, parsed.data.answers));
        } catch (fallbackErr) {
          if (fallbackErr instanceof Error && fallbackErr.message === 'LESSON_NOT_FOUND') {
            res.status(404).json({ error: 'Dars topilmadi.' });
            return;
          }
          if (fallbackErr instanceof Error && fallbackErr.message === 'INVALID_EXERCISE_KEY') {
            res.status(400).json({ error: 'Mashq identifikatori notoʻgʻri.' });
            return;
          }
          handleDbError(res, fallbackErr, 'Mashqlarni tekshirishda xatolik.');
        }
        return;
      }
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_EXERCISE_KEY') {
        res.status(400).json({ error: 'Mashq identifikatori notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Mashqlarni tekshirishda xatolik.');
    }
  });

  // Server-side listening comprehension check (never exposes correctIndex in GET /api/lessons/:id)
  app.post('/api/lessons/:id/listening/check', async (req, res) => {
    const schema = z.object({
      selectedIndex: z.number().int().min(0).max(10),
      questionIndex: z.number().int().min(0).max(20).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javob indeksi notoʻgʻri.' });
      return;
    }
    const qIdx = parsed.data.questionIndex ?? 0;
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const result = useDb
        ? await sbCheckLessonListening(req.params.id, parsed.data.selectedIndex, qIdx)
        : checkLessonListening(req.params.id, parsed.data.selectedIndex, qIdx);
      res.json(result);
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        try {
          res.json(checkLessonListening(req.params.id, parsed.data.selectedIndex, qIdx));
        } catch (fallbackErr) {
          if (fallbackErr instanceof Error && fallbackErr.message === 'LESSON_NOT_FOUND') {
            res.status(404).json({ error: 'Dars topilmadi.' });
            return;
          }
          if (fallbackErr instanceof Error && fallbackErr.message === 'INVALID_ANSWER_INDEX') {
            res.status(400).json({ error: 'Javob indeksi chegaradan tashqarida.' });
            return;
          }
          handleDbError(res, fallbackErr, 'Tinglash javobini tekshirishda xatolik.');
        }
        return;
      }
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_ANSWER_INDEX') {
        res.status(400).json({ error: 'Javob indeksi chegaradan tashqarida.' });
        return;
      }
      handleDbError(res, err, 'Tinglash javobini tekshirishda xatolik.');
    }
  });

  // Server-side reading comprehension check (never exposes correctIndex in GET /api/lessons/:id)
  app.post('/api/lessons/:id/reading/check', (req, res) => {
    const schema = z.object({
      selectedIndex: z.number().int().min(0).max(10),
      questionIndex: z.number().int().min(0).max(20).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javob indeksi notoʻgʻri.' });
      return;
    }
    const qIdx = parsed.data.questionIndex ?? 0;
    try {
      const result = checkLessonReading(req.params.id, parsed.data.selectedIndex, qIdx);
      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_ANSWER_INDEX') {
        res.status(400).json({ error: 'Javob indeksi chegaradan tashqarida.' });
        return;
      }
      res.status(500).json({ error: 'Oʻqish javobini tekshirishda xatolik.' });
    }
  });

  // Free Turkish-aware server-side writing evaluation (never exposes modelAnswer in GET /api/lessons/:id)
  app.post('/api/lessons/:id/writing/check', (req, res) => {
    const schema = z.object({
      text: z.string().trim().min(1).max(4000),
      lang: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Avval turkcha matn yozing.' });
      return;
    }
    const lang = normalizeQuizLang(parsed.data.lang);
    try {
      const result = checkLessonWriting(req.params.id, parsed.data.text, lang);
      const taskTpl = lang !== 'uz' ? readStaticTaskTemplate(req.params.id, lang) : null;
      res.json(
        taskTpl?.writing?.modelAnswerUz
          ? { ...result, modelAnswerUz: taskTpl.writing.modelAnswerUz }
          : result,
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      res.status(500).json({ error: 'Yozma javobni tekshirishda xatolik.' });
    }
  });

  app.get('/api/lessons/:id/writing/model', (req, res) => {
    const lang = normalizeQuizLang(req.query.lang);
    try {
      const model = getWritingModelByLessonId(req.params.id);
      const taskTpl = lang !== 'uz' ? readStaticTaskTemplate(req.params.id, lang) : null;
      res.json(
        taskTpl?.writing?.modelAnswerUz
          ? { ...model, modelAnswerUz: taskTpl.writing.modelAnswerUz }
          : model,
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      res.status(500).json({ error: 'Namuna javobni yuklashda xatolik.' });
    }
  });

  // Free Turkish-aware pronunciation / speaking accuracy check
  app.post('/api/lessons/:id/speaking/check', (req, res) => {
    const schema = z.object({
      phraseIndex: z.number().int().min(0).max(20),
      transcript: z.string().trim().min(1).max(1000),
      lang: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Avval gapni talaffuz qiling yoki yozing.' });
      return;
    }
    const lang = normalizeQuizLang(parsed.data.lang);
    try {
      const result = checkLessonSpeaking(
        req.params.id,
        parsed.data.phraseIndex,
        parsed.data.transcript,
        lang,
      );
      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_PHRASE_INDEX') {
        res.status(400).json({ error: 'Gap indeksi notoʻgʻri.' });
        return;
      }
      res.status(500).json({ error: 'Talaffuzni tekshirishda xatolik.' });
    }
  });

  // Recorded voice analysis: Gemini STT when available, graceful fallback to browser transcript
  app.post(
    '/api/lessons/:id/speaking/analyze-audio',
    express.json({ limit: '10mb' }),
    async (req, res) => {
      const schema = z.object({
        audioBase64: z.string().min(100).max(8_000_000),
        mimeType: z
          .string()
          .min(5)
          .max(100)
          .refine((val) => /^audio\//i.test(val.trim()), {
            message: 'Audio formati notoʻgʻri.',
          }),
        phraseIndex: z.number().int().min(0).max(20).optional(),
        browserTranscript: z.string().max(1000).optional(),
        lang: z.string().optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Yozib olingan ovoz maʼlumotlari notoʻgʻri.' });
        return;
      }
      const lang = normalizeQuizLang(parsed.data.lang);

      const speakingPack = getSpeakingByLessonId(req.params.id);
      if (!speakingPack) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }

      if (
        typeof parsed.data.phraseIndex === 'number' &&
        parsed.data.phraseIndex >= speakingPack.phrases.length
      ) {
        res.status(400).json({ error: 'Gap indeksi notoʻgʻri.' });
        return;
      }

      try {
        const transcript = parsed.data.browserTranscript?.trim() || '';
        const source: 'browser' | 'none' = transcript ? 'browser' : 'none';

        let checkResult: ReturnType<typeof checkLessonSpeaking> | undefined;
        let roleplayResult: ReturnType<typeof checkLessonRoleplay> | undefined;
        if (typeof parsed.data.phraseIndex === 'number' && transcript) {
          checkResult = checkLessonSpeaking(
            req.params.id,
            parsed.data.phraseIndex,
            transcript,
            lang,
          );
        } else if (transcript) {
          roleplayResult = checkLessonRoleplay(req.params.id, transcript, lang);
          const taskTpl = lang !== 'uz' ? readStaticTaskTemplate(req.params.id, lang) : null;
          if (taskTpl?.speaking?.suggestedReplies && roleplayResult) {
            const srIdx = speakingPack.suggestedReplies.findIndex((r) => r.tr === roleplayResult?.bestSampleTr);
            if (srIdx >= 0 && taskTpl.speaking.suggestedReplies[srIdx]) {
              roleplayResult = { ...roleplayResult, bestSampleUz: taskTpl.speaking.suggestedReplies[srIdx] };
            }
          }
        }

        res.json({
          transcript,
          source,
          checkResult,
          roleplayResult,
        });
      } catch (err) {
        if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
          res.status(404).json({ error: 'Dars topilmadi.' });
          return;
        }
        if (err instanceof Error && err.message === 'INVALID_PHRASE_INDEX') {
          res.status(400).json({ error: 'Gap indeksi notoʻgʻri.' });
          return;
        }
        res.status(500).json({ error: 'Ovozni tahlil qilishda xatolik.' });
      }
    },
  );

  // Mini-muloqot (roleplay) answer checker using local Turkish-aware evaluator
  app.post('/api/lessons/:id/speaking/roleplay/check', async (req, res) => {
    const schema = z.object({
      answer: z.string().trim().min(1).max(1000),
      lang: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Avval savolga javobingizni ayting yoki yozing.' });
      return;
    }
    const lang = normalizeQuizLang(parsed.data.lang);

    const speakingPack = getSpeakingByLessonId(req.params.id);
    if (!speakingPack) {
      res.status(404).json({ error: 'Dars topilmadi.' });
      return;
    }

    try {
      let result = checkLessonRoleplay(req.params.id, parsed.data.answer, lang);

      const taskTpl = lang !== 'uz' ? readStaticTaskTemplate(req.params.id, lang) : null;
      if (taskTpl?.speaking?.suggestedReplies) {
        const srIdx = speakingPack.suggestedReplies.findIndex((r) => r.tr === result.bestSampleTr);
        if (srIdx >= 0 && taskTpl.speaking.suggestedReplies[srIdx]) {
          result = { ...result, bestSampleUz: taskTpl.speaking.suggestedReplies[srIdx] };
        }
      }

      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      res.status(500).json({ error: 'Javobni tekshirishda xatolik.' });
    }
  });

  function overlayLessonTranslation<T extends Parameters<typeof buildGrammarQuiz>[0]>(
    lesson: T,
    tpl: {
      title: string;
      summary: string;
      category: string;
      grammarTitle: string;
      grammarExplanation: string;
      grammarExamples: Array<{ uz: string; noteUz?: string }>;
      vocabulary: Array<{ id: string; meaningUz: string; exampleUz: string }>;
      dialogue: string[];
      listeningTranslation: string;
    },
  ): T {
    const vocabMap = new Map(tpl.vocabulary.map((v) => [v.id, v]));
    return {
      ...lesson,
      titleUz: tpl.title || lesson.titleUz,
      summaryUz: tpl.summary || lesson.summaryUz,
      categoryUz: tpl.category || lesson.categoryUz,
      grammarTitleUz: tpl.grammarTitle || lesson.grammarTitleUz,
      grammarExplanationUz: tpl.grammarExplanation || lesson.grammarExplanationUz,
      grammarExamples: lesson.grammarExamples.map((ex, i) => {
        const tr = tpl.grammarExamples[i];
        return tr ? { ...ex, uz: tr.uz || ex.uz, noteUz: tr.noteUz ?? ex.noteUz } : ex;
      }),
      vocabulary: lesson.vocabulary.map((v) => {
        const tr = vocabMap.get(v.id);
        return tr
          ? { ...v, meaningUz: tr.meaningUz || v.meaningUz, exampleUz: tr.exampleUz || v.exampleUz }
          : v;
      }),
      dialogue: lesson.dialogue.map((d, i) => {
        const trLine = tpl.dialogue[i];
        return trLine ? { ...d, textUz: trLine } : d;
      }),
      listeningTranslationUz: tpl.listeningTranslation || lesson.listeningTranslationUz,
    };
  }

  function applyStaticLessonTranslations<T extends Parameters<typeof buildGrammarQuiz>[0]>(
    lesson: T,
    lang: QuizLang,
  ): T {
    if (lang === 'uz') return lesson;
    const tpl = readStaticTemplate(lesson.id, lang);
    return tpl ? overlayLessonTranslation(lesson, tpl) : lesson;
  }

  async function applyLessonTranslationsWithFallback<
    T extends Parameters<typeof buildGrammarQuiz>[0],
  >(lesson: T, lang: QuizLang): Promise<T> {
    if (lang === 'uz') return lesson;
    const staticHit = readStaticTemplate(lesson.id, lang);
    if (staticHit) return overlayLessonTranslation(lesson, staticHit);
    try {
      const translated = await getOrTranslateLesson(lesson as unknown as Parameters<typeof getOrTranslateLesson>[0], lang);
      return overlayLessonTranslation(lesson, translated);
    } catch (err) {
      console.warn('[QUIZ TRANSLATE] Fallback to source lesson:', (err instanceof Error ? err.message : '').slice(0, 160));
      return lesson;
    }
  }

  // Server-generated grammar exercises (24 per lesson) from each lesson's own grammar examples & dialogue
  app.get('/api/lessons/:id/grammar-quiz', async (req, res) => {
    const seedRaw = Number(req.query.seed ?? 0);
    const seed = Number.isFinite(seedRaw) ? Math.floor(Math.abs(seedRaw)) : 0;
    const lang = normalizeQuizLang(req.query.lang);
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const localized = await applyLessonTranslationsWithFallback(lesson, lang);
      res.json(buildGrammarQuiz(localized, seed, 24, lang));
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        const lesson = getLessonById(req.params.id);
        if (!lesson) {
          res.status(404).json({ error: 'Dars topilmadi.' });
          return;
        }
        const localized = await applyLessonTranslationsWithFallback(lesson, lang);
        res.json(buildGrammarQuiz(localized, seed, 24, lang));
        return;
      }
      handleDbError(res, err, 'Grammatika mashqlarini yuklashda xatolik.');
    }
  });

  app.post('/api/lessons/:id/grammar-quiz/check', async (req, res) => {
    const schema = z.object({
      questionIds: z.array(z.string().min(1).max(200)).min(1).max(40),
      answers: z.record(z.string().min(1).max(200), z.string().max(2500)),
      lang: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javoblar formati notoʻgʻri.' });
      return;
    }
    const lang = normalizeQuizLang(parsed.data.lang);
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const authoritativeExercises = useDb
        ? await sbGetLessonExercisesWithAnswers(req.params.id)
        : lesson.exercises;
      const localized = applyStaticLessonTranslations(lesson, lang);
      res.json(
        checkGrammarQuiz(
          localized,
          parsed.data.answers,
          parsed.data.questionIds,
          authoritativeExercises,
          lang,
        ),
      );
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        try {
          const lesson = getLessonById(req.params.id);
          if (!lesson) {
            res.status(404).json({ error: 'Dars topilmadi.' });
            return;
          }
          const localized = applyStaticLessonTranslations(lesson, lang);
          res.json(
            checkGrammarQuiz(
              localized,
              parsed.data.answers,
              parsed.data.questionIds,
              lesson.exercises,
              lang,
            ),
          );
        } catch (fallbackErr) {
          if (fallbackErr instanceof Error && fallbackErr.message === 'INVALID_QUESTION_ID') {
            res.status(400).json({ error: 'Savol identifikatori notoʻgʻri.' });
            return;
          }
          handleDbError(res, fallbackErr, 'Grammatika mashqlarini tekshirishda xatolik.');
        }
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_QUESTION_ID') {
        res.status(400).json({ error: 'Savol identifikatori notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Grammatika mashqlarini tekshirishda xatolik.');
    }
  });

  // Server-generated vocabulary exercises (24 per lesson) from each lesson's 55–57 word pool
  app.get('/api/lessons/:id/vocab-quiz', async (req, res) => {
    const seedRaw = Number(req.query.seed ?? 0);
    const seed = Number.isFinite(seedRaw) ? Math.floor(Math.abs(seedRaw)) : 0;
    const lang = normalizeQuizLang(req.query.lang);
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const localized = await applyLessonTranslationsWithFallback(lesson, lang);
      res.json(buildVocabQuiz(localized.id, localized.vocabulary, seed, 24, lang));
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        const lesson = getLessonById(req.params.id);
        if (!lesson) {
          res.status(404).json({ error: 'Dars topilmadi.' });
          return;
        }
        const localized = await applyLessonTranslationsWithFallback(lesson, lang);
        res.json(buildVocabQuiz(localized.id, localized.vocabulary, seed, 24, lang));
        return;
      }
      handleDbError(res, err, 'Lugʻat mashqlarini yuklashda xatolik.');
    }
  });

  app.post('/api/lessons/:id/vocab-quiz/check', async (req, res) => {
    const schema = z.object({
      questionIds: z.array(z.string().min(1).max(200)).min(1).max(40),
      answers: z.record(z.string().min(1).max(200), z.string().max(2500)),
      lang: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javoblar formati notoʻgʻri.' });
      return;
    }
    const lang = normalizeQuizLang(parsed.data.lang);
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const lesson = useDb
        ? await sbGetLessonById(req.params.id)
        : getLessonById(req.params.id);
      if (!lesson) {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      const localized = applyStaticLessonTranslations(lesson, lang);
      res.json(checkVocabQuiz(localized.vocabulary, parsed.data.answers, parsed.data.questionIds, lang));
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        try {
          const lesson = getLessonById(req.params.id);
          if (!lesson) {
            res.status(404).json({ error: 'Dars topilmadi.' });
            return;
          }
          const localized = applyStaticLessonTranslations(lesson, lang);
          res.json(checkVocabQuiz(localized.vocabulary, parsed.data.answers, parsed.data.questionIds, lang));
        } catch (fallbackErr) {
          if (fallbackErr instanceof Error && fallbackErr.message === 'INVALID_QUESTION_ID') {
            res.status(400).json({ error: 'Savol identifikatori notoʻgʻri.' });
            return;
          }
          handleDbError(res, fallbackErr, 'Lugʻat mashqlarini tekshirishda xatolik.');
        }
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_QUESTION_ID') {
        res.status(400).json({ error: 'Savol identifikatori notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Lugʻat mashqlarini tekshirishda xatolik.');
    }
  });

  app.post('/api/lessons/:id/complete', requireAuth, async (req: AuthRequest, res) => {
    // Score is computed strictly on the server from exerciseAnswers (client-supplied scores ignored)
    const schema = z.object({
      exerciseAnswers: z.record(z.string().min(1).max(80), z.string().max(300)).optional(),
    });
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Javoblar formati notoʻgʻri.' });
      return;
    }
    try {
      const result = useSupabase()
        ? await sbCompleteLesson(req.user!.uid, req.params.id, parsed.data.exerciseAnswers)
        : completeLesson(req.user!.uid, req.params.id, parsed.data.exerciseAnswers);
      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_EXERCISE_KEY') {
        res.status(400).json({ error: 'Mashq identifikatori notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Natijani saqlashda xatolik.');
    }
  });

  app.post('/api/vocab/toggle-mastered', requireAuth, async (req: AuthRequest, res) => {
    const schema = z.object({ vocabId: z.string().trim().min(1).max(80) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Soʻz identifikatori notoʻgʻri.' });
      return;
    }
    try {
      const result = useSupabase()
        ? await sbToggleMasteredVocab(req.user!.uid, parsed.data.vocabId)
        : toggleMasteredVocab(req.user!.uid, parsed.data.vocabId);
      res.json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'VOCAB_NOT_FOUND') {
        res.status(404).json({ error: 'Soʻz bazadan topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Lugʻat holatini saqlashda xatolik.');
    }
  });

  // ---------- Examinations (Server-side Answer Key & Grading) ----------
  app.get('/api/exams', async (_req, res) => {
    try {
      await ensureSeededIfSupabase();
      const useDb = useSupabase() && getSupabaseSchemaStatus().ready;
      const exams = useDb ? await sbListPublicExams() : listPublicExams();
      res.json({ exams, schemaPending: useSupabase() && !useDb });
    } catch (err) {
      if (isSchemaMissingError(err)) {
        markSchemaMissing();
        res.json({ exams: listPublicExams(), schemaPending: true });
        return;
      }
      handleDbError(res, err, 'Imtihonlarni yuklashda xatolik.');
    }
  });

  app.get('/api/exams/:level', requireAuth, async (req: AuthRequest, res) => {
    const parsed = LevelEnum.safeParse(req.params.level);
    if (!parsed.success) {
      res.status(400).json({ error: 'Daraja notoʻgʻri.' });
      return;
    }
    try {
      await ensureSeededIfSupabase();
      const exam = useSupabase()
        ? await sbGetPublicExamByLevel(parsed.data)
        : getPublicExamByLevel(parsed.data);
      if (!exam) {
        res.status(404).json({ error: 'Imtihon topilmadi.' });
        return;
      }
      res.json({ exam });
    } catch (err) {
      handleDbError(res, err, 'Imtihonni yuklashda xatolik.');
    }
  });

  app.post('/api/exams/:level/submit', requireAuth, async (req: AuthRequest, res) => {
    const levelParsed = LevelEnum.safeParse(req.params.level);
    if (!levelParsed.success) {
      res.status(400).json({ error: 'Daraja notoʻgʻri.' });
      return;
    }
    const bodySchema = z.object({
      answers: z.record(z.string().min(1).max(80), z.number().int().min(0).max(10)),
    });
    const parsed = bodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Javoblar formati notoʻgʻri.' });
      return;
    }
    try {
      const result = useSupabase()
        ? await sbGradeExamSubmission(req.user!.uid, levelParsed.data, parsed.data.answers)
        : gradeExamSubmission(req.user!.uid, levelParsed.data, parsed.data.answers);
      res.json(result);
    } catch (err) {
      if (err instanceof Error && (err.message === 'INVALID_ANSWER_KEY' || err.message === 'INVALID_ANSWER_INDEX')) {
        res.status(400).json({ error: 'Yuborilgan imtihon javoblari notoʻgʻri yoki chegaradan tashqarida.' });
        return;
      }
      if (err instanceof Error && err.message === 'CERT_SIGNING_SECRET_MISSING') {
        res.status(503).json({
          error: 'Imtihon baholandi, ammo sertifikat yaratish uchun serverda CERT_SIGNING_SECRET sozlanmagan.',
        });
        return;
      }
      handleDbError(res, err, 'Imtihonni baholashda xatolik yuz berdi.');
    }
  });

  app.get('/api/certificates/mine', requireAuth, async (req: AuthRequest, res) => {
    try {
      const certificates = useSupabase()
        ? await sbListUserCertificates(req.user!.uid)
        : listUserCertificates(req.user!.uid);
      res.json({ certificates });
    } catch (err) {
      handleDbError(res, err, 'Sertifikatlarni yuklashda xatolik.');
    }
  });

  // ---------- Audio / Turkish TTS ----------
  app.post('/api/audio/tts', optionalAuth, async (req, res) => {
    const schema = z.object({
      text: z.string().trim().min(1).max(2000),
      mode: z.enum(['word', 'sentence', 'dialogue']).optional(),
      gender: z.enum(['male', 'female']).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Oʻqiladigan matnni kiriting.' });
      return;
    }
    try {
      const audio = await generateTurkishSpeechWav({
        text: parsed.data.text,
        mode: parsed.data.mode || 'sentence',
        gender: parsed.data.gender || 'female',
      });
      res.json(audio);
    } catch {
      res.status(502).json({
        code: 'TTS_UNAVAILABLE',
        error: 'Haqiqiy turkcha audio yaratish hozircha mavjud emas. Birozdan keyin qayta urinib koʻring.',
      });
    }
  });

  // ---------- Admin Protected Routes ----------
  app.get('/api/admin/overview', requireAdmin, async (_req, res) => {
    try {
      const overview = useSupabase() ? await sbGetAdminOverview() : getAdminOverview();
      res.json(overview);
    } catch (err) {
      handleDbError(res, err, 'Statistikani yuklashda xatolik.');
    }
  });

  app.get('/api/admin/students', requireAdmin, async (_req, res) => {
    try {
      const students = useSupabase() ? await sbListAdminStudents() : listAdminStudents();
      res.json({ students });
    } catch (err) {
      handleDbError(res, err, 'Talabalar roʻyxatini yuklashda xatolik.');
    }
  });

  app.patch('/api/admin/students/:id/role', requireAdmin, async (req: AuthRequest, res) => {
    const schema = z.object({ role: z.enum(['student', 'admin']) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Rol notoʻgʻri.' });
      return;
    }
    try {
      const updated = useSupabase()
        ? await sbSetUserRoleAdmin(req.user!.uid, req.params.id, parsed.data.role)
        : setUserRoleAdmin(req.user!.uid, req.params.id, parsed.data.role);
      res.json({ user: updated });
    } catch (err) {
      if (err instanceof Error && err.message === 'CANNOT_DEMOTE_SELF') {
        res.status(400).json({ error: 'Oʻzingizning administrator huquqingizni olib tashlay olmaysiz.' });
        return;
      }
      if (err instanceof Error && err.message === 'CANNOT_DEMOTE_FOUNDER') {
        res.status(403).json({ error: 'Asosiy administrator huquqini olib tashlab boʻlmaydi.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_USER_ID') {
        res.status(400).json({ error: 'Foydalanuvchi identifikatori notoʻgʻri.' });
        return;
      }
      if (err instanceof Error && err.message === 'USER_NOT_FOUND') {
        res.status(404).json({ error: 'Foydalanuvchi topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Rolni yangilashda xatolik.');
    }
  });

  app.put('/api/admin/lessons/:id', requireAdmin, async (req, res) => {
    const schema = z.object({
      titleTr: z.string().trim().min(2).max(160).optional(),
      titleUz: z.string().trim().min(2).max(160).optional(),
      categoryUz: z.string().trim().min(2).max(80).optional(),
      durationMinutes: z.number().int().min(5).max(180).optional(),
      summaryUz: z.string().trim().min(4).max(600).optional(),
      grammarTitleUz: z.string().trim().min(2).max(200).optional(),
      grammarExplanationUz: z.string().trim().min(4).max(3000).optional(),
      listeningScriptTr: z.string().trim().min(4).max(1500).optional(),
      listeningTranslationUz: z.string().trim().min(4).max(1500).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Dars maydonlarini toʻgʻri toʻldiring.' });
      return;
    }
    try {
      const updated = useSupabase()
        ? await sbUpdateLessonAdmin(req.params.id, parsed.data)
        : updateLessonAdmin(req.params.id, parsed.data);
      res.json({ lesson: updated });
    } catch (err) {
      if (err instanceof Error && err.message === 'LESSON_NOT_FOUND') {
        res.status(404).json({ error: 'Dars topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Darsni yangilashda xatolik.');
    }
  });

  app.get('/api/admin/exams/:level', requireAdmin, async (req, res) => {
    const parsed = LevelEnum.safeParse(req.params.level);
    if (!parsed.success) {
      res.status(400).json({ error: 'Daraja notoʻgʻri.' });
      return;
    }
    try {
      const exam = useSupabase()
        ? await sbGetFullExamAdmin(parsed.data)
        : getFullExamAdmin(parsed.data);
      if (!exam) {
        res.status(404).json({ error: 'Imtihon topilmadi.' });
        return;
      }
      res.json({ exam });
    } catch (err) {
      handleDbError(res, err, 'Imtihonni yuklashda xatolik.');
    }
  });

  app.put('/api/admin/exams/:level/questions', requireAdmin, async (req, res) => {
    const levelParsed = LevelEnum.safeParse(req.params.level);
    if (!levelParsed.success) {
      res.status(400).json({ error: 'Daraja notoʻgʻri.' });
      return;
    }
    const qSchema = z.object({
      questions: z
        .array(
          z.object({
            id: z.string().min(1).max(60),
            sectionUz: z.string().min(1).max(60),
            promptUz: z.string().min(3).max(500),
            contextTr: z.string().max(1000).optional(),
            options: z.array(z.string().min(1).max(240)).min(2).max(6),
            correctIndex: z.number().int().min(0).max(5),
            explanationUz: z.string().min(2).max(600),
          })
        )
        .min(1)
        .max(30),
    });
    const parsed = qSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Savollar tuzilmasi notoʻgʻri.' });
      return;
    }
    try {
      const exam = useSupabase()
        ? await sbUpdateExamQuestionsAdmin(levelParsed.data, parsed.data.questions)
        : updateExamQuestionsAdmin(levelParsed.data, parsed.data.questions);
      res.json({ exam });
    } catch (err) {
      if (
        err instanceof Error &&
        (err.message === 'DUPLICATE_QUESTION_ID' || err.message === 'INVALID_CORRECT_INDEX')
      ) {
        res.status(400).json({ error: 'Savol identifikatori takrorlangan yoki toʻgʻri javob indeksi notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Savollarni saqlashda xatolik.');
    }
  });

  app.post('/api/admin/audio', requireAdmin, async (req, res) => {
    const schema = z.object({
      lessonId: z.string().max(40).optional(),
      levelCode: LevelEnum,
      titleUz: z.string().trim().min(2).max(160),
      transcriptTr: z.string().trim().min(3).max(1500),
      translationUz: z.string().trim().min(3).max(1500),
      durationLabel: z.string().trim().min(1).max(20).default('0:30'),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Audio maʼlumotlarini toʻliq kiriting.' });
      return;
    }
    try {
      const track = useSupabase()
        ? await sbAddAudioTrackAdmin(parsed.data)
        : addAudioTrackAdmin(parsed.data);
      res.status(201).json({ track });
    } catch (err) {
      handleDbError(res, err, 'Audio qoʻshishda xatolik.');
    }
  });

  app.post(
    '/api/admin/audio/upload',
    express.json({ limit: '12mb' }),
    requireAdmin,
    async (req, res) => {
      if (!useSupabase()) {
        res.status(503).json({
          error: 'Audio fayl yuklash uchun Supabase Storage sozlanishi kerak.',
        });
        return;
      }
      const schema = z.object({
        lessonId: z.string().max(40).optional(),
        levelCode: LevelEnum,
        titleUz: z.string().trim().min(2).max(160),
        transcriptTr: z.string().trim().min(3).max(1500),
        translationUz: z.string().trim().min(3).max(1500),
        durationLabel: z.string().trim().min(1).max(20).default('0:30'),
        fileName: z.string().trim().min(1).max(120),
        mimeType: z.string().trim().min(5).max(60),
        dataBase64: z.string().min(16).max(11_500_000),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Audio fayl va maʼlumotlarni toʻliq kiriting.' });
        return;
      }
      try {
        const track = await sbUploadAudioTrackAdmin(parsed.data);
        res.status(201).json({ track });
      } catch (err) {
        if (err instanceof Error && err.message === 'INVALID_AUDIO_TYPE') {
          res.status(400).json({ error: 'Faqat MP3, WAV, OGG, M4A yoki WebM audio fayllarga ruxsat beriladi.' });
          return;
        }
        if (err instanceof Error && err.message === 'INVALID_AUDIO_SIZE') {
          res.status(400).json({ error: 'Audio fayl hajmi 8 MB dan oshmasligi kerak.' });
          return;
        }
        handleDbError(res, err, 'Audio faylni yuklashda xatolik.');
      }
    }
  );

  app.delete('/api/admin/audio/:id', requireAdmin, async (req, res) => {
    try {
      const ok = useSupabase()
        ? await sbDeleteAudioTrackAdmin(req.params.id)
        : deleteAudioTrackAdmin(req.params.id);
      if (!ok) {
        res.status(404).json({ error: 'Audio topilmadi.' });
        return;
      }
      res.json({ ok: true });
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_AUDIO_ID') {
        res.status(400).json({ error: 'Audio identifikatori notoʻgʻri.' });
        return;
      }
      handleDbError(res, err, 'Audioni oʻchirishda xatolik.');
    }
  });

  app.get('/api/admin/certificates', requireAdmin, async (_req, res) => {
    try {
      const certificates = useSupabase()
        ? await sbListAllCertificatesAdmin()
        : listAllCertificatesAdmin();
      res.json({ certificates });
    } catch (err) {
      handleDbError(res, err, 'Sertifikatlarni yuklashda xatolik.');
    }
  });

  app.post('/api/admin/certificates/issue', requireAdmin, async (req, res) => {
    const schema = z.object({
      userId: z.string().min(1).max(100),
      levelCode: CertLevelEnum,
      score: z.number().min(70).max(100).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Talaba va darajani toʻgʻri tanlang.' });
      return;
    }
    try {
      const payload = {
        userId: parsed.data.userId,
        levelCode: parsed.data.levelCode,
        score: parsed.data.score ?? 70,
      };
      const cert = useSupabase()
        ? await sbIssueCertificateAdmin(payload)
        : issueCertificateAdmin(payload);
      res.status(201).json({ certificate: cert });
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_USER_ID') {
        res.status(400).json({ error: 'Talaba identifikatori notoʻgʻri.' });
        return;
      }
      if (err instanceof Error && err.message === 'USER_NOT_FOUND') {
        res.status(404).json({ error: 'Talaba topilmadi.' });
        return;
      }
      if (err instanceof Error && err.message === 'EXAM_REQUIREMENT_NOT_MET') {
        res.status(400).json({
          error: 'Sertifikat berish uchun talaba avval tegishli final imtihondan muvaffaqiyatli oʻtgan boʻlishi kerak.',
        });
        return;
      }
      if (err instanceof Error && err.message === 'CERT_SIGNING_SECRET_MISSING') {
        res.status(503).json({
          error: 'Sertifikat imzolash uchun serverda CERT_SIGNING_SECRET oʻrnatilmagan.',
        });
        return;
      }
      handleDbError(res, err, 'Sertifikat berishda xatolik.');
    }
  });

  app.post('/api/admin/certificates/:id/revoke', requireAdmin, async (req, res) => {
    const schema = z.object({ status: z.enum(['active', 'revoked']) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Holat notoʻgʻri.' });
      return;
    }
    try {
      const cert = useSupabase()
        ? await sbRevokeCertificateAdmin(req.params.id, parsed.data.status)
        : revokeCertificateAdmin(req.params.id, parsed.data.status);
      res.json({ certificate: cert });
    } catch (err) {
      if (err instanceof Error && err.message === 'CERT_NOT_FOUND') {
        res.status(404).json({ error: 'Sertifikat topilmadi.' });
        return;
      }
      handleDbError(res, err, 'Sertifikat holatini yangilashda xatolik.');
    }
  });

  // ---------- Private Founder Contact Chat (routed strictly to sabirovadilnoza2005@gmail.com) ----------
  const founderMessageSchema = z.object({
    body: z.string().trim().min(1, 'Xabar boʻsh boʻlmasligi kerak.').max(2000, 'Xabar 2000 belgidan oshmasligi kerak.'),
    clientMsgId: z.string().trim().max(100).optional(),
  });

  async function resolveUserProfileName(uid: string, fallbackEmail: string): Promise<string> {
    try {
      const profile = useSupabase() ? await sbGetUserById(uid) : getUserById(uid);
      return profile?.fullName || fallbackEmail;
    } catch {
      return fallbackEmail;
    }
  }

  app.get('/api/founder-chat/status', requireAuth, (req: AuthRequest, res) => {
    const user = req.user!;
    res.json({
      isFounder: isFounderEmail(user.email),
      unreadCount: getUnreadCountForUser(user.uid, user.email),
    });
  });

  app.get('/api/founder-chat/my-thread', requireAuth, (req: AuthRequest, res) => {
    const user = req.user!;
    const thread = getFounderThreadMessages(user.uid);
    res.json({
      founderName: FOUNDER_DISPLAY_NAME,
      messages: thread.messages,
    });
  });

  app.post('/api/founder-chat/my-thread/messages', requireAuth, async (req: AuthRequest, res) => {
    const parsed = founderMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Xabar notoʻgʻri.' });
      return;
    }
    const user = req.user!;
    const fullName = await resolveUserProfileName(user.uid, user.email);
    try {
      const result = appendFounderMessage({
        threadUserId: user.uid,
        senderUserId: user.uid,
        senderRole: 'student',
        senderName: fullName,
        senderEmail: user.email,
        body: parsed.data.body,
        clientMsgId: parsed.data.clientMsgId,
      });
      if (!result.duplicate) {
        broadcastFounderMessage(result.message);
      }
      res.status(201).json({ message: result.message });
    } catch {
      res.status(400).json({ error: 'Xabarni saqlab boʻlmadi.' });
    }
  });

  app.post('/api/founder-chat/my-thread/read', requireAuth, (req: AuthRequest, res) => {
    const user = req.user!;
    const result = markFounderThreadRead(user.uid, 'student');
    if (result.updatedCount > 0) {
      broadcastFounderRead(user.uid, 'student');
    }
    res.json({ ok: true, updatedCount: result.updatedCount });
  });

  // Strictly founder-only (sabirovadilnoza2005@gmail.com) endpoints — even other admins receive 403
  app.get('/api/founder-chat/inbox', requireFounder, (_req: AuthRequest, res) => {
    const threads = listFounderThreads();
    res.json({ threads });
  });

  app.get('/api/founder-chat/threads/:userId', requireFounder, (req: AuthRequest, res) => {
    const threadUserId = String(req.params.userId || '').trim();
    if (!threadUserId) {
      res.status(400).json({ error: 'Suhbat ID notoʻgʻri.' });
      return;
    }
    const thread = getFounderThreadMessages(threadUserId);
    res.json({
      threadUserId,
      studentName: thread.meta?.studentName || 'Talaba',
      studentEmail: thread.meta?.studentEmail || '',
      messages: thread.messages,
    });
  });

  app.post('/api/founder-chat/threads/:userId/messages', requireFounder, (req: AuthRequest, res) => {
    const threadUserId = String(req.params.userId || '').trim();
    if (!threadUserId) {
      res.status(400).json({ error: 'Suhbat ID notoʻgʻri.' });
      return;
    }
    const parsed = founderMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Xabar notoʻgʻri.' });
      return;
    }
    const user = req.user!;
    try {
      const result = appendFounderMessage({
        threadUserId,
        senderUserId: user.uid,
        senderRole: 'founder',
        senderName: FOUNDER_DISPLAY_NAME,
        senderEmail: user.email,
        body: parsed.data.body,
        clientMsgId: parsed.data.clientMsgId,
      });
      if (!result.duplicate) {
        broadcastFounderMessage(result.message);
      }
      res.status(201).json({ message: result.message });
    } catch {
      res.status(400).json({ error: 'Javobni yuborib boʻlmadi.' });
    }
  });

  app.post('/api/founder-chat/threads/:userId/read', requireFounder, (req: AuthRequest, res) => {
    const threadUserId = String(req.params.userId || '').trim();
    if (!threadUserId) {
      res.status(400).json({ error: 'Suhbat ID notoʻgʻri.' });
      return;
    }
    const result = markFounderThreadRead(threadUserId, 'founder');
    if (result.updatedCount > 0) {
      broadcastFounderRead(threadUserId, 'founder');
    }
    res.json({ ok: true, updatedCount: result.updatedCount });
  });

  // Unknown API route guard
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API manzili topilmadi.' });
  });

  // ---------- Vite Dev Middleware / Static Production ----------
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  const httpServer = http.createServer(app);
  attachFounderChatWs(httpServer, async (token) => {
    const verified = await resolveAuthToken(token);
    if (!verified) return null;
    const fullName = await resolveUserProfileName(verified.uid, verified.email);
    return {
      uid: verified.uid,
      role: verified.role,
      email: verified.email,
      fullName,
    };
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TÜRKÇE AKADEMİ server listening on port ${PORT} (storage: ${useSupabase() ? 'supabase' : 'local_server_store'})`
    );
  });
}

createServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
