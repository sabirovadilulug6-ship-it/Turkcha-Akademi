import type { QuizLang } from './quiz-i18n.ts';

export interface WritingFeedbackStrings {
  expandWords: (missing: number, recommended: string) => string;
  addPhrases: (phrases: string) => string;
  startCapital: string;
  endPunctuation: string;
  splitSentences: string;
  greatWork: string;
}

export interface SpeakingFeedbackStrings {
  excellent: string;
  good: string;
  okay: string;
  retry: string;
}

export interface RoleplayFeedbackStrings {
  greetingTip: string;
  yesNoTip: string;
  nameTip: string;
  originTip: string;
  reasonTip: string;
  startCapital: string;
  endPunctuation: string;
  turkishLetters: (hints: string) => string;
  expandAnswer: (minWords: number) => string;
  useKeywords: string;
  greatLabel: string;
  greatFeedback: string;
  greatTip: string;
  goodLabel: string;
  goodFeedback: string;
  okLabel: string;
  okFeedback: string;
  retryLabel: string;
  retryFeedback: string;
}

export interface ServerErrorStrings {
  translateBusy: string;
  translateMissingKey: string;
  translateFailed: string;
  taskTranslateFailed: string;
}

export const WRITING_FEEDBACK_I18N: Record<QuizLang, WritingFeedbackStrings> = {
  uz: {
    expandWords: (m, r) => `Matnni yana ${m} ta soʻzga kengaytiring (tavsiya etilgan hajm: ${r}).`,
    addPhrases: (p) => `Quyidagi tavsiya etilgan iboralarni ham qoʻshishga harakat qiling: ${p}.`,
    startCapital: 'Birinchi gapni katta harf bilan boshlang.',
    endPunctuation: 'Matn oxiriga nuqta (.), undov (!) yoki soʻroq (?) belgisini qoʻying.',
    splitSentences: 'Fikrlaringizni kamida 2–3 ta alohida gapga boʻlib yozing.',
    greatWork: 'Ajoyib ish! Hajm, kalit iboralar va tinish belgilari aʼlo darajada. Endi namuna javob bilan solishtirib koʻring.',
  },
  ru: {
    expandWords: (m, r) => `Добавьте ещё примерно ${m} слов (рекомендуемый объём: ${r}).`,
    addPhrases: (p) => `Попробуйте также использовать фразы: ${p}.`,
    startCapital: 'Начните первое предложение с заглавной буквы.',
    endPunctuation: 'Поставьте в конце текста точку (.), восклицательный (!) или вопросительный (?) знак.',
    splitSentences: 'Разделите текст хотя бы на 2–3 отдельных предложения.',
    greatWork: 'Отличная работа! Объём, ключевые фразы и пунктуация в порядке. Сравните с образцом ответа.',
  },
  en: {
    expandWords: (m, r) => `Add about ${m} more words (recommended length: ${r}).`,
    addPhrases: (p) => `Try including these suggested phrases as well: ${p}.`,
    startCapital: 'Start the first sentence with a capital letter.',
    endPunctuation: 'End the text with a period (.), exclamation mark (!), or question mark (?).',
    splitSentences: 'Split your thoughts into at least 2–3 separate sentences.',
    greatWork: 'Great job! Length, key phrases, and punctuation look solid. Compare your draft with the model answer.',
  },
  tg: {
    expandWords: (m, r) => `Матнро боз тақрибан ${m} калима васеъ кунед (ҳаҷми тавсияшаванда: ${r}).`,
    addPhrases: (p) => `Кӯшиш кунед ибораҳои зеринро низ истифода баред: ${p}.`,
    startCapital: 'Ҷумлаи аввалро бо ҳарфи калон оғоз кунед.',
    endPunctuation: 'Дар охири матн нуқта (.), аломати хитоб (!) ё савол (?) гузоред.',
    splitSentences: 'Фикрҳоятонро ҳадди ақал ба 2–3 ҷумлаи алоҳида тақсим кунед.',
    greatWork: 'Кори аъло! Ҳаҷм, ибораҳои калидӣ ва аломатҳои китобат хуб аст. Бо ҷавоби намунавӣ муқоиса кунед.',
  },
  kaa: {
    expandWords: (m, r) => `Tekstti jáne ${m} sózge keńeytiń (usınılǵan kólem: ${r}).`,
    addPhrases: (p) => `Tómendegi usınılǵan sóz dizbeklerin de qosıwǵa háreket etiń: ${p}.`,
    startCapital: 'Birinshi gápti bas hárip penen baslań.',
    endPunctuation: 'Tekst sońına noqat (.), úndew (!) yamasa soraw (?) belgisin qoyıń.',
    splitSentences: 'Pikirlerińizdi keminde 2–3 bólek gápke bólip jazıń.',
    greatWork: 'Ajaǵayıp jumıs! Kólem, gilt iboralar hám tınısh belgileri júdá jaqsı. Úlgi juwap penen salıstırıp kóriń.',
  },
  kk: {
    expandWords: (m, r) => `Мәтінді тағы ${m} сөзге кеңейтіңіз (ұсынылатын көлем: ${r}).`,
    addPhrases: (p) => `Мына ұсынылған тіркестерді де қосуға тырысыңыз: ${p}.`,
    startCapital: 'Бірінші сөйлемді бас әріппен бастаңыз.',
    endPunctuation: 'Мәтін соңына нүкте (.), леп (!) немесе сұрақ (?) белгісін қойыңыз.',
    splitSentences: 'Ойыңызды кемінде 2–3 бөлек сөйлемге бөліп жазыңыз.',
    greatWork: 'Керемет жұмыс! Көлем, негізгі тіркестер және тыныс белгілері тамаша. Үлгі жауаппен салыстырыңыз.',
  },
  az: {
    expandWords: (m, r) => `Mətni daha ${m} söz genişləndirin (tövsiyə edilən həcm: ${r}).`,
    addPhrases: (p) => `Aşağıdakı tövsiyə olunan ifadələri də əlavə etməyə çalışın: ${p}.`,
    startCapital: 'İlk cümləni böyük hərflə başlayın.',
    endPunctuation: 'Mətnin sonuna nöqtə (.), nida (!) və ya sual (?) işarəsi qoyun.',
    splitSentences: 'Fikirlərinizi ən azı 2–3 ayrı cümləyə bölün.',
    greatWork: 'Əla iş! Həcm, açar ifadələr və durğu işarələri mükəmməldir. Nümunə cavabla müqayisə edin.',
  },
  tr: {
    expandWords: (m, r) => `Metni yaklaşık ${m} kelime daha genişletin (önerilen uzunluk: ${r}).`,
    addPhrases: (p) => `Şu önerilen ifadeleri de kullanmaya çalışın: ${p}.`,
    startCapital: 'İlk cümleye büyük harfle başlayın.',
    endPunctuation: 'Metnin sonuna nokta (.), ünlem (!) veya soru (?) işareti koyun.',
    splitSentences: 'Düşüncelerinizi en az 2–3 ayrı cümle halinde yazın.',
    greatWork: 'Harika iş! Uzunluk, anahtar ifadeler ve noktalama çok iyi. Şimdi örnek cevapla karşılaştırın.',
  },
};

export const SPEAKING_FEEDBACK_I18N: Record<QuizLang, SpeakingFeedbackStrings> = {
  uz: {
    excellent: 'Aʼlo talaffuz! Soʻzlar juda aniq va ravon chiqdi.',
    good: 'Yaxshi natija! Qizil bilan belgilangan soʻzlarni yana bir bor tinglab takrorlang.',
    okay: 'Boshlanishi yaxshi. Avval 0.85x Sekin tezlikda tinglab, soʻngra qaytadan urinib koʻring.',
    retry: 'Audioni diqqat bilan tinglab, mikrofonga yaqinroq va aniqroq talaffuz qiling.',
  },
  ru: {
    excellent: 'Отличное произношение! Слова прозвучали чётко и свободно.',
    good: 'Хороший результат! Послушайте и повторите слова, отмеченные красным.',
    okay: 'Хорошее начало. Послушайте аудио в замедленном темпе (0.85x) и попробуйте снова.',
    retry: 'Внимательно прослушайте запись и произнесите слова чётче и ближе к микрофону.',
  },
  en: {
    excellent: 'Excellent pronunciation! Your words came out clear and fluent.',
    good: 'Good result! Listen again and repeat the words highlighted in red.',
    okay: 'Good start. Listen at 0.85x slow speed first, then try again.',
    retry: 'Listen carefully to the audio and speak more clearly closer to the microphone.',
  },
  tg: {
    excellent: 'Талаффузи аъло! Калимаҳо хеле равшан ва равон садо доданд.',
    good: 'Натиҷаи хуб! Калимаҳои бо сурх ишорашударо боз як бор гӯш карда такрор кунед.',
    okay: 'Оғози хуб. Аввал бо суръати 0.85x гӯш кунед ва сипас дубора кӯшиш намоед.',
    retry: 'Аудиоро бо диққат гӯш карда, ба микрофон наздиктар ва равшантар талаффуз кунед.',
  },
  kaa: {
    excellent: 'Ajaǵayıp aytılıw! Sózler júdá anıq hám erkin shıqtı.',
    good: 'Jaqsı nátiyje! Qızıl menen belgilengen sózlerdi jáne bir ret tıńlap qaytalaw kerek.',
    okay: 'Baslanıwı jaqsı. Aldı menen 0.85x ásten tezlikte tıńlap, keyin qayta urınıp kóriń.',
    retry: 'Audionı ıqlas penen tıńlap, mikrofonǵa jaqınıraq hám anıǵıraq aytıń.',
  },
  kk: {
    excellent: 'Тамаша айтылым! Сөздер өте анық әрі жатық шықты.',
    good: 'Жақсы нәтиже! Қызылмен белгіленген сөздерді қайта тыңдап айтыңыз.',
    okay: 'Жақсы бастама. Алдымен 0.85x баяу жылдамдықпен тыңдап, қайта көріңіз.',
    retry: 'Аудионы мұқият тыңдап, микрофонға жақынырақ және анығырақ сөйлеңіз.',
  },
  az: {
    excellent: 'Əla tələffüz! Sözlər çox aydın və səlis səsləndi.',
    good: 'Yaxşı nəticə! Qırmızı ilə işarələnmiş sözləri yenidən dinləyib təkrarlayın.',
    okay: 'Yaxşı başlanğıc. Əvvəlcə 0.85x yavaş sürətlə dinləyin və yenidən cəhd edin.',
    retry: 'Audionu diqqətlə dinləyib mikrofona yaxın və daha aydın tələffüz edin.',
  },
  tr: {
    excellent: 'Harika telaffuz! Kelimeler çok net ve akıcı çıktı.',
    good: 'Güzel sonuç! Kırmızı işaretlenen kelimeleri tekrar dinleyip söyleyin.',
    okay: 'İyi bir başlangıç. Önce 0.85x yavaş hızda dinleyip yeniden deneyin.',
    retry: 'Kaydı dikkatlice dinleyip mikrofona daha yakın ve net konuşun.',
  },
};

export const ROLEPLAY_FEEDBACK_I18N: Record<QuizLang, RoleplayFeedbackStrings> = {
  uz: {
    greetingTip: 'Salomlashishga “Merhaba”, “Hoş buldum” yoki “Teşekkür ederim” kabi muloyim ibora bilan boshlang.',
    yesNoTip: 'Savol “ha/yoʻq” shaklida berilgan — javobni “Evet, ...” yoki “Hayır, ...” deb boshlash tabiiyroq eshitiladi.',
    nameTip: 'Ismingizni aytish uchun “Benim adım ...” qolipidan foydalaning.',
    originTip: 'Qayerdan kelganingizni bildirish uchun “...-den / -ten geliyorum” yoki “...lıyım” qoʻshimchasini ishlating.',
    reasonTip: 'Sababini tushuntirish uchun “çünkü” yoki “... için” bogʻlovchisini qoʻshing.',
    startCapital: 'Gapni katta harf bilan boshlang.',
    endPunctuation: 'Gap oxiriga mos tinish belgisi (., ! yoki ?) qoʻying.',
    turkishLetters: (h) => `Turkcha harflarga eʼtibor bering: ${h}.`,
    expandAnswer: (n) => `Javobni biroz kengaytiring: ushbu daraja uchun kamida ${n} soʻzdan iborat toʻliq gap aytish tavsiya etiladi.`,
    useKeywords: 'Javobingizda mavzuga oid kalit soʻzlardan foydalaning — quyidagi namuna javobni tinglab, shunga yaqin tuzib koʻring.',
    greatLabel: 'Aʼlo javob!',
    greatFeedback: 'Javobingiz savolga toʻliq mos, mazmunli va tabiiy turkcha tuzilgan. Shu ruhda davom eting!',
    greatTip: 'Yanada ravon boʻlish uchun quyidagi namuna javobni tinglab, ohang va urgʻuni solishtiring.',
    goodLabel: 'Yaxshi javob!',
    goodFeedback: 'Suhbatdosh savoliga tushunarli va mos javob berdingiz. Kichik yaxshilashlar bilan yanada tabiiy eshitiladi.',
    okLabel: 'Yana biroz boyitish mumkin',
    okFeedback: 'Fikringiz toʻgʻri yoʻnalishda, lekin gapni biroz toʻliqroq va mavzuga oid soʻzlar bilan boyitish tavsiya etiladi.',
    retryLabel: 'Qayta urinib koʻring',
    retryFeedback: 'Savolni yana bir bor tinglab, turkcha toʻliq gap bilan javob berishga harakat qiling.',
  },
  ru: {
    greetingTip: 'Начните с вежливой фразы: «Merhaba», «Hoş buldum» или «Teşekkür ederim».',
    yesNoTip: 'Это вопрос «да/нет» — естественнее начать ответ с «Evet, ...» или «Hayır, ...».',
    nameTip: 'Чтобы представиться, используйте шаблон «Benim adım ...».',
    originTip: 'Чтобы сказать, откуда вы, используйте «...-den / -ten geliyorum» или «...lıyım».',
    reasonTip: 'Чтобы объяснить причину, добавьте «çünkü» или «... için».',
    startCapital: 'Начните предложение с заглавной буквы.',
    endPunctuation: 'Поставьте в конце предложения знак препинания (., ! или ?).',
    turkishLetters: (h) => `Обратите внимание на турецкие буквы: ${h}.`,
    expandAnswer: (n) => `Сделайте ответ полнее: для этого уровня желательно минимум ${n} слов.`,
    useKeywords: 'Используйте ключевые слова темы — послушайте образец ниже.',
    greatLabel: 'Отличный ответ!',
    greatFeedback: 'Ответ полностью соответствует вопросу, звучит естественно и грамотно. Так держать!',
    greatTip: 'Послушайте образец ниже и сравните интонацию и ударение.',
    goodLabel: 'Хороший ответ!',
    goodFeedback: 'Вы понятно ответили собеседнику. Небольшие правки сделают фразу ещё естественнее.',
    okLabel: 'Можно дополнить',
    okFeedback: 'Мысль правильная, но лучше ответить более полным предложением с тематической лексикой.',
    retryLabel: 'Попробуйте ещё раз',
    retryFeedback: 'Прослушайте вопрос ещё раз и ответьте полным предложением по-турецки.',
  },
  en: {
    greetingTip: 'Open politely with “Merhaba”, “Hoş buldum”, or “Teşekkür ederim”.',
    yesNoTip: 'This is a yes/no question — starting with “Evet, ...” or “Hayır, ...” sounds most natural.',
    nameTip: 'Use the pattern “Benim adım ...” to give your name.',
    originTip: 'Use “...-den / -ten geliyorum” or “...lıyım” to state where you are from.',
    reasonTip: 'Add “çünkü” or “... için” to explain the reason.',
    startCapital: 'Start your sentence with a capital letter.',
    endPunctuation: 'End the sentence with proper punctuation (., !, or ?).',
    turkishLetters: (h) => `Watch Turkish letters: ${h}.`,
    expandAnswer: (n) => `Expand your reply: aim for at least ${n} words at this level.`,
    useKeywords: 'Include key topic words — listen to the model reply below for inspiration.',
    greatLabel: 'Excellent reply!',
    greatFeedback: 'Your response fits the question naturally and clearly. Keep it up!',
    greatTip: 'Listen to the sample reply below to compare rhythm and intonation.',
    goodLabel: 'Good reply!',
    goodFeedback: 'Clear and appropriate answer. A few small tweaks will make it sound even more natural.',
    okLabel: 'Could be richer',
    okFeedback: 'Good direction, but try making a fuller sentence with more topic vocabulary.',
    retryLabel: 'Try again',
    retryFeedback: 'Listen to the prompt again and respond with a complete Turkish sentence.',
  },
  tg: {
    greetingTip: 'Бо ибораи хушмуомила оғоз кунед: «Merhaba», «Hoş buldum» ё «Teşekkür ederim».',
    yesNoTip: 'Ин саволи «ҳа/не» аст — оғоз кардан бо «Evet, ...» ё «Hayır, ...» табиӣтар садо медиҳад.',
    nameTip: 'Барои гуфтани ном қолиби «Benim adım ...»-ро истифода баред.',
    originTip: 'Барои гуфтани зодгоҳ «...-den / -ten geliyorum» ё «...lıyım»-ро ба кор баред.',
    reasonTip: 'Барои фаҳмондани сабаб «çünkü» ё «... için» илова кунед.',
    startCapital: 'Ҷумларо бо ҳарфи калон оғоз кунед.',
    endPunctuation: 'Дар охири ҷумла аломати китобат (., ! ё ?) гузоред.',
    turkishLetters: (h) => `Ба ҳарфҳои туркӣ диққат диҳед: ${h}.`,
    expandAnswer: (n) => `Ҷавобро васеътар кунед: барои ин сатҳ ҳадди ақал ${n} калима тавсия мешавад.`,
    useKeywords: 'Аз калимаҳои калидии мавзӯъ истифода баред — намунаи зеринро гӯш кунед.',
    greatLabel: 'Ҷавоби аъло!',
    greatFeedback: 'Ҷавоби шумо ба савол пурра мувофиқ ва табиӣ аст. Ҳамин тавр давом диҳед!',
    greatTip: 'Барои равонтар шудан ҷавоби намунавиро гӯш карда, оҳангро муқоиса намоед.',
    goodLabel: 'Ҷавоби хуб!',
    goodFeedback: 'Ба савол равшан ва мувофиқ ҷавоб додед. Бо каме такмил боз ҳам табиӣтар мешавад.',
    okLabel: 'Боз каме бойтар кардан мумкин',
    okFeedback: 'Самти фикратон дуруст аст, аммо ҷумларо пурратар кунед.',
    retryLabel: 'Дубора кӯшиш кунед',
    retryFeedback: 'Саволро боз як бор гӯш карда, бо ҷумлаи пурраи туркӣ ҷавоб диҳед.',
  },
  kaa: {
    greetingTip: 'Sálemlesiwge «Merhaba», «Hoş buldum» yamasa «Teşekkür ederim» kabi ádepli ibora menen baslań.',
    yesNoTip: 'Soraw «awa/yaq» formasında — juwaptı «Evet, ...» yamasa «Hayır, ...» dep baslaǵan jaqsıraq.',
    nameTip: 'Atıńızdı aytıw ushın «Benim adım ...» qálipin qollanıń.',
    originTip: 'Qayerden kelgenińizdi bildiriw ushın «...-den / -ten geliyorum» yamasa «...lıyım» qosıń.',
    reasonTip: 'Sebebin túsindiriw ushın «çünkü» yamasa «... için» jalǵawshısın qosıń.',
    startCapital: 'Gápti bas hárip penen baslań.',
    endPunctuation: 'Gáp sońına sáykes tınısh belgisın (., ! yamasa ?) qoyıń.',
    turkishLetters: (h) => `Túrksha háriplerge itibar beriń: ${h}.`,
    expandAnswer: (n) => `Juwaptı azǵana keńeytiń: bul dáreje ushın keminde ${n} sózden ibarat tolıq gáp aytıń.`,
    useKeywords: 'Juwabıńızda temaǵa tiyisli gilt sózlerden paydalanıń — úlgi juwaptı tıńlap kóriń.',
    greatLabel: 'Ajaǵayıp juwap!',
    greatFeedback: 'Juwabıńız sorawǵa tolıq sáykes hám tabiyǵıy túrksha dúzilgen. Solay dawam etiń!',
    greatTip: 'Jáne de erkin bolıw ushın úlgi juwaptı tıńlap, ırǵaqtı salıstırıń.',
    goodLabel: 'Jaqsı juwap!',
    goodFeedback: 'Sorawǵa túsinikli hám sáykes juwap berdińiz. Kishi jaqsılanıwlar menen jáne de tabiyǵıy esitiledi.',
    okLabel: 'Jáne azǵana bayıtıw múmkin',
    okFeedback: 'Pikirińiz durıs baǵdarda, biraq gápti tolıǵıraq dúziw usınıladı.',
    retryLabel: 'Qayta urınıp kóriń',
    retryFeedback: 'Sorawdı jáne bir ret tıńlap, túrksha tolıq gáp penen juwap beriń.',
  },
  kk: {
    greetingTip: 'Сәлемдесуге «Merhaba», «Hoş buldum» немесе «Teşekkür ederim» сияқты сыпайы сөздермен бастаңыз.',
    yesNoTip: 'Бұл «иә/жоқ» сұрағы — жауапты «Evet, ...» немесе «Hayır, ...» деп бастаған табиғи естіледі.',
    nameTip: 'Атыңызды айту үшін «Benim adım ...» үлгісін пайдаланыңыз.',
    originTip: 'Қайдан келгеніңізді айту үшін «...-den / -ten geliyorum» немесе «...lıyım» қолданыңыз.',
    reasonTip: 'Себебін түсіндіру үшін «çünkü» немесе «... için» қосыңыз.',
    startCapital: 'Сөйлемді бас әріппен бастаңыз.',
    endPunctuation: 'Сөйлем соңына тыныс белгісін (., ! немесе ?) қойыңыз.',
    turkishLetters: (h) => `Түрік әріптеріне назар аударыңыз: ${h}.`,
    expandAnswer: (n) => `Жауапты кеңейтіңіз: бұл деңгей үшін кемінде ${n} сөзден тұратын толық сөйлем айтыңыз.`,
    useKeywords: 'Жауабыңызда тақырыптық кілт сөздерді қолданыңыз — төмендегі үлгіні тыңдаңыз.',
    greatLabel: 'Тамаша жауап!',
    greatFeedback: 'Жауабыңыз сұраққа толық сай, табиғи түрікше құрылған. Осылай жалғастырыңыз!',
    greatTip: 'Әрі қарай жетілу үшін төмендегі үлгі жауапты тыңдап, екпінін салыстырыңыз.',
    goodLabel: 'Жақсы жауап!',
    goodFeedback: 'Сұраққа түсінікті әрі орынды жауап бердіңіз. Аздаған түзетумен бұдан да табиғи естіледі.',
    okLabel: 'Толықтыруға болады',
    okFeedback: 'Бағытыңыз дұрыс, бірақ сөйлемді тақырыптық сөздермен байыта түсіңіз.',
    retryLabel: 'Қайта көріңіз',
    retryFeedback: 'Сұрақты тағы бір тыңдап, түрікше толық сөйлеммен жауап беріңіз.',
  },
  az: {
    greetingTip: '«Merhaba», «Hoş buldum» və ya «Teşekkür ederim» kimi nəzakətli ifadə ilə başlayın.',
    yesNoTip: 'Bu «bəli/xeyr» sualıdır — cavabı «Evet, ...» və ya «Hayır, ...» ilə başlamaq daha təbii səslənir.',
    nameTip: 'Adınızı demək üçün «Benim adım ...» qəlibindən istifadə edin.',
    originTip: 'Haradan gəldiyinizi bildirmək üçün «...-den / -ten geliyorum» və ya «...lıyım» işlədin.',
    reasonTip: 'Səbəbi izah etmək üçün «çünkü» və ya «... için» əlavə edin.',
    startCapital: 'Cümləyə böyük hərflə başlayın.',
    endPunctuation: 'Cümlənin sonuna uyğun durğu işarəsi (., ! və ya ?) qoyun.',
    turkishLetters: (h) => `Türk hərflərinə diqqət edin: ${h}.`,
    expandAnswer: (n) => `Cavabı biraz genişləndirin: bu səviyyə üçün ən azı ${n} sözlük tam cümlə tövsiyə olunur.`,
    useKeywords: 'Cavabda mövzuya aid açar sözlərdən istifadə edin — aşağıdakı nümunəni dinləyin.',
    greatLabel: 'Əla cavab!',
    greatFeedback: 'Cavabınız suala tam uyğun, mənalı və təbii türkcə qurulub. Belə davam edin!',
    greatTip: 'Daha səlis olmaq üçün nümunə cavabı dinləyib vurğu və intonasiyanı müqayisə edin.',
    goodLabel: 'Yaxşı cavab!',
    goodFeedback: 'Suala aydın və uyğun cavab verdiniz. Kiçik düzəlişlərlə daha da təbii səslənəcək.',
    okLabel: 'Bir az daha zənginləşdirmək olar',
    okFeedback: 'Fikriniz doğru istiqamətdədir, amma cümləni daha dolğun qurmaq tövsiyə edilir.',
    retryLabel: 'Yenidən cəhd edin',
    retryFeedback: 'Sualı yenidən dinləyib türkcə tam cümlə ilə cavab verməyə çalışın.',
  },
  tr: {
    greetingTip: '“Merhaba”, “Hoş buldum” veya “Teşekkür ederim” gibi nazik bir ifadeyle başlayın.',
    yesNoTip: 'Bu bir evet/hayır sorusu — cevaba “Evet, ...” veya “Hayır, ...” diye başlamak daha doğal olur.',
    nameTip: 'Adınızı söylemek için “Benim adım ...” kalıbını kullanın.',
    originTip: 'Nereli olduğunuzu belirtmek için “...-den / -ten geliyorum” veya “...lıyım” ekini kullanın.',
    reasonTip: 'Sebep açıklamak için “çünkü” veya “... için” bağlacını ekleyin.',
    startCapital: 'Cümleye büyük harfle başlayın.',
    endPunctuation: 'Cümlenin sonuna uygun noktalama işareti (., ! veya ?) koyun.',
    turkishLetters: (h) => `Türkçe harflere dikkat edin: ${h}.`,
    expandAnswer: (n) => `Cevabı biraz geliştirin: bu seviye için en az ${n} kelimelik tam cümle önerilir.`,
    useKeywords: 'Cevabınızda konuya uygun anahtar kelimeler kullanın — aşağıdaki örnek cevabı dinleyin.',
    greatLabel: 'Harika cevap!',
    greatFeedback: 'Cevabınız soruya tam uyumlu, anlamlı ve doğal bir Türkçeyle kurulmuş. Böyle devam edin!',
    greatTip: 'Daha akıcı olmak için aşağıdaki örnek cevabı dinleyip vurgu ve tonlamayı karşılaştırın.',
    goodLabel: 'İyi cevap!',
    goodFeedback: 'Soruya anlaşılır ve uygun cevap verdiniz. Küçük iyileştirmelerle daha da doğal duyulacak.',
    okLabel: 'Biraz daha zenginleştirilebilir',
    okFeedback: 'Düşünceniz doğru yönde ancak cümleyi daha dolu ve konu kelimeleriyle kurmanız önerilir.',
    retryLabel: 'Tekrar deneyin',
    retryFeedback: 'Soruyu tekrar dinleyip Türkçe tam bir cümleyle cevap vermeye çalışın.',
  },
};

export const SERVER_ERROR_I18N: Record<QuizLang, ServerErrorStrings> = {
  uz: {
    translateBusy: 'Tarjima xizmati hozir band. Bir ozdan keyin qayta urinib koʻring.',
    translateMissingKey: 'Darsni avtomatik tarjima qilish uchun server kaliti sozlanmagan.',
    translateFailed: 'Darsni tarjima qilishda xatolik yuz berdi.',
    taskTranslateFailed: 'Topshiriqlarni tarjima qilishda xatolik yuz berdi.',
  },
  ru: {
    translateBusy: 'Сервис перевода сейчас занят. Попробуйте ещё раз чуть позже.',
    translateMissingKey: 'Ключ сервиса перевода не настроен на сервере.',
    translateFailed: 'Не удалось перевести урок.',
    taskTranslateFailed: 'Не удалось перевести задания урока.',
  },
  en: {
    translateBusy: 'The translation service is currently busy. Please try again shortly.',
    translateMissingKey: 'The server translation key is not configured.',
    translateFailed: 'Failed to translate the lesson.',
    taskTranslateFailed: 'Failed to translate the lesson tasks.',
  },
  tg: {
    translateBusy: 'Хизмати тарҷума ҳоло банд аст. Лутфан баъдтар дубора кӯшиш кунед.',
    translateMissingKey: 'Калиди сервери тарҷума танзим нашудааст.',
    translateFailed: 'Ҳангоми тарҷумаи дарс хатогӣ рух дод.',
    taskTranslateFailed: 'Ҳангоми тарҷумаи супоришҳо хатогӣ рух дод.',
  },
  kaa: {
    translateBusy: 'Awdarma xızmeti házir bánt. Birazdan keyin qayta urınıp kóriń.',
    translateMissingKey: 'Server awdarma gilti sazlanbaǵan.',
    translateFailed: 'Sabaqtı awdarıwda qátelik júz berdi.',
    taskTranslateFailed: 'Tapsırmalardı awdarıwda qátelik júz berdi.',
  },
  kk: {
    translateBusy: 'Аударма қызметі қазір бос емес. Сәлден соң қайталап көріңіз.',
    translateMissingKey: 'Сервердегі аударма кілті бапталмаған.',
    translateFailed: 'Сабақты аудару кезінде қате кетті.',
    taskTranslateFailed: 'Тапсырмаларды аудару кезінде қате кетті.',
  },
  az: {
    translateBusy: 'Tərcümə xidməti hazırda məşğuldur. Bir az sonra yenidən cəhd edin.',
    translateMissingKey: 'Server tərcümə açarı qurulmayıb.',
    translateFailed: 'Dərsi tərcümə edərkən xəta baş verdi.',
    taskTranslateFailed: 'Tapşırıqları tərcümə edərkən xəta baş verdi.',
  },
  tr: {
    translateBusy: 'Çeviri hizmeti şu anda yoğun. Lütfen biraz sonra tekrar deneyin.',
    translateMissingKey: 'Sunucu çeviri anahtarı yapılandırılmamış.',
    translateFailed: 'Ders çevrilirken bir hata oluştu.',
    taskTranslateFailed: 'Görevler çevrilirken bir hata oluştu.',
  },
};
