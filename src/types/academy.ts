export type LevelCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type CertificateLevel = LevelCode | 'ALL';
export type UserRole = 'student' | 'admin';

export interface LevelInfo {
  code: LevelCode;
  orderIndex: number;
  titleTr: string;
  titleUz: string;
  descriptionUz: string;
  examPassScore: number;
  totalLessons: number;
}

export interface VocabItem {
  id: string;
  wordTr: string;
  pronunciationUz: string;
  meaningUz: string;
  exampleTr: string;
  exampleUz: string;
}

export interface DialogueLine {
  speaker: string;
  textTr: string;
  textUz: string;
}

export interface GrammarExample {
  tr: string;
  uz: string;
  noteUz?: string;
}

export interface ExerciseItem {
  id: string;
  type: 'multiple_choice' | 'fill_blank';
  promptUz: string;
  sentenceTr?: string;
  options?: string[];
  correctAnswer?: string; // strictly omitted in public/student lesson responses
  explanationUz?: string; // returned only after server-side checking
}

export interface ExerciseFeedbackItem {
  exerciseId: string;
  isCorrect: boolean;
  correctAnswer: string;
  explanationUz: string;
}

export interface ExerciseCheckResult {
  score: number;
  correctCount: number;
  totalCount: number;
  feedback: ExerciseFeedbackItem[];
}

export type VocabQuizKind = 'tr_to_uz' | 'uz_to_tr' | 'fill_context';

export interface VocabQuizQuestion {
  id: string;
  kind: VocabQuizKind;
  promptUz: string;
  wordTr?: string;
  sentenceTr?: string;
  audioTextTr?: string;
  options: string[];
}

export interface VocabQuizResponse {
  seed: number;
  totalVocab: number;
  questions: VocabQuizQuestion[];
}

export interface VocabQuizFeedbackItem {
  questionId: string;
  isCorrect: boolean;
  correctAnswer: string;
  explanationUz: string;
}

export interface VocabQuizCheckResult {
  score: number;
  correctCount: number;
  totalCount: number;
  feedback: VocabQuizFeedbackItem[];
}

export interface ListeningQuestionItem {
  promptUz: string;
  options: string[];
  correctIndex?: number; // strictly omitted in public/student lesson responses
}

export interface ListeningQuestion extends ListeningQuestionItem {
  questions?: ListeningQuestionItem[]; // ordered strictly by sequence in the single audio
}

export interface ListeningCheckResult {
  isCorrect: boolean;
  correctIndex: number;
  questionIndex?: number;
}

export interface ReadingKeyWord {
  tr: string;
  uz: string;
}

export interface ReadingQuestionItem {
  promptUz: string;
  options: string[];
  correctIndex?: number; // strictly omitted in public/student lesson responses
}

export interface ReadingPack {
  titleTr: string;
  titleUz: string;
  textTr: string;
  translationUz: string;
  keyWords: ReadingKeyWord[];
  questions: ReadingQuestionItem[];
}

export interface ReadingCheckResult {
  isCorrect: boolean;
  correctIndex: number;
  questionIndex?: number;
}

export interface WritingKeyPhrase {
  tr: string;
  uz: string;
}

export interface WritingPack {
  titleUz: string;
  scenarioUz: string;
  minWords: number;
  recommendedWords: string;
  keyPhrases: WritingKeyPhrase[];
  checklistUz: string[];
}

export interface WritingModelAnswer {
  modelAnswerTr: string;
  modelAnswerUz: string;
}

export interface WritingCheckResult {
  score: number;
  wordCount: number;
  minWords: number;
  sentenceCount: number;
  usedPhrases: string[];
  missingPhrases: string[];
  hasPunctuation: boolean;
  hasCapitalization: boolean;
  tipsUz: string[];
  modelAnswerTr: string;
  modelAnswerUz: string;
}

export interface SpeakingPhrase {
  tr: string;
  uz: string;
  tipUz: string;
}

export interface SpeakingReplySample {
  tr: string;
  uz: string;
}

export interface SpeakingPack {
  titleUz: string;
  scenarioUz: string;
  phrases: SpeakingPhrase[];
  roleplaySpeaker: string;
  roleplayPromptTr: string;
  roleplayPromptUz: string;
  suggestedReplies: SpeakingReplySample[];
}

export interface SpeakingWordResult {
  word: string;
  matched: boolean;
}

export interface SpeakingCheckResult {
  phraseIndex: number;
  score: number;
  transcript: string;
  wordResults: SpeakingWordResult[];
  matchedCount: number;
  totalCount: number;
  feedbackUz: string;
}

export interface Lesson {
  id: string;
  levelCode: LevelCode;
  orderInLevel: number;
  globalOrder: number;
  categoryUz: string;
  durationMinutes: number;
  titleTr: string;
  titleUz: string;
  summaryUz: string;
  grammarTitleUz: string;
  grammarExplanationUz: string;
  grammarExamples: GrammarExample[];
  vocabulary: VocabItem[];
  dialogue: DialogueLine[];
  listeningScriptTr: string;
  listeningTranslationUz: string;
  listeningQuestion: ListeningQuestion;
  reading?: ReadingPack;
  writing?: WritingPack;
  speaking?: SpeakingPack;
  exercises: ExerciseItem[];
  updatedAt?: string;
}

export interface LessonSummary {
  id: string;
  levelCode: LevelCode;
  orderInLevel: number;
  globalOrder: number;
  categoryUz: string;
  durationMinutes: number;
  titleTr: string;
  titleUz: string;
  summaryUz: string;
  vocabCount: number;
  exerciseCount: number;
  completed?: boolean;
  exerciseScore?: number;
}

export interface ExamQuestionPublic {
  id: string;
  sectionUz: string;
  promptUz: string;
  contextTr?: string;
  options: string[];
}

export interface ExamQuestionFull extends ExamQuestionPublic {
  correctIndex: number;
  explanationUz: string;
}

export interface LevelExamPublic {
  levelCode: LevelCode;
  titleUz: string;
  descriptionUz: string;
  durationMinutes: number;
  passScore: number;
  questionCount: number;
  questions: ExamQuestionPublic[];
}

export interface LevelExamFull extends Omit<LevelExamPublic, 'questions'> {
  questions: ExamQuestionFull[];
}

export interface ExamAttemptResult {
  id: string;
  userId: string;
  levelCode: LevelCode;
  score: number;
  passed: boolean;
  correctCount: number;
  totalCount: number;
  submittedAt: string;
  feedback?: Array<{
    questionId: string;
    selectedIndex: number;
    correctIndex: number;
    isCorrect: boolean;
    explanationUz: string;
  }>;
  issuedCertificate?: CertificateRecord | null;
  issuedMasterCertificate?: CertificateRecord | null;
  unlockedAchievements?: Achievement[];
}

export interface CertificateRecord {
  id: string;
  userId: string;
  studentName: string;
  levelCode: CertificateLevel;
  titleUz: string;
  score: number;
  issuedAt: string;
  signatureHash: string;
  status: 'active' | 'revoked';
}

export interface CertificateVerificationRecord {
  id: string;
  studentName: string;
  levelCode: CertificateLevel;
  titleUz: string;
  score: number;
  issuedAt: string;
  status: 'active' | 'revoked';
  signatureValid: boolean;
  signatureStatus: 'verified' | 'invalid' | 'secret_missing';
}

export interface Achievement {
  id: string;
  titleUz: string;
  descriptionUz: string;
  xpReward: number;
  unlocked?: boolean;
  unlockedAt?: string;
}

export interface AudioTrack {
  id: string;
  lessonId?: string;
  levelCode: LevelCode;
  titleUz: string;
  transcriptTr: string;
  translationUz: string;
  durationLabel: string;
  storagePath?: string;
  audioUrl?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  currentLevel: LevelCode;
  xp: number;
  streakDays: number;
  createdAt: string;
  lastActiveAt: string;
}

export interface DashboardData {
  profile: UserProfile;
  completedLessonIds: string[];
  masteredVocabIds: string[];
  lessonScores: Record<string, number>;
  levelProgress: Array<{
    code: LevelCode;
    titleUz: string;
    completedCount: number;
    totalCount: number;
    bestExamScore: number | null;
    examPassed: boolean;
  }>;
  examHistory: ExamAttemptResult[];
  certificates: CertificateRecord[];
  achievements: Achievement[];
  nextLesson: LessonSummary | null;
  totalLessons: number;
  overallPercent: number;
}

export interface TutorMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AdminOverview {
  totalStudents: number;
  totalLessons: number;
  totalCertificates: number;
  activeCertificates: number;
  totalExamAttempts: number;
  averageExamScore: number;
  totalAudioTracks: number;
  levelStats: Array<{
    code: LevelCode;
    completions: number;
    examPassCount: number;
    certificatesIssued: number;
  }>;
  storageMode: 'local_server_store' | 'supabase';
}

export interface AdminStudentRow {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  currentLevel: LevelCode;
  xp: number;
  completedLessons: number;
  certificatesCount: number;
  bestExamScore: number | null;
  createdAt: string;
  lastActiveAt: string;
}
