import type { ReadingPack } from './types.ts';

export const READING_A1: Record<string, ReadingPack> = {
  'a1-01': {
    titleTr: 'Yeni Bir Sınıf, Yeni Arkadaşlar',
    titleUz: 'Yangi sinf, yangi doʻstlar',
    textTr:
      'Merhaba! Benim adım Leyla. Bugün Türkçe kursunun ilk günü. Sınıfımızda sekiz öğrenci var. Ben Azerbaycanlıyım ve Bakü’den geliyorum. Yanımda Bekzod oturuyor; o Özbekistanlı ve Taşkent’ten geliyor. Öğretmenimiz çok güler yüzlü bir kadın. Onun adı Selin. Ders başında herkes “Günaydın!” diyor ve kendini tanıtıyor. Biz birbirimizle tanıştığımıza çok memnun oluyoruz.',
    translationUz:
      'Salom! Mening ismim Laylo. Bugun turk tili kursining birinchi kuni. Sinfimizda sakkiz nafar oʻquvchi bor. Men ozarbayjonlikman va Bokudan kelyapman. Yonimda Bekzod oʻtiribdi; u oʻzbekistonlik va Toshkentdan kelyapti. Oʻqituvchimiz juda xushchaqchaq ayol. Uning ismi Selin. Dars boshida hamma “Xayrli tong!” deydi va oʻzini tanishtiradi. Biz bir-birimiz bilan tanishganimizdan juda xursand boʻlamiz.',
    keyWords: [
      { tr: 'ilk günü', uz: 'birinchi kuni' },
      { tr: 'güler yüzlü', uz: 'xushchaqchaq, ochiq chehrali' },
      { tr: 'kendini tanıtmak', uz: 'oʻzini tanishtirmoq' },
    ],
    questions: [
      {
        promptUz: 'Sinfda nechta oʻquvchi bor?',
        options: ['Oltita', 'Yettita', 'Sakkizta', 'Oʻnta'],
        correctIndex: 2,
      },
      {
        promptUz: 'Laylo va Bekzod qayerdan kelishyapti?',
        options: [
          'Laylo Bokudan, Bekzod Toshkentdan',
          'Laylo Istanbuldan, Bekzod Samarqanddan',
          'Laylo Toshkentdan, Bekzod Bokudan',
          'Ikkalasi ham Anqaradan',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Oʻqituvchining ismi kim va u qanday inson?',
        options: [
          'Ayşe, jiddiy ayol',
          'Selin, xushchaqchaq ayol',
          'Dilnoza, talaba',
          'Elif, shifokor',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Dars boshida hamma nima deydi?',
        options: ['“İyi geceler!”', '“Hoşça kalın!”', '“Günaydın!”', '“Affedersiniz!”'],
        correctIndex: 2,
      },
    ],
  },
  'a1-02': {
    titleTr: 'Küçük Kütüphanemiz',
    titleUz: 'Kichik kutubxonamiz',
    textTr:
      'Okulumuzun ikinci katında güzel bir kütüphane var. Kütüphanede büyük raflar ve raflarda yüzlerce kitap duruyor. Masaların üzerinde lambalar, sandalyelerin yanında ise küçük sepetler var. Öğrenciler burada ödev yapıyor ve yeni kelimeler öğreniyor. Kütüphanede konuşmuyoruz; çünkü herkes sessizce okuyor. Duvarlarda renkli afişler ve Türkçe alfabe tablosu asılı. Bu oda benim en sevdiğim yer.',
    translationUz:
      'Maktabimizning ikkinchi qavatida chiroyli kutubxona bor. Kutubxonada katta javonlar va javonlarda yuzlab kitoblar turibdi. Stollar ustida chiroqlar, stullar yonida esa kichik savatlar bor. Oʻquvchilar bu yerda uy vazifasi qilishadi va yangi soʻzlar oʻrganishadi. Kutubxonada gaplashmaymiz, chunki hamma jim oʻqiydi. Devorlarda rangli plakatlar va turk alifbosi jadvali osilgan. Bu xona mening eng yaxshi koʻrgan joyim.',
    keyWords: [
      { tr: 'raf', uz: 'javon' },
      { tr: 'sessizce', uz: 'jim, ovozsiz' },
      { tr: 'afiş', uz: 'plakat' },
    ],
    questions: [
      {
        promptUz: 'Kutubxona maktabning nechanchi qavatida joylashgan?',
        options: ['Birinchi qavatida', 'Ikkinchi qavatida', 'Uchinchi qavatida', 'Yertoʻlada'],
        correctIndex: 1,
      },
      {
        promptUz: 'Stollar ustida nimalar bor?',
        options: ['Gullardan guldasta', 'Chiroqlar', 'Daftar va sumkalar', 'Televizorlar'],
        correctIndex: 1,
      },
      {
        promptUz: 'Kutubxonada nima uchun gaplashishmaydi?',
        options: [
          'Chiroqlar oʻchiq boʻlgani uchun',
          'Hamma jim oʻqigani uchun',
          'Oʻqituvchi uxlab yotgani uchun',
          'U yerda kitob yoʻqligi uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Devorlarda nimalar osilgan?',
        options: [
          'Soat va oyna',
          'Rangli plakatlar va turk alifbosi jadvali',
          'Xaritalar va bayroqlar',
          'Oʻquvchilar suratlari',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-03': {
    titleTr: 'Komşum Murat Bey',
    titleUz: 'Qoʻshnim Murodbek',
    textTr:
      'Benim komşum Murat Bey kırk beş yaşında. O bir mimar değil, deneyimli bir doktor. Eşi Zehra Hanım ise lisede matematik öğretmeni. Onlar çok kibar ve yardımsever insanlar. İki çocukları var: büyük kızları üniversite öğrencisi, küçük oğulları ise ortaokulda okuyor. Biz aynı apartmandayız ama farklı katlardayız. Akşamları bazen bahçede karşılaşıyoruz ve kısa süre sohbet ediyoruz.',
    translationUz:
      'Mening qoʻshnim Murodbek qirq besh yoshda. U meʼmor emas, tajribali shifokor. Turmush oʻrtogʻi Zahro xonim esa litseyda matematika oʻqituvchisi. Ular juda xushmuomala va yordamga tayyor insonlar. Ikkita farzandlari bor: katta qizlari universitet talabasi, kichik oʻgʻillari esa oʻrta maktabda oʻqiydi. Biz bir binoda yashaymiz, lekin turli qavatlardamiz. Kechqurunlari baʼzan bogʻda uchrashamiz va qisqa suhbatlashamiz.',
    keyWords: [
      { tr: 'komşu', uz: 'qoʻshni' },
      { tr: 'deneyimli', uz: 'tajribali' },
      { tr: 'apartman', uz: 'koʻp qavatli uy' },
    ],
    questions: [
      {
        promptUz: 'Murodbek necha yoshda va kim boʻlib ishlaydi?',
        options: [
          '40 yoshda, meʼmor',
          '45 yoshda, tajribali shifokor',
          '50 yoshda, oʻqituvchi',
          '35 yoshda, muhandis',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Zahro xonim litseyda qaysi fandan dars beradi?',
        options: ['Tarix', 'Turk tili', 'Matematika', 'Biologiya'],
        correctIndex: 2,
      },
      {
        promptUz: 'Ularning katta qizi va kichik oʻgʻli qayerda oʻqishadi?',
        options: [
          'Ikkalasi ham maktabda',
          'Qizi universitetda, oʻgʻli oʻrta maktabda',
          'Qizi shifokor, oʻgʻli talaba',
          'Ikkalasi ham universitetda',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Matn oxirida qoʻshnilar kechqurunlari qayerda uchrashib suhbatlashishi aytiladi?',
        options: ['Oshxonada', 'Kafeda', 'Bogʻda', 'Doʻkonda'],
        correctIndex: 2,
      },
    ],
  },
  'a1-04': {
    titleTr: 'Bir İş Günü ve Saatler',
    titleUz: 'Bir ish kuni va soatlar',
    textTr:
      'Benim adım Emre. Ben bir ofiste çalışıyorum. Sabah saat yedide uyanıyorum ve yediyi çeyrek geçe kahvaltı yapıyorum. Saat sekizde evden çıkıyorum. İşim tam dokuzda başlıyor. Öğle arası on iki buçuktan bir buçuğa kadar sürüyor; bu saatte arkadaşlarımla yemek yiyorum. Akşam altıda işten çıkıyorum ve altıyı kırk beş geçe eve varıyorum. On bir buçukta uyuyorum.',
    translationUz:
      'Mening ismim Emre. Men ofisda ishlayman. Ertalab soat yettida uygʻonaman va yettidan oʻn besh daqiqa oʻtganda nonushta qilaman. Soat sakkizda uydan chiqaman. Ishim roppa-rosa toʻqqizda boshlanadi. Tushlik tanaffusi oʻn ikki yarimdan bir yarimgacha davom etadi; shu vaqtda doʻstlarim bilan ovqatlanaman. Kechqurun oltida ishdan chiqaman va 18:45 da uyga yetib boraman. Oʻn bir yarimda uxlayman.',
    keyWords: [
      { tr: 'çeyrek geçe', uz: 'oʻn besh daqiqa oʻtganda' },
      { tr: 'öğle arası', uz: 'tushlik tanaffusi' },
      { tr: 'varmak', uz: 'yetib bormoq' },
    ],
    questions: [
      {
        promptUz: 'Emre ertalab soat nechada nonushta qiladi?',
        options: ['7:00 da', '7:15 da', '8:00 da', '8:30 da'],
        correctIndex: 1,
      },
      {
        promptUz: 'Uning ishi soat nechada boshlanadi?',
        options: ['8:00 da', '8:30 da', '9:00 da', '9:30 da'],
        correctIndex: 2,
      },
      {
        promptUz: 'Tushlik tanaffusi qancha vaqt davom etadi?',
        options: ['Yarim soat', 'Bir soat', 'Bir yarim soat', 'Ikki soat'],
        correctIndex: 1,
      },
      {
        promptUz: 'Emre soat nechada uyga yetib boradi va uxlaydi?',
        options: [
          '18:00 da yetadi, 22:00 da uxlaydi',
          '18:45 da yetadi, 23:30 da uxlaydi',
          '19:00 da yetadi, 23:00 da uxlaydi',
          '18:30 da yetadi, 00:00 da uxlaydi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-05': {
    titleTr: 'Ailemizin Fotoğraf Albümü',
    titleUz: 'Oilamizning suratlar albomi',
    textTr:
      'Masamın üzerinde eski bir fotoğraf albümü var. İlk fotoğrafta annem ve babam görünüyor. Onlar çok mutlu. İkinci fotoğrafta ağabeyim ve eşi var; düğünleri beş yıl önce oldu. Küçük ablam ise doktor olmak istiyor, onun kitabı her zaman çantasında. Benim dedem köyde yaşıyor ama yazın bizim evimize geliyor. Ailemin her bir üyesini çok seviyorum.',
    translationUz:
      'Stolim ustida eski suratlar albomi bor. Birinchi suratda onam va otam koʻrinadi. Ular juda baxtli. Ikkinchi suratda akam va uning rafiqasi bor; toʻylari besh yil oldin boʻlgan. Kichik opam esa shifokor boʻlishni xohlaydi, uning kitobi doim sumkasida. Mening bobom qishloqda yashaydi, lekin yozda bizning uyimizga keladi. Oilamning har bir aʼzosini juda yaxshi koʻraman.',
    keyWords: [
      { tr: 'fotoğraf albümü', uz: 'suratlar albomi' },
      { tr: 'düğün', uz: 'toʻy' },
      { tr: 'üye', uz: 'aʼzo' },
    ],
    questions: [
      {
        promptUz: 'Eski suratlar albomi qayerda turibdi?',
        options: ['Shkaf ichida', 'Stol ustida', 'Sumkada', 'Divanda'],
        correctIndex: 1,
      },
      {
        promptUz: 'Akasining toʻyi qachon boʻlgan?',
        options: ['Ikki yil oldin', 'Uch yil oldin', 'Besh yil oldin', 'Oʻn yil oldin'],
        correctIndex: 2,
      },
      {
        promptUz: 'Kichik opasi kim boʻlishni xohlaydi?',
        options: ['Oʻqituvchi', 'Shifokor', 'Muhandis', 'Rassom'],
        correctIndex: 1,
      },
      {
        promptUz: 'Bobosi qachon ularning uyiga keladi?',
        options: ['Qishda', 'Bahorda', 'Yozda', 'Kuzda'],
        correctIndex: 2,
      },
    ],
  },
  'a1-06': {
    titleTr: 'Parkta Güzel Bir Öğleden Sonra',
    titleUz: 'Bogʻda chiroyli tushdan keyingi payt',
    textTr:
      'Şimdi hava çok güneşli ve ılık. Ben parktaki bankta oturuyorum ve etrafa bakıyorum. Çocuklar çimenlerde koşuyor ve top oynuyor. Yaşlı bir çift yavaşça yürüyor ve konuşuyor. Bir kız ağacın altında kitap okuyor, ağabeyi ise fotoğraf çekiyor. Şu an kimse acele etmiyor. Kuşlar ağaçlarda şarkı söylüyor. Ben de sıcak kahvemi içiyorum ve dinleniyorum.',
    translationUz:
      'Hozir havo juda quyoshli va iliq. Men bogʻdagi oʻrindiqda oʻtiribman va atrofga qarayapman. Bolalar maysazorda yugurishyapti va toʻp oʻynashyapti. Keksa bir juftlik sekin yurib gaplashyapti. Bir qiz daraxt ostida kitob oʻqiyapti, akasi esa suratga olyapti. Hozir hech kim shoshmayapti. Qushlar daraxtlarda qoʻshiq aytishyapti. Men ham issiq qahvamni ichyapman va dam olyapman.',
    keyWords: [
      { tr: 'bank', uz: 'bogʻ oʻrindigʻi' },
      { tr: 'çimen', uz: 'maysazor' },
      { tr: 'acele etmek', uz: 'shoshilmoq' },
    ],
    questions: [
      {
        promptUz: 'Hozir bogʻda ob-havo qanday?',
        options: [
          'Sovuq va yomgʻirli',
          'Quyoshli va iliq',
          'Shamolli va bulutli',
          'Qorli',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Bolalar maysazorda nima qilishyapti?',
        options: [
          'Kitob oʻqishyapti',
          'Yugurishyapti va toʻp oʻynashyapti',
          'Qoʻshiq aytishyapti',
          'Rasm chizishyapti',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Daraxt ostidagi qiz va uning akasi nima bilan band?',
        options: [
          'Ikkalasi ham yuguryapti',
          'Qiz kitob oʻqiyapti, akasi suratga olyapti',
          'Qiz qahva ichyapti, akasi uxlayapti',
          'Ikkalasi ham ovqat yeyapti',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Hikoya qiluvchi oʻzi nima qilyapti?',
        options: [
          'Ishga shoshyapti',
          'Issiq qahvasini ichib dam olyapti',
          'Velosiped haydayapti',
          'Doʻsti bilan gaplashyapti',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-07': {
    titleTr: 'Bizim Mahallemiz',
    titleUz: 'Bizning mahallamiz',
    textTr:
      'Benim mahallem küçük ama çok düzenli. Sokağın başında taze ekmek satan bir fırın var. Fırının karşısında büyük bir market ve yanında küçük bir eczane bulunuyor. Mahallede sinema yok ama çok güzel bir çocuk parkı var. Hafta sonları insanlar parkta oturuyor ve çay içiyor. Evimizin önünde otobüs durağı var, bu yüzden şehir merkezine gitmek çok kolay.',
    translationUz:
      'Mening mahallam kichkina, lekin juda tartibli. Koʻcha boshida yangi non sotadigan novvoyxona bor. Novvoyxonaning roʻparasida katta doʻkon va yonida kichik dorixona joylashgan. Mahallada kinoteatr yoʻq, lekin juda chiroyli bolalar bogʻi bor. Dam olish kunlari odamlar bogʻda oʻtirib choy ichishadi. Uyimiz oldida avtobus bekati bor, shuning uchun shahar markaziga borish juda oson.',
    keyWords: [
      { tr: 'düzenli', uz: 'tartibli' },
      { tr: 'fırın', uz: 'novvoyxona' },
      { tr: 'durak', uz: 'bekat' },
    ],
    questions: [
      {
        promptUz: 'Koʻcha boshida nima bor?',
        options: ['Dorixona', 'Novvoyxona', 'Kinoteatr', 'Maktab'],
        correctIndex: 1,
      },
      {
        promptUz: 'Mahallada nima YOʻQ?',
        options: ['Katta doʻkon', 'Dorixona', 'Kinoteatr', 'Bolalar bogʻi'],
        correctIndex: 2,
      },
      {
        promptUz: 'Dam olish kunlari odamlar bogʻda nima qilishadi?',
        options: [
          'Kino koʻrishadi',
          'Oʻtirib choy ichishadi',
          'Xarid qilishadi',
          'Dars qilishadi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Shahar markaziga borish nima uchun juda oson?',
        options: [
          'Uylar markazda boʻlgani uchun',
          'Uy oldida avtobus bekati boʻlgani uchun',
          'Metro bekatida yashagani uchun',
          'Mashinasi boʻlgani uchun',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-08': {
    titleTr: 'İstanbul’a Yolculuk',
    titleUz: 'Istanbulga sayohat',
    textTr:
      'Bugün sabah erkenden evden çıkıyoruz. Önce taksiyle otobüs terminaline gidiyoruz. Terminalden büyük ve rahat bir otobüse biniyoruz. Yolculuk yaklaşık altı saat sürüyor. Öğleden sonra İstanbul’a varıyoruz ve doğrudan otele geçiyoruz. Akşamüstü otelden sahile iniyoruz. Denizden esen serin hava çok güzel. Yarın sabah şehirden müzelere gideceğiz ve bol bol fotoğraf çekeceğiz.',
    translationUz:
      'Bugun ertalab barvaqt uydan chiqamiz. Avval taksida avtovokzalga boramiz. Vokzaldan katta va qulay avtobusga chiqamiz. Safar taxminan olti soat davom etadi. Tushdan keyin Istanbulga yetib boramiz va toʻgʻri mehmonxonaga oʻtamiz. Kechqurun mehmonxonadan sohilga tushamiz. Dengizdan esayotgan salqin havo juda chiroyli. Ertaga ertalab shahardagi muzeylarga boramiz va koʻp suratga tushamiz.',
    keyWords: [
      { tr: 'terminal', uz: 'avtovokzal' },
      { tr: 'sahil', uz: 'sohil' },
      { tr: 'serin', uz: 'salqin' },
    ],
    questions: [
      {
        promptUz: 'Ular avtovokzalga nima bilan borishadi?',
        options: ['Avtobusda', 'Piyoda', 'Taksida', 'Metroda'],
        correctIndex: 2,
      },
      {
        promptUz: 'Safar taxminan necha soat davom etadi?',
        options: ['Toʻrt soat', 'Besh soat', 'Olti soat', 'Sakkiz soat'],
        correctIndex: 2,
      },
      {
        promptUz: 'Kechqurun ular mehmonxonadan qayerga tushishadi?',
        options: ['Bozorga', 'Sohilga', 'Kutubxonaga', 'Muzeyga'],
        correctIndex: 1,
      },
      {
        promptUz: 'Ertasi kuni ertalabki rejalari nima?',
        options: [
          'Uyga qaytish',
          'Muzeylarga borish va suratga tushish',
          'Dengizda choʻmilish',
          'Xarid qilish',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-09': {
    titleTr: 'Dört Mevsim ve Planlarım',
    titleUz: 'Toʻrt fasl va rejalarim',
    textTr:
      'Benim için her mevsimin ayrı bir güzelliği var. İlkbaharda, özellikle nisan ayında, arkadaşlarımla piknik yapıyorum. Yazın haziran ve temmuzda deniz kenarına gidiyoruz çünkü hava çok sıcak oluyor. Sonbaharda okullar eylül ayında başlıyor; ben ekimde doğum günümü kutluyorum. Kışın aralık ve ocakta kalın kazak giyiyorum, evde sıcak çay içip kitap okuyorum.',
    translationUz:
      'Men uchun har bir faslning oʻziga xos goʻzalligi bor. Bahorda, ayniqsa aprel oyida doʻstlarim bilan piknik qilaman. Yozda iyun va iyulda dengiz boʻyiga boramiz, chunki havo juda issiq boʻladi. Kuzda maktablar sentabr oyida boshlanadi; men oktabrda tugʻilgan kunimni nishonlayman. Qishda dekabr va yanvarda qalin sviter kiyaman, uyda issiq choy ichib kitob oʻqiyman.',
    keyWords: [
      { tr: 'güzellik', uz: 'goʻzallik' },
      { tr: 'kutlamak', uz: 'nishonlamoq' },
      { tr: 'kazak', uz: 'sviter' },
    ],
    questions: [
      {
        promptUz: 'Qahramon ayniqsa qaysi oyda doʻstlari bilan piknik qiladi?',
        options: ['Martda', 'Aprelda', 'Mayda', 'Iyunda'],
        correctIndex: 1,
      },
      {
        promptUz: 'Nima uchun iyun va iyulda dengiz boʻyiga borishadi?',
        options: [
          'Maktab boshlangani uchun',
          'Havo juda issiq boʻlgani uchun',
          'Qor yogʻgani uchun',
          'Doʻstlari u yerda yashagani uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Uning tugʻilgan kuni qaysi oyda?',
        options: ['Sentabrda', 'Oktabrda', 'Noyabrda', 'Dekabrda'],
        correctIndex: 1,
      },
      {
        promptUz: 'Qishda uyda nima qiladi?',
        options: [
          'Televizor koʻradi',
          'Issiq choy ichib kitob oʻqiydi',
          'Musiqa chaladi',
          'Sport bilan shugʻullanadi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a1-10': {
    titleTr: 'Akşam Yemeği İçin Alışveriş',
    titleUz: 'Kechki ovqat uchun xarid',
    textTr:
      'Bu akşam eve misafirlerimiz geliyor. Annemle birlikte alışveriş listesi hazırlıyoruz ve süpermarkete gidiyoruz. Sepete bir kilo patates, iki kilo domates, taze salatalık ve biber koyuyoruz. Sonra kasaptan yarım kilo et alıyoruz. Meyve reyonundan elma, muz ve üzüm seçiyoruz. Kasada kredi kartıyla ödüyoruz. Eve dönünce annemle lezzetli bir yemek pişiriyoruz.',
    translationUz:
      'Bugun kechqurun uyimizga mehmonlar kelishyapti. Onam bilan birga xarid roʻyxatini tayyorlab, supermarketga boramiz. Savatga bir kilo kartoshka, ikki kilo pomidor, yangi bodring va qalampir solamiz. Keyin qassobdan yarim kilo goʻsht olamiz. Meva boʻlimidan olma, banan va uzum tanlaymiz. Kassada kredit karta bilan toʻlaymiz. Uyga qaytgach onam bilan mazali taom pishiramiz.',
    keyWords: [
      { tr: 'liste', uz: 'roʻyxat' },
      { tr: 'sepet', uz: 'savat' },
      { tr: 'kasap', uz: 'qassob' },
    ],
    questions: [
      {
        promptUz: 'Ular nima uchun xaridga chiqishdi?',
        options: [
          'Piknikka tayyorlanish uchun',
          'Kechqurun mehmonlar kelishi uchun',
          'Tugʻilgan kun sovgʻasi olish uchun',
          'Maktabga bormoqchi boʻlishgani uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Savatga qancha kartoshka va pomidor solishdi?',
        options: [
          'Yarim kilo kartoshka, bir kilo pomidor',
          'Bir kilo kartoshka, ikki kilo pomidor',
          'Ikki kilo kartoshka, bir kilo pomidor',
          'Uch kilo kartoshka, yarim kilo pomidor',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Meva boʻlimidan nimalar tanlashdi?',
        options: [
          'Apelsin va shaftoli',
          'Olma, banan va uzum',
          'Anor va nok',
          'Gilos va qulupnay',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Kassada toʻlovni qanday amalga oshirishdi?',
        options: ['Naqd pul bilan', 'Kredit karta bilan', 'Telefon orqali', 'Chek bilan'],
        correctIndex: 1,
      },
    ],
  },
};
