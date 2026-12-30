import type { LanguageId } from '../i18n';
type NonUzLang = Exclude<LanguageId, 'uz'>;
export type GrammarExI18nTuple = [string, string] | [string, string, Record<string, string>];
export const EXAM_GRAMMAR_EX_I18N: Record<string, Record<NonUzLang, GrammarExI18nTuple>> = {
  "a1-ex-g-1-1": {
    "en": [
      "How is the Turkish letter “ç” pronounced?",
      "The Turkish letter “ç” is pronounced “ch” (e.g., çay = tea)."
    ],
    "ru": [
      "Как читается турецкая буква «ç»?",
      "Турецкая буква «ç» даёт звук «ч» (например: çay = чай)."
    ],
    "kk": [
      "Түрік тілінде «ç» әрпі қалай оқылады?",
      "«ç» әрпі «ч» дыбысын береді (мысалы: çay = шай)."
    ],
    "kaa": [
      "Túrksha «ç» háribi qalay oqıladı?",
      "«ç» háribi «ch» sesin beredi (mısalı: çay = shay)."
    ],
    "tr": [
      "Türkçede “ç” harfi nasıl okunur?",
      "“ç” harfi “ch” sesini verir (örnek: çay)."
    ],
    "az": [
      "Türk dilində «ç» hərfi necə oxunur?",
      "«ç» hərfi «ç» səsini verir (məsələn: çay = çay)."
    ],
    "tg": [
      "Ҳарфи туркии «ç» чӣ гуна хонда мешавад?",
      "Ҳарфи «ç» садои «ч»-ро медиҳад (масалан: çay = чой)."
    ]
  },
  "a1-ex-g-1-2": {
    "en": [
      "Fill in the blank: “___, nasılsınız?” (Hello)",
      "The general Turkish greeting is “Merhaba”."
    ],
    "ru": [
      "Заполните пропуск: «___, nasılsınız?» (Здравствуйте)",
      "Универсальное приветствие по-турецки — «Merhaba»."
    ],
    "kk": [
      "Бос орынды толтырыңыз: «___, nasılsınız?» (Сәлем)",
      "Жалпы сәлемдесу сөзі — «Merhaba»."
    ],
    "kaa": [
      "Bos orındı toltırıń: «___, nasılsınız?» (Sálem)",
      "Ulıwma sálemlesiw sózi — «Merhaba»."
    ],
    "tr": [
      "Boşluğu doldurun: “___, nasılsınız?”",
      "Genel selamlama ifadesi “Merhaba”dır."
    ],
    "az": [
      "Boşluğu doldurun: «___, nasılsınız?» (Salam)",
      "Ümumi salamlaşma sözü — «Merhaba»."
    ],
    "tg": [
      "Ҷойи холиро пур кунед: «___, nasılsınız?» (Салом)",
      "Калимаи умумии саломдиҳӣ — «Merhaba»."
    ]
  },
  "a1-ex-g-2-1": {
    "en": [
      "What is the plural form of “defter”?",
      "Since “e” is a front vowel, the suffix “-ler” is added."
    ],
    "ru": [
      "Какая форма множественного числа у слова «defter»?",
      "Поскольку «e» — гласная переднего ряда, добавляется «-ler»."
    ],
    "kk": [
      "«defter» сөзінің көптік түрі қайсы?",
      "«e» жіңішке дауысты болғандықтан «-ler» жалғанады."
    ],
    "kaa": [
      "«defter» sóziniń kóplik forması qaysı?",
      "«e» jińishke dawıslı bolǵanı ushın «-ler» qosıladı."
    ],
    "tr": [
      "“defter” kelimesinin çoğul hali hangisidir?",
      "“e” ince ünlü olduğu için “-ler” eki getirilir."
    ],
    "az": [
      "«defter» sözünün cəm forması hansıdır?",
      "«e» incə sait olduğu üçün «-ler» artırılır."
    ],
    "tg": [
      "Шакли ҷамъи калимаи «defter» кадом аст?",
      "Азбаски «e» садоноки пеш аст, «-ler» илова мешавад."
    ]
  },
  "a1-ex-g-2-2": {
    "en": [
      "Write the plural form of “okul”:",
      "Since “u” is a back vowel, the suffix “-lar” is added."
    ],
    "ru": [
      "Напишите форму множественного числа слова «okul»:",
      "Поскольку «u» — гласная заднего ряда, добавляется «-lar»."
    ],
    "kk": [
      "«okul» сөзінің көптік түрін жазыңыз:",
      "«u» жуан дауысты болғандықтан «-lar» жалғанады."
    ],
    "kaa": [
      "«okul» sóziniń kóplik formasın jazıń:",
      "«u» juwan dawıslı bolǵanı ushın «-lar» qosıladı."
    ],
    "tr": [
      "“okul” kelimesinin çoğul halini yazın:",
      "“u” kalın ünlü olduğu için “-lar” eki getirilir."
    ],
    "az": [
      "«okul» sözünün cəm formasını yazın:",
      "«u» qalın sait olduğu üçün «-lar» artırılır."
    ],
    "tg": [
      "Шакли ҷамъи калимаи «okul»-ро нависед:",
      "Азбаски «u» садоноки қафо аст, «-lar» илова мешавад."
    ]
  },
  "a1-ex-g-3-1": {
    "en": [
      "Choose the sentence “We are ready” (hazır):",
      "Since “ı” is a back vowel, the suffix “-ız” is added."
    ],
    "ru": [
      "Выберите предложение «Мы готовы» (hazır):",
      "Поскольку «ı» — твёрдая гласная, добавляется «-ız»."
    ],
    "kk": [
      "«Біз дайынбыз» (hazır) сөйлемін таңдаңыз:",
      "«ı» жуан дауысты болғандықтан «-ız» жалғанады."
    ],
    "kaa": [
      "«Biz tayarmız» (hazır) gápin tańlań:",
      "«ı» juwan dawıslı bolǵanı ushın «-ız» qosıladı."
    ],
    "tr": [
      "“hazır” ile “biz” öznesine uygun cümleyi seçin:",
      "“ı” kalın ünlü olduğu için “-ız” eki getirilir."
    ],
    "az": [
      "«Biz hazırıq» (hazır) cümləsini seçin:",
      "«ı» qalın sait olduğu üçün «-ız» artırılır."
    ],
    "tg": [
      "Ҷумлаи «Мо тайёрем» (hazır)-ро интихоб кунед:",
      "Азбаски «ı» садоноки ғафс аст, «-ız» илова мешавад."
    ]
  },
  "a1-ex-g-3-2": {
    "en": [
      "Write the negative word: “Ben üzgün ___.” (I am not sad)",
      "Nominal sentences are negated with “değil”."
    ],
    "ru": [
      "Напишите отрицательное слово: «Ben üzgün ___.» (Я не грущу)",
      "Отрицание именных предложений образуется словом «değil»."
    ],
    "kk": [
      "Болымсыз сөзді жазыңыз: «Ben üzgün ___.» (Мен мұңды емеспін)",
      "Есім сөйлемдердің болымсыз түрі «değil» арқылы жасалады."
    ],
    "kaa": [
      "Bolımsız sózdi jazıń: «Ben üzgün ___.» (Men qapa emespen)",
      "Atawlı gáplerdiń bolımsız forması «değil» menen jasaladı."
    ],
    "tr": [
      "Olumsuzluk kelimesini yazın: “Ben üzgün ___.”",
      "İsim cümlelerinin olumsuz hali “değil” ile yapılır."
    ],
    "az": [
      "İnkar sözünü yazın: «Ben üzgün ___.» (Mən kədərli deyiləm)",
      "İsmi cümlələrin inkar forması «değil» ilə düzəlir."
    ],
    "tg": [
      "Калимаи инкориро нависед: «Ben üzgün ___.» (Ман хафа нестам)",
      "Шакли инкории ҷумлаҳои исмӣ бо «değil» сохта мешавад."
    ]
  },
  "a1-ex-g-4-1": {
    "en": [
      "Which number is “Otuz dört”?",
      "otuz = 30, dört = 4."
    ],
    "ru": [
      "Какое это число: «Otuz dört»?",
      "otuz = 30, dört = 4."
    ],
    "kk": [
      "«Otuz dört» қай сан?",
      "otuz = 30, dört = 4."
    ],
    "kaa": [
      "«Otuz dört» qaysı san?",
      "otuz = 30, dört = 4."
    ],
    "tr": [
      "“Otuz dört” hangi sayıdır?",
      "otuz = 30, dört = 4."
    ],
    "az": [
      "«Otuz dört» hansı rəqəmdir?",
      "otuz = 30, dört = 4."
    ],
    "tg": [
      "«Otuz dört» кадом адад аст?",
      "otuz = 30, dört = 4."
    ]
  },
  "a1-ex-g-4-2": {
    "en": [
      "Write 5:30: “Saat beş ___.”",
      "Half past the hour is expressed with “buçuk”."
    ],
    "ru": [
      "Напишите время 5:30: «Saat beş ___.»",
      "Половина часа по-турецки — «buçuk»."
    ],
    "kk": [
      "Сағат 5:30-ды жазыңыз: «Saat beş ___.»",
      "Жарты сағат «buçuk» деп айтылады."
    ],
    "kaa": [
      "Saat 5:30 dı jazıń: «Saat beş ___.»",
      "Yarım saat «buçuk» dep aytıladı."
    ],
    "tr": [
      "Saat 5:30 ifadesini tamamlayın: “Saat beş ___.”",
      "Yarım saat “buçuk” kelimesiyle söylenir."
    ],
    "az": [
      "Saat 5:30-u yazın: «Saat beş ___.»",
      "Yarım saat «buçuk» deyilir."
    ],
    "tg": [
      "Соати 5:30-ро нависед: «Saat beş ___.»",
      "Ним соат бо калимаи «buçuk» гуфта мешавад."
    ]
  },
  "a1-ex-g-5-1": {
    "en": [
      "How do you say “His/her house” (ev)?",
      "Since “ev” ends in a consonant, “-i” is added for 3rd person."
    ],
    "ru": [
      "Как сказать «Его/её дом» (ev)?",
      "Слово «ev» оканчивается на согласную, поэтому в 3-м лице добавляется «-i»."
    ],
    "kk": [
      "«Оның үйі» (ev) қалай болады?",
      "«ev» дауыссызға аяқталғандықтан III жақта «-i» жалғанады."
    ],
    "kaa": [
      "«Onıń úyi» (ev) qalay boladı?",
      "«ev» dawıssız benen pitkeni ushın «-i» qosıladı."
    ],
    "tr": [
      "“ev” kelimesinin 3. tekil iyelik hali hangisidir?",
      "“ev” ünsüzle bittiği için 3. şahısta “-i” eki getirilir."
    ],
    "az": [
      "«Onun evi» (ev) necə olur?",
      "«ev» samitlə bitdiyi üçün III şəxsdə «-i» artırılır."
    ],
    "tg": [
      "«Хонаи ӯ» (ev) чӣ гуна мешавад?",
      "«ev» бо ҳамсадо тамом мешавад, бинобар ин «-i» илова мешавад."
    ]
  },
  "a1-ex-g-5-2": {
    "en": [
      "Complete the phrase “My older sister”:",
      "older sister = abla, benim ablam."
    ],
    "ru": [
      "Дополните фразу «Моя старшая сестра»:",
      "старшая сестра = abla, benim ablam."
    ],
    "kk": [
      "«Менің әпкем» тіркесін толықтырыңыз:",
      "әпке = abla, benim ablam."
    ],
    "kaa": [
      "«Meniń apam» iborasın toltırıń:",
      "apa = abla, benim ablam."
    ],
    "tr": [
      "“abla” kelimesinin 1. tekil iyelik halini yazın:",
      "1. tekil iyelik: benim ablam."
    ],
    "az": [
      "«Mənim bacım» (böyük bacım) ifadəsini tamamlayın:",
      "böyük bacı = abla, benim ablam."
    ],
    "tg": [
      "Ибораи «Апаам»-ро пур кунед:",
      "апа = abla, benim ablam."
    ]
  },
  "a1-ex-g-6-1": {
    "en": [
      "Which sentence means “We are drinking tea”?",
      "For “biz” (we), the ending “-uz” is added."
    ],
    "ru": [
      "Какое предложение означает «Мы пьём чай»?",
      "Для местоимения «biz» добавляется окончание «-uz»."
    ],
    "kk": [
      "«Біз шай ішіп отырмыз» сөйлемі қайсы?",
      "«Biz» жағында «-uz» жалғанады."
    ],
    "kaa": [
      "«Biz shay iship atırmız» gápi qaysı?",
      "«Biz» shaxsında «-uz» qosıladı."
    ],
    "tr": [
      "“biz” öznesiyle şimdiki zaman cümlesi hangisidir?",
      "“biz” şahsında “-uz” eki getirilir."
    ],
    "az": [
      "«Biz çay içirik» cümləsi hansıdır?",
      "«Biz» şəxsində «-uz» artırılır."
    ],
    "tg": [
      "Ҷумлаи «Мо чой менӯшем» кадом аст?",
      "Барои шахси «biz» «-uz» илова мешавад."
    ]
  },
  "a1-ex-g-6-2": {
    "en": [
      "Write the verb in present continuous (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "ru": [
      "Поставьте глагол в настоящее время (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "kk": [
      "Етістікті осы шақта жазыңыз (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "kaa": [
      "Feyildi házirgi zamanda jazıń (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "tr": [
      "Fiili şimdiki zamanda yazın (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "az": [
      "Feili indiki zamanda yazın (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ],
    "tg": [
      "Феълро дар замони ҳозира нависед (ben / gelmek):",
      "gel + iyor + um = geliyorum."
    ]
  },
  "a1-ex-g-7-1": {
    "en": [
      "Which form is correct? (sınıf + da)",
      "After the voiceless consonant “f”, “-da” becomes “-ta”."
    ],
    "ru": [
      "Какая форма правильная? (sınıf + da)",
      "После глухой согласной «f» пишется «-ta»."
    ],
    "kk": [
      "Қай түр дұрыс? (sınıf + da)",
      "«f» қатаң дауыссыз болғандықтан «-ta» жазылады."
    ],
    "kaa": [
      "Qaysı forma durıs? (sınıf + da)",
      "«f» jarańsız dawıssız bolǵanı ushın «-ta» jazıladı."
    ],
    "tr": [
      "Hangi şekil doğrudur? (sınıf + da)",
      "“f” sert ünsüzünden sonra “-ta” yazılır."
    ],
    "az": [
      "Hansı forma düzgündür? (sınıf + da)",
      "«f» kar samit olduğu üçün «-ta» yazılır."
    ],
    "tg": [
      "Кадом шакл дуруст аст? (sınıf + da)",
      "Пас аз ҳамсадои беҷаранги «f» «-ta» навишта мешавад."
    ]
  },
  "a1-ex-g-7-2": {
    "en": [
      "“There is no sugar at home”: Evde şeker ___.",
      "Non-existence is expressed with “yok”."
    ],
    "ru": [
      "«Дома нет сахара»: Evde şeker ___.",
      "Отсутствие чего-либо выражается словом «yok»."
    ],
    "kk": [
      "«Үйде қант жоқ»: Evde şeker ___.",
      "Жоқ екендігін «yok» білдіреді."
    ],
    "kaa": [
      "«Úyde qant joq»: Evde şeker ___.",
      "Bolmawın «yok» bildiredi."
    ],
    "tr": [
      "Olumsuz varlık sözcüğünü yazın: Evde şeker ___.",
      "Olmama durumu “yok” ile bildirilir."
    ],
    "az": [
      "«Evdə şəkər yoxdur»: Evde şeker ___.",
      "Yoxluq «yok» sözü ilə bildirilir."
    ],
    "tg": [
      "«Дар хона шакар нест»: Evde şeker ___.",
      "Набудан бо калимаи «yok» ифода мешавад."
    ]
  },
  "a1-ex-g-8-1": {
    "en": [
      "Choose “from the market” (pazar):",
      "The ablative suffix “-dan” is added."
    ],
    "ru": [
      "Выберите форму «с рынка / с базара» (pazar):",
      "Исходный падеж образуется суффиксом «-dan»."
    ],
    "kk": [
      "«Базардан» сөзін таңдаңыз (pazar):",
      "Шығыс септік «-dan» жалғанады."
    ],
    "kaa": [
      "«Bazardan» sózin tańlań (pazar):",
      "Shıǵıs sepligi «-dan» qosıladı."
    ],
    "tr": [
      "“pazar” kelimesinin ayrılma halini (-dan) seçin:",
      "Ayrılma hali eki “-dan”dır."
    ],
    "az": [
      "«Bazardan» sözünü seçin (pazar):",
      "Çıxışlıq hal şəkilçisi «-dan» artırılır."
    ],
    "tg": [
      "Шакли «аз бозор»-ро интихоб кунед (pazar):",
      "Падежи баромад бо «-dan» сохта мешавад."
    ]
  },
  "a1-ex-g-8-2": {
    "en": [
      "“from work”: ___ geliyorum.",
      "After the voiceless consonant “ş”, “-ten” is used."
    ],
    "ru": [
      "«с работы»: ___ geliyorum.",
      "После глухой согласной «ş» добавляется «-ten»."
    ],
    "kk": [
      "«жұмыстан»: ___ geliyorum.",
      "«ş» қатаң дауыссыз болғандықтан «-ten» жалғанады."
    ],
    "kaa": [
      "«jumıstan»: ___ geliyorum.",
      "«ş» jarańsız dawıssız bolǵanı ushın «-ten» qosıladı."
    ],
    "tr": [
      "“iş” kelimesinin ayrılma halini yazın: ___ geliyorum.",
      "“ş” sert ünsüzünden sonra “-ten” eki getirilir."
    ],
    "az": [
      "«işdən»: ___ geliyorum.",
      "«ş» kar samit olduğu üçün «-ten» artırılır."
    ],
    "tg": [
      "«аз кор»: ___ geliyorum.",
      "Пас аз ҳамсадои беҷаранги «ş» «-ten» илова мешавад."
    ]
  },
  "a1-ex-g-9-1": {
    "en": [
      "How do you say “Sunday” in Turkish?",
      "Pazar = Sunday, Pazartesi = Monday."
    ],
    "ru": [
      "Как сказать «Воскресенье» по-турецки?",
      "Pazar = воскресенье, Pazartesi = понедельник."
    ],
    "kk": [
      "«Жексенбі» түрікше не?",
      "Pazar = жексенбі, Pazartesi = дүйсенбі."
    ],
    "kaa": [
      "«Ekshembi» túrksha ne?",
      "Pazar = ekshembi, Pazartesi = dúyshembi."
    ],
    "tr": [
      "Haftanın son günü hangisidir?",
      "Pazar haftanın son günüdür; Pazartesi ise ertesi gündür."
    ],
    "az": [
      "«Bazar günü» türkcə necədir?",
      "Pazar = bazar günü, Pazartesi = bazar ertəsi."
    ],
    "tg": [
      "«Якшанбе» ба туркӣ чӣ мешавад?",
      "Pazar = якшанбе, Pazartesi = душанбе."
    ]
  },
  "a1-ex-g-9-2": {
    "en": [
      "Write “autumn / fall” in Turkish:",
      "sonbahar = autumn."
    ],
    "ru": [
      "Напишите слово «осень» по-турецки:",
      "sonbahar = осень."
    ],
    "kk": [
      "«күз» сөзін түрікше жазыңыз:",
      "sonbahar = күз."
    ],
    "kaa": [
      "«gúz» sózin túrksha jazıń:",
      "sonbahar = gúz."
    ],
    "tr": [
      "Yaz ile kış arasındaki mevsimi yazın:",
      "Yazdan sonraki mevsim “sonbahar”dır."
    ],
    "az": [
      "«payız» sözünü türkcə yazın:",
      "sonbahar = payız."
    ],
    "tg": [
      "Калимаи «тирамоҳ»-ро ба туркӣ нависед:",
      "sonbahar = тирамоҳ."
    ]
  },
  "a1-ex-g-10-1": {
    "en": [
      "Which Turkish word means “Cheap”?",
      "ucuz = cheap, pahalı = expensive."
    ],
    "ru": [
      "Как по-турецки «Дешёвый»?",
      "ucuz = дешёвый, pahalı = дорогой."
    ],
    "kk": [
      "«Арзан» сөзінің түрікше мағынасы қайсы?",
      "ucuz = арзан, pahalı = қымбат."
    ],
    "kaa": [
      "«Arzan» sóziniń túrksha mánisi qaysı?",
      "ucuz = arzan, pahalı = qımbat."
    ],
    "tr": [
      "“pahalı” kelimesinin zıt anlamlısı hangisidir?",
      "ucuz = düşük fiyatlı, pahalı = yüksek fiyatlı."
    ],
    "az": [
      "«Ucuz» sözünün türkcə qarşılığı hansıdır?",
      "ucuz = ucuz, pahalı = bahalı."
    ],
    "tg": [
      "Маънои калимаи «Арзон» ба туркӣ кадом аст?",
      "ucuz = арзон, pahalı = қимат."
    ]
  },
  "a1-ex-g-10-2": {
    "en": [
      "“The bill, please”: ___ lütfen.",
      "At a restaurant you say “Hesap lütfen”."
    ],
    "ru": [
      "«Счёт, пожалуйста»: ___ lütfen.",
      "В ресторане говорят «Hesap lütfen»."
    ],
    "kk": [
      "«Есепті беріңізші, өтінемін»: ___ lütfen.",
      "Мейрамханада «Hesap lütfen» дейді."
    ],
    "kaa": [
      "«Esaptı beriń, ótinish»: ___ lütfen.",
      "Restoranda «Hesap lütfen» delinedi."
    ],
    "tr": [
      "Restoranda ödeme isteme ifadesini tamamlayın: ___ lütfen.",
      "Restoranda “Hesap lütfen” denir."
    ],
    "az": [
      "«Hesabı gətirin, zəhmət olmasa»: ___ lütfen.",
      "Restoranda «Hesap lütfen» deyilir."
    ],
    "tg": [
      "«Ҳисобро биёред, лутфан»: ___ lütfen.",
      "Дар тарабхона «Hesap lütfen» мегӯянд."
    ]
  },
  "a2-ex-g-1-1": {
    "en": [
      "How do you say “We saw” (görmek)?",
      "For 1st person plural past tense, “-k” is added."
    ],
    "ru": [
      "Как сказать «Мы увидели» (görmek)?",
      "В 1-м лице множественного числа добавляется «-k»."
    ],
    "kk": [
      "«Біз көрдік» (görmek) қалай болады?",
      "I жақ көпшеде «-k» жалғанады."
    ],
    "kaa": [
      "«Biz kórdik» (görmek) qalay boladı?",
      "I shaxs kóplikte «-k» qosıladı."
    ],
    "tr": [
      "“görmek” fiilinin 1. çoğul geçmiş zaman hali hangisidir?",
      "1. çoğul şahısta “-k” eki getirilir."
    ],
    "az": [
      "«Biz gördük» (görmek) necə olur?",
      "I şəxs cəmdə «-k» artırılır."
    ],
    "tg": [
      "«Мо дидем» (görmek) чӣ гуна мешавад?",
      "Дар шахси I ҷамъ «-k» илова мешавад."
    ]
  },
  "a2-ex-g-1-2": {
    "en": [
      "Write in past tense (ben / almak):",
      "al + dı + m = aldım."
    ],
    "ru": [
      "Поставьте в прошедшее время (ben / almak):",
      "al + dı + m = aldım."
    ],
    "kk": [
      "Өткен шақта жазыңыз (ben / almak):",
      "al + dı + m = aldım."
    ],
    "kaa": [
      "Ótken zamanda jazıń (ben / almak):",
      "al + dı + m = aldım."
    ],
    "tr": [
      "Geçmiş zamanda yazın (ben / almak):",
      "al + dı + m = aldım."
    ],
    "az": [
      "Keçmiş zamanda yazın (ben / almak):",
      "al + dı + m = aldım."
    ],
    "tg": [
      "Дар замони гузашта нависед (ben / almak):",
      "al + dı + m = aldım."
    ]
  },
  "a2-ex-g-2-1": {
    "en": [
      "“I will write” (yazmak) in future tense:",
      "The letter “k” softens to “ğ” before a vowel."
    ],
    "ru": [
      "«Я напишу» (yazmak) в будущем времени:",
      "Буква «k» перед гласной переходит в «ğ»."
    ],
    "kk": [
      "«Мен жазамын» (yazmak) келер шақта:",
      "«k» әрпі дауыстыдан бұрын «ğ»-ға айналады."
    ],
    "kaa": [
      "«Men jazaman» (yazmak) keler zamanda:",
      "«k» háribi dawıslıdan aldın «ğ» ǵa ózgeredi."
    ],
    "tr": [
      "“yazmak” fiilinin 1. tekil gelecek zaman hali:",
      "“k” harfi ünlüden önce “ğ”ye yumuşar."
    ],
    "az": [
      "«Mən yazacağam» (yazmak) gələcək zamanda:",
      "«k» hərfi saitdən əvvəl «ğ»-ya çevrilir."
    ],
    "tg": [
      "«Ман менависам» (yazmak) дар замони оянда:",
      "Ҳарфи «k» пеш аз садонок ба «ğ» табдил меёбад."
    ]
  },
  "a2-ex-g-2-2": {
    "en": [
      "Write in future tense (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "ru": [
      "Поставьте в будущее время (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "kk": [
      "Келер шақта жазыңыз (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "kaa": [
      "Keler zamanda jazıń (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "tr": [
      "Gelecek zamanda yazın (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "az": [
      "Gələcək zamanda yazın (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ],
    "tg": [
      "Дар замони оянда нависед (biz / gelmek):",
      "gel + ecek + iz → geleceğiz."
    ]
  },
  "a2-ex-g-3-1": {
    "en": [
      "Which sentence is the most polite way to ask for the bill?",
      "“alabilir miyim?” is the most polite request form."
    ],
    "ru": [
      "Какая фраза самая вежливая, чтобы попросить счёт?",
      "«alabilir miyim?» — самая вежливая форма просьбы."
    ],
    "kk": [
      "Есепті сұрау үшін қай сөйлем ең сыпайы?",
      "«alabilir miyim?» — ең сыпайы өтініш түрі."
    ],
    "kaa": [
      "Esaptı soraw ushın qaysı gáp eń ádepli?",
      "«alabilir miyim?» eń mádeniyatlı ótinish forması."
    ],
    "tr": [
      "Hesabı istemek için en kibar cümle hangisidir?",
      "“alabilir miyim?” en nazik rica kalıbıdır."
    ],
    "az": [
      "Hesabı istəmək üçün hansı cümlə ən nəzakətlidir?",
      "«alabilir miyim?» ən nəzakətli xahiş formasıdır."
    ],
    "tg": [
      "Барои пурсидани ҳисоб кадом ҷумла хушмуомилатарин аст?",
      "«alabilir miyim?» шакли боадабонатарини хоҳиш аст."
    ]
  },
  "a2-ex-g-3-2": {
    "en": [
      "Write “without sugar” in Turkish:",
      "The suffix “-siz” expresses absence (“without”)."
    ],
    "ru": [
      "Напишите слово «без сахара» по-турецки:",
      "Суффикс «-siz» означает отсутствие чего-либо."
    ],
    "kk": [
      "«қантсыз» сөзін түрікше жазыңыз:",
      "-siz жұрнағы «жоқтық» мағынасын береді."
    ],
    "kaa": [
      "«qantsız» sózin túrksha jazıń:",
      "-siz qosımtası «joqlıq» mánisin beredi."
    ],
    "tr": [
      "“şeker” kelimesinin olumsuz sıfat (-siz) halini yazın:",
      "-siz eki “olmama” anlamı verir."
    ],
    "az": [
      "«şəkərsiz» sözünü türkcə yazın:",
      "-siz şəkilçisi «yoxluq» mənasını verir."
    ],
    "tg": [
      "Калимаи «бе шакар»-ро ба туркӣ нависед:",
      "Пасванди «-siz» маънои «бе...»-ро медиҳад."
    ]
  },
  "a2-ex-g-4-1": {
    "en": [
      "Choose “Apparently he/she fell asleep”:",
      "Discovered or reported past events use “-miş/-muş”."
    ],
    "ru": [
      "Выберите предложение «Оказывается, он/она уснул(а)»:",
      "Недавно обнаруженное или услышанное действие выражается через «-miş/-muş»."
    ],
    "kk": [
      "«Ол ұйықтап қалыпты» сөйлемін таңдаңыз:",
      "Кейін білген жағдай «-miş/-muş» арқылы айтылады."
    ],
    "kaa": [
      "«Ol uxlap qalıptı» gápin tańlań:",
      "Keyinirek bilingen halat «-miş/-muş» penen aytıladı."
    ],
    "tr": [
      "Öğrenilen geçmiş zaman (-muş) cümlesini seçin:",
      "Sonradan fark edilen durum “-miş/-muş” ile anlatılır."
    ],
    "az": [
      "«O yatıb qalıbmış» cümləsini seçin:",
      "Sonradan öyrənilən hal «-miş/-muş» ilə deyilir."
    ],
    "tg": [
      "Ҷумлаи «Маълум шуд, ки ӯ хобидааст»-ро интихоб кунед:",
      "Ҳолати дертар фаҳмидашуда бо «-miş/-muş» гуфта мешавад."
    ]
  },
  "a2-ex-g-4-2": {
    "en": [
      "“(I heard) it rained”: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "ru": [
      "«(Слышал, что) шёл дождь»: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "kk": [
      "«(Естідім) жаңбыр жауыпты»: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "kaa": [
      "«(Esittimki) jamǵır jawıptı»: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "tr": [
      "Öğrenilen geçmiş zamanla tamamlayın: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "az": [
      "«(Eşitdim ki) yağış yağıbmış»: Yağmur ___.",
      "yağ + mış = yağmış."
    ],
    "tg": [
      "«(Шунидам, ки) борон боридааст»: Yağmur ___.",
      "yağ + mış = yağmış."
    ]
  },
  "a2-ex-g-5-1": {
    "en": [
      "Choose “The fastest”:",
      "The superlative degree is formed with “en”."
    ],
    "ru": [
      "Выберите фразу «Самый быстрый»:",
      "Превосходная степень образуется словом «en»."
    ],
    "kk": [
      "«Ең жылдам» тіркесін таңдаңыз:",
      "Күшейтпелі шырай «en» сөзімен жасалады."
    ],
    "kaa": [
      "«Eń tez» iborasın tańlań:",
      "Ústinlik dárejesi «en» menen jasaladı."
    ],
    "tr": [
      "Üstünlük derecesini (en) içeren ifadeyi seçin:",
      "Üstünlük derecesi “en” ile yapılır."
    ],
    "az": [
      "«Ən sürətli» ifadəsini seçin:",
      "Üstünlük dərəcəsi «en» ilə düzəlir."
    ],
    "tg": [
      "Ибораи «Тезтарин»-ро интихоб кунед:",
      "Дараҷаи олӣ бо «en» сохта мешавад."
    ]
  },
  "a2-ex-g-5-2": {
    "en": [
      "“Apple is cheaper than banana”: Elma muzdan ___ ucuz.",
      "Comparisons use “daha” (more)."
    ],
    "ru": [
      "«Яблоко дешевле банана»: Elma muzdan ___ ucuz.",
      "Для сравнения используется слово «daha»."
    ],
    "kk": [
      "«Алма бананнан арзанырақ»: Elma muzdan ___ ucuz.",
      "Салыстыру үшін «daha» жазылады."
    ],
    "kaa": [
      "«Alma banannan arzanyraq»: Elma muzdan ___ ucuz.",
      "Salıstırıw ushın «daha» jazıladı."
    ],
    "tr": [
      "Karşılaştırma kelimesini yazın: Elma muzdan ___ ucuz.",
      "Karşılaştırma için “daha” kullanılır."
    ],
    "az": [
      "«Alma banandan daha ucuzdur»: Elma muzdan ___ ucuz.",
      "Müqayisə üçün «daha» yazılır."
    ],
    "tg": [
      "«Себ аз банан арзонтар аст»: Elma muzdan ___ ucuz.",
      "Барои муқоиса «daha» навишта мешавад."
    ]
  },
  "a2-ex-g-6-1": {
    "en": [
      "Form of “Let’s read” (okumak):",
      "After a vowel, buffer “y” is added → “-yalım”."
    ],
    "ru": [
      "Форма «Давайте почитаем» (okumak):",
      "После гласной добавляется соединительная «y» → «-yalım»."
    ],
    "kk": [
      "«Келіңіз, оқиық» (okumak) түрі:",
      "Дауыстыдан кейін «y» қосылып «-yalım» болады."
    ],
    "kaa": [
      "«Keliń, oqıyayıq» (okumak) forması:",
      "Dawıslıdan keyin «y» qosılıp «-yalım» boladı."
    ],
    "tr": [
      "“okumak” fiilinin 1. çoğul istek (-alım) hali:",
      "Ünlüden sonra kaynaştırma “y” gelerek “-yalım” olur."
    ],
    "az": [
      "«Gəlin oxuyaq» (okumak) forması:",
      "Saitdən sonra «y» artırılaraq «-yalım» olur."
    ],
    "tg": [
      "Шакли «Биёед хонем» (okumak):",
      "Пас аз садонок «y» илова шуда «-yalım» мешавад."
    ]
  },
  "a2-ex-g-6-2": {
    "en": [
      "“Let’s drink tea together”: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "ru": [
      "«Давайте выпьем чаю вместе»: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "kk": [
      "«Бірге шай ішейік»: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "kaa": [
      "«Birge shay isheyik»: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "tr": [
      "İstek kipiyle tamamlayın: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "az": [
      "«Birlikdə çay içək»: Birlikte çay ___.",
      "iç + elim = içelim."
    ],
    "tg": [
      "«Якҷоя чой нӯшем»: Birlikte çay ___.",
      "iç + elim = içelim."
    ]
  },
  "a2-ex-g-7-1": {
    "en": [
      "How do you say “Get well soon!” in Turkish?",
      "You say “Geçmiş olsun” to someone who is ill."
    ],
    "ru": [
      "Как сказать по-турецки «Выздоравливайте скорее!»?",
      "Больному говорят «Geçmiş olsun»."
    ],
    "kk": [
      "«Тезірек жазылып кетіңіз!» түрікше не?",
      "Ауырған адамға «Geçmiş olsun» дейді."
    ],
    "kaa": [
      "«Tezirek sawıǵıp ketiń!» túrksha ne?",
      "Awırǵan adamǵa «Geçmiş olsun» delinedi."
    ],
    "tr": [
      "Hasta birine hangi iyi dilek söylenir?",
      "Hastalanan kişiye “Geçmiş olsun!” denir."
    ],
    "az": [
      "«Tezliklə sağalın!» türkcə necə deyilir?",
      "Xəstə olan şəxsə «Geçmiş olsun» deyilir."
    ],
    "tg": [
      "«Тезтар шифо ёбед!» ба туркӣ чӣ мешавад?",
      "Ба одами бемор «Geçmiş olsun» мегӯянд."
    ]
  },
  "a2-ex-g-7-2": {
    "en": [
      "“I have a headache”: Başım ___.",
      "The verb ağrımak in present tense: ağrıyor."
    ],
    "ru": [
      "«У меня болит голова»: Başım ___.",
      "Глагол ağrımak в настоящем времени: ağrıyor."
    ],
    "kk": [
      "«Басым ауырып тұр»: Başım ___.",
      "ağrımak етістігі осы шақта: ağrıyor."
    ],
    "kaa": [
      "«Basım awırıp tur»: Başım ___.",
      "ağrımak feyili házirgi zamanda: ağrıyor."
    ],
    "tr": [
      "Cümleyi tamamlayın (ağrımak): Başım ___.",
      "“ağrımak” fiili şimdiki zamanda: ağrıyor."
    ],
    "az": [
      "«Başım ağrıyır»: Başım ___.",
      "ağrımak feili indiki zamanda: ağrıyor."
    ],
    "tg": [
      "«Сарам дард мекунад»: Başım ___.",
      "Феъли ağrımak дар замони ҳозира: ağrıyor."
    ]
  },
  "a2-ex-g-8-1": {
    "en": [
      "“I never drink coffee”:",
      "1st person negative of aorist tense uses “-mam/-mem”."
    ],
    "ru": [
      "«Я никогда не пью кофе»:",
      "Отрицание широкого времени в 1-м лице: «-mam/-mem»."
    ],
    "kk": [
      "«Мен ешқашан кофе ішпеймін»:",
      "Ауыспалы/жалпы шақ болымсыз I жақ: -mam/-mem."
    ],
    "kaa": [
      "«Men hesh qashan kofe ishpeymen»:",
      "Keń zamannıń bolımsız I shaxstı: -mam/-mem."
    ],
    "tr": [
      "Geniş zaman olumsuz 1. tekil cümleyi seçin:",
      "Geniş zaman olumsuz I. şahıs: -mam/-mem."
    ],
    "az": [
      "«Mən heç vaxt qəhvə içmirəm»:",
      "Qeyri-qəti gələcək zamanın inkarı I şəxs: -mam/-mem."
    ],
    "tg": [
      "«Ман ҳеҷ гоҳ қаҳва намехӯрам»:",
      "Инкори замони васеъ дар шахси I: -mam/-mem."
    ]
  },
  "a2-ex-g-8-2": {
    "en": [
      "“Güneş doğudan ___.” (rises):",
      "doğ + ar = doğar."
    ],
    "ru": [
      "«Güneş doğudan ___.» (восходит):",
      "doğ + ar = doğar."
    ],
    "kk": [
      "«Güneş doğudan ___.» (шығады):",
      "doğ + ar = doğar."
    ],
    "kaa": [
      "«Güneş doğudan ___.» (shıǵadı):",
      "doğ + ar = doğar."
    ],
    "tr": [
      "Geniş zamanda tamamlayın (doğmak): Güneş doğudan ___.",
      "doğ + ar = doğar."
    ],
    "az": [
      "«Güneş doğudan ___.» (doğur):",
      "doğ + ar = doğar."
    ],
    "tg": [
      "«Güneş doğudan ___.» (тулӯъ мекунад):",
      "doğ + ar = doğar."
    ]
  },
  "a2-ex-g-9-1": {
    "en": [
      "Choose the word for “Opposite / across from”:",
      "karşı = opposite."
    ],
    "ru": [
      "Выберите слово «Напротив»:",
      "karşı = напротив."
    ],
    "kk": [
      "«Қарсысында» сөзін таңдаңыз:",
      "karşı = қарсы."
    ],
    "kaa": [
      "«Qarsısında» sózin tańlań:",
      "karşı = qarsı."
    ],
    "tr": [
      "“bir şeyin ön tarafında, yüz yüze konumunda” anlamındaki sözcük:",
      "karşı = bir şeyin tam önü."
    ],
    "az": [
      "«Qarşısında» sözünü seçin:",
      "karşı = qarşı."
    ],
    "tg": [
      "Калимаи «Рӯ ба рӯ»-ро интихоб кунед:",
      "karşı = рӯ ба рӯ."
    ]
  },
  "a2-ex-g-9-2": {
    "en": [
      "“Turn right”: ___ dönün.",
      "sağ + a = sağa."
    ],
    "ru": [
      "«Поверните направо»: ___ dönün.",
      "sağ + a = sağa."
    ],
    "kk": [
      "«Оңға бұрылыңыз»: ___ dönün.",
      "sağ + a = sağa."
    ],
    "kaa": [
      "«Ońǵa burılıń»: ___ dönün.",
      "sağ + a = sağa."
    ],
    "tr": [
      "Yönelme haliyle tamamlayın (sağ): ___ dönün.",
      "sağ + a = sağa."
    ],
    "az": [
      "«Sağa dönün»: ___ dönün.",
      "sağ + a = sağa."
    ],
    "tg": [
      "«Ба рост гардед»: ___ dönün.",
      "sağ + a = sağa."
    ]
  },
  "a2-ex-g-10-1": {
    "en": [
      "“I can drive a car” (kullanmak):",
      "Ability is expressed with “-abil”."
    ],
    "ru": [
      "«Я умею водить машину» (kullanmak):",
      "Способность/возможность выражается суффиксом «-abil»."
    ],
    "kk": [
      "«Мен көлік жүргізе аламын» (kullanmak):",
      "Қабілет «-abil» арқылы беріледі."
    ],
    "kaa": [
      "«Men mashina aydap bilemen» (kullanmak):",
      "Qábilet «-abil» menen bildirilip turadı."
    ],
    "tr": [
      "Yeterlilik (-abil) bildiren cümleyi seçin:",
      "Yeterlilik anlamı “-abil” ekiyle kurulur."
    ],
    "az": [
      "«Mən maşın sürə bilirəm» (kullanmak):",
      "Bacarıq «-abil» şəkilçisi ilə bildirilir."
    ],
    "tg": [
      "«Ман мошин ронда метавонам» (kullanmak):",
      "Қобилият бо «-abil» ифода мешавад."
    ]
  },
  "a2-ex-g-10-2": {
    "en": [
      "“I love swimming”: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "ru": [
      "«Я люблю плавать»: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "kk": [
      "«Жүзуді жақсы көремін»: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "kaa": [
      "«Júziwdi jaqsı kóremen»: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "tr": [
      "Belirtme haliyle tamamlayın (yüzmek): ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "az": [
      "«Üzməyi çox sevirəm»: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ],
    "tg": [
      "«Шино карданро дӯст медорам»: ___ çok seviyorum.",
      "yüzmek + i = yüzmeyi."
    ]
  },
  "b1-ex-g-1-1": {
    "en": [
      "“We need to read more”:",
      "For “biz” (we), use “-malıyız”."
    ],
    "ru": [
      "«Нам нужно больше читать»:",
      "Для местоимения «biz» используется «-malıyız»."
    ],
    "kk": [
      "«Біз көбірек оқуымыз керек»:",
      "«Biz» жағында «-malıyız»."
    ],
    "kaa": [
      "«Biz kóbirek oqıwımız kerek»:",
      "«Biz» shaxsında «-malıyız»."
    ],
    "tr": [
      "Gereklilik kipi 1. çoğul şahıs cümlesini seçin:",
      "“biz” şahsında “-malıyız” kullanılır."
    ],
    "az": [
      "«Biz daha çox oxumalıyıq»:",
      "«Biz» şəxsində «-malıyız»."
    ],
    "tg": [
      "«Мо бояд бештар хонем»:",
      "Дар шахси «biz» «-malıyız» истифода мешавад."
    ]
  },
  "b1-ex-g-1-2": {
    "en": [
      "“You should sleep” (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "ru": [
      "«Тебе нужно поспать» (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "kk": [
      "«Ұйықтауың керек» (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "kaa": [
      "«Uxlawıń kerek» (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "tr": [
      "Gereklilik kipinde yazın (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "az": [
      "«Yatmalısan» (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ],
    "tg": [
      "«Ту бояд хоб кунӣ» (sen / uyumak):",
      "uyu + malı + sın = uyumalısın."
    ]
  },
  "b1-ex-g-2-1": {
    "en": [
      "Which phrase means “If it rains”?",
      "Conditional suffix: “-sa/-se”."
    ],
    "ru": [
      "Какая фраза означает «Если пойдёт дождь»?",
      "Условное наклонение: «-sa/-se»."
    ],
    "kk": [
      "«Егер жаңбыр жауса» тіркесі қайсы?",
      "Шартты рай «-sa/-se»."
    ],
    "kaa": [
      "«Eger jamǵır jawsa» iborası qaysı?",
      "Shárt rayı «-sa/-se»."
    ],
    "tr": [
      "Şart kipi (-sa/-se) içeren ifadeyi seçin:",
      "Şart kipi eki “-sa/-se”dir."
    ],
    "az": [
      "«Əgər yağış yağsa» ifadəsi hansıdır?",
      "Şərt şəkli «-sa/-se»."
    ],
    "tg": [
      "Ибораи «Агар борон борад» кадом аст?",
      "Майли шартӣ: «-sa/-se»."
    ]
  },
  "b1-ex-g-2-2": {
    "en": [
      "“If I know” (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "ru": [
      "«Если я знаю» (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "kk": [
      "«Егер білсем» (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "kaa": [
      "«Eger bilsem» (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "tr": [
      "Şart kipinde yazın (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "az": [
      "«Əgər bilsəm» (ben / bilmek):",
      "bil + se + m = bilsem."
    ],
    "tg": [
      "«Агар донам» (ben / bilmek):",
      "bil + se + m = bilsem."
    ]
  },
  "b1-ex-g-3-1": {
    "en": [
      "Which converb is used in “Don’t speak without thinking”?",
      "“-madan/-meden” means “without doing”."
    ],
    "ru": [
      "Какое деепричастие нужно в «Не говори не подумав»?",
      "«-madan/-meden» означает «не сделав»."
    ],
    "kk": [
      "«Ойланбай сөйлеме» сөйлемінде қай көсемше қолданылады?",
      "«-madan/-meden» — «...май/бей»."
    ],
    "kaa": [
      "«Oylamastan sóyleme» gápinde qaysı ráwish feyil qollanıladı?",
      "«-madan/-meden» — «...mastan»."
    ],
    "tr": [
      "“-madan/-meden” zarf-fiili hangisidir?",
      "“-madan/-meden” olumsuzluk bildirir."
    ],
    "az": [
      "«Düşünmədən danışma» cümləsində hansı feli bağlama işlənir?",
      "«-madan/-meden» — «...madan»."
    ],
    "tg": [
      "Дар ҷумлаи «Фикр накарда гап назан» кадом сифати феъл истифода мешавад?",
      "«-madan/-meden» — «накарда»."
    ]
  },
  "b1-ex-g-3-2": {
    "en": [
      "“He came running” (koşmak + arak):",
      "koş + arak = koşarak."
    ],
    "ru": [
      "«Прибежал бегом» (koşmak + arak):",
      "koş + arak = koşarak."
    ],
    "kk": [
      "«Жүгіріп келді» (koşmak + arak):",
      "koş + arak = koşarak."
    ],
    "kaa": [
      "«Juwırıp keldi» (koşmak + arak):",
      "koş + arak = koşarak."
    ],
    "tr": [
      "Zarf-fiil (-arak) halini yazın (koşmak):",
      "koş + arak = koşarak."
    ],
    "az": [
      "«Qaça-qaça gəldi» (koşmak + arak):",
      "koş + arak = koşarak."
    ],
    "tg": [
      "«Давида омад» (koşmak + arak):",
      "koş + arak = koşarak."
    ]
  },
  "b1-ex-g-4-1": {
    "en": [
      "“The person sitting in the park”:",
      "Subject participle: “-an/-en”."
    ],
    "ru": [
      "«Человек, сидящий в парке»:",
      "Причастие субъекта: «-an/-en»."
    ],
    "kk": [
      "«Саябақта отырған адам»:",
      "Есімше «-an/-en»."
    ],
    "kaa": [
      "«Baǵda otırǵan adam»:",
      "Subyekt kelbetlik feyili «-an/-en»."
    ],
    "tr": [
      "Özne sıfat-fiili (-an/-en) kullanılan cümleyi seçin:",
      "Özne sıfat-fiili “-an/-en”dir."
    ],
    "az": [
      "«Parkda oturan adam»:",
      "Feli sifət «-an/-en»."
    ],
    "tg": [
      "«Одаме, ки дар боғ мешинад»:",
      "Сифати феъли субъект: «-an/-en»."
    ]
  },
  "b1-ex-g-4-2": {
    "en": [
      "“The city that I love” (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "ru": [
      "«Город, который я люблю» (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "kk": [
      "«Мен жақсы көретін қала» (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "kaa": [
      "«Men jaqsı kóretuǵın qala» (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "tr": [
      "Sıfat-fiil ile tamamlayın (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "az": [
      "«Mənim sevdiyim şəhər» (sevmek):",
      "sev + diğ + im = sevdiğim."
    ],
    "tg": [
      "«Шаҳре, ки ман дӯст медорам» (sevmek):",
      "sev + diğ + im = sevdiğim."
    ]
  },
  "b1-ex-g-5-1": {
    "en": [
      "Which connector expresses a “result / consequence”?",
      "“bu yüzden” means “therefore / that is why”."
    ],
    "ru": [
      "Какое слово выражает «результат / следствие»?",
      "«bu yüzden» означает «поэтому»."
    ],
    "kk": [
      "Қай сөз «нәтиже» білдіреді?",
      "«bu yüzden» — сондықтан."
    ],
    "kaa": [
      "Qaysı sóz «nátiyje» bildiredi?",
      "«bu yüzden» — sonıń ushın."
    ],
    "tr": [
      "Sonuç bildiren bağlaç hangisidir?",
      "“bu yüzden” sonuç bildirir."
    ],
    "az": [
      "Hansı söz «nəticə» bildirir?",
      "«bu yüzden» — buna görə."
    ],
    "tg": [
      "Кадом калима «натиҷа»-ро мефаҳмонад?",
      "«bu yüzden» — «бинобар ин»."
    ]
  },
  "b1-ex-g-5-2": {
    "en": [
      "“He didn’t come, ___ he was sick.” (because)",
      "Causal connector: “çünkü”."
    ],
    "ru": [
      "«Он не пришёл, ___ болел.» (потому что)",
      "Союз причины: «çünkü»."
    ],
    "kk": [
      "«Ол келмеді, ___ ауырып қалды.» (өйткені)",
      "Себеп жалғаулық «çünkü»."
    ],
    "kaa": [
      "«Ol kelmedi, ___ awırıp edi.» (sebebi)",
      "Sebep jalǵawshısı «çünkü»."
    ],
    "tr": [
      "Sebep bağlacını yazın: O gelmedi, ___ hastaydı.",
      "Sebep bağlacı “çünkü”dür."
    ],
    "az": [
      "«O gəlmədi, ___ xəstə idi.» (çünki)",
      "Səbəb bağlayıcısı «çünkü»."
    ],
    "tg": [
      "«Ӯ наомад, ___ бемор буд.» (зеро)",
      "Пайвандаки сабаб: «çünkü»."
    ]
  },
  "b1-ex-g-6-1": {
    "en": [
      "How do you say “CV / Résumé” in Turkish?",
      "özgeçmiş = CV / résumé."
    ],
    "ru": [
      "Как по-турецки «Резюме»?",
      "özgeçmiş = CV / резюме."
    ],
    "kk": [
      "«Түйіндеме» түрікше не?",
      "özgeçmiş = CV / түйіндеме."
    ],
    "kaa": [
      "«Rezyume» túrksha ne?",
      "özgeçmiş = CV / rezyume."
    ],
    "tr": [
      "İş başvurusunda sunulan kişisel geçmiş belgesi nedir?",
      "özgeçmiş = CV."
    ],
    "az": [
      "«CV / Xülasə» türkcə nədir?",
      "özgeçmiş = CV / tərcümeyi-hal."
    ],
    "tg": [
      "«Резюме» ба туркӣ чӣ мешавад?",
      "özgeçmiş = CV / резюме."
    ]
  },
  "b1-ex-g-6-2": {
    "en": [
      "“For 3 years”: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "ru": [
      "«Уже 3 года»: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "kk": [
      "«3 жылдан бері»: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "kaa": [
      "«3 jıldan berli»: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "tr": [
      "Süreç ekini yazın: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "az": [
      "«3 ildir ki»: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ],
    "tg": [
      "«Аз 3 сол инҷониб»: Üç yıl___ burada çalışıyorum.",
      "yıl + dır = yıldır."
    ]
  },
  "b1-ex-g-7-1": {
    "en": [
      "Which phrase means “Before starting”?",
      "“-madan önce” = “before doing”."
    ],
    "ru": [
      "Какая форма означает «До начала урока»?",
      "«-madan önce» = «до того как»."
    ],
    "kk": [
      "«Бастамас бұрын» қай тіркеспен жасалады?",
      "-madan önce = ...мас бұрын."
    ],
    "kaa": [
      "«Baslamastan aldın» qaysı ibora menen jasaladı?",
      "-madan önce = ...mastan aldın."
    ],
    "tr": [
      "Bir eylemden önce olma anlamı veren kalıp hangisidir?",
      "-madan önce = eylemden önce."
    ],
    "az": [
      "«Başlamazdan əvvəl» hansı ifadə ilə düzəlir?",
      "-madan önce = ...madan əvvəl."
    ],
    "tg": [
      "«Пеш аз оғоз» бо кадом ибора сохта мешавад?",
      "-madan önce = пеш аз он ки."
    ]
  },
  "b1-ex-g-7-2": {
    "en": [
      "“After finishing” (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "ru": [
      "«После того как закончил» (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "kk": [
      "«Аяқтағаннан кейін» (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "kaa": [
      "«Tawsılǵannan keyin» (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "tr": [
      "“-dikten sonra” kalıbını tamamlayın (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "az": [
      "«Bitirdikdən sonra» (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ],
    "tg": [
      "«Пас аз анҷом додан» (bitirmek):",
      "bitir + dik + ten = bitirdikten."
    ]
  },
  "b1-ex-g-8-1": {
    "en": [
      "Which form for “When I was a child” is correct?",
      "“-ken” never changes for vowel harmony!"
    ],
    "ru": [
      "Какая форма для «В детстве» правильная?",
      "Суффикс «-ken» никогда не меняется по гармонии гласных!"
    ],
    "kk": [
      "«Балалық шағымда» қай түр дұрыс?",
      "«-ken» ешқашан өзгермейді!"
    ],
    "kaa": [
      "«Balalıǵımda» qaysı forma durıs?",
      "«-ken» hesh qashan ózgermeydi!"
    ],
    "tr": [
      "“çocuk” kelimesiyle doğru “-ken” formu hangisidir?",
      "“-ken” eki ünlü uyumuna girmez, değişmez!"
    ],
    "az": [
      "«Uşaqlığımda» hansı forma düzgündür?",
      "«-ken» heç vaxt dəyişmir!"
    ],
    "tg": [
      "Барои «Дар кӯдакӣ» кадом шакл дуруст аст?",
      "«-ken» ҳеҷ гоҳ тағйир намеёбад!"
    ]
  },
  "b1-ex-g-8-2": {
    "en": [
      "“While coming home”: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "ru": [
      "«По дороге домой»: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "kk": [
      "«Үйге келе жатқанда»: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "kaa": [
      "«Úyge kiyatırǵanda»: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "tr": [
      "“-ken” zarf-fiiliyle tamamlayın (gelmek): Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "az": [
      "«Evə gələrkən»: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ],
    "tg": [
      "«Ҳангоми ба хона омадан»: Eve ___ süt aldım.",
      "gelir + ken = gelirken."
    ]
  },
  "b1-ex-g-9-1": {
    "en": [
      "“I used to run every day”:",
      "Past habit is expressed with “-ardı/-erdi”."
    ],
    "ru": [
      "«Я бегал каждый день» (привычка в прошлом):",
      "Привычка в прошлом: «-ardı/-erdi»."
    ],
    "kk": [
      "«Мен күн сайын жүгіретінмін»:",
      "Өткендегі әдет «-ardı/-erdi»."
    ],
    "kaa": [
      "«Men hár kúni júwiretin edim»:",
      "Ótken dáwirdegi ádet «-ardı/-erdi»."
    ],
    "tr": [
      "Geçmişteki alışkanlık (-ardı/-erdi) cümlesini seçin:",
      "Geçmiş alışkanlık “-ardı/-erdi” ile kurulur."
    ],
    "az": [
      "«Mən hər gün qaçardım»:",
      "Keçmişdəki adət «-ardı/-erdi»."
    ],
    "tg": [
      "«Ман ҳар рӯз медавам / медавӣ будам»:",
      "Одати гузашта: «-ardı/-erdi»."
    ]
  },
  "b1-ex-g-9-2": {
    "en": [
      "“We used to drink tea”: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "ru": [
      "«Мы обычно пили чай»: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "kk": [
      "«Біз шай ішетінбіз»: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "kaa": [
      "«Biz shay ishetin edik»: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "tr": [
      "Geniş zamanın hikayesiyle tamamlayın (içmek): Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "az": [
      "«Biz çay içərdik»: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ],
    "tg": [
      "«Мо чой менӯшидем»: Biz çay ___.",
      "iç + er + di + k = içerdik."
    ]
  },
  "b1-ex-g-10-1": {
    "en": [
      "Phrase meaning “I agree with you”:",
      "To agree with an idea = “katılmak”."
    ],
    "ru": [
      "Фраза «Я согласен с вами»:",
      "Согласиться с мнением = «katılmak»."
    ],
    "kk": [
      "«Сізбен келісемін» тіркесі:",
      "Пікірге қосылу = katılmak."
    ],
    "kaa": [
      "«Siz benen kelisemen» iborası:",
      "Pikirge qosılıw = katılmak."
    ],
    "tr": [
      "Aynı fikirde olduğunu belirten ifade hangisidir?",
      "Fikre katılmak = onaylamak."
    ],
    "az": [
      "«Sizinlə razıyam» ifadəsi:",
      "Fikirlə razılaşmaq = katılmak."
    ],
    "tg": [
      "Ибораи «Бо шумо розӣ ҳастам»:",
      "Бо фикр розӣ шудан = katılmak."
    ]
  },
  "b1-ex-g-10-2": {
    "en": [
      "“In my opinion”: ___ bu harika.",
      "Bence / bana göre = in my opinion."
    ],
    "ru": [
      "«По-моему»: ___ bu harika.",
      "Bence / bana göre = по-моему."
    ],
    "kk": [
      "«Меніңше»: ___ bu harika.",
      "Bence / bana göre = меніңше."
    ],
    "kaa": [
      "«Menińshe»: ___ bu harika.",
      "Bence / bana göre = menińshe."
    ],
    "tr": [
      "Görüş bildiren tek kelimelik ifade: ___ bu harika.",
      "Bence = bana göre."
    ],
    "az": [
      "«Məncə»: ___ bu harika.",
      "Bence / bana göre = məncə."
    ],
    "tg": [
      "«Ба фикри ман»: ___ bu harika.",
      "Bence / bana göre = ба фикри ман."
    ]
  },
  "b2-ex-g-1-1": {
    "en": [
      "“The report was written” (yazmak) in passive voice:",
      "yaz + ıl + dı = yazıldı."
    ],
    "ru": [
      "«Отчёт был написан» (yazmak) в страдательном залоге:",
      "yaz + ıl + dı = yazıldı."
    ],
    "kk": [
      "«Есеп жазылды» (yazmak) ырықсыз етісте:",
      "yaz + ıl + dı = yazıldı."
    ],
    "kaa": [
      "«Esabat jazıldı» (yazmak) majhul dárejesinde:",
      "yaz + ıl + dı = yazıldı."
    ],
    "tr": [
      "Edilgen çatılı (-ıl) cümleyi seçin:",
      "yaz + ıl + dı = yazıldı."
    ],
    "az": [
      "«Hesabat yazıldı» (yazmak) məchul növdə:",
      "yaz + ıl + dı = yazıldı."
    ],
    "tg": [
      "«Ҳисобот навишта шуд» (yazmak) дар шакли маҷҳул:",
      "yaz + ıl + dı = yazıldı."
    ]
  },
  "b2-ex-g-1-2": {
    "en": [
      "“The door opened”: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "ru": [
      "«Дверь открылась»: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "kk": [
      "«Есік ашылды»: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "kaa": [
      "«Esik ashıldı»: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "tr": [
      "Edilgen çatı ile tamamlayın (açmak): Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "az": [
      "«Qapı açıldı»: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ],
    "tg": [
      "«Дар кушода шуд»: Kapı ___.",
      "aç + ıl + dı = açıldı."
    ]
  },
  "b2-ex-g-2-1": {
    "en": [
      "“I had the room cleaned” (temizlemek):",
      "Multisyllabic vowel-final verbs take causative “-t”."
    ],
    "ru": [
      "«Я велел убрать комнату» (temizlemek):",
      "К многосложному глаголу на гласную добавляется «-t»."
    ],
    "kk": [
      "«Бөлмені тазалаттым» (temizlemek):",
      "Дауыстыға аяқталған көп буынды етістікке «-t» жалғанады."
    ],
    "kaa": [
      "«Bólmeni tazalattım» (temizlemek):",
      "Dawıslı menen pitken kóp buwınlı feyilge «-t» qosıladı."
    ],
    "tr": [
      "Ettirgen çatılı (-t) cümleyi seçin (temizlemek):",
      "Ünlüyle biten çok heceli fiile “-t” getirilir."
    ],
    "az": [
      "«Otağı təmizlətdim» (temizlemek):",
      "Saitlə bitən çoxhecalı feilə «-t» artırılır."
    ],
    "tg": [
      "«Хонаро тоза кунондам» (temizlemek):",
      "Ба феъли бисёрҳиҷои садонокдор «-t» илова мешавад."
    ]
  },
  "b2-ex-g-2-2": {
    "en": [
      "“I had the letter written”: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "ru": [
      "«Я поручил написать письмо»: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "kk": [
      "«Хатты жаздырдым»: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "kaa": [
      "«Xattı jazdırdım»: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "tr": [
      "Ettirgen çatı ile tamamlayın (yazmak): Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "az": [
      "«Məktubu yazdırdım»: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ],
    "tg": [
      "«Номаро нависондам»: Mektubu ___.",
      "yaz + dır + dım = yazdırdım."
    ]
  },
  "b2-ex-g-3-1": {
    "en": [
      "“He said he would come” (gelmek — future):",
      "Future reported speech uses “-acağını/-eceğini”."
    ],
    "ru": [
      "«Он сказал, что придёт» (gelmek — будущее):",
      "Для будущего события используется «-acağını/-eceğini»."
    ],
    "kk": [
      "«Ол келетінін айтты» (gelmek — келер):",
      "Келер оқиға үшін «-acağını/-eceğini»."
    ],
    "kaa": [
      "«Ol keletuǵının ayttı» (gelmek — keler):",
      "Keler waqıya ushın «-acağını/-eceğini»."
    ],
    "tr": [
      "Gelecek zaman aktarım cümlesini seçin (gelmek):",
      "Gelecek olay için “-acağını/-eceğini” kullanılır."
    ],
    "az": [
      "«O gələcəyini dedi» (gelmek — gələcək):",
      "Gələcək hadisə üçün «-acağını/-eceğini»."
    ],
    "tg": [
      "«Ӯ гуфт, ки меояд» (gelmek — оянда):",
      "Барои воқеаи оянда «-acağını/-eceğini»."
    ]
  },
  "b2-ex-g-3-2": {
    "en": [
      "“He asked us to leave”: Gitmemizi ___.",
      "istemek/rica etmek = to ask / want."
    ],
    "ru": [
      "«Он попросил нас уйти»: Gitmemizi ___.",
      "istemek/rica etmek = просить / хотеть."
    ],
    "kk": [
      "«Кетуімізді сұрады»: Gitmemizi ___.",
      "istemek/rica etmek = сұрау."
    ],
    "kaa": [
      "«Ketuwimizdi soradı»: Gitmemizi ___.",
      "istemek/rica etmek = soraw."
    ],
    "tr": [
      "Dolaylı istek cümlesini tamamlayın: Gitmemizi ___.",
      "istemek = talep etmek."
    ],
    "az": [
      "«Getməyimizi istədi»: Gitmemizi ___.",
      "istemek/rica etmek = istəmək."
    ],
    "tg": [
      "«Хост, ки мо равем»: Gitmemizi ___.",
      "istemek/rica etmek = хостан."
    ]
  },
  "b2-ex-g-4-1": {
    "en": [
      "“Despite it being cold”:",
      "Use “-mesine/-masına rağmen”."
    ],
    "ru": [
      "«Несмотря на то, что холодно»:",
      "Конструкция «-mesine/-masına rağmen»."
    ],
    "kk": [
      "«Суық болғанына қарамастан»:",
      "-mesine/-masına rağmen."
    ],
    "kaa": [
      "«Suwıq bolıwına qaramastan»:",
      "-mesine/-masına rağmen."
    ],
    "tr": [
      "Zıtlık bildiren (“-masına rağmen”) ifadeyi seçin:",
      "-mesine/-masına rağmen kalıbı."
    ],
    "az": [
      "«Soyuq olmasına baxmayaraq»:",
      "-mesine/-masına rağmen."
    ],
    "tg": [
      "«Бо вуҷуди сард будан»:",
      "-mesine/-masına rağmen."
    ]
  },
  "b2-ex-g-4-2": {
    "en": [
      "Write the word meaning “despite”:",
      "engellere rağmen."
    ],
    "ru": [
      "Напишите слово «несмотря на»:",
      "engellere rağmen."
    ],
    "kk": [
      "«... қарамастан» сөзін жазыңыз:",
      "engellere rağmen."
    ],
    "kaa": [
      "«... qaramastan» sózin jazıń:",
      "engellere rağmen."
    ],
    "tr": [
      "Zıtlık edatını yazın: Tüm engellere ___ devam etti.",
      "engellere rağmen."
    ],
    "az": [
      "«... baxmayaraq» sözünü yazın:",
      "engellere rağmen."
    ],
    "tg": [
      "Калимаи «бо вуҷуди»-ро нависед:",
      "engellere rağmen."
    ]
  },
  "b2-ex-g-5-1": {
    "en": [
      "How do you say “Efficiency / productivity” in Turkish?",
      "verimlilik = efficiency."
    ],
    "ru": [
      "Как по-турецки «Эффективность / продуктивность»?",
      "verimlilik = эффективность."
    ],
    "kk": [
      "«Тиімділік» түрікше не?",
      "verimlilik = тиімділік."
    ],
    "kaa": [
      "«Nátijelilik» túrksha ne?",
      "verimlilik = nátijelilik."
    ],
    "tr": [
      "“işten alınan verim ve etkililik” anlamındaki sözcük:",
      "verimlilik = yüksek çıktı oranı."
    ],
    "az": [
      "«Səmərəlilik» türkcə nədir?",
      "verimlilik = səmərəlilik."
    ],
    "tg": [
      "«Самаранокӣ» ба туркӣ чӣ мешавад?",
      "verimlilik = самаранокӣ."
    ]
  },
  "b2-ex-g-5-2": {
    "en": [
      "“Within the scope of the project”: Proje ___.",
      "kapsamında = within the scope of."
    ],
    "ru": [
      "«В рамках проекта»: Proje ___.",
      "kapsamında = в рамках."
    ],
    "kk": [
      "«Жоба аясында»: Proje ___.",
      "kapsamında = аясында."
    ],
    "kaa": [
      "«Joybar sheńberinde»: Proje ___.",
      "kapsamında = sheńberinde."
    ],
    "tr": [
      "“çerçevesinde” anlamındaki sözcük: Proje ___.",
      "kapsamında = çerçevesinde."
    ],
    "az": [
      "«Layihə çərçivəsində»: Proje ___.",
      "kapsamında = çərçivəsində."
    ],
    "tg": [
      "«Дар доираи лоиҳа»: Proje ___.",
      "kapsamında = дар доираи."
    ]
  },
  "b2-ex-g-6-1": {
    "en": [
      "“If I had known, I would have come”:",
      "Past unreal conditional: “-saydı ... -rdı”."
    ],
    "ru": [
      "«Если бы я знал, я бы пришёл»:",
      "Нереальное условие в прошлом: «-saydı ... -rdı»."
    ],
    "kk": [
      "«Білгенде келер едім»:",
      "Өткен шартты түр: -saydı ... -rdı."
    ],
    "kaa": [
      "«Bilgenimde keler edim»:",
      "Ótken shártli forma: -saydı ... -rdı."
    ],
    "tr": [
      "Geçmiş zaman gerçek dışı koşul cümlesini seçin:",
      "Geçmiş koşul: -saydı ... -rdı."
    ],
    "az": [
      "«Bilsəydim gələrdim»:",
      "Keçmiş xəyali şərt: -saydı ... -rdı."
    ],
    "tg": [
      "«Агар медонистам, меомадам»:",
      "Шарти хаёлии гузашта: -saydı ... -rdı."
    ]
  },
  "b2-ex-g-6-2": {
    "en": [
      "“If I had time”: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "ru": [
      "«Если бы у меня было время»: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "kk": [
      "«Уақытым болғанда»: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "kaa": [
      "«Waqıtım bolǵanda»: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "tr": [
      "Koşul hikayesiyle tamamlayın (olmak): Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "az": [
      "«Vaxtım olsaydı»: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ],
    "tg": [
      "«Агар вақт медоштам»: Vaktim ___ gelirdim.",
      "ol + saydı = olsaydı."
    ]
  },
  "b2-ex-g-7-1": {
    "en": [
      "Which closing suits a formal letter?",
      "Formal letters end with “Saygılarımla,”."
    ],
    "ru": [
      "Какая фраза подходит в конце официального письма?",
      "Официальное письмо завершается «Saygılarımla,»."
    ],
    "kk": [
      "Ресми хат соңында қай тіркес үйлесімді?",
      "Ресми хат «Saygılarımla,» деп аяқталады."
    ],
    "kaa": [
      "Rásmiy xattıń sońında qaysı ibora sáykes?",
      "Rásmiy xat «Saygılarımla,» menen juwmaqlanadı."
    ],
    "tr": [
      "Resmî yazışma sonunda hangi kapanış ifadesi kullanılır?",
      "Resmî mektup “Saygılarımla,” ile biter."
    ],
    "az": [
      "Rəsmi məktubun sonunda hansı ifadə uyğundur?",
      "Rəsmi məktub «Saygılarımla,» ilə bitir."
    ],
    "tg": [
      "Дар охири номаи расмӣ кадом ибора мувофиқ аст?",
      "Номаи расмӣ бо «Saygılarımla,» анҷом меёбад."
    ]
  },
  "b2-ex-g-7-2": {
    "en": [
      "“Attached / enclosed”: Belgeler ___ yer almaktadır.",
      "ekte = attached."
    ],
    "ru": [
      "«Во вложении»: Belgeler ___ yer almaktadır.",
      "ekte = во вложении."
    ],
    "kk": [
      "«Қосымшада»: Belgeler ___ yer almaktadır.",
      "ekte = қосымшада."
    ],
    "kaa": [
      "«Qosımshada»: Belgeler ___ yer almaktadır.",
      "ekte = qosımshada."
    ],
    "tr": [
      "“eklenmiş olarak” anlamındaki sözcük: Belgeler ___ yer almaktadır.",
      "ekte = ilişikte."
    ],
    "az": [
      "«Əlavədə»: Belgeler ___ yer almaktadır.",
      "ekte = əlavədə."
    ],
    "tg": [
      "«Дар замима»: Belgeler ___ yer almaktadır.",
      "ekte = дар замима."
    ]
  },
  "b2-ex-g-8-1": {
    "en": [
      "Which verb means “To correspond with each other”?",
      "Reciprocal voice uses “-ış”."
    ],
    "ru": [
      "Какой глагол означает «Переписываться друг с другом»?",
      "Взаимный залог образуется суффиксом «-ış»."
    ],
    "kk": [
      "«Бір-бірімен хат жазысу» қай етістік?",
      "Ортақ етіс «-ış»."
    ],
    "kaa": [
      "«Bir-biri menen xat jazısıw» qaysı feyil?",
      "Óz-ara dáreje «-ış»."
    ],
    "tr": [
      "İşteş çatılı (-ış) fiil hangisidir?",
      "İşteş çatı eki “-ış”tır."
    ],
    "az": [
      "«Bir-biri ilə yazışmaq» hansı feildir?",
      "Qarşılıq növ «-ış»."
    ],
    "tg": [
      "«Бо якдигар мукотиба кардан» кадом феъл аст?",
      "Шакли мутақобила «-ış»."
    ]
  },
  "b2-ex-g-8-2": {
    "en": [
      "“They reached an agreement”: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "ru": [
      "«На переговорах они договорились»: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "kk": [
      "«Келіссөзде келісімге келді»: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "kaa": [
      "«Sáwbetlesiwde kelisimge keldi»: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "tr": [
      "İşteş çatıyla tamamlayın (anlaşmak): Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "az": [
      "«Danışıqda razılaşdılar»: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ],
    "tg": [
      "«Дар музокирот ба мувофиқа расиданд»: Kısa sürede ___.",
      "anlaş + tı + lar = anlaştılar."
    ]
  },
  "b2-ex-g-9-1": {
    "en": [
      "Which word expresses a positive cause (“thanks to”)?",
      "“sayesinde” introduces a positive cause."
    ],
    "ru": [
      "Какое слово используют для положительной причины («благодаря»)?",
      "«sayesinde» указывает на причину положительного результата."
    ],
    "kk": [
      "Жағымды себеп үшін қай сөз қолданылады?",
      "«sayesinde» жағымды нәтиженің себебін білдіреді."
    ],
    "kaa": [
      "Unamlı sebep ushın qaysı sóz qollanıladı?",
      "«sayesinde» unamlı nátiyjeniń sebebin bildiredi."
    ],
    "tr": [
      "Olumlu bir sonucun nedenini bildiren sözcük hangisidir?",
      "“sayesinde” olumlu sebep bildirir."
    ],
    "az": [
      "Müsbət səbəb üçün hansı söz işlənir?",
      "«sayesinde» müsbət nəticənin səbəbini bildirir."
    ],
    "tg": [
      "Барои сабаби мусбат кадом калима истифода мешавад?",
      "«sayesinde» сабаби натиҷаи мусбатро нишон медиҳад."
    ]
  },
  "b2-ex-g-9-2": {
    "en": [
      "“Sustainable development”: ___ kalkınma.",
      "sürdürülebilir = sustainable."
    ],
    "ru": [
      "«Устойчивое развитие»: ___ kalkınma.",
      "sürdürülebilir = устойчивый."
    ],
    "kk": [
      "«Тұрақты даму»: ___ kalkınma.",
      "sürdürülebilir = тұрақты."
    ],
    "kaa": [
      "«Turaqlı rawajlanıw»: ___ kalkınma.",
      "sürdürülebilir = turaqlı."
    ],
    "tr": [
      "“devamlılığı sağlanabilen” anlamındaki sıfat: ___ kalkınma.",
      "sürdürülebilir = kalıcı."
    ],
    "az": [
      "«Dayanıqlı inkişaf»: ___ kalkınma.",
      "sürdürülebilir = dayanıqlı."
    ],
    "tg": [
      "«Рушди устувор»: ___ kalkınma.",
      "sürdürülebilir = устувор."
    ]
  },
  "b2-ex-g-10-1": {
    "en": [
      "How do you say “Point of view” in Turkish?",
      "bakış açısı = point of view."
    ],
    "ru": [
      "Как по-турецки «Точка зрения»?",
      "bakış açısı = точка зрения."
    ],
    "kk": [
      "«Көзқарас» түрікше не?",
      "bakış açısı = көзқарас."
    ],
    "kaa": [
      "«Kóz-qaras» túrksha ne?",
      "bakış açısı = kóz-qaras."
    ],
    "tr": [
      "Bir konuya yaklaşım biçimini anlatan tamlama hangisidir?",
      "bakış açısı = yaklaşım yönü."
    ],
    "az": [
      "«Baxış bucağı / nöqteyi-nəzər» türkcə nədir?",
      "bakış açısı = nöqteyi-nəzər."
    ],
    "tg": [
      "«Нуқтаи назар» ба туркӣ чӣ мешавад?",
      "bakış açısı = нуқтаи назар."
    ]
  },
  "b2-ex-g-10-2": {
    "en": [
      "“In conclusion”: Sonuç ___ özetleyelim.",
      "Sonuç olarak = in conclusion."
    ],
    "ru": [
      "«Подводя итог»: Sonuç ___ özetleyelim.",
      "Sonuç olarak = в итоге."
    ],
    "kk": [
      "«Қорытындылай келе»: Sonuç ___ özetleyelim.",
      "Sonuç olarak = қорыта айтқанда."
    ],
    "kaa": [
      "«Juwmaqlap aytqanda»: Sonuç ___ özetleyelim.",
      "Sonuç olarak = juwmaqlap."
    ],
    "tr": [
      "Bağlayıcı ifadeyi tamamlayın: Sonuç ___ özetleyelim.",
      "Sonuç olarak = özetle."
    ],
    "az": [
      "«Nəticə olaraq»: Sonuç ___ özetleyelim.",
      "Sonuç olarak = nəticə etibarilə."
    ],
    "tg": [
      "«Хулоса карда гӯем»: Sonuç ___ özetleyelim.",
      "Sonuç olarak = хулоса."
    ]
  },
  "c1-ex-g-1-1": {
    "en": [
      "What does the idiom “Göz ardı etmek” mean?",
      "Correct meaning: to ignore / overlook.",
      {
        "E'tibordan chetda qoldirmoq": "To ignore / overlook",
        "Yaxshilab ko'rib chiqmoq": "To inspect carefully",
        "Kutib turmoq": "To wait",
        "Qo'llab-quvvatlamoq": "To support"
      }
    ],
    "ru": [
      "Что означает идиома «Göz ardı etmek»?",
      "Правильный перевод: оставлять без внимания.",
      {
        "E'tibordan chetda qoldirmoq": "Оставлять без внимания",
        "Yaxshilab ko'rib chiqmoq": "Внимательно рассмотреть",
        "Kutib turmoq": "Подождать",
        "Qo'llab-quvvatlamoq": "Поддерживать"
      }
    ],
    "kk": [
      "«Göz ardı etmek» нені білдіреді?",
      "Дұрыс аударма: елемей қалдыру.",
      {
        "E'tibordan chetda qoldirmoq": "Елемей қалдыру",
        "Yaxshilab ko'rib chiqmoq": "Мұқият қарап шығу",
        "Kutib turmoq": "Күте тұру",
        "Qo'llab-quvvatlamoq": "Қолдау көрсету"
      }
    ],
    "kaa": [
      "«Göz ardı etmek» neni ańlatadı?",
      "Durıs awdarma: itibar bermew.",
      {
        "E'tibordan chetda qoldirmoq": "Itibarsız qaldırıw",
        "Yaxshilab ko'rib chiqmoq": "Jaqsılap kórip shıǵıw",
        "Kutib turmoq": "Kútip turıw",
        "Qo'llab-quvvatlamoq": "Qollap-quwatlaw"
      }
    ],
    "tr": [
      "“Göz ardı etmek” deyimi ne anlama gelir?",
      "Doğru anlam: önemsememek, dikkate almamak.",
      {
        "E'tibordan chetda qoldirmoq": "Dikkate almamak",
        "Yaxshilab ko'rib chiqmoq": "İyice incelemek",
        "Kutib turmoq": "Beklemek",
        "Qo'llab-quvvatlamoq": "Desteklemek"
      }
    ],
    "az": [
      "«Göz ardı etmek» nə deməkdir?",
      "Düzgün məna: nəzərdən qaçırmaq / məhəl qoymamaq.",
      {
        "E'tibordan chetda qoldirmoq": "Məhəl qoymamaq",
        "Yaxshilab ko'rib chiqmoq": "Yaxşıca yoxlamaq",
        "Kutib turmoq": "Gözləmək",
        "Qo'llab-quvvatlamoq": "Dəstəkləmək"
      }
    ],
    "tg": [
      "«Göz ardı etmek» чӣ маъно дорад?",
      "Тарҷумаи дуруст: нодида гирифтан.",
      {
        "E'tibordan chetda qoldirmoq": "Нодида гирифтан",
        "Yaxshilab ko'rib chiqmoq": "Бо диққат санҷидан",
        "Kutib turmoq": "Интизор шудан",
        "Qo'llab-quvvatlamoq": "Дастгирӣ кардан"
      }
    ]
  },
  "c1-ex-g-1-2": {
    "en": [
      "“To do one’s best”: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "ru": [
      "«Сделать всё возможное»: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "kk": [
      "«Қолынан келгенін істеу»: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "kaa": [
      "«Qolınan kelgenin islew»: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "tr": [
      "Deyimi tamamlayın: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "az": [
      "«Əlindən gələni etmək»: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ],
    "tg": [
      "«Аз дасташ меомадагиро кардан»: ___ geleni yaptı.",
      "elinden geleni yapmak."
    ]
  },
  "c1-ex-g-2-1": {
    "en": [
      "Closest meaning of “Özgün”:",
      "özgün = original, unique.",
      {
        "O'ziga xos / original": "Unique / original",
        "Takroriy": "Repetitive",
        "Qadimiy": "Ancient",
        "Shubhali": "Doubtful"
      }
    ],
    "ru": [
      "Ближайшее значение слова «Özgün»:",
      "özgün = оригинальный, самобытный.",
      {
        "O'ziga xos / original": "Самобытный / оригинальный",
        "Takroriy": "Повторяющийся",
        "Qadimiy": "Древний",
        "Shubhali": "Сомнительный"
      }
    ],
    "kk": [
      "«Özgün» сөзінің ең жақын мағынасы:",
      "özgün = өзіндік, түпнұсқа.",
      {
        "O'ziga xos / original": "Өзіндік / түпнұсқа",
        "Takroriy": "Қайталама",
        "Qadimiy": "Ежелгі",
        "Shubhali": "Күмәнді"
      }
    ],
    "kaa": [
      "«Özgün» sóziniń eń jaqın mánisi:",
      "özgün = ózine tán, original.",
      {
        "O'ziga xos / original": "Ózine tán / original",
        "Takroriy": "Qaytalanatuǵın",
        "Qadimiy": "Áyyemgi",
        "Shubhali": "Gúmanlı"
      }
    ],
    "tr": [
      "“Özgün” sözcüğünün en yakın anlamı:",
      "özgün = başkasına benzemeyen, orijinal.",
      {
        "O'ziga xos / original": "Kendine has / orijinal",
        "Takroriy": "Tekrarlayan",
        "Qadimiy": "Eski",
        "Shubhali": "Şüpheli"
      }
    ],
    "az": [
      "«Özgün» sözünün ən yaxın mənası:",
      "özgün = orijinal, bənzərsiz.",
      {
        "O'ziga xos / original": "Özünəməxsus / orijinal",
        "Takroriy": "Təkrarlanan",
        "Qadimiy": "Qədim",
        "Shubhali": "Şübhəli"
      }
    ],
    "tg": [
      "Маънои наздиктарини калимаи «Özgün»:",
      "özgün = аслӣ, нотакрор.",
      {
        "O'ziga xos / original": "Аслӣ / нотакрор",
        "Takroriy": "Такрорӣ",
        "Qadimiy": "Қадимӣ",
        "Shubhali": "Шубҳанок"
      }
    ]
  },
  "c1-ex-g-2-2": {
    "en": [
      "“A striking observation”: ___ bir gözlem.",
      "çarpıcı = striking, vivid."
    ],
    "ru": [
      "«Впечатляющее наблюдение»: ___ bir gözlem.",
      "çarpıcı = яркий, впечатляющий."
    ],
    "kk": [
      "«Әсерлі байқау»: ___ bir gözlem.",
      "çarpıcı = жарқын, әсерлі."
    ],
    "kaa": [
      "«Tásirli baqlaw»: ___ bir gözlem.",
      "çarpıcı = jarqın, tásirli."
    ],
    "tr": [
      "“etkileyici, dikkat çekici” anlamındaki sıfat: ___ bir gözlem.",
      "çarpıcı = etkileyici."
    ],
    "az": [
      "«Təsirli müşahidə»: ___ bir gözlem.",
      "çarpıcı = diqqətçəkən, təsirli."
    ],
    "tg": [
      "«Мушоҳидаи таъсирбахш»: ___ bir gözlem.",
      "çarpıcı = ҷолиб, таъсирбахш."
    ]
  },
  "c1-ex-g-3-1": {
    "en": [
      "Connector meaning “On the other hand”:",
      "“Öte yandan” introduces an alternative perspective."
    ],
    "ru": [
      "Связующее выражение со значением «С другой стороны»:",
      "«Öte yandan» вводит противоположную точку зрения."
    ],
    "kk": [
      "«Екінші жағынан» мағынасындағы байланыстырғыш:",
      "Öte yandan екінші көзқарасты енгізеді."
    ],
    "kaa": [
      "«Basqa tárepten» mánisindegi jalǵawshı:",
      "Öte yandan ekinshi pikirdi keltiredi."
    ],
    "tr": [
      "Karşıt veya tamamlayıcı görüş sunan bağlaç hangisidir?",
      "Öte yandan ikinci bakış açısını sunar."
    ],
    "az": [
      "«Digər tərəfdən» mənasındakı bağlayıcı:",
      "Öte yandan fərqli fikri təqdim edir."
    ],
    "tg": [
      "Пайвандаки ба маънои «Аз тарафи дигар»:",
      "Öte yandan диди дигарро меорад."
    ]
  },
  "c1-ex-g-3-2": {
    "en": [
      "“Let alone verifying it”: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "ru": [
      "«Не говоря уже о подтверждении»: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "kk": [
      "«Растауды былай қойғанда»: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "kaa": [
      "«Tastıyıqlaw bılay tursın»: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "tr": [
      "Kalıbı tamamlayın: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "az": [
      "«Təsdiqləmək bir yana»: Doğrulamak bir ___.",
      "-mak bir yana."
    ],
    "tg": [
      "«Тасдиқ кардан дар як сӯ истад»: Doğrulamak bir ___.",
      "-mak bir yana."
    ]
  },
  "c1-ex-g-4-1": {
    "en": [
      "Meaning of “Kanaatimizce”:",
      "kanaatimizce = in our view / opinion.",
      {
        "Fikrimizcha": "In our opinion",
        "Afsuski": "Unfortunately",
        "Tez orada": "Soon",
        "Shubhasiz": "Undoubtedly"
      }
    ],
    "ru": [
      "Значение слова «Kanaatimizce»:",
      "kanaatimizce = по нашему мнению.",
      {
        "Fikrimizcha": "По нашему мнению",
        "Afsuski": "К сожалению",
        "Tez orada": "Вскоре",
        "Shubhasiz": "Несомненно"
      }
    ],
    "kk": [
      "«Kanaatimizce» сөзінің мағынасы:",
      "kanaatimizce = пікірімізше.",
      {
        "Fikrimizcha": "Пікірімізше",
        "Afsuski": "Өкінішке орай",
        "Tez orada": "Жақында",
        "Shubhasiz": "Күмәнсіз"
      }
    ],
    "kaa": [
      "«Kanaatimizce» sóziniń mánisi:",
      "kanaatimizce = pikirimizshe.",
      {
        "Fikrimizcha": "Pikirimizshe",
        "Afsuski": "Ókinishke oray",
        "Tez orada": "Tez arada",
        "Shubhasiz": "Gúmansız"
      }
    ],
    "tr": [
      "“Kanaatimizce” sözcüğünün anlamı:",
      "kanaatimizce = görüşümüze göre.",
      {
        "Fikrimizcha": "Görüşümüze göre",
        "Afsuski": "Maalesef",
        "Tez orada": "Yakında",
        "Shubhasiz": "Şüphesiz"
      }
    ],
    "az": [
      "«Kanaatimizce» sözünün mənası:",
      "kanaatimizce = fikrimizcə.",
      {
        "Fikrimizcha": "Fikrimizcə",
        "Afsuski": "Təəssüf ki",
        "Tez orada": "Tezliklə",
        "Shubhasiz": "Şübhəsiz"
      }
    ],
    "tg": [
      "Маънои калимаи «Kanaatimizce»:",
      "kanaatimizce = ба ақидаи мо.",
      {
        "Fikrimizcha": "Ба ақидаи мо",
        "Afsuski": "Мутаассифона",
        "Tez orada": "Ба зудӣ",
        "Shubhasiz": "Бешубҳа"
      }
    ]
  },
  "c1-ex-g-4-2": {
    "en": [
      "“With great meticulousness”: Büyük bir ___ incelendi.",
      "titizlikle = meticulously."
    ],
    "ru": [
      "«С большой тщательностью»: Büyük bir ___ incelendi.",
      "titizlikle = тщательно."
    ],
    "kk": [
      "«Зор мұқияттылықпен»: Büyük bir ___ incelendi.",
      "titizlikle = мұқият."
    ],
    "kaa": [
      "«Úlken ıqlas penen»: Büyük bir ___ incelendi.",
      "titizlikle = muqıyatlıq penen."
    ],
    "tr": [
      "“büyük özenle” anlamındaki sözcük: Büyük bir ___ incelendi.",
      "titizlikle = özenle."
    ],
    "az": [
      "«Böyük diqqətlə»: Büyük bir ___ incelendi.",
      "titizlikle = dəqiqliklə."
    ],
    "tg": [
      "«Бо диққати зиёд»: Büyük bir ___ incelendi.",
      "titizlikle = бодиққат."
    ]
  },
  "c1-ex-g-5-1": {
    "en": [
      "Meaning of “Mutabakat”:",
      "mutabakat = consensus, agreement.",
      {
        "Kelishuv": "Agreement / consensus",
        "Nizo": "Dispute",
        "Rad javobi": "Rejection",
        "Muzokara": "Negotiation"
      }
    ],
    "ru": [
      "Значение слова «Mutabakat»:",
      "mutabakat = согласие, консенсус.",
      {
        "Kelishuv": "Соглашение",
        "Nizo": "Конфликт",
        "Rad javobi": "Отказ",
        "Muzokara": "Переговоры"
      }
    ],
    "kk": [
      "«Mutabakat» сөзінің мағынасы:",
      "mutabakat = келісім, ортақ пікір.",
      {
        "Kelishuv": "Келісім",
        "Nizo": "Дау",
        "Rad javobi": "Бас тарту",
        "Muzokara": "Келіссөз"
      }
    ],
    "kaa": [
      "«Mutabakat» sóziniń mánisi:",
      "mutabakat = kelisim, bir pikirlik.",
      {
        "Kelishuv": "Kelisim",
        "Nizo": "Kelispewshilik",
        "Rad javobi": "Bas tartıw",
        "Muzokara": "Sáwbetlesiw"
      }
    ],
    "tr": [
      "“Mutabakat” sözcüğünün anlamı:",
      "mutabakat = uzlaşma, görüş birliği.",
      {
        "Kelishuv": "Uzlaşma",
        "Nizo": "Anlaşmazlık",
        "Rad javobi": "Ret cevabı",
        "Muzokara": "Müzakere"
      }
    ],
    "az": [
      "«Mutabakat» sözünün mənası:",
      "mutabakat = razılıq, uzlaşma.",
      {
        "Kelishuv": "Razılaşma",
        "Nizo": "Mübahisə",
        "Rad javobi": "Rədd cavabı",
        "Muzokara": "Danışıq"
      }
    ],
    "tg": [
      "Маънои калимаи «Mutabakat»:",
      "mutabakat = созиш, ҳамфикрӣ.",
      {
        "Kelishuv": "Созиш",
        "Nizo": "Низоъ",
        "Rad javobi": "Ҷавоби рад",
        "Muzokara": "Музокирот"
      }
    ]
  },
  "c1-ex-g-5-2": {
    "en": [
      "“On condition of...”: Gizliliğe uymak ___.",
      "-mak kaydıyla = provided that."
    ],
    "ru": [
      "«При условии...»: Gizliliğe uymak ___.",
      "-mak kaydıyla = при условии."
    ],
    "kk": [
      "«... шартымен»: Gizliliğe uymak ___.",
      "-mak kaydıyla = шартымен."
    ],
    "kaa": [
      "«... shárti menen»: Gizliliğe uymak ___.",
      "-mak kaydıyla = shárti menen."
    ],
    "tr": [
      "“şartıyla” anlamındaki kalıp: Gizliliğe uymak ___.",
      "-mak kaydıyla."
    ],
    "az": [
      "«... şərti ilə»: Gizliliğe uymak ___.",
      "-mak kaydıyla = şərti ilə."
    ],
    "tg": [
      "«Ба шарти...»: Gizliliğe uymak ___.",
      "-mak kaydıyla = ба шарти."
    ]
  },
  "c1-ex-g-6-1": {
    "en": [
      "Complete “Ne kadar zor ... olsun”:",
      "ne kadar ... olursa olsun."
    ],
    "ru": [
      "Заполните конструкцию «Ne kadar zor ... olsun»:",
      "ne kadar ... olursa olsun."
    ],
    "kk": [
      "«Ne kadar zor ... olsun» үлгісін толтырыңыз:",
      "ne kadar ... olursa olsun."
    ],
    "kaa": [
      "«Ne kadar zor ... olsun» qálipin toltırıń:",
      "ne kadar ... olursa olsun."
    ],
    "tr": [
      "Kalıbı tamamlayın: “Ne kadar zor ... olsun”.",
      "ne kadar ... olursa olsun."
    ],
    "az": [
      "«Ne kadar zor ... olsun» qəlibini tamamlayın:",
      "ne kadar ... olursa olsun."
    ],
    "tg": [
      "Қолипи «Ne kadar zor ... olsun»-ро пур кунед:",
      "ne kadar ... olursa olsun."
    ]
  },
  "c1-ex-g-6-2": {
    "en": [
      "“A grain of truth”: ___ payı var.",
      "haklılık payı."
    ],
    "ru": [
      "«Доля правды»: ___ payı var.",
      "haklılık payı."
    ],
    "kk": [
      "«Шындық үлесі»: ___ payı var.",
      "haklılık payı."
    ],
    "kaa": [
      "«Haqıyqat úlesi»: ___ payı var.",
      "haklılık payı."
    ],
    "tr": [
      "Tamlamayı tamamlayın: ___ payı var.",
      "haklılık payı."
    ],
    "az": [
      "«Haqlılıq payı»: ___ payı var.",
      "haklılık payı."
    ],
    "tg": [
      "«Ҳиссаи ҳақиқат»: ___ payı var.",
      "haklılık payı."
    ]
  },
  "c1-ex-g-7-1": {
    "en": [
      "What does “bekâr” mean in Turkish?",
      "Classic false friend: bekâr = single / unmarried.",
      {
        "Ishsiz": "Unemployed",
        "Bo'ydoq / turmush qurmagan": "Single / unmarried",
        "Bepul": "Free of charge",
        "Band": "Busy"
      }
    ],
    "ru": [
      "Что означает в турецком «bekâr»?",
      "Классический «ложный друг переводчика»: bekâr = холостой / не замужем.",
      {
        "Ishsiz": "Безработный",
        "Bo'ydoq / turmush qurmagan": "Холостой / не замужем",
        "Bepul": "Бесплатный",
        "Band": "Занятый"
      }
    ],
    "kk": [
      "Түрік тілінде «bekâr» нені білдіреді?",
      "Белгілі «жалған дос» сөз: bekâr = бойдақ.",
      {
        "Ishsiz": "Жұмыссыз",
        "Bo'ydoq / turmush qurmagan": "Бойдақ / үйленбеген",
        "Bepul": "Тегін",
        "Band": "Бос емес"
      }
    ],
    "kaa": [
      "Túrk tilinde «bekâr» neni ańlatadı?",
      "Klassikalıq jalǵan dos sóz: bekâr = boydaq.",
      {
        "Ishsiz": "Jumıssız",
        "Bo'ydoq / turmush qurmagan": "Boydaq / turmıs qurmaǵan",
        "Bepul": "Biypul",
        "Band": "Bánt"
      }
    ],
    "tr": [
      "“bekâr” sözcüğünün anlamı nedir?",
      "bekâr = evli olmayan.",
      {
        "Ishsiz": "İşsiz",
        "Bo'ydoq / turmush qurmagan": "Evli olmayan",
        "Bepul": "Ücretsiz",
        "Band": "Meşgul"
      }
    ],
    "az": [
      "Türk dilində «bekâr» nə deməkdir?",
      "Klassik yalançı dost söz: bekâr = subay.",
      {
        "Ishsiz": "İşsiz",
        "Bo'ydoq / turmush qurmagan": "Subay / evlənməmiş",
        "Bepul": "Pulsuz",
        "Band": "Məşğul"
      }
    ],
    "tg": [
      "Дар туркӣ «bekâr» чӣ маъно дорад?",
      "Калимаи фиребанда: bekâr = муҷаррад.",
      {
        "Ishsiz": "Бекор",
        "Bo'ydoq / turmush qurmagan": "Муҷаррад / оиладорнашуда",
        "Bepul": "Ройгон",
        "Band": "Банд"
      }
    ]
  },
  "c1-ex-g-7-2": {
    "en": [
      "“More slowly”: Biraz ___ konuşun.",
      "yavaş = slowly."
    ],
    "ru": [
      "«Помедленнее»: Biraz ___ konuşun.",
      "yavaş = медленно."
    ],
    "kk": [
      "«Баяуырақ»: Biraz ___ konuşun.",
      "yavaş = баяу."
    ],
    "kaa": [
      "«Ástenirek»: Biraz ___ konuşun.",
      "yavaş = ásten."
    ],
    "tr": [
      "“hızlı”nın zıt anlamlısıyla tamamlayın: Biraz ___ konuşun.",
      "yavaş = ağır ağır."
    ],
    "az": [
      "«Biraz asta»: Biraz ___ konuşun.",
      "yavaş = asta."
    ],
    "tg": [
      "«Оҳистатар»: Biraz ___ konuşun.",
      "yavaş = оҳиста."
    ]
  },
  "c1-ex-g-8-1": {
    "en": [
      "What does “Katma değer” mean?",
      "katma değer = added value.",
      {
        "Qo'shilgan qiymat": "Added value",
        "Soliq": "Tax",
        "Kredit": "Loan",
        "Xarajat": "Expense"
      }
    ],
    "ru": [
      "Что означает «Katma değer»?",
      "katma değer = добавленная стоимость.",
      {
        "Qo'shilgan qiymat": "Добавленная стоимость",
        "Soliq": "Налог",
        "Kredit": "Кредит",
        "Xarajat": "Расход"
      }
    ],
    "kk": [
      "«Katma değer» нені білдіреді?",
      "katma değer = қосылған құн.",
      {
        "Qo'shilgan qiymat": "Қосылған құн",
        "Soliq": "Салық",
        "Kredit": "Несие",
        "Xarajat": "Шығын"
      }
    ],
    "kaa": [
      "«Katma değer» neni bildiredi?",
      "katma değer = qosılǵan qun.",
      {
        "Qo'shilgan qiymat": "Qosılǵan qun",
        "Soliq": "Salıq",
        "Kredit": "Kredit",
        "Xarajat": "Qárejet"
      }
    ],
    "tr": [
      "“Katma değer” ne anlama gelir?",
      "katma değer = üretimle eklenen değer.",
      {
        "Qo'shilgan qiymat": "Eklenen değer",
        "Soliq": "Vergi",
        "Kredit": "Kredi",
        "Xarajat": "Masraf"
      }
    ],
    "az": [
      "«Katma değer» nə deməkdir?",
      "katma değer = əlavə dəyər.",
      {
        "Qo'shilgan qiymat": "Əlavə dəyər",
        "Soliq": "Vergi",
        "Kredit": "Kredit",
        "Xarajat": "Xərc"
      }
    ],
    "tg": [
      "«Katma değer» чӣ маъно дорад?",
      "katma değer = арзиши иловашуда.",
      {
        "Qo'shilgan qiymat": "Арзиши иловашуда",
        "Soliq": "Андоз",
        "Kredit": "Қарз",
        "Xarajat": "Хароҷот"
      }
    ]
  },
  "c1-ex-g-8-2": {
    "en": [
      "“A new roadmap”: Yeni bir yol ___.",
      "yol haritası = roadmap."
    ],
    "ru": [
      "«Новая дорожная карта»: Yeni bir yol ___.",
      "yol haritası = дорожная карта."
    ],
    "kk": [
      "«Жаңа жол картасы»: Yeni bir yol ___.",
      "yol haritası."
    ],
    "kaa": [
      "«Jańa jol kartası»: Yeni bir yol ___.",
      "yol haritası."
    ],
    "tr": [
      "Ekonomik/stratejik tamlamayı tamamlayın: Yeni bir yol ___.",
      "yol haritası."
    ],
    "az": [
      "«Yeni yol xəritəsi»: Yeni bir yol ___.",
      "yol haritası."
    ],
    "tg": [
      "«Харитаи нави роҳ»: Yeni bir yol ___.",
      "yol haritası."
    ]
  },
  "c1-ex-g-9-1": {
    "en": [
      "How do you say “Tolerance” in Turkish?",
      "hoşgörü = tolerance."
    ],
    "ru": [
      "Как по-турецки «Толерантность / терпимость»?",
      "hoşgörü = толерантность."
    ],
    "kk": [
      "«Төзімділік / кеңпейілділік» түрікше не?",
      "hoşgörü = кеңпейілділік."
    ],
    "kaa": [
      "«Keńpeyillik» túrksha ne?",
      "hoşgörü = keńpeyillik."
    ],
    "tr": [
      "Farklılıklara saygı ve anlayış anlamına gelen sözcük hangisidir?",
      "hoşgörü = anlayış."
    ],
    "az": [
      "«Tolerantlıq / dözümlülük» türkcə nədir?",
      "hoşgörü = tolerantlıq."
    ],
    "tg": [
      "«Таҳаммулпазирӣ» ба туркӣ чӣ мешавад?",
      "hoşgörü = таҳаммулпазирӣ."
    ]
  },
  "c1-ex-g-9-2": {
    "en": [
      "“In a historical context”: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "ru": [
      "«В историческом контексте»: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "kk": [
      "«Тарихи контексте»: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "kaa": [
      "«Tariyxıy kontekstte»: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "tr": [
      "“bağlam” kelimesiyle tamamlayın: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "az": [
      "«Tarixi kontekstdə»: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ],
    "tg": [
      "«Дар заминаи таърихӣ»: Tarihsel ___ inceleyelim.",
      "bağlam + da = bağlamda."
    ]
  },
  "c1-ex-g-10-1": {
    "en": [
      "How do you say “Fluency” in Turkish?",
      "akıcılık = fluency."
    ],
    "ru": [
      "Как по-турецки «Беглость речи»?",
      "akıcılık = беглость."
    ],
    "kk": [
      "«Тіл еркіндігі / жатықтығы» түрікше не?",
      "akıcılık = тіл жатықтығы."
    ],
    "kaa": [
      "«Sózdiń erkinligi / júyriligi» túrksha ne?",
      "akıcılık = sóylew erkinligi."
    ],
    "tr": [
      "Konuşmanın duraksamadan, pürüzsüz sürmesi nedir?",
      "akıcılık = akıcı konuşma."
    ],
    "az": [
      "«Nitq səlisliyi» türkcə nədir?",
      "akıcılık = səlislik."
    ],
    "tg": [
      "«Равонии нутқ» ба туркӣ чӣ мешавад?",
      "akıcılık = равонӣ."
    ]
  },
  "c1-ex-g-10-2": {
    "en": [
      "“Congratulations on your perseverance”: Azminiz için ___.",
      "tebrikler = congratulations!"
    ],
    "ru": [
      "«Поздравляем с настойчивостью»: Azminiz için ___.",
      "tebrikler = поздравляем!"
    ],
    "kk": [
      "«Табандылығыңыз үшін құттықтаймыз»: Azminiz için ___.",
      "tebrikler = құттықтаймыз!"
    ],
    "kaa": [
      "«Talpınısıńız ushın qutlıqlaymız»: Azminiz için ___.",
      "tebrikler = qutlıqlaymız!"
    ],
    "tr": [
      "Tebrik sözcüğünü yazın: Azminiz için ___.",
      "tebrikler = kutlarız!"
    ],
    "az": [
      "«Əzminiz üçün təbrik edirik»: Azminiz için ___.",
      "tebrikler = təbriklər!"
    ],
    "tg": [
      "«Барои устувориатон табрик мегӯем»: Azminiz için ___.",
      "tebrikler = табрик!"
    ]
  }
};
export const EXAM_OKUMA_MAP: Record<string, { lessonId: string; orderInLevel: number; rqIdx: number; titleTr: string; uzOpts: string[] }> = {
  "a1-ex-o-1": {
    "lessonId": "a1-01",
    "orderInLevel": 1,
    "rqIdx": 1,
    "titleTr": "Yeni Bir Sınıf, Yeni Arkadaşlar",
    "uzOpts": [
      "Laylo Bokudan, Bekzod Toshkentdan",
      "Laylo Istanbuldan, Bekzod Samarqanddan",
      "Laylo Toshkentdan, Bekzod Bokudan",
      "Ikkalasi ham Anqaradan"
    ]
  },
  "a1-ex-o-2": {
    "lessonId": "a1-02",
    "orderInLevel": 2,
    "rqIdx": 2,
    "titleTr": "Küçük Kütüphanemiz",
    "uzOpts": [
      "Chiroqlar o'chiq bo'lgani uchun",
      "Hamma jim o'qigani uchun",
      "O'qituvchi uxlab yotgani uchun",
      "U yerda kitob yo'qligi uchun"
    ]
  },
  "a1-ex-o-3": {
    "lessonId": "a1-03",
    "orderInLevel": 3,
    "rqIdx": 3,
    "titleTr": "Komşum Murat Bey",
    "uzOpts": [
      "Oshxonada",
      "Kafeda",
      "Bog'da",
      "Do'konda"
    ]
  },
  "a1-ex-o-4": {
    "lessonId": "a1-04",
    "orderInLevel": 4,
    "rqIdx": 0,
    "titleTr": "Bir İş Günü ve Saatler",
    "uzOpts": [
      "7:00 da",
      "7:15 da",
      "8:00 da",
      "8:30 da"
    ]
  },
  "a1-ex-o-5": {
    "lessonId": "a1-05",
    "orderInLevel": 5,
    "rqIdx": 1,
    "titleTr": "Ailemizin Fotoğraf Albümü",
    "uzOpts": [
      "Ikki yil oldin",
      "Uch yil oldin",
      "Besh yil oldin",
      "O'n yil oldin"
    ]
  },
  "a1-ex-o-6": {
    "lessonId": "a1-06",
    "orderInLevel": 6,
    "rqIdx": 2,
    "titleTr": "Parkta Güzel Bir Öğleden Sonra",
    "uzOpts": [
      "Ikkalasi ham yuguryapti",
      "Qiz kitob o'qiyapti, akasi suratga olyapti",
      "Qiz qahva ichyapti, akasi uxlayapti",
      "Ikkalasi ham ovqat yeyapti"
    ]
  },
  "a1-ex-o-7": {
    "lessonId": "a1-07",
    "orderInLevel": 7,
    "rqIdx": 3,
    "titleTr": "Bizim Mahallemiz",
    "uzOpts": [
      "Uylar markazda bo'lgani uchun",
      "Uy oldida avtobus bekati bo'lgani uchun",
      "Metro bekatida yashagani uchun",
      "Mashinasi bo'lgani uchun"
    ]
  },
  "a1-ex-o-8": {
    "lessonId": "a1-08",
    "orderInLevel": 8,
    "rqIdx": 0,
    "titleTr": "İstanbul’a Yolculuk",
    "uzOpts": [
      "Avtobusda",
      "Piyoda",
      "Taksida",
      "Metroda"
    ]
  },
  "a1-ex-o-9": {
    "lessonId": "a1-09",
    "orderInLevel": 9,
    "rqIdx": 1,
    "titleTr": "Dört Mevsim ve Planlarım",
    "uzOpts": [
      "Maktab boshlangani uchun",
      "Havo juda issiq bo'lgani uchun",
      "Qor yog'gani uchun",
      "Do'stlari u yerda yashagani uchun"
    ]
  },
  "a1-ex-o-10": {
    "lessonId": "a1-10",
    "orderInLevel": 10,
    "rqIdx": 2,
    "titleTr": "Akşam Yemeği İçin Alışveriş",
    "uzOpts": [
      "Apelsin va shaftoli",
      "Olma, banan va uzum",
      "Anor va nok",
      "Gilos va qulupnay"
    ]
  },
  "a2-ex-o-1": {
    "lessonId": "a2-01",
    "orderInLevel": 1,
    "rqIdx": 1,
    "titleTr": "Unutulmaz Bir Bursa Gezisi",
    "uzOpts": [
      "Uludog'ga",
      "Tarixiy Ulu masjidga",
      "Muzeyga",
      "Restoranga"
    ]
  },
  "a2-ex-o-2": {
    "lessonId": "a2-02",
    "orderInLevel": 2,
    "rqIdx": 2,
    "titleTr": "Yeni Yıl Hedeflerim",
    "uzOpts": [
      "Antaliyaga",
      "Kappadokiyaga",
      "Izmirga",
      "Trabzonga"
    ]
  },
  "a2-ex-o-3": {
    "lessonId": "a2-03",
    "orderInLevel": 3,
    "rqIdx": 3,
    "titleTr": "Boğaz Kenarında Bir Kafe",
    "uzOpts": [
      "Uyga darrov qaytishdi",
      "Sohilda yarim soat sayr qilishdi",
      "Yana choy ichishdi",
      "Kinoga kirishdi"
    ]
  },
  "a2-ex-o-4": {
    "lessonId": "a2-04",
    "orderInLevel": 4,
    "rqIdx": 0,
    "titleTr": "Sürpriz Doğum Günü",
    "uzOpts": [
      "Ona uchun",
      "Selin uchun",
      "Aka uchun",
      "O'qituvchi uchun"
    ]
  },
  "a2-ex-o-5": {
    "lessonId": "a2-05",
    "orderInLevel": 5,
    "rqIdx": 1,
    "titleTr": "Bisiklet mi, Araba mı?",
    "uzOpts": [
      "Yomg'irda",
      "Tirbandlik paytida",
      "Qishda",
      "Kechasi"
    ]
  },
  "a2-ex-o-6": {
    "lessonId": "a2-06",
    "orderInLevel": 6,
    "rqIdx": 2,
    "titleTr": "Gönüllüler İçin Çevre Çağrısı",
    "uzOpts": [
      "Bir qopga",
      "Alohida qoplarga",
      "Yerga to'plab",
      "Qutiga solib"
    ]
  },
  "a2-ex-o-7": {
    "lessonId": "a2-07",
    "orderInLevel": 7,
    "rqIdx": 3,
    "titleTr": "Eczanede Küçük Bir Tavsiye",
    "uzOpts": [
      "Bir kun",
      "Ikki kun",
      "Uch kun",
      "Bir hafta"
    ]
  },
  "a2-ex-o-8": {
    "lessonId": "a2-08",
    "orderInLevel": 8,
    "rqIdx": 0,
    "titleTr": "Bir Sabah Rutininin Gücü",
    "uzOpts": [
      "5:30 da",
      "6:00 da",
      "7:00 da",
      "8:00 da"
    ]
  },
  "a2-ex-o-9": {
    "lessonId": "a2-09",
    "orderInLevel": 9,
    "rqIdx": 1,
    "titleTr": "Otelde İlk Günümüz",
    "uzOpts": [
      "2 daqiqa",
      "5 daqiqa",
      "15 daqiqa",
      "Yarim soat"
    ]
  },
  "a2-ex-o-10": {
    "lessonId": "a2-10",
    "orderInLevel": 10,
    "rqIdx": 2,
    "titleTr": "Fotoğrafçılık Kulübü",
    "uzOpts": [
      "O'nta",
      "O'n beshta",
      "Yigirmata",
      "Ellikta"
    ]
  },
  "b1-ex-o-1": {
    "lessonId": "b1-01",
    "orderInLevel": 1,
    "rqIdx": 1,
    "titleTr": "Zamanı Doğru Yönetmek",
    "uzOpts": [
      "Kechqurunga",
      "Ertalabki soatlarga",
      "Tushlikdan keyin",
      "Tun yarmiga"
    ]
  },
  "b1-ex-o-2": {
    "lessonId": "b1-02",
    "orderInLevel": 2,
    "rqIdx": 2,
    "titleTr": "Bir Şehir Daha Yaşanabilir Olsaydı",
    "uzOpts": [
      "Soliqlar",
      "Qo'shnichilik munosabatlari",
      "Shovqin",
      "Bozor narxlari"
    ]
  },
  "b1-ex-o-3": {
    "lessonId": "b1-03",
    "orderInLevel": 3,
    "rqIdx": 3,
    "titleTr": "Küçük Bir İyiliğin Hikâyesi",
    "uzOpts": [
      "Katta muammoga",
      "Unutilmas xotiraga",
      "Kechikish sababiga",
      "Ish taklifiga"
    ]
  },
  "b1-ex-o-4": {
    "lessonId": "b1-04",
    "orderInLevel": 4,
    "rqIdx": 0,
    "titleTr": "İstanbul’da Vapur Yolculuğu",
    "uzOpts": [
      "10 daqiqa",
      "20 daqiqa",
      "45 daqiqa",
      "1 soat"
    ]
  },
  "b1-ex-o-5": {
    "lessonId": "b1-05",
    "orderInLevel": 5,
    "rqIdx": 1,
    "titleTr": "Uzaktan Eğitimin İki Yüzü",
    "uzOpts": [
      "Transport va vaqt tejalishi",
      "Hech qanday internet kerak emasligi",
      "Uy vazifasi berilmasligi",
      "Darslar qisqarishi"
    ]
  },
  "b1-ex-o-6": {
    "lessonId": "b1-06",
    "orderInLevel": 6,
    "rqIdx": 2,
    "titleTr": "İlk İş Deneyiminden Dersler",
    "uzOpts": [
      "Raqobatchilardan",
      "Jamoadoshlaridan",
      "Mijozlardan",
      "Internetdan"
    ]
  },
  "b1-ex-o-7": {
    "lessonId": "b1-07",
    "orderInLevel": 7,
    "rqIdx": 3,
    "titleTr": "Seyahat Öncesi Hazırlık Rehberi",
    "uzOpts": [
      "Taksi raqamini",
      "Jamoat transporti kartasini",
      "Yangi chamadonni",
      "Esdalik sovg'asini"
    ]
  },
  "b1-ex-o-8": {
    "lessonId": "b1-08",
    "orderInLevel": 8,
    "rqIdx": 0,
    "titleTr": "Sessizliğin İçindeki Sesler",
    "uzOpts": [
      "Katta savdo markaziga",
      "Tog' etagidagi kichik mehmonxonaga",
      "Dengiz portiga",
      "Yirik mehmonxonaga"
    ]
  },
  "b1-ex-o-9": {
    "lessonId": "b1-09",
    "orderInLevel": 9,
    "rqIdx": 1,
    "titleTr": "Dedemin Eski Radyosu",
    "uzOpts": [
      "Eski xalq qo'shiqlarining hikoyalarini",
      "Matematika masalalarini",
      "Ob-havo ma'lumotini",
      "Sayohat rejalarini"
    ]
  },
  "b1-ex-o-10": {
    "lessonId": "b1-10",
    "orderInLevel": 10,
    "rqIdx": 2,
    "titleTr": "Misafirperverlik: Ortak Bir Değer",
    "uzOpts": [
      "Boylikni ko'rsatishning",
      "Qarshimizdagi insonga “sen men uchun qadrlisan” deyishning",
      "Vaqtni tez o'tkazishning",
      "Rasmiy kelishuv tuzishning"
    ]
  },
  "b2-ex-o-1": {
    "lessonId": "b2-01",
    "orderInLevel": 1,
    "rqIdx": 1,
    "titleTr": "Tarihi Kervansarayın Yeniden Açılışı",
    "uzOpts": [
      "Madaniyat vazirligi va mahalliy universitet arxitektura fakulteti",
      "Shahar hokimiyati va xususiy mehmonxona",
      "Xalqaro bank va sayyohlik agentligi",
      "Faqat mahalliy ustalar va ko'ngillilar"
    ]
  },
  "b2-ex-o-2": {
    "lessonId": "b2-02",
    "orderInLevel": 2,
    "rqIdx": 2,
    "titleTr": "Uluslararası Konferans Hazırlıkları",
    "uzOpts": [
      "Uch nafar tajribali tarjimon",
      "Ikki nafar talaba",
      "Beshta onlayn tarjimon",
      "Bitta maslahatchi"
    ]
  },
  "b2-ex-o-3": {
    "lessonId": "b2-03",
    "orderInLevel": 3,
    "rqIdx": 3,
    "titleTr": "Belediye Başkanının Basın Açıklaması",
    "uzOpts": [
      "Ekologik grantlardan",
      "Faqat avtobus chiptalaridan",
      "Xorijiy qarzdan",
      "Mahalliy do'konlar solig'idan"
    ]
  },
  "b2-ex-o-4": {
    "lessonId": "b2-04",
    "orderInLevel": 4,
    "rqIdx": 0,
    "titleTr": "Zorluklara Rağmen Yeşil Şehir Hedefi",
    "uzOpts": [
      "Sport bilan shug'ullanish odati",
      "Chiqindilarni qayta ishlash odati",
      "Kitob o'qish odati",
      "Chet tillarini o'rganish odati"
    ]
  },
  "b2-ex-o-5": {
    "lessonId": "b2-05",
    "orderInLevel": 5,
    "rqIdx": 1,
    "titleTr": "Dijital Not Alma ve Hafıza Araştırması",
    "uzOpts": [
      "Qo'lda qog'ozga yozgan guruh",
      "Faqat ovoz yozib olgan guruh",
      "Kompyuterda tez yozgan guruh",
      "Ikkala guruh bir xil ball olgan"
    ]
  },
  "b2-ex-o-6": {
    "lessonId": "b2-06",
    "orderInLevel": 6,
    "rqIdx": 2,
    "titleTr": "Bir Girişimcinin Geriye Dönük Değerlendirmesi",
    "uzOpts": [
      "Darhol katta ofis olishni",
      "Mahsulot yaratish jarayonining tezroq ketishini",
      "Hech qachon ishlamaslikni",
      "Reklamadan voz kechishni"
    ]
  },
  "b2-ex-o-7": {
    "lessonId": "b2-07",
    "orderInLevel": 7,
    "rqIdx": 3,
    "titleTr": "Kurumsal İş Birliği Teklif Mektubu",
    "uzOpts": [
      "Pochta orqali qog'oz yuborib",
      "Keyingi yili uchrashib",
      "Telefon SMS orqali",
      "Qulay sanada onlayn uchrashuvda"
    ]
  },
  "b2-ex-o-8": {
    "lessonId": "b2-08",
    "orderInLevel": 8,
    "rqIdx": 0,
    "titleTr": "Başarılı Takım Çalışmasının Sırrı",
    "uzOpts": [
      "Ish vaqti qisqaradi",
      "Muammolarga ancha ijodiy yechimlar topiladi",
      "Hech qanday xato bo'lmaydi",
      "Maoshlar avtomatik oshadi"
    ]
  },
  "b2-ex-o-9": {
    "lessonId": "b2-09",
    "orderInLevel": 9,
    "rqIdx": 1,
    "titleTr": "Dijital Medya Okuryazarlığı ve Çevre Bilinci",
    "uzOpts": [
      "Darhol ko'p guruhlarga yuborishni",
      "Faqat sarlavhasini o'qishni",
      "Ishonchli ilmiy manbalardan tekshirib ko'rishni",
      "Izohlarni yopib qo'yishni"
    ]
  },
  "b2-ex-o-10": {
    "lessonId": "b2-10",
    "orderInLevel": 10,
    "rqIdx": 2,
    "titleTr": "Etkili Tartışma ve İkna Sanatının İlkeleri",
    "uzOpts": [
      "Statistik ma'lumotlar va aniq misollar",
      "Faqat hissiy iboralar",
      "Baland kulgi",
      "Uzun jimlik"
    ]
  },
  "c1-ex-o-1": {
    "lessonId": "c1-01",
    "orderInLevel": 1,
    "rqIdx": 1,
    "titleTr": "Dilin Hafızası: Deyimler ve Atasözleri",
    "uzOpts": [
      "Eng uzun so'zlarni tez talaffuz qilish",
      "Turg'un ifodalarni kontekstda to'g'ri ilg'ay olish",
      "Barcha kitoblarni tarjima qilish",
      "Shevalarda yozishni o'rganish"
    ]
  },
  "c1-ex-o-2": {
    "lessonId": "c1-02",
    "orderInLevel": 2,
    "rqIdx": 2,
    "titleTr": "Edebi Üslupta İmgenin ve Sessizliğin Gücü",
    "uzOpts": [
      "Matnning ishonchliligiga putur yetkazadi",
      "Matnni klassik asarga aylantiradi",
      "Tarjimani osonlashtiradi",
      "O'qish tezligini oshiradi"
    ]
  },
  "c1-ex-o-3": {
    "lessonId": "c1-03",
    "orderInLevel": 3,
    "rqIdx": 3,
    "titleTr": "Akademik Metinlerde Bağlaçların Mimari Rolü",
    "uzOpts": [
      "Tez yozish qobiliyatining",
      "Badiiy iste'dodning",
      "Kuchli xotiraning",
      "Intizomli tafakkurning"
    ]
  },
  "c1-ex-o-4": {
    "lessonId": "c1-04",
    "orderInLevel": 4,
    "rqIdx": 0,
    "titleTr": "Eleştirel Düşünce ve Nesnel Yorum Sanatı",
    "uzOpts": [
      "Asarni butunlay rad etishni",
      "Kuchli jihatlarni adolat bilan e'tirof etib, kamchiliklarni asosli ko'rsatishni",
      "Faqat maqtovlar yozishni",
      "Muallif hayotini muhokama qilishni"
    ]
  },
  "c1-ex-o-5": {
    "lessonId": "c1-05",
    "orderInLevel": 5,
    "rqIdx": 1,
    "titleTr": "Diplomatik Dilde İncelik ve Kesinlik",
    "uzOpts": [
      "Shartnoma tuzmaslik uchun",
      "Xatolarni yashirish uchun",
      "Tomonlarga harakat erkinligi (manyovr maydoni) qoldirish uchun",
      "Tarjimon ishini murakkablashtirish uchun"
    ]
  },
  "c1-ex-o-6": {
    "lessonId": "c1-06",
    "orderInLevel": 6,
    "rqIdx": 2,
    "titleTr": "Kürsüde İkna: Hitabet Sanatının Üç Direği",
    "uzOpts": [
      "Muhim xabarlarning xotirada muhrlanishiga",
      "Nutqni imkon qadar uzaytirishga",
      "Tinglovchilarni uxlashiga",
      "Savollarni kamaytirishga"
    ]
  },
  "c1-ex-o-7": {
    "lessonId": "c1-07",
    "orderInLevel": 7,
    "rqIdx": 3,
    "titleTr": "Türkçe ve Özbekçe Arasındaki Yalancı Eş Değerler",
    "uzOpts": [
      "Bitta tilni unutishga olib keladi",
      "Faqat yodlash tezligini oshiradi",
      "Grammatikadan qochishga yordam beradi",
      "Ko'chirish xatolarini oldini oladi va til boyligini chuqur anglatadi"
    ]
  },
  "c1-ex-o-8": {
    "lessonId": "c1-08",
    "orderInLevel": 8,
    "rqIdx": 0,
    "titleTr": "Dönüşüm Çağında Liderlik ve İnovasyon",
    "uzOpts": [
      "Qattiq nazorat tizimi",
      "Moslashuvchan (chaqqon) liderlik",
      "Yolg'iz qaror qabul qilish",
      "Qog'ozbozlikka asoslangan tartib"
    ]
  },
  "c1-ex-o-9": {
    "lessonId": "c1-09",
    "orderInLevel": 9,
    "rqIdx": 1,
    "titleTr": "İpek Yolu’nun Ortak Düşünce Mirası",
    "uzOpts": [
      "Parij, London va Rim",
      "Tokio va Pekin",
      "Samarqand, Buxoro, Xuroson va Anadolu",
      "Qohira va Iskandariya"
    ]
  },
  "c1-ex-o-10": {
    "lessonId": "c1-10",
    "orderInLevel": 10,
    "rqIdx": 2,
    "titleTr": "A1’den C1’e: Yaşam Boyu Dil Yolculuğu",
    "uzOpts": [
      "U sertifikat bilan tugaydigan bekat emas",
      "U bir oyda to'liq tugaydi",
      "U faqat yosh bolalarga xos",
      "U faqat grammatika yodlashdan iborat"
    ]
  }
};
