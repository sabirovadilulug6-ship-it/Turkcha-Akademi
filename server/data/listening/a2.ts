import type { ListeningPack } from './types.ts';

export const LISTENING_A2: Record<string, ListeningPack> = {
  'a2-01': {
    dialogue: [
      { speaker: 'Emre', textTr: 'Dün akşam telefonunu açmadın, neredeydin?', textUz: 'Kecha kechqurun telefoningni koʻtarmading, qayerda eding?' },
      { speaker: 'Dilshod', textTr: 'Kusura bakma Emre, sinemaya gittik. Telefonum sessizdeydi.', textUz: 'Xafa boʻlma Emre, kinoga bordik. Telefonim ovozsiz rejimda edi.' },
      { speaker: 'Emre', textTr: 'Hangi filmi izlediniz? Beğendiniz mi?', textUz: 'Qaysi filmni koʻrdingiz? Yoqdimi?' },
      { speaker: 'Dilshod', textTr: 'Yeni bir Türk filmi izledik. Gerçekten çok duygulandık ve güldük.', textUz: 'Yangi turk filmini koʻrdik. Haqiqatan ham juda taʼsirlandik va kuldik.' },
      { speaker: 'Emre', textTr: 'Sonra ne yaptınız? Eve hemen döndünüz mü?', textUz: 'Keyin nima qildingiz? Uyga darrov qaytdingizmi?' },
      { speaker: 'Dilshod', textTr: 'Hayır, yakındaki bir kafede oturduk, sıcak çikolata içtik ve biraz sohbet ettik.', textUz: 'Yoʻq, yaqindagi kafeda oʻtirdik, issiq shokolad ichdik va biroz suhbatlashdik.' },
      { speaker: 'Emre', textTr: 'Kulağa harika geliyor! Bir dahaki sefere beni de çağırın.', textUz: 'Ajoyib eshitilyapti! Keyingi safar meni ham chaqiringlar.' },
    ],
    listeningScriptTr:
      'Geçen hafta sonu hayatımın en güzel gezilerinden birini yaptım. Cumartesi sabahı erkenden uyandık ve arabayla Sapanca’ya doğru yola çıktık. Göl kenarında uzun bir yürüyüş yaptık, temiz hava aldık ve bol bol fotoğraf çektik. Öğlen küçük bir restoranda taze balık yedik. Akşamüstü yağmur başladı ama manzara harikaydı. Pazar akşamı yorgun ama çok mutlu bir şekilde eve döndük.',
    listeningTranslationUz:
      'Oʻtgan dam olish kuni hayotimdagi eng chiroyli sayohatlardan birini qildim. Shanba ertalab barvaqt uygʻondik va mashinada Sapancha tomon yoʻlga chiqdik. Koʻl boʻyida uzoq sayr qildik, toza havo oldik va koʻplab suratga tushdik. Tushda kichik restoranda yangi baliq yedik. Kechqurun yomgʻir boshlandi, ammo manzara ajoyib edi. Yakshanba kechqurun charchagan, lekin juda baxtiyor holda uyga qaytdik.',
    listeningQuestion: {
      promptUz: 'Sayohat qiluvchilar tushlikda nima yeyishdi?',
      options: [
        'Issiq shoʻrva va non',
        'Kichik restoranda yangi baliq',
        'Turk kabobi va choy',
        'Meva va pishloq',
      ],
      correctIndex: 1,
    },
  },
  'a2-02': {
    dialogue: [
      { speaker: 'Lale', textTr: 'Önümüzdeki yaz tatilinde ne yapacaksın?', textUz: 'Kelayotgan yozgi taʼtilda nima qilasan?' },
      { speaker: 'Shohruh', textTr: 'Ailemle birlikte Antalya’ya gideceğiz. Uçak biletlerimizi şimdiden aldık.', textUz: 'Oilam bilan birga Antaliyaga boramiz. Samolyot chiptalarimizi hozirdanoq oldik.' },
      { speaker: 'Lale', textTr: 'Harika! Orada kaç gün kalacaksınız?', textUz: 'Ajoyib! U yerda necha kun qolasizlar?' },
      { speaker: 'Shohruh', textTr: 'Bir hafta kalacağız. Hem denizde yüzeceğiz hem de antik şehirleri gezeceğiz.', textUz: 'Bir hafta qolamiz. Ham dengizda choʻmilamiz, ham qadimiy shaharlarni aylanamiz.' },
      { speaker: 'Lale', textTr: 'Senin tatil planın çok güzelmiş. Ben bu yaz çalışacağım.', textUz: 'Sening taʼtil rejang juda chiroyli ekan. Men bu yoz ishlayman.' },
      { speaker: 'Shohruh', textTr: 'Üzülme, eylül ayında birkaç gün izin alacaksın ve birlikte Kapadokya’ya gideceğiz!', textUz: 'Xafa boʻlma, sentabr oyida bir necha kun taʼtil olasan va birga Kappadokiyaga boramiz!' },
      { speaker: 'Lale', textTr: 'Söz mü? Balonlara da binecek miyiz?', textUz: 'Vaʼda berasanmi? Havo sharlariga ham chiqamizmi?' },
    ],
    listeningScriptTr:
      'Önümüzdeki ay hayatımda yeni bir dönem başlayacak. Üniversiteden mezun olacağım ve İstanbul’da büyük bir teknoloji şirketinde staj yapacağım. İlk hafta ofise alışacağım ve yeni iş arkadaşlarımla tanışacağım. Akşamları ise İngilizcemi geliştirmek için çevrimiçi kursa katılacağım. Biraz heyecanlıyım ama bu yıl benim için çok verimli ve unutulmaz geçecek.',
    listeningTranslationUz:
      'Kelasi oyda hayotimda yangi davr boshlanadi. Universitetni bitiraman va Istanbuldagi katta texnologiya kompaniyasida amaliyot oʻtayman. Birinchi hafta ofisga koʻnikaman va yangi hamkasblarim bilan tanishaman. Kechqurunlari esa ingliz tilimni rivojlantirish uchun onlayn kursga qatnashaman. Biroz hayajondaman, lekin bu yil men uchun juda samarali va unutilmas oʻtadi.',
    listeningQuestion: {
      promptUz: 'Qahramon kelasi oyda Istanbulda nima qiladi?',
      options: [
        'Yangi restoran ochadi',
        'Katta texnologiya kompaniyasida amaliyot oʻtaydi',
        'Taʼtilga dengiz boʻyiga boradi',
        'Turk tili maktabida dars beradi',
      ],
      correctIndex: 1,
    },
  },
  'a2-03': {
    dialogue: [
      { speaker: 'Garson', textTr: 'Hoş geldiniz efendim, menüyü buyurun. Ne alırsınız?', textUz: 'Xush kelibsiz, marhamat menyu. Nima buyurasiz?' },
      { speaker: 'Madina', textTr: 'Teşekkürler. Başlangıç olarak bir mercimek çorbası alabilir miyim?', textUz: 'Rahmat. Boshlanishiga bir kosa yasmiq shoʻrva olsam boʻladimi?' },
      { speaker: 'Garson', textTr: 'Tabii ki. Ana yemek olarak ne tercih edersiniz?', textUz: 'Albatta. Asosiy taom sifatida nima tanlaysiz?' },
      { speaker: 'Madina', textTr: 'Izgara tavuk ve yanında pilav olsun lütfen. Salata da var mı?', textUz: 'Gril tovuq va yonida palov boʻlsin iltimos. Salat ham bormi?' },
      { speaker: 'Garson', textTr: 'Evet, taze çoban salatamız var. İçecek olarak ne istersiniz?', textUz: 'Ha, yangi choʻpon salatimiz bor. Ichimlik sifatida nima xohlaysiz?' },
      { speaker: 'Madina', textTr: 'Bir soğuk ayran ve yemekten sonra orta şekerli Türk kahvesi lütfen.', textUz: 'Bitta sovuq ayron va ovqatdan keyin oʻrtacha shakarli turk qahvasi iltimos.' },
      { speaker: 'Garson', textTr: 'Hemen getiriyorum efendim. Şimdiden afiyet olsun!', textUz: 'Darhol olib kelaman. Oldindan yoqimli ishtaha!' },
    ],
    listeningScriptTr:
      'Kadıköy’deki küçük aile restoranı her gün öğlen dolup taşıyor. Müşteriler en çok ev yapımı mantı ve sıcak mercimek çorbasını beğeniyor. Tatlı olarak fırında sütlaç ve çıtır baklava sipariş ediliyor. Yemekler çok lezzetli olduğu için fiyatlar da oldukça makul. Akşamları ise garsonlar bahçedeki lambaları yakıyor ve misafirlere taze demlenmiş çay ikram ediyor.',
    listeningTranslationUz:
      'Kadikoʻydagi kichik oilaviy restoran har kuni tushda odamlarga toʻlib ketadi. Mijozlarga eng koʻp uy manti va issiq yasmiq shoʻrva yoqadi. Shirinlik sifatida duxovkada sutlach va qarsildoq paxlava buyurtma qilinadi. Taomlar juda mazali boʻlishiga qaramay, narxlar ham ancha maqbul. Kechqurunlari esa ofitsiantlar bogʻdagi chiroqlarni yoqishadi va mehmonlarga yangi damlangan choy tortishadi.',
    listeningQuestion: {
      promptUz: 'Mijozlar restoranda shirinlik sifatida nimalar buyurtma qilishadi?',
      options: [
        'Muzqaymoq va tort',
        'Sutlach va paxlava',
        'Meva va shokolad',
        'Keks va pechenye',
      ],
      correctIndex: 1,
    },
  },
  'a2-04': {
    dialogue: [
      { speaker: 'Canan', textTr: 'Duydun mu? Bizim eski öğretmenimiz İzmir’e taşınmış!', textUz: 'Eshitdingmi? Bizning eski oʻqituvchimiz Izmirga koʻchib ketibdi!' },
      { speaker: 'Siroj', textTr: 'Gerçekten mi? Ben bunu hiç duymadım. Orada yeni iş mi bulmuş?', textUz: 'Rostdanmi? Men buni umuman eshitmabman. U yerda yangi ish topibdimi?' },
      { speaker: 'Canan', textTr: 'Evet, büyük bir okulda müdür yardımcısı olmuş.', textUz: 'Ha, katta maktabda direktor oʻrinbosari boʻlibdi.' },
      { speaker: 'Siroj', textTr: 'Çok sevindim! Ayrıca evinin balkonundan deniz görünüyormuş.', textUz: 'Juda xursand boʻldim! Bundan tashqari, uyining balkonidan dengiz koʻrinar ekan.' },
      { speaker: 'Canan', textTr: 'Ne güzel! Baksana, benim şemsiyem de otobüste kalmış, hiç fark etmemişim.', textUz: 'Qanday yaxshi! Qara, mening soyabonim ham avtobusda qolib ketibdi, umuman sezmay qolibman.' },
      { speaker: 'Siroj', textTr: 'Hemen kayıp eşya bürosunu arayalım, belki bulmuşlardır.', textUz: 'Darhol yoʻqolgan buyumlar boʻlimiga qoʻngʻiroq qilaylik, balki topishgandir.' },
    ],
    listeningScriptTr:
      'Dün gece ben uyurken dışarıda çok kuvvetli bir fırtına çıkmış. Sabah pencereyi açtığımda sokaktaki birkaç dalın kırıldığını gördüm. Komşumuzun söylediğine göre elektrikler de iki saat kesilmiş. Ama ben çok derin uyumuşum, hiçbir şey duymamışım! Hatta annem beni sabah aramış ama telefonumun şarjı bitmiş. Bugün şehirde hava yeniden açılmış ve güneş çıkmış.',
    listeningTranslationUz:
      'Kecha tunda men uxlayotganimda tashqarida juda kuchli boʻron boʻlibdi. Ertalab derazani ochganimda koʻchadagi bir nechta shoxlar singanini koʻrdim. Qoʻshnimizning aytishicha, elektr ham ikki soatga oʻchib qolibdi. Lekin men juda qattiq uxlab qolibman, hech narsani eshitmabman! Hatto onam ertalab qoʻngʻiroq qilibdilar, ammo telefonimning zaryadi tugab qolibdi. Bugun shaharda havo yana ochilibdi va quyosh chiqibdi.',
    listeningQuestion: {
      promptUz: 'Qahramon nima uchun onasining ertalabki qoʻngʻirogʻiga javob bermagan?',
      options: [
        'Telefonini avtobusda unutib qoldirgan',
        'Telefonining zaryadi tugab qolgan',
        'Uyda boʻlmagan',
        'Musiqa tinglab oʻtirgan',
      ],
      correctIndex: 1,
    },
  },
  'a2-05': {
    dialogue: [
      { speaker: 'Tarik', textTr: 'Bu iki telefondan hangisi daha iyi sence?', textUz: 'Bu ikki telefondan qaysi biri yaxshiroq, seningcha?' },
      { speaker: 'Sevinch', textTr: 'Bence siyah olan daha şık ve kamerası daha net.', textUz: 'Menimcha qorasi koʻrkamroq va kamerasi aniqroq.' },
      { speaker: 'Tarik', textTr: 'Peki fiyatları nasıl? Beyaz model daha ucuz mu?', textUz: 'Xoʻsh, narxlari qanday? Oq model arzonroqmi?' },
      { speaker: 'Sevinch', textTr: 'Evet, beyaz olan üç bin lira daha ucuz ama hafızası daha küçük.', textUz: 'Ha, oqi uch ming lira arzonroq, lekin xotirasi kichikroq.' },
      { speaker: 'Tarik', textTr: 'Mağazadaki en dayanıklı telefon hangisiymiş?', textUz: 'Doʻkondagi eng chidamli telefon qaysi ekan?' },
      { speaker: 'Sevinch', textTr: 'Satıcıya göre mavi olan en güçlü bataryaya sahip modelmiş.', textUz: 'Sotuvchining aytishicha, koʻki eng kuchli batareyaga ega model ekan.' },
      { speaker: 'Tarik', textTr: 'O zaman mavi olanı inceleyelim, şarj benim için en önemli şey.', textUz: 'Unda koʻkini koʻrib chiqaylik, quvvat men uchun eng muhim narsa.' },
    ],
    listeningScriptTr:
      'Türkiye’nin en kalabalık şehri İstanbul’dur. Ancak yüzölçümü bakımından Konya İstanbul’dan daha büyüktür. Yaz aylarında Antalya genellikle Ankara’dan daha sıcak olur, kışın ise Erzurum Türkiye’nin en soğuk şehirlerinden biridir. Ulaşım konusunda metro otobüsten daha hızlıdır, çünkü şehir trafiğine takılmaz. Birçok öğrenci için kütüphane evde çalışmaktan çok daha verimlidir.',
    listeningTranslationUz:
      'Turkiyaning eng gavjum shahri Istanbuldir. Biroq hududi jihatidan Konya Istanbuldan kattaroq. Yoz oylarida Antaliya odatda Anqaradan issiqroq boʻladi, qishda esa Erzurum Turkiyaning eng sovuq shaharlaridan biridir. Transport borasida metro avtobusdan tezroq, chunki shahar tirbandligiga tushmaydi. Koʻpgina talabalar uchun kutubxona uyda dars qilishdan ancha samaraliroqdir.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, nega metro avtobusdan tezroq hisoblanadi?',
      options: [
        'Chiptasi arzonroq boʻlgani uchun',
        'Shahar tirbandligiga tushmagani uchun',
        'Koʻproq bekati boʻlgani uchun',
        'Faqat kechasi ishlagani uchun',
      ],
      correctIndex: 1,
    },
  },
  'a2-06': {
    dialogue: [
      { speaker: 'Burak', textTr: 'Hava çok güzel! Bugün evde oturmayalım, dışarı çıkalım.', textUz: 'Havo juda chiroyli! Bugun uyda oʻtirmaylik, tashqariga chiqaylik.' },
      { speaker: 'Ozoda', textTr: 'Harika fikir! Nereye gidelim? Parkta yürüyelim mi?', textUz: 'Ajoyib fikr! Qayerga boraylik? Bogʻda sayr qilamizmi?' },
      { speaker: 'Burak', textTr: 'Önce sahile inelim, biraz temiz hava alalım.', textUz: 'Avval sohilga tushaylik, biroz toza havo olaylik.' },
      { speaker: 'Ozoda', textTr: 'Peki, ama kalın bir ceket almayı unutma, rüzgâr esebilir.', textUz: 'Xoʻp, lekin qalin kurtka olishni unutma, shamol esishi mumkin.' },
      { speaker: 'Burak', textTr: 'Tamam. Sonra da yeni açılan kitap kafede kahve içelim.', textUz: 'Mayli. Keyin esa yangi ochilgan kitob kafeda qahva ichaylik.' },
      { speaker: 'Ozoda', textTr: 'Olur! İstersen Zehra’ya da haber verelim, o da gelsin.', textUz: 'Boʻladi! Xohlasang Zahraga ham xabar beraylik, u ham kelsin.' },
      { speaker: 'Burak', textTr: 'Hemen arayayım, saat ikide durakta buluşalım!', textUz: 'Darhol qoʻngʻiroq qilay, soat ikkida bekatda uchrashamiz!' },
    ],
    listeningScriptTr:
      'Lütfen ders sırasında şu kurallara uyun: Sınıfa zamanında gelin ve telefonlarınızı sessize alın. Arkadaşınız konuşurken sözünü kesmeyin, dikkatlice dinleyin. Anlamadığınız kelimeleri mutlaka defterinize yazın ve çekinmeden soru sorun. Ders bitince masanızı temiz bırakın. Haydi şimdi kitaplarımızı açalım ve on ikinci sayfadaki diyaloğu birlikte okuyalım!',
    listeningTranslationUz:
      'Iltimos, dars paytida quyidagi qoidalarga amal qiling: sinfga oʻz vaqtida keling va telefonlaringizni ovozsiz rejimga qoʻying. Doʻstingiz gapirayotganda soʻzini boʻlmang, diqqat bilan tinglang. Tushunmagan soʻzlaringizni albatta daftaringizga yozing va tortinmasdan savol bering. Dars tugagach partangizni toza qoldiring. Qani, endi kitoblarimizni ochaylik va oʻn ikkinchi sahifadagi dialogni birgalikda oʻqiylik!',
    listeningQuestion: {
      promptUz: 'Oʻqituvchi oʻquvchilardan dars oxirida nima qilishni soʻradi?',
      options: [
        'Yangi kitob sotib olishni',
        'Partasini toza qoldirishni',
        'Sinfda qolishni',
        'Imtihonga roʻyxatdan oʻtishni',
      ],
      correctIndex: 1,
    },
  },
  'a2-07': {
    dialogue: [
      { speaker: 'Doktor', textTr: 'Merhaba, hoş geldiniz. Şikâyetiniz nedir?', textUz: 'Salom, xush kelibsiz. Qanday shikoyatingiz bor?' },
      { speaker: 'Nodir', textTr: 'Merhaba doktor bey. Dünden beri boğazım ağrıyor ve ateşim var.', textUz: 'Salom doktor. Kechadan beri tomogʻim ogʻriyapti va isitmam bor.' },
      { speaker: 'Doktor', textTr: 'Öksürüğünüz ya da baş ağrınız da var mı?', textUz: 'Yoʻtalingiz yoki bosh ogʻrigʻingiz ham bormi?' },
      { speaker: 'Nodir', textTr: 'Evet, biraz başım dönüyor ve kendimi çok halsiz hissediyorum.', textUz: 'Ha, biroz boshim aylanyapti va oʻzimni juda holsiz his qilyapman.' },
      { speaker: 'Doktor', textTr: 'Şimdi ateşinize bakalım ve boğazınızı kontrol edeyim. Derin nefes alın.', textUz: 'Hozir isitmangizni oʻlchaylik va tomogʻingizni tekshiray. Chuqur nafas oling.' },
      { speaker: 'Nodir', textTr: 'Ciddi bir şey var mı doktor bey?', textUz: 'Jiddiy biror narsa bormi, doktor?' },
      { speaker: 'Doktor', textTr: 'Hayır, hafif bir grip olmuşsunuz. Bu ilaçları günde iki kez yemekten sonra alın ve bol su için.', textUz: 'Yoʻq, yengil gripp boʻlibsiz. Bu dorilarni kuniga ikki marta ovqatdan keyin iching va koʻp suv iching.' },
    ],
    listeningScriptTr:
      'Sağlıklı bir yaşam için küçük ama düzenli alışkanlıklar çok önemlidir. Her gün en az iki litre su içmeli ve günde otuz dakika yürüyüş yapmalıyız. Özellikle kış aylarında C vitamini bakımından zengin meyve ve sebzeler tüketmek bağışıklığımızı güçlendirir. Eğer kendimizi yorgun hissediyorsak geç saatlere kadar bilgisayar başında oturmamalı, yeterli uyku almalıyız.',
    listeningTranslationUz:
      'Sogʻlom hayot uchun kichik, ammo muntazam odatlar juda muhimdir. Har kuni kamida ikki litr suv ichish va kuniga oʻttiz daqiqa piyoda yurish kerak. Ayniqsa qish oylarida C vitaminiga boy meva va sabzavotlarni isteʼmol qilish immunitetimizni mustahkamlaydi. Agar oʻzimizni charchagan his qilsak, kech soatlargacha kompyuter oldida oʻtirmay, yetarlicha uxlashimiz kerak.',
    listeningQuestion: {
      promptUz: 'Audio maslahatga koʻra, qish oylarida immunitetni nima mustahkamlaydi?',
      options: [
        'Kech uxlash',
        'C vitaminiga boy meva va sabzavotlar isteʼmol qilish',
        'Koʻp qahva ichish',
        'Faqat uyda oʻtirish',
      ],
      correctIndex: 1,
    },
  },
  'a2-08': {
    dialogue: [
      { speaker: 'Pınar', textTr: 'Sen genelde hafta içleri kaçta uyanırsın?', textUz: 'Sen odatda ish kunlari soat nechada uygʻonasan?' },
      { speaker: 'Rustam', textTr: 'Her sabah saat altı buçukta uyanırım, asla geç kalmam.', textUz: 'Har kuni ertalab soat olti yarimda uygʻonaman, hech qachon kechikmayman.' },
      { speaker: 'Pınar', textTr: 'Kahvaltıda neler yersin? Çay içer misin?', textUz: 'Nonushtada nimalar yeysan? Choy ichasanmi?' },
      { speaker: 'Rustam', textTr: 'Evet, mutlaka sıcak çay içerim. Peynir, zeytin ve yumurta yerim.', textUz: 'Ha, albatta issiq choy ichaman. Pishloq, zaytun va tuxum yeyman.' },
      { speaker: 'Pınar', textTr: 'Akşamları spor yapar mısın?', textUz: 'Kechqurunlari sport bilan shugʻullanasanmi?' },
      { speaker: 'Rustam', textTr: 'Haftada üç gün koşarım, diğer günler kitap okurum veya belgesel izlerim.', textUz: 'Haftada uch kun yuguraman, boshqa kunlari kitob oʻqiyman yoki hujjatli film koʻraman.' },
      { speaker: 'Pınar', textTr: 'Çok disiplinli bir hayatın var, tebrik ederim!', textUz: 'Juda tartibli hayoting bor ekan, tabriklayman!' },
    ],
    listeningScriptTr:
      'Türkiye’de çay kültürü günlük hayatın vazgeçilmez bir parçasıdır. İnsanlar sabah kahvaltıda, iş arasında, yemekten sonra ve misafirlikte her zaman çay içer. İnce belli bardakta servis edilen sıcak çay, sohbeti daha keyifli hâle getirir. Birçok insan misafir geldiğinde hemen çay demler. Ayrıca Türkiye’de kahvaltı uzun sürer ve aile bireyleri pazar sabahları mutlaka aynı masada buluşur.',
    listeningTranslationUz:
      'Turkiyada choy madaniyati kundalik hayotning ajralmas qismidir. Odamlar ertalabki nonushtada, ish oraligʻida, ovqatdan keyin va mehmonda doimo choy ichishadi. Nozik belli stakanda tortiladigan issiq choy suhbatni yanada yoqimli qiladi. Koʻpchilik mehmon kelganda darhol choy damlaydi. Bundan tashqari, Turkiyada nonushta uzoq davom etadi va oila aʼzolari yakshanba ertalab albatta bir dasturxon atrofida yigʻilishadi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, turk choyi odatda qanday stakanda tortiladi?',
      options: [
        'Katta chinni finjonda',
        'Nozik belli (ince belli) stakanda',
        'Plastik stakanda',
        'Metall idishda',
      ],
      correctIndex: 1,
    },
  },
  'a2-09': {
    dialogue: [
      { speaker: 'Resepsiyonist', textTr: 'Otelimize hoş geldiniz! Rezervasyonunuz var mıydı?', textUz: 'Mehmonxonamizga xush kelibsiz! Oldindan band qilganmidingiz?' },
      { speaker: 'Anvar', textTr: 'Evet, Anvar Alimov adına üç gecelik tek kişilik oda ayırtmıştım.', textUz: 'Ha, Anvar Alimov nomiga uch kechaga bir kishilik xona band qilgandim.' },
      { speaker: 'Resepsiyonist', textTr: 'Pasaportunuzu alabilir miyim? Kahvaltı ücrete dâhildir.', textUz: 'Pasportingizni olsam boʻladimi? Nonushta narx ichiga kiritilgan.' },
      { speaker: 'Anvar', textTr: 'Buyurun. Kahvaltı saat kaçta başlıyor ve Wi-Fi şifresi nedir?', textUz: 'Marhamat. Nonushta soat nechada boshlanadi va Wi-Fi paroli nima?' },
      { speaker: 'Resepsiyonist', textTr: 'Kahvaltı yedi ile on arası birinci katta. Şifre oda kartınızın arkasında yazıyor.', textUz: 'Nonushta yetti bilan oʻn oraligʻida birinchi qavatda. Parol xona kartangizning orqasida yozilgan.' },
      { speaker: 'Anvar', textTr: 'Harika! Buradan Galata Kulesi’ne nasıl gidebilirim?', textUz: 'Ajoyib! Bu yerdan Galata minorasiga qanday borsam boʻladi?' },
      { speaker: 'Resepsiyonist', textTr: 'Sağa dönüp düz yürüyün, on dakika sonra karşınıza çıkacak.', textUz: 'Oʻngga burilib toʻgʻri yuring, oʻn daqiqadan keyin qarshingizda chiqadi.' },
    ],
    listeningScriptTr:
      'Affedersiniz, Sultanahmet Meydanı’na gitmek için şu yolu takip edebilirsiniz: Buradan caddeye kadar düz yürüyün, trafik ışıklarından sola dönün. Tramvay durağı tam karşınızda olacak. Kabataş yönüne değil, Bağcılar yönüne giden tramvaya binin ve dört durak sonra inin. Meydanda Ayasofya, Sultanahmet Camii ve Yerebatan Sarnıcı yürüme mesafesindedir. İyi gezmeler!',
    listeningTranslationUz:
      'Kechirasiz, Sultonahmet maydoniga borish uchun mana bu yoʻldan yurishingiz mumkin: bu yerdan katta koʻchagacha toʻgʻri yuring, svetofordan chapga buriling. Tramvay bekati roʻparangizda boʻladi. Kabatosh tomonga emas, Bogʻjilar tomonga ketadigan tramvayga chiqing va toʻrt bekatdan keyin tushing. Maydonda Ayasofiya, Sultonahmet masjidi va Yerebatan sarniji piyoda borish masofasida joylashgan. Yaxshi sayr qiling!',
    listeningQuestion: {
      promptUz: 'Sultonahmet maydoniga borish uchun qaysi tomonga ketuvchi tramvayga chiqish kerak?',
      options: [
        'Kabatosh tomonga',
        'Bogʻjilar tomonga',
        'Taksim tomonga',
        'Kadikoʻy tomonga',
      ],
      correctIndex: 1,
    },
  },
  'a2-10': {
    dialogue: [
      { speaker: 'Seda', textTr: 'Boş zamanlarında neler yapabilirsin? Hobilerin var mı?', textUz: 'Boʻsh vaqtlaringda nimalar qila olasan? Sevimli mashgʻulotlaring bormi?' },
      { speaker: 'Temur', textTr: 'Ben gitar çalabiliyorum ve biraz resim çizebiliyorum.', textUz: 'Men gitara chala olaman va biroz rasm chiza olaman.' },
      { speaker: 'Seda', textTr: 'Çok yeteneklisin! Yabancı dil konuşabiliyor musun?', textUz: 'Juda qobiliyatli ekansan! Chet tillarida gaplasha olasanmi?' },
      { speaker: 'Temur', textTr: 'Özbekçe, Türkçe ve İngilizce konuşabiliyorum. Sen neler yapabiliyorsun?', textUz: 'Oʻzbek, turk va ingliz tillarida gaplasha olaman. Sen nimalar qila olasan?' },
      { speaker: 'Seda', textTr: 'Ben çok hızlı yüzebilirim ve harika fotoğraf çekebilirim.', textUz: 'Men juda tez suza olaman va ajoyib suratlar ola olaman.' },
      { speaker: 'Temur', textTr: 'İstersen bu hafta sonu fotoğraf çekmek için Büyükada’ya gidebiliriz.', textUz: 'Xohlasang bu dam olish kuni suratga olish uchun Buyukadaga borishimiz mumkin.' },
      { speaker: 'Seda', textTr: 'Harika olur! Bisiklet de kiralayabiliriz.', textUz: 'Ajoyib boʻladi! Velosiped ham ijaraga olishimiz mumkin.' },
    ],
    listeningScriptTr:
      'Yeni bir beceri öğrenmek için hiçbir zaman geç değildir. Örneğin benim dedem altmış beş yaşında bilgisayar kullanmayı öğrendi ve şimdi torunlarıyla görüntülü konuşabiliyor. Kız kardeşim ise günde sadece yirmi dakika pratik yaparak çok iyi piyano çalabiliyor. Siz de düzenli çalışırsanız kısa sürede Türkçe düşünebilir, gazete okuyabilir ve doğal konuşabilirsiniz.',
    listeningTranslationUz:
      'Yangi koʻnikma oʻrganish uchun hech qachon kech emas. Masalan, mening bobom oltmish besh yoshida kompyuter ishlatishni oʻrgandi va hozir nabiralari bilan videoqoʻngʻiroq qila oladi. Singlim esa kuniga atigi yigirma daqiqa mashq qilib, juda yaxshi pianino chala oladi. Siz ham muntazam shugʻullansangiz, qisqa vaqtda turkcha oʻylay olasiz, gazeta oʻqiy olasiz va tabiiy gaplasha olasiz.',
    listeningQuestion: {
      promptUz: 'Qahramonning bobosi necha yoshida kompyuter ishlatishni oʻrgangan?',
      options: [
        'Ellik yoshida',
        'Oltmish yoshida',
        'Oltmish besh yoshida',
        'Yetmish yoshida',
      ],
      correctIndex: 2,
    },
  },
};
