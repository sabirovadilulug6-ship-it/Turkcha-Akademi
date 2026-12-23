import type { ListeningPack } from './types.ts';

export const LISTENING_A1: Record<string, ListeningPack> = {
  'a1-01': {
    dialogue: [
      { speaker: 'Ayşe', textTr: 'Merhaba! Günaydın, hoş geldiniz.', textUz: 'Salom! Xayrli tong, xush kelibsiz.' },
      { speaker: 'Aziz', textTr: 'Hoş bulduk! Merhaba, benim adım Aziz.', textUz: 'Xush koʻrdik! Salom, mening ismim Aziz.' },
      { speaker: 'Ayşe', textTr: 'Benim adım Ayşe. Nerelisiniz, Aziz Bey?', textUz: 'Mening ismim Oysha. Qayerliksiz, Azizbek?' },
      { speaker: 'Aziz', textTr: 'Ben Özbekistanlıyım, Taşkent’ten geliyorum. Siz nerelisiniz?', textUz: 'Men oʻzbekistonlikman, Toshkentdan kelyapman. Siz qayerliksiz?' },
      { speaker: 'Ayşe', textTr: 'Ben Türkiyeliyim, İstanbulluyum. Nasılsınız?', textUz: 'Men turkiyalikman, istanbullikman. Qalaysiz?' },
      { speaker: 'Aziz', textTr: 'Teşekkür ederim, çok iyiyim. Siz nasılsınız?', textUz: 'Rahmat, juda yaxshiman. Siz qalaysiz?' },
      { speaker: 'Ayşe', textTr: 'Ben de iyiyim, sağ olun. Tanıştığımıza çok memnun oldum!', textUz: 'Men ham yaxshiman, sogʻ boʻling. Tanishganimizdan juda xursandman!' },
      { speaker: 'Aziz', textTr: 'Ben de memnun oldum. İyi günler, görüşürüz!', textUz: 'Men ham xursandman. Xayrli kun, koʻrishguncha!' },
    ],
    listeningScriptTr:
      'Merhaba arkadaşlar! Benim adım Dilnoza. Bugün Türkçe dersimizin ilk günü. Ben öğretmenim ve İstanbul’dan geliyorum. Sınıfımızda farklı ülkelerden öğrenciler var. Örneğin Aziz Taşkent’ten, Madina Semerkant’tan, Ali ise Ankara’dan geliyor. Her sabah saat dokuzda “Günaydın” diyoruz ve birbirimize “Nasılsınız?” diye soruyoruz. Ders sonunda “Hoşça kalın, görüşürüz!” diyoruz.',
    listeningTranslationUz:
      'Salom doʻstlar! Mening ismim Dilnoza. Bugun turk tili darsimizning birinchi kuni. Men oʻqituvchiman va Istanbuldan kelyapman. Sinfimizda turli davlatlardan oʻquvchilar bor. Masalan, Aziz Toshkentdan, Madina Samarqanddan, Ali esa Anqaradan kelyapti. Har kuni ertalab soat toʻqqizda “Xayrli tong” deymiz va bir-birimizdan “Qalaysiz?” deb soʻraymiz. Dars oxirida “Xayr, koʻrishguncha!” deymiz.',
    listeningQuestion: {
      promptUz: 'Audio matnga koʻra, oʻqituvchi Dilnoza qayerdan kelyapti va Madina qayerlik?',
      options: [
        'Dilnoza Istanbuldan, Madina Samarqanddan',
        'Dilnoza Anqaradan, Madina Toshkentdan',
        'Dilnoza Toshkentdan, Madina Istanbuldan',
        'Dilnoza Samarqanddan, Madina Anqaradan',
      ],
      correctIndex: 0,
    },
  },
  'a1-02': {
    dialogue: [
      { speaker: 'Öğretmen', textTr: 'Çocuklar, çantanızda neler var?', textUz: 'Bolalar, sumkangizda nimalar bor?' },
      { speaker: 'Zeynep', textTr: 'Öğretmenim, çantamda iki defter ve üç kalem var.', textUz: 'Ustoz, sumkamda ikkita daftar va uchta qalam bor.' },
      { speaker: 'Kerem', textTr: 'Benim çantamda kitaplar, silgiler ve bir sözlük var.', textUz: 'Mening sumkamda kitoblar, oʻchirgʻichlar va bitta lugʻat bor.' },
      { speaker: 'Öğretmen', textTr: 'Çok güzel! Sınıfta kaç öğrenci var?', textUz: 'Juda yaxshi! Sinfda nechta oʻquvchi bor?' },
      { speaker: 'Zeynep', textTr: 'Sınıfta on iki öğrenci var. Masalar ve sandalyeler temiz.', textUz: 'Sinfda oʻn ikkita oʻquvchi bor. Partalar va stullar toza.' },
      { speaker: 'Öğretmen', textTr: 'Dikkat edin: “iki defterler” değil, “iki defter” diyoruz!', textUz: 'Diqqat qiling: “iki defterler” emas, “iki defter” deymiz!' },
      { speaker: 'Kerem', textTr: 'Anladım! Sayı varsa çoğul eki gelmiyor. Teşekkürler!', textUz: 'Tushundim! Raqam boʻlsa koʻplik qoʻshimchasi qoʻshilmaydi. Rahmat!' },
    ],
    listeningScriptTr:
      'Bu bizim sınıfımız. Sınıf büyük ve aydınlık. İçeride yeni masalar, rahat sandalyeler ve büyük pencereler var. Duvarda haritalar ve renkli fotoğraflar asılı. Benim masamda dört kitap, bir defter ve kırmızı kalemler duruyor. Bahçede ise güzel çiçekler, yüksek ağaçlar ve sevimli kediler var. Öğrenciler her gün okulda yeni kelimeler öğreniyorlar.',
    listeningTranslationUz:
      'Bu bizning sinfimiz. Sinf katta va yorugʻ. Ichkarida yangi partalar, qulay stullar va katta derazalar bor. Devorda xaritalar va rangli suratlar osilgan. Mening partamda toʻrtta kitob, bitta daftar va qizil qalamlar turibdi. Bogʻda esa chiroyli gullar, baland daraxtlar va yoqimli mushuklar bor. Oʻquvchilar har kuni maktabda yangi soʻzlar oʻrganishadi.',
    listeningQuestion: {
      promptUz: 'Tinglangan matnga koʻra, devorda nimalar osilgan?',
      options: [
        'Soat va televizor',
        'Xaritalar va rangli suratlar',
        'Kitoblar va lugʻatlar',
        'Gullar va daraxtlar',
      ],
      correctIndex: 1,
    },
  },
  'a1-03': {
    dialogue: [
      { speaker: 'Selin', textTr: 'Merhaba! Bu fotoğrafı yeni mi çektin?', textUz: 'Salom! Bu suratni yangi oldingmi?' },
      { speaker: 'Sardor', textTr: 'Evet, bunlar benim arkadaşlarım. Biz aynı yurtta kalıyoruz.', textUz: 'Ha, bular mening doʻstlarim. Biz bir yotoqxonada yashaymiz.' },
      { speaker: 'Selin', textTr: 'Sağdaki uzun boylu çocuk kim?', textUz: 'Oʻngdagi boʻyi baland bola kim?' },
      { speaker: 'Sardor', textTr: 'O benim oda arkadaşım Bekzod. O mühendis değil, öğrenci.', textUz: 'U mening xonadoshim Bekzod. U muhandis emas, talaba.' },
      { speaker: 'Selin', textTr: 'Peki soldaki kadın doktor mu?', textUz: 'Xoʻsh, chapdagi ayol shifokormi?' },
      { speaker: 'Sardor', textTr: 'Evet, o benim ablam. O çok başarılı bir doktor.', textUz: 'Ha, u mening opam. U juda muvaffakiyatli shifokor.' },
      { speaker: 'Selin', textTr: 'Ne güzel! Sen gerçekten çok mutlu görünüyorsun.', textUz: 'Qanday yaxshi! Sen haqiqatan ham juda baxtli koʻrinyapsan.' },
    ],
    listeningScriptTr:
      'Benim adım Jasur ve ben yirmi iki yaşındayım. Ben üniversite öğrencisiyim, tıp fakültesinde okuyorum. Annem öğretmen, babam ise mimar. Biz çok sıcakkanlı ve kalabalık bir aileyiz. En iyi arkadaşım Emrah çok komik ve yardımsever bir insan. Biz hafta sonları yorgun değiliz, tam tersine çok enerjiğiz. Hepimiz İstanbul’da yaşamaktan mutluyuz.',
    listeningTranslationUz:
      'Mening ismim Jasur va men yigirma ikki yoshdaman. Men universitet talabasiman, tibbiyot fakultetida oʻqiyman. Onam oʻqituvchi, otam esa meʼmor. Biz juda mehribon va katta oilamiz. Eng yaxshi doʻstim Emrah juda quvnoq va yordamga tayyor inson. Biz dam olish kunlari charchagan emasmiz, aksincha juda gʻayratlimiz. Hammamiz Istanbulda yashashdan xursandmiz.',
    listeningQuestion: {
      promptUz: 'Jasurning ota-onasi kim boʻlib ishlaydi?',
      options: [
        'Onasi shifokor, otasi muhandis',
        'Onasi oʻqituvchi, otasi meʼmor',
        'Onasi hamshira, otasi haydovchi',
        'Ikkalasi ham universitet oʻqituvchisi',
      ],
      correctIndex: 1,
    },
  },
  'a1-04': {
    dialogue: [
      { speaker: 'Mert', textTr: 'Affedersiniz, saat kaç?', textUz: 'Kechirasiz, soat necha?' },
      { speaker: 'Nigora', textTr: 'Saat dokuza çeyrek var. Aceleniz mi var?', textUz: 'Soat toʻqqizga oʻn besh daqiqa qoldi. Shoshayapsizmi?' },
      { speaker: 'Mert', textTr: 'Evet, saat dokuzda Türkçe sınavım başlıyor!', textUz: 'Ha, soat toʻqqizda turk tili imtihonim boshlanadi!' },
      { speaker: 'Nigora', textTr: 'O zaman hızlı yürüyelim. Otobüs beş dakika sonra geliyor.', textUz: 'Unda tezroq yuraylik. Avtobus besh daqiqadan keyin keladi.' },
      { speaker: 'Mert', textTr: 'Sınav saat kaça kadar sürüyor?', textUz: 'Imtihon soat nechagacha davom etadi?' },
      { speaker: 'Nigora', textTr: 'Saat on buçukta bitiyor. Yani bir buçuk saat vaktimiz var.', textUz: 'Soat oʻn yarimda tugaydi. Yaʼni bir yarim soat vaqtimiz bor.' },
      { speaker: 'Mert', textTr: 'Çok teşekkür ederim! Sınavdan sonra kantinde buluşalım mı?', textUz: 'Katta rahmat! Imtihondan keyin oshxonada uchrashamizmi?' },
      { speaker: 'Nigora', textTr: 'Tabii, saat on birde orada olurum.', textUz: 'Albatta, soat oʻn birda oʻsha yerda boʻlaman.' },
    ],
    listeningScriptTr:
      'Sayın yolcular, dikkatinize! Ankara hızlı treni saat on dört otuzda birinci perondan hareket edecektir. Bilet fiyatı iki yüz elli liradır. Yolculuk yaklaşık dört saat on beş dakika sürecektir ve tren saat on sekiz kırk beşte Ankara’ya varacaktır. Lütfen eşyalarınızı kontrol ediniz ve kalkıştan en az on dakika önce peronda hazır olunuz.',
    listeningTranslationUz:
      'Hurmatli yoʻlovchilar, diqqatingizga! Anqara tezyurar poyezdi soat 14:30 da birinchi perrondan joʻnaydi. Chipta narxi ikki yuz ellik lira. Safar taxminan toʻrt soat oʻn besh daqiqa davom etadi va poyezd soat 18:45 da Anqaraga yetib boradi. Iltimos, buyumlaringizni tekshiring va joʻnashdan kamida oʻn daqiqa oldin perronda tayyor boʻling.',
    listeningQuestion: {
      promptUz: 'Anqara poyezdi soat nechada joʻnaydi va chipta narxi qancha?',
      options: [
        'Soat 14:30 da joʻnaydi, narxi 250 lira',
        'Soat 18:45 da joʻnaydi, narxi 150 lira',
        'Soat 14:15 da joʻnaydi, narxi 200 lira',
        'Soat 10:30 da joʻnaydi, narxi 250 lira',
      ],
      correctIndex: 0,
    },
  },
  'a1-05': {
    dialogue: [
      { speaker: 'Elif', textTr: 'Farruh, senin ailen büyük mü?', textUz: 'Farruh, sening oilang kattami?' },
      { speaker: 'Farruh', textTr: 'Evet, altı kişiyiz: annem, babam, abim, kız kardeşim, dedem ve ben.', textUz: 'Ha, olti kishimiz: onam, otam, akam, singlim, bobom va men.' },
      { speaker: 'Elif', textTr: 'Kardeşin kaç yaşında? Okula gidiyor mu?', textUz: 'Singling necha yoshda? Maktabga boradimi?' },
      { speaker: 'Farruh', textTr: 'Kız kardeşim on iki yaşında, ortaokula gidiyor.', textUz: 'Singlim oʻn ikki yoshda, oʻrta maktabda oʻqiydi.' },
      { speaker: 'Elif', textTr: 'Abinin mesleği nedir? Evli mi?', textUz: 'Akangning kasbi nima? Uylanganmi?' },
      { speaker: 'Farruh', textTr: 'Abim evli ve bir oğlu var. Kendisi bilgisayar mühendisi.', textUz: 'Akam uylangan va bitta oʻgʻli bor. Oʻzi kompyuter muhandisi.' },
      { speaker: 'Elif', textTr: 'Maşallah! Senin yeğenin çok tatlıdır kesin.', textUz: 'Mashaalloh! Jiyaning juda shirin boʻlsa kerak.' },
    ],
    listeningScriptTr:
      'Benim adım Malika ve size ailemi tanıtmak istiyorum. Bizim evimiz sakin bir mahallede. Babamın adı Rustam, o bir bankada çalışıyor. Annemin adı Nilüfer, o çok güzel yemekler yapıyor. Büyükannem ve büyükbabam hafta sonları bizim evimize geliyorlar. Akşamları birlikte çay içiyoruz, eski fotoğraflara bakıyoruz ve sohbet ediyoruz. Ailem benim en büyük hazinem.',
    listeningTranslationUz:
      'Mening ismim Malika va sizga oilamni tanishtirmoqchiman. Bizning uyimiz tinch mahallada. Otamning ismi Rustam, u bankda ishlaydi. Onamning ismi Nilufar, u juda mazali taomlar pishiradi. Buvim va bobom dam olish kunlari bizning uyimizga kelishadi. Kechqurunlari birga choy ichamiz, eski suratlarga qaraymiz va suhbatlashamiz. Oilam mening eng katta xazinam.',
    listeningQuestion: {
      promptUz: 'Malikaning buvisi va bobosi qachon ularning uyiga kelishadi?',
      options: [
        'Har kuni ertalab',
        'Dam olish kunlari',
        'Oyning oxirida',
        'Faqat bayramlarda',
      ],
      correctIndex: 1,
    },
  },
  'a1-06': {
    dialogue: [
      { speaker: 'Hakan', textTr: 'Alo, Shahnoza, şu an ne yapıyorsun?', textUz: 'Allo, Shahnoza, hozir nima qilyapsan?' },
      { speaker: 'Shahnoza', textTr: 'Selam Hakan! Kütüphanede oturuyorum ve Türkçe çalışıyorum.', textUz: 'Salom Hakan! Kutubxonada oʻtiribman va turk tili oʻrganyapman.' },
      { speaker: 'Hakan', textTr: 'Yeni kelimeleri mi ezberliyorsun?', textUz: 'Yangi soʻzlarni yodlayapsanmi?' },
      { speaker: 'Shahnoza', textTr: 'Evet, hem kelimeleri yazıyorum hem de diyalogları dinliyorum.', textUz: 'Ha, ham soʻzlarni yozyapman, ham dialoglarni tinglayapman.' },
      { speaker: 'Hakan', textTr: 'Ben de şimdi parkta yürüyorum. Birazdan kafeye gidiyorum.', textUz: 'Men ham hozir bogʻda sayr qilyapman. Birozdan keyin kafega boryapman.' },
      { speaker: 'Shahnoza', textTr: 'Bir saat sonra benim dersim bitiyor. Ben de geliyorum!', textUz: 'Bir soatdan keyin darsim tugaydi. Men ham boraman!' },
      { speaker: 'Hakan', textTr: 'Harika, o zaman orada bekliyorum. Kolay gelsin!', textUz: 'Ajoyib, unda oʻsha yerda kutaman. Horma!' },
    ],
    listeningScriptTr:
      'Bugün pazar ve evde herkes başka bir iş yapıyor. Annem mutfakta kahvaltı hazırlıyor ve taze çay demliyor. Babam balkonda gazete okuyor ve kahvesini içiyor. Kardeşim odasında müzik dinliyor, ama ders çalışmıyor. Ben ise bilgisayarda arkadaşlarıma mesaj yazıyorum ve yarınki ders için notlarımı düzenliyorum. Dışarıda hafif yağmur yağıyor ama evimiz çok sıcak.',
    listeningTranslationUz:
      'Bugun yakshanba va uyda hamma boshqa ish bilan band. Onam oshxonada nonushta tayyorlayapti va yangi choy damlayapti. Otam balkonda gazeta oʻqiyapti va qahvasini ichyapti. Ukam xonasida musiqa tinglayapti, lekin dars qilmayapti. Men esa kompyuterda doʻstlarimga xabar yozyapman va ertangi dars uchun yozuvlarimni tartibga keltiryapman. Tashqarida mayin yomgʻir yogʻyapti, lekin uyimiz juda iliq.',
    listeningQuestion: {
      promptUz: 'Audio matnga koʻra, hikoya qiluvchining ukasi hozir nima qilyapti?',
      options: [
        'Balkonda gazeta oʻqiyapti',
        'Xonasida musiqa tinglayapti',
        'Oshxonada choy damlayapti',
        'Ertangi darsga tayyorlanyapti',
      ],
      correctIndex: 1,
    },
  },
  'a1-07': {
    dialogue: [
      { speaker: 'Oğuz', textTr: 'Pardon, bu mahallede eczane var mı?', textUz: 'Kechirasiz, bu mahallada dorixona bormi?' },
      { speaker: 'Diyora', textTr: 'Evet, marketin yanında büyük bir eczane var.', textUz: 'Ha, doʻkonning yonida katta dorixona bor.' },
      { speaker: 'Oğuz', textTr: 'Peki, burada bankamatik de var mı?', textUz: 'Xoʻsh, bu yerda bankomat ham bormi?' },
      { speaker: 'Diyora', textTr: 'Hayır, bu sokakta bankamatik yok, ama metro istasyonunda var.', textUz: 'Yoʻq, bu koʻchada bankomat yoʻq, lekin metro bekatida bor.' },
      { speaker: 'Oğuz', textTr: 'Metro istasyonu uzak mı?', textUz: 'Metro bekati uzoqmi?' },
      { speaker: 'Diyora', textTr: 'Hayır, çok yakın. Caminin karşısında, beş dakika mesafede.', textUz: 'Yoʻq, juda yaqin. Masjidning roʻparasida, besh daqiqalik masofada.' },
      { speaker: 'Oğuz', textTr: 'Çok sağ olun, iyi akşamlar!', textUz: 'Katta rahmat, xayrli kech!' },
    ],
    listeningScriptTr:
      'Merhaba, ben yeni dairemi anlatmak istiyorum. Evimiz beşinci katta ve asansör var. Salonda büyük bir koltuk, bir televizyon ve ahşap bir masa var. Mutfakta buzdolabı ve fırın var ama bulaşık makinesi yok. Yatak odasında geniş bir dolap ve iki lamba bulunuyor. Balkonda ise çok güzel çiçekler var. Evimiz sokak gürültüsünden uzak, bu yüzden içeride her zaman huzur var.',
    listeningTranslationUz:
      'Salom, men yangi kvartiramni tasvirlab bermoqchiman. Uyimiz beshinchi qavatda va lift bor. Mehmonxonada katta divan, televizor va yogʻoch stol bor. Oshxonada muzlatkich va pech bor, lekin idish yuvish mashinasi yoʻq. Yotoqxonada keng shkaf va ikkita chiroq joylashgan. Balkonda esa juda chiroyli gullar bor. Uyimiz koʻcha shovqinidan uzoqda, shuning uchun ichkarida doim osoyishtalik bor.',
    listeningQuestion: {
      promptUz: 'Kvartiraning oshxonasida nima YOʻQ?',
      options: [
        'Muzlatkich',
        'Pech',
        'Idish yuvish mashinasi',
        'Chiroq',
      ],
      correctIndex: 2,
    },
  },
  'a1-08': {
    dialogue: [
      { speaker: 'Deniz', textTr: 'Sabahları evden saat kaçta çıkıyorsun?', textUz: 'Ertalablari uydan soat nechada chiqasan?' },
      { speaker: 'Umid', textTr: 'Sekizde evden çıkıyorum ve otobüsle okula gidiyorum.', textUz: 'Sakkizda uydan chiqaman va avtobusda maktabga boraman.' },
      { speaker: 'Deniz', textTr: 'Okuldan sonra nereye gidiyorsun?', textUz: 'Maktabdan keyin qayerga borasan?' },
      { speaker: 'Umid', textTr: 'Salı ve perşembe günleri spor salonuna gidiyorum.', textUz: 'Seshanba va payshanba kunlari sport zaliga boraman.' },
      { speaker: 'Deniz', textTr: 'Hafta sonu İstanbul’dan başka şehre gidecek misin?', textUz: 'Dam olish kuni Istanbuldan boshqa shaharga borasanmi?' },
      { speaker: 'Umid', textTr: 'Evet, cuma akşamı Bursa’ya gidiyorum, pazar günü dönüyorum.', textUz: 'Ha, juma kechqurun Bursaga boryapman, yakshanba kuni qaytaman.' },
      { speaker: 'Deniz', textTr: 'Sana iyi yolculuklar! Bana da fotoğraf gönder.', textUz: 'Oq yoʻl! Menga ham surat yubor.' },
    ],
    listeningScriptTr:
      'Her hafta yoğun ama güzel bir programım var. Pazartesi sabahı işten sonra kursa gidiyorum. Çarşamba günü kütüphaneden yeni kitaplar alıyorum ve doğrudan eve dönüyorum. Cuma günü arkadaşlarımla kafeye uğruyoruz ve biraz sohbet ediyoruz. Cumartesi günü ise deniz kenarına iniyoruz. Denizden gelen serin rüzgâr bize çok iyi geliyor. Pazar akşamı yeni haftaya hazırlanıyorum.',
    listeningTranslationUz:
      'Har hafta band, lekin chiroyli dasturim bor. Dushanba kuni ishdan keyin kursga boraman. Chorshanba kuni kutubxonadan yangi kitoblar olaman va toʻgʻri uyga qaytaman. Juma kuni doʻstlarim bilan kafega kiramiz va biroz suhbatlashamiz. Shanba kuni esa dengiz boʻyiga tushamiz. Dengizdan esayotgan salqin shabada bizga juda yoqadi. Yakshanba kechqurun yangi haftaga tayyorlanaman.',
    listeningQuestion: {
      promptUz: 'Qahramon chorshanba kuni qayerdan yangi kitoblar oladi?',
      options: [
        'Doʻkondan',
        'Kutubxonadan',
        'Kursdan',
        'Doʻstidan',
      ],
      correctIndex: 1,
    },
  },
  'a1-09': {
    dialogue: [
      { speaker: 'Buse', textTr: 'En çok hangi mevsimi seviyorsun?', textUz: 'Eng koʻp qaysi faslni yaxshi koʻrasan?' },
      { speaker: 'Kamol', textTr: 'Ben ilkbaharı seviyorum. Nisan ve mayıs ayları çok güzel oluyor.', textUz: 'Men bahorni yaxshi koʻraman. Aprel va may oylari juda chiroyli boʻladi.' },
      { speaker: 'Buse', textTr: 'Doğum günün hangi ayda?', textUz: 'Tugʻilgan kuning qaysi oyda?' },
      { speaker: 'Kamol', textTr: 'Ekim ayında, yani sonbaharda. Senin doğum günün ne zaman?', textUz: 'Oktabr oyida, yaʼni kuzda. Sening tugʻilgan kuning qachon?' },
      { speaker: 'Buse', textTr: 'Benimki temmuzda, yaz ortasında! Hava çok sıcak oluyor.', textUz: 'Meniki iyulda, yozning oʻrtasida! Havo juda issiq boʻladi.' },
      { speaker: 'Kamol', textTr: 'Kışın buralarda kar yağıyor mu?', textUz: 'Qishda bu yerlarda qor yogʻadimi?' },
      { speaker: 'Buse', textTr: 'Bazen ocak ve şubat aylarında yağıyor. Çocuklar çok seviniyor.', textUz: 'Baʼzan yanvar va fevral oylarida yogʻadi. Bolalar juda xursand boʻlishadi.' },
    ],
    listeningScriptTr:
      'Türkiye’de dört mevsim çok belirgin yaşanır. İlkbahar mart ayında başlar; ağaçlar çiçek açar ve parklar yeşillenir. Yaz ayları haziran, temmuz ve ağustostur. Bu mevsimde insanlar tatile çıkar ve denize girer. Sonbahar eylül, ekim ve kasım aylarıdır; yapraklar sararır ve yağmurlar artar. Kışın ise aralık, ocak ve şubat aylarında hava soğur, yüksek şehirlerde kar yağar.',
    listeningTranslationUz:
      'Turkiyada toʻrt fasl juda aniq seziladi. Bahor mart oyida boshlanadi; daraxtlar gullaydi va bogʻlar yashnaydi. Yoz oylari iyun, iyul va avgustdir. Bu faslda odamlar taʼtilga chiqadi va dengizda choʻmiladi. Kuz sentabr, oktabr va noyabr oylaridir; barglar sargʻayadi va yomgʻirlar koʻpayadi. Qishda esa dekabr, yanvar va fevral oylarida havo soviydi, baland shaharlarda qor yogʻadi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, qaysi oylarda barglar sargʻayadi va yomgʻirlar koʻpayadi?',
      options: [
        'Mart, aprel, may',
        'Iyun, iyul, avgust',
        'Sentabr, oktabr, noyabr',
        'Dekabr, yanvar, fevral',
      ],
      correctIndex: 2,
    },
  },
  'a1-10': {
    dialogue: [
      { speaker: 'Satıcı', textTr: 'Hoş geldiniz! Size nasıl yardımcı olabilirim?', textUz: 'Xush kelibsiz! Sizga qanday yordam bera olaman?' },
      { speaker: 'Zulayho', textTr: 'Hoş bulduk! Bir kilo elma ve yarım kilo domates almak istiyorum.', textUz: 'Xush koʻrdik! Bir kilo olma va yarim kilo pomidor olmoqchiman.' },
      { speaker: 'Satıcı', textTr: 'Buyurun, taze elmalarımız var. Başka bir şey ister misiniz?', textUz: 'Marhamat, yangi olmalarimiz bor. Yana biror narsa xohlaysizmi?' },
      { speaker: 'Zulayho', textTr: 'Evet, bir paket süt ve iki ekmek de lütfen. Toplam ne kadar?', textUz: 'Ha, bir quti sut va ikkita non ham iltimos. Hammasi qancha boʻladi?' },
      { speaker: 'Satıcı', textTr: 'Hepsi toplam yüz yirmi beş lira ediyor.', textUz: 'Hammasi bir yuz yigirma besh lira boʻladi.' },
      { speaker: 'Zulayho', textTr: 'Kartla ödeyebilir miyim?', textUz: 'Karta bilan toʻlasam boʻladimi?' },
      { speaker: 'Satıcı', textTr: 'Tabii ki, buyurun pos cihazı. Afiyet olsun, iyi günler!', textUz: 'Albatta, marhamat terminal. Yoqimli ishtaha, xayrli kun!' },
    ],
    listeningScriptTr:
      'Her cumartesi sabahı erken kalkıyorum ve mahalle pazarına gidiyorum. Pazarda sebze ve meyveler süpermarkete göre daha taze ve ucuz oluyor. Önce kahvaltı için peynir, zeytin ve yumurta alıyorum. Sonra bir kilo portakal, muz ve taze salatalık seçiyorum. Alışverişim bitince eve dönüyorum, güzel bir kahvaltı hazırlıyorum ve günün geri kalanını ailemle geçiriyorum.',
    listeningTranslationUz:
      'Har shanba ertalab barvaqt turaman va mahalla bozoriga boraman. Bozorda sabzavot va mevalar supermarketga qaraganda yangiroq va arzonroq boʻladi. Avval nonushta uchun pishloq, zaytun va tuxum olaman. Keyin bir kilo apelsin, banan va yangi bodring tanlayman. Xaridim tugagach uyga qaytaman, chiroyli nonushta tayyorlayman va kunning qolgan qismini oilam bilan oʻtkazaman.',
    listeningQuestion: {
      promptUz: 'Qahramon nima uchun supermarket oʻrniga mahalla bozoriga boradi?',
      options: [
        'Uyiga juda uzoq boʻlgani uchun',
        'Meva va sabzavotlar yangiroq va arzonroq boʻlgani uchun',
        'Faqat karta bilan toʻlash mumkinligi uchun',
        'Yakshanba kunlari ochiq boʻlgani uchun',
      ],
      correctIndex: 1,
    },
  },
};
