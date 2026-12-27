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
        'İkisi de İstanbul’dan',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda ders bittiğinde ne diyorlar?',
      options: [
        '“Günaydın!”',
        '“Nasılsınız?”',
        '“Hoşça kalın, görüşürüz!”',
        '“Teşekkür ederim!”',
      ],
      correctIndex: 2,
    },
  ],
  'a1-02': [
    {
      promptUz: 'Metnin başında sınıf nasıl tarif ediliyor?',
      options: [
        'Küçük ve karanlık',
        'Büyük ve aydınlık',
        'Eski ve soğuk',
        'Dar ve gürültülü',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Duvarda neler asılı?',
      options: [
        'Saat ve televizyon',
        'Haritalar ve renkli fotoğraflar',
        'Kitaplar ve sözlükler',
        'Çiçekler ve lambalar',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Anlatıcının masasında kaç kitap ve ne renk kalemler var?',
      options: [
        'İki kitap ve mavi kalemler',
        'Dört kitap, bir defter ve kırmızı kalemler',
        'Üç defter ve yeşil kalemler',
        'Bir sözlük ve siyah kalem',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda bahçede neler olduğu söyleniyor?',
      options: [
        'Otobüsler ve arabalar',
        'Güzel çiçekler, yüksek ağaçlar ve sevimli kediler',
        'Masalar ve sandalyeler',
        'Sadece öğrenciler ve öğretmenler',
      ],
      correctIndex: 1,
    },
  ],
  'a1-03': [
    {
      promptUz: 'Jasur kaç yaşında ve hangi fakültede okuyor?',
      options: [
        '20 yaşında, mühendislik fakültesinde',
        '22 yaşında, tıp fakültesinde',
        '25 yaşında, hukuk fakültesinde',
        '19 yaşında, filoloji fakültesinde',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Jasur’un annesi ve babası ne iş yapıyor?',
      options: [
        'Annesi doktor, babası mühendis',
        'Annesi öğretmen, babası mimar',
        'Annesi hemşire, babası öğretmen',
        'İkisi de mimar',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'En iyi arkadaşı Emrah nasıl bir insan?',
      options: [
        'Ciddi ve sessiz',
        'Komik ve yardımsever',
        'Sert ve aceleci',
        'Yorgun ve üzgün',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda hafta sonları kendilerini nasıl hissettikleri söyleniyor?',
      options: [
        'Çok yorgun',
        'Biraz sıkılmış',
        'Yorgun değil, tam tersine çok enerjik',
        'Evden hiç çıkmayan',
      ],
      correctIndex: 2,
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
        '3 saat sürüp 17.30’da varıyor',
        '4 saat 15 dakika sürüp 18.45’te varıyor',
        '5 saat sürüp 19.30’da varıyor',
        '2 saat 30 dakika sürüp 17.00’de varıyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Anonsun sonunda yolculardan kalkıştan en az kaç dakika önce peronda olmaları isteniyor?',
      options: ['5 dakika önce', '10 dakika önce', '20 dakika önce', '30 dakika önce'],
      correctIndex: 1,
    },
  ],
  'a1-05': [
    {
      promptUz: 'Malika’nın ailesinin evi nerede bulunuyor?',
      options: [
        'Gürültülü bir merkezde',
        'Sakin bir mahallede',
        'Deniz kenarında',
        'Köyün dışında',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Malika’nın babası Rustam nerede çalışıyor?',
      options: ['Okulda', 'Hastanede', 'Bankada', 'Markette'],
      correctIndex: 2,
    },
    {
      promptUz: 'Büyükannesi ve büyükbabası onların evine ne zaman geliyor?',
      options: [
        'Her gün sabah',
        'Hafta sonları',
        'Ayın sonunda',
        'Sadece bayramlarda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Akşamları aile bireyleri birlikte ne yapıyor?',
      options: [
        'Film izliyor ve yürüyüş yapıyor',
        'Çay içiyor, eski fotoğraflara bakıyor ve sohbet ediyor',
        'Pazara gidiyor',
        'Ders çalışıyor',
      ],
      correctIndex: 1,
    },
  ],
  'a1-06': [
    {
      promptUz: 'Annesi mutfakta ne yapıyor?',
      options: [
        'Gazete okuyor',
        'Kahvaltı hazırlıyor ve taze çay demliyor',
        'Müzik dinliyor',
        'Mesaj yazıyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Babası nerede oturup ne yapıyor?',
      options: [
        'Salonda televizyon izliyor',
        'Balkonda gazete okuyor ve kahvesini içiyor',
        'Mutfakta yemek pişiriyor',
        'Parkta yürüyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Anlatıcının kardeşi şu an neyle meşgul?',
      options: [
        'Ders çalışıyor',
        'Odasında müzik dinliyor',
        'Çay demliyor',
        'Uyuyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda dışarıdaki hava nasıl tarif ediliyor?',
      options: [
        'Kar yağıyor',
        'Çok sıcak',
        'Hafif yağmur yağıyor',
        'Kuvvetli rüzgâr esiyor',
      ],
      correctIndex: 2,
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
        'Büyük bir koltuk, televizyon ve ahşap bir masa',
        'Buzdolabı ve fırın',
        'Geniş bir dolap ve iki lamba',
        'Bilgisayar ve kitaplık',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Mutfakta ne YOK?',
      options: ['Buzdolabı', 'Fırın', 'Bulaşık makinesi', 'Masa'],
      correctIndex: 2,
    },
    {
      promptUz: 'Dinleme metninin sonunda evin en güzel özelliği olarak ne söyleniyor?',
      options: [
        'Metro istasyonunun yanında olması',
        'Sokak gürültüsünden uzak ve her zaman huzurlu olması',
        'Pazara yakın olması',
        'Birinci katta olması',
      ],
      correctIndex: 1,
    },
  ],
  'a1-08': [
    {
      promptUz: 'Anlatıcı pazartesi günü işten sonra nereye gidiyor?',
      options: ['Kütüphaneye', 'Kursa', 'Kafeye', 'Deniz kenarına'],
      correctIndex: 1,
    },
    {
      promptUz: 'Çarşamba günü nereden yeni kitaplar alıyor?',
      options: ['Mağazadan', 'Kütüphaneden', 'Arkadaşından', 'Kurstan'],
      correctIndex: 1,
    },
    {
      promptUz: 'Cuma günü kiminle kafeye uğruyor?',
      options: ['Ailesiyle', 'İş arkadaşlarıyla', 'Arkadaşlarıyla', 'Tek başına'],
      correctIndex: 2,
    },
    {
      promptUz: 'Cumartesi günü anlatıcıya ne çok iyi geliyor?',
      options: [
        'Pazarda alışveriş yapmak',
        'Denizden gelen serin rüzgâr',
        'Film izlemek',
        'Evde uyumak',
      ],
      correctIndex: 1,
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
        'Tatile çıkar ve denize girer',
        'Kar topu oynar',
        'Evde sıcak çay içer',
        'Hasat toplar',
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
        'Deniz kenarında',
        'Yüksek şehirlerde',
        'Sadece İstanbul’da',
        'Her şehirde',
      ],
      correctIndex: 1,
    },
  ],
  'a1-10': [
    {
      promptUz: 'Anlatıcı her cumartesi sabahı nereye gidiyor?',
      options: ['Süpermarkete', 'Mahalle pazarına', 'Kafeye', 'Parka'],
      correctIndex: 1,
    },
    {
      promptUz: 'Neden süpermarket yerine pazarı tercih ediyor?',
      options: [
        'Evine yakın olduğu için',
        'Meyve ve sebzeler daha taze ve ucuz olduğu için',
        'Kartla ödeme yapılabildiği için',
        'Akşamları açık olduğu için',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kahvaltı için önce neler satın alıyor?',
      options: [
        'Portakal ve muz',
        'Peynir, zeytin ve yumurta',
        'Ekmek ve süt',
        'Domates ve salatalık',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Alışverişi bitince günün geri kalanını nasıl geçiriyor?',
      options: [
        'Kütüphanede ders çalışıyor',
        'Ailesiyle geçiriyor',
        'Spor salonuna gidiyor',
        'Sinemaya gidiyor',
      ],
      correctIndex: 1,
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
        'Denizde yüzdüler',
        'Uzun bir yürüyüş yaptılar, temiz hava aldılar ve fotoğraf çektiler',
        'Bisiklet sürdüler',
        'Kitap okudular',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Öğle yemeğinde ne yediler?',
      options: ['Çorba ve ekmek', 'Taze balık', 'Kebap ve pilav', 'Mantı ve çay'],
      correctIndex: 1,
    },
    {
      promptUz: 'Akşamüstü hava nasıl değişti?',
      options: [
        'Kar yağmaya başladı',
        'Yağmur başladı ama manzara harikaydı',
        'Kuvvetli rüzgâr çıktı',
        'Hava çok ısındı',
      ],
      correctIndex: 1,
    },
  ],
  'a2-02': [
    {
      promptUz: 'Gelecek ay anlatıcının hayatında nasıl bir dönem başlayacak?',
      options: [
        'Okula başlayacak',
        'Üniversiteden mezun olup teknoloji şirketinde staj yapacak',
        'Yeni bir ev satın alacak',
        'Başka bir ülkeye taşınacak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'İlk hafta ofiste ne yapacak?',
      options: [
        'Yeni bir proje başlatacak',
        'Ofise alışacak ve yeni iş arkadaşlarıyla tanışacak',
        'Sınava girecek',
        'Tatile çıkacak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Akşamları hangi kursa katılacak?',
      options: [
        'Türkçe kursuna',
        'İngilizcesini geliştirmek için çevrimiçi kursa',
        'Yazılım kursuna',
        'Müzik kursuna',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda anlatıcı bu yıl hakkında ne düşünüyor?',
      options: [
        'Çok zor ve sıkıcı geçecek',
        'Çok verimli ve unutulmaz geçecek',
        'Endişeli geçecek',
        'Çabuk bitecek',
      ],
      correctIndex: 1,
    },
  ],
  'a2-03': [
    {
      promptUz: 'Kadıköy’deki küçük restoran ne zaman dolup taşıyor?',
      options: ['Sabah', 'Her gün öğlen', 'Gece', 'Sadece pazar günü'],
      correctIndex: 1,
    },
    {
      promptUz: 'Müşteriler en çok hangi yemekleri beğeniyor?',
      options: [
        'Kebap ve pilav',
        'Ev yapımı mantı ve sıcak mercimek çorbası',
        'Balık ve salata',
        'Tavuk ve makarna',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Tatlı olarak neler sipariş ediliyor?',
      options: ['Pasta ve dondurma', 'Sütlaç ve baklava', 'Kek ve reçel', 'Meyve ve çikolata'],
      correctIndex: 1,
    },
    {
      promptUz: 'Akşamları garsonlar misafirlere ne ikram ediyor?',
      options: ['Soğuk ayran', 'Taze demlenmiş çay', 'Türk kahvesi', 'Meyve suyu'],
      correctIndex: 1,
    },
  ],
  'a2-04': [
    {
      promptUz: 'Dün gece anlatıcı uyurken dışarıda ne olmuş?',
      options: ['Yoğun kar yağmış', 'Kuvvetli bir fırtına çıkmış', 'Sıcak rüzgâr esmiş', 'Deprem olmuş'],
      correctIndex: 1,
    },
    {
      promptUz: 'Komşusunun söylediğine göre elektrikler kaç saat kesilmiş?',
      options: ['Bir saat', 'İki saat', 'Üç saat', 'Yarım saat'],
      correctIndex: 1,
    },
    {
      promptUz: 'Anlatıcı neden annesinin sabahki aramasını duymamış?',
      options: [
        'Telefonunu kaybetmiş',
        'Telefonunun şarjı bitmiş',
        'Evde değilmiş',
        'Dersteymiş',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda bugünkü havanın nasıl olduğu söyleniyor?',
      options: [
        'Hâlâ yağmur yağıyor',
        'Hava yeniden açılmış ve güneş çıkmış',
        'Çok soğumuş',
        'Sis çökmüş',
      ],
      correctIndex: 1,
    },
  ],
  'a2-05': [
    {
      promptUz: 'Türkiye’nin en kalabalık şehri ve yüzölçümü daha büyük olan şehri hangileridir?',
      options: [
        'En kalabalık Ankara, daha büyük İzmir',
        'En kalabalık İstanbul, yüzölçümü daha büyük Konya',
        'En kalabalık Konya, daha büyük İstanbul',
        'İkisi de Antalya',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kışın Türkiye’nin en soğuk şehirlerinden biri olarak hangi şehir anılmıştır?',
      options: ['Antalya', 'Erzurum', 'İzmir', 'Bursa'],
      correctIndex: 1,
    },
    {
      promptUz: 'Metro neden otobüsten daha hızlıdır?',
      options: [
        'Bileti daha ucuz olduğu için',
        'Şehir trafiğine takılmadığı için',
        'Durak sayısı az olduğu için',
        'Gece de çalıştığı için',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda öğrenciler için evde çalışmaktan daha verimli yer neresi deniyor?',
      options: ['Kafe', 'Kütüphane', 'Park', 'Mağaza'],
      correctIndex: 1,
    },
  ],
  'a2-06': [
    {
      promptUz: 'Ders başında öğrencilerden telefonlarını ne yapmaları isteniyor?',
      options: [
        'Çantadan çıkarmaları',
        'Sessize almaları',
        'Öğretmene vermeleri',
        'Kapatmaları',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Arkadaşınız konuşurken nasıl davranmak gerekir?',
      options: [
        'Hemen soru sormak',
        'Sözünü kesmeden dikkatlice dinlemek',
        'Deftere yazı yazmak',
        'Başka konuya geçmek',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Ders bitince masayı nasıl bırakmak gerekir?',
      options: ['Açık', 'Temiz', 'Kitaplarla dolu', 'Dağınık'],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda öğrencilerden kaçıncı sayfadaki diyaloğu okumaları isteniyor?',
      options: ['5. sayfa', '10. sayfa', '12. sayfa', '15. sayfa'],
      correctIndex: 2,
    },
  ],
  'a2-07': [
    {
      promptUz: 'Her gün en az ne kadar su içmek ve ne kadar yürüyüş yapmak tavsiye ediliyor?',
      options: [
        '1 litre su ve 15 dakika yürüyüş',
        '2 litre su ve 30 dakika yürüyüş',
        '3 litre su ve 10 dakika yürüyüş',
        '2 litre su ve 60 dakika yürüyüş',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kış aylarında bağışıklığımızı ne güçlendirir?',
      options: [
        'Çok kahve içmek',
        'C vitamini bakımından zengin meyve ve sebzeler tüketmek',
        'Geç saatlere kadar uyumamak',
        'Soğuk su içmek',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kendimizi yorgun hissediyorsak ne yapmamalıyız?',
      options: [
        'Yürüyüş yapmamalıyız',
        'Geç saatlere kadar bilgisayar başında oturmamalıyız',
        'Meyve yememeliyiz',
        'Su içmemeliyiz',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda yorgunluk için ayrıca neyin önemli olduğu söyleniyor?',
      options: ['Yeterli uyku almak', 'Televizyon izlemek', 'Tatlı yemek', 'Daha çok çalışmak'],
      correctIndex: 0,
    },
  ],
  'a2-08': [
    {
      promptUz: 'Metnin başında çay kültürü nasıl tanımlanıyor?',
      options: [
        'Sadece bayram geleneği',
        'Günlük hayatın vazgeçilmez bir parçası',
        'Sadece kış alışkanlığı',
        'Gençler arasında yeni bir moda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Türk çayı genellikle nasıl bir bardakta servis edilir?',
      options: [
        'Büyük porselen fincanda',
        'İnce belli bardakta',
        'Plastik bardakta',
        'Cam kavanozda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Misafir geldiğinde birçok insan hemen ne yapar?',
      options: [
        'Kahve pişirir',
        'Çay demler',
        'Sofrayı toplar',
        'Pazara çıkar',
      ],
      correctIndex: 1,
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
      options: ['Sağa', 'Sola', 'Geriye', 'Düz'],
      correctIndex: 1,
    },
    {
      promptUz: 'Tramvay durağı nerede olacak?',
      options: ['Caddenin sonunda', 'Tam karşınızda', 'Sol taraftaki parkta', 'Metronun içinde'],
      correctIndex: 1,
    },
    {
      promptUz: 'Hangi yöne giden tramvaya binmek ve kaç durak sonra inmek gerekir?',
      options: [
        'Kabataş yönüne, iki durak',
        'Bağcılar yönüne, dört durak',
        'Taksim yönüne, üç durak',
        'Kadıköy yönüne, beş durak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda Sultanahmet Meydanı’nda hangi yerlerin yürüme mesafesinde olduğu söyleniyor?',
      options: [
        'Galata Kulesi ve Taksim',
        'Ayasofya, Sultanahmet Camii ve Yerebatan Sarnıcı',
        'Topkapı Sarayı ve havalimanı',
        'Çarşı ve tren garı',
      ],
      correctIndex: 1,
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
        'Program yazabiliyor',
        'Torunlarıyla görüntülü konuşabiliyor',
        'Kitap yayımlayabiliyor',
        'Müzik besteleyebiliyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kız kardeşi günde kaç dakika pratik yaparak iyi piyano çalabiliyor?',
      options: ['10 dakika', '20 dakika', '45 dakika', '60 dakika'],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda düzenli çalışırsanız neleri başarabileceğiniz söyleniyor?',
      options: [
        'Hızlı koşabilirsiniz',
        'Türkçe düşünebilir, gazete okuyabilir ve doğal konuşabilirsiniz',
        'Resim çizebilirsiniz',
        'Şarkı söyleyebilirsiniz',
      ],
      correctIndex: 1,
    },
  ],
};
