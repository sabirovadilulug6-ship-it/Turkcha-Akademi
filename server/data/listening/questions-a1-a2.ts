import type { ListeningQuestionItem } from '../../../src/types/academy.ts';

export const LISTENING_QUESTIONS_A1_A2: Record<string, ListeningQuestionItem[]> = {
  'a1-01': [
    {
      promptUz: 'Dinleme metninin başında öğretmen kendini kim olarak tanıtıyor?',
      options: ['Dilnoza', 'Madina', 'Ayşe', 'Nigora'],
      correctIndex: 0,
    },
    {
      promptUz: 'Dilnoza nereden geliyor?',
      options: ['Taşkent’ten', 'Ankara’dan', 'İstanbul’dan', 'Semerkant’tan'],
      correctIndex: 2,
    },
    {
      promptUz: 'Sınıftaki öğrenciler Aziz ve Madina nereli?',
      options: [
        'Aziz Ankara’dan, Madina İstanbul’dan',
        'Aziz Taşkent’ten, Madina Semerkant’tan',
        'Aziz Semerkant’tan, Madina Taşkent’ten',
        'İkisi de aynı şehirden geliyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda ders bittiğinde ne diyorlar?',
      options: [
        '“Günaydın, iyi dersler!”',
        '“Nasılsınız, iyi misiniz?”',
        '“Çok teşekkür ederim!”',
        '“Hoşça kalın, görüşürüz!”',
      ],
      correctIndex: 3,
    },
  ],
  'a1-02': [
    {
      promptUz: 'Metnin başında sınıf nasıl tarif ediliyor?',
      options: [
        'Ufak ve karanlık bir yer',
        'Geniş ve güneşli bir oda',
        'Eski ve soğuk bir salon',
        'Dar ve gürültülü bir yer',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Duvarda neler asılı?',
      options: [
        'Büyük saat ve televizyon',
        'Kalın kitaplar ve sözlük',
        'Ülke haritaları ve resimler',
        'Renkli çiçekler ve lambalar',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Anlatıcının masasında kaç kitap ve ne renk kalemler var?',
      options: [
        'Dört kitap, bir defter ve kırmızı kalem',
        'İki kitap, bir silgi ve mavi kalem',
        'Üç defter, bir kitap ve yeşil kalem',
        'Bir sözlük, bir defter ve siyah kalem',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda bahçede neler olduğu söyleniyor?',
      options: [
        'Otobüsler ve park etmiş araçlar',
        'Ahşap masalar ve yeni sandalyeler',
        'Sadece öğrenciler ve öğretmenler',
        'Çiçekler, uzun ağaçlar ve kediler',
      ],
      correctIndex: 3,
    },
  ],
  'a1-03': [
    {
      promptUz: 'Jasur kaç yaşında ve hangi fakültede okuyor?',
      options: [
        '20 yaşında, mühendislik bölümünde',
        '22 yaşında, tıp fakültesinde',
        '25 yaşında, hukuk bölümünde',
        '19 yaşında, filoloji bölümünde',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Jasur’un annesi ve babası ne iş yapıyor?',
      options: [
        'Annesi doktor, babası mühendis',
        'Annesi hemşire, babası öğretmen',
        'Annesi eğitimci, babası mimar',
        'Her ikisi de aynı meslekte mimar',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'En iyi arkadaşı Emrah nasıl bir insan?',
      options: [
        'Neşeli ve destekleyici',
        'Ciddi ve oldukça sessiz',
        'Sert ve çok aceleci',
        'Yorgun ve biraz üzgün',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda hafta sonları kendilerini nasıl hissettikleri söyleniyor?',
      options: [
        'Gün boyu oldukça yorgun',
        'Evde oturup biraz sıkılmış',
        'Dışarı hiç çıkmak istemeyen',
        'Dinç ve enerji dolu',
      ],
      correctIndex: 3,
    },
  ],
  'a1-04': [
    {
      promptUz: 'Ankara hızlı treni saat kaçta ve hangi perondan hareket ediyor?',
      options: [
        '14.30’da, birinci perondan',
        '18.45’te, ikinci perondan',
        '10.30’da, üçüncü perondan',
        '14.15’te, dördüncü perondan',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Bilet fiyatı ne kadar?',
      options: ['150 lira', '200 lira', '250 lira', '350 lira'],
      correctIndex: 2,
    },
    {
      promptUz: 'Yolculuk ne kadar sürüyor ve tren Ankara’ya saat kaçta varıyor?',
      options: [
        '3 saat sürerek 17.30’da ulaşıyor',
        '4 saat 15 dakika sonra 18.45’te varıyor',
        '5 saat sürerek 19.30’da ulaşıyor',
        '2 saat 30 dakika sonra 17.00’de varıyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Anonsun sonunda yolculardan kalkıştan en az kaç dakika önce peronda olmaları isteniyor?',
      options: ['5 dakika önce', '20 dakika önce', '30 dakika önce', '10 dakika önce'],
      correctIndex: 3,
    },
  ],
  'a1-05': [
    {
      promptUz: 'Malika’nın ailesinin evi nerede bulunuyor?',
      options: [
        'Gürültülü şehir merkezinde',
        'Huzurlu bir semtte',
        'Deniz kıyısına yakın yerde',
        'Köyün en uzak ucunda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Malika’nın babası Rustam nerede çalışıyor?',
      options: ['Bir okulda', 'Hastanede', 'Bir bankada', 'Markette'],
      correctIndex: 2,
    },
    {
      promptUz: 'Büyükannesi ve büyükbabası onların evine ne zaman geliyor?',
      options: [
        'Cumartesi ve pazar günleri',
        'Hafta içi her gün sabah',
        'Her ayın en son günü',
        'Yalnızca resmî bayramlarda',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Akşamları aile bireyleri birlikte ne yapıyor?',
      options: [
        'Film izleyip dışarıda yürüyüş yapıyor',
        'Çevredeki büyük pazara alışverişe gidiyor',
        'Oturup birlikte ders ve ödev çalışıyor',
        'Çay eşliğinde albüme bakıp konuşuyor',
      ],
      correctIndex: 3,
    },
  ],
  'a1-06': [
    {
      promptUz: 'Annesi mutfakta ne yapıyor?',
      options: [
        'Günlük gazeteyi okuyor',
        'Kahvaltı ve çay yapıyor',
        'Radyodan müzik dinliyor',
        'Arkadaşına mesaj yazıyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Babası nerede oturup ne yapıyor?',
      options: [
        'Salonda sessizce televizyon izliyor',
        'Mutfakta ailesine yemek pişiriyor',
        'Balkonda kahve içip gazete okuyor',
        'Evden çıkıp yakındaki parkta yürüyor',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Anlatıcının kardeşi şu an neyle meşgul?',
      options: [
        'Kendi odasında şarkı dinliyor',
        'Masasında yeni ders çalışıyor',
        'Mutfakta sıcak çay demliyor',
        'Yatağında hâlâ derin uyuyor',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda dışarıdaki hava nasıl tarif ediliyor?',
      options: [
        'Sokakta yoğun kar yağıyor',
        'Güneşli ve oldukça sıcak',
        'Kuvvetli bir rüzgâr esiyor',
        'Dışarıda ince yağmur çiseliyor',
      ],
      correctIndex: 3,
    },
  ],
  'a1-07': [
    {
      promptUz: 'Yeni daire kaçıncı katta bulunuyor?',
      options: ['İkinci katta', 'Üçüncü katta', 'Beşinci katta', 'Birinci katta'],
      correctIndex: 2,
    },
    {
      promptUz: 'Salonda hangi eşyalar var?',
      options: [
        'Geniş kanepe, ekran ve tahta masa',
        'Büyük buzdolabı ve elektrikli fırın',
        'Geniş bir gardırop ve iki lamba',
        'Yeni bilgisayar ve ahşap kitaplık',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Mutfakta ne YOK?',
      options: ['Buzdolabı', 'Bulaşık makinesi', 'Elektrikli fırın', 'Yemek masası'],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda evin en güzel özelliği olarak ne söyleniyor?',
      options: [
        'Metro istasyonunun hemen yanında olması',
        'Mahalle pazarına yürüme mesafesinde olması',
        'Apartmanın en alt katında bulunması',
        'Dışarıdaki sesten uzak, sakin olması',
      ],
      correctIndex: 3,
    },
  ],
  'a1-08': [
    {
      promptUz: 'Anlatıcı pazartesi günü işten sonra nereye gidiyor?',
      options: ['Kütüphaneye', 'Kursa', 'Kafeye', 'Sahile'],
      correctIndex: 1,
    },
    {
      promptUz: 'Çarşamba günü nereden yeni kitaplar alıyor?',
      options: ['Mağazadan', 'Arkadaşından', 'Kütüphaneden', 'Kurstan'],
      correctIndex: 2,
    },
    {
      promptUz: 'Cuma günü kiminle kafeye uğruyor?',
      options: ['Dostlarıyla', 'Ailesiyle', 'İş arkadaşlarıyla', 'Tek başına'],
      correctIndex: 0,
    },
    {
      promptUz: 'Cumartesi günü anlatıcıya ne çok iyi geliyor?',
      options: [
        'Büyük pazarda alışveriş yapmak',
        'Evde yeni bir film izlemek',
        'Öğlene kadar evde uyumak',
        'Sahildeki ferahlatıcı esinti',
      ],
      correctIndex: 3,
    },
  ],
  'a1-09': [
    {
      promptUz: 'İlkbahar hangi ayda başlar?',
      options: ['Şubatta', 'Martta', 'Nisanda', 'Mayısta'],
      correctIndex: 1,
    },
    {
      promptUz: 'Yaz aylarında insanlar ne yapar?',
      options: [
        'Dinlenmeye gider ve yüzer',
        'Bahçede kar topu oynar',
        'Evde sıcak çay demler',
        'Tarladan meyve toplar',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Hangi aylarda yapraklar sararır ve yağmurlar artar?',
      options: [
        'Mart, nisan, mayıs',
        'Haziran, temmuz, ağustos',
        'Eylül, ekim, kasım',
        'Aralık, ocak, şubat',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Dinleme metninin sonunda kışın nerelerde kar yağdığı söyleniyor?',
      options: [
        'Deniz kıyısındaki yerlerde',
        'Yalnızca İstanbul içinde',
        'Ülkenin her bir şehrinde',
        'Rakımı yüksek kentlerde',
      ],
      correctIndex: 3,
    },
  ],
  'a1-10': [
    {
      promptUz: 'Anlatıcı her cumartesi sabahı nereye gidiyor?',
      options: ['Büyük süpermarkete', 'Semtin açık pazarına', 'Yakındaki bir kafeye', 'Evin önündeki parka'],
      correctIndex: 1,
    },
    {
      promptUz: 'Neden süpermarket yerine pazarı tercih ediyor?',
      options: [
        'Kendi evine daha yakın olduğu için',
        'Banka kartıyla ödeme kolay olduğu için',
        'Ürünler daha diri ve ekonomik olduğu için',
        'Gece geç saatlere kadar açık olduğu için',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Kahvaltı için önce neler satın alıyor?',
      options: [
        'Peynir, zeytin ve yumurta',
        'Taze portakal ve tatlı muz',
        'Sıcak ekmek ve günlük süt',
        'Kırmızı domates ve salatalık',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Alışverişi bitince günün geri kalanını nasıl geçiriyor?',
      options: [
        'Sessiz kütüphanede ders çalışarak',
        'Yakındaki spor salonuna giderek',
        'Arkadaşıyla sinemaya uğrayarak',
        'Evde yakınlarıyla vakit geçirerek',
      ],
      correctIndex: 3,
    },
  ],
  'a2-01': [
    {
      promptUz: 'Cumartesi sabahı gezginler nereye doğru yola çıktılar?',
      options: ['Antalya’ya', 'Sapanca’ya', 'Ankara’ya', 'Bursa’ya'],
      correctIndex: 1,
    },
    {
      promptUz: 'Göl kenarında neler yaptılar?',
      options: [
        'Soğuk deniz suyunda yüzdüler',
        'Bisiklet kiralayıp tur attılar',
        'Yürüyüş yapıp fotoğraf çektiler',
        'Bankta oturup kitap okudular',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Öğle yemeğinde ne yediler?',
      options: ['Günlük taze balık', 'Sıcak çorba ve ekmek', 'Izgara kebap ve pilav', 'Ev mantısı ve çay'],
      correctIndex: 0,
    },
    {
      promptUz: 'Akşamüstü hava nasıl değişti?',
      options: [
        'Etrafta yoğun kar yağışı başladı',
        'Birden kuvvetli bir rüzgâr çıktı',
        'Hava öğleden sonra çok ısındı',
        'Yağış başladı ama görüntü güzeldi',
      ],
      correctIndex: 3,
    },
  ],
  'a2-02': [
    {
      promptUz: 'Gelecek ay anlatıcının hayatında nasıl bir dönem başlayacak?',
      options: [
        'Yeni bir ilkokulda eğitime başlayacak',
        'Okulu bitirip bir firmada eğitim alacak',
        'Kendi adına yeni bir ev satın alacak',
        'İş için başka bir ülkeye yerleşecek',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'İlk hafta ofiste ne yapacak?',
      options: [
        'Tek başına yeni bir proje başlatacak',
        'Üniversitede son sınava girecek',
        'Ortama ısınıp ekiple kaynaşacak',
        'Hafta boyu deniz tatiline çıkacak',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Akşamları hangi kursa katılacak?',
      options: [
        'İnternetten yabancı dil dersine',
        'Merkezdeki Türkçe dersine',
        'Hafta sonu yazılım eğitimine',
        'Şehirdeki yeni müzik dersine',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda anlatıcı bu yıl hakkında ne düşünüyor?',
      options: [
        'Çok ağır ve sıkıcı geçeceğini',
        'Biraz endişeli ve zor olacağını',
        'Hiç anlamadan çabuk biteceğini',
        'Dolu dolu ve iz bırakacak olacağını',
      ],
      correctIndex: 3,
    },
  ],
  'a2-03': [
    {
      promptUz: 'Kadıköy’deki küçük restoran ne zaman dolup taşıyor?',
      options: ['Erken sabah saatinde', 'Hafta içi her öğlen', 'Gece yarısı geç saatte', 'Yalnızca pazar günü'],
      correctIndex: 1,
    },
    {
      promptUz: 'Müşteriler en çok hangi yemekleri beğeniyor?',
      options: [
        'Izgara kebap ve sıcak pilav',
        'Taze balık ve mevsim salatası',
        'El açması mantı ve çorba',
        'Fırın tavuk ve soslu makarna',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Tatlı olarak neler sipariş ediliyor?',
      options: ['Sütlaç ve baklava', 'Pasta ve dondurma', 'Kek ve ev reçeli', 'Meyve ve çikolata'],
      correctIndex: 0,
    },
    {
      promptUz: 'Akşamları garsonlar misafirlere ne ikram ediyor?',
      options: ['Bardakta soğuk ayran', 'Sade Türk kahvesi', 'Taze sıkılmış meyve suyu', 'Yeni demli sıcak çay'],
      correctIndex: 3,
    },
  ],
  'a2-04': [
    {
      promptUz: 'Dün gece anlatıcı uyurken dışarıda ne olmuş?',
      options: ['Yoğun bir kar yağmış', 'Sert fırtına kopmuş', 'Ilık bir rüzgâr esmiş', 'Kısa bir deprem olmuş'],
      correctIndex: 1,
    },
    {
      promptUz: 'Komşusunun söylediğine göre elektrikler kaç saat kesilmiş?',
      options: ['Bir saat', 'Üç saat', 'İki saat', 'Yarım saat'],
      correctIndex: 2,
    },
    {
      promptUz: 'Anlatıcı neden annesinin sabahki aramasını duymamış?',
      options: [
        'Cihazının pili tükenmiş',
        'Telefonunu sokakta kaybetmiş',
        'Sabah erken evde değilmiş',
        'O sırada önemli dersteymiş',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda bugünkü havanın nasıl olduğu söyleniyor?',
      options: [
        'Dışarıda hâlâ yağmur yağıyor',
        'Hava düne göre çok soğumuş',
        'Şehre yoğun bir sis çökmüş',
        'Gökyüzü açılıp güneş parlamış',
      ],
      correctIndex: 3,
    },
  ],
  'a2-05': [
    {
      promptUz: 'Türkiye’nin en kalabalık şehri ve yüzölçümü daha büyük olan şehri hangileridir?',
      options: [
        'En kalabalık Ankara, daha geniş İzmir',
        'En kalabalık İstanbul, en geniş Konya',
        'En kalabalık Konya, daha geniş İstanbul',
        'İki özellikte de öne çıkan Antalya',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kışın Türkiye’nin en soğuk şehirlerinden biri olarak hangi şehir anılmıştır?',
      options: ['Antalya', 'İzmir', 'Erzurum', 'Bursa'],
      correctIndex: 2,
    },
    {
      promptUz: 'Metro neden otobüsten daha hızlıdır?',
      options: [
        'Yer altı hattı trafikte beklemez',
        'Bilet fiyatı çok daha ucuzdur',
        'Yol üzerindeki durak sayısı azdır',
        'Hafta sonu gece de kesintisiz çalışır',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda öğrenciler için evde çalışmaktan daha verimli yer neresi deniyor?',
      options: ['Yakın kafe', 'Yeşil park', 'Büyük mağaza', 'Okuma salonu'],
      correctIndex: 3,
    },
  ],
  'a2-06': [
    {
      promptUz: 'Ders başında öğrencilerden telefonlarını ne yapmaları isteniyor?',
      options: [
        'Çantalarından hemen çıkarmaları',
        'Sesini kısıp titreşime almaları',
        'Masada öğretmene teslim etmeleri',
        'Tamamen kapatıp dışarı koymaları',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Arkadaşınız konuşurken nasıl davranmak gerekir?',
      options: [
        'Araya girip hemen soru sormak',
        'Kendi defterine yeni notlar yazmak',
        'Bekleyip sonuna dek saygıyla dinlemek',
        'Hızlıca başka bir konuya geçmek',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Ders bitince masayı nasıl bırakmak gerekir?',
      options: ['Düzenli ve tertemiz', 'Açık ve dağınık hâlde', 'Kitaplarla tamamen dolu', 'Karışık ve toplansız'],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda öğrencilerden kaçıncı sayfadaki diyaloğu okumaları isteniyor?',
      options: ['5. sayfa', '10. sayfa', '15. sayfa', '12. sayfa'],
      correctIndex: 3,
    },
  ],
  'a2-07': [
    {
      promptUz: 'Her gün en az ne kadar su içmek ve ne kadar yürüyüş yapmak tavsiye ediliyor?',
      options: [
        '1 litre su ve 15 dakika yürüyüş',
        '2 litre su ve yarım saat yürüyüş',
        '3 litre su ve 10 dakika yürüyüş',
        '2 litre su ve 60 dakika yürüyüş',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kış aylarında bağışıklığımızı ne güçlendirir?',
      options: [
        'Günde çok fazla kahve tüketmek',
        'Gece geç saatlere dek uyanık kalmak',
        'Bol C vitaminli taze gıdalar yemek',
        'Sabahları çok soğuk su içmek',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Kendimizi yorgun hissediyorsak ne yapmamalıyız?',
      options: [
        'Gece geç saate dek ekrana bakmamalıyız',
        'Dışarı çıkıp kısa yürüyüş yapmamalıyız',
        'Gün içinde taze meyve yememeliyiz',
        'Vücudumuz için yeterli su içmemeliyiz',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda yorgunluk için ayrıca neyin önemli olduğu söyleniyor?',
      options: ['Uzun televizyon izlemek', 'Akşamları bol tatlı yemek', 'Gündüz daha çok çalışmak', 'İhtiyaç kadar dinlenip uyumak'],
      correctIndex: 3,
    },
  ],
  'a2-08': [
    {
      promptUz: 'Metnin başında çay kültürü nasıl tanımlanıyor?',
      options: [
        'Sadece bayramlarda yaşanan bir gelenek',
        'Gündelik yaşamın ayrılmaz bir unsuru',
        'Yalnızca kışın görülen bir alışkanlık',
        'Gençler arasında yeni çıkan bir moda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Türk çayı genellikle nasıl bir bardakta servis edilir?',
      options: [
        'Büyük porselen bir fincanda',
        'Tek kullanımlık plastik kapta',
        'Beli ince cam bir bardakta',
        'Kapaklı küçük cam kavanozda',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Misafir geldiğinde birçok insan hemen ne yapar?',
      options: [
        'Hemen sıcak çay koyar',
        'Türk kahvesi pişirir',
        'Oturma odasını toplar',
        'Hızlıca pazara çıkar',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Aile bireyleri hangi günün sabahı mutlaka aynı masada buluşur?',
      options: ['Pazartesi', 'Cuma', 'Cumartesi', 'Pazar'],
      correctIndex: 3,
    },
  ],
  'a2-09': [
    {
      promptUz: 'Trafik ışıklarından hangi yöne dönmek gerekir?',
      options: ['Sağa doğru', 'Sola doğru', 'Geriye doğru', 'Düz ilerleyip'],
      correctIndex: 1,
    },
    {
      promptUz: 'Tramvay durağı nerede olacak?',
      options: ['Büyük caddenin sonunda', 'Sol taraftaki yeşil parkta', 'Tam karşınızdaki noktada', 'Metro girişinin içinde'],
      correctIndex: 2,
    },
    {
      promptUz: 'Hangi yöne giden tramvaya binmek ve kaç durak sonra inmek gerekir?',
      options: [
        'Bağcılar hattına, dört durak',
        'Kabataş hattına, iki durak',
        'Taksim hattına, üç durak',
        'Kadıköy hattına, beş durak',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda Sultanahmet Meydanı’nda hangi yerlerin yürüme mesafesinde olduğu söyleniyor?',
      options: [
        'Galata Kulesi ile Taksim Meydanı',
        'Topkapı Sarayı ile büyük havalimanı',
        'Kapalı çarşı ile merkez tren garı',
        'İki ünlü mabet ve tarihi sarnıç',
      ],
      correctIndex: 3,
    },
  ],
  'a2-10': [
    {
      promptUz: 'Anlatıcının dedesi kaç yaşında bilgisayar kullanmayı öğrenmiş?',
      options: ['55 yaşında', '60 yaşında', '65 yaşında', '70 yaşında'],
      correctIndex: 2,
    },
    {
      promptUz: 'Dedesi şimdi bilgisayar yardımıyla ne yapabiliyor?',
      options: [
        'Kendi başına program yazabiliyor',
        'Ailesiyle kameralı görüşebiliyor',
        'Kendi yazdığı kitabı basabiliyor',
        'Bilgisayarda müzik besteleyebiliyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kız kardeşi günde kaç dakika pratik yaparak iyi piyano çalabiliyor?',
      options: ['20 dakika', '10 dakika', '45 dakika', '60 dakika'],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda düzenli çalışırsanız neleri başarabileceğiniz söyleniyor?',
      options: [
        'Spor alanında çok hızlı koşabilirsiniz',
        'Sergiler için güzel resim çizebilirsiniz',
        'Sahnede yeni şarkılar söyleyebilirsiniz',
        'Akıcı okuyup doğal iletişim kurarsınız',
      ],
      correctIndex: 3,
    },
  ],
};
