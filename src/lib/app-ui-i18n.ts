import type { LanguageId } from './i18n';
import type { LevelCode } from '../types/academy';

export interface AuthExtraStrings {
  emailPlaceholder: string;
  genericError: string;
}

export const AUTH_EXTRA_I18N: Record<LanguageId, AuthExtraStrings> = {
  uz: { emailPlaceholder: 'ismingiz@email.com', genericError: 'Amalni bajarishda xatolik.' },
  ru: { emailPlaceholder: 'name@email.com', genericError: 'Ошибка при выполнении действия.' },
  en: { emailPlaceholder: 'you@email.com', genericError: 'Something went wrong.' },
  tg: { emailPlaceholder: 'nom@email.com', genericError: 'Ҳангоми иҷрои амал хатогӣ рух дод.' },
  kaa: { emailPlaceholder: 'atınız@email.com', genericError: 'Ámeldi orınlawda qátelik.' },
  kk: { emailPlaceholder: 'name@email.com', genericError: 'Әрекетті орындауда қате кетті.' },
  az: { emailPlaceholder: 'adiniz@email.com', genericError: 'Əməliyyat zamanı xəta baş verdi.' },
  tr: { emailPlaceholder: 'adiniz@email.com', genericError: 'İşlem sırasında bir hata oluştu.' },
};

export interface QuizWidgetStrings {
  turkishCharsLabel: string;
  sentencePlaceholder: string;
  removeWordTitle: string;
  clearBtn: string;
  listenCorrectBtn: string;
  matchingSelectRight: (idx: number) => string;
  matchingHint: string;
  clearPairsBtn: (paired: number, total: number) => string;
  turkishCol: string;
  translationCol: string;
  listenLabel: string;
  correctLabel: string;
  correctAnswerLabel: string;
}

export const QUIZ_WIDGETS_I18N: Record<LanguageId, QuizWidgetStrings> = {
  uz: {
    turkishCharsLabel: 'Turkcha harflar:',
    sentencePlaceholder: 'Quyidagi soʻzlarni ketma-ketlikda bosing...',
    removeWordTitle: 'Olib tashlash',
    clearBtn: 'Tozalash',
    listenCorrectBtn: 'Toʻgʻri gapni tinglash',
    matchingSelectRight: (idx) => `${idx}-band tanlandi — oʻng tomondan mos tarjimani bosing.`,
    matchingHint: 'Avval chap tomondan turkcha elementni, keyin oʻngdan mos tarjimasini tanlang.',
    clearPairsBtn: (p, t) => `Juftliklarni tozalash (${p}/${t})`,
    turkishCol: 'Turkcha',
    translationCol: 'Oʻzbekcha',
    listenLabel: 'Tinglash',
    correctLabel: 'Toʻgʻri',
    correctAnswerLabel: 'Toʻgʻri javob',
  },
  ru: {
    turkishCharsLabel: 'Турецкие буквы:',
    sentencePlaceholder: 'Нажимайте на слова ниже в правильном порядке...',
    removeWordTitle: 'Удалить',
    clearBtn: 'Очистить',
    listenCorrectBtn: 'Прослушать правильную фразу',
    matchingSelectRight: (idx) => `Выбран пункт ${idx} — выберите подходящий перевод справа.`,
    matchingHint: 'Сначала выберите турецкий элемент слева, затем перевод справа.',
    clearPairsBtn: (p, t) => `Сбросить пары (${p}/${t})`,
    turkishCol: 'Турецкий',
    translationCol: 'Перевод',
    listenLabel: 'Слушать',
    correctLabel: 'Верно',
    correctAnswerLabel: 'Правильный ответ',
  },
  en: {
    turkishCharsLabel: 'Turkish letters:',
    sentencePlaceholder: 'Click the words below in the correct order...',
    removeWordTitle: 'Remove',
    clearBtn: 'Clear',
    listenCorrectBtn: 'Listen to correct sentence',
    matchingSelectRight: (idx) => `Item ${idx} selected — click the matching translation on the right.`,
    matchingHint: 'First click a Turkish item on the left, then its match on the right.',
    clearPairsBtn: (p, t) => `Clear pairs (${p}/${t})`,
    turkishCol: 'Turkish',
    translationCol: 'Translation',
    listenLabel: 'Listen',
    correctLabel: 'Correct',
    correctAnswerLabel: 'Correct answer',
  },
  tg: {
    turkishCharsLabel: 'Ҳарфҳои туркӣ:',
    sentencePlaceholder: 'Калимаҳои зеринро ба тартиби дуруст пахш кунед...',
    removeWordTitle: 'Тоза кардан',
    clearBtn: 'Пок кардан',
    listenCorrectBtn: 'Ҷумлаи дурустро гӯш кунед',
    matchingSelectRight: (idx) => `Банди ${idx} интихоб шуд — тарҷумаи мувофиқро аз рост пахш кунед.`,
    matchingHint: 'Аввал элементи туркиро аз чап, баъд тарҷумаи мувофиқро аз рост интихоб кунед.',
    clearPairsBtn: (p, t) => `Тоза кардани ҷуфтҳо (${p}/${t})`,
    turkishCol: 'Туркӣ',
    translationCol: 'Тарҷума',
    listenLabel: 'Гӯш кардан',
    correctLabel: 'Дуруст',
    correctAnswerLabel: 'Ҷавоби дуруст',
  },
  kaa: {
    turkishCharsLabel: 'Túrk háripleri:',
    sentencePlaceholder: 'Tómendegi sózlerdi durıs tártipte basıń...',
    removeWordTitle: 'Óshiriw',
    clearBtn: 'Tazalaw',
    listenCorrectBtn: 'Durıs gápti tıńlaw',
    matchingSelectRight: (idx) => `${idx}-bánt tańlandı — oń tárepten sáykes awdarmasın basıń.`,
    matchingHint: 'Aldın shep tárepten túrksha elementti, keyin ońnan sáykes awdarmasın tańlań.',
    clearPairsBtn: (p, t) => `Jupqlardı tazalaw (${p}/${t})`,
    turkishCol: 'Túrksha',
    translationCol: 'Awdarma',
    listenLabel: 'Tıńlaw',
    correctLabel: 'Durıs',
    correctAnswerLabel: 'Durıs juwap',
  },
  kk: {
    turkishCharsLabel: 'Түрік әріптері:',
    sentencePlaceholder: 'Төмендегі сөздерді дұрыс ретпен басыңыз...',
    removeWordTitle: 'Өшіру',
    clearBtn: 'Тазалау',
    listenCorrectBtn: 'Дұрыс сөйлемді тыңдау',
    matchingSelectRight: (idx) => `${idx}-тармақ таңдалды — оң жақтан сәйкес аудармасын басыңыз.`,
    matchingHint: 'Алдымен сол жақтан түрікше элементті, сосын оң жақтан сәйкес аудармасын таңдаңыз.',
    clearPairsBtn: (p, t) => `Жұптарды тазалау (${p}/${t})`,
    turkishCol: 'Түрікше',
    translationCol: 'Аударма',
    listenLabel: 'Тыңдау',
    correctLabel: 'Дұрыс',
    correctAnswerLabel: 'Дұрыс жауап',
  },
  az: {
    turkishCharsLabel: 'Türk hərfləri:',
    sentencePlaceholder: 'Aşağıdakı sözləri düzgün ardıcıllıqla seçin...',
    removeWordTitle: 'Sil',
    clearBtn: 'Təmizlə',
    listenCorrectBtn: 'Düzgün cümləni dinlə',
    matchingSelectRight: (idx) => `${idx}-ci bənd seçildi — sağ tərəfdən uyğun tərcüməni seçin.`,
    matchingHint: 'Əvvəl sol tərəfdən türk elementini, sonra sağdan uyğun tərcüməni seçin.',
    clearPairsBtn: (p, t) => `Cütləri təmizlə (${p}/${t})`,
    turkishCol: 'Türkcə',
    translationCol: 'Tərcümə',
    listenLabel: 'Dinlə',
    correctLabel: 'Düzgün',
    correctAnswerLabel: 'Düzgün cavab',
  },
  tr: {
    turkishCharsLabel: 'Türkçe harfler:',
    sentencePlaceholder: 'Aşağıdaki kelimelere doğru sırayla tıklayın...',
    removeWordTitle: 'Kaldır',
    clearBtn: 'Temizle',
    listenCorrectBtn: 'Doğru cümleyi dinle',
    matchingSelectRight: (idx) => `${idx}. öğe seçildi — sağdan uygun karşılığı seçin.`,
    matchingHint: 'Önce soldan Türkçe öğeyi, ardından sağdan karşılığını seçin.',
    clearPairsBtn: (p, t) => `Eşleşmeleri temizle (${p}/${t})`,
    turkishCol: 'Türkçe',
    translationCol: 'Anlam',
    listenLabel: 'Dinle',
    correctLabel: 'Doğru',
    correctAnswerLabel: 'Doğru cevap',
  },
};

export interface CertPreviewStrings {
  digitalSignature: string;
  status: string;
  active: string;
  revoked: string;
}

export const CERT_PREVIEW_I18N: Record<LanguageId, CertPreviewStrings> = {
  uz: { digitalSignature: 'Raqamli imzo', status: 'Holat', active: 'HAQIQIY', revoked: 'BEKOR QILINGAN' },
  ru: { digitalSignature: 'Цифровая подпись', status: 'Статус', active: 'ДЕЙСТВИТЕЛЕН', revoked: 'ОТОЗВАН' },
  en: { digitalSignature: 'Digital signature', status: 'Status', active: 'VALID', revoked: 'REVOKED' },
  tg: { digitalSignature: 'Имзои рақамӣ', status: 'Ҳолат', active: 'ЭЪТИБОРНОК', revoked: 'БЕКОР ШУДААСТ' },
  kaa: { digitalSignature: 'Sanlı qoltańba', status: 'Jaǵday', active: 'HAQÍYQÍY', revoked: 'BIYKARLANǴAN' },
  kk: { digitalSignature: 'Цифрлық қолтаңба', status: 'Мәртебе', active: 'ЖАРАМДЫ', revoked: 'ЖОЙЫЛҒАН' },
  az: { digitalSignature: 'Rəqəmsal imza', status: 'Status', active: 'ETİBARLI', revoked: 'LƏĞV EDİLİB' },
  tr: { digitalSignature: 'Dijital imza', status: 'Durum', active: 'GEÇERLİ', revoked: 'İPTAL EDİLDİ' },
};

export interface ExamsStrings {
  kicker: string;
  bannerTitle: string;
  bannerDescPrefix: string;
  bannerDescStrong: string;
  bannerDescSuffix: string;
  loading: string;
  loadError: string;
  startError: string;
  audioError: string;
  submitError: string;
  exitExam: string;
  timeUp: string;
  allLabel: string;
  quickNav: (qCount: number, topicCount: number) => string;
  questionTooltip: (idx: number, section: string, topic?: string) => string;
  questionLabel: (idx: number, section: string) => string;
  closePassage: string;
  viewPassage: string;
  listenCarefully: string;
  stopBtn: string;
  listenBtn: string;
  slowBtn: string;
  unansweredWarning: (count: number) => string;
  goToUnanswered: string;
  yesSubmit: string;
  answeredCountLabel: string;
  passScoreLabel: string;
  remainingJump: (count: number) => string;
  submitting: string;
  submitBtn: string;
  resultPassedTitle: string;
  resultFailedTitle: string;
  correctCountLabel: string;
  sectionResultsTitle: string;
  topicResultsTitle: string;
  topicResultsDesc: string;
  levelCertIssued: string;
  masterCertIssued: string;
  resultScorePrefix: string;
  downloadPdf: string;
  reviewTitle: string;
  wrongOnly: (count: number) => string;
  audioTranscript: string;
  unansweredLabel: string;
  yourAnswer: string;
  correctAnswer: string;
  backToExams: string;
  retakeBtn: string;
  passedBadge: string;
  cardMeta: (qCount: number, topicCount: number | undefined, mins: number, pass: number) => string;
  bestScore: (score: number, passed: boolean) => string;
  startExamBtn: string;
  signInToStartBtn: string;
  masterBadge: string;
  masterKicker: string;
  masterTitle: string;
  masterDesc: string;
  passedLevelsProgress: (passed: number) => string;
  sections: Record<string, string>;
  sectionShort: Record<string, string>;
  levelExamTitle: Record<LevelCode, string>;
  levelExamDesc: Record<LevelCode, string>;
}

const makeExamDesc = (level: LevelCode, lang: LanguageId): string => {
  switch (lang) {
    case 'ru':
      return `Итоговый экзамен из 80 вопросов по всем 10 темам программы ${level}: Dinleme (10), Okuma (10), Грамматика (30), Словарь (20) и Yazma (10).`;
    case 'en':
      return `Comprehensive 80-question final exam covering all 10 ${level} topics: Listening (10), Reading (10), Grammar (30), Vocabulary (20), and Writing (10).`;
    case 'tg':
      return `Имтиҳони ниҳоии 80-савола аз ҳамаи 10 мавзӯи барномаи ${level}: Dinleme (10), Okuma (10), Грамматика (30), Луғат (20) ва Yazma (10).`;
    case 'kaa':
      return `${level} baǵdarlamasındaǵı barlıq 10 temanı qamtıytuǵın 80 sorawlıq juwmaqlawshı imtixan: Dinleme (10), Okuma (10), Grammatika (30), Sózlik (20) hám Yazma (10).`;
    case 'kk':
      return `${level} бағдарламасындағы барлық 10 тақырыпты қамтитын 80 сұрақтық қорытынды емтихан: Dinleme (10), Okuma (10), Грамматика (30), Сөздік (20) және Yazma (10).`;
    case 'az':
      return `${level} proqramındakı bütün 10 mövzunu əhatə edən 80 suallıq yekun imtahan: Dinleme (10), Okuma (10), Qrammatika (30), Lüğət (20) və Yazma (10).`;
    case 'tr':
      return `${level} programındaki tüm 10 konuyu kapsayan 80 soruluk final sınavı: Dinleme (10), Okuma (10), Dilbilgisi (30), Kelime (20) ve Yazma (10).`;
    default:
      return `${level} dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).`;
  }
};

export const EXAMS_UI_I18N: Record<LanguageId, ExamsStrings> = {
  uz: {
    kicker: 'Rasmiy baholash tizimi',
    bannerTitle: '5 ta final daraja imtihoni (A1–C1)',
    bannerDescPrefix: 'Har bir daraja imtihoni oʻtilgan ',
    bannerDescStrong: 'barcha 10 ta mavzuni',
    bannerDescSuffix: ' teng qamrab oladi (80 savol: Dinleme, Okuma, Grammatika, Lugʻat va Yazma). 70% va undan yuqori natija bilan oʻtsangiz, boʻlim va mavzular tahlili hamda QR-kodli PDF sertifikat avtomatik beriladi.',
    loading: 'Imtihonlar yuklanmoqda...',
    loadError: 'Imtihonlar roʻyxatini yuklab boʻlmadi.',
    startError: 'Imtihonni boshlab boʻlmadi.',
    audioError: 'Audioni ijro etib boʻlmadi. Qaytadan urinib koʻring.',
    submitError: 'Imtihonni yuborishda xatolik.',
    exitExam: 'Imtihonlardan chiqish',
    timeUp: 'Vaqt tugadi',
    allLabel: 'Barchasi',
    quickNav: (q, t) => `Tezkor oʻtish (${q} savol · barcha ${t} ta mavzu):`,
    questionTooltip: (i, s, tp) => `${i}-savol · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `${i}-savol · ${s}`,
    closePassage: 'Matnni yopish',
    viewPassage: 'Matnni koʻrish',
    listenCarefully: 'Audioni diqqat bilan tinglang va savolga javob bering',
    stopBtn: 'Toʻxtatish',
    listenBtn: 'Tinglash',
    slowBtn: 'Sekin (0.8x)',
    unansweredWarning: (c) => `Diqqat: ${c} ta savolga hali javob belgilanmagan. Baribir yakunlaysizmi?`,
    goToUnanswered: 'Javobsiz savolga oʻtish',
    yesSubmit: 'Ha, topshirish',
    answeredCountLabel: 'Javob berildi:',
    passScoreLabel: 'Oʻtish bali:',
    remainingJump: (c) => `${c} ta savol qoldi — birinchisiga oʻtish`,
    submitting: 'Baholanmoqda...',
    submitBtn: 'Imtihonni yakunlash va tekshirish',
    resultPassedTitle: 'Tabriklaymiz! Imtihondan oʻtdingiz',
    resultFailedTitle: 'Bu safar ball yetarli boʻlmadi',
    correctCountLabel: 'Toʻgʻri javoblar:',
    sectionResultsTitle: 'Boʻlimlar boʻyicha natija',
    topicResultsTitle: 'Mavzular boʻyicha natija',
    topicResultsDesc: 'Qaysi mavzularni yaxshi oʻzlashtirganingiz va qaysilarini takrorlash kerakligini koʻring.',
    levelCertIssued: 'Daraja sertifikati berildi',
    masterCertIssued: '6-chi Umumiy A1–C1 sertifikati berildi!',
    resultScorePrefix: 'Natija:',
    downloadPdf: 'PDF yuklab olish',
    reviewTitle: 'Savollar tahlili',
    wrongOnly: (c) => `Xatolar (${c})`,
    audioTranscript: 'Audio matni:',
    unansweredLabel: 'Javob belgilanmagan.',
    yourAnswer: 'Sizning javobingiz:',
    correctAnswer: 'Toʻgʻri javob:',
    backToExams: 'Imtihonlar roʻyxatiga qaytish',
    retakeBtn: 'Qayta topshirish',
    passedBadge: 'Oʻtilgan',
    cardMeta: (q, tp, m, p) => `${q} savol · ${tp ? `${tp} mavzu · ` : ''}${m} daqiqa · Oʻtish: ${p}%`,
    bestScore: (s, passed) => `Eng yaxshi natijangiz: ${s}% ${passed ? '(Oʻtilgan)' : '(Qayta topshiring)'}`,
    startExamBtn: 'Imtihonni boshlash',
    signInToStartBtn: 'Kirib boshlash',
    masterBadge: 'A1–C1',
    masterKicker: '6-chi yakuniy sertifikat',
    masterTitle: 'A1–C1 Umumiy Mukammallik Sertifikati',
    masterDesc: 'A1, A2, B1, B2 va C1 final imtihonlarining barchasidan oʻtgach, sizga avtomatik ravishda oliy toifali A1–C1 umumiy PDF sertifikati taqdim etiladi.',
    passedLevelsProgress: (p) => `Oʻtilgan darajalar: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Tinglash)', Okuma: 'Okuma (Oʻqish)', Grammatika: 'Grammatika', 'Lugʻat': 'Lugʻat va iboralar', Yazma: 'Yazma va muloqot' },
    sectionShort: { Dinleme: 'Dinleme', Okuma: 'Okuma', Grammatika: 'Grammatika', 'Lugʻat': 'Lugʻat', Yazma: 'Yazma' },
    levelExamTitle: {
      A1: 'A1 — Boshlangʻich daraja final imtihoni',
      A2: 'A2 — Asosiy daraja final imtihoni',
      B1: 'B1 — Oʻrta daraja final imtihoni',
      B2: 'B2 — Yuqori oʻrta daraja final imtihoni',
      C1: 'C1 — Akademik daraja final imtihoni',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'uz'), A2: makeExamDesc('A2', 'uz'), B1: makeExamDesc('B1', 'uz'), B2: makeExamDesc('B2', 'uz'), C1: makeExamDesc('C1', 'uz'),
    },
  },
  ru: {
    kicker: 'Официальная система оценивания',
    bannerTitle: '5 финальных экзаменов по уровням (A1–C1)',
    bannerDescPrefix: 'Каждый экзамен равномерно охватывает ',
    bannerDescStrong: 'все 10 пройденных тем',
    bannerDescSuffix: ' (80 вопросов: Dinleme, Okuma, Грамматика, Словарь и Yazma). При результате 70% и выше вы автоматически получаете разбор по разделам и PDF-сертификат с QR-кодом.',
    loading: 'Загрузка экзаменов...',
    loadError: 'Не удалось загрузить список экзаменов.',
    startError: 'Не удалось начать экзамен.',
    audioError: 'Не удалось воспроизвести аудио. Попробуйте снова.',
    submitError: 'Ошибка при отправке экзамена.',
    exitExam: 'Выйти из экзаменов',
    timeUp: 'Время вышло',
    allLabel: 'Все',
    quickNav: (q, t) => `Быстрый переход (${q} вопросов · все ${t} тем):`,
    questionTooltip: (i, s, tp) => `Вопрос ${i} · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `Вопрос ${i} · ${s}`,
    closePassage: 'Скрыть текст',
    viewPassage: 'Показать текст',
    listenCarefully: 'Внимательно прослушайте аудио и ответьте на вопрос',
    stopBtn: 'Стоп',
    listenBtn: 'Слушать',
    slowBtn: 'Медленно (0.8x)',
    unansweredWarning: (c) => `Внимание: ${c} вопросов остались без ответа. Завершить экзамен?`,
    goToUnanswered: 'Перейти к пропущенному',
    yesSubmit: 'Да, отправить',
    answeredCountLabel: 'Отвечено:',
    passScoreLabel: 'Проходной балл:',
    remainingJump: (c) => `Осталось ${c} вопросов — перейти к первому`,
    submitting: 'Проверка...',
    submitBtn: 'Завершить и проверить экзамен',
    resultPassedTitle: 'Поздравляем! Вы сдали экзамен',
    resultFailedTitle: 'В этот раз баллов недостаточно',
    correctCountLabel: 'Правильных ответов:',
    sectionResultsTitle: 'Результат по разделам',
    topicResultsTitle: 'Результат по темам',
    topicResultsDesc: 'Посмотрите, какие темы усвоены хорошо, а какие стоит повторить.',
    levelCertIssued: 'Сертификат уровня выдан',
    masterCertIssued: 'Выдан 6-й общий сертификат A1–C1!',
    resultScorePrefix: 'Результат:',
    downloadPdf: 'Скачать PDF',
    reviewTitle: 'Разбор вопросов',
    wrongOnly: (c) => `Ошибки (${c})`,
    audioTranscript: 'Текст аудио:',
    unansweredLabel: 'Ответ не выбран.',
    yourAnswer: 'Ваш ответ:',
    correctAnswer: 'Правильный ответ:',
    backToExams: 'Вернуться к списку экзаменов',
    retakeBtn: 'Пройти снова',
    passedBadge: 'Сдано',
    cardMeta: (q, tp, m, p) => `${q} вопросов · ${tp ? `${tp} тем · ` : ''}${m} мин · Проходной: ${p}%`,
    bestScore: (s, passed) => `Лучший результат: ${s}% ${passed ? '(Сдано)' : '(Попробуйте снова)'}`,
    startExamBtn: 'Начать экзамен',
    signInToStartBtn: 'Войти и начать',
    masterBadge: 'A1–C1',
    masterKicker: '6-й итоговый сертификат',
    masterTitle: 'Общий сертификат совершенства A1–C1',
    masterDesc: 'После успешной сдачи всех 5 экзаменов (A1, A2, B1, B2 и C1) вы автоматически получите высший PDF-сертификат A1–C1.',
    passedLevelsProgress: (p) => `Сдано уровней: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Аудирование)', Okuma: 'Okuma (Чтение)', Grammatika: 'Грамматика', 'Lugʻat': 'Словарь и выражения', Yazma: 'Yazma и общение' },
    sectionShort: { Dinleme: 'Аудирование', Okuma: 'Чтение', Grammatika: 'Грамматика', 'Lugʻat': 'Словарь', Yazma: 'Письмо' },
    levelExamTitle: {
      A1: 'A1 — Финальный экзамен начального уровня',
      A2: 'A2 — Финальный экзамен базового уровня',
      B1: 'B1 — Финальный экзамен среднего уровня',
      B2: 'B2 — Финальный экзамен выше среднего',
      C1: 'C1 — Финальный экзамен академического уровня',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'ru'), A2: makeExamDesc('A2', 'ru'), B1: makeExamDesc('B1', 'ru'), B2: makeExamDesc('B2', 'ru'), C1: makeExamDesc('C1', 'ru'),
    },
  },
  en: {
    kicker: 'Official Assessment System',
    bannerTitle: '5 Final Level Exams (A1–C1)',
    bannerDescPrefix: 'Each level exam equally covers ',
    bannerDescStrong: 'all 10 lessons',
    bannerDescSuffix: ' (80 questions: Listening, Reading, Grammar, Vocabulary, and Writing). Score 70% or higher to earn a detailed breakdown and an auto-issued QR-verified PDF certificate.',
    loading: 'Loading exams...',
    loadError: 'Could not load exams list.',
    startError: 'Could not start exam.',
    audioError: 'Could not play audio. Please try again.',
    submitError: 'Failed to submit exam.',
    exitExam: 'Exit exam',
    timeUp: 'Time is up',
    allLabel: 'All',
    quickNav: (q, t) => `Quick jump (${q} questions · all ${t} lessons):`,
    questionTooltip: (i, s, tp) => `Question ${i} · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `Question ${i} · ${s}`,
    closePassage: 'Hide passage',
    viewPassage: 'View passage',
    listenCarefully: 'Listen carefully to the audio and answer the question',
    stopBtn: 'Stop',
    listenBtn: 'Listen',
    slowBtn: 'Slow (0.8x)',
    unansweredWarning: (c) => `Warning: ${c} questions are unanswered. Submit anyway?`,
    goToUnanswered: 'Jump to unanswered',
    yesSubmit: 'Yes, submit',
    answeredCountLabel: 'Answered:',
    passScoreLabel: 'Passing score:',
    remainingJump: (c) => `${c} questions left — jump to first`,
    submitting: 'Grading...',
    submitBtn: 'Finish and grade exam',
    resultPassedTitle: 'Congratulations! You passed the exam',
    resultFailedTitle: 'Score was not high enough this time',
    correctCountLabel: 'Correct answers:',
    sectionResultsTitle: 'Score by section',
    topicResultsTitle: 'Score by lesson',
    topicResultsDesc: 'See which lessons you mastered and which ones need review.',
    levelCertIssued: 'Level certificate issued',
    masterCertIssued: '6th Master A1–C1 Certificate Issued!',
    resultScorePrefix: 'Score:',
    downloadPdf: 'Download PDF',
    reviewTitle: 'Question review',
    wrongOnly: (c) => `Incorrect (${c})`,
    audioTranscript: 'Audio transcript:',
    unansweredLabel: 'No answer selected.',
    yourAnswer: 'Your answer:',
    correctAnswer: 'Correct answer:',
    backToExams: 'Back to exams list',
    retakeBtn: 'Retake exam',
    passedBadge: 'Passed',
    cardMeta: (q, tp, m, p) => `${q} questions · ${tp ? `${tp} lessons · ` : ''}${m} min · Pass: ${p}%`,
    bestScore: (s, passed) => `Best score: ${s}% ${passed ? '(Passed)' : '(Try again)'}`,
    startExamBtn: 'Start exam',
    signInToStartBtn: 'Sign in to start',
    masterBadge: 'A1–C1',
    masterKicker: '6th Master Certificate',
    masterTitle: 'A1–C1 Master Proficiency Certificate',
    masterDesc: 'Pass all five final exams (A1, A2, B1, B2, and C1) to automatically unlock your official A1–C1 Master PDF certificate.',
    passedLevelsProgress: (p) => `Levels passed: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Listening)', Okuma: 'Okuma (Reading)', Grammatika: 'Grammar', 'Lugʻat': 'Vocabulary & Phrases', Yazma: 'Writing & Communication' },
    sectionShort: { Dinleme: 'Listening', Okuma: 'Reading', Grammatika: 'Grammar', 'Lugʻat': 'Vocabulary', Yazma: 'Writing' },
    levelExamTitle: {
      A1: 'A1 — Beginner Final Exam',
      A2: 'A2 — Elementary Final Exam',
      B1: 'B1 — Intermediate Final Exam',
      B2: 'B2 — Upper-Intermediate Final Exam',
      C1: 'C1 — Academic Mastery Final Exam',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'en'), A2: makeExamDesc('A2', 'en'), B1: makeExamDesc('B1', 'en'), B2: makeExamDesc('B2', 'en'), C1: makeExamDesc('C1', 'en'),
    },
  },
  tg: {
    kicker: 'Низоми расмии баҳодиҳӣ',
    bannerTitle: '5 имтиҳони ниҳоии сатҳ (A1–C1)',
    bannerDescPrefix: 'Ҳар як имтиҳон ',
    bannerDescStrong: 'ҳамаи 10 мавзӯъро',
    bannerDescSuffix: ' баробар фаро мегирад (80 савол: Dinleme, Okuma, Грамматика, Луғат ва Yazma). Бо натиҷаи 70% ва болотар сертификати PDF бо QR-код ба таври худкор дода мешавад.',
    loading: 'Имтиҳонҳо бор мешаванд...',
    loadError: 'Рӯйхати имтиҳонҳоро бор карда нашуд.',
    startError: 'Имтиҳонро оғоз карда нашуд.',
    audioError: 'Аудио пахш нашуд. Дубора кӯшиш кунед.',
    submitError: 'Ҳангоми фиристодани имтиҳон хатогӣ рух дод.',
    exitExam: 'Баромадан аз имтиҳон',
    timeUp: 'Вақт тамом шуд',
    allLabel: 'Ҳама',
    quickNav: (q, t) => `Гузариши зуд (${q} савол · ҳамаи ${t} мавзӯъ):`,
    questionTooltip: (i, s, tp) => `Саволи ${i} · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `Саволи ${i} · ${s}`,
    closePassage: 'Пинҳон кардани матн',
    viewPassage: 'Дидани матн',
    listenCarefully: 'Аудиоро бо диққат гӯш кунед ва ба савол ҷавоб диҳед',
    stopBtn: 'Боздоштан',
    listenBtn: 'Гӯш кардан',
    slowBtn: 'Оҳиста (0.8x)',
    unansweredWarning: (c) => `Диққат: ${c} савол беҷавоб монд. Бо вуҷуди ин месупоред?`,
    goToUnanswered: 'Ба саволи беҷавоб гузаштан',
    yesSubmit: 'Бале, супоридан',
    answeredCountLabel: 'Ҷавоб дода шуд:',
    passScoreLabel: 'Холи гузариш:',
    remainingJump: (c) => `${c} савол монд — ба аввалин гузаред`,
    submitting: 'Баҳодиҳӣ...',
    submitBtn: 'Анҷом ва санҷиши имтиҳон',
    resultPassedTitle: 'Табрик! Шумо аз имтиҳон гузаштед',
    resultFailedTitle: 'Ин дафъа хол кифоя набуд',
    correctCountLabel: 'Ҷавобҳои дуруст:',
    sectionResultsTitle: 'Натиҷа аз рӯи бахшҳо',
    topicResultsTitle: 'Натиҷа аз рӯи мавзӯъҳо',
    topicResultsDesc: 'Бинед, ки кадом мавзӯъҳоро хуб аз худ кардед ва кадомҳоро такрор кардан лозим аст.',
    levelCertIssued: 'Сертификати сатҳ дода шуд',
    masterCertIssued: 'Сертификати 6-уми умумии A1–C1 дода шуд!',
    resultScorePrefix: 'Натиҷа:',
    downloadPdf: 'Боргирии PDF',
    reviewTitle: 'Таҳлили саволҳо',
    wrongOnly: (c) => `Хатоҳо (${c})`,
    audioTranscript: 'Матни аудио:',
    unansweredLabel: 'Ҷавоб интихоб нашудааст.',
    yourAnswer: 'Ҷавоби шумо:',
    correctAnswer: 'Ҷавоби дуруст:',
    backToExams: 'Бозгашт ба рӯйхати имтиҳонҳо',
    retakeBtn: 'Аз нав супоридан',
    passedBadge: 'Гузашта',
    cardMeta: (q, tp, m, p) => `${q} савол · ${tp ? `${tp} мавзӯъ · ` : ''}${m} дақиқа · Гузариш: ${p}%`,
    bestScore: (s, passed) => `Беҳтарин натиҷа: ${s}% ${passed ? '(Гузашта)' : '(Аз нав супоред)'}`,
    startExamBtn: 'Оғози имтиҳон',
    signInToStartBtn: 'Ворид шудан ва оғоз',
    masterBadge: 'A1–C1',
    masterKicker: 'Сертификати 6-уми ниҳоӣ',
    masterTitle: 'Сертификати умумии маҳорат A1–C1',
    masterDesc: 'Пас аз гузаштан аз ҳамаи 5 имтиҳони ниҳоӣ (A1–C1), сертификати олии PDF ба таври худкор дода мешавад.',
    passedLevelsProgress: (p) => `Сатҳҳои гузашта: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Гӯшкунӣ)', Okuma: 'Okuma (Хондан)', Grammatika: 'Грамматика', 'Lugʻat': 'Луғат ва ибораҳо', Yazma: 'Yazma ва муошират' },
    sectionShort: { Dinleme: 'Гӯшкунӣ', Okuma: 'Хондан', Grammatika: 'Грамматика', 'Lugʻat': 'Луғат', Yazma: 'Навиштан' },
    levelExamTitle: {
      A1: 'A1 — Имтиҳони ниҳоии сатҳи ибтидоӣ',
      A2: 'A2 — Имтиҳони ниҳоии сатҳи асосӣ',
      B1: 'B1 — Имтиҳони ниҳоии сатҳи миёна',
      B2: 'B2 — Имтиҳони ниҳоии болотар аз миёна',
      C1: 'C1 — Имтиҳони ниҳоии сатҳи академӣ',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'tg'), A2: makeExamDesc('A2', 'tg'), B1: makeExamDesc('B1', 'tg'), B2: makeExamDesc('B2', 'tg'), C1: makeExamDesc('C1', 'tg'),
    },
  },
  kaa: {
    kicker: 'Rásmiy bahalaw sisteması',
    bannerTitle: '5 juwmaqlawshı dáreje imtixanı (A1–C1)',
    bannerDescPrefix: 'Hár bir dáreje imtixanı ',
    bannerDescStrong: 'barlıq 10 temanı',
    bannerDescSuffix: ' teń qamtıydı (80 soraw: Dinleme, Okuma, Grammatika, Sózlik hám Yazma). 70% hám joqarı nátiyje menen ótseńiz, QR-kodlı PDF sertifikat avtomat beriledi.',
    loading: 'Imtixanlar júklenbekte...',
    loadError: 'Imtixanlar dizimin júklep bolmadı.',
    startError: 'Imtixandı baslap bolmadı.',
    audioError: 'Audionı oynatıp bolmadı. Qayta urınıp kóriń.',
    submitError: 'Imtixandı jiberiwde qátelik.',
    exitExam: 'Imtixannan shıǵıw',
    timeUp: 'Waqıt tamamlandı',
    allLabel: 'Barlıǵı',
    quickNav: (q, t) => `Tez ótiw (${q} soraw · barlıq ${t} tema):`,
    questionTooltip: (i, s, tp) => `${i}-soraw · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `${i}-soraw · ${s}`,
    closePassage: 'Tekstti jabıw',
    viewPassage: 'Tekstti kóriw',
    listenCarefully: 'Audionı dıqqat penen tıńlań hám sorawǵa juwap beriń',
    stopBtn: 'Toqtatıw',
    listenBtn: 'Tıńlaw',
    slowBtn: 'Áste (0.8x)',
    unansweredWarning: (c) => `Dıqqat: ${c} sorawǵa ele juwap belgilenbedi. Bárбір juwmaqlaysız ba?`,
    goToUnanswered: 'Juwapsız sorawǵa ótiw',
    yesSubmit: 'Awa, tapsırıw',
    answeredCountLabel: 'Juwap berildi:',
    passScoreLabel: 'Ótiw balı:',
    remainingJump: (c) => `${c} soraw qaldı — birinshisine ótiw`,
    submitting: 'Bahalanbaqta...',
    submitBtn: 'Imtixandı juwmaqlaw hám tekseriw',
    resultPassedTitle: 'Qutlıqlaymız! Imtixannan óttińiz',
    resultFailedTitle: 'Bul saparı ball jetkilikli bolmadı',
    correctCountLabel: 'Durıs juwaplar:',
    sectionResultsTitle: 'Bólimler boyınsha nátiyje',
    topicResultsTitle: 'Temalar boyınsha nátiyje',
    topicResultsDesc: 'Qaysı temalardı jaqsı ózlestirgenińizdi hám qaysıların qaytalaw kerekligin kóriń.',
    levelCertIssued: 'Dáreje sertifikatı berildi',
    masterCertIssued: '6-shı Ulıwma A1–C1 sertifikatı berildi!',
    resultScorePrefix: 'Nátiyje:',
    downloadPdf: 'PDF júklep alıw',
    reviewTitle: 'Sorawlar analizi',
    wrongOnly: (c) => `Qáteler (${c})`,
    audioTranscript: 'Audio teksti:',
    unansweredLabel: 'Juwap belgilenbegen.',
    yourAnswer: 'Sizdiń juwabıńız:',
    correctAnswer: 'Durıs juwap:',
    backToExams: 'Imtixanlar dizimine qaytıw',
    retakeBtn: 'Qayta tapsırıw',
    passedBadge: 'Ótilgen',
    cardMeta: (q, tp, m, p) => `${q} soraw · ${tp ? `${tp} tema · ` : ''}${m} min · Ótiw: ${p}%`,
    bestScore: (s, passed) => `Eń jaqsı nátiyjeńiz: ${s}% ${passed ? '(Ótilgen)' : '(Qayta tapsırıń)'}`,
    startExamBtn: 'Imtixandı baslaw',
    signInToStartBtn: 'Kirip baslaw',
    masterBadge: 'A1–C1',
    masterKicker: '6-shı juwmaqlawshı sertifikat',
    masterTitle: 'A1–C1 Ulıwma Kemallik Sertifikatı',
    masterDesc: 'A1, A2, B1, B2 hám C1 imtixanlarınıń barlıǵınan ótkennen keyin, sizge avtomat túrde A1–C1 ulıwma PDF sertifikatı beriledi.',
    passedLevelsProgress: (p) => `Ótilgen dárejeler: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Tıńlaw)', Okuma: 'Okuma (Oqıw)', Grammatika: 'Grammatika', 'Lugʻat': 'Sózlik hám sóz dizbekleri', Yazma: 'Yazma hám sóylesiw' },
    sectionShort: { Dinleme: 'Tıńlaw', Okuma: 'Oqıw', Grammatika: 'Grammatika', 'Lugʻat': 'Sózlik', Yazma: 'Jazıw' },
    levelExamTitle: {
      A1: 'A1 — Baslanǵısh dáreje imtixanı',
      A2: 'A2 — Tiykarǵı dáreje imtixanı',
      B1: 'B1 — Orta dáreje imtixanı',
      B2: 'B2 — Joqarı orta dáreje imtixanı',
      C1: 'C1 — Akademiyalıq dáreje imtixanı',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'kaa'), A2: makeExamDesc('A2', 'kaa'), B1: makeExamDesc('B1', 'kaa'), B2: makeExamDesc('B2', 'kaa'), C1: makeExamDesc('C1', 'kaa'),
    },
  },
  kk: {
    kicker: 'Ресми бағалау жүйесі',
    bannerTitle: '5 қорытынды деңгей емтиханы (A1–C1)',
    bannerDescPrefix: 'Әр деңгей емтиханы ',
    bannerDescStrong: 'барлық 10 тақырыпты',
    bannerDescSuffix: ' тең қамтиды (80 сұрақ: Dinleme, Okuma, Грамматика, Сөздік және Yazma). 70% және одан жоғары нәтижемен өтсеңіз, QR-кодты PDF сертификат автоматты беріледі.',
    loading: 'Емтихандар жүктелуде...',
    loadError: 'Емтихандар тізімін жүктеу мүмкін болмады.',
    startError: 'Емтиханды бастау мүмкін болмады.',
    audioError: 'Аудионы ойнату мүмкін болмады. Қайталап көріңіз.',
    submitError: 'Емтиханды жіберу кезінде қате кетті.',
    exitExam: 'Емтиханнан шығу',
    timeUp: 'Уақыт аяқталды',
    allLabel: 'Барлығы',
    quickNav: (q, t) => `Жылдам өту (${q} сұрақ · барлық ${t} тақырып):`,
    questionTooltip: (i, s, tp) => `${i}-сұрақ · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `${i}-сұрақ · ${s}`,
    closePassage: 'Мәтінді жабу',
    viewPassage: 'Мәтінді көру',
    listenCarefully: 'Аудионы мұқият тыңдап, сұраққа жауап беріңіз',
    stopBtn: 'Тоқтату',
    listenBtn: 'Тыңдау',
    slowBtn: 'Баяу (0.8x)',
    unansweredWarning: (c) => `Назар аударыңыз: ${c} сұрақ жауапсыз қалды. Бәрібір аяқтайсыз ба?`,
    goToUnanswered: 'Жауапсыз сұраққа өту',
    yesSubmit: 'Иә, тапсыру',
    answeredCountLabel: 'Жауап берілді:',
    passScoreLabel: 'Өту балы:',
    remainingJump: (c) => `${c} сұрақ қалды — біріншісіне өту`,
    submitting: 'Бағалануда...',
    submitBtn: 'Емтиханды аяқтау және тексеру',
    resultPassedTitle: 'Құттықтаймыз! Емтиханнан өттіңіз',
    resultFailedTitle: 'Бұл жолы балл жеткіліксіз болды',
    correctCountLabel: 'Дұрыс жауаптар:',
    sectionResultsTitle: 'Бөлімдер бойынша нәтиже',
    topicResultsTitle: 'Тақырыптар бойынша нәтиже',
    topicResultsDesc: 'Қай тақырыптарды жақсы меңгергеніңізді және қайсысын қайталау керектігін көріңіз.',
    levelCertIssued: 'Деңгей сертификаты берілді',
    masterCertIssued: '6-шы Жалпы A1–C1 сертификаты берілді!',
    resultScorePrefix: 'Нәтиже:',
    downloadPdf: 'PDF жүктеп алу',
    reviewTitle: 'Сұрақтар талдауы',
    wrongOnly: (c) => `Қателер (${c})`,
    audioTranscript: 'Аудио мәтіні:',
    unansweredLabel: 'Жауап таңдалмаған.',
    yourAnswer: 'Сіздің жауабыңыз:',
    correctAnswer: 'Дұрыс жауап:',
    backToExams: 'Емтихандар тізіміне оралу',
    retakeBtn: 'Қайта тапсыру',
    passedBadge: 'Өтілген',
    cardMeta: (q, tp, m, p) => `${q} сұрақ · ${tp ? `${tp} тақырып · ` : ''}${m} мин · Өту: ${p}%`,
    bestScore: (s, passed) => `Үздік нәтижеңіз: ${s}% ${passed ? '(Өтілген)' : '(Қайта тапсырыңыз)'}`,
    startExamBtn: 'Емтиханды бастау',
    signInToStartBtn: 'Кіріп бастау',
    masterBadge: 'A1–C1',
    masterKicker: '6-шы қорытынды сертификат',
    masterTitle: 'A1–C1 Жалпы Шеберлік Сертификаты',
    masterDesc: 'A1, A2, B1, B2 және C1 емтихандарының барлығынан өткен соң, сізге автоматты түрде A1–C1 жалпы PDF сертификаты беріледі.',
    passedLevelsProgress: (p) => `Өтілген деңгейлер: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Тыңдалым)', Okuma: 'Okuma (Оқылым)', Grammatika: 'Грамматика', 'Lugʻat': 'Сөздік және тіркестер', Yazma: 'Yazma және сөйлесу' },
    sectionShort: { Dinleme: 'Тыңдалым', Okuma: 'Оқылым', Grammatika: 'Грамматика', 'Lugʻat': 'Сөздік', Yazma: 'Жазылым' },
    levelExamTitle: {
      A1: 'A1 — Бастапқы деңгей емтиханы',
      A2: 'A2 — Негізгі деңгей емтиханы',
      B1: 'B1 — Орта деңгей емтиханы',
      B2: 'B2 — Жоғары орта деңгей емтиханы',
      C1: 'C1 — Академиялық деңгей емтиханы',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'kk'), A2: makeExamDesc('A2', 'kk'), B1: makeExamDesc('B1', 'kk'), B2: makeExamDesc('B2', 'kk'), C1: makeExamDesc('C1', 'kk'),
    },
  },
  az: {
    kicker: 'Rəsmi qiymətləndirmə sistemi',
    bannerTitle: '5 yekun səviyyə imtahanı (A1–C1)',
    bannerDescPrefix: 'Hər bir səviyyə imtahanı ',
    bannerDescStrong: 'bütün 10 mövzunu',
    bannerDescSuffix: ' bərabər əhatə edir (80 sual: Dinleme, Okuma, Qrammatika, Lüğət və Yazma). 70% və yuxarı nəticə ilə QR-kodlu PDF sertifikat avtomatik verilir.',
    loading: 'İmtahanlar yüklənir...',
    loadError: 'İmtahanlar siyahısı yüklənmədi.',
    startError: 'İmtahanı başlatmaq olmadı.',
    audioError: 'Audio səsləndirilmədi. Yenidən cəhd edin.',
    submitError: 'İmtahan göndərilərkən xəta baş verdi.',
    exitExam: 'İmtahandan çıx',
    timeUp: 'Vaxt bitdi',
    allLabel: 'Hamısı',
    quickNav: (q, t) => `Sürətli keçid (${q} sual · bütün ${t} mövzu):`,
    questionTooltip: (i, s, tp) => `Sual ${i} · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `Sual ${i} · ${s}`,
    closePassage: 'Mətni gizlət',
    viewPassage: 'Mətni göstər',
    listenCarefully: 'Audionu diqqətlə dinləyin və suala cavab verin',
    stopBtn: 'Dayandır',
    listenBtn: 'Dinlə',
    slowBtn: 'Yavaş (0.8x)',
    unansweredWarning: (c) => `Diqqət: ${c} sual cavabsız qalıb. Yenə də təqdim edilsin?`,
    goToUnanswered: 'Cavabsız suala keç',
    yesSubmit: 'Bəli, təqdim et',
    answeredCountLabel: 'Cavablandı:',
    passScoreLabel: 'Keçid balı:',
    remainingJump: (c) => `${c} sual qaldı — birincisinə keç`,
    submitting: 'Qiymətləndirilir...',
    submitBtn: 'İmtahanı bitir və yoxla',
    resultPassedTitle: 'Təbriklər! İmtahandan keçdiniz',
    resultFailedTitle: 'Bu dəfə bal kifayət etmədi',
    correctCountLabel: 'Düzgün cavablar:',
    sectionResultsTitle: 'Bölmələr üzrə nəticə',
    topicResultsTitle: 'Mövzular üzrə nəticə',
    topicResultsDesc: 'Hansı mövzuları yaxşı mənimsədiyinizi və hansılarını təkrar etməli olduğunuzu görün.',
    levelCertIssued: 'Səviyyə sertifikatı verildi',
    masterCertIssued: '6-cı Ümumi A1–C1 sertifikatı verildi!',
    resultScorePrefix: 'Nəticə:',
    downloadPdf: 'PDF yüklə',
    reviewTitle: 'Sualların təhlili',
    wrongOnly: (c) => `Səhvlər (${c})`,
    audioTranscript: 'Audio mətni:',
    unansweredLabel: 'Cavab seçilməyib.',
    yourAnswer: 'Sizin cavabınız:',
    correctAnswer: 'Düzgün cavab:',
    backToExams: 'İmtahanlar siyahısına qayıt',
    retakeBtn: 'Yenidən ver',
    passedBadge: 'Keçilib',
    cardMeta: (q, tp, m, p) => `${q} sual · ${tp ? `${tp} mövzu · ` : ''}${m} dəq · Keçid: ${p}%`,
    bestScore: (s, passed) => `Ən yaxşı nəticəniz: ${s}% ${passed ? '(Keçilib)' : '(Yenidən cəhd edin)'}`,
    startExamBtn: 'İmtahanı başlat',
    signInToStartBtn: 'Daxil ol və başla',
    masterBadge: 'A1–C1',
    masterKicker: '6-cı yekun sertifikat',
    masterTitle: 'A1–C1 Ümumi Kamillik Sertifikatı',
    masterDesc: 'A1, A2, B1, B2 və C1 imtahanlarının hamısından keçdikdə sizə avtomatik olaraq A1–C1 ümumi PDF sertifikatı verilir.',
    passedLevelsProgress: (p) => `Keçilən səviyyələr: ${p} / 5`,
    sections: { Dinleme: 'Dinleme (Dinləmə)', Okuma: 'Okuma (Oxuma)', Grammatika: 'Qrammatika', 'Lugʻat': 'Lüğət və ifadələr', Yazma: 'Yazma və ünsiyyət' },
    sectionShort: { Dinleme: 'Dinləmə', Okuma: 'Oxuma', Grammatika: 'Qrammatika', 'Lugʻat': 'Lüğət', Yazma: 'Yazma' },
    levelExamTitle: {
      A1: 'A1 — Başlanğıc səviyyə yekun imtahanı',
      A2: 'A2 — Əsas səviyyə yekun imtahanı',
      B1: 'B1 — Orta səviyyə yekun imtahanı',
      B2: 'B2 — Yuxarı orta səviyyə yekun imtahanı',
      C1: 'C1 — Akademik səviyyə yekun imtahanı',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'az'), A2: makeExamDesc('A2', 'az'), B1: makeExamDesc('B1', 'az'), B2: makeExamDesc('B2', 'az'), C1: makeExamDesc('C1', 'az'),
    },
  },
  tr: {
    kicker: 'Resmi değerlendirme sistemi',
    bannerTitle: '5 final seviye sınavı (A1–C1)',
    bannerDescPrefix: 'Her seviye sınavı ',
    bannerDescStrong: 'tüm 10 konuyu',
    bannerDescSuffix: ' eşit olarak kapsar (80 soru: Dinleme, Okuma, Dilbilgisi, Kelime ve Yazma). %70 ve üzeri başarıda QR kodlu PDF sertifika otomatik verilir.',
    loading: 'Sınavlar yükleniyor...',
    loadError: 'Sınav listesi yüklenemedi.',
    startError: 'Sınav başlatılamadı.',
    audioError: 'Ses oynatılamadı. Tekrar deneyin.',
    submitError: 'Sınav gönderilirken hata oluştu.',
    exitExam: 'Sınavdan çık',
    timeUp: 'Süre doldu',
    allLabel: 'Tümü',
    quickNav: (q, t) => `Hızlı geçiş (${q} soru · tüm ${t} konu):`,
    questionTooltip: (i, s, tp) => `Soru ${i} · ${s}${tp ? ` · ${tp}` : ''}`,
    questionLabel: (i, s) => `Soru ${i} · ${s}`,
    closePassage: 'Metni gizle',
    viewPassage: 'Metni göster',
    listenCarefully: 'Sesi dikkatlice dinleyin ve soruyu yanıtlayın',
    stopBtn: 'Durdur',
    listenBtn: 'Dinle',
    slowBtn: 'Yavaş (0.8x)',
    unansweredWarning: (c) => `Dikkat: ${c} soru boş bırakıldı. Yine de bitirilsin mi?`,
    goToUnanswered: 'Boş soruya git',
    yesSubmit: 'Evet, gönder',
    answeredCountLabel: 'Yanıtlanan:',
    passScoreLabel: 'Geçme notu:',
    remainingJump: (c) => `${c} soru kaldı — ilkine git`,
    submitting: 'Değerlendiriliyor...',
    submitBtn: 'Sınavı bitir ve değerlendir',
    resultPassedTitle: 'Tebrikler! Sınavı geçtiniz',
    resultFailedTitle: 'Bu sefer puan yeterli olmadı',
    correctCountLabel: 'Doğru cevaplar:',
    sectionResultsTitle: 'Bölümlere göre sonuç',
    topicResultsTitle: 'Konulara göre sonuç',
    topicResultsDesc: 'Hangi konularda iyi olduğunuzu ve hangilerini tekrar etmeniz gerektiğini görün.',
    levelCertIssued: 'Seviye sertifikası verildi',
    masterCertIssued: '6. Genel A1–C1 Sertifikası Verildi!',
    resultScorePrefix: 'Sonuç:',
    downloadPdf: 'PDF indir',
    reviewTitle: 'Soru analizi',
    wrongOnly: (c) => `Yanlışlar (${c})`,
    audioTranscript: 'Ses metni:',
    unansweredLabel: 'Cevap seçilmedi.',
    yourAnswer: 'Sizin cevabınız:',
    correctAnswer: 'Doğru cevap:',
    backToExams: 'Sınav listesine dön',
    retakeBtn: 'Tekrar gir',
    passedBadge: 'Geçildi',
    cardMeta: (q, tp, m, p) => `${q} soru · ${tp ? `${tp} konu · ` : ''}${m} dk · Geçme: ${p}%`,
    bestScore: (s, passed) => `En iyi sonucunuz: %${s} ${passed ? '(Geçildi)' : '(Tekrar deneyin)'}`,
    startExamBtn: 'Sınava başla',
    signInToStartBtn: 'Giriş yap ve başla',
    masterBadge: 'A1–C1',
    masterKicker: '6. final sertifikası',
    masterTitle: 'A1–C1 Genel Yetkinlik Sertifikası',
    masterDesc: 'A1, A2, B1, B2 ve C1 sınavlarının tümünü geçtiğinizde size otomatik olarak A1–C1 genel PDF sertifikası verilir.',
    passedLevelsProgress: (p) => `Geçilen seviyeler: ${p} / 5`,
    sections: { Dinleme: 'Dinleme', Okuma: 'Okuma', Grammatika: 'Dilbilgisi', 'Lugʻat': 'Kelime ve İfadeler', Yazma: 'Yazma ve İletişim' },
    sectionShort: { Dinleme: 'Dinleme', Okuma: 'Okuma', Grammatika: 'Dilbilgisi', 'Lugʻat': 'Kelime', Yazma: 'Yazma' },
    levelExamTitle: {
      A1: 'A1 — Başlangıç düzeyi final sınavı',
      A2: 'A2 — Temel düzey final sınavı',
      B1: 'B1 — Orta düzey final sınavı',
      B2: 'B2 — Orta üstü düzey final sınavı',
      C1: 'C1 — Akademik düzey final sınavı',
    },
    levelExamDesc: {
      A1: makeExamDesc('A1', 'tr'), A2: makeExamDesc('A2', 'tr'), B1: makeExamDesc('B1', 'tr'), B2: makeExamDesc('B2', 'tr'), C1: makeExamDesc('C1', 'tr'),
    },
  },
};

export interface AdminAccountStrings {
  statsLoadError: string;
  studentsLoadError: string;
  certsLoadError: string;
  pdfError: string;
  gateTitle: string;
  gateDesc: string;
  gateBtn: string;
  kicker: string;
  greeting: (name: string) => string;
  messagesBtn: string;
  dashboardBtn: string;
  refreshAria: string;
  refreshBtn: string;
  logoutBtn: string;
  tabAll: string;
  tabStats: string;
  tabRanking: string;
  tabCerts: (count: number) => string;
  tabSample: string;
  kpiStudents: string;
  kpiTotalXp: (xp: number) => string;
  kpiCompletedLessons: string;
  kpiLessonsInProgram: (n: number) => string;
  kpiAvgScore: string;
  kpiExamAttempts: (n: number) => string;
  kpiActiveCerts: string;
  kpiTotalIssued: (n: number) => string;
  levelStatsTitle: string;
  levelStatsMeta: (audio: number, lessons: number) => string;
  colLevel: string;
  colActivity: string;
  colCompletedLessons: string;
  colExamPassed: string;
  colCertsIssued: string;
  rankingTitle: string;
  rankingDesc: string;
  sortXp: string;
  sortLessons: string;
  sortScore: string;
  sortCerts: string;
  rankSearchPlaceholder: string;
  includeAdmins: string;
  colRank: string;
  colStudent: string;
  colLessons: string;
  colBestScore: string;
  colCerts: string;
  noStudentsYet: string;
  noStudentsMatch: string;
  certsTitle: string;
  certsSummary: (total: number, active: number, revoked: number, unique: number) => string;
  editInDashboard: string;
  certSearchPlaceholder: string;
  allLevels: string;
  generalLevel: string;
  allStatuses: string;
  statusActiveFull: string;
  statusActive: string;
  statusRevoked: string;
  colScore: string;
  colIssuedDate: string;
  colStatus: string;
  colActions: string;
  noCertsYet: string;
  noCertsMatch: string;
  viewBtn: string;
  sampleTitle: string;
  sampleDesc: string;
  fullPreviewBtn: string;
  downloadSamplePdf: string;
  sampleIdLabel: string;
  sampleScoreLabel: string;
  totalDesignsLabel: string;
  totalDesignsValue: string;
  verifyMethodLabel: string;
  verifyMethodValue: string;
  modalAria: string;
  downloadPdfBtn: string;
  closeAria: string;
}

export const ADMIN_ACCOUNT_I18N: Record<LanguageId, AdminAccountStrings> = {
  uz: {
    statsLoadError: 'Statistika yuklanmadi.', studentsLoadError: 'Oʻquvchilar yuklanmadi.', certsLoadError: 'Sertifikatlar yuklanmadi.', pdfError: 'PDF sertifikatni yuklab olishda xatolik.',
    gateTitle: 'Administrator shaxsiy hisobi', gateDesc: 'Statistika, oʻquvchilar reytingi, sertifikatlar va sertifikat namunalarini koʻrish uchun administrator sifatida kiring.', gateBtn: 'Administrator sifatida kirish',
    kicker: 'Administrator shaxsiy hisobi · Statistika va reyting', greeting: (n) => `Salom, ${n}`,
    messagesBtn: 'Murojaatlar', dashboardBtn: 'Boshqaruv paneli', refreshAria: 'Maʼlumotlarni yangilash', refreshBtn: 'Yangilash', logoutBtn: 'Chiqish',
    tabAll: 'Barchasi', tabStats: 'Statistika', tabRanking: 'Oʻquvchilar reytingi', tabCerts: (c) => `Sertifikatlar (${c})`, tabSample: 'Sertifikat namunasi',
    kpiStudents: 'Jami oʻquvchilar', kpiTotalXp: (x) => `Umumiy XP: ${x}`,
    kpiCompletedLessons: 'Tugallangan darslar', kpiLessonsInProgram: (n) => `${n} ta dars dasturda`,
    kpiAvgScore: 'Oʻrtacha imtihon bali', kpiExamAttempts: (n) => `${n} ta topshirilgan imtihon`,
    kpiActiveCerts: 'Faol sertifikatlar', kpiTotalIssued: (n) => `Jami berilgan: ${n}`,
    levelStatsTitle: 'Darajalar boʻyicha statistika', levelStatsMeta: (a, l) => `Audio materiallar: ${a} · Darslar: ${l}`,
    colLevel: 'Daraja', colActivity: 'Faollik', colCompletedLessons: 'Tugallangan darslar', colExamPassed: 'Imtihondan oʻtganlar', colCertsIssued: 'Berilgan sertifikatlar',
    rankingTitle: 'Oʻquvchilar reytingi', rankingDesc: 'Oʻquvchilar tajriba balli (XP), tugallangan darslar, imtihon natijasi va sertifikatlar soni boʻyicha saralanadi.',
    sortXp: 'XP boʻyicha', sortLessons: 'Darslar', sortScore: 'Imtihon bali', sortCerts: 'Sertifikatlar',
    rankSearchPlaceholder: 'Oʻquvchi ismi, email yoki darajasi boʻyicha qidirish...', includeAdmins: 'Administrator hisoblarini ham koʻrsatish',
    colRank: 'Oʻrin', colStudent: 'Oʻquvchi', colLessons: 'Darslar', colBestScore: 'Eng yuqori ball', colCerts: 'Sertifikatlar',
    noStudentsYet: 'Hali roʻyxatdan oʻtgan oʻquvchilar mavjud emas.', noStudentsMatch: 'Qidiruv boʻyicha oʻquvchi topilmadi.',
    certsTitle: 'Oʻquvchilar sertifikatlari', certsSummary: (t, a, r, u) => `Jami: ${t} · Faol: ${a} · Bekor qilingan: ${r} · Sertifikat olganlar: ${u}`,
    editInDashboard: 'Boshqaruv panelida tahrirlash', certSearchPlaceholder: 'Ism, email yoki sertifikat ID boʻyicha qidirish...',
    allLevels: 'Barcha darajalar', generalLevel: 'A1–C1 Umumiy', allStatuses: 'Barcha holatlar', statusActiveFull: 'Haqiqiy (faol)', statusActive: 'Haqiqiy', statusRevoked: 'Bekor qilingan',
    colScore: 'Ball', colIssuedDate: 'Berilgan sana', colStatus: 'Holat', colActions: 'Amallar',
    noCertsYet: 'Hali oʻquvchilarga sertifikat berilmagan.', noCertsMatch: 'Qidiruv boʻyicha sertifikat topilmadi.', viewBtn: 'Koʻrish',
    sampleTitle: 'Sertifikat koʻrinishidan namuna', sampleDesc: 'Oʻquvchilarga beriladigan toʻq qizil va oltin lentali rasmiy sertifikat namunasi. Quyidan istalgan darajani tanlab tekshirishingiz mumkin.',
    fullPreviewBtn: 'Katta koʻrinish', downloadSamplePdf: 'Namuna PDF yuklab olish', sampleIdLabel: 'Namuna ID', sampleScoreLabel: 'Namuna natijasi',
    totalDesignsLabel: 'Jami dizaynlar', totalDesignsValue: '6 ta (A1–C1 + Umumiy)', verifyMethodLabel: 'Tekshirish usuli', verifyMethodValue: 'QR kod va raqamli imzo',
    modalAria: 'Sertifikat koʻrinishi', downloadPdfBtn: 'PDF yuklash', closeAria: 'Yopish',
  },
  ru: {
    statsLoadError: 'Статистика не загрузилась.', studentsLoadError: 'Список учеников не загрузился.', certsLoadError: 'Сертификаты не загрузились.', pdfError: 'Ошибка скачивания PDF сертификата.',
    gateTitle: 'Личный кабинет администратора', gateDesc: 'Войдите как администратор, чтобы просматривать статистику, рейтинг учеников, сертификаты и образцы.', gateBtn: 'Войти как администратор',
    kicker: 'Кабинет администратора · Статистика и рейтинг', greeting: (n) => `Здравствуйте, ${n}`,
    messagesBtn: 'Сообщения', dashboardBtn: 'Панель управления', refreshAria: 'Обновить данные', refreshBtn: 'Обновить', logoutBtn: 'Выйти',
    tabAll: 'Все', tabStats: 'Статистика', tabRanking: 'Рейтинг учеников', tabCerts: (c) => `Сертификаты (${c})`, tabSample: 'Образец сертификата',
    kpiStudents: 'Всего учеников', kpiTotalXp: (x) => `Общий XP: ${x}`,
    kpiCompletedLessons: 'Пройденные уроки', kpiLessonsInProgram: (n) => `${n} уроков в программе`,
    kpiAvgScore: 'Средний балл экзамена', kpiExamAttempts: (n) => `${n} сданных экзаменов`,
    kpiActiveCerts: 'Активные сертификаты', kpiTotalIssued: (n) => `Всего выдано: ${n}`,
    levelStatsTitle: 'Статистика по уровням', levelStatsMeta: (a, l) => `Аудио материалы: ${a} · Уроки: ${l}`,
    colLevel: 'Уровень', colActivity: 'Активность', colCompletedLessons: 'Пройдено уроков', colExamPassed: 'Сдали экзамен', colCertsIssued: 'Выдано сертификатов',
    rankingTitle: 'Рейтинг учеников', rankingDesc: 'Ученики сортируются по опыту (XP), завершённым урокам, баллам экзаменов и числу сертификатов.',
    sortXp: 'По XP', sortLessons: 'Уроки', sortScore: 'Балл экзамена', sortCerts: 'Сертификаты',
    rankSearchPlaceholder: 'Поиск по имени, email или уровню ученика...', includeAdmins: 'Показывать также аккаунты администраторов',
    colRank: 'Место', colStudent: 'Ученик', colLessons: 'Уроки', colBestScore: 'Лучший балл', colCerts: 'Сертификаты',
    noStudentsYet: 'Зарегистрированных учеников пока нет.', noStudentsMatch: 'По вашему запросу ученики не найдены.',
    certsTitle: 'Сертификаты учеников', certsSummary: (t, a, r, u) => `Всего: ${t} · Активных: ${a} · Отозванных: ${r} · Получили сертификат: ${u}`,
    editInDashboard: 'Редактировать в панели управления', certSearchPlaceholder: 'Поиск по имени, email или ID сертификата...',
    allLevels: 'Все уровни', generalLevel: 'A1–C1 Общий', allStatuses: 'Все статусы', statusActiveFull: 'Действителен (активен)', statusActive: 'Действителен', statusRevoked: 'Отозван',
    colScore: 'Балл', colIssuedDate: 'Дата выдачи', colStatus: 'Статус', colActions: 'Действия',
    noCertsYet: 'Сертификаты ученикам ещё не выдавались.', noCertsMatch: 'Сертификаты по запросу не найдены.', viewBtn: 'Просмотр',
    sampleTitle: 'Образец сертификата', sampleDesc: 'Официальный образец сертификата с бордово-золотой лентой. Выберите любой уровень ниже для проверки.',
    fullPreviewBtn: 'Увеличить', downloadSamplePdf: 'Скачать образец PDF', sampleIdLabel: 'ID образца', sampleScoreLabel: 'Результат образца',
    totalDesignsLabel: 'Всего дизайнов', totalDesignsValue: '6 (A1–C1 + Общий)', verifyMethodLabel: 'Способ проверки', verifyMethodValue: 'QR-код и цифровая подпись',
    modalAria: 'Просмотр сертификата', downloadPdfBtn: 'Скачать PDF', closeAria: 'Закрыть',
  },
  en: {
    statsLoadError: 'Could not load statistics.', studentsLoadError: 'Could not load students.', certsLoadError: 'Could not load certificates.', pdfError: 'Failed to download PDF certificate.',
    gateTitle: 'Admin Personal Account', gateDesc: 'Sign in as an administrator to view analytics, student rankings, certificates, and certificate samples.', gateBtn: 'Sign in as Admin',
    kicker: 'Admin Account · Analytics & Rankings', greeting: (n) => `Hello, ${n}`,
    messagesBtn: 'Messages', dashboardBtn: 'Admin Panel', refreshAria: 'Refresh data', refreshBtn: 'Refresh', logoutBtn: 'Sign out',
    tabAll: 'All', tabStats: 'Statistics', tabRanking: 'Student Rankings', tabCerts: (c) => `Certificates (${c})`, tabSample: 'Certificate Sample',
    kpiStudents: 'Total students', kpiTotalXp: (x) => `Total XP: ${x}`,
    kpiCompletedLessons: 'Lessons completed', kpiLessonsInProgram: (n) => `${n} lessons in curriculum`,
    kpiAvgScore: 'Average exam score', kpiExamAttempts: (n) => `${n} exam attempts`,
    kpiActiveCerts: 'Active certificates', kpiTotalIssued: (n) => `Total issued: ${n}`,
    levelStatsTitle: 'Statistics by level', levelStatsMeta: (a, l) => `Audio tracks: ${a} · Lessons: ${l}`,
    colLevel: 'Level', colActivity: 'Activity', colCompletedLessons: 'Lessons completed', colExamPassed: 'Exams passed', colCertsIssued: 'Certificates issued',
    rankingTitle: 'Student Rankings', rankingDesc: 'Students are sorted by XP, completed lessons, best exam score, and certificate count.',
    sortXp: 'By XP', sortLessons: 'Lessons', sortScore: 'Exam score', sortCerts: 'Certificates',
    rankSearchPlaceholder: 'Search by student name, email, or level...', includeAdmins: 'Include administrator accounts',
    colRank: 'Rank', colStudent: 'Student', colLessons: 'Lessons', colBestScore: 'Best score', colCerts: 'Certificates',
    noStudentsYet: 'No registered students yet.', noStudentsMatch: 'No students match your search.',
    certsTitle: 'Student Certificates', certsSummary: (t, a, r, u) => `Total: ${t} · Active: ${a} · Revoked: ${r} · Certified students: ${u}`,
    editInDashboard: 'Edit in Admin Panel', certSearchPlaceholder: 'Search by name, email, or certificate ID...',
    allLevels: 'All levels', generalLevel: 'A1–C1 Master', allStatuses: 'All statuses', statusActiveFull: 'Valid (active)', statusActive: 'Valid', statusRevoked: 'Revoked',
    colScore: 'Score', colIssuedDate: 'Issued date', colStatus: 'Status', colActions: 'Actions',
    noCertsYet: 'No certificates have been issued yet.', noCertsMatch: 'No certificates match your search.', viewBtn: 'View',
    sampleTitle: 'Certificate Design Sample', sampleDesc: 'Preview the official deep crimson and gold-ribbon certificate design. Select any level below to inspect.',
    fullPreviewBtn: 'Full preview', downloadSamplePdf: 'Download sample PDF', sampleIdLabel: 'Sample ID', sampleScoreLabel: 'Sample score',
    totalDesignsLabel: 'Total designs', totalDesignsValue: '6 (A1–C1 + Master)', verifyMethodLabel: 'Verification', verifyMethodValue: 'QR code & digital signature',
    modalAria: 'Certificate preview', downloadPdfBtn: 'Download PDF', closeAria: 'Close',
  },
  tg: {
    statsLoadError: 'Омор бор нашуд.', studentsLoadError: 'Рӯйхати хонандагон бор нашуд.', certsLoadError: 'Сертификатҳо бор нашуданд.', pdfError: 'Хатогӣ дар боргирии PDF.',
    gateTitle: 'Ҳисоби шахсии мудир', gateDesc: 'Барои дидани омор, рейтинги хонандагон ва сертификатҳо ҳамчун мудир ворид шавед.', gateBtn: 'Ворид шудан ҳамчун мудир',
    kicker: 'Ҳисоби мудир · Омор ва рейтинг', greeting: (n) => `Салом, ${n}`,
    messagesBtn: 'Муроҷиатҳо', dashboardBtn: 'Панели идоракунӣ', refreshAria: 'Навсозӣ', refreshBtn: 'Навсозӣ', logoutBtn: 'Баромадан',
    tabAll: 'Ҳама', tabStats: 'Омор', tabRanking: 'Рейтинги хонандагон', tabCerts: (c) => `Сертификатҳо (${c})`, tabSample: 'Намунаи сертификат',
    kpiStudents: 'Ҳамагӣ хонандагон', kpiTotalXp: (x) => `Умумии XP: ${x}`,
    kpiCompletedLessons: 'Дарсҳои анҷомшуда', kpiLessonsInProgram: (n) => `${n} дарс дар барнома`,
    kpiAvgScore: 'Холи миёнаи имтиҳон', kpiExamAttempts: (n) => `${n} имтиҳони супоридашуда`,
    kpiActiveCerts: 'Сертификатҳои фаъол', kpiTotalIssued: (n) => `Ҳамагӣ дода шуд: ${n}`,
    levelStatsTitle: 'Омор аз рӯи сатҳҳо', levelStatsMeta: (a, l) => `Аудио маводҳо: ${a} · Дарсҳо: ${l}`,
    colLevel: 'Сатҳ', colActivity: 'Фаъолӣ', colCompletedLessons: 'Дарсҳои анҷомшуда', colExamPassed: 'Гузаштагон аз имтиҳон', colCertsIssued: 'Сертификатҳои додашуда',
    rankingTitle: 'Рейтинги хонандагон', rankingDesc: 'Хонандагон аз рӯи XP, дарсҳои анҷомшуда, натиҷаи имтиҳон ва шумораи сертификатҳо ба тартиб оварда мешаванд.',
    sortXp: 'Аз рӯи XP', sortLessons: 'Дарсҳо', sortScore: 'Холи имтиҳон', sortCerts: 'Сертификатҳо',
    rankSearchPlaceholder: 'Ҷустуҷӯ аз рӯи ном, email ё сатҳ...', includeAdmins: 'Ҳисобҳои мудиронро низ нишон диҳед',
    colRank: 'Ҷой', colStudent: 'Хонанда', colLessons: 'Дарсҳо', colBestScore: 'Беҳтарин хол', colCerts: 'Сертификатҳо',
    noStudentsYet: 'Ҳанӯз хонандаи сабтиномшуда нест.', noStudentsMatch: 'Хонанда ёфт нашуд.',
    certsTitle: 'Сертификатҳои хонандагон', certsSummary: (t, a, r, u) => `Ҳамагӣ: ${t} · Фаъол: ${a} · Бекоршуда: ${r} · Соҳибони сертификат: ${u}`,
    editInDashboard: 'Таҳрир дар панели идоракунӣ', certSearchPlaceholder: 'Ҷустуҷӯ аз рӯи ном, email ё ID...',
    allLevels: 'Ҳамаи сатҳҳо', generalLevel: 'A1–C1 Умумӣ', allStatuses: 'Ҳамаи ҳолатҳо', statusActiveFull: 'Эътиборнок (фаъол)', statusActive: 'Эътиборнок', statusRevoked: 'Бекоршуда',
    colScore: 'Хол', colIssuedDate: 'Санаи додашуда', colStatus: 'Ҳолат', colActions: 'Амалҳо',
    noCertsYet: 'Ба хонандагон ҳанӯз сертификат дода нашудааст.', noCertsMatch: 'Сертификат ёфт нашуд.', viewBtn: 'Дидан',
    sampleTitle: 'Намунаи сертификат', sampleDesc: 'Намунаи расмии сертификати тобон ва тиллоӣ. Сатҳро дар зер интихоб кунед.',
    fullPreviewBtn: 'Намуди калон', downloadSamplePdf: 'Боргирии намуна PDF', sampleIdLabel: 'ID намуна', sampleScoreLabel: 'Натиҷаи намуна',
    totalDesignsLabel: 'Ҳамагӣ тарҳҳо', totalDesignsValue: '6 (A1–C1 + Умумӣ)', verifyMethodLabel: 'Усули санҷиш', verifyMethodValue: 'QR-код ва имзои рақамӣ',
    modalAria: 'Дидани сертификат', downloadPdfBtn: 'Боргирии PDF', closeAria: 'Пӯшидан',
  },
  kaa: {
    statsLoadError: 'Statistika júklenbedi.', studentsLoadError: 'Oqıwshılar júklenbedi.', certsLoadError: 'Sertifikatlar júklenbedi.', pdfError: 'PDF sertifikat júklewde qátelik.',
    gateTitle: 'Administrator jeke kabineti', gateDesc: 'Statistika, reyting hám sertifikatlardı kóriw ushın administrator sıpatında kiriń.', gateBtn: 'Administrator sıpatında kiriw',
    kicker: 'Administrator kabineti · Statistika hám reyting', greeting: (n) => `Sálem, ${n}`,
    messagesBtn: 'Múrájaatlar', dashboardBtn: 'Basqarıw paneli', refreshAria: 'Jańalaw', refreshBtn: 'Jańalaw', logoutBtn: 'Shıǵıw',
    tabAll: 'Barlıǵı', tabStats: 'Statistika', tabRanking: 'Oqıwshılar reytingi', tabCerts: (c) => `Sertifikatlar (${c})`, tabSample: 'Sertifikat úlgisi',
    kpiStudents: 'Jámı oqıwshılar', kpiTotalXp: (x) => `Ulıwma XP: ${x}`,
    kpiCompletedLessons: 'Tamamlanǵan sabaqlar', kpiLessonsInProgram: (n) => `${n} sabaq baǵdarlamada`,
    kpiAvgScore: 'Orta imtixan balı', kpiExamAttempts: (n) => `${n} tapsırılǵan imtixan`,
    kpiActiveCerts: 'Aktiv sertifikatlar', kpiTotalIssued: (n) => `Jámı berilgen: ${n}`,
    levelStatsTitle: 'Dárejeler boyınsha statistika', levelStatsMeta: (a, l) => `Audio materiallar: ${a} · Sabaqlar: ${l}`,
    colLevel: 'Dáreje', colActivity: 'Belsendilik', colCompletedLessons: 'Tamamlanǵan sabaqlar', colExamPassed: 'Imtixannan ótkenler', colCertsIssued: 'Berilgen sertifikatlar',
    rankingTitle: 'Oqıwshılar reytingi', rankingDesc: 'Oqıwshılar XP, sabaqlar, imtixan balı hám sertifikatlar sanı boyınsha saralanadı.',
    sortXp: 'XP boyınsha', sortLessons: 'Sabaqlar', sortScore: 'Imtixan balı', sortCerts: 'Sertifikatlar',
    rankSearchPlaceholder: 'Atı, email yamasa dárejesi boyınsha izlew...', includeAdmins: 'Administrator akkauntların da kórsetiw',
    colRank: 'Orın', colStudent: 'Oqıwshı', colLessons: 'Sabaqlar', colBestScore: 'Eń joqarı ball', colCerts: 'Sertifikatlar',
    noStudentsYet: 'Ele dizimnen ótken oqıwshılar joq.', noStudentsMatch: 'Izlew boyınsha oqıwshı tabılmadı.',
    certsTitle: 'Oqıwshılar sertifikatları', certsSummary: (t, a, r, u) => `Jámı: ${t} · Aktiv: ${a} · Biykarlanǵan: ${r} · Sertifikat alǵanlar: ${u}`,
    editInDashboard: 'Basqarıw panelinde ózgertiw', certSearchPlaceholder: 'Atı, email yamasa ID boyınsha izlew...',
    allLevels: 'Barlıq dárejeler', generalLevel: 'A1–C1 Ulıwma', allStatuses: 'Barlıq jaǵdaylar', statusActiveFull: 'Haqıyqıy (aktiv)', statusActive: 'Haqıyqıy', statusRevoked: 'Biykarlanǵan',
    colScore: 'Ball', colIssuedDate: 'Berilgen sánesi', colStatus: 'Jaǵday', colActions: 'Ámeller',
    noCertsYet: 'Ele oqıwshılarǵa sertifikat berilmegen.', noCertsMatch: 'Sertifikat tabılmadı.', viewBtn: 'Kóriw',
    sampleTitle: 'Sertifikat úlgisi', sampleDesc: 'Rásmiy qızıl hám altın lentalı sertifikat úlgisi. Tómenden dárejeni tańlań.',
    fullPreviewBtn: 'Úlken kórinis', downloadSamplePdf: 'Úlgi PDF júklep alıw', sampleIdLabel: 'Úlgi ID', sampleScoreLabel: 'Úlgi nátiyjesi',
    totalDesignsLabel: 'Jámı dizaynlar', totalDesignsValue: '6 (A1–C1 + Ulıwma)', verifyMethodLabel: 'Tekseriw usılı', verifyMethodValue: 'QR-kod hám sanlı qoltańba',
    modalAria: 'Sertifikat kórinisi', downloadPdfBtn: 'PDF júklew', closeAria: 'Jabıw',
  },
  kk: {
    statsLoadError: 'Статистика жүктелмеді.', studentsLoadError: 'Оқушылар жүктелмеді.', certsLoadError: 'Сертификаттар жүктелмеді.', pdfError: 'PDF сертификат жүктеу қатесі.',
    gateTitle: 'Әкімшінің жеке кабинеті', gateDesc: 'Статистика, оқушылар рейтингі және сертификаттарды көру үшін әкімші ретінде кіріңіз.', gateBtn: 'Әкімші ретінде кіру',
    kicker: 'Әкімші кабинеті · Статистика және рейтинг', greeting: (n) => `Сәлем, ${n}`,
    messagesBtn: 'Өтініштер', dashboardBtn: 'Басқару панелі', refreshAria: 'Жаңарту', refreshBtn: 'Жаңарту', logoutBtn: 'Шығу',
    tabAll: 'Барлығы', tabStats: 'Статистика', tabRanking: 'Оқушылар рейтингі', tabCerts: (c) => `Сертификаттар (${c})`, tabSample: 'Сертификат үлгісі',
    kpiStudents: 'Барлық оқушылар', kpiTotalXp: (x) => `Жалпы XP: ${x}`,
    kpiCompletedLessons: 'Аяқталған сабақтар', kpiLessonsInProgram: (n) => `${n} сабақ бағдарламада`,
    kpiAvgScore: 'Орташа емтихан балы', kpiExamAttempts: (n) => `${n} тапсырылған емтихан`,
    kpiActiveCerts: 'Белсенді сертификаттар', kpiTotalIssued: (n) => `Барлығы берілген: ${n}`,
    levelStatsTitle: 'Деңгейлер бойынша статистика', levelStatsMeta: (a, l) => `Аудио материалдар: ${a} · Сабақтар: ${l}`,
    colLevel: 'Деңгей', colActivity: 'Белсенділік', colCompletedLessons: 'Аяқталған сабақтар', colExamPassed: 'Емтиханнан өткендер', colCertsIssued: 'Берілген сертификаттар',
    rankingTitle: 'Оқушылар рейтингі', rankingDesc: 'Оқушылар XP, сабақтар, емтихан балы және сертификаттар саны бойынша сұрыпталады.',
    sortXp: 'XP бойынша', sortLessons: 'Сабақтар', sortScore: 'Емтихан балы', sortCerts: 'Сертификаттар',
    rankSearchPlaceholder: 'Аты, email немесе деңгейі бойынша іздеу...', includeAdmins: 'Әкімші аккаунттарын да көрсету',
    colRank: 'Орын', colStudent: 'Оқушы', colLessons: 'Сабақтар', colBestScore: 'Ең жоғары балл', colCerts: 'Сертификаттар',
    noStudentsYet: 'Әлі тіркелген оқушылар жоқ.', noStudentsMatch: 'Іздеу бойынша оқушы табылмады.',
    certsTitle: 'Оқушылар сертификаттары', certsSummary: (t, a, r, u) => `Барлығы: ${t} · Белсенді: ${a} · Жойылған: ${r} · Сертификат алғандар: ${u}`,
    editInDashboard: 'Басқару панелінде өңдеу', certSearchPlaceholder: 'Аты, email немесе ID бойынша іздеу...',
    allLevels: 'Барлық деңгейлер', generalLevel: 'A1–C1 Жалпы', allStatuses: 'Барлық мәртебелер', statusActiveFull: 'Жарамды (белсенді)', statusActive: 'Жарамды', statusRevoked: 'Жойылған',
    colScore: 'Балл', colIssuedDate: 'Берілген күні', colStatus: 'Мәртебе', colActions: 'Әрекеттер',
    noCertsYet: 'Әлі оқушыларға сертификат берілмеген.', noCertsMatch: 'Сертификат табылмады.', viewBtn: 'Көру',
    sampleTitle: 'Сертификат үлгісі', sampleDesc: 'Ресми қызыл және алтын таспалы сертификат үлгісі. Төменнен деңгейді таңдаңыз.',
    fullPreviewBtn: 'Үлкен көрініс', downloadSamplePdf: 'Үлгі PDF жүктеу', sampleIdLabel: 'Үлгі ID', sampleScoreLabel: 'Үлгі нәтижесі',
    totalDesignsLabel: 'Барлық дизайндар', totalDesignsValue: '6 (A1–C1 + Жалпы)', verifyMethodLabel: 'Тексеру әдісі', verifyMethodValue: 'QR-код және цифрлық қолтаңба',
    modalAria: 'Сертификат көрінісі', downloadPdfBtn: 'PDF жүктеу', closeAria: 'Жабу',
  },
  az: {
    statsLoadError: 'Statistika yüklənmədi.', studentsLoadError: 'Tələbələr yüklənmədi.', certsLoadError: 'Sertifikatlar yüklənmədi.', pdfError: 'PDF yükləmə xətası.',
    gateTitle: 'Administrator şəxsi hesabı', gateDesc: 'Statistika, reytinq və sertifikatlara baxmaq üçün administrator kimi daxil olun.', gateBtn: 'Administrator kimi daxil ol',
    kicker: 'Administrator hesabı · Statistika və reytinq', greeting: (n) => `Salam, ${n}`,
    messagesBtn: 'Müraciətlər', dashboardBtn: 'İdarəetmə paneli', refreshAria: 'Yenilə', refreshBtn: 'Yenilə', logoutBtn: 'Çıxış',
    tabAll: 'Hamısı', tabStats: 'Statistika', tabRanking: 'Tələbə reytinqi', tabCerts: (c) => `Sertifikatlar (${c})`, tabSample: 'Sertifikat nümunəsi',
    kpiStudents: 'Cəmi tələbə', kpiTotalXp: (x) => `Ümumi XP: ${x}`,
    kpiCompletedLessons: 'Tamamlanan dərslər', kpiLessonsInProgram: (n) => `${n} dərs proqramda`,
    kpiAvgScore: 'Orta imtahan balı', kpiExamAttempts: (n) => `${n} verilən imtahan`,
    kpiActiveCerts: 'Aktiv sertifikatlar', kpiTotalIssued: (n) => `Cəmi verilən: ${n}`,
    levelStatsTitle: 'Səviyyələr üzrə statistika', levelStatsMeta: (a, l) => `Audio materiallar: ${a} · Dərslər: ${l}`,
    colLevel: 'Səviyyə', colActivity: 'Aktivlik', colCompletedLessons: 'Tamamlanan dərslər', colExamPassed: 'İmtahandan keçənlər', colCertsIssued: 'Verilən sertifikatlar',
    rankingTitle: 'Tələbə reytinqi', rankingDesc: 'Tələbələr XP, tamamlanan dərslər, imtahan balı və sertifikat sayına görə sıralanır.',
    sortXp: 'XP üzrə', sortLessons: 'Dərslər', sortScore: 'İmtahan balı', sortCerts: 'Sertifikatlar',
    rankSearchPlaceholder: 'Ad, email və ya səviyyə üzrə axtar...', includeAdmins: 'Administrator hesablarını da göstər',
    colRank: 'Yer', colStudent: 'Tələbə', colLessons: 'Dərslər', colBestScore: 'Ən yüksək bal', colCerts: 'Sertifikatlar',
    noStudentsYet: 'Hələ qeydiyyatdan keçmiş tələbə yoxdur.', noStudentsMatch: 'Axtarış üzrə tələbə tapılmadı.',
    certsTitle: 'Tələbə sertifikatları', certsSummary: (t, a, r, u) => `Cəmi: ${t} · Aktiv: ${a} · Ləğv edilən: ${r} · Sertifikat alanlar: ${u}`,
    editInDashboard: 'İdarəetmə panelində redaktə et', certSearchPlaceholder: 'Ad, email və ya ID üzrə axtar...',
    allLevels: 'Bütün səviyyələr', generalLevel: 'A1–C1 Ümumi', allStatuses: 'Bütün statuslar', statusActiveFull: 'Etibarlı (aktiv)', statusActive: 'Etibarlı', statusRevoked: 'Ləğv edilib',
    colScore: 'Bal', colIssuedDate: 'Verilmə tarixi', colStatus: 'Status', colActions: 'Əməllər',
    noCertsYet: 'Hələ tələbələrə sertifikat verilməyib.', noCertsMatch: 'Sertifikat tapılmadı.', viewBtn: 'Bax',
    sampleTitle: 'Sertifikat nümunəsi', sampleDesc: 'Rəsmi qırmızı və qızıl lentli sertifikat nümunəsi. Aşağıdan səviyyə seçin.',
    fullPreviewBtn: 'Böyük görünüş', downloadSamplePdf: 'Nümunə PDF yüklə', sampleIdLabel: 'Nümunə ID', sampleScoreLabel: 'Nümunə nəticəsi',
    totalDesignsLabel: 'Cəmi dizaynlar', totalDesignsValue: '6 (A1–C1 + Ümumi)', verifyMethodLabel: 'Yoxlama üsulu', verifyMethodValue: 'QR kod və rəqəmsal imza',
    modalAria: 'Sertifikat görünüşü', downloadPdfBtn: 'PDF yüklə', closeAria: 'Bağla',
  },
  tr: {
    statsLoadError: 'İstatistikler yüklenemedi.', studentsLoadError: 'Öğrenciler yüklenemedi.', certsLoadError: 'Sertifikalar yüklenemedi.', pdfError: 'PDF indirme hatası.',
    gateTitle: 'Yönetici Kişisel Hesabı', gateDesc: 'İstatistikleri, öğrenci sıralamasını ve sertifikaları görmek için yönetici olarak giriş yapın.', gateBtn: 'Yönetici olarak giriş yap',
    kicker: 'Yönetici Hesabı · İstatistik ve Sıralama', greeting: (n) => `Merhaba, ${n}`,
    messagesBtn: 'Mesajlar', dashboardBtn: 'Yönetim Paneli', refreshAria: 'Verileri yenile', refreshBtn: 'Yenile', logoutBtn: 'Çıkış',
    tabAll: 'Tümü', tabStats: 'İstatistikler', tabRanking: 'Öğrenci Sıralaması', tabCerts: (c) => `Sertifikalar (${c})`, tabSample: 'Sertifika Örneği',
    kpiStudents: 'Toplam öğrenci', kpiTotalXp: (x) => `Toplam XP: ${x}`,
    kpiCompletedLessons: 'Tamamlanan dersler', kpiLessonsInProgram: (n) => `Programda ${n} ders`,
    kpiAvgScore: 'Ortalama sınav puanı', kpiExamAttempts: (n) => `${n} sınav girişimi`,
    kpiActiveCerts: 'Aktif sertifikalar', kpiTotalIssued: (n) => `Toplam verilen: ${n}`,
    levelStatsTitle: 'Seviyelere göre istatistik', levelStatsMeta: (a, l) => `Ses kayıtları: ${a} · Dersler: ${l}`,
    colLevel: 'Seviye', colActivity: 'Etkinlik', colCompletedLessons: 'Tamamlanan dersler', colExamPassed: 'Sınavı geçenler', colCertsIssued: 'Verilen sertifikalar',
    rankingTitle: 'Öğrenci Sıralaması', rankingDesc: 'Öğrenciler XP, tamamlanan ders, sınav puanı ve sertifika sayısına göre sıralanır.',
    sortXp: 'XP’ye göre', sortLessons: 'Dersler', sortScore: 'Sınav puanı', sortCerts: 'Sertifikalar',
    rankSearchPlaceholder: 'Ad, e-posta veya seviyeye göre ara...', includeAdmins: 'Yönetici hesaplarını da göster',
    colRank: 'Sıra', colStudent: 'Öğrenci', colLessons: 'Dersler', colBestScore: 'En yüksek puan', colCerts: 'Sertifikalar',
    noStudentsYet: 'Henüz kayıtlı öğrenci yok.', noStudentsMatch: 'Aramaya uygun öğrenci bulunamadı.',
    certsTitle: 'Öğrenci Sertifikaları', certsSummary: (t, a, r, u) => `Toplam: ${t} · Aktif: ${a} · İptal: ${r} · Sertifikalı öğrenciler: ${u}`,
    editInDashboard: 'Yönetim panelinde düzenle', certSearchPlaceholder: 'Ad, e-posta veya sertifika ID ile ara...',
    allLevels: 'Tüm seviyeler', generalLevel: 'A1–C1 Genel', allStatuses: 'Tüm durumlar', statusActiveFull: 'Geçerli (aktif)', statusActive: 'Geçerli', statusRevoked: 'İptal edildi',
    colScore: 'Puan', colIssuedDate: 'Veriliş tarihi', colStatus: 'Durum', colActions: 'İşlemler',
    noCertsYet: 'Henüz öğrencilere sertifika verilmedi.', noCertsMatch: 'Sertifika bulunamadı.', viewBtn: 'Görüntüle',
    sampleTitle: 'Sertifika Tasarım Örneği', sampleDesc: 'Resmi bordo ve altın şeritli sertifika örneği. Aşağıdan istediğiniz seviyeyi seçin.',
    fullPreviewBtn: 'Büyük görünüm', downloadSamplePdf: 'Örnek PDF indir', sampleIdLabel: 'Örnek ID', sampleScoreLabel: 'Örnek puanı',
    totalDesignsLabel: 'Toplam tasarım', totalDesignsValue: '6 (A1–C1 + Genel)', verifyMethodLabel: 'Doğrulama', verifyMethodValue: 'QR kod ve dijital imza',
    modalAria: 'Sertifika görünümü', downloadPdfBtn: 'PDF indir', closeAria: 'Kapat',
  },
};
