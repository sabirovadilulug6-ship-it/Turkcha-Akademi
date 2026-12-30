import type { LanguageId } from './i18n';
import type { ReadingPack, SpeakingPack, WritingPack } from '../types/academy';
import { getStaticReadingTranslation } from './reading-i18n';
import { getStaticWritingTranslation } from './writing-i18n';
import { getStaticSpeakingTranslation } from './speaking-i18n';

type NonUzLang = Exclude<LanguageId, 'uz'>;

interface ReadingTaskTranslation {
  titleUz: string;
  translationUz: string;
  keyWords: string[];
  questions: Array<{ promptUz: string; options: string[] }>;
}

interface WritingTaskTranslation {
  titleUz: string;
  scenarioUz: string;
  keyPhrases: string[];
  checklistUz: string[];
  modelAnswerUz?: string;
}

interface SpeakingTaskTranslation {
  titleUz: string;
  scenarioUz: string;
  phrases: Array<{ uz: string; tipUz: string }>;
  roleplaySpeaker?: string;
  roleplayPromptUz: string;
  suggestedReplies: string[];
}

const WORD_UNIT: Record<LanguageId, string> = {
  uz: 'soʻz',
  ru: 'слов',
  en: 'words',
  tg: 'калима',
  kaa: 'sóz',
  kk: 'сөз',
  az: 'söz',
  tr: 'kelime',
};

const READING_TASKS_I18N: Record<string, Partial<Record<NonUzLang, ReadingTaskTranslation>>> = {
  'a1-01': {
    ru: {
      titleUz: 'Новый класс, новые друзья',
      translationUz:
        'Привет! Меня зовут Лейла. Сегодня первый день курсов турецкого языка. В нашем классе восемь учеников. Я из Азербайджана, приехала из Баку. Рядом со мной сидит Бекзод; он из Узбекистана, приехал из Ташкента. Наша учительница — очень приветливая женщина. Её зовут Селин. В начале урока все говорят «Доброе утро!» и представляются. Мы очень рады знакомству друг с другом.',
      keyWords: ['первый день', 'приветливый, улыбчивый', 'представляться'],
      questions: [
        { promptUz: 'Сколько учеников в классе?', options: ['Шесть', 'Семь', 'Восемь', 'Десять'] },
        {
          promptUz: 'Откуда приехали Лейла и Бекзод?',
          options: [
            'Лейла из Баку, Бекзод из Ташкента',
            'Лейла из Стамбула, Бекзод из Самарканда',
            'Лейла из Ташкента, Бекзод из Баку',
            'Оба из Анкары',
          ],
        },
        {
          promptUz: 'Как зовут учительницу и какая она?',
          options: ['Айше, строгая женщина', 'Селин, приветливая женщина', 'Дилноза, студентка', 'Элиф, врач'],
        },
        {
          promptUz: 'Что все говорят в начале урока?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    en: {
      titleUz: 'A New Class, New Friends',
      translationUz:
        'Hello! My name is Leyla. Today is the first day of the Turkish course. There are eight students in our class. I am from Azerbaijan and I come from Baku. Bekzod sits next to me; he is from Uzbekistan and comes from Tashkent. Our teacher is a very cheerful woman. Her name is Selin. At the start of the lesson everyone says “Good morning!” and introduces themselves. We are very glad to meet one another.',
      keyWords: ['first day', 'cheerful, friendly', 'to introduce oneself'],
      questions: [
        { promptUz: 'How many students are in the class?', options: ['Six', 'Seven', 'Eight', 'Ten'] },
        {
          promptUz: 'Where are Leyla and Bekzod from?',
          options: [
            'Leyla from Baku, Bekzod from Tashkent',
            'Leyla from Istanbul, Bekzod from Samarkand',
            'Leyla from Tashkent, Bekzod from Baku',
            'Both from Ankara',
          ],
        },
        {
          promptUz: 'What is the teacher’s name and personality?',
          options: ['Ayşe, strict woman', 'Selin, cheerful woman', 'Dilnoza, student', 'Elif, doctor'],
        },
        {
          promptUz: 'What does everyone say at the beginning of class?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    tg: {
      titleUz: 'Синфи нав, дӯстони нав',
      translationUz:
        'Салом! Номи ман Лайло аст. Имрӯз рӯзи аввали курси забони туркӣ аст. Дар синфи мо ҳашт хонанда ҳаст. Ман аз Озарбойҷон ва аз Боку мебошам. Дар паҳлӯи ман Бекзод мешинад; ӯ аз Ӯзбекистон ва аз Тошканд аст. Муаллимаи мо зани хеле хушчақчақ аст. Номи ӯ Селин аст. Дар аввали дарс ҳама «Субҳ ба хайр!» мегӯянд ва худро муаррифӣ мекунанд.',
      keyWords: ['рӯзи аввал', 'хушчақчақ, кушодачеҳра', 'худро муаррифӣ кардан'],
      questions: [
        { promptUz: 'Дар синф чанд хонанда ҳаст?', options: ['Шаш', 'Ҳафт', 'Ҳашт', 'Даҳ'] },
        {
          promptUz: 'Лайло ва Бекзод аз куҷо омадаанд?',
          options: [
            'Лайло аз Боку, Бекзод аз Тошканд',
            'Лайло аз Истанбул, Бекзод аз Самарқанд',
            'Лайло аз Тошканд, Бекзод аз Боку',
            'Ҳар ду аз Анкара',
          ],
        },
        {
          promptUz: 'Номи муаллима кист ва ӯ чӣ гуна инсон аст?',
          options: ['Айше, зани ҷиддӣ', 'Селин, зани хушчақчақ', 'Дилноза, донишҷӯ', 'Элиф, духтур'],
        },
        {
          promptUz: 'Дар аввали дарс ҳама чӣ мегӯянд?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    kaa: {
      titleUz: 'Jańa klass, jańa doslar',
      translationUz:
        'Sálem! Meniń atım Layla. Búgin túrk tili kursınıń birinshi kúni. Klassımızda segiz oqıwshı bar. Men Ázerbayjannanman hám Bakudan kelemen. Janımda Bekzod otır; ol Ózbekstannan hám Tashkentten keledi. Muǵallimimiz júdá ashıq júzli hayal. Onıń atı Selin. Sabaq basında hámme «Qayırlı tań!» deydi hám ózin tanıstıradı.',
      keyWords: ['birinshi kúni', 'ashıq júzli, quwanıshlı', 'ózin tanıstırıw'],
      questions: [
        { promptUz: 'Klassta neshe oqıwshı bar?', options: ['Altaw', 'Jetew', 'Segiz', 'On'] },
        {
          promptUz: 'Layla hám Bekzod qayerden kelmekte?',
          options: [
            'Layla Bakudan, Bekzod Tashkentten',
            'Layla Istanbuldan, Bekzod Samarqandtan',
            'Layla Tashkentten, Bekzod Bakudan',
            'Ekewi de Anqaradan',
          ],
        },
        {
          promptUz: 'Muǵallimniń atı kim hám ol qanday insan?',
          options: ['Ayşe, qatań hayal', 'Selin, ashıq júzli hayal', 'Dilnoza, student', 'Elif, shıpaker'],
        },
        {
          promptUz: 'Sabaq basında hámme ne deydi?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    kk: {
      titleUz: 'Жаңа сынып, жаңа достар',
      translationUz:
        'Сәлем! Менің атым Ләйлә. Бүгін түрік тілі курсының бірінші күні. Сыныбымызда сегіз оқушы бар. Мен Әзербайжаннанмын және Бакуден келемін. Жанымда Бекзод отыр; ол Өзбекстаннан және Ташкенттен келеді. Мұғаліміміз өте ақжарқын әйел. Оның аты Селин. Сабақ басында бәрі «Қайырлы таң!» дейді және өзін таныстырады.',
      keyWords: ['бірінші күні', 'ақжарқын, күлімсіреген', 'өзін таныстыру'],
      questions: [
        { promptUz: 'Сыныпта неше оқушы бар?', options: ['Алтау', 'Жетеу', 'Сегіз', 'Он'] },
        {
          promptUz: 'Ләйлә мен Бекзод қайдан келген?',
          options: [
            'Ләйлә Бакуден, Бекзод Ташкенттен',
            'Ләйлә Ыстамбұлдан, Бекзод Самарқандтан',
            'Ләйлә Ташкенттен, Бекзод Бакуден',
            'Екеуі де Анкарадан',
          ],
        },
        {
          promptUz: 'Мұғалімнің аты кім және ол қандай адам?',
          options: ['Айше, қатал әйел', 'Селин, ақжарқын әйел', 'Дилноза, студент', 'Элиф, дәрігер'],
        },
        {
          promptUz: 'Сабақ басында бәрі не дейді?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    az: {
      titleUz: 'Yeni sinif, yeni dostlar',
      translationUz:
        'Salam! Mənim adım Leyladır. Bu gün türk dili kursunun ilk günüdür. Sinfimizdə səkkiz şagird var. Mən azərbaycanlıyam və Bakıdan gəlirəm. Yanımda Bekzod oturur; o özbəkistanlıdır və Daşkənddən gəlir. Müəllimimiz çox gülərüz qadındır. Onun adı Selindir. Dərsin əvvəlində hamı «Günaydın!» deyir və özünü təqdim edir.',
      keyWords: ['ilk günü', 'gülərüz, mehriban', 'özünü təqdim etmək'],
      questions: [
        { promptUz: 'Sinifdə neçə şagird var?', options: ['Altı', 'Yeddi', 'Səkkiz', 'On'] },
        {
          promptUz: 'Leyla və Bekzod haradan gəlirlər?',
          options: [
            'Leyla Bakıdan, Bekzod Daşkənddən',
            'Leyla İstanbuldan, Bekzod Səmərqənddən',
            'Leyla Daşkənddən, Bekzod Bakıdan',
            'İkisi də Ankaradan',
          ],
        },
        {
          promptUz: 'Müəllimin adı nədir və o necə insandır?',
          options: ['Ayşə, ciddi qadın', 'Selin, gülərüz qadın', 'Dilnoza, tələbə', 'Elif, həkim'],
        },
        {
          promptUz: 'Dərsin əvvəlində hamı nə deyir?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
    tr: {
      titleUz: 'Yeni Bir Sınıf, Yeni Arkadaşlar',
      translationUz:
        'Merhaba! Benim adım Leyla. Bugün Türkçe kursunun ilk günü. Sınıfımızda sekiz öğrenci var. Ben Azerbaycanlıyım ve Bakü’den geliyorum. Yanımda Bekzod oturuyor; o Özbekistanlı ve Taşkent’ten geliyor. Öğretmenimiz çok güler yüzlü bir kadın. Onun adı Selin. Ders başında herkes “Günaydın!” diyor ve kendini tanıtıyor.',
      keyWords: ['kursun ilk günü', 'neşeli, sıcakkanlı', 'adını ve memleketini söylemek'],
      questions: [
        { promptUz: 'Sınıfta kaç öğrenci var?', options: ['Altı', 'Yedi', 'Sekiz', 'On'] },
        {
          promptUz: 'Leyla ve Bekzod nereden geliyor?',
          options: [
            'Leyla Bakü’den, Bekzod Taşkent’ten',
            'Leyla İstanbul’dan, Bekzod Semerkant’tan',
            'Leyla Taşkent’ten, Bekzod Bakü’den',
            'İkisi de Ankara’dan',
          ],
        },
        {
          promptUz: 'Öğretmenin adı ne ve nasıl biri?',
          options: ['Ayşe, ciddi bir kadın', 'Selin, güler yüzlü bir kadın', 'Dilnoza, öğrenci', 'Elif, doktor'],
        },
        {
          promptUz: 'Ders başında herkes ne diyor?',
          options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        },
      ],
    },
  },
  'a1-02': {
    ru: {
      titleUz: 'Наша маленькая библиотека',
      translationUz:
        'На втором этаже нашей школы есть красивая библиотека. В библиотеке стоят большие стеллажи, а на полках — сотни книг. На столах есть лампы, а рядом со стульями — маленькие корзины. Ученики делают здесь домашнее задание и учат новые слова. В библиотеке мы не разговариваем, потому что все читают тихо. На стенах висят цветные плакаты и таблица турецкого алфавита. Эта комната — моё любимое место.',
      keyWords: ['полка', 'тихо, молча', 'плакат'],
      questions: [
        {
          promptUz: 'На каком этаже школы находится библиотека?',
          options: ['На первом этаже', 'На втором этаже', 'На третьем этаже', 'В подвале'],
        },
        {
          promptUz: 'Что стоит на столах?',
          options: ['Букеты цветов', 'Лампы', 'Тетради и сумки', 'Телевизоры'],
        },
        {
          promptUz: 'Почему в библиотеке не разговаривают?',
          options: [
            'Потому что выключен свет',
            'Потому что все читают тихо',
            'Потому что учитель спит',
            'Потому что там нет книг',
          ],
        },
        {
          promptUz: 'Что висит на стенах?',
          options: [
            'Часы и зеркало',
            'Цветные плакаты и таблица турецкого алфавита',
            'Карты и флаги',
            'Фотографии учеников',
          ],
        },
      ],
    },
    en: {
      titleUz: 'Our Small Library',
      translationUz:
        'There is a nice library on the second floor of our school. In the library there are big shelves with hundreds of books on them. On the desks there are lamps, and next to the chairs there are small baskets. Students do homework and learn new words here. We do not talk in the library because everyone reads quietly. Colorful posters and a Turkish alphabet chart hang on the walls. This room is my favorite place.',
      keyWords: ['shelf', 'quietly', 'poster'],
      questions: [
        {
          promptUz: 'Which floor of the school is the library on?',
          options: ['First floor', 'Second floor', 'Third floor', 'Basement'],
        },
        {
          promptUz: 'What is on the desks?',
          options: ['Bouquets of flowers', 'Lamps', 'Notebooks and bags', 'Televisions'],
        },
        {
          promptUz: 'Why don’t people talk in the library?',
          options: [
            'Because the lights are off',
            'Because everyone is reading quietly',
            'Because the teacher is sleeping',
            'Because there are no books',
          ],
        },
        {
          promptUz: 'What is hanging on the walls?',
          options: [
            'A clock and a mirror',
            'Colorful posters and the Turkish alphabet chart',
            'Maps and flags',
            'Photos of students',
          ],
        },
      ],
    },
    tg: {
      titleUz: 'Китобхонаи хурди мо',
      translationUz:
        'Дар ошёнаи дуюми мактаби мо китобхонаи зебое ҳаст. Дар китобхона рафҳои калон ва дар рафҳо садҳо китоб ҳастанд. Дар рӯи мизҳо чароғҳо, дар паҳлӯи курсиҳо сабадҳои хурд гузошта шудаанд. Хонандагон дар ин ҷо вазифаи хонагиро иҷро мекунанд ва калимаҳои нав меомӯзанд. Дар китобхона гап намезанем, чунки ҳама ором мехонанд.',
      keyWords: ['раф', 'ором, бесадо', 'плакат'],
      questions: [
        {
          promptUz: 'Китобхона дар ошёнаи чандуми мактаб ҷойгир аст?',
          options: ['Ошёнаи якум', 'Ошёнаи дуюм', 'Ошёнаи сеюм', 'Таҳхона'],
        },
        {
          promptUz: 'Дар рӯи мизҳо чӣ ҳаст?',
          options: ['Гулдастаҳо', 'Чароғҳо', 'Дафтар ва ҷузвдонҳо', 'Телевизорҳо'],
        },
        {
          promptUz: 'Чаро дар китобхона гап намезананд?',
          options: [
            'Чунки чароғҳо хомӯшанд',
            'Чунки ҳама ором мехонанд',
            'Чунки муаллим хоб аст',
            'Чунки дар он ҷо китоб нест',
          ],
        },
        {
          promptUz: 'Дар деворҳо чӣ овезон аст?',
          options: [
            'Соат ва оина',
            'Плакатҳои рангоранг ва ҷадвали алифбои туркӣ',
            'Харитаҳо ва парчамҳо',
            'Аксҳои хонандагон',
          ],
        },
      ],
    },
    kaa: {
      titleUz: 'Kishi kitapxanamız',
      translationUz:
        'Mektebimizdiń ekinshi qabatında shıraylı kitapxana bar. Kitapxanada úlken sóreler hám sórelerde júzlegen kitaplar tur. Stollardıń ústinde shıraqlar, orındıqlardıń janında kishi sebetler bar. Oqıwshılar bul jerde úy jumısın isleydi hám jańa sózler úyrenedi. Kitapxanada sóylespeymiz, sebebi hámme tınısh oqıydı.',
      keyWords: ['sóre', 'tınısh, únsiz', 'plakat'],
      questions: [
        {
          promptUz: 'Kitapxana mekteptiń neshenshi qabatında jaylasqan?',
          options: ['Birinshi qabatında', 'Ekinshi qabatında', 'Úshinshi qabatında', 'Jertólede'],
        },
        {
          promptUz: 'Stollardıń ústinde neler bar?',
          options: ['Gúl dásteleri', 'Shıraqlar', 'Dápter hám sumkalar', 'Televizorlar'],
        },
        {
          promptUz: 'Kitapxanada nege sóylespeydi?',
          options: [
            'Shıraqlar óshkeni ushın',
            'Hámme tınısh oqıǵanı ushın',
            'Muǵallim uyqlap atırǵanı ushın',
            'Ol jerde kitap joqlıǵı ushın',
          ],
        },
        {
          promptUz: 'Diywallarda neler ilingen?',
          options: [
            'Saat hám ayna',
            'Reńli plakatlar hám túrk álipbesi kestesi',
            'Kartalar hám bayraqlar',
            'Oqıwshılar súwretleri',
          ],
        },
      ],
    },
    kk: {
      titleUz: 'Кішкентай кітапханамыз',
      translationUz:
        'Мектебіміздің екінші қабатында әдемі кітапхана бар. Кітапханада үлкен сөрелер және сөрелерде жүздеген кітап тұр. Үстелдердің үстінде шамдар, орындықтардың жанында кішкентай себеттер бар. Оқушылар мұнда үй тапсырмасын орындайды және жаңа сөздер үйренеді. Кітапханада сөйлеспейміз, өйткені бәрі тыныш оқиды.',
      keyWords: ['сөре', 'тыныш, үнсіз', 'плакат'],
      questions: [
        {
          promptUz: 'Кітапхана мектептің нешінші қабатында орналасқан?',
          options: ['Бірінші қабатында', 'Екінші қабатында', 'Үшінші қабатында', 'Жертөледе'],
        },
        {
          promptUz: 'Үстелдердің үстінде нелер бар?',
          options: ['Гүл шоқтары', 'Шамдар', 'Дәптер мен сөмкелер', 'Теледидарлар'],
        },
        {
          promptUz: 'Кітапханада неге сөйлеспейді?',
          options: [
            'Шамдар сөніп тұрғандықтан',
            'Бәрі тыныш оқығандықтан',
            'Мұғалім ұйықтап жатқандықтан',
            'Ол жерде кітап жоқ болғандықтан',
          ],
        },
        {
          promptUz: 'Қабырғаларда нелер ілулі?',
          options: [
            'Сағат пен айна',
            'Түрлі-түсті плакаттар мен түрік әліпбиі кестесі',
            'Карталар мен тулар',
            'Оқушылардың суреттері',
          ],
        },
      ],
    },
    az: {
      titleUz: 'Kiçik kitabxanamız',
      translationUz:
        'Məktəbimizin ikinci mərtəbəsində gözəl bir kitabxana var. Kitabxanada böyük rəflər və rəflərdə yüzlərlə kitab durur. Masaların üstündə lampalar, stulların yanında isə kiçik səbətlər var. Şagirdlər burada ev tapşırığı edir və yeni sözlər öyrənirlər. Kitabxanada danışmırıq, çünki hamı sakitcə oxuyur.',
      keyWords: ['rəf', 'sakitcə', 'plakat'],
      questions: [
        {
          promptUz: 'Kitabxana məktəbin neçənci mərtəbəsində yerləşir?',
          options: ['Birinci mərtəbəsində', 'İkinci mərtəbəsində', 'Üçüncü mərtəbəsində', 'Zirzəmidə'],
        },
        {
          promptUz: 'Masaların üstündə nələr var?',
          options: ['Gül dəstələri', 'Lampalar', 'Dəftər və çantalar', 'Televizorlar'],
        },
        {
          promptUz: 'Kitabxanada niyə danışmırlar?',
          options: [
            'İşıqlar sönülü olduğu üçün',
            'Hamı sakitcə oxuduğu üçün',
            'Müəllim yatdığı üçün',
            'Orada kitab olmadığı üçün',
          ],
        },
        {
          promptUz: 'Divarlarda nələr asılıb?',
          options: [
            'Saat və güzgü',
            'Rəngli plakatlar və türk əlifbası cədvəli',
            'Xəritələr və bayraqlar',
            'Şagird şəkilləri',
          ],
        },
      ],
    },
    tr: {
      titleUz: 'Küçük Kütüphanemiz',
      translationUz:
        'Okulumuzun ikinci katında güzel bir kütüphane var. Kütüphanede büyük raflar ve raflarda yüzlerce kitap duruyor. Masaların üzerinde lambalar, sandalyelerin yanında ise küçük sepetler var. Öğrenciler burada ödev yapıyor ve yeni kelimeler öğreniyor. Kütüphanede konuşmuyoruz; çünkü herkes sessizce okuyor.',
      keyWords: ['kitap konulan bölüm', 'konuşmadan, gürültüsüz', 'duvar afişi'],
      questions: [
        {
          promptUz: 'Kütüphane okulun kaçıncı katındadır?',
          options: ['Birinci katında', 'İkinci katında', 'Üçüncü katında', 'Bodrum katında'],
        },
        {
          promptUz: 'Masaların üzerinde ne var?',
          options: ['Çiçek buketleri', 'Lambalar', 'Defterler ve çantalar', 'Televizyonlar'],
        },
        {
          promptUz: 'Kütüphanede neden konuşulmuyor?',
          options: [
            'Işıklar kapalı olduğu için',
            'Herkes sessizce okuduğu için',
            'Öğretmen uyuduğu için',
            'Orada kitap olmadığı için',
          ],
        },
        {
          promptUz: 'Duvarlarda neler asılı?',
          options: [
            'Saat ve ayna',
            'Renkli afişler ve Türkçe alfabe tablosu',
            'Haritalar ve bayraklar',
            'Öğrenci fotoğrafları',
          ],
        },
      ],
    },
  },
};

const WRITING_TASKS_I18N: Record<string, Partial<Record<NonUzLang, WritingTaskTranslation>>> = {
  'a1-01': {
    ru: {
      titleUz: 'Короткое сообщение для знакомства',
      scenarioUz:
        'Сегодня первый день курсов турецкого языка. Поздоровайтесь в групповом чате, напишите ваше имя, откуда вы, и что рады знакомству по-турецки.',
      keyPhrases: ['Привет', 'Меня зовут', 'я из / еду из', 'Приятно познакомиться'],
      checklistUz: [
        'Начните с приветствия',
        'Чётко укажите своё имя и город',
        'Начинайте предложения с заглавной буквы и ставьте точку в конце',
      ],
      modelAnswerUz:
        'Привет! Меня зовут Азиз. Я из Узбекистана, приехал из Ташкента. Сегодня первый день курсов турецкого языка. Очень рад знакомству со всеми вами. Хороших уроков!',
    },
    en: {
      titleUz: 'A Short Self-Introduction Message',
      scenarioUz:
        'It is the first day of your Turkish course. Greet everyone in the group chat, write your name, where you are from, and say you are glad to meet them in Turkish.',
      keyPhrases: ['Hello', 'My name is', 'I come from', 'Nice to meet you'],
      checklistUz: [
        'Start with a greeting phrase',
        'Clearly include your name and city',
        'Capitalize sentences and end them with a period',
      ],
      modelAnswerUz:
        'Hello! My name is Aziz. I am from Uzbekistan and I come from Tashkent. Today is the first day of the Turkish course. Very nice to meet you all. Have great lessons!',
    },
    tg: {
      titleUz: 'Паёми кӯтоҳи шиносоӣ',
      scenarioUz:
        'Имрӯз рӯзи аввали курси забони туркӣ аст. Дар гурӯҳи чат салом диҳед, номи худ, аз куҷо буданатон ва хушнуд буданатонро аз шиносоӣ ба туркӣ нависед.',
      keyPhrases: ['Салом', 'Номи ман', 'меоям', 'Аз шиносоӣ хушнудам'],
      checklistUz: [
        'Бо ибораи саломдиҳӣ оғоз кунед',
        'Ном ва шаҳратонро аниқ нависед',
        'Ҷумлаҳоро бо ҳарфи калон сар карда, бо нуқта тамом кунед',
      ],
      modelAnswerUz:
        'Салом! Номи ман Азиз. Ман аз Ӯзбекистон ва аз Тошканд меоям. Имрӯз рӯзи аввали курси забони туркӣ аст. Аз шиносоӣ бо ҳамаи шумо хеле хушнудам!',
    },
    kaa: {
      titleUz: 'Ózińizdi tanıstırıwshı qısqa xabar',
      scenarioUz:
        'Túrk tili kursınıń birinshi kúnindesiz. Topar chatında sálemlesiń, atıńızdı, qayerden ekenińizdi hám tanısıwdan quwanıshlı ekenińizdi túrksha jazıń.',
      keyPhrases: ['Sálem', 'Meniń atım', 'kelemen', 'Tanısqanımnan quwanıshlıman'],
      checklistUz: [
        'Sálemlesiw sózi menen baslań',
        'Atıńız hám qalańızdı anıq jazıń',
        'Gáplerdi bas hárip penen baslap, noqat penen tamamlań',
      ],
      modelAnswerUz:
        'Sálem! Meniń atım Aziz. Men Ózbekstannanman hám Tashkentten kelemen. Búgin túrk tili kursınıń birinshi kúni. Bársháńız benen tanısqanımnan júdá quwanıshlıman!',
    },
    kk: {
      titleUz: 'Өзіңізді таныстыратын қысқа хабарлама',
      scenarioUz:
        'Түрік тілі курсының бірінші күніндесіз. Топтық чатта сәлемдесіп, атыңызды, қайдан екеніңізді және танысқаныңызға қуанышты екеніңізді түрік тілінде жазыңыз.',
      keyPhrases: ['Сәлем', 'Менің атым', 'келемін', 'Танысқаныма қуаныштымын'],
      checklistUz: [
        'Сәлемдесу сөзімен бастаңыз',
        'Атыңыз бен қалаңызды анық жазыңыз',
        'Сөйлемдерді бас әріппен бастап, нүктемен аяқтаңыз',
      ],
      modelAnswerUz:
        'Сәлем! Менің атым Азиз. Мен Өзбекстаннанмын және Ташкенттен келемін. Бүгін түрік тілі курсының бірінші күні. Барлығыңызбен танысқаныма өте қуаныштымын!',
    },
    az: {
      titleUz: 'Özünüzü təqdim edən qısa mesaj',
      scenarioUz:
        'Türk dili kursunun ilk günündəsiniz. Qrup çatında salamlaşın, adınızı, haradan olduğunuzu və tanış olduğunuza şad olduğunuzu türkcə yazın.',
      keyPhrases: ['Salam', 'Mənim adım', 'gəlirəm', 'Tanış olduğuma şadam'],
      checklistUz: [
        'Salamlaşma ifadəsi ilə başlayın',
        'Adınızı və şəhərinizi dəqiq yazın',
        'Cümlələri böyük hərflə başlayıb nöqtə ilə bitirin',
      ],
      modelAnswerUz:
        'Salam! Mənim adım Azizdir. Mən Özbəkistandanam və Daşkənddən gəlirəm. Bu gün türk dili kursunun ilk günüdür. Hamınızla tanış olduğuma çox şadam!',
    },
    tr: {
      titleUz: 'Kendinizi tanıtan kısa bir mesaj',
      scenarioUz:
        'Türkçe kursunun ilk günündesiniz. Grup sohbetinde selam verin; adınızı, nereden geldiğinizi ve tanıştığınıza memnun olduğunuzu Türkçe yazın.',
      keyPhrases: ['Selam', 'İsmim', 'geliyorum', 'Tanışmaktan mutluyum'],
      checklistUz: [
        'Bir selamlaşma ifadesiyle başlayın',
        'Adınızı ve şehrinizi açıkça yazın',
        'Cümlelere büyük harfle başlayıp nokta ile bitirin',
      ],
      modelAnswerUz:
        'Merhaba! Benim adım Aziz. Ben Özbekistanlıyım ve Taşkent’ten geliyorum. Bugün Türkçe kursunun ilk günü. Hepinizle tanıştığıma çok memnun oldum. İyi dersler!',
    },
  },
  'a1-02': {
    ru: {
      titleUz: 'Опишите свою комнату или класс',
      scenarioUz:
        'Кратко опишите, что есть и чего нет в вашей комнате или библиотеке, используя конструкции «var / yok» и суффиксы множественного числа (-lar/-ler).',
      keyPhrases: ['есть', 'нет', 'книги', 'стол'],
      checklistUz: [
        'Перечислите минимум 3 предмета',
        'Укажите, что есть и чего нет',
        'Правильно используйте множественное число (-lar/-ler)',
      ],
      modelAnswerUz:
        'В моей комнате есть один стол и два стула. На столе есть книги, тетради и ручки. В комнате нет телевизора, но есть маленький компьютер. Моя комната очень чистая и светлая.',
    },
    en: {
      titleUz: 'Describe Your Room or Classroom',
      scenarioUz:
        'Briefly describe what is and isn’t in your room or library using “var / yok” and plural suffixes (-lar/-ler).',
      keyPhrases: ['there is', 'there is not', 'books', 'desk/table'],
      checklistUz: [
        'Name at least 3 items',
        'Write what is present and what is missing',
        'Use the plural suffix (-lar/-ler) correctly',
      ],
      modelAnswerUz:
        'In my room there is one desk and two chairs. On the desk there are books, notebooks, and pens. There is no TV in the room, but there is a small computer. My room is very clean and bright.',
    },
    tg: {
      titleUz: 'Ҳуҷра ё синфи худро тасвир кунед',
      scenarioUz:
        'Бо истифода аз “var / yok” ва пасвандҳои ҷамъ (-lar/-ler) кӯтоҳ нависед, ки дар ҳуҷра ё китобхонаи шумо чӣ ҳаст ва чӣ нест.',
      keyPhrases: ['ҳаст', 'нест', 'китобҳо', 'миз'],
      checklistUz: [
        'Ҳадди ақал 3 ашёро номбар кунед',
        'Чӣ ҳасту чӣ нест нависед',
        'Пасванди ҷамъ (-lar/-ler)-ро дуруст истифода баред',
      ],
      modelAnswerUz:
        'Дар ҳуҷраи ман як миз ва ду курсӣ ҳаст. Дар рӯи миз китобҳо, дафтарҳо ва қаламҳо ҳастанд. Дар ҳуҷра телевизор нест, вале як компютери хурд ҳаст.',
    },
    kaa: {
      titleUz: 'Bólmeńizdi yamasa klasıńızdı súwretleń',
      scenarioUz:
        'Óz bólmeńizde yamasa kitapxanada neler bar-joqlıǵın “var / yok” hám kóplik qosımtaları (-lar/-ler) járdeminde qısqa jazıń.',
      keyPhrases: ['bar', 'joq', 'kitaplar', 'stol'],
      checklistUz: [
        'Keminde 3 zatdı sanap ótiń',
        'Ne bar hám ne joqlıǵın jazıń',
        'Kóplik qosımtasın (-lar/-ler) durıs qollanıń',
      ],
      modelAnswerUz:
        'Meniń bólmemde bir stol hám eki orındıq bar. Stoldıń ústinde kitaplar, dápterler hám qálemler bar. Bólmede televizor joq, biraq kishi kompyuter bar.',
    },
    kk: {
      titleUz: 'Бөлмеңізді немесе сыныбыңызды сипаттаңыз',
      scenarioUz:
        'Өз бөлмеңізде немесе кітапханада не бар-жоғын “var / yok” және көптік жалғаулары (-lar/-ler) арқылы қысқаша сипаттап беріңіз.',
      keyPhrases: ['бар', 'жоқ', 'кітаптар', 'үстел'],
      checklistUz: [
        'Кемінде 3 затты атап өтіңіз',
        'Не бар және не жоқ екенін жазыңыз',
        'Көптік жалғауын (-lar/-ler) дұрыс қолданыңыз',
      ],
      modelAnswerUz:
        'Менің бөлмемде бір үстел және екі орындық бар. Үстел үстінде кітаптар, дәптерлер және қаламдар бар. Бөлмеде теледидар жоқ, бірақ кішкентай компьютер бар.',
    },
    az: {
      titleUz: 'Otağınızı və ya sinfinizi təsvir edin',
      scenarioUz:
        'Otağınızda və ya kitabxananızda nələrin olub-olmadığını “var / yok” və cəm şəkilçiləri (-lar/-ler) ilə qısaca təsvir edin.',
      keyPhrases: ['var', 'yoxdur', 'kitablar', 'masa'],
      checklistUz: [
        'Ən azı 3 əşyanı sadalayın',
        'Nəyin olduğunu və olmadığını yazın',
        'Cəm şəkilçisini (-lar/-ler) düzgün işlədin',
      ],
      modelAnswerUz:
        'Mənim otağımda bir masa və iki stul var. Masanın üstündə kitablar, dəftərlər və qələmlər var. Otaqda televizor yoxdur, amma kiçik bir kompüter var.',
    },
    tr: {
      titleUz: 'Odanızı veya sınıfınızı anlatın',
      scenarioUz:
        'Odanızda veya kütüphanenizde nelerin bulunduğunu “var / yok” ve çoğul ekleriyle (-lar/-ler) kısaca betimleyin.',
      keyPhrases: ['bulunuyor', 'bulunmuyor', 'çoklu kitap', 'çalışma masası'],
      checklistUz: [
        'En az 3 eşyayı sayın',
        'Nelerin var ve nelerin yok olduğunu yazın',
        'Çoğul ekini (-lar/-ler) doğru kullanın',
      ],
      modelAnswerUz:
        'Benim odamda bir masa ve iki sandalye var. Masanın üstünde kitaplar, defterler ve kalemler var. Odada televizyon yok ama küçük bir bilgisayar var. Odam çok temiz ve aydınlık.',
    },
  },
};

const SPEAKING_TASKS_I18N: Record<string, Partial<Record<NonUzLang, SpeakingTaskTranslation>>> = {
  'a1-01': {
    ru: {
      titleUz: 'Представьтесь',
      scenarioUz:
        'В первый день курса вы знакомитесь с одногруппником. Повторите три фразы ниже вслух и ответьте на вопрос собеседника.',
      phrases: [
        {
          uz: 'Привет, меня зовут Азиз. Приятно познакомиться.',
          tipUz: 'В слове «Tanıştığımıza» буква «ğ» читается мягко и слегка удлиняет предыдущий гласный.',
        },
        {
          uz: 'Я из Узбекистана, приехал из Ташкента.',
          tipUz: 'Ударение в турецком обычно падает на последний слог.',
        },
        {
          uz: 'Доброе утро! Как дела, всё хорошо?',
          tipUz: 'В вопросительной интонации последняя часть «mısınız» произносится чуть выше.',
        },
      ],
      roleplaySpeaker: 'Селин (Преподаватель)',
      roleplayPromptUz: 'Привет! Добро пожаловать. Как тебя зовут и откуда ты приехал?',
      suggestedReplies: [
        'Здравствуйте, учитель! Меня зовут Азиз, я приехал из Ташкента.',
        'Спасибо, рад встрече. Я из Самарканда.',
      ],
    },
    en: {
      titleUz: 'Introduce Yourself',
      scenarioUz:
        'On the first day of class you are meeting a classmate. Repeat the three sentences aloud and answer the speaker’s question.',
      phrases: [
        {
          uz: 'Hello, my name is Aziz. Nice to meet you.',
          tipUz: 'The “ğ” in “Tanıştığımıza” is silent/soft and slightly lengthens the preceding vowel.',
        },
        {
          uz: 'I am from Uzbekistan, coming from Tashkent.',
          tipUz: 'Turkish word stress usually falls on the final syllable.',
        },
        {
          uz: 'Good morning! How are you, are you well?',
          tipUz: 'Lift your intonation slightly on “mısınız” at the end of the question.',
        },
      ],
      roleplaySpeaker: 'Selin (Teacher)',
      roleplayPromptUz: 'Hello! Welcome. What is your name and where are you from?',
      suggestedReplies: [
        'Hello teacher! My name is Aziz, I come from Tashkent.',
        'Thank you, glad to be here. I am from Samarkand.',
      ],
    },
    tg: {
      titleUz: 'Худро муаррифӣ кунед',
      scenarioUz:
        'Дар рӯзи аввали курс бо ҳамсинфатон шинос мешавед. Се ҷумлаи зеринро бо овози баланд такрор кунед ва ба савол ҷавоб диҳед.',
      phrases: [
        {
          uz: 'Салом, номи ман Азиз. Аз шиносоӣ хушнудам.',
          tipUz: 'Дар калимаи «Tanıştığımıza» ҳарфи «ğ» нарм хонда шуда, садоноки пешро каме дароз мекунад.',
        },
        {
          uz: 'Ман аз Ӯзбекистон, аз Тошканд меоям.',
          tipUz: 'Зада одатан ба ҳиҷои охирини калима меафтад.',
        },
        {
          uz: 'Субҳ ба хайр! Чӣ хел ҳастед, хуб ҳастед?',
          tipUz: 'Дар оҳанги саволӣ қисми охири «mısınız» каме баландтар талаффуз мешавад.',
        },
      ],
      roleplaySpeaker: 'Селин (Муаллима)',
      roleplayPromptUz: 'Салом! Хуш омадед. Номи шумо чист ва аз куҷо омадед?',
      suggestedReplies: [
        'Салом устоз! Номи ман Азиз, аз Тошканд меоям.',
        'Ташаккур, хуш дидам. Ман аз Самарқанд ҳастам.',
      ],
    },
    kaa: {
      titleUz: 'Ózińizdi tanıstırıń',
      scenarioUz:
        'Túrk tili kursınıń birinshi kúninde klasslasıńız benen tanısasız. Tómendegi úsh gápti dawıslap qaytalap, sorawǵa juwap beriń.',
      phrases: [
        {
          uz: 'Sálem, meniń atım Aziz. Tanısqanımızdan quwanıshlıman.',
          tipUz: '«Tanıştığımıza» sózindegi «ğ» jumsag oqılıp, aldaǵı dawıslını sál uzaytadı.',
        },
        {
          uz: 'Men Ózbekstannanman, Tashkentten kelemen.',
          tipUz: 'Pát ádette sózdiń aqırǵı buwınına túsedi.',
        },
        {
          uz: 'Qayırlı tań! Qalaysız, jaqsısız ba?',
          tipUz: 'Soraw intonaciyasında aqırǵı «mısınız» bólegi sál kóterilip aytıladı.',
        },
      ],
      roleplaySpeaker: 'Selin (Muǵallim)',
      roleplayPromptUz: 'Sálem! Xosh keldiń. Seniń atıń ne hám qayerden kelesiń?',
      suggestedReplies: [
        'Sálem ustaz! Meniń atım Aziz, Tashkentten kelemen.',
        'Raxmet, xosh kórdik. Men Samarqandtanman.',
      ],
    },
    kk: {
      titleUz: 'Өзіңізді таныстырыңыз',
      scenarioUz:
        'Түрік тілі курсының бірінші күнінде сыныптасыңызбен танысып жатырсыз. Төмендегі үш сөйлемді дауыстап қайталап, сұхбаттасушының сұрағына жауап беріңіз.',
      phrases: [
        {
          uz: 'Сәлем, менің атым Азиз. Танысқанымызға қуаныштымын.',
          tipUz: '«Tanıştığımıza» сөзіндегі «ğ» жұмсақ оқылып, алдыңғы дауыстыны сәл созады.',
        },
        {
          uz: 'Мен Өзбекстаннанмын, Ташкенттен келемін.',
          tipUz: 'Екпін әдетте сөздің соңғы буынына түседі.',
        },
        {
          uz: 'Қайырлы таң! Қалайсыз, жақсысыз ба?',
          tipUz: 'Сұраулы интонацияда соңғы «mısınız» бөлігі сәл көтеріңкі айтылады.',
        },
      ],
      roleplaySpeaker: 'Селин (Мұғалім)',
      roleplayPromptUz: 'Сәлем! Қош келдің. Сенің атың кім және қайдан келдің?',
      suggestedReplies: [
        'Сәлем ұстаз! Менің атым Азиз, Ташкенттен келемін.',
        'Рақмет, қош көрдік. Мен Самарқандтанмын.',
      ],
    },
    az: {
      titleUz: 'Özünüzü təqdim edin',
      scenarioUz:
        'Kursun ilk günündə sinif yoldaşınızla tanış olursunuz. Aşağıdakı üç cümləni ucadan təkrarlayın və suala cavab verin.',
      phrases: [
        {
          uz: 'Salam, mənim adım Azizdir. Tanış olduğumuza şadam.',
          tipUz: '“Tanıştığımıza” sözündəki “ğ” yumşaq oxunur və əvvəlki saiti bir az uzadır.',
        },
        {
          uz: 'Mən Özbəkistandanam, Daşkənddən gəlirəm.',
          tipUz: 'Vurğu adətən sözün son hecasına düşür.',
        },
        {
          uz: 'Sabahınız xeyir! Necəsiniz, yaxşısınızmı?',
          tipUz: 'Sual tonunda son “mısınız” hissəsi bir az qalxaraq tələffüz olunur.',
        },
      ],
      roleplaySpeaker: 'Selin (Müəllim)',
      roleplayPromptUz: 'Salam! Xoş gəlmisən. Adın nədir və haradan gəlirsən?',
      suggestedReplies: [
        'Salam müəllim! Mənim adım Azizdir, Daşkənddən gəlirəm.',
        'Təşəkkür edirəm, xoş gördük. Mən Səmərqəndliyəm.',
      ],
    },
    tr: {
      titleUz: 'Kendinizi tanıtın',
      scenarioUz:
        'Türkçe kursunun ilk gününde sınıf arkadaşınızla tanışıyorsunuz. Aşağıdaki üç cümleyi sesli tekrarlayın ve soruya yanıt verin.',
      phrases: [
        {
          uz: 'Selam, benim adım Aziz. Tanışmaktan mutlu oldum.',
          tipUz: '“Tanıştığımıza” kelimesindeki “ğ” önceki ünlüyü hafifçe uzatır.',
        },
        {
          uz: 'Özbekistanlıyım, Taşkent’ten geliyorum.',
          tipUz: 'Türkçede vurgu genellikle son hecededir.',
        },
        {
          uz: 'Günaydın! Nasılsınız, iyi misiniz?',
          tipUz: 'Soru tonlamasında “mısınız” kısmı hafifçe yükselir.',
        },
      ],
      roleplaySpeaker: 'Selin (Öğretmen)',
      roleplayPromptUz: 'Merhaba! Hoş geldin. Senin adın ne ve nereden geliyorsun?',
      suggestedReplies: [
        'Merhaba öğretmenim! Benim adım Aziz, Taşkent’ten geliyorum.',
        'Teşekkür ederim, hoş buldum. Ben Semerkantlıyım.',
      ],
    },
  },
  'a1-02': {
    ru: {
      titleUz: 'Говорите о предметах',
      scenarioUz:
        'Чётко и плавно произнесите, что есть и чего нет в классе или библиотеке.',
      phrases: [
        {
          uz: 'На этом столе есть книги, тетради и ручки.',
          tipUz: 'В «kitaplar» используется задний гласный «a», в «defterler» — передний «e».',
        },
        {
          uz: 'Извините, здесь есть свободный стул?',
          tipUz: 'Произносите слово «Affedersiniz» вежливо и спокойно.',
        },
        {
          uz: 'В моей комнате нет телевизора, но есть маленький компьютер.',
          tipUz: 'Сделайте короткую паузу после «yok» и продолжите с «ama».',
        },
      ],
      roleplayPromptUz: 'Какие предметы есть в вашем классе? Есть ли компьютер?',
      suggestedReplies: [
        'Да, в классе есть столы, стулья и один компьютер.',
        'Нет, компьютера нет, но есть много книг.',
      ],
    },
    en: {
      titleUz: 'Talk About Objects',
      scenarioUz:
        'Pronounce clearly what is and is not inside a classroom or library.',
      phrases: [
        {
          uz: 'There are books, notebooks, and pens on this desk.',
          tipUz: '“kitaplar” harmonizes with back vowel “a”, “defterler” with front vowel “e”.',
        },
        {
          uz: 'Excuse me, is there an empty chair here?',
          tipUz: 'Say “Affedersiniz” politely and calmly.',
        },
        {
          uz: 'There is no TV in my room, but there is a small computer.',
          tipUz: 'Pause briefly after “yok” and continue smoothly with “ama”.',
        },
      ],
      roleplayPromptUz: 'What items are in your classroom? Is there a computer?',
      suggestedReplies: [
        'Yes, there are desks, chairs, and one computer in the classroom.',
        'No, there is no computer, but there are many books.',
      ],
    },
    tg: {
      titleUz: 'Дар бораи ашёҳо гап занед',
      scenarioUz:
        'Дар синф ё китобхона чӣ ҳасту чӣ нестро аниқ ва равон талаффуз кунед.',
      phrases: [
        {
          uz: 'Дар ин миз китобҳо, дафтарҳо ва қаламҳо ҳастанд.',
          tipUz: 'Дар “kitaplar” садоноки ғафси “a”, дар “defterler” бошад “e” меояд.',
        },
        {
          uz: 'Бубахшед, ин ҷо курсии холӣ ҳаст?',
          tipUz: 'Калимаи “Affedersiniz”-ро бо оҳанги хушмуомила бигӯед.',
        },
        {
          uz: 'Дар ҳуҷраи ман телевизор нест, вале компютери хурд ҳаст.',
          tipUz: 'Пас аз “yok” таваққуфи кӯтоҳ карда, бо “ama” давом диҳед.',
        },
      ],
      roleplayPromptUz: 'Дар синфи шумо кадом ашёҳо ҳастанд? Компютер ҳаст?',
      suggestedReplies: [
        'Бале, дар синф мизҳо, курсиҳо ва як компютер ҳаст.',
        'Не, компютер нест, вале китобҳо зиёданд.',
      ],
    },
    kaa: {
      titleUz: 'Zatlar haqqında sóyleń',
      scenarioUz:
        'Klassta yamasa kitapxanada neler bar-joqlıǵın anıq hám ravon aytıń.',
      phrases: [
        {
          uz: 'Bul stolda kitaplar, dápterler hám qálemler bar.',
          tipUz: '«kitaplar»da «a» juwan, «defterler»de «e» jińishke dawıslı úylesedi.',
        },
        {
          uz: 'Keshiriń, bul jerde bos orındıq bar ma?',
          tipUz: '«Affedersiniz» sózin mulayım hám tınısh dawısta aytıń.',
        },
        {
          uz: 'Bólmemde televizor joq, biraq kishi kompyuter bar.',
          tipUz: '«yok» sózinen keyin qısqa pauza islep, «ama» menen dawam etiń.',
        },
      ],
      roleplayPromptUz: 'Klasıńızda qaysı zatlar bar? Kompyuter bar ma?',
      suggestedReplies: [
        'Awa, klassta stollar, orındıqlar hám bir kompyuter bar.',
        'Yaq, kompyuter joq, biraq kóp kitap bar.',
      ],
    },
    kk: {
      titleUz: 'Заттар туралы сөйлеңіз',
      scenarioUz:
        'Сыныпта немесе кітапханада не бар-жоғын анық және жатық айтыңыз.',
      phrases: [
        {
          uz: 'Бұл үстелде кітаптар, дәптерлер және қаламдар бар.',
          tipUz: '«kitaplar» сөзінде «a» жуан, «defterler» сөзінде «e» жіңішке дауысты үндеседі.',
        },
        {
          uz: 'Кешіріңіз, бұл жерде бос орындық бар ма?',
          tipUz: '«Affedersiniz» сөзін сыпайы және сабырлы үнмен айтыңыз.',
        },
        {
          uz: 'Бөлмемде теледидар жоқ, бірақ кішкентай компьютер бар.',
          tipUz: '«yok» сөзінен кейін қысқа үзіліс жасап, «ama» сөзімен жалғастырыңыз.',
        },
      ],
      roleplayPromptUz: 'Сыныбыңызда қандай заттар бар? Компьютер бар ма?',
      suggestedReplies: [
        'Иә, сыныпта үстелдер, орындықтар және бір компьютер бар.',
        'Жоқ, компьютер жоқ, бірақ кітап көп.',
      ],
    },
    az: {
      titleUz: 'Əşyalar haqqında danışın',
      scenarioUz:
        'Sinifdə və ya kitabxanada nələrin olub-olmadığını aydın tələffüz edin.',
      phrases: [
        {
          uz: 'Bu masada kitablar, dəftərlər və qələmlər var.',
          tipUz: '“kitaplar”da “a” qalın, “defterler”də “e” incə saitlə uyğunlaşır.',
        },
        {
          uz: 'Bağışlayın, burada boş stul varmı?',
          tipUz: '“Affedersiniz” sözünü nəzakətli və sakit tonla deyin.',
        },
        {
          uz: 'Otağımda televizor yoxdur, amma kiçik bir kompüter var.',
          tipUz: '“yok” sözündən sonra qısa fasilə edib “ama” ilə davam edin.',
        },
      ],
      roleplayPromptUz: 'Sinfinizdə hansı əşyalar var? Kompüter varmı?',
      suggestedReplies: [
        'Bəli, sinifdə masalar, stullar və bir kompüter var.',
        'Xeyr, kompüter yoxdur, amma çoxlu kitab var.',
      ],
    },
    tr: {
      titleUz: 'Eşyalar hakkında konuşun',
      scenarioUz:
        'Sınıfta veya kütüphanede nelerin var veya yok olduğunu açık ve akıcı söyleyin.',
      phrases: [
        {
          uz: 'Bu masada kitaplar, defterler ve kalemler var.',
          tipUz: '“kitaplar”da “a” kalın, “defterler”de “e” ince ünlü ile uyum sağlar.',
        },
        {
          uz: 'Affedersiniz, burada boş sandalye var mı?',
          tipUz: '“Affedersiniz” sözcüğünü nazik ve sakin bir tonla söyleyin.',
        },
        {
          uz: 'Odamda televizyon yok ama küçük bir bilgisayar var.',
          tipUz: '“yok” kelimesinden sonra kısa bir duraklama yapıp “ama” ile devam edin.',
        },
      ],
      roleplayPromptUz: 'Sınıfınızda hangi eşyalar var? Bilgisayar var mı?',
      suggestedReplies: [
        'Evet, sınıfta masalar, sandalyeler ve bir bilgisayar var.',
        'Hayır, bilgisayar yok ama çok kitap var.',
      ],
    },
  },
};

export interface TranslatedLessonTasksClient {
  lessonId: string;
  language: string;
  reading?: ReadingTaskTranslation;
  writing?: WritingTaskTranslation;
  speaking?: SpeakingTaskTranslation;
}

export function hasStaticReadingTranslation(lessonId: string, lang: LanguageId): boolean {
  if (lang === 'uz') return true;
  return Boolean(READING_TASKS_I18N[lessonId]?.[lang] ?? getStaticReadingTranslation(lessonId, lang));
}

export function getStaticReadingTaskTranslation(
  lessonId: string,
  lang: LanguageId,
): ReadingTaskTranslation | undefined {
  if (lang === 'uz') return undefined;
  return READING_TASKS_I18N[lessonId]?.[lang] ?? getStaticReadingTranslation(lessonId, lang);
}

export function hasStaticWritingTranslation(lessonId: string, lang: LanguageId): boolean {
  if (lang === 'uz') return true;
  return Boolean(WRITING_TASKS_I18N[lessonId]?.[lang] ?? getStaticWritingTranslation(lessonId, lang));
}

export function hasStaticSpeakingTranslation(lessonId: string, lang: LanguageId): boolean {
  if (lang === 'uz') return true;
  return Boolean(SPEAKING_TASKS_I18N[lessonId]?.[lang] ?? getStaticSpeakingTranslation(lessonId, lang));
}

export function hasStaticTaskTranslation(lessonId: string, lang: LanguageId): boolean {
  if (lang === 'uz') return true;
  return Boolean(
    hasStaticReadingTranslation(lessonId, lang) &&
      hasStaticWritingTranslation(lessonId, lang) &&
      hasStaticSpeakingTranslation(lessonId, lang),
  );
}

export function localizeRecommendedWords(recommendedWords: string, lang: LanguageId): string {
  if (lang === 'uz') return recommendedWords;
  return recommendedWords.replace(/so[ʻ'’]z/gi, WORD_UNIT[lang]);
}

export function localizeReadingTask(
  lessonId: string,
  reading: ReadingPack,
  lang: LanguageId,
  serverOverride?: TranslatedLessonTasksClient | null,
): ReadingPack {
  if (lang === 'uz') return reading;
  const tr =
    READING_TASKS_I18N[lessonId]?.[lang] ??
    getStaticReadingTranslation(lessonId, lang) ??
    (serverOverride && serverOverride.lessonId === lessonId && serverOverride.language === lang
      ? serverOverride.reading
      : undefined);
  if (!tr) return reading;
  return {
    ...reading,
    titleUz: tr.titleUz || reading.titleUz,
    translationUz: tr.translationUz || reading.translationUz,
    keyWords: reading.keyWords.map((kw, idx) => ({
      ...kw,
      uz: tr.keyWords[idx] || kw.uz,
    })),
    questions: reading.questions.map((q, idx) => {
      const tq = tr.questions[idx];
      if (!tq) return q;
      return {
        ...q,
        promptUz: tq.promptUz || q.promptUz,
        options: q.options.map((opt, oIdx) => tq.options[oIdx] || opt),
      };
    }),
  };
}

export function localizeWritingTask(
  lessonId: string,
  writing: WritingPack,
  lang: LanguageId,
  serverOverride?: TranslatedLessonTasksClient | null,
): WritingPack {
  const recommendedWords = localizeRecommendedWords(writing.recommendedWords, lang);
  if (lang === 'uz') return writing;
  const tr =
    WRITING_TASKS_I18N[lessonId]?.[lang] ??
    getStaticWritingTranslation(lessonId, lang) ??
    (serverOverride && serverOverride.lessonId === lessonId && serverOverride.language === lang
      ? serverOverride.writing
      : undefined);
  if (!tr) {
    return {
      ...writing,
      recommendedWords,
    };
  }
  return {
    ...writing,
    titleUz: tr.titleUz || writing.titleUz,
    scenarioUz: tr.scenarioUz || writing.scenarioUz,
    recommendedWords,
    keyPhrases: writing.keyPhrases.map((kp, idx) => ({
      ...kp,
      uz: tr.keyPhrases[idx] || kp.uz,
    })),
    checklistUz: writing.checklistUz.map((item, idx) => tr.checklistUz[idx] || item),
  };
}

export function localizeWritingModelUz(
  lessonId: string,
  modelAnswerUz: string,
  lang: LanguageId,
  serverOverride?: TranslatedLessonTasksClient | null,
): string {
  if (lang === 'uz') return modelAnswerUz;
  return (
    WRITING_TASKS_I18N[lessonId]?.[lang]?.modelAnswerUz ||
    getStaticWritingTranslation(lessonId, lang)?.modelAnswerUz ||
    (serverOverride && serverOverride.lessonId === lessonId && serverOverride.language === lang
      ? serverOverride.writing?.modelAnswerUz
      : undefined) ||
    modelAnswerUz
  );
}

export function localizeSpeakingTask(
  lessonId: string,
  speaking: SpeakingPack,
  lang: LanguageId,
  serverOverride?: TranslatedLessonTasksClient | null,
): SpeakingPack {
  if (lang === 'uz') return speaking;
  const tr =
    SPEAKING_TASKS_I18N[lessonId]?.[lang] ??
    getStaticSpeakingTranslation(lessonId, lang) ??
    (serverOverride && serverOverride.lessonId === lessonId && serverOverride.language === lang
      ? serverOverride.speaking
      : undefined);
  if (!tr) return speaking;
  return {
    ...speaking,
    titleUz: tr.titleUz || speaking.titleUz,
    scenarioUz: tr.scenarioUz || speaking.scenarioUz,
    phrases: speaking.phrases.map((ph, idx) => {
      const tp = tr.phrases[idx];
      if (!tp) return ph;
      return {
        ...ph,
        uz: tp.uz || ph.uz,
        tipUz: tp.tipUz || ph.tipUz,
      };
    }),
    roleplaySpeaker: tr.roleplaySpeaker || speaking.roleplaySpeaker,
    roleplayPromptUz: tr.roleplayPromptUz || speaking.roleplayPromptUz,
    suggestedReplies: speaking.suggestedReplies.map((rep, idx) => ({
      ...rep,
      uz: tr.suggestedReplies[idx] || rep.uz,
    })),
  };
}
