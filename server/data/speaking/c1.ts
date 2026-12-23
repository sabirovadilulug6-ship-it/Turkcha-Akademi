import type { SpeakingPack } from './types.ts';

export const SPEAKING_C1: Record<string, SpeakingPack> = {
  'c1-01': {
    titleUz: 'Iboralar bilan jonli nutq',
    scenarioUz:
      'Turkcha ibora va maqollarni tabiiy ohang va pauza bilan nutqingizda qoʻllang.',
    phrases: [
      {
        tr: 'Aceleyle alınan o karar hepimize ders olup kulağımıza küpe oldu.',
        uz: 'Shoshma-shosharlik bilan olingan oʻsha qaror barchamizga saboq boʻldi.',
        tipUz: '“kulağımıza küpe oldu” iborasini tabiiy birikma sifatida boʻlmay ayting.',
      },
      {
        tr: 'Deyimler ve atasözleri bir milletin asırlık hayat tecrübesini taşır.',
        uz: 'Iboralar va maqollar bir xalqning asrlik hayotiy tajribasini tashiydi.',
        tipUz: '“asırlık” soʻzida “ı” tovushini qalin va aniq ayting.',
      },
      {
        tr: 'Düzenli çalışmanın gücü damlaya damlaya göl olur sözünde saklıdır.',
        uz: 'Muntazam mehnatning kuchi “toma-toma koʻl boʻlur” maqolida yashirin.',
        tipUz: 'Maqoldan oldin juda qisqa pauza qilib, uni ajratib koʻrsating.',
      },
    ],
    roleplaySpeaker: 'Ayla Hoca',
    roleplayPromptTr: 'Günlük hayatta en sevdiğin Türkçe deyim veya atasözü hangisidir?',
    roleplayPromptUz: 'Kundalik hayotda eng yoqtirgan turkcha ibora yoki maqoling qaysi?',
    suggestedReplies: [
      { tr: 'En sevdiğim söz “damlaya damlaya göl olur”; çünkü sabrın değerini hatırlatır.', uz: 'Eng yoqtirgan maqolim “damlaya damlaya göl olur”; chunki sabrning qadrini eslatadi.' },
      { tr: '“Kulağına küpe olmak” deyimini çok severim, deneyimin önemini çok güzel anlatır.', uz: '“Kulağına küpe olmak” iborasini juda yoqtiraman, tajriba ahamiyatini goʻzal ifodalaydi.' },
    ],
  },
  'c1-02': {
    titleUz: 'Adabiy va ifodali oʻqish',
    scenarioUz:
      'Sheʼriy ritm va ovoz ohangiga eʼtibor berib, obrazli jumlalarni taʼsirli talaffuz qiling.',
    phrases: [
      {
        tr: 'Sonbaharın solgun ışığı eski caddenin taş duvarlarına usulca dokunuyordu.',
        uz: 'Kuzning xira nuri eski koʻchaning tosh devorlariga ohista tegayotgan edi.',
        tipUz: 'Ohangni sokin va mayin ushlab, “usulca” soʻzini yumshoq ayting.',
      },
      {
        tr: 'Seçilen tek bir mecaz, sayfalarca açıklamadan daha güçlü bir duygu uyandırır.',
        uz: 'Tanlangan bitta majoz sahifalab izohdan kuchliroq hissiyot uygʻotadi.',
        tipUz: '“uyandırır” soʻzini nafis va vazmin yakunlang.',
      },
      {
        tr: 'Gerçek üslup ustalığı, sadelik ile derinlik arasındaki dengeyi korumaktır.',
        uz: 'Haqiqiy uslub mahorati soddalik va teranlik oʻrtasidagi muvozanatni saqlashdir.',
        tipUz: '“sadelik” va “derinlik” soʻzlariga teng ritmik urgʻu bering.',
      },
    ],
    roleplaySpeaker: 'Kemal',
    roleplayPromptTr: 'Sence bir edebi metni unutulmaz kılan en önemli özellik nedir?',
    roleplayPromptUz: 'Seningcha, adabiy matnni unutilmas qiladigan eng muhim xususiyat nima?',
    suggestedReplies: [
      { tr: 'Yapay süslemeden uzak, derin ama sade bir dil ve güçlü imgelerdir.', uz: 'Sunʼiy bezakdan xoli, teran ammo sodda til va kuchli obrazlardir.' },
      { tr: 'Okura kelimelerin arasında kendi hayal dünyasını kurma alanı açmasıdır.', uz: 'Oʻquvchiga soʻzlar orasida oʻz xayol dunyosini qurish maydonini ochishidir.' },
    ],
  },
  'c1-03': {
    titleUz: 'Akademik seminar nutqi',
    scenarioUz:
      'Yuqori darajali bogʻlovchilar (“nitekim”, “ne var ki”, “dolayısıyla”) bilan ilmiy fikringizni bayon qiling.',
    phrases: [
      {
        tr: 'Nitekim elde edilen bulgular başlangıçtaki hipotezimizi açıkça doğrulamaktadır.',
        uz: 'Darhaqiqat, olingan natijalar dastlabki farazimizni ochiq tasdiqlamoqda.',
        tipUz: '“nitekim” soʻzidan keyin mantiqiy pauza qiling.',
      },
      {
        tr: 'Ne var ki yalnızca niceliksel veriler karmaşık süreçleri açıklamaya yetmez.',
        uz: 'Biroq faqat miqdoriy maʼlumotlar murakkab jarayonlarni izohlashga yetmaydi.',
        tipUz: '“niceliksel” soʻzini shoshmasdan, aniq urgʻu bilan ayting.',
      },
      {
        tr: 'Dolayısıyla disiplinler arası bir yaklaşım benimsemek kaçınılmaz hâle gelmiştir.',
        uz: 'Demak, fanlararo yondashuvni qabul qilish muqarrar boʻlib qoldi.',
        tipUz: '“kaçınılmaz” soʻzidagi “ı” tovushlarini bir xil qalin ayting.',
      },
    ],
    roleplaySpeaker: 'Doç. Dr. Selim',
    roleplayPromptTr: 'Akademik bir makalede bağlaçların rolünü nasıl değerlendirirsiniz?',
    roleplayPromptUz: 'Akademik maqolada bogʻlovchilarning rolini qanday baholaysiz?',
    suggestedReplies: [
      { tr: 'Argümanlar arasında mantıksal bir köprü kurarak metnin ikna gücünü artırırlar.', uz: 'Dalillar oʻrtasida mantiqiy koʻprik qurib, matnning ishontirish kuchini oshiradilar.' },
      { tr: 'Okurun düşüncenin yönünü kolayca takip etmesini sağlayan mimari unsurlardır.', uz: 'Oʻquvchining fikr yoʻnalishini oson kuzatishini taʼminlovchi meʼmoriy unsurlardir.' },
    ],
  },
  'c1-04': {
    titleUz: 'Xolis tanqidiy fikr bildiring',
    scenarioUz:
      'Bir asar yoki gʻoya haqida adolatli, dalillarga tayangan ogʻzaki sharh bering.',
    phrases: [
      {
        tr: 'Sağlıklı eleştiri hem güçlü yönleri hem de eksiklikleri hakkaniyetle ortaya koyar.',
        uz: 'Sogʻlom tanqid ham kuchli jihatlarni, ham kamchiliklarni adolat bilan koʻrsatadi.',
        tipUz: '“hakkaniyetle” soʻzida ikki “k” aniq eshitilsin.',
      },
      {
        tr: 'Ön yargılardan sıyrılmadan nesnel bir değerlendirmeye ulaşmak mümkün değildir.',
        uz: 'Xurofotlardan xoli boʻlmay turib xolis bahoga erishish mumkin emas.',
        tipUz: '“sıyrılmadan” soʻzidagi “ı” tovushlarini ravon ayting.',
      },
      {
        tr: 'Abartılı övgüler kadar dayanaksız suçlamalar da fikir tartışmasını zayıflatır.',
        uz: 'Haddan tashqari maqtovlar kabi asossiz ayblovlar ham fikr almashuvini zaiflashtiradi.',
        tipUz: 'Gapni sokin va muvozanatli ohangda yakunlang.',
      },
    ],
    roleplaySpeaker: 'Nihan',
    roleplayPromptTr: 'Yapıcı bir eleştiriyi yıkıcı eleştiriden ayıran temel çizgi nedir?',
    roleplayPromptUz: 'Konstruktiv tanqidni vayronkor tanqiddan ajratadigan asosiy chegara nima?',
    suggestedReplies: [
      { tr: 'Yapıcı eleştiri kişiye değil esere odaklanır ve somut gerekçelere dayanır.', uz: 'Konstruktiv tanqid shaxsga emas asarga qaratiladi va aniq asoslarga tayanadi.' },
      { tr: 'Gelişim için yol gösterir; hazır yargı vermek yerine düşünmeye davet eder.', uz: 'Rivojlanish uchun yoʻl koʻrsatadi; tayyor hukm berish oʻrniga fikrlashga chorlaydi.' },
    ],
  },
  'c1-05': {
    titleUz: 'Diplomatik uslubda gapiring',
    scenarioUz:
      'Nozik muzokarada qatʼiy tamoyilni yoʻqotmay, vazmin va xushmuomala bayonot bering.',
    phrases: [
      {
        tr: 'Karşılıklı saygı çerçevesinde yapıcı bir uzlaşmaya varmayı temenni ediyoruz.',
        uz: 'Oʻzaro hurmat doirasida konstruktiv kelishuvga erishishni tilaymiz.',
        tipUz: '“temenni” soʻzida ikki “n” tovushini yumshoq ayting.',
      },
      {
        tr: 'Temel ilkelerden ödün vermeden esnek çözümler üretmek mümkündür.',
        uz: 'Asosiy tamoyillardan voz kechmasdan moslashuvchan yechimlar topish mumkin.',
        tipUz: '“ödün vermeden” iborasini vazmin va qatʼiy talaffuz qiling.',
      },
      {
        tr: 'Bu madde taraflar açısından açık ve bağlayıcı nitelik taşımaktadır.',
        uz: 'Ushbu modda tomonlar uchun aniq va majburiy xususiyatga ega.',
        tipUz: '“bağlayıcı”dagi “ğ” oldingi “a”ni yengil choʻzadi.',
      },
    ],
    roleplaySpeaker: 'Diplomat Murat Bey',
    roleplayPromptTr: 'Müzakerelerde hassas bir konuda karşı tarafı kırmadan nasıl itiraz edersiniz?',
    roleplayPromptUz: 'Muzokaralarda nozik masalada qarshi tomonni ranjitmasdan qanday eʼtiroz bildirasiz?',
    suggestedReplies: [
      { tr: 'Önce ortak noktaları vurgular, ardından çekincelerimizi ölçülü bir dille ifade ederim.', uz: 'Avval umumiy nuqtalarni taʼkidlab, soʻngra eʼtirozlarimizni vazmin tilda bildiraman.' },
      { tr: 'Nezaket kalıplarını koruyarak ilkelerimizden sapmadan alternatif öneri sunarım.', uz: 'Xushmuomalalikni saqlab, tamoyillarimizdan ogʻishmasdan muqobil taklif kiritaman.' },
    ],
  },
  'c1-06': {
    titleUz: 'Minbarda notiqlik mashqi',
    scenarioUz:
      'Pauza, urgʻu va ovoz ohangidan foydalanib, tinglovchilarni ruhlantiruvchi nutq soʻzlang.',
    phrases: [
      {
        tr: 'Unutulmaz konuşmalar ezberlenmiş cümlelerden değil, gerçek samimiyetten doğar.',
        uz: 'Unutilmas nutqlar yodlangan jumlalardan emas, haqiqiy samimiyatdan tugʻiladi.',
        tipUz: '“değil” soʻzidan keyin yarim soniya strategik pauza qiling.',
      },
      {
        tr: 'Sağlam mantık zihni ikna eder, doğru hikâye ise kalbe dokunur.',
        uz: 'Mustahkam mantiq ongni ishontiradi, toʻgʻri hikoya esa yurakka yetib boradi.',
        tipUz: '“kalbe dokunur” iborasini iliqroq va sokinroq ohangda ayting.',
      },
      {
        tr: 'Stratejik duraklamalar önemli mesajların bellekte yer etmesini sağlar.',
        uz: 'Strategik toʻxtalishlar muhim xabarlarning xotirada muhrlanishini taʼminlaydi.',
        tipUz: '“bellekte” soʻzida ikki “l” aniq chiqsin.',
      },
    ],
    roleplaySpeaker: 'Eda',
    roleplayPromptTr: 'Topluluk önünde konuşurken heyecanı yönetmek için ne önerirsin?',
    roleplayPromptUz: 'Omma oldida gapirganda hayajonni boshqarish uchun nima tavsiya etasiz?',
    suggestedReplies: [
      { tr: 'Derin bir nefes alıp ilk cümleyi yavaş ve sakin söylemek çok işe yarıyor.', uz: 'Chuqur nafas olib, birinchi jumlani sekin va xotirjam aytish juda yaxshi yordam beradi.' },
      { tr: 'Kusursuz olmaya değil, izleyiciyle samimi bir bağ kurmaya odaklanırım.', uz: 'Mukammal boʻlishga emas, tinglovchi bilan samimiy bogʻlanishga eʼtibor qarataman.' },
    ],
  },
  'c1-07': {
    titleUz: 'Qiyosiy tilshunoslik suhbati',
    scenarioUz:
      'Turk va oʻzbek tillarining yaqinligi hamda “soxta muqobillar” haqida ekspert kabi gapiring.',
    phrases: [
      {
        tr: 'Türkçe ve Özbekçe sondan eklemeli yapılarıyla ortak bir kökene sahiptir.',
        uz: 'Turk va oʻzbek tillari agglyutinativ tuzilishi bilan umumiy kelib chiqishga ega.',
        tipUz: '“sondan eklemeli” iborasini tiniq va ilmiy ohangda ayting.',
      },
      {
        tr: 'Yalancı eş değer kelimeler dikkat edilmezse aktarım hatalarına yol açabilir.',
        uz: 'Soxta muqobil soʻzlar eʼtibor berilmasa, koʻchirish xatolariga olib kelishi mumkin.',
        tipUz: '“eş değer” birikmasida “ğ” yumshoq choʻzib oʻqiladi.',
      },
      {
        tr: 'Karşılaştırmalı yaklaşım iki kardeş dilin inceliklerini daha net görünür kılar.',
        uz: 'Qiyosiy yondashuv ikki qardosh tilning nozikliklarini aniqroq koʻrsatadi.',
        tipUz: '“görünür kılar” soʻzlarini qatʼiy va ravon ayting.',
      },
    ],
    roleplaySpeaker: 'Dr. Timur',
    roleplayPromptTr: 'Bir Özbek öğrencinin Türkçe öğrenirken en çok neye dikkat etmesi gerekir?',
    roleplayPromptUz: 'Oʻzbek talaba turk tilini oʻrganayotganda eng koʻp nimaga eʼtibor berishi kerak?',
    suggestedReplies: [
      { tr: 'Benzer görünen ama anlamı farklılaşmış yalancı eş değerlere dikkat etmelidir.', uz: 'Oʻxshash koʻrinadigan, lekin maʼnosi farqlangan soxta muqobillarga eʼtibor berishi kerak.' },
      { tr: 'Ses uyumu ve doğal İstanbul Türkçesi vurgusunu bol bol dinleyerek pekiştirmelidir.', uz: 'Unlilar uygʻunligi va tabiiy Istanbul turkchasi urgʻusini koʻp tinglab mustahkamlashi kerak.' },
    ],
  },
  'c1-08': {
    titleUz: 'Liderlik va innovatsiya munozarasi',
    scenarioUz:
      'Zamonaviy boshqaruv, ishonch muhiti va innovatsiya haqida rahbar sifatida fikr bildiring.',
    phrases: [
      {
        tr: 'Çevik liderlik, çalışanlara yalnızca görev değil güven ve özerklik de tanır.',
        uz: 'Moslashuvchan liderlik xodimlarga nafaqat vazifa, balki ishonch va mustaqillik ham beradi.',
        tipUz: '“özerklik” soʻzidagi “ö” va “k” tovushlarini tiniq chiqaring.',
      },
      {
        tr: 'Çığır açan yenilikler hatadan korkulmayan ekiplerde filizlenir.',
        uz: 'Tub burilish yasovchi yangiliklar xatodan qoʻrqilmaydigan jamoalarda unib chiqadi.',
        tipUz: '“çığır açan” iborasidagi “ğ” va “ı” tovushlariga diqqat qiling.',
      },
      {
        tr: 'Uzun soluklu stratejiler kısa vadeli kazançlardan çok daha kalıcıdır.',
        uz: 'Uzoq muddatli strategiyalar qisqa muddatli foydadan ancha barqarorroqdir.',
        tipUz: '“uzun soluklu” birikmasini ravon va salmoqli ayting.',
      },
    ],
    roleplaySpeaker: 'Sarp (Investor)',
    roleplayPromptTr: 'Yenilikçi bir ekibi yönetirken liderin en büyük önceliği ne olmalıdır?',
    roleplayPromptUz: 'Innovatsion jamoani boshqarishda liderning eng katta ustuvorligi nima boʻlishi kerak?',
    suggestedReplies: [
      { tr: 'Fikirlerin özgürce paylaşılabildiği psikolojik bir güven ortamı oluşturmaktır.', uz: 'Gʻoyalar erkin almashiladigan psixologik xavfsizlik muhitini yaratishdir.' },
      { tr: 'Kısa vadeli baskı yerine ekibe net bir vizyon ve deneme alanı sunmaktır.', uz: 'Qisqa muddatli bosim oʻrniga jamoaga aniq qarash va sinash maydoni berishdir.' },
    ],
  },
  'c1-09': {
    titleUz: 'Madaniy meros haqida taqdimot',
    scenarioUz:
      'Ipak yoʻli olimlari va umumiy tafakkur merosi haqida faxr va ravonlik bilan soʻzlang.',
    phrases: [
      {
        tr: 'Tarihi İpek Yolu, ticaretin yanında bilimin ve sanatın da aktığı canlı bir köprüydü.',
        uz: 'Tarixiy Ipak yoʻli savdo bilan birga ilm-fan va sanʼat ham oqib oʻtgan jonli koʻprik edi.',
        tipUz: '“İpek Yolu” va “köprüydü” soʻzlarini aniq va iliq ayting.',
      },
      {
        tr: 'Semerkant, Buhara ve Anadolu kentleri ortak bir entelektüel birikim oluşturdu.',
        uz: 'Samarqand, Buxoro va Anadolu shaharlari umumiy intellektual boylik yaratdi.',
        tipUz: '“entelektüel” soʻzini shoshmasdan, ravon boʻgʻinlab ayting.',
      },
      {
        tr: 'Bu mirası yaşatmak kültürler arası anlayışı güçlendiren çağdaş bir sorumluluktur.',
        uz: 'Bu merosni yashatish madaniyatlararo tushunishni kuchaytiradigan zamonaviy masʼuliyatdir.',
        tipUz: '“sorumluluktur” soʻzida qatʼiy va salmoqli yakun bering.',
      },
    ],
    roleplaySpeaker: 'Moderator',
    roleplayPromptTr: 'Ortak düşünce mirasımız bugünün gençlerine nasıl ilham verebilir?',
    roleplayPromptUz: 'Umumiy tafakkur merosimiz bugungi yoshlarga qanday ilhom bera oladi?',
    suggestedReplies: [
      { tr: 'Bilimin sınır tanımadığını ve iş birliğinin büyük eserler doğurduğunu gösterir.', uz: 'Ilm-fan chegara bilmasligini va hamkorlik buyuk asarlar yaratishini koʻrsatadi.' },
      { tr: 'Farklı kültürlere açıklık ve ortak değerlere saygı bilincini güçlendirir.', uz: 'Turli madaniyatlarga ochiqlik va umumiy qadriyatlarga hurmat ongini kuchaytiradi.' },
    ],
  },
  'c1-10': {
    titleUz: 'Yakuniy mahorat nutqi (A1–C1)',
    scenarioUz:
      'Kurs yakunida oʻz til sayohatingizni sarhisob qiling va kelgusi maqsadingizni ishonch bilan eʼlon qiling.',
    phrases: [
      {
        tr: 'Basit bir merhabayla başlayan bu yolculuk bana yepyeni bir pencere açtı.',
        uz: 'Oddiy bir salom bilan boshlangan bu sayohat menga yap-yangi oyna ochdi.',
        tipUz: '“yepyeni” soʻzidagi kuchaytirma urgʻusini aniq bering.',
      },
      {
        tr: 'Artık yalnızca bilgi aktarmıyor, nüansları ve kültürel incelikleri de sezebiliyorum.',
        uz: 'Endi shunchaki maʼlumot yetkazmayapman, nozik maʼno va madaniy qirralarni ham ilgʻay olaman.',
        tipUz: '“nüansları” va “incelikleri” soʻzlarini tiniq ayting.',
      },
      {
        tr: 'Dilde gerçek ustalık, yaşam boyu merak ve süreklilikle devam eder.',
        uz: 'Tilda haqiqiy mahorat umrbod qiziqish va uzluksizlik bilan davom etadi.',
        tipUz: 'Oxirgi gapni ishonchli va tantanali ohangda yakunlang.',
      },
    ],
    roleplaySpeaker: 'Akademi Direktorı',
    roleplayPromptTr: 'C1 düzeyine ulaşan biri olarak yeni başlayanlara tek bir öğüt verseniz ne derdiniz?',
    roleplayPromptUz: 'C1 darajasiga yetgan inson sifatida yangi boshlovchilarga bitta oʻgit bersangiz, nima derdingiz?',
    suggestedReplies: [
      { tr: 'Hata yapmaktan korkmadan her gün küçük de olsa düzenli konuşma pratiği yapın.', uz: 'Xato qilishdan qoʻrqmasdan, har kuni kichik boʻlsa ham muntazam gapirish mashqini bajaring.' },
      { tr: 'Dili sadece bir ders değil, yeni bir kültür ve dostluk köprüsü olarak görün.', uz: 'Tilni shunchaki dars emas, yangi madaniyat va doʻstlik koʻprigi sifatida koʻring.' },
    ],
  },
};
