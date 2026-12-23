import type { ReadingPack } from './types.ts';

export const READING_B2: Record<string, ReadingPack> = {
  'b2-01': {
    titleTr: 'Tarihi Kervansarayın Yeniden Açılışı',
    titleUz: 'Tarixiy karvonsaroyning qayta ochilishi',
    textTr:
      'On altıncı yüzyılda inşa edilen eski kervansaray, üç yıl süren kapsamlı bir restorasyonun ardından yeniden ziyarete açıldı. Çalışmalar sırasında yıpranmış taş duvarlar özenle onarıldı ve avlunun ortasındaki çeşme özgün hâline getirildi. Proje, kültür bakanlığı ile yerel üniversitenin mimarlık bölümü tarafından ortaklaşa yürütüldü. Açılış töreninde yapılan açıklamaya göre, yapının üst katları genç araştırmacılar için bir kütüphane ve sergi salonu olarak kullanılacak. Ayrıca bölge halkının katılımını artırmak amacıyla her hafta ücretsiz tarih söyleşileri düzenlenecek. Yetkililer, bu tür projelerin yalnızca geçmişi korumakla kalmayıp turizm gelirlerini de önemli ölçüde artıracağını vurguladı.',
    translationUz:
      'Oʻn oltinchi asrda qurilgan eski karvonsaroy uch yil davom etgan keng koʻlamli restavratsiyadan soʻng yana tashrif buyuruvchilar uchun ochildi. Ishlar davomida yemirilgan tosh devorlar sinchkovlik bilan taʼmirlandi va hovli oʻrtasidagi favvora asl holiga keltirildi. Loyiha madaniyat vazirligi va mahalliy universitetning arxitektura fakulteti tomonidan hamkorlikda amalga oshirildi. Ochilish marosimida berilgan maʼlumotga koʻra, binoning yuqori qavatlari yosh tadqiqotchilar uchun kutubxona va koʻrgazma zali sifatida ishlatiladi. Shuningdek, mahalliy aholining ishtirokini oshirish maqsadida har hafta bepul tarixiy suhbatlar tashkil etiladi. Mutasaddilar bunday loyihalar nafaqat oʻtmishni asrashini, balki turizm daromadlarini ham sezilarli darajada oshirishini taʼkidladilar.',
    keyWords: [
      { tr: 'inşa edilmek', uz: 'qurilmoq, barpo etilmoq' },
      { tr: 'özgün hâline getirilmek', uz: 'asl holiga keltirilmoq' },
      { tr: 'ortaklaşa yürütülmek', uz: 'hamkorlikda amalga oshirilmoq' },
    ],
    questions: [
      {
        promptUz: 'Tarixiy karvonsaroyning restavratsiyasi qancha davom etgan?',
        options: ['Bir yil', 'Ikki yil', 'Uch yil', 'Besh yil'],
        correctIndex: 2,
      },
      {
        promptUz: 'Loyiha kimlar tomonidan hamkorlikda amalga oshirilgan?',
        options: [
          'Madaniyat vazirligi va mahalliy universitet arxitektura fakulteti',
          'Shahar hokimiyati va xususiy mehmonxona',
          'Xalqaro bank va sayyohlik agentligi',
          'Faqat mahalliy ustalar va koʻngillilar',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Binoning yuqori qavatlari nima maqsadda ishlatiladi?',
        options: [
          'Restoran va mehmonxona sifatida',
          'Yosh tadqiqotchilar uchun kutubxona va koʻrgazma zali sifatida',
          'Savdo doʻkonlari sifatida',
          'Maʼmuriy idoralar sifatida',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Mutasaddilar bu kabi loyihalarning qanday qoʻshimcha foydasini taʼkidlashdi?',
        options: [
          'Yoʻl qatnovini yengillashtirishini',
          'Barcha muzeylarni bepul qilishini',
          'Yangi universitet binolari qurilishini',
          'Turizm daromadlarini sezilarli oshirishini',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-02': {
    titleTr: 'Uluslararası Konferans Hazırlıkları',
    titleUz: 'Xalqaro konferensiyaga tayyorgarlik',
    textTr:
      'Şirketimiz önümüzdeki ay iki yüz uzmanın katılacağı uluslararası bir ekonomi konferansı düzenleyecek. Genel müdür, hazırlıkların eksiksiz ilerlemesi için tüm birimleri görevlendirdi. Önce teknik ekibe salonun ses ve görüntü sistemlerini kontrol ettirdik; ardından bir tasarım ajansına afişleri ve dijital davetiyeleri hazırlattık. Yurt dışından gelecek konuşmacıların otel rezervasyonları asistanımıza yaptırıldı. Ayrıca eş zamanlı çeviri hizmeti sunması için deneyimli üç tercümanla anlaşıldı. Konferans sonunda katılımcılara kısa bir değerlendirme anketi doldurtularak gelecek yılın programı şekillendirilecek.',
    translationUz:
      'Kompaniyamiz kelasi oy ikki yuz nafar mutaxassis ishtirok etadigan xalqaro iqtisodiy konferensiya tashkil etadi. Bosh direktor tayyorgarlik ishlari bekamu koʻst ketishi uchun barcha boʻlimlarga topshiriq berdi. Avval texnik jamoaga zalning ovoz va tasvir tizimlarini tekshirtirdik; soʻngra dizayn agentligiga afishalar va raqamli taklifnomalarni tayyorlattik. Xorijdan keladigan maʼruzachilarning mehmonxona bandlovlari assistentimizga qildirildi. Bundan tashqari, sinxron tarjima xizmati koʻrsatish uchun uch nafar tajribali tarjimon bilan kelishildi. Konferensiya yakunida ishtirokchilarga qisqa baholash soʻrovnomasi toʻldirtirilib, kelgusi yil dasturi shakllantiriladi.',
    keyWords: [
      { tr: 'kontrol ettirmek', uz: 'tekshirtirmoq' },
      { tr: 'eş zamanlı çeviri', uz: 'sinxron tarjima' },
      { tr: 'anket doldurtmak', uz: 'soʻrovnoma toʻldirtirmoq' },
    ],
    questions: [
      {
        promptUz: 'Konferensiyada nechta mutaxassis ishtirok etishi rejalashtirilgan?',
        options: ['Yuz nafar', 'Bir yuz ellik nafar', 'Ikki yuz nafar', 'Uch yuz nafar'],
        correctIndex: 2,
      },
      {
        promptUz: 'Dizayn agentligiga nima tayyorlatilgan?',
        options: [
          'Ovoz va tasvir tizimlari',
          'Afishalar va raqamli taklifnomalar',
          'Mehmonxona bandlovlari',
          'Sinxron tarjima dasturi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Sinxron tarjima xizmati uchun nechta tarjimon bilan kelishilgan?',
        options: ['Uch nafar tajribali tarjimon', 'Ikki nafar talaba', 'Beshta onlayn tarjimon', 'Bitta maslahatchi'],
        correctIndex: 0,
      },
      {
        promptUz: 'Konferensiya yakunida nima maqsadda soʻrovnoma toʻldirtiriladi?',
        options: [
          'Xodimlar maoshini hisoblash uchun',
          'Yangi bino sotib olish uchun',
          'Ishtirokchilarga sertifikat yuborish uchun',
          'Kelgusi yil dasturini shakllantirish uchun',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-03': {
    titleTr: 'Belediye Başkanının Basın Açıklaması',
    titleUz: 'Shahar hokimining matbuot bayonoti',
    textTr:
      'Sabah saatlerinde düzenlenen basın toplantısında belediye başkanı, şehir içi ulaşımda yeni bir dönemin başlayacağını duyurdu. Başkan, yaz aylarına kadar üç farklı bölgeye elektrikli otobüs hatlarının açılacağını belirtti. Gazetecilerin trafik yoğunluğuna ilişkin soruları üzerine, mevcut ana caddelerde bisiklet yollarının genişletileceğini ve akıllı trafik ışıklarının devreye alınacağını söyledi. Ayrıca proje maliyetinin büyük bölümünün çevre dostu hibelerden karşılanacağını ifade etti. Toplantının sonunda vatandaşların önerilerini çevrim içi platform üzerinden paylaşabileceklerini hatırlattı.',
    translationUz:
      'Ertalab oʻtkazilgan matbuot anjumanida shahar hokimi shahar ichi transportida yangi davr boshlanishini maʼlum qildi. Hokim yoz oylarigacha uchta turli hududga elektr avtobus yoʻnalishlari ochilishini taʼkidladi. Jurnalistlarning tirbandlik haqidagi savollariga javoban, mavjud asosiy koʻchalarda velosiped yoʻlaklari kengaytirilishi va aqlli svetoforlar ishga tushirilishini aytdi. Shuningdek, loyiha xarajatlarining katta qismi ekologik grantlar hisobidan qoplanishini bildirdi. Uchrashuv yakunida fuqarolar oʻz takliflarini onlayn platforma orqali yuborishlari mumkinligini eslatib oʻtdi.',
    keyWords: [
      { tr: 'basın toplantısı', uz: 'matbuot anjumani' },
      { tr: 'devreye alınmak', uz: 'ishga tushirilmoq' },
      { tr: 'karşılanmak', uz: 'qoplanmoq (xarajat)' },
    ],
    questions: [
      {
        promptUz: 'Hokim matbuot anjumanida qaysi sohaga oid yangilikni eʼlon qildi?',
        options: ['Sogʻliqni saqlash', 'Shahar ichi transporti', 'Maktab taʼlimi', 'Qishloq xoʻjaligi'],
        correctIndex: 1,
      },
      {
        promptUz: 'Yoz oylarigacha nechta hududga elektr avtobus yoʻnalishi ochiladi?',
        options: ['Ikkita', 'Uchta', 'Toʻrtta', 'Beshta'],
        correctIndex: 1,
      },
      {
        promptUz: 'Tirbandlikni kamaytirish uchun qanday chora koʻrilishi aytildi?',
        options: [
          'Barcha avtomobillarni taqiqlash',
          'Yangi aeroport qurish',
          'Velosiped yoʻlaklarini kengaytirish va aqlli svetoforlar oʻrnatish',
          'Avtobus chiptalarini uch baravar oshirish',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Loyiha xarajatlarining asosiy qismi qayerdan qoplanadi?',
        options: [
          'Ekologik grantlardan',
          'Faqat avtobus chiptalaridan',
          'Xorijiy qarzdan',
          'Mahalliy doʻkonlar soligʻidan',
        ],
        correctIndex: 0,
      },
    ],
  },
  'b2-04': {
    titleTr: 'Zorluklara Rağmen Yeşil Şehir Hedefi',
    titleUz: 'Qiyinchiliklarga qaramay yashil shahar maqsadi',
    textTr:
      'Büyük şehirlerde nüfus hızla artmasına rağmen birçok belediye yeşil alanları korumak için kararlı adımlar atıyor. İklim değişikliğinin etkileri her geçen yıl daha belirgin olduğu hâlde, bazı bölgelerde halkın geri dönüşüm alışkanlığı hâlâ istenilen düzeyde değil. Uzmanlar, yüksek maliyetlere rağmen güneş enerjisine yatırım yapmanın uzun vadede bütçeye ciddi katkı sağladığını belirtiyor. Bununla birlikte, toplu taşıma yeterince gelişmiş olmasına karşın pek çok kişi işe özel aracıyla gitmeyi tercih ediyor. Dolayısıyla yalnızca altyapı yatırımları yeterli değil; kalıcı bir değişim için toplumsal farkındalık da şart.',
    translationUz:
      'Yirik shaharlarda aholi soni tez oʻsib borishiga qaramay, koʻplab hokimiyatlar yashil hududlarni saqlab qolish uchun qatʼiy qadamlar tashlamoqda. Iqlim oʻzgarishi taʼsirlari yil sayin yaqqol sezilayotgan boʻlsa-da, ayrim hududlarda aholining chiqindilarni qayta ishlash odati hali ham kutilgan darajada emas. Mutaxassislar yuqori xarajatlarga qaramay quyosh energiyasiga sarmoya kiritish uzoq muddatda budjetga katta foyda keltirishini taʼkidlaydilar. Shu bilan birga, jamoat transporti yetarlicha rivojlangan boʻlishiga qaramay, koʻpchilik ishga shaxsiy avtomobilida borishni afzal koʻradi. Demak, faqat infratuzilma sarmoyalari yetarli emas; barqaror oʻzgarish uchun ijtimoiy onglilik ham zarur.',
    keyWords: [
      { tr: 'kararlı adımlar atmak', uz: 'qatʼiy qadamlar tashlamoq' },
      { tr: 'uzun vadede', uz: 'uzoq muddatda' },
      { tr: 'toplumsal farkındalık', uz: 'ijtimoiy onglilik, xabardorlik' },
    ],
    questions: [
      {
        promptUz: 'Matnga koʻra, aholining qaysi odati hali ham kutilgan darajada emas?',
        options: [
          'Sport bilan shugʻullanish odati',
          'Chiqindilarni qayta ishlash odati',
          'Kitob oʻqish odati',
          'Chet tillarini oʻrganish odati',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Quyosh energiyasiga sarmoya kiritish qanday natija beradi?',
        options: [
          'Faqat qishda foyda beradi',
          'Budjetga zarar keltiradi',
          'Uzoq muddatda budjetga jiddiy hissa qoʻshadi',
          'Hech qanday oʻzgarish qilmaydi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Jamoat transporti rivojlangan boʻlishiga qaramay, koʻpchilik nima qiladi?',
        options: [
          'Ishga shaxsiy avtomobilida boradi',
          'Uyda ishlashni rad etadi',
          'Faqat poyezdda sayohat qiladi',
          'Shahar tashqarisiga koʻchadi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muallifning xulosasiga koʻra, barqaror oʻzgarish uchun yana nima zarur?',
        options: [
          'Barcha yoʻllarni yopish',
          'Faqat yangi zavodlar qurish',
          'Xorijdan suv sotib olish',
          'Ijtimoiy onglilik',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-05': {
    titleTr: 'Dijital Not Alma ve Hafıza Araştırması',
    titleUz: 'Raqamli eslatma olish va xotira tadqiqoti',
    textTr:
      'Üniversitede yapılan güncel bir araştırma, öğrencilerin not alma yöntemlerinin akademik başarı üzerindeki etkisini inceledi. Deneye katılan yüz yirmi öğrenci iki gruba ayrıldı: İlk grup ders sırasında bilgisayarda not tutarken ikinci grup kâğıt ve kalem kullandı. Dört hafta sonra uygulanan kavrama testinde, elle not alan öğrencilerin temel kavramları daha kalıcı biçimde hatırladığı gözlemlendi. Araştırmacılara göre bu durumun sebebi, elle yazarken bilginin mecburen özetlenmesi ve zihinsel süzgeçten geçirilmesidir. Bununla birlikte ekip, verimli ders tekrarı için dijital araçlarla klasik yöntemin birlikte kullanılmasını öneriyor.',
    translationUz:
      'Universitetda oʻtkazilgan zamonaviy tadqiqot talabalarning eslatma olish usullarining akademik muvaffaqiyatga taʼsirini oʻrgandi. Tajribada qatnashgan bir yuz yigirma nafar talaba ikki guruhga boʻlindi: birinchi guruh dars paytida kompyuterda yozgan boʻlsa, ikkinchi guruh qogʻoz va qalamdan foydalandi. Toʻrt hafta oʻtgach oʻtkazilgan tushunish testida qoʻlda yozgan talabalar asosiy tushunchalarni uzoqroq va mustahkamroq eslab qolgani kuzatildi. Tadqiqotchilar fikricha, buning sababi qoʻlda yozishda axborotning majburan qisqartirilishi va aqliy filtrdan oʻtkazilishidir. Shu bilan birga, jamoa samarali takrorlash uchun raqamli vositalar bilan anʼanaviy usulni birgalikda qoʻllashni tavsiya etadi.',
    keyWords: [
      { tr: 'kavrama testi', uz: 'tushunish, oʻzlashtirish testi' },
      { tr: 'kalıcı biçimde', uz: 'mustahkam, uzoq muddatli tarzda' },
      { tr: 'zihinsel süzgeç', uz: 'aqliy filtr, saralash' },
    ],
    questions: [
      {
        promptUz: 'Tajribada jami nechta talaba qatnashgan?',
        options: ['Seksan nafar', 'Yuz nafar', 'Bir yuz yigirma nafar', 'Ikki yuz nafar'],
        correctIndex: 2,
      },
      {
        promptUz: 'Toʻrt haftalik testda qaysi guruh yaxshiroq natija koʻrsatgan?',
        options: [
          'Qoʻlda qogʻozga yozgan guruh',
          'Faqat ovoz yozib olgan guruh',
          'Kompyuterda tez yozgan guruh',
          'Ikkala guruh bir xil ball olgan',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Tadqiqotchilar qoʻlda yozishning ustunligini nima bilan izohlashdi?',
        options: [
          'Qogʻozning arzonroq boʻlishi bilan',
          'Axborotning qisqartirilishi va aqliy filtrdan oʻtkazilishi bilan',
          'Darslarning qisqa davom etishi bilan',
          'Oʻqituvchilarning qattiq nazorati bilan',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tadqiqot jamoasi samarali takrorlash uchun nima tavsiya etadi?',
        options: [
          'Kompyuterlardan butunlay voz kechishni',
          'Hech qanday eslatma yozmaslikni',
          'Faqat imtihon kechasi oʻqishni',
          'Raqamli vositalar bilan anʼanaviy usulni birga qoʻllashni',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-06': {
    titleTr: 'Bir Girişimcinin Geriye Dönük Değerlendirmesi',
    titleUz: 'Bir tadbirkorning ortga nazar solishi',
    textTr:
      'Genç girişimci Kerem, beş yıl önce kurduğu küçük teknoloji şirketinin hikâyesini üniversiteli öğrencilere anlattı. Konuşmasında ilk hatalarına samimiyetle değinen Kerem, “Başlangıçta pazar araştırmasını daha dikkatli yapsaydık, ilk altı ayda bu kadar gereksiz harcama yapmazdık,” dedi. Ayrıca deneyimli bir danışmanla erken aşamada çalışsaydı ürün geliştirme sürecinin çok daha hızlı ilerleyeceğini vurguladı. Yine de hiçbir zorluktan pişman olmadığını, her yanlış kararın kendisine paha biçilmez bir tecrübe kazandırdığını söyledi. Öğrencilere tavsiyesi ise netti: Fikirlerinizi yalnızca kâğıt üzerinde tutmayın, küçük de olsa sahada test edin.',
    translationUz:
      'Yosh tadbirkor Kerem besh yil avval asos solgan kichik texnologiya kompaniyasi hikoyasini universitet talabalariga soʻzlab berdi. Nutqida dastlabki xatolariga samimiyat bilan toʻxtalgan Kerem: “Boshida bozor tadqiqotini eʼtiborliroq oʻtkazganimizda edi, dastlabki olti oyda bunchalik ortiqcha xarajat qilmas edik”, dedi. Shuningdek, tajribali maslahatchi bilan erta bosqichda ishlaganida mahsulot yaratish jarayoni ancha tezroq ketgan boʻlishini taʼkidladi. Shunga qaramay, hech bir qiyinchilikdan afsuslanmasligini, har bir notoʻgʻri qaror unga bebaho tajriba berganini aytdi. Talabalarga maslahati esa aniq edi: gʻoyalaringizni faqat qogʻozda qoldirmang, kichik boʻlsa ham amaliyotda sinab koʻring.',
    keyWords: [
      { tr: 'pazar araştırması', uz: 'bozor tadqiqoti' },
      { tr: 'erken aşamada', uz: 'erta bosqichda' },
      { tr: 'paha biçilmez', uz: 'bebaho' },
    ],
    questions: [
      {
        promptUz: 'Kerem kompaniyasiga qancha vaqt avval asos solgan?',
        options: ['Ikki yil avval', 'Uch yil avval', 'Besh yil avval', 'Oʻn yil avval'],
        correctIndex: 2,
      },
      {
        promptUz: 'Bozor tadqiqotini eʼtiborliroq qilganida nima boʻlmas edi?',
        options: [
          'Dastlabki olti oyda ortiqcha xarajat qilmas edi',
          'Universitetga kirmas edi',
          'Kompaniyani yopmas edi',
          'Xorijga koʻchmas edi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Erta bosqichda tajribali maslahatchi bilan ishlash nima bergan boʻlar edi?',
        options: [
          'Darhol katta ofis olishni',
          'Mahsulot yaratish jarayonining tezroq ketishini',
          'Hech qachon ishlamaslikni',
          'Reklamadan voz kechishni',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Kerem talabalarga yakunda qanday maslahat berdi?',
        options: [
          'Katta kredit olishni',
          'Faqat nazariy kitoblar oʻqishni',
          'Tajriba toʻplashni kutib oʻtirishni',
          'Gʻoyalarni kichik boʻlsa ham amaliyotda sinab koʻrishni',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-07': {
    titleTr: 'Kurumsal İş Birliği Teklif Mektubu',
    titleUz: 'Rasmiy hamkorlik taklif xati',
    textTr:
      'Sayın Yetkili, şirketimiz son on yıldır Orta Asya ile Türkiye arasındaki eğitim ve kültür projelerinde aktif rol almaktadır. Önümüzdeki sonbahar döneminde İstanbul’da düzenleyeceğimiz uluslararası öğrenci fuarına kurumunuzun da ortak olarak katılmasını arzu ediyoruz. Etkinliğe kırktan fazla üniversite ve yaklaşık üç bin ziyaretçinin iştirak etmesi beklenmektedir. İş birliği kapsamında kurumunuza özel bir tanıtım standı ve açılış oturumunda konuşma hakkı tahsis edilecektir. Ayrıntılı bütçe planı ve taslak program ekte sunulmuştur. Konuyu uygun bir tarihte çevrim içi toplantıda değerlendirmekten memnuniyet duyarız. Saygılarımızla.',
    translationUz:
      'Hurmatli mutasaddi, kompaniyamiz soʻnggi oʻn yil davomida Markaziy Osiyo va Turkiya oʻrtasidagi taʼlim hamda madaniyat loyihalarida faol ishtirok etib kelmoqda. Kelgusi kuz mavsumida Istanbulda oʻtkazadigan xalqaro talabalar koʻrgazmasida tashkilotingiz ham hamkor sifatida qatnashishini istaymiz. Tadbirda qirqdan ortiq universitet va taxminan uch ming nafar mehmon ishtirok etishi kutilmoqda. Hamkorlik doirasida tashkilotingizga maxsus taqdimot stendi va ochilish majlisida soʻzga chiqish huquqi ajratiladi. Batafsil budjet rejasi va dastur loyihasi ilovada taqdim etilgan. Masalani qulay sanada onlayn uchrashuvda muhokama qilishdan mamnun boʻlamiz. Hurmat bilan.',
    keyWords: [
      { tr: 'iştirak etmek', uz: 'ishtirok etmoq' },
      { tr: 'tahsis edilmek', uz: 'ajratilmoq (joy, huquq)' },
      { tr: 'taslak program', uz: 'dastur loyihasi' },
    ],
    questions: [
      {
        promptUz: 'Kompaniya soʻnggi oʻn yilda qaysi sohalarda faoliyat yuritgan?',
        options: [
          'Qurilish va energetika',
          'Taʼlim va madaniyat loyihalari',
          'Avtomobil savdosi',
          'Tibbiyot texnikasi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Koʻrgazma qachon va qayerda oʻtkazilishi rejalashtirilgan?',
        options: [
          'Kelgusi kuzda Istanbulda',
          'Bahorda Anqarada',
          'Qishda Toshkentda',
          'Yozda Bokuda',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Hamkor tashkilotga qanday imkoniyatlar ajratiladi?',
        options: [
          'Faqat bepul aviachipta',
          'Shahar sayohati va sovgʻalar',
          'Maxsus taqdimot stendi va ochilishda soʻzga chiqish huquqi',
          'Yangi ofis ijarasi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Xat muallifi masalani qanday muhokama qilishni taklif etgan?',
        options: [
          'Pochta orqali qogʻoz yuborib',
          'Keyingi yili uchrashib',
          'Telefon SMS orqali',
          'Qulay sanada onlayn uchrashuvda',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-08': {
    titleTr: 'Başarılı Takım Çalışmasının Sırrı',
    titleUz: 'Muvaffaqiyatli jamoaviy ish siri',
    textTr:
      'Modern iş dünyasında tek başına çalışmak yerine ekiplerin uyum içinde hareket etmesi giderek daha fazla önem kazanıyor. Farklı uzmanlık alanlarından gelen çalışanlar düzenli toplantılarda görüş alışverişinde bulunduğunda sorunlara çok daha yaratıcı çözümler üretiliyor. Sağlıklı bir çalışma ortamında ekip üyeleri birbirlerine güvenir, sorumlulukları paylaşır ve gerektiğinde birbirlerini destekler. Ancak iletişim kopukluğu yaşandığında küçük anlaşmazlıklar büyüyebilir ve proje takvimi aksayabilir. Bu yüzden başarılı yöneticiler, çalışanların birbirini dikkatle dinlemesini ve yapıcı eleştirilerde bulunmasını teşvik ediyor.',
    translationUz:
      'Zamonaviy ish dunyosida yolgʻiz ishlash oʻrniga jamoalarning uygʻun harakat qilishi tobora muhim ahamiyat kasb etmoqda. Turli mutaxassislik sohalaridan kelgan xodimlar muntazam uchrashuvlarda fikr almashganda, muammolarga ancha ijodiy yechimlar topiladi. Sogʻlom ish muhitida jamoa aʼzolari bir-biriga ishonadi, masʼuliyatni boʻlishadi va zarurat tugʻilganda bir-birini qoʻllab-quvvatlaydi. Biroq aloqa uzilishi yuz berganda, kichik kelishmovchiliklar kattalashishi va loyiha jadvali buzilishi mumkin. Shu bois muvaffaqiyatli rahbarlar xodimlarning bir-birini diqqat bilan tinglashini va konstruktiv tanqid bildirishini ragʻbatlantiradilar.',
    keyWords: [
      { tr: 'görüş alışverişinde bulunmak', uz: 'fikr almashmoq' },
      { tr: 'iletişim kopukluğu', uz: 'muloqot uzilishi' },
      { tr: 'yapıcı eleştiri', uz: 'konstruktiv, foydali tanqid' },
    ],
    questions: [
      {
        promptUz: 'Xodimlar muntazam uchrashuvlarda fikr almashganda qanday natija beradi?',
        options: [
          'Ish vaqti qisqaradi',
          'Muammolarga ancha ijodiy yechimlar topiladi',
          'Hech qanday xato boʻlmaydi',
          'Maoshlar avtomatik oshadi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Sogʻlom ish muhitida jamoa aʼzolari nima qilishadi?',
        options: [
          'Bir-biridan sir saqlashadi',
          'Har kim faqat oʻzi uchun ishlaydi',
          'Bir-biriga ishonadi, masʼuliyatni boʻlishadi va qoʻllab-quvvatlaydi',
          'Uchrashuvlarga qatnashmaydi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Muloqot uzilishi yuz berganda nima sodir boʻlishi mumkin?',
        options: [
          'Kichik kelishmovchiliklar kattalashib, loyiha jadvali buzilishi mumkin',
          'Loyiha muddatidan oldin tugaydi',
          'Yangi mijozlar soni keskin oshadi',
          'Byudjet tejaladi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muvaffaqiyatli rahbarlar xodimlarda nimani ragʻbatlantiradilar?',
        options: [
          'Tez qaror qabul qilib gaplashmaslikni',
          'Faqat rahbar fikrini takrorlashni',
          'Ishdan keyin kechgacha qolishni',
          'Bir-birini tinglash va konstruktiv tanqid bildirishni',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-09': {
    titleTr: 'Dijital Medya Okuryazarlığı ve Çevre Bilinci',
    titleUz: 'Raqamli media savodxonligi va atrof-muhit ongi',
    textTr:
      'Sosyal medya platformları çevre sorunlarını geniş kitlelere ulaştırmada güçlü bir araç hâline geldi. Öte yandan, bu ortamlarda doğruluk payı olmayan ve abartılı bilgiler de hızla yayılabiliyor. Uzmanlar, okurların karşılaştıkları her haberi paylaşmadan önce güvenilir bilimsel kaynaklardan teyit etmesi gerektiğini vurguluyor. Örneğin geri dönüşüm ve enerji tasarrufu konusunda doğru veri paylaşmak, gerçek anlamda bilinçli tüketimi destekliyor. Aksi takdirde yanıltıcı paylaşımlar insanların güvenini zedeleyerek somut çözüm üretme çabalarını yavaşlatabiliyor. Kısacası, sürdürülebilir bir gelecek için hem ekolojik hem de dijital sorumluluk taşımalıyız.',
    translationUz:
      'Ijtimoiy tarmoq platformalari atrof-muhit muammolarini keng ommaga yetkazishda kuchli vositaga aylandi. Boshqa tomondan, bu muhitda haqiqatga toʻgʻri kelmaydigan va boʻrttirilgan maʼlumotlar ham tez tarqalishi mumkin. Mutaxassislar oʻquvchilar duch kelgan har bir xabarni ulashishdan avval ishonchli ilmiy manbalardan tekshirib koʻrishlari kerakligini taʼkidlaydilar. Masalan, chiqindilarni qayta ishlash va energiya tejash boʻyicha toʻgʻri maʼlumot ulashish haqiqiy ongli isteʼmolni qoʻllab-quvvatlaydi. Aks holda, chalgʻituvchi xabarlar odamlar ishonchiga putur yetkazib, amaliy yechim izlash harakatlarini sekinlashtirishi mumkin. Qisqasi, barqaror kelajak uchun ham ekologik, ham raqamli masʼuliyatni his etishimiz lozim.',
    keyWords: [
      { tr: 'teyit etmek', uz: 'tasdiqlamoq, tekshirib koʻrmoq' },
      { tr: 'yanıltıcı paylaşım', uz: 'chalgʻituvchi, notoʻgʻri post' },
      { tr: 'bilinçli tüketim', uz: 'ongli isteʼmol' },
    ],
    questions: [
      {
        promptUz: 'Ijtimoiy tarmoqlarning atrof-muhit mavzusidagi ijobiy roli nima?',
        options: [
          'Barcha muammolarni oʻzi hal qilishi',
          'Atrof-muhit muammolarini keng ommaga yetkazishi',
          'Elektr energiyasini kamaytirishi',
          'Qogʻoz ishlab chiqarishni oshirishi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Mutaxassislar xabarni ulashishdan oldin nima qilishni maslahat berishadi?',
        options: [
          'Darhol koʻp guruhlarga yuborishni',
          'Faqat sarlavhasini oʻqishni',
          'Ishonchli ilmiy manbalardan tekshirib koʻrishni',
          'Izohlarni yopib qoʻyishni',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Chalgʻituvchi xabarlar qanday salbiy oqibatga olib kelishi mumkin?',
        options: [
          'Odamlar ishonchiga putur yetkazib, amaliy yechimlarni sekinlashtirishi',
          'Internet tezligini tushirishi',
          'Ilmiy tadqiqotlarni bepul qilishi',
          'Reklama narxlarini pasaytirishi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Barqaror kelajak uchun qanday ikki masʼuliyat zarur?',
        options: [
          'Siyosiy va sport',
          'Turistik va tijoriy',
          'Texnik va moliyaviy',
          'Ekologik va raqamli',
        ],
        correctIndex: 3,
      },
    ],
  },
  'b2-10': {
    titleTr: 'Etkili Tartışma ve İkna Sanatının İlkeleri',
    titleUz: 'Samarali bahs-munozara va ishontirish sanʼati tamoyillari',
    textTr:
      'Yapıcı bir münazara, sesini yükselterek değil, mantıklı kanıtlar sunarak kazanılır. Tartışma sırasında karşı tarafın sözünü kesmek yerine argümanlarını sonuna kadar dinlemek, hem saygı göstergesi hem de stratejik bir avantajdır. Çünkü rakibinizin dayandığı temel noktayı doğru anlarsanız daha tutarlı bir karşı görüş geliştirebilirsiniz. Ayrıca yalnızca duygusal ifadelere başvurmak ikna gücünü azaltırken istatistikler ve somut örnekler konuşmanıza ağırlık kazandırır. Unutmamak gerekir ki başarılı bir tartışmanın asıl amacı rakibi yenmek değil, gerçeğe ve ortak bir çözüme daha fazla yaklaşmaktır.',
    translationUz:
      'Samarali bahs-munozara ovozni balandlatish orqali emas, mantiqiy dalillar keltirish orqali yutiladi. Bahs paytida qarshi tomonning gapini boʻlish oʻrniga, uning dalillarini oxirigacha tinglash ham hurmat belgisi, ham strategik ustunlikdir. Chunki raqibingiz tayanayotgan asosiy nuqtani toʻgʻri tushunsangiz, izchilroq qarshi fikr ishlab chiqa olasiz. Bundan tashqari, faqat hissiy iboralarga murojaat qilish ishontirish kuchini kamaytiradi, statistik maʼlumotlar va aniq misollar esa nutqingizga salmoq beradi. Unutmaslik kerakki, muvaffaqiyatli bahsning asl maqsadi raqibni yengish emas, haqiqatga va umumiy yechimga yaqinlashishdir.',
    keyWords: [
      { tr: 'mantıklı kanıt', uz: 'mantiqiy dalil' },
      { tr: 'tutarlı görüş', uz: 'izchil fikr' },
      { tr: 'ağırlık kazandırmak', uz: 'salmoq, ahamiyat qoʻshmoq' },
    ],
    questions: [
      {
        promptUz: 'Samarali bahs-munozara qanday yutiladi?',
        options: [
          'Ovozni balandlatish orqali',
          'Mantiqiy dalillar keltirish orqali',
          'Gapni tez-tez boʻlish orqali',
          'Shaxsiy tanqidlar orqali',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Raqibning dalillarini oxirigacha tinglash nega strategik ustunlik beradi?',
        options: [
          'Vaqtni choʻzish uchun',
          'Uning asosiy nuqtasini tushunib, izchilroq qarshi fikr bildirish uchun',
          'Bahsni toʻxtatish uchun',
          'Tinglovchilarni charchatish uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Nutqning ishontirish kuchini nima oshiradi?',
        options: [
          'Statistik maʼlumotlar va aniq misollar',
          'Faqat hissiy iboralar',
          'Baland kulgi',
          'Uzun jimlik',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muallifga koʻra, muvaffaqiyatli bahsning asl maqsadi nima?',
        options: [
          'Raqibni omma oldida xafa qilish',
          'Eng koʻp gapirgan odam boʻlish',
          'Fikrni umuman oʻzgartirmaslik',
          'Haqiqatga va umumiy yechimga yaqinlashish',
        ],
        correctIndex: 3,
      },
    ],
  },
};
