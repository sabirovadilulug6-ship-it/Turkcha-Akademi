import type { ReadingPack } from './types.ts';

export const READING_B1: Record<string, ReadingPack> = {
  'b1-01': {
    titleTr: 'Zamanı Doğru Yönetmek',
    titleUz: 'Vaqtni toʻgʻri boshqarish',
    textTr:
      'Üniversite öğrencilerinin en sık yaşadığı sorunlardan biri zaman yetersizliğidir. Ancak başarılı bir öğrenci gününü rastgele geçirmemeli, haftalık bir çalışma planı hazırlamalıdır. Öncelikle zor ve önemli dersleri enerjinin en yüksek olduğu sabah saatlerine koymak gerekir. Ayrıca ders çalışırken telefon bildirimleri kapatılmalı ve her kırk beş dakikada bir kısa molalar verilmelidir. Unutmamalıyız ki verimli çalışmak, masa başında uzun saatler oturmak değil, odaklanarak doğru adımları atmaktır.',
    translationUz:
      'Universitet talabalari eng koʻp duch keladigan muammolardan biri vaqt yetishmasligidir. Biroq muvaffakiyatli talaba kunini tasodifiy oʻtkazmasligi, haftalik oʻquv rejasi tuzishi kerak. Avvalo, qiyin va muhim fanlarni quvvat eng yuqori boʻlgan ertalabki soatlarga qoʻyish lozim. Shuningdek, dars paytida telefon bildirishnomalari oʻchirilishi va har qirq besh daqiqada qisqa tanaffus berilishi zarur. Unutmasligimiz kerakki, samarali oʻqish stol oldida uzoq soat oʻtirish emas, balki diqqatni jamlab toʻgʻri qadamlar tashlashdir.',
    keyWords: [
      { tr: 'zaman yetersizliği', uz: 'vaqt yetishmasligi' },
      { tr: 'bildirim', uz: 'bildirishnoma' },
      { tr: 'mola', uz: 'tanaffus' },
    ],
    questions: [
      {
        promptUz: 'Matn boshida talabalarning qaysi keng tarqalgan muammosi tilga olingan?',
        options: ['Kitob qimmatligi', 'Vaqt yetishmasligi', 'Transport uzoqligi', 'Uyqusizlik'],
        correctIndex: 1,
      },
      {
        promptUz: 'Qiyin va muhim fanlarni kunning qaysi paytiga qoʻyish tavsiya etiladi?',
        options: ['Kechqurunga', 'Ertalabki soatlarga', 'Tushlikdan keyin', 'Tun yarmiga'],
        correctIndex: 1,
      },
      {
        promptUz: 'Dars paytida har necha daqiqada qisqa tanaffus qilish lozim?',
        options: ['15 daqiqada', '30 daqiqada', '45 daqiqada', '90 daqiqada'],
        correctIndex: 2,
      },
      {
        promptUz: 'Muallifning fikricha, samarali oʻqish nimani anglatadi?',
        options: [
          'Tunu kun uxlamaslikni',
          'Diqqatni jamlab toʻgʻri qadamlar tashlashni',
          'Faqat qisqa konspekt yozishni',
          'Doim guruh boʻlib oʻqishni',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-02': {
    titleTr: 'Bir Şehir Daha Yaşanabilir Olsaydı',
    titleUz: 'Shahar yashash uchun qulayroq boʻlganida',
    textTr:
      'Eğer yaşadığımız şehirlerde yaya yolları daha geniş olsaydı, insanlar kısa mesafelerde araba kullanmaktan vazgeçerdi. Bisiklet şeritleri güvenli hâle getirilse, hem gençler hem de yetişkinler işe spor yaparak giderdi. Aynı şekilde her mahallede ücretsiz bir kütüphane ve yeşil bir park bulunsa, komşuluk ilişkileri yeniden güçlenirdi. Elbette bu değişimler bir günde olmaz; ancak yerel yönetimler ve vatandaşlar birlikte hareket ederse gelecekteki şehirler çok daha huzurlu olur.',
    translationUz:
      'Agar yashayotgan shaharlarimizda piyoda yoʻlaklari kengroq boʻlganida, odamlar qisqa masofalarda mashina haydashdan voz kechishardi. Velosiped yoʻlaklari xavfsiz qilinsa, ham yoshlar, ham kattalar ishga sport bilan shugʻullanib borishardi. Xuddi shuningdek, har bir mahallada bepul kutubxona va yashil bogʻ boʻlsa, qoʻshnichilik munosabatlari yana kuchayardi. Albatta, bu oʻzgarishlar bir kunda boʻlmaydi; ammo mahalliy boshqaruv va fuqarolar birga harakat qilsa, kelajakdagi shaharlar ancha osoyishta boʻladi.',
    keyWords: [
      { tr: 'yaya yolu', uz: 'piyodalar yoʻlagi' },
      { tr: 'vazgeçmek', uz: 'voz kechmoq' },
      { tr: 'yerel yönetim', uz: 'mahalliy boshqaruv' },
    ],
    questions: [
      {
        promptUz: 'Piyoda yoʻlaklari kengroq boʻlganida odamlar nima qilishardi?',
        options: [
          'Boshqa shaharga koʻchishardi',
          'Qisqa masofalarda mashina haydashdan voz kechishardi',
          'Kechqurun sayr qilishmasdi',
          'Koʻproq avtobus olishardi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Velosiped yoʻlaklari xavfsiz qilinsa nima yuz beradi?',
        options: [
          'Velosipedlar sotilmaydi',
          'Yoshlar ham, kattalar ham ishga sport bilan borishardi',
          'Koʻchalar yopiladi',
          'Tirbandlik kuchayadi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Har mahallada kutubxona va yashil bogʻ boʻlsa nima kuchayadi?',
        options: ['Soliqlar', 'Qoʻshnichilik munosabatlari', 'Shovqin', 'Bozor narxlari'],
        correctIndex: 1,
      },
      {
        promptUz: 'Kelajakdagi shaharlar osoyishta boʻlishi uchun kimlar birga harakat qilishi kerak?',
        options: [
          'Faqat quruvchilar',
          'Mahalliy boshqaruv va fuqarolar',
          'Faqat sayyohlar',
          'Xorijiy kompaniyalar',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-03': {
    titleTr: 'Küçük Bir İyiliğin Hikâyesi',
    titleUz: 'Kichik bir yaxshilik hikoyasi',
    textTr:
      'Geçen kış yoğun kar yağarken işten eve dönüyordum. Otobüsten inince yaşlı bir adamın ağır poşetlerle buzlu kaldırımda yürümeye çalıştığını gördüm. Hiç düşünmeden yanına gidip poşetleri taşımasına yardım ettim. Yolda yürürken bana gençlik yıllarını ve eski İstanbul mahallelerini anlattı. Evinin kapısına varınca gözleri parlayarak teşekkür etti ve bana sıcak bir bardak çay ikram etmek istedi. Yardımlaşarak geçirilen on dakika, soğuk bir akşamı unutulmaz bir anıya dönüştürdü.',
    translationUz:
      'Oʻtgan qishda qalin qor yogʻayotganida ishdan uyga qaytayotgan edim. Avtobusdan tushgach, keksa bir kishining ogʻir xaltalar bilan muzlagan yoʻlakda yurishga urinayotganini koʻrdim. Hech ikkilanmay yoniga borib, xaltalarini koʻtarishga yordam berdim. Yoʻlda yurib borar ekanmiz, menga yoshlik yillari va eski Istanbul mahallalari haqida soʻzlab berdi. Uyining eshigiga yetgach, koʻzlari chaqnab minnatdorchilik bildirdi va bir stakan issiq choy taklif qilmoqchi boʻldi. Yordam bilan oʻtgan oʻn daqiqa sovuq kechani unutilmas xotiraga aylantirdi.',
    keyWords: [
      { tr: 'kaldırım', uz: 'yoʻlak (trotoar)' },
      { tr: 'hiç düşünmeden', uz: 'hech ikkilanmasdan' },
      { tr: 'anı', uz: 'xotira' },
    ],
    questions: [
      {
        promptUz: 'Qahramon avtobusdan tushganida ob-havo qanday edi?',
        options: ['Quyoshli', 'Qalin qor yogʻayotgan edi', 'Yomgʻirli', 'Iliq'],
        correctIndex: 1,
      },
      {
        promptUz: 'Keksa kishi yoʻlda yurib borar ekanlar nima haqida gapirib berdi?',
        options: [
          'Zamonaviy texnologiyalar haqida',
          'Yoshlik yillari va eski Istanbul mahallalari haqida',
          'Dori-darmonlar haqida',
          'Doʻkon narxlari haqida',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Uy eshigiga yetgach keksa kishi qanday minnatdorchilik bildirdi?',
        options: [
          'Pul berdi',
          'Bir stakan issiq choy taklif qilmoqchi boʻldi',
          'Kitob sovgʻa qildi',
          'Shunchaki xayrlashdi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Matn oxirida oʻn daqiqalik yordam nimaga aylangani aytiladi?',
        options: [
          'Katta muammoga',
          'Unutilmas xotiraga',
          'Kechikish sababiga',
          'Ish taklifiga',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-04': {
    titleTr: 'İstanbul’da Vapur Yolculuğu',
    titleUz: 'Istanbulda kema sayohati',
    textTr:
      'İstanbul’da yaşayanların en sevdiği ulaşım aracı vapurdur. Avrupa yakasından Asya yakasına geçen bir yolcu, yirmi dakikalık yolculukta şehrin bütün büyüsünü hisseder. Güvertede oturan insanlar martılara simit atar ve ince belli bardakta çay içer. Arka planda görünen saraylar, camiler ve köprüler İstanbul’un binlerce yıllık hikâyesini fısıldar. Trafiğin gürültüsünden uzaklaşmak isteyen herkes için bu kısa deniz yolculuğu gerçek bir terapi gibidir.',
    translationUz:
      'Istanbulda yashovchilarning eng yaxshi koʻrgan transport vositasi kemadir (vapur). Yevropa qirgʻogʻidan Osiyo qirgʻogʻiga oʻtayotgan yoʻlovchi yigirma daqiqalik safarda shaharning butun sehrini his qiladi. Palubada oʻtirgan odamlar chaykalarga simit tashlashadi va nozik belli stakanda choy ichishadi. Orqa fonda koʻrinadigan saroylar, masjidlar va koʻpriklar Istanbulning minglab yillik hikoyasini pichirlaydi. Tirbandlik shovqinidan uzoqlashishni xohlagan har bir kishi uchun bu qisqa dengiz sayohati haqiqiy terapiyadekdir.',
    keyWords: [
      { tr: 'güverte', uz: 'paluba' },
      { tr: 'martı', uz: 'chayka' },
      { tr: 'fısıldamak', uz: 'pichirlamoq' },
    ],
    questions: [
      {
        promptUz: 'Yevropa qirgʻogʻidan Osiyo qirgʻogʻiga kema bilan oʻtish qancha vaqt oladi?',
        options: ['10 daqiqa', '20 daqiqa', '45 daqiqa', '1 soat'],
        correctIndex: 1,
      },
      {
        promptUz: 'Palubada oʻtirgan odamlar chaykalarga nima tashlashadi?',
        options: ['Non boʻlaklari', 'Simit', 'Meva', 'Pechenye'],
        correctIndex: 1,
      },
      {
        promptUz: 'Orqa fonda nimalar koʻrinadi?',
        options: [
          'Zavodlar va omborlar',
          'Saroylar, masjidlar va koʻpriklar',
          'Faqat togʻlar',
          'Eski vokzallar',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tirbandlikdan uzoqlashmoqchi boʻlganlar uchun bu safar nimaga oʻxshatiladi?',
        options: ['Sinovga', 'Haqiqiy terapiyaga', 'Mehnatga', 'Shovqinga'],
        correctIndex: 1,
      },
    ],
  },
  'b1-05': {
    titleTr: 'Uzaktan Eğitimin İki Yüzü',
    titleUz: 'Masofaviy taʼlimning ikki tomoni',
    textTr:
      'Son yıllarda uzaktan eğitim tüm dünyada hızla yaygınlaştı; çünkü öğrenciler istedikleri yerden derslere katılabiliyor. Bu yüzden ulaşım ve zaman açısından büyük tasarruf sağlanıyor. Ancak bu sistemin bazı zorlukları da var. Yüz yüze iletişimin eksikliği nedeniyle bazı öğrenciler dersten kolayca kopabiliyor. Dolayısıyla uzmanlar, en verimli sonucun çevrimiçi kaynaklarla sınıf içi tartışmaların birleştirilmesiyle elde edileceğini savunuyor.',
    translationUz:
      'Soʻnggi yillarda masofaviy taʼlim butun dunyoda tez tarqaldi, chunki talabalar xohlagan joyidan darslarga qatnasha olishmoqda. Shuning uchun transport va vaqt borasida katta tejamkorlik yaratilmoqda. Biroq bu tizimning ayrim qiyinchiliklari ham bor. Yuzma-yuz muloqot yetishmasligi tufayli baʼzi talabalar darsdan osonlikcha chalgʻib ketishi mumkin. Binobarin, mutaxassislar eng samarali natija onlayn manbalar bilan sinf ichidagi muhokamalarni birlashtirish orqali olinishini taʼkidlashmoqda.',
    keyWords: [
      { tr: 'tasarruf', uz: 'tejamkorlik' },
      { tr: 'eksiklik', uz: 'yetishmovchilik' },
      { tr: 'kopmak', uz: 'chalgʻimoq, uzilib qolmoq' },
    ],
    questions: [
      {
        promptUz: 'Masofaviy taʼlim nima uchun tez tarqaldi?',
        options: [
          'Imtihonlar bekor boʻlgani uchun',
          'Talabalar xohlagan joyidan darsga qatnasha olgani uchun',
          'Barcha kitoblar yoʻqolgani uchun',
          'Oʻqituvchilar kamaygani uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Uning qanday ijobiy jihati taʼkidlanadi?',
        options: [
          'Transport va vaqt tejalishi',
          'Hech qanday internet kerak emasligi',
          'Uy vazifasi berilmasligi',
          'Darslar qisqarishi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Nima sababdan baʼzi talabalar darsdan oson chalgʻib ketishadi?',
        options: [
          'Ekran kattaligi tufayli',
          'Yuzma-yuz muloqot yetishmasligi tufayli',
          'Mavzu osonligi tufayli',
          'Sinf sovuqligi tufayli',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Mutaxassislar eng samarali natijaga qanday erishish mumkinligini aytishadi?',
        options: [
          'Faqat video koʻrish orqali',
          'Onlayn manbalar bilan sinf muhokamalarini birlashtirish orqali',
          'Sinf darslarini bekor qilish orqali',
          'Faqat darslik oʻqish orqali',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-06': {
    titleTr: 'İlk İş Deneyiminden Dersler',
    titleUz: 'Birinchi ish tajribasidan saboqlar',
    textTr:
      'Üniversiteden mezun olduktan sonra ilk işime büyük bir heyecanla başladım. Özgeçmişimde pek deneyim yoktu ama öğrenmeye çok istekliydim. İlk aylarda bazı küçük hatalar yaptım; ancak yöneticim bana kızmak yerine hatalarımı nasıl düzelteceğimi gösterdi. Zamanla ekip arkadaşlarımdan yeni yöntemler öğrendim ve sorumluluklarım arttı. Bugün geriye baktığımda, bir şirketteki en değerli şeyin yalnızca yüksek maaş değil, insanı geliştiren sağlıklı bir iş ortamı olduğunu anlıyorum.',
    translationUz:
      'Universitetni bitirgandan keyin birinchi ishimga katta hayajon bilan boshladim. Rezyumemda unchalik tajriba yoʻq edi, ammo oʻrganishga juda ishtiyoqmand edim. Dastlabki oylarda kichik xatolar qildim; biroq rahbarim menga urishish oʻrniga xatolarimni qanday tuzatishni koʻrsatdi. Vaqt oʻtishi bilan jamoadoshlarimdan yangi usullarni oʻrgandim va masʼuliyatlarim oshdi. Bugun ortga nazar tashlar ekanman, kompaniyadagi eng qimmatli narsa faqat yuqori maosh emas, balki insonni rivojlantiradigan sogʻlom ish muhiti ekanini tushunaman.',
    keyWords: [
      { tr: 'istekli', uz: 'ishtiyoqmand' },
      { tr: 'yöntem', uz: 'usul' },
      { tr: 'iş ortamı', uz: 'ish muhiti' },
    ],
    questions: [
      {
        promptUz: 'Qahramonning rezyumesida tajriba kam boʻlsa-da, qaysi ustunligi bor edi?',
        options: [
          'Koʻp tanishlari bor edi',
          'Oʻrganishga juda ishtiyoqmand edi',
          'Oʻz kompaniyasi bor edi',
          'Besh tilni bilardi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Dastlabki oylarda xato qilganida rahbari qanday munosabat bildirdi?',
        options: [
          'Ishdan boʻshatdi',
          'Urishish oʻrniga xatolarini qanday tuzatishni koʻrsatdi',
          'Jarima soldi',
          'Eʼtibor bermadi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Vaqt oʻtishi bilan qahramon kimlardan yangi usullarni oʻrgandi?',
        options: ['Raqobatchilardan', 'Jamoadoshlaridan', 'Mijozlardan', 'Internetdan'],
        correctIndex: 1,
      },
      {
        promptUz: 'Bugun u kompaniyadagi eng qimmatli narsa nima deb biladi?',
        options: [
          'Faqat yuqori maosh',
          'Insonni rivojlantiradigan sogʻlom ish muhiti',
          'Qisqa ish kuni',
          'Katta ofis binosi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-07': {
    titleTr: 'Seyahat Öncesi Hazırlık Rehberi',
    titleUz: 'Sayohat oldi tayyorgarlik qoʻllanmasi',
    textTr:
      'Keyifli bir yurt dışı gezisi, doğru planlamayla başlar. Bilet almadan önce pasaport geçerlilik süresini ve vize şartlarını mutlaka kontrol etmelisiniz. Rezervasyonları tamamladıktan sonra bavulunuzu hava durumuna uygun hazırlamak sizi gereksiz yükten kurtarır. Uçağa binmeden önce önemli belgelerin dijital bir kopyasını telefonunuza kaydedin. Yeni şehre vardıktan sonra ise ilk olarak toplu taşıma kartı edinirseniz, hem zaman hem de para kazanırsınız.',
    translationUz:
      'Yoqimli chet el sayohati toʻgʻri rejalashtirishdan boshlanadi. Chipta olishdan oldin pasport amal qilish muddati va viza talablarini albatta tekshirishingiz kerak. Band qilishlarni yakunlagandan keyin chamadoningizni ob-havoga mos tayyorlash sizni ortiqcha yukdan qutqaradi. Samolyotga chiqishdan oldin muhim hujjatlarning raqamli nusxasini telefoningizga saqlang. Yangi shaharga yetib borgach esa birinchi boʻlib jamoat transporti kartasini olsangiz, ham vaqt, ham pul tejaysiz.',
    keyWords: [
      { tr: 'geçerlilik süresi', uz: 'amal qilish muddati' },
      { tr: 'gereksiz yük', uz: 'ortiqcha yuk' },
      { tr: 'dijital kopya', uz: 'raqamli nusxa' },
    ],
    questions: [
      {
        promptUz: 'Chipta olishdan OLDIN nimalarni tekshirish kerak?',
        options: [
          'Kiyim doʻkonlarini',
          'Pasport amal qilish muddati va viza talablarini',
          'Mehmonxona menyusini',
          'Shahar muzeylarini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Chamadonni ob-havoga mos tayyorlash nimadan qutqaradi?',
        options: ['Kechikishdan', 'Ortiqcha yukdan', 'Jarimadan', 'Issiqdan'],
        correctIndex: 1,
      },
      {
        promptUz: 'Samolyotga chiqishdan oldin telefonga nima saqlash tavsiya etiladi?',
        options: [
          'Koʻp oʻyinlar',
          'Muhim hujjatlarning raqamli nusxasini',
          'Shahar xaritasini',
          'Musiqa albomini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Yangi shaharga yetib borgach nimani olish vaqt va pulni tejaydi?',
        options: [
          'Taksi raqamini',
          'Jamoat transporti kartasini',
          'Yangi chamadonni',
          'Esdalik sovgʻasini',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-08': {
    titleTr: 'Sessizliğin İçindeki Sesler',
    titleUz: 'Sukunat ichidagi tovushlar',
    textTr:
      'Geçen hafta sonu telefonu kapatıp dağ eteklerindeki küçük bir pansiyona gittim. Sabah uyanırken şehir gürültüsü yerine kuş sesleri ve yaprakların hışırtısını duydum. Kahvaltı ederken pencereden süzülen güneş ışığı odaya huzur yayıyordu. Öğleden sonra orman patikasında yürürken zihnimin ne kadar berraklaştığını fark ettim. Sürekli ekranlara bakarken unuttuğumuz pek çok güzelliği, doğayla baş başa kalırken yeniden keşfediyoruz.',
    translationUz:
      'Oʻtgan dam olish kuni telefonni oʻchirib, togʻ etagidagi kichik mehmonxonaga bordim. Ertalab uygʻonar ekanman, shahar shovqini oʻrniga qushlar ovozi va barglarning shitirlashini eshitdim. Nonushta qilayotganimda derazadan tushayotgan quyosh nuri xonaga xotirjamlik tarqatardi. Tushdan keyin oʻrmon yoʻlagida yurar ekanman, ongim qanchalik tiniqlashganini sezdim. Doim ekranlarga qarab turib unutib qoʻygan koʻplab goʻzalliklarni tabiat bilan yolgʻiz qolar ekanmiz qaytadan kashf etamiz.',
    keyWords: [
      { tr: 'hışırtı', uz: 'shitirlash' },
      { tr: 'patika', uz: 'soʻqmoq, yoʻlak' },
      { tr: 'berraklaşmak', uz: 'tiniqlashmoq' },
    ],
    questions: [
      {
        promptUz: 'Qahramon dam olish kuni telefonni oʻchirib qayerga bordi?',
        options: [
          'Katta savdo markaziga',
          'Togʻ etagidagi kichik mehmonxonaga',
          'Dengiz portiga',
          'Yirik mehmonxonaga',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Ertalab uygʻonayotganida shahar shovqini oʻrniga nimalarni eshitdi?',
        options: [
          'Avtobus ovozini',
          'Qushlar ovozi va barglarning shitirlashini',
          'Musiqa ovozini',
          'Qurilish tovushini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Oʻrmon yoʻlagida yurayotganida nimani sezdi?',
        options: [
          'Juda charchaganini',
          'Ongi qanchalik tiniqlashganini',
          'Yoʻlni yoʻqotganini',
          'Sovuq tushganini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tabiat bilan yolgʻiz qolganda biz nima qilamiz?',
        options: [
          'Tezda zerikamiz',
          'Ekranlarga qarab unutgan goʻzalliklarni qayta kashf etamiz',
          'Koʻproq yangilik oʻqiymiz',
          'Ishlarni eslaymiz',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-09': {
    titleTr: 'Dedemin Eski Radyosu',
    titleUz: 'Bobomning eski radiosi',
    textTr:
      'Çocukluğumda dedemin salonunda kahverengi, ahşap bir radyo dururdu. Her akşam saat sekizde bütün aile radyoyu dinlemek için odada toplanırdı. Haberler biter bitmez dedem eski türkülerin hikâyelerini anlatırdı. O yıllarda internet olmadığı için herkes birbirinin yüzüne bakar, kahkahalar tüm evi doldururdu. Dedem bazen bana “Teknoloji işimizi kolaylaştırır ama sohbetin tadını asla veremez” derdi. O eski radyo bugün hâlâ kitaplığımın en özel köşesinde duruyor.',
    translationUz:
      'Bolaligimda bobomning mehmonxonasida jigarrang, yogʻoch radio turardi. Har kuni kechqurun soat sakkizda butun oila radioni tinglash uchun xonada yigʻilardi. Yangiliklar tugashi bilanoq bobom eski xalq qoʻshiqlarining hikoyalarini aytib berardi. Oʻsha yillarda internet boʻlmagani uchun hamma bir-birining yuziga qarar, kulgular butun uyni toʻldirardi. Bobom baʼzan menga “Texnologiya ishimizni osonlashtiradi, ammo suhbat lazzatini aslo bera olmaydi” derdi. Oʻsha eski radio bugun hanuz kitob javonimning eng aziz burchagida turibdi.',
    keyWords: [
      { tr: 'ahşap', uz: 'yogʻoch' },
      { tr: 'türkü', uz: 'xalq qoʻshigʻi' },
      { tr: 'köşe', uz: 'burchak' },
    ],
    questions: [
      {
        promptUz: 'Har kuni kechqurun soat sakkizda oila nima uchun yigʻilardi?',
        options: [
          'Kino koʻrish uchun',
          'Radioni tinglash uchun',
          'Ovqatlanish uchun',
          'Dars qilish uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Yangiliklar tugagach bobosi nimalar aytib berardi?',
        options: [
          'Eski xalq qoʻshiqlarining hikoyalarini',
          'Matematika masalalarini',
          'Ob-havo maʼlumotini',
          'Sayohat rejalarini',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Bobosining texnologiya haqidagi mashhur fikri qanday edi?',
        options: [
          'Texnologiya hammaga kerak emas',
          'Texnologiya ishni osonlashtiradi, ammo suhbat lazzatini bera olmaydi',
          'Internet tez orada hamma narsani almashtiradi',
          'Radioni tashlab yuborish kerak',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Oʻsha eski radio bugun qayerda saqlanmoqda?',
        options: [
          'Muzeyda',
          'Kitob javonining eng aziz burchagida',
          'Qishloqda',
          'Doʻkon vitrinasida',
        ],
        correctIndex: 1,
      },
    ],
  },
  'b1-10': {
    titleTr: 'Misafirperverlik: Ortak Bir Değer',
    titleUz: 'Mehmondoʻstlik: mushtarak qadriyat',
    textTr:
      'Hem Türk hem de Özbek kültüründe misafir, eve bereket getiren çok özel bir konuktur. Kapıdan giren kişiye önce güler yüz gösterilir ve evin en rahat köşesi ayrılır. Çay demlenmeden, sofraya sıcak ekmek ve ikramlar konmadan sohbet başlamaz. Bence bu gelenek yalnızca yemek paylaşmak değildir; aynı zamanda karşımızdaki insana “sen benim için değerlisin” demenin en samimi yoludur. Modern dünyada hız artsa da bu sıcak kültürü korumak toplumları güçlü kılar.',
    translationUz:
      'Ham turk, ham oʻzbek madaniyatida mehmon uyga baraka olib keladigan juda aziz kishidir. Eshikdan kirgan insonga avvalo ochiq chehra koʻrsatiladi va uyning eng qulay burchagi ajratiladi. Choy damlanmasdan, dasturxonga issiq non va noz-neʼmatlar qoʻyilmasdan suhbat boshlanmaydi. Menimcha, bu anʼana faqatgina ovqat baham koʻrish emas; ayni paytda qarshimizdagi insonga “sen men uchun qadrlisan” deyishning eng samimiy yoʻlidir. Zamonaviy dunyoda tezlik oshsa-da, bu iliq madaniyatni asrash jamiyatlarni kuchli qiladi.',
    keyWords: [
      { tr: 'bereket', uz: 'baraka' },
      { tr: 'ikram', uz: 'mehmonnavozlik, noz-neʼmat' },
      { tr: 'güçlü kılmak', uz: 'kuchli qilmoq' },
    ],
    questions: [
      {
        promptUz: 'Turk va oʻzbek madaniyatida mehmon uyga nima olib keladi deb qaraladi?',
        options: ['Shovqin', 'Baraka', 'Xarajat', 'Yangilik'],
        correctIndex: 1,
      },
      {
        promptUz: 'Suhbat boshlanishidan oldin dasturxonda nimalar boʻlishi odat tusiga kirgan?',
        options: [
          'Muzqaymoq va sharbat',
          'Choy, issiq non va noz-neʼmatlar',
          'Faqat qahva',
          'Kitob va daftar',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Muallifning fikricha, bu anʼana aslida nimaning samimiy yoʻlidir?',
        options: [
          'Boylikni koʻrsatishning',
          'Qarshimizdagi insonga “sen men uchun qadrlisan” deyishning',
          'Vaqtni tez oʻtkazishning',
          'Rasmiy kelishuv tuzishning',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Zamonaviy dunyoda bu iliq madaniyatni asrash nimaga yordam beradi?',
        options: [
          'Texnologiyani sekinlashtirishga',
          'Jamiyatlarni kuchli qilishga',
          'Uy qurilishini oshirishga',
          'Sayohatlarni kamaytirishga',
        ],
        correctIndex: 1,
      },
    ],
  },
};
