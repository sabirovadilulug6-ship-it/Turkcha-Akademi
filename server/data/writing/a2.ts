import type { ServerWritingPack } from './types.ts';

export const WRITING_A2: Record<string, ServerWritingPack> = {
  'a2-01': {
    titleUz: 'Unutilmas sayohat taassurotlari',
    scenarioUz:
      'Yaqinda borgan bir shahringiz yoki sayohatingiz haqida oʻtgan zamon (-dı/-di/-du/-dü) qoʻshimchalari yordamida qisqa hikoya yozing.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'geçen hafta', uz: 'oʻtgan hafta', match: ['geçen', 'dün', 'yazın'] },
      { tr: 'gittim', uz: 'bordim', match: ['gittim', 'gittik', 'gezdim', 'gezdik'] },
      { tr: 'çok beğendim', uz: 'juda yoqdi', match: ['beğend', 'sevdim', 'güzeldi'] },
      { tr: 'fotoğraf çektim', uz: 'suratga oldim', match: ['fotoğraf', 'hatıra'] },
    ],
    checklistUz: [
      'Oʻtgan zamon feʼllarini toʻgʻri ishlating',
      'Qayerga borganingiz va nimalar koʻrganingizni yozing',
      'Taassurotingizni yakuniy gap bilan bildiring',
    ],
    modelAnswerTr:
      'Geçen ay ailemle birlikte tarihi bir şehre gittim. Önce eski camileri ve çarşıyı gezdik. Öğle yemeğinde yöresel yemekler yedik, hepsi çok lezzetliydi. Bol bol fotoğraf çektim ve bu geziyi çok beğendim. Tekrar gitmek istiyorum.',
    modelAnswerUz:
      'Oʻtgan oy oilam bilan birga tarixiy shaharga bordim. Avval eski masjidlar va bozorni aylandik. Tushlikda mahalliy taomlardan yedik, hammasi juda mazali edi. Koʻplab suratga oldim va bu sayohat menga juda yoqdi. Yana bormoqchiman.',
  },
  'a2-02': {
    titleUz: 'Kelgusi yil uchun 3 ta maqsadingiz',
    scenarioUz:
      'Kelasi yili amalga oshirmoqchi boʻlgan rejalaringizni kelasi zamon (-acak/-ecek) yordamida yozing.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'gelecek yıl', uz: 'kelasi yil', match: ['gelecek yıl', 'önümüzdeki', 'seneye'] },
      { tr: 'öğreneceğim', uz: 'oʻrganaman', match: ['öğreneceğ', 'başlayacağ', 'geliştireceğ'] },
      { tr: 'yapacağım', uz: 'qilaman', match: ['yapacağ', 'gideceğ', 'okuyacağ'] },
      { tr: 'hedefim', uz: 'maqsadim', match: ['hedef', 'plan', 'istiyor'] },
    ],
    checklistUz: [
      'Kelasi zamon (-acak/-ecek) shaklini kamida 3 marta ishlating',
      'Turli sohalardan (til, sogʻliq, sayohat) reja kiriting',
      'Qisqa, aniq va tartibli yozing',
    ],
    modelAnswerTr:
      'Gelecek yıl için üç önemli hedefim var. İlk olarak her gün düzenli çalışarak Türkçemi daha iyi geliştireceğim. İkinci olarak haftada üç kez spor yapacağım. Son olarak yaz tatilinde yeni bir şehir göreceğim ve orada arkadaşlarımla buluşacağım.',
    modelAnswerUz:
      'Kelasi yil uchun uchta muhim maqsadim bor. Birinchidan, har kuni muntazam shugʻullanib turk tilimni yanada rivojlantiraman. Ikkinchidan, haftada uch marta sport bilan shugʻullanaman. Nihoyat, yozgi taʼtilda yangi shaharni koʻraman va u yerda doʻstlarim bilan uchrashaman.',
  },
  'a2-03': {
    titleUz: 'Kafe yoki restoranda buyurtma',
    scenarioUz:
      'Doʻstingiz bilan dengiz boʻyidagi kafega kirdingiz. Ofitsiantga xushmuomalalik bilan (-abilir miyim? / istiyorum) nima buyurtma qilishingizni yozing.',
    minWords: 25,
    recommendedWords: '25–45 soʻz',
    keyPhrases: [
      { tr: 'alabilir miyim', uz: 'olsam boʻladimi', match: ['alabilir mi', 'getirebilir mi', 'rica etsem'] },
      { tr: 'Türk kahvesi', uz: 'turk qahvasi', match: ['kahve', 'çay', 'limonata', 'su'] },
      { tr: 'lütfen', uz: 'iltimos', match: ['lütfen'] },
      { tr: 'hesap', uz: 'hisob', match: ['hesap', 'menü', 'tatlı', 'sipariş'] },
    ],
    checklistUz: [
      'Xushmuomala soʻrov shaklini ishlating',
      'Kamida 2 ta taom yoki ichimlik buyurtma qiling',
      'Ofitsiantga minnatdorchilik bildiring',
    ],
    modelAnswerTr:
      'Merhaba, menüyü görebilir miyiz lütfen? Ben orta şekerli bir Türk kahvesi ve bir dilim pasta almak istiyorum. Arkadaşım da taze sıkılmış portakal suyu istiyor. Sonunda hesabı alabilir miyim? Çok teşekkür ederim.',
    modelAnswerUz:
      'Salom, menyuni koʻrsak boʻladimi, iltimos? Men oʻrtacha shakarli turk qahvasi va bir boʻlak tort olmoqchiman. Doʻstim esa yangi siqilgan apelsin sharbati istaydi. Oxirida hisobni olsam boʻladimi? Katta rahmat.',
  },
  'a2-04': {
    titleUz: 'Doʻstingizni tugʻilgan kunga taklif qiling',
    scenarioUz:
      'Yaqin doʻstingizga kutilmagan tugʻilgan kun bayrami haqida xabar yozing: qachon, qayerda va kimlar qatnashishini bildiring.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'doğum günü', uz: 'tugʻilgan kun', match: ['doğum gün'] },
      { tr: 'sürpriz', uz: 'kutilmagan sovgʻa', match: ['sürpriz', 'parti'] },
      { tr: 'davet', uz: 'taklif', match: ['davet', 'bekliyor', 'gelir misin', 'gelebilir misin'] },
      { tr: 'hediye', uz: 'sovgʻa', match: ['hediye', 'pasta', 'kutlama'] },
    ],
    checklistUz: [
      'Sana, vaqt va manzilni yozing',
      'Bayramning kutilmagan (sürpriz) ekanini eslating',
      'Doʻstingizdan javob soʻrang',
    ],
    modelAnswerTr:
      'Sevgili Deniz, cumartesi günü akşam saat yedide Elif için sürpriz bir doğum günü partisi düzenliyoruz. Kutlama bizim evimizde olacak. Tüm yakın arkadaşlarımız gelecek, pasta ve müzik de hazır. Seni de davet ediyorum, mutlaka gel. Haber bekliyorum!',
    modelAnswerUz:
      'Aziz Deniz, shanba kuni kechqurun soat yettida Elif uchun kutilmagan tugʻilgan kun bazmi uyushtiryapmiz. Bayram bizning uyimizda boʻladi. Barcha yaqin doʻstlarimiz keladi, tort va musiqa ham tayyor. Seni ham taklif qilyapman, albatta kel. Xabar kutaman!',
  },
  'a2-05': {
    titleUz: 'Ikki transport vositasini solishtiring',
    scenarioUz:
      'Shaharda velosipedda yurish bilan mashinada yurishni "daha ... / en ..." shakllarida taqqoslab yozing.',
    minWords: 30,
    recommendedWords: '30–55 soʻz',
    keyPhrases: [
      { tr: 'daha', uz: 'yanada, -roq', match: ['daha'] },
      { tr: 'en', uz: 'eng', match: [' en '] },
      { tr: 'bisiklet', uz: 'velosiped', match: ['bisiklet'] },
      { tr: 'araba', uz: 'mashina', match: ['araba', 'trafik'] },
    ],
    checklistUz: [
      'Kamida 2 marta "daha" bilan qiyoslash qiling',
      '1 marta "en" bilan orttirma daraja ishlating',
      'Qaysi birini afzal koʻrishingizni yozing',
    ],
    modelAnswerTr:
      'Bence kısa mesafelerde bisiklet arabadan daha sağlıklı ve daha ekonomik. Trafik saatlerinde bisiklet bazen en hızlı ulaşım aracı oluyor. Ancak yağmurlu ve soğuk günlerde araba daha rahat. Yine de güneşli günlerde bisiklet sürmeyi tercih ediyorum.',
    modelAnswerUz:
      'Menimcha, qisqa masofalarda velosiped mashinadan foydaliroq va tejamkorroq. Tirband soatlarda velosiped baʼzan eng tez transport vositasiga aylanadi. Biroq yomgʻirli va sovuq kunlarda mashina qulayroq. Shunga qaramay, quyoshli kunlarda velosiped haydashni afzal koʻraman.',
  },
  'a2-06': {
    titleUz: 'Atrof-muhitni asrash boʻyicha tavsiyalar',
    scenarioUz:
      'Mahallangizdagi yoshlarga chiqindilarni kamaytirish va tabiatni asrash uchun "-malı/-meli" keraklik qoʻshimchasi bilan qisqa murojaat yozing.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'çevre', uz: 'atrof-muhit', match: ['çevre', 'doğa'] },
      { tr: 'korumalıyız', uz: 'asrashimiz kerak', match: ['malı', 'meli'] },
      { tr: 'geri dönüşüm', uz: 'qayta ishlash', match: ['geri dönüş', 'çöp', 'plastik', 'enerji'] },
      { tr: 'dikmeliyiz', uz: 'ekishimiz kerak', match: ['ağaç', 'su', 'tasarruf', 'temiz'] },
    ],
    checklistUz: [
      'Kamida 3 ta "-malı/-meli" feʼlini ishlating',
      'Aniq ekologik odatlarni (suv, daraxt, chiqindi) yozing',
      'Murojaatni ruhlantiruvchi gap bilan yakunlang',
    ],
    modelAnswerTr:
      'Arkadaşlar, çevremizi korumak hepimizin görevidir. Sokaklara çöp atmamalı, geri dönüşüme dikkat etmeliyiz. Ayrıca evde su ve elektrik tasarrufu yapmalıyız. Hafta sonu parkta birlikte fidan dikmeliyiz. Daha temiz bir şehir için hemen başlayalım!',
    modelAnswerUz:
      'Doʻstlar, atrof-muhitimizni asrash barchamizning burchimizdir. Koʻchalarga chiqindi tashlamasligimiz, qayta ishlashga eʼtibor berishimiz kerak. Shuningdek, uyda suv va elektrni tejashimiz lozim. Dam olish kuni bogʻda birga koʻchat ekishimiz kerak. Tozaroq shahar uchun hoziroq boshlaylik!',
  },
  'a2-07': {
    titleUz: 'Shifokor yoki dorixonaga murojaat',
    scenarioUz:
      'Oʻzingizni biroz yomon his qilyapsiz. Dorixonachiga qayeringiz ogʻriyotganini tushuntiring va maslahat soʻrang.',
    minWords: 25,
    recommendedWords: '25–45 soʻz',
    keyPhrases: [
      { tr: 'ağrıyor', uz: 'ogʻriyapti', match: ['ağrı', 'ateş', 'öksür', 'boğaz'] },
      { tr: 'ilaç', uz: 'dori', match: ['ilaç', 'şurup', 'vitamin', 'reçete'] },
      { tr: 'günde kaç kez', uz: 'kuniga necha marta', match: ['günde', 'sabah', 'akşam', 'yemekten'] },
      { tr: 'geçmiş olsun', uz: 'shifo topsin', match: ['teşekkür', 'yardım', 'tavsiye', 'geçmiş'] },
    ],
    checklistUz: [
      'Belgi yoki ogʻriqni aniq ayting',
      'Dorini qanday ichish haqida savol bering',
      'Xushmuomalalikni saqlang',
    ],
    modelAnswerTr:
      'Merhaba, iki gündür başım ve boğazım ağrıyor, biraz da öksürüğüm var. Bana uygun bir ilaç tavsiye edebilir misiniz? Ayrıca bu ilacı günde kaç kez ve yemekten önce mi sonra mı kullanmalıyım? Yardımınız için teşekkür ederim.',
    modelAnswerUz:
      'Salom, ikki kundan beri boshim va tomogʻim ogʻriyapti, biroz yoʻtalim ham bor. Menga mos dori tavsiya qila olasizmi? Shuningdek, bu dorini kuniga necha marta va ovqatdan oldinmi yoki keyinmi ichishim kerak? Yordamingiz uchun rahmat.',
  },
  'a2-08': {
    titleUz: 'Ertalabki odatlaringiz (keng zamon)',
    scenarioUz:
      'Har kuni odatda bajaradigan ertalabki ishlaringizni "-r / -ar / -er" keng zamon shakllarida yozib bering.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'genellikle', uz: 'odatda', match: ['genellikle', 'her sabah', 'her zaman'] },
      { tr: 'uyanırım', uz: 'uygʻonaman', match: ['uyanır', 'kalkar', 'koşar', 'yürür'] },
      { tr: 'yaparım', uz: 'qilaman', match: ['yapar', 'içer', 'yerim', 'okur'] },
      { tr: 'sonra', uz: 'keyin', match: ['sonra', 'önce', 'ardından'] },
    ],
    checklistUz: [
      'Kamida 3 ta keng zamon feʼlini (-r/-ar/-er) ishlating',
      'Vaqt ketma-ketligini (önce, sonra) koʻrsating',
      'Bu odat sizga qanday yordam berishini qoʻshing',
    ],
    modelAnswerTr:
      'Ben her sabah genellikle saat altıda uyanırım. Önce bir bardak su içerim ve on dakika esneme hareketi yaparım. Sonra sağlıklı bir kahvaltı hazırlarım ve kısa bir süre kitap okurum. Bu rutin sayesinde gün boyu zinde kalırım.',
    modelAnswerUz:
      'Men har tong odatda soat oltida uygʻonaman. Avval bir stakan suv ichaman va oʻn daqiqa choʻzilish mashqlarini bajaraman. Keyin foydali nonushta tayyorlayman va qisqa muddat kitob oʻqiyman. Bu rejim tufayli kun boʻyi tetik yuraman.',
  },
  'a2-09': {
    titleUz: 'Mehmonxonaga xona band qilish xati',
    scenarioUz:
      'Taʼtil uchun mehmonxonadan xona band qilmoqchisiz. Xona turi, sanalar va qoʻshimcha soʻrovingizni qisqa xatda yozing.',
    minWords: 28,
    recommendedWords: '28–50 soʻz',
    keyPhrases: [
      { tr: 'rezervasyon', uz: 'band qilish', match: ['rezervasyon', 'ayırt'] },
      { tr: 'oda', uz: 'xona', match: ['oda', 'kahvaltı', 'deniz manzaralı'] },
      { tr: 'gece', uz: 'kecha', match: ['gece', 'tarih', 'gün'] },
      { tr: 'bilgi', uz: 'maʼlumot', match: ['bilgi', 'fiyat', 'ücret', 'rica'] },
    ],
    checklistUz: [
      'Necha kishi va necha kecha qolishingizni yozing',
      'Nonushta yoki boshqa qulaylik haqida soʻrang',
      'Narx va tasdiq maʼlumotini soʻrab yakunlang',
    ],
    modelAnswerTr:
      'Merhaba, önümüzdeki ay iki kişi için üç gecelik bir oda rezervasyonu yaptırmak istiyoruz. Kahvaltı fiyata dahil mi ve deniz manzaralı odanız var mı? Toplam ücret hakkında bilgi verebilir misiniz? Şimdiden teşekkürler, iyi çalışmalar.',
    modelAnswerUz:
      'Salom, kelasi oy ikki kishi uchun uch kechalik xona band qilmoqchimiz. Nonushta narxga kiradimi va dengiz manzarali xonangiz bormi? Umumiy narx haqida maʼlumot bera olasizmi? Oldindan rahmat, ishlaringizga omad.',
  },
  'a2-10': {
    titleUz: 'Qiziqishingiz haqida klubga murojaat',
    scenarioUz:
      'Universitetdagi fotografiya yoki til klubiga qoʻshilmoqchisiz. Nimaga qiziqishingizni va qanday hissa qoʻsha olishingizni yozing.',
    minWords: 30,
    recommendedWords: '30–55 soʻz',
    keyPhrases: [
      { tr: 'kulüp', uz: 'klub', match: ['kulüp', 'kulüb'] },
      { tr: 'ilgi duyuyorum', uz: 'qiziqaman', match: ['ilgi', 'meraklı', 'seviyor'] },
      { tr: 'katılmak', uz: 'qoʻshilish', match: ['katıl', 'üye ol'] },
      { tr: 'etkinlik', uz: 'tadbir', match: ['etkinlik', 'proje', 'gezi', 'toplantı'] },
    ],
    checklistUz: [
      'Qaysi klubga qoʻshilmoqchi ekaningizni ayting',
      'Qiziqishingiz sababini qisqa tushuntiring',
      'Tadbirlarda faol qatnashish istagingizni bildiring',
    ],
    modelAnswerTr:
      'Merhaba, fotoğrafçılık kulübünüze katılmak istiyorum. Uzun zamandır doğa ve şehir fotoğrafları çekmeye ilgi duyuyorum. Kulübün hafta sonu gezilerine ve etkinliklerine aktif olarak katılmak benim için çok keyifli olacak. Yeni arkadaşlar edinmeyi ve kendimi geliştirmeyi sabırsızlıkla bekliyorum.',
    modelAnswerUz:
      'Salom, fotografiya klubingizga qoʻshilmoqchiman. Uzoq vaqtdan beri tabiat va shahar suratlarini olishga qiziqaman. Klubning dam olish kunlari sayohatlari va tadbirlarida faol qatnashish men uchun juda maroqli boʻladi. Yangi doʻstlar orttirishni va oʻzimni rivojlantirishni sabrsizlik bilan kutyapman.',
  },
};
