import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  ACHIEVEMENTS_SEED,
  AUDIO_LIBRARY_SEED,
  EXAMS_SEED,
  LESSONS_SEED,
  LEVELS_META,
} from './curriculum-data.ts';
import { computeExamSections } from './data/exams.ts';
import {
  createCertificateSignature,
  isCertSigningConfigured,
  toPublicCertificateVerification,
} from './cert-crypto.ts';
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
  UserProfile,
  UserRole,
} from '../src/types/academy.ts';

interface StoredUser extends UserProfile {
  passwordHash: string;
}

interface StoredProgress {
  completedLessonIds: string[];
  masteredVocabIds: string[];
  lessonScores: Record<string, number>;
  unlockedAchievements: Record<string, string>; // achievementId -> ISO timestamp
  aiMessagesCount: number;
}

interface StoreState {
  adminClaimHash: string | null;
  adminEmail: string | null;
  users: StoredUser[];
  progress: Record<string, StoredProgress>;
  examAttempts: ExamAttemptResult[];
  certificates: CertificateRecord[];
  lessons: Lesson[];
  exams: LevelExamFull[];
  audioTracks: AudioTrack[];
  passwordResetRequests: Array<{ email: string; requestedAt: string }>;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.resolve(DATA_DIR, 'academy-store.json');

// Session signing secret: uses env var when provided, otherwise ephemeral random 256-bit key in memory.
// Certificate signing secret is NEVER given a random fallback (see server/cert-crypto.ts).
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(plain: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(plain, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export function signSessionToken(payload: { uid: string; role: UserRole; email: string }): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined
): { uid: string; role: UserRole; email: string } | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as {
      uid: string;
      role: UserRole;
      email: string;
      exp: number;
    };
    if (!parsed.uid || !parsed.exp || parsed.exp < Date.now()) return null;
    const role: UserRole = isFounderEmail(parsed.email) ? 'admin' : parsed.role;
    return { uid: parsed.uid, role, email: parsed.email };
  } catch {
    return null;
  }
}

// Certificate signature creation & verification live in server/cert-crypto.ts.

function generateCertificateId(levelCode: CertificateLevel): string {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `TA-${levelCode}-${random}`;
}

function createDefaultState(): StoreState {
  return {
    adminClaimHash: null,
    adminEmail: null,
    users: [],
    progress: {},
    examAttempts: [],
    certificates: [],
    lessons: structuredClone(LESSONS_SEED),
    exams: structuredClone(EXAMS_SEED),
    audioTracks: structuredClone(AUDIO_LIBRARY_SEED),
    passwordResetRequests: [],
  };
}

let state: StoreState = loadState();

function loadState(): StoreState {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const fresh = createDefaultState();
      persistState(fresh);
      return fresh;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    const seedById = new Map(LESSONS_SEED.map((l) => [l.id, l]));
    const loadedLessons =
      Array.isArray(parsed.lessons) && parsed.lessons.length > 0
        ? parsed.lessons.map((l) => {
            const seed = seedById.get(l.id);
            if (!seed) return l;
            const existingVocabIds = new Set((l.vocabulary || []).map((v) => v.id));
            const existingWords = new Set(
              (l.vocabulary || []).map((v) => v.wordTr.trim().toLocaleLowerCase('tr-TR'))
            );
            const missingVocab = seed.vocabulary.filter(
              (v) => !existingVocabIds.has(v.id) && !existingWords.has(v.wordTr.trim().toLocaleLowerCase('tr-TR'))
            );
            const nextVocab =
              missingVocab.length > 0 ? [...(l.vocabulary || []), ...missingVocab] : l.vocabulary;

            const shouldUpgradeGrammar =
              seed.grammarExplanationUz.trim().length >
              (l.grammarExplanationUz || '').trim().length;
            const shouldUpgradeDialogue =
              (l.dialogue?.length ?? 0) < 5 && seed.dialogue.length >= 6;
            const curListeningCount = Array.isArray(l.listeningQuestion?.questions)
              ? l.listeningQuestion.questions.length
              : 1;
            const seedListeningCount = Array.isArray(seed.listeningQuestion?.questions)
              ? seed.listeningQuestion.questions.length
              : 1;
            const shouldUpgradeListening =
              ((l.listeningScriptTr || '').trim().length < 200 &&
                seed.listeningScriptTr.trim().length >= 260) ||
              (curListeningCount < 3 && seedListeningCount >= 4);

            if (
              shouldUpgradeGrammar ||
              shouldUpgradeDialogue ||
              shouldUpgradeListening ||
              missingVocab.length > 0
            ) {
              return {
                ...l,
                grammarExplanationUz: shouldUpgradeGrammar
                  ? seed.grammarExplanationUz
                  : l.grammarExplanationUz,
                grammarExamples:
                  shouldUpgradeGrammar && seed.grammarExamples.length > (l.grammarExamples?.length ?? 0)
                    ? seed.grammarExamples
                    : l.grammarExamples,
                dialogue: shouldUpgradeDialogue ? seed.dialogue : l.dialogue,
                listeningScriptTr: shouldUpgradeListening
                  ? seed.listeningScriptTr
                  : l.listeningScriptTr,
                listeningTranslationUz: shouldUpgradeListening
                  ? seed.listeningTranslationUz
                  : l.listeningTranslationUz,
                listeningQuestion: shouldUpgradeListening
                  ? seed.listeningQuestion
                  : l.listeningQuestion,
                vocabulary: nextVocab,
              };
            }
            return l;
          })
        : structuredClone(LESSONS_SEED);

    const existingAudioTracks = Array.isArray(parsed.audioTracks)
      ? parsed.audioTracks
      : structuredClone(AUDIO_LIBRARY_SEED);
    const existingAudioKeys = new Set(
      existingAudioTracks.map((t) => `${t.levelCode}|${t.titleUz.trim().toLowerCase()}`)
    );
    const missingAudioTracks = AUDIO_LIBRARY_SEED.filter(
      (t) => !existingAudioKeys.has(`${t.levelCode}|${t.titleUz.trim().toLowerCase()}`)
    );
    const loadedAudioTracks =
      missingAudioTracks.length > 0
        ? [...existingAudioTracks, ...structuredClone(missingAudioTracks)]
        : existingAudioTracks;

    return {
      adminClaimHash: parsed.adminClaimHash ?? null,
      adminEmail: parsed.adminEmail ?? null,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      progress: parsed.progress ?? {},
      examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      lessons: loadedLessons,
      exams:
        Array.isArray(parsed.exams) && parsed.exams.length > 0
          ? EXAMS_SEED.map((seedEx) => {
              const saved = parsed.exams!.find((e) => e.levelCode === seedEx.levelCode);
              if (!saved || (saved.questions?.length ?? 0) < seedEx.questions.length) {
                return structuredClone(seedEx);
              }
              return saved;
            })
          : structuredClone(EXAMS_SEED),
      audioTracks: loadedAudioTracks,
      passwordResetRequests: Array.isArray(parsed.passwordResetRequests) ? parsed.passwordResetRequests : [],
    };
  } catch {
    return createDefaultState();
  }
}

function persistState(next: StoreState): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpPath = path.resolve(DATA_DIR, `academy-store.${process.pid}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(next, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function save(): void {
  persistState(state);
}

function ensureProgress(userId: string): StoredProgress {
  if (!state.progress[userId]) {
    state.progress[userId] = {
      completedLessonIds: [],
      masteredVocabIds: [],
      lessonScores: {},
      unlockedAchievements: {},
      aiMessagesCount: 0,
    };
  }
  return state.progress[userId];
}

function toPublicProfile(user: StoredUser): UserProfile {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role === 'admin' || isFounderEmail(user.email) ? 'admin' : 'student',
    currentLevel: user.currentLevel,
    xp: user.xp,
    streakDays: user.streakDays,
    createdAt: user.createdAt,
    lastActiveAt: user.lastActiveAt,
  };
}

function unlockAchievement(user: StoredUser, prog: StoredProgress, achId: string): Achievement | null {
  if (prog.unlockedAchievements[achId]) return null;
  const meta = ACHIEVEMENTS_SEED.find((a) => a.id === achId);
  if (!meta) return null;
  const now = new Date().toISOString();
  prog.unlockedAchievements[achId] = now;
  user.xp += meta.xpReward;
  return { ...meta, unlocked: true, unlockedAt: now };
}

function getLevelOrder(level: LevelCode): number {
  return LEVELS_META.find((l) => l.code === level)?.orderIndex ?? 1;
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

// ---------- Admin bootstrap & auth ----------

export function getAdminBootstrapStatus(): { envConfigured: boolean; claimed: boolean } {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  return {
    envConfigured: Boolean(envPass),
    claimed: Boolean(state.adminClaimHash),
  };
}

export function claimFirstRunAdmin(params: {
  fullName: string;
  email: string;
  password: string;
}): { token: string; user: UserProfile } {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    throw new Error('ADMIN_ALREADY_CONFIGURED');
  }
  if (state.adminClaimHash) {
    throw new Error('ADMIN_ALREADY_CLAIMED');
  }
  const normalizedEmail = params.email.trim().toLowerCase();
  const hash = hashPassword(params.password);
  state.adminClaimHash = hash;
  state.adminEmail = normalizedEmail;

  let user = state.users.find((u) => u.email === normalizedEmail);
  const now = new Date().toISOString();
  if (user) {
    user.role = 'admin';
    user.passwordHash = hash;
    user.fullName = params.fullName.trim();
    user.lastActiveAt = now;
  } else {
    user = {
      id: `adm-${crypto.randomUUID()}`,
      fullName: params.fullName.trim(),
      email: normalizedEmail,
      passwordHash: hash,
      role: 'admin',
      currentLevel: 'C1',
      xp: 0,
      streakDays: 1,
      createdAt: now,
      lastActiveAt: now,
    };
    state.users.push(user);
    ensureProgress(user.id);
  }
  save();
  const token = signSessionToken({ uid: user.id, role: 'admin', email: user.email });
  return { token, user: toPublicProfile(user) };
}

export function loginAdminWithPasscode(params: {
  email?: string;
  passcode: string;
}): { token: string; user: UserProfile } {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  let matched = false;
  if (envPass) {
    const a = Buffer.from(params.passcode);
    const b = Buffer.from(envPass);
    matched = a.length === b.length && crypto.timingSafeEqual(a, b);
  } else if (state.adminClaimHash) {
    matched = verifyPassword(params.passcode, state.adminClaimHash);
  } else {
    throw new Error('ADMIN_NOT_INITIALIZED');
  }
  if (!matched) {
    throw new Error('INVALID_CREDENTIALS');
  }
  const targetEmail = (params.email?.trim().toLowerCase() || state.adminEmail || 'admin@turkceakademi.uz');
  let user = state.users.find((u) => u.role === 'admin' && u.email === targetEmail);
  if (!user) {
    user = state.users.find((u) => u.role === 'admin');
  }
  const now = new Date().toISOString();
  if (!user) {
    user = {
      id: `adm-${crypto.randomUUID()}`,
      fullName: 'Dilnoza Sabirova',
      email: targetEmail,
      passwordHash: hashPassword(crypto.randomBytes(24).toString('hex')),
      role: 'admin',
      currentLevel: 'C1',
      xp: 0,
      streakDays: 1,
      createdAt: now,
      lastActiveAt: now,
    };
    state.users.push(user);
    ensureProgress(user.id);
  } else {
    user.lastActiveAt = now;
  }
  save();
  const token = signSessionToken({ uid: user.id, role: 'admin', email: user.email });
  return { token, user: toPublicProfile(user) };
}

// ---------- Student Auth ----------

export function registerStudent(params: {
  fullName: string;
  email: string;
  password: string;
  startingLevel?: LevelCode;
}): { token: string; user: UserProfile } {
  const email = params.email.trim().toLowerCase();
  if (state.users.some((u) => u.email === email)) {
    throw new Error('EMAIL_EXISTS');
  }
  const now = new Date().toISOString();
  const user: StoredUser = {
    id: `stu-${crypto.randomUUID()}`,
    fullName: params.fullName.trim(),
    email,
    passwordHash: hashPassword(params.password),
    role: 'student', // Always student on public registration
    currentLevel: params.startingLevel || 'A1',
    xp: 0,
    streakDays: 1,
    createdAt: now,
    lastActiveAt: now,
  };
  state.users.push(user);
  ensureProgress(user.id);
  save();
  const token = signSessionToken({ uid: user.id, role: 'student', email: user.email });
  return { token, user: { ...toPublicProfile(user), role: 'student' } };
}

export function loginUser(params: { email: string; password: string }): { token: string; user: UserProfile } {
  const email = params.email.trim().toLowerCase();
  const user = state.users.find((u) => u.email === email);
  if (!user || !verifyPassword(params.password, user.passwordHash)) {
    throw new Error('INVALID_CREDENTIALS');
  }
  if (isFounderEmail(user.email) && user.role !== 'admin') {
    user.role = 'admin';
  }
  user.lastActiveAt = new Date().toISOString();
  save();
  const token = signSessionToken({ uid: user.id, role: user.role, email: user.email });
  return { token, user: toPublicProfile(user) };
}

export function getUserById(userId: string): UserProfile | null {
  const user = state.users.find((u) => u.id === userId);
  if (!user) return null;
  const profile = toPublicProfile(user);
  if (isFounderEmail(profile.email) && profile.role !== 'admin') {
    return { ...profile, role: 'admin' };
  }
  return profile;
}

export function updateOwnProfile(
  userId: string,
  patch: { fullName?: string; currentLevel?: LevelCode }
): UserProfile {
  const user = state.users.find((u) => u.id === userId);
  if (!user) throw new Error('USER_NOT_FOUND');
  if (patch.fullName !== undefined) user.fullName = patch.fullName.trim();
  if (patch.currentLevel !== undefined) user.currentLevel = patch.currentLevel;
  save();
  return toPublicProfile(user);
}

export function recordPasswordResetRequest(email: string): void {
  state.passwordResetRequests.push({
    email: email.trim().toLowerCase(),
    requestedAt: new Date().toISOString(),
  });
  save();
}

// ---------- Curriculum & Levels ----------

export function getLevels() {
  return LEVELS_META;
}

export function listLessonSummaries(userId?: string): LessonSummary[] {
  const prog = userId ? state.progress[userId] : undefined;
  return [...state.lessons]
    .sort((a, b) => a.globalOrder - b.globalOrder)
    .map((l) => ({
      id: l.id,
      levelCode: l.levelCode,
      orderInLevel: l.orderInLevel,
      globalOrder: l.globalOrder,
      categoryUz: l.categoryUz,
      durationMinutes: l.durationMinutes,
      titleTr: l.titleTr,
      titleUz: l.titleUz,
      summaryUz: l.summaryUz,
      vocabCount: l.vocabulary.length,
      exerciseCount: l.exercises.length,
      completed: prog ? prog.completedLessonIds.includes(l.id) : false,
      exerciseScore: prog ? prog.lessonScores[l.id] : undefined,
    }));
}

export function getLessonById(lessonId: string): Lesson | null {
  const lesson = state.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  // Strictly strip exercise answer keys & explanations and listening correctIndex
  return {
    ...lesson,
    listeningQuestion: {
      promptUz: lesson.listeningQuestion.promptUz,
      options: lesson.listeningQuestion.options,
      questions: Array.isArray(lesson.listeningQuestion.questions)
        ? lesson.listeningQuestion.questions.map((item) => ({
            promptUz: item.promptUz,
            options: item.options,
          }))
        : undefined,
    },
    exercises: lesson.exercises.map((ex) => ({
      id: ex.id,
      type: ex.type,
      promptUz: ex.promptUz,
      sentenceTr: ex.sentenceTr,
      options: ex.options,
    })),
  };
}

export function checkLessonExercises(
  lessonId: string,
  answers: Record<string, string>
): ExerciseCheckResult {
  const lesson = state.lessons.find((l) => l.id === lessonId);
  if (!lesson) throw new Error('LESSON_NOT_FOUND');

  const validIds = new Set(lesson.exercises.map((ex) => ex.id));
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
  const feedback = lesson.exercises.map((ex) => {
    const target = normEx(String(ex.correctAnswer || ''));
    const given = normEx(String(answers[ex.id] || ''));
    const isCorrect = Boolean(given && target && given === target);
    if (isCorrect) correctCount += 1;
    return {
      exerciseId: ex.id,
      isCorrect,
      correctAnswer: String(ex.correctAnswer || ''),
      explanationUz: String(ex.explanationUz || ''),
    };
  });

  const totalCount = lesson.exercises.length;
  const score = totalCount === 0 ? 100 : Math.round((correctCount / totalCount) * 100);
  return { score, correctCount, totalCount, feedback };
}

export function checkLessonListening(
  lessonId: string,
  selectedIndex: number,
  questionIndex = 0
): ListeningCheckResult {
  const lesson = state.lessons.find((l) => l.id === lessonId);
  if (!lesson) throw new Error('LESSON_NOT_FOUND');

  const items =
    Array.isArray(lesson.listeningQuestion.questions) &&
    lesson.listeningQuestion.questions.length > 0
      ? lesson.listeningQuestion.questions
      : [lesson.listeningQuestion];

  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= items.length) {
    throw new Error('INVALID_ANSWER_INDEX');
  }
  const target = items[questionIndex];
  const optionsLen = target.options.length;
  const correctIndex = Number(target.correctIndex ?? -1);
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= optionsLen) {
    throw new Error('INVALID_ANSWER_INDEX');
  }
  return {
    isCorrect: selectedIndex === correctIndex,
    correctIndex,
    questionIndex,
  };
}

export function getCurriculumOutlineForAI(): string {
  return [...state.lessons]
    .sort((a, b) => a.globalOrder - b.globalOrder)
    .map((l) => `${l.levelCode}.${l.orderInLevel}: ${l.titleTr} (${l.titleUz})`)
    .join('\n');
}

export function listAudioTracks(): AudioTrack[] {
  return state.audioTracks;
}

// ---------- Student Dashboard & Progress ----------

export function getStudentDashboard(userId: string): DashboardData {
  const user = state.users.find((u) => u.id === userId);
  if (!user) throw new Error('USER_NOT_FOUND');
  const prog = ensureProgress(userId);
  const attempts = state.examAttempts
    .filter((a) => a.userId === userId)
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  const certs = state.certificates
    .filter((c) => c.userId === userId)
    .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));

  const levelProgress = LEVELS_META.map((lvl) => {
    const levelLessons = state.lessons.filter((l) => l.levelCode === lvl.code);
    const completedCount = levelLessons.filter((l) => prog.completedLessonIds.includes(l.id)).length;
    const lvlAttempts = attempts.filter((a) => a.levelCode === lvl.code);
    const bestExamScore = lvlAttempts.length > 0 ? Math.max(...lvlAttempts.map((a) => a.score)) : null;
    const examPassed = lvlAttempts.some((a) => a.passed);
    return {
      code: lvl.code,
      titleUz: lvl.titleUz,
      completedCount,
      totalCount: levelLessons.length,
      bestExamScore,
      examPassed,
    };
  });

  const sortedLessons = [...state.lessons].sort((a, b) => a.globalOrder - b.globalOrder);
  const nextRaw = sortedLessons.find((l) => !prog.completedLessonIds.includes(l.id)) ?? null;
  const nextLesson: LessonSummary | null = nextRaw
    ? {
        id: nextRaw.id,
        levelCode: nextRaw.levelCode,
        orderInLevel: nextRaw.orderInLevel,
        globalOrder: nextRaw.globalOrder,
        categoryUz: nextRaw.categoryUz,
        durationMinutes: nextRaw.durationMinutes,
        titleTr: nextRaw.titleTr,
        titleUz: nextRaw.titleUz,
        summaryUz: nextRaw.summaryUz,
        vocabCount: nextRaw.vocabulary.length,
        exerciseCount: nextRaw.exercises.length,
        completed: false,
      }
    : null;

  const achievements: Achievement[] = ACHIEVEMENTS_SEED.map((a) => ({
    ...a,
    unlocked: Boolean(prog.unlockedAchievements[a.id]),
    unlockedAt: prog.unlockedAchievements[a.id],
  }));

  const totalLessons = state.lessons.length || 50;
  const overallPercent = Math.round((prog.completedLessonIds.length / totalLessons) * 100);

  return {
    profile: toPublicProfile(user),
    completedLessonIds: prog.completedLessonIds,
    masteredVocabIds: prog.masteredVocabIds,
    lessonScores: prog.lessonScores,
    levelProgress,
    examHistory: attempts,
    certificates: certs,
    achievements,
    nextLesson,
    totalLessons,
    overallPercent,
  };
}

export function completeLesson(
  userId: string,
  lessonId: string,
  exerciseAnswers?: Record<string, string>
) {
  const user = state.users.find((u) => u.id === userId);
  if (!user) throw new Error('USER_NOT_FOUND');
  const lesson = state.lessons.find((l) => l.id === lessonId);
  if (!lesson) throw new Error('LESSON_NOT_FOUND');
  const prog = ensureProgress(userId);
  const alreadyDone = prog.completedLessonIds.includes(lessonId);
  if (!alreadyDone) {
    prog.completedLessonIds.push(lessonId);
    user.xp += 40;
  }
  if (exerciseAnswers && Object.keys(exerciseAnswers).length > 0) {
    const checked = checkLessonExercises(lessonId, exerciseAnswers);
    const prev = prog.lessonScores[lessonId] ?? 0;
    prog.lessonScores[lessonId] = Math.max(prev, checked.score);
  }
  user.lastActiveAt = new Date().toISOString();

  const newlyUnlocked: Achievement[] = [];
  if (prog.completedLessonIds.length >= 1) {
    const a = unlockAchievement(user, prog, 'first-lesson');
    if (a) newlyUnlocked.push(a);
  }
  if (prog.completedLessonIds.length >= 10) {
    const a = unlockAchievement(user, prog, 'ten-lessons');
    if (a) newlyUnlocked.push(a);
  }
  save();
  return {
    completed: true,
    xp: user.xp,
    completedCount: prog.completedLessonIds.length,
    unlockedAchievements: newlyUnlocked,
  };
}

export function toggleMasteredVocab(userId: string, vocabId: string) {
  const user = state.users.find((u) => u.id === userId);
  if (!user) throw new Error('USER_NOT_FOUND');
  const vocabExists = state.lessons.some((l) => l.vocabulary.some((v) => v.id === vocabId));
  if (!vocabExists) throw new Error('VOCAB_NOT_FOUND');
  const prog = ensureProgress(userId);
  const idx = prog.masteredVocabIds.indexOf(vocabId);
  let mastered = false;
  if (idx >= 0) {
    prog.masteredVocabIds.splice(idx, 1);
    user.xp = Math.max(0, user.xp - 5);
  } else {
    prog.masteredVocabIds.push(vocabId);
    user.xp += 5;
    mastered = true;
  }
  const newlyUnlocked: Achievement[] = [];
  if (prog.masteredVocabIds.length >= 25) {
    const a = unlockAchievement(user, prog, 'vocab-25');
    if (a) newlyUnlocked.push(a);
  }
  save();
  return { mastered, masteredCount: prog.masteredVocabIds.length, unlockedAchievements: newlyUnlocked };
}

export function recordAiInteraction(userId: string): Achievement[] {
  const user = state.users.find((u) => u.id === userId);
  if (!user) return [];
  const prog = ensureProgress(userId);
  prog.aiMessagesCount += 1;
  const newly: Achievement[] = [];
  const a = unlockAchievement(user, prog, 'ai-partner');
  if (a) newly.push(a);
  save();
  return newly;
}

// ---------- Examinations & Automated Certificates ----------

export function listPublicExams(): Array<Omit<LevelExamPublic, 'questions'>> {
  return state.exams.map((e) => {
    const topicSet = new Set(e.questions.map((q) => q.lessonId || q.topicUz).filter(Boolean));
    return {
      levelCode: e.levelCode,
      titleUz: e.titleUz,
      descriptionUz: e.descriptionUz,
      durationMinutes: e.durationMinutes,
      passScore: e.passScore,
      questionCount: e.questions.length,
      topicCount: topicSet.size || undefined,
      sections: computeExamSections(e.questions),
    };
  });
}

export function getPublicExamByLevel(levelCode: LevelCode): LevelExamPublic | null {
  const exam = state.exams.find((e) => e.levelCode === levelCode);
  if (!exam) return null;
  const topicSet = new Set(exam.questions.map((q) => q.lessonId || q.topicUz).filter(Boolean));
  // Strictly strip correctIndex, explanationUz, and transcriptTr before sending to client!
  return {
    levelCode: exam.levelCode,
    titleUz: exam.titleUz,
    descriptionUz: exam.descriptionUz,
    durationMinutes: exam.durationMinutes,
    passScore: exam.passScore,
    questionCount: exam.questions.length,
    topicCount: topicSet.size || undefined,
    sections: computeExamSections(exam.questions),
    questions: exam.questions.map((q) => ({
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

function issueCertificateInternal(params: {
  userId: string;
  studentName: string;
  levelCode: CertificateLevel;
  score: number;
}): CertificateRecord {
  if (!isCertSigningConfigured()) {
    throw new Error('CERT_SIGNING_SECRET_MISSING');
  }
  const safeScore = Math.min(100, Math.max(70, Math.round(params.score)));
  const existing = state.certificates.find(
    (c) => c.userId === params.userId && c.levelCode === params.levelCode && c.status === 'active'
  );
  if (existing) {
    if (safeScore > existing.score) {
      existing.score = safeScore;
      existing.signatureHash = createCertificateSignature(
        existing.id,
        existing.studentName,
        existing.levelCode,
        existing.score
      );
      save();
    }
    return existing;
  }
  const id = generateCertificateId(params.levelCode);
  const cert: CertificateRecord = {
    id,
    userId: params.userId,
    studentName: params.studentName,
    levelCode: params.levelCode,
    titleUz: getCertificateTitle(params.levelCode),
    score: safeScore,
    issuedAt: new Date().toISOString(),
    signatureHash: createCertificateSignature(id, params.studentName, params.levelCode, safeScore),
    status: 'active',
  };
  state.certificates.push(cert);
  return cert;
}

export function gradeExamSubmission(
  userId: string,
  levelCode: LevelCode,
  answers: Record<string, number>
): ExamAttemptResult {
  const user = state.users.find((u) => u.id === userId);
  if (!user) throw new Error('USER_NOT_FOUND');
  const exam = state.exams.find((e) => e.levelCode === levelCode);
  if (!exam) throw new Error('EXAM_NOT_FOUND');

  // Strict payload validation: reject unknown question IDs and out-of-range answer indices
  const questionMap = new Map(exam.questions.map((q) => [q.id, q]));
  for (const [qId, selected] of Object.entries(answers)) {
    const q = questionMap.get(qId);
    if (!q) throw new Error('INVALID_ANSWER_KEY');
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
  const feedback = exam.questions.map((q) => {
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

  const totalCount = exam.questions.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const passed = score >= exam.passScore;

  const attempt: ExamAttemptResult = {
    id: `att-${crypto.randomUUID()}`,
    userId,
    levelCode,
    score,
    passed,
    correctCount,
    totalCount,
    submittedAt: new Date().toISOString(),
  };
  state.examAttempts.push(attempt);

  const prog = ensureProgress(userId);
  const unlockedAchievements: Achievement[] = [];
  let issuedCertificate: CertificateRecord | null = null;
  let issuedMasterCertificate: CertificateRecord | null = null;

  if (passed) {
    if (isCertSigningConfigured()) {
      issuedCertificate = issueCertificateInternal({
        userId,
        studentName: user.fullName,
        levelCode,
        score,
      });
    }
    const achId = `exam-${levelCode.toLowerCase()}`;
    const a = unlockAchievement(user, prog, achId);
    if (a) unlockedAchievements.push(a);

    if (score >= 90) {
      const perf = unlockAchievement(user, prog, 'perfect-exam');
      if (perf) unlockedAchievements.push(perf);
    }

    // Advance currentLevel if higher
    const nextOrder = Math.min(5, getLevelOrder(levelCode) + 1);
    const nextLevel = LEVELS_META.find((l) => l.orderIndex === nextOrder)?.code;
    if (nextLevel && getLevelOrder(nextLevel) > getLevelOrder(user.currentLevel)) {
      user.currentLevel = nextLevel;
    }

    // Check if ALL 5 levels are passed -> issue 6th overall A1-C1 certificate!
    const allLevels: LevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const allPassed = allLevels.every((lv) =>
      state.examAttempts.some((att) => att.userId === userId && att.levelCode === lv && att.passed)
    );
    if (allPassed) {
      if (isCertSigningConfigured()) {
        const bestScores = allLevels.map((lv) =>
          Math.max(
            ...state.examAttempts
              .filter((att) => att.userId === userId && att.levelCode === lv)
              .map((att) => att.score)
          )
        );
        const avgScore = Math.round(bestScores.reduce((s, n) => s + n, 0) / bestScores.length);
        issuedMasterCertificate = issueCertificateInternal({
          userId,
          studentName: user.fullName,
          levelCode: 'ALL',
          score: avgScore,
        });
      }
      const masterAch = unlockAchievement(user, prog, 'master-a1-c1');
      if (masterAch) unlockedAchievements.push(masterAch);
    }
  }

  user.lastActiveAt = new Date().toISOString();
  save();

  return {
    ...attempt,
    sectionScores,
    topicScores,
    feedback,
    issuedCertificate,
    issuedMasterCertificate,
    unlockedAchievements,
  };
}

export function verifyCertificateById(certId: string): CertificateVerificationRecord | null {
  const cleanId = certId.trim().toUpperCase();
  const cert = state.certificates.find((c) => c.id.toUpperCase() === cleanId);
  return cert ? toPublicCertificateVerification(cert) : null;
}

export function listUserCertificates(userId: string): CertificateRecord[] {
  return state.certificates
    .filter((c) => c.userId === userId)
    .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}

// ---------- Admin Operations ----------

export function getPublicStudentCount(): number {
  return state.users.filter((u) => u.role === 'student').length;
}

export function getAdminOverview(): AdminOverview {
  const students = state.users.filter((u) => u.role === 'student');
  const activeCerts = state.certificates.filter((c) => c.status === 'active');
  const avgScore =
    state.examAttempts.length > 0
      ? Math.round(state.examAttempts.reduce((s, a) => s + a.score, 0) / state.examAttempts.length)
      : 0;

  const levelStats = LEVELS_META.map((lvl) => {
    const levelLessonIds = new Set(state.lessons.filter((l) => l.levelCode === lvl.code).map((l) => l.id));
    let completions = 0;
    for (const p of Object.values(state.progress)) {
      completions += p.completedLessonIds.filter((id) => levelLessonIds.has(id)).length;
    }
    const examPassCount = state.examAttempts.filter((a) => a.levelCode === lvl.code && a.passed).length;
    const certificatesIssued = state.certificates.filter((c) => c.levelCode === lvl.code).length;
    return { code: lvl.code, completions, examPassCount, certificatesIssued };
  });

  const supabaseReady = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

  return {
    totalStudents: students.length,
    totalLessons: state.lessons.length,
    totalCertificates: state.certificates.length,
    activeCertificates: activeCerts.length,
    totalExamAttempts: state.examAttempts.length,
    averageExamScore: avgScore,
    totalAudioTracks: state.audioTracks.length,
    levelStats,
    storageMode: supabaseReady ? 'supabase' : 'local_server_store',
  };
}

export function listAdminStudents(): AdminStudentRow[] {
  return state.users.map((u) => {
    const prog = state.progress[u.id];
    const attempts = state.examAttempts.filter((a) => a.userId === u.id);
    const certs = state.certificates.filter((c) => c.userId === u.id && c.status === 'active');
    return {
      id: u.id,
      fullName: u.fullName,
      email: u.email,
      role: u.role,
      currentLevel: u.currentLevel,
      xp: u.xp,
      completedLessons: prog ? prog.completedLessonIds.length : 0,
      certificatesCount: certs.length,
      bestExamScore: attempts.length > 0 ? Math.max(...attempts.map((a) => a.score)) : null,
      createdAt: u.createdAt,
      lastActiveAt: u.lastActiveAt,
    };
  });
}

export function updateLessonAdmin(lessonId: string, patch: Partial<Lesson>): Lesson {
  const idx = state.lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) throw new Error('LESSON_NOT_FOUND');
  const existing = state.lessons[idx];
  const updated: Lesson = {
    ...existing,
    ...patch,
    id: existing.id,
    levelCode: existing.levelCode,
    orderInLevel: existing.orderInLevel,
    globalOrder: existing.globalOrder,
    updatedAt: new Date().toISOString(),
  };
  state.lessons[idx] = updated;
  save();
  return updated;
}

export function getFullExamAdmin(levelCode: LevelCode): LevelExamFull | null {
  return state.exams.find((e) => e.levelCode === levelCode) ?? null;
}

export function setUserRoleAdmin(actorUserId: string, targetUserId: string, newRole: UserRole): UserProfile {
  if (actorUserId === targetUserId && newRole !== 'admin') {
    throw new Error('CANNOT_DEMOTE_SELF');
  }
  const user = state.users.find((u) => u.id === targetUserId);
  if (!user) throw new Error('USER_NOT_FOUND');
  if (newRole !== 'admin' && isFounderEmail(user.email)) {
    throw new Error('CANNOT_DEMOTE_FOUNDER');
  }
  user.role = newRole;
  save();
  return toPublicProfile(user);
}

export function updateExamQuestionsAdmin(levelCode: LevelCode, questions: ExamQuestionFull[]): LevelExamFull {
  const seenIds = new Set<string>();
  for (const q of questions) {
    if (seenIds.has(q.id)) throw new Error('DUPLICATE_QUESTION_ID');
    seenIds.add(q.id);
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      throw new Error('INVALID_CORRECT_INDEX');
    }
  }
  const exam = state.exams.find((e) => e.levelCode === levelCode);
  if (!exam) throw new Error('EXAM_NOT_FOUND');
  exam.questions = questions;
  exam.questionCount = questions.length;
  save();
  return exam;
}

export function addAudioTrackAdmin(input: {
  lessonId?: string;
  levelCode: LevelCode;
  titleUz: string;
  transcriptTr: string;
  translationUz: string;
  durationLabel: string;
}): AudioTrack {
  const track: AudioTrack = {
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    lessonId: input.lessonId,
    levelCode: input.levelCode,
    titleUz: input.titleUz.trim(),
    transcriptTr: input.transcriptTr.trim(),
    translationUz: input.translationUz.trim(),
    durationLabel: input.durationLabel.trim() || '0:30',
    createdAt: new Date().toISOString(),
  };
  state.audioTracks.unshift(track);
  save();
  return track;
}

export function deleteAudioTrackAdmin(audioId: string): boolean {
  const prev = state.audioTracks.length;
  state.audioTracks = state.audioTracks.filter((t) => t.id !== audioId);
  if (state.audioTracks.length !== prev) {
    save();
    return true;
  }
  return false;
}

export function listAllCertificatesAdmin(): CertificateRecord[] {
  return [...state.certificates].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}

export function issueCertificateAdmin(params: {
  userId: string;
  levelCode: CertificateLevel;
  score: number;
}): CertificateRecord {
  const user = state.users.find((u) => u.id === params.userId);
  if (!user) throw new Error('USER_NOT_FOUND');

  const passedAttempts = state.examAttempts.filter((a) => a.userId === user.id && a.passed);
  let verifiedScore: number;
  if (params.levelCode === 'ALL') {
    const levels: LevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const allPassed = levels.every((lv) => passedAttempts.some((a) => a.levelCode === lv));
    if (!allPassed) throw new Error('EXAM_REQUIREMENT_NOT_MET');
    const bests = levels.map((lv) =>
      Math.max(...passedAttempts.filter((a) => a.levelCode === lv).map((a) => a.score))
    );
    verifiedScore = Math.round(bests.reduce((s, n) => s + n, 0) / bests.length);
  } else {
    const levelPasses = passedAttempts.filter((a) => a.levelCode === params.levelCode);
    if (levelPasses.length === 0) throw new Error('EXAM_REQUIREMENT_NOT_MET');
    verifiedScore = Math.max(...levelPasses.map((a) => a.score));
  }

  const cert = issueCertificateInternal({
    userId: user.id,
    studentName: user.fullName,
    levelCode: params.levelCode,
    score: verifiedScore,
  });
  save();
  return cert;
}

export function revokeCertificateAdmin(certId: string, status: 'active' | 'revoked'): CertificateRecord {
  const cert = state.certificates.find((c) => c.id === certId);
  if (!cert) throw new Error('CERT_NOT_FOUND');
  cert.status = status;
  save();
  return cert;
}
