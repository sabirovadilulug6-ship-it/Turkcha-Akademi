import type { ListeningQuestionItem } from '../../../src/types/academy.ts';

export const LISTENING_QUESTIONS_B1_B2: Record<string, ListeningQuestionItem[]> = {
  'b1-01': [
    {
      promptUz: 'Dinleme metninin başında adayın hazırlık sürecini ne zamana bırakmaması gerektiği söyleniyor?',
      options: [
        'Haftanın son günlerine',
        'Sınavın hemen öncesine',
        'Bir sonraki eğitim yılına',
        'Ders bitimindeki akşama',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Yeni kelimelerin nasıl öğrenilmesi tavsiye ediliyor?',
      options: [
        'Sözlük sırasına göre listeleyip ezberleyerek',
        'Sadece ana dildeki karşılığına bakıp geçerek',
        'Anlamlı cümleler ve metinler içinde görerek',
        'Uyumadan önce sessizce tekrar tekrar okuyarak',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Konuşma pratiğinde aday neyden korkmamalıdır?',
      options: [
        'Yanlış ifade kurmaktan',
        'Süreyi etkili kullanmaktan',
        'Öğretmene soru yöneltmekten',
        'Konuşmaları dikkatle dinlemekten',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Sınav sabahı aday sınava ne zaman ulaşmalıdır?',
      options: [
        'Başlamasına birkaç dakika kala',
        'Belirlenen saatten bir saat geç',
        'Sınav başlamadan on dakika önce',
        'Başlama saatinden otuz dakika önce',
      ],
      correctIndex: 3,
    },
  ],
  'b1-02': [
    {
      promptUz: 'Bir şehirde toplu taşıma gelişirse hangi sorun büyük ölçüde azalır?',
      options: [
        'Bölgedeki işsizlik oranı',
        'Elektrik enerjisi kesintileri',
        'Yollardaki araç yoğunluğu',
        'Yaz aylarındaki su sıkıntısı',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Özel araç yerine metro veya bisiklet kullanılırsa ne olur?',
      options: [
        'Ana caddeler hızla genişler',
        'Vakit tasarrufu sağlanıp çevre korunur',
        'Toplu taşıma biletleri pahalanır',
        'Parkların ve ağaçların sayısı azalır',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Belediyelerin şehir halkı için neleri artırması gerektiği söyleniyor?',
      options: [
        'Büyük ve kapalı alışveriş merkezlerini',
        'Çok katlı yüksek konut projelerini',
        'Ücretli yer altı otopark alanlarını',
        'Park alanlarını ve yaya güzergâhlarını',
      ],
      correctIndex: 3,
    },
    {
      promptUz: 'Dinleme metninin sonunda bu değişikliklerin şehir yaşamını nasıl kılacağı vurgulanıyor?',
      options: [
        'Daha zinde ve huzur veren bir hâle getirir',
        'Herkes için pahalı ve kalabalık bir yere çevirir',
        'Ulaşımı daha zahmetli ve gürültülü yapar',
        'Günlük rutinde hiçbir önemli fark yaratmaz',
      ],
      correctIndex: 0,
    },
  ],
  'b1-03': [
    {
      promptUz: 'Ekip sabah erken toplanıp ne yaptı?',
      options: [
        'Ofiste birlikte öğle yemeği hazırladı',
        'Başka bir semtteki ofise taşındı',
        'Sorumlulukları aralarında bölüştürdü',
        'Dışarıdan gelen bir müşteriyle görüştü',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Öğlene doğru verileri kontrol ederken ne fark ettiler?',
      options: [
        'Ufak bir yanlışlık olduğunu',
        'Listeye yeni müşteri eklendiğini',
        'Hazırlanan dosyanın silindiğini',
        'Ofisteki bilgisayarın bozulduğunu',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Akşam raporu yöneticiye sunduklarında nasıl bir sonuç aldılar?',
      options: [
        'Dosyayı baştan yazmaları söylendi',
        'Oldukça olumlu yorumlarla karşılandılar',
        'Projenin süresiz durdurulduğu bildirildi',
        'Rapor hakkında hiçbir yanıt alamadılar',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonundaki temel mesaj nedir?',
      options: [
        'Görevleri yalnız tamamlamak her zaman hızlıdır',
        'Yapılan hatalar iş hayatında asla affedilmez',
        'Gece geç saatte çalışmak verimi artırır',
        'Ortak emekle en güç işler bile aşılabilir',
      ],
      correctIndex: 3,
    },
  ],
  'b1-04': [
    {
      promptUz: 'Dinleme metninin başında İstanbul nasıl bir şehir olarak tarif ediliyor?',
      options: [
        'Ülkenin yüzölçümü en küçük başkenti',
        'Sadece modern kulelerden oluşan genç kent',
        'Asya ile Avrupa’yı birleştiren köklü kent',
        'Deniz kıyısından oldukça uzak iç şehir',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Boğaz’da vapurla yolculuk yapan turistler neleri aynı anda görebilirler?',
      options: [
        'Tarihî yalılarla modern kuleleri',
        'Issız köylerle geniş çam ormanlarını',
        'Kurak çöllerle yüksek karlı dağları',
        'Sadece eski taş camilerle hanları',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Topkapı Sarayı’nda hangi eserler sergileniyordu?',
      options: [
        'Geçmişten kalan klasik otomobil modelleri',
        'Çini kaplar, eski yazmalar ve kıymetli takılar',
        'Farklı yörelerden dokunmuş eski el halıları',
        'Eski dönemlere ait çeşitli spor malzemeleri',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dinleme metninin sonunda anlatıcı İstanbul hakkında ne söylüyor?',
      options: [
        'Aşırı gürültü yüzünden yaşanmaz olduğunu',
        'Yakın zamanda başka kente taşınacağını',
        'Yalnızca yaz mevsiminde gezilebileceğini',
        'Her anında kendisine taze fikirler verdiğini',
      ],
      correctIndex: 3,
    },
  ],
  'b1-05': [
    {
      promptUz: 'İnternet üzerinden alışveriş yapmak neden pratiktir?',
      options: [
        'Bütün ürünlerin kargosunun bedava olmasından',
        'Evde otururken pek çok seçeneği kıyaslama kolaylığından',
        'Ödemelerin sadece kapıda nakit yapılabilmesinden',
        'Satın alınan ürünlerin teslimatına gerek olmamasından',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Son yıllarda bu nedenle hangi alan hızla büyüdü?',
      options: [
        'Çevrimiçi ticaret sektörü',
        'Geleneksel tarım üretimi',
        'Uluslararası demir yolu ağı',
        'Kâğıda basılı gazete yayını',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Bazı satıcılar nasıl bir risk oluşturabilir?',
      options: [
        'Müşteri sorularını çok kısa sürede yanıtlayabilir',
        'Dönemsel kampanya ve indirim yapmayabilir',
        'Ürünü gönderdiğinde resmi garanti sunabilir',
        'Fotoğraftakinden değişik bir mal gönderebilir',
      ],
      correctIndex: 3,
    },
    {
      promptUz: 'Sipariş vermeden önce ne yapmak büyük önem taşır?',
      options: [
        'Her zaman listedeki en pahalı ürünü almak',
        'Ürünü almak için mağazaya mutlaka şahsen gitmek',
        'Yorumları inceleyip güvenli ödeme seçmek',
        'Alışveriş planını çevredeki insanlardan gizlemek',
      ],
      correctIndex: 2,
    },
  ],
  'b1-06': [
    {
      promptUz: 'Başarılı bir iş görüşmesi için yalnızca ne yeterli değildir?',
      options: [
        'Özenli ve resmî bir kıyafet giymek',
        'Görüşme yerine tam vaktinde varmak',
        'Etkileyici bir başvuru belgesi sunmak',
        'Güncel bir telefon numarası paylaşmak',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Adaydan görüşme ÖNCESİNDE ne beklenir?',
      options: [
        'Alacağı aylık ücreti önceden sorması',
        'Kurumu tanıması ve işin koşullarını araştırması',
        'Gelecekteki ekip arkadaşlarıyla buluşması',
        'Resmî çalışma sözleşmesini hemen imzalaması',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Görüşme sırasında ne güven yaratır?',
      options: [
        'Doğal bakış kurup net ve samimi yanıt vermek',
        'Zaman kazanmak için aşırı hızlı konuşmak',
        'Soruların çoğuna uzun sessizlikle karşılık vermek',
        'Tüm yanıtları önceden yazdığı kâğıttan okumak',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Görüşmenin sonunda işverende olumlu izlenim bırakmak için ne yapmak gerekir?',
      options: [
        'Teşekkür etmeden salondan hızlıca ayrılmak',
        'Eski çalıştığı şirketleri uzun uzun övmek',
        'Yıl içindeki tüm izin günlerini tek tek sormak',
        'Kurum kültürü ve gelişim hakkında soru sormak',
      ],
      correctIndex: 3,
    },
  ],
  'b1-07': [
    {
      promptUz: 'Yeni bir şehre taşındıktan sonra ilk hafta nasıl geçer?',
      options: [
        'Hafifçe zahmetli ve yorucu',
        'Oldukça boş ve çok sıkıcı',
        'Tamamen zahmetsiz ve rahat',
        'Bütün işlerin bittiği hâlde',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Evdeki eşyaları yerleştirmeden ÖNCE ne yapmak gerekir?',
      options: [
        'Yeni komşuları akşam çayına davet etmek',
        'Evin odalarına yeni halılar satın almak',
        'Enerji, su ve ağ hizmetlerini aktif etmek',
        'Kısa süreli bir hafta sonu gezisine çıkmak',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Abonelikleri tamamladıktan sonra neleri keşfedebilirsiniz?',
      options: [
        'Şehrin dışında kurulan büyük fabrikaları',
        'Yakındaki dükkânları, eczaneyi ve durakları',
        'Sadece uzak bölgelerdeki eski okulları',
        'Hafta sonu gezilecek başka uzak illeri',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Birkaç hafta geçtikten sonra insan o şehri nasıl hissetmeye başlar?',
      options: [
        'Kendisine hep uzak duran yabancı bir yer gibi',
        'Kısa süre kalınan geçici bir otel odası gibi',
        'Ulaşımı çok zor olan uzak bir köy gibi',
        'Gerçekten alıştığı kendi yuvası gibi',
      ],
      correctIndex: 3,
    },
  ],
  'b1-08': [
    {
      promptUz: 'Anlatıcı profesörle nerede ve ne zaman tanışmış?',
      options: [
        'Sessiz bir şehir kütüphanesinde çalışırken',
        'İzmir dönüşündeki uçak yolculuğu sırasında',
        'Üniversite bahçesinde derse giderken',
        'Merkez tren garında bilet beklerken',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Yolculuk boyunca ne hakkında konuşmuşlar?',
      options: [
        'Haftalık spor ve futbol karşılaşmaları üzerine',
        'Şehirlerdeki günlük hava değişimleri üzerine',
        'Dillerin geçmişi ve kültürlerarası bağ üzerine',
        'Yurt içi uçak ve tren bilet fiyatları üzerine',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'İki saatlik uçuş nasıl geçmiş?',
      options: [
        'Çok çabuk, neredeyse fark edilmeden',
        'Beklenenden çok daha ağır ve sıkıcı',
        'Derin uyku içinde hiçbir şey duymadan',
        'Uçaktaki sarsıntı yüzünden rahatsız',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda en değerli bilgilerin bazen ne zaman elde edildiği söyleniyor?',
      options: [
        'Yalnızca zor bir sınav salonundayken',
        'Aynı kuralları arka arkaya ezberlerken',
        'Akşam evde televizyon izlerken',
        'Başkalarının anlattıklarına kulak verirken',
      ],
      correctIndex: 3,
    },
  ],
  'b1-09': [
    {
      promptUz: 'Eski mahallelerde komşular akşamları nerede sohbet ederlerdi?',
      options: [
        'Merkezdeki büyük bir kafede',
        'Evlerin girişindeki sokaklarda',
        'Yer altı metro istasyonlarında',
        'Çevrimiçi mesajlaşma odalarında',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Çocuklar tablet yerine mahallede neler oynardı?',
      options: [
        'Bilgisayar ve konsol oyunları',
        'Ev içinde satranç ve dama',
        'Sokakta koşmalı eski oyunlar',
        'Spor kulübünde düzenli tenis',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Bayramlarda tüm sokakta nasıl bir duygu hissedilirdi?',
      options: [
        'Ortak bir samimiyet ve neşe',
        'Kimsenin çıkmadığı soğuk sessizlik',
        'Sık sık yaşanan yüksek tartışma',
        'Değişmeyen monoton ve sıkıcı hava',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Günümüzde şehirler büyüse de insanlar hâlâ neyi özlüyor?',
      options: [
        'Geçmişte kullanılan eski otomobilleri',
        'Akşamları ışıksız kalan sokakları',
        'Çeşmesi olmayan daracık dükkânları',
        'Birbirine içtenlikle sahip çıkan o bağı',
      ],
      correctIndex: 3,
    },
  ],
  'b1-10': [
    {
      promptUz: 'Dinleme metninin başında “Hoş geldiniz, sefa getirdiniz” nasıl bir ifade olarak tanımlanıyor?',
      options: [
        'Sadece resmî törenlerde söylenen kural',
        'Yürekten gelen sıcak bir konukseverlik',
        'Ayrılırken kullanılan kısa bir veda sözü',
        'Alışverişte duyulan ticari bir kalıp',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Konuşmacının fikrine göre, kültürleri anlamanın en iyi yolu nedir?',
      options: [
        'Yalnızca kalın bir sözlüğü baştan sona ezberlemek',
        'Televizyonda yayınlanan güncel haberleri izlemek',
        'Konuksever sofralara katılıp günlük sözleri tanımak',
        'Geçmiş dönemleri anlatan tarihî filmler seyretmek',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Dinleme metninin sonunda hangi iki sıcak günlük ifade örnek veriliyor?',
      options: [
        '“Elinize sağlık” – “Kolay gelsin”',
        '“Günaydın” – “İyi geceler dilerim”',
        '“Affedersiniz” – “Kusura bakmayın”',
        '“Tamam” – “Maalesef mümkün değil”',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Bu sıcak sözler toplum içinde neyi güçlendirmeye devam ediyor?',
      options: [
        'Şirketler arası ekonomik yarışı',
        'Büyük şehirlerdeki toplu ulaşımı',
        'Okullardaki yeni eğitim sistemini',
        'Toplum içi saygı ve yakınlığı',
      ],
      correctIndex: 3,
    },
  ],
  'b2-01': [
    {
      promptUz: 'Şehir yenileme projesi kapsamında hangi bina restore edildi?',
      options: [
        'Merkezdeki eski tren garı',
        'Eski ve köklü kütüphane yapısı',
        'Kent merkezindeki büyük tiyatro',
        'Yeni mahalledeki ilkokul binası',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Çalışmalar sırasında neler korundu ve hangi sistem kuruldu?',
      options: [
        'Ahşap kapılarla büyük bir sinema salonu',
        'Eski kitap raflarıyla geniş bir kafe',
        'Tarihî taş duvarlarla çağdaş dijital arşiv',
        'Bahçe duvarlarıyla açık bir spor sahası',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Tüm okuma salonları kimlerin kolayca erişebileceği şekilde yeniden düzenlendi?',
      options: [
        'Hareket kısıtlılığı olan yurttaşların',
        'Sadece üniversitede okuyan öğrencilerin',
        'Yalnızca akademik makale yazan uzmanların',
        'Şehri ilk kez gezen yabancı turistlerin',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Yenilenen kütüphane ne zaman halkın kullanımına sunulacak?',
      options: [
        'Hafta sonu yaklaşan cuma günü',
        'İçinde bulunduğumuz ayın sonunda',
        'Yaklaşık iki aylık hazırlık sonrası',
        'Gelecek pazartesi yapılacak açılışla',
      ],
      correctIndex: 3,
    },
  ],
  'b2-02': [
    {
      promptUz: 'Büyük bir uluslararası konferansı organize etmek ne gerektirir?',
      options: [
        'Oldukça geniş ve yüksek bir bina',
        'Titiz ve ayrıntılı bir hazırlık',
        'Kısa sürede alınan hızlı bir karar',
        'Bütün işi üstlenen tek bir görevli',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Etkinlikten haftalar önce ses sistemini kimlere kontrol ettirmek gerekir?',
      options: [
        'Katılımcı olarak gelen konuklara',
        'Eşzamanlı çeviri yapacak tercümanlara',
        'Bu alanda yetkin teknik kişilere',
        'Salonda görev alacak öğrencilere',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Konferans günü sunumlar eşzamanlı olarak kaç dile çevrilecek?',
      options: [
        'Toplam üç ayrı dile',
        'Toplam iki ayrı dile',
        'Toplam dört ayrı dile',
        'Toplam beş ayrı dile',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda iyi bir yöneticinin verimliliği nasıl artırdığı söyleniyor?',
      options: [
        'Bütün görevleri kimseye bırakmadan üstlenerek',
        'Çalışanların günlük mesai saatlerini uzatarak',
        'Projeye ayrılan toplam bütçeyi sürekli büyüterek',
        'Sorumluluğu ehil ekip üyelerine devrederek',
      ],
      correctIndex: 3,
    },
  ],
  'b2-03': [
    {
      promptUz: 'Yeni eğitim reformunun ne zaman yürürlüğe gireceği açıklandı?',
      options: [
        'Bir sonraki ilkbahar başında',
        'Gelecek güz döneminde',
        'Kış mevsiminin ortasında',
        'Yaz tatilinin hemen sonunda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Öğretmenler için hangi programlar artırılacak?',
      options: [
        'Katılımı ücretli kısa hafta sonu seminerleri',
        'Yurt dışına düzenlenen kültürel inceleme gezileri',
        'Meslekte ilerlemeyi destekleyen bedelsiz eğitimler',
        'Okullar arasında yapılan yıllık spor turnuvaları',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Kırsal bölgelerdeki okullara ne bağlanacak?',
      options: [
        'Yüksek bantlı internet erişimi',
        'Merkezden gelen yeni otobüs hattı',
        'Her sınıfa geniş ekran televizyon',
        'Köy dışına büyük bir spor stadyumu',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Uygulamanın ilk yılında pilot okullardan ne alınacak?',
      options: [
        'Eğitim bütçesine eklenecek yeni vergiler',
        'Gelecek yıl basılacak yeni ders kitapları',
        'Bölgede çalışan tüm öğretmenlerin listesi',
        'Süreci iyileştirmeye yönelik sürekli dönüşler',
      ],
      correctIndex: 3,
    },
  ],
  'b2-04': [
    {
      promptUz: 'İklim değişikliğinin etkileri her yıl daha net hissedilse de küresel ölçekte atılan adımlar nasıl?',
      options: [
        'Beklenenden çok daha hızlı ilerliyor',
        'İstenen düzeyin gerisinde kalıyor',
        'Bütün ülkelerde tamamen sonuçlandı',
        'Gereğinden fazla sert uygulanıyor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Birçok ülke yenilenebilir enerjiye yatırım yapsa da ne yüksek seviyede seyrediyor?',
      options: [
        'Aylık elektrik faturalarının tutarı',
        'Bölgelerdeki yıllık rüzgâr hızları',
        'Geleneksel karbon bazlı yakıt tüketimi',
        'Kış aylarındaki toplam yağış miktarı',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Uzmanlar ekonomik maliyetlerden endişe edilmesine karşın neyi savunuyor?',
      options: [
        'Gelecekte çevre dostu kaynaklara yönelmeyi',
        'Şehir içindeki eski fabrikaları korumayı',
        'Kömür ve petrol üretimini hızla artırmayı',
        'Özel binek araçların sayısını çoğaltmayı',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Temiz enerjiye geçmek neler için tek çıkış yolu olarak belirtiliyor?',
      options: [
        'Yalnızca uluslararası büyük firmalar için',
        'Sadece şehir içi toplu ulaşım ağı için',
        'Kış aylarındaki dağ turizmi sektörü için',
        'Doğanın dengesi ve insan sağlığı için',
      ],
      correctIndex: 3,
    },
  ],
  'b2-05': [
    {
      promptUz: 'Sunumun başında hangi iki unsurun hafıza üzerindeki etkilerinin inceleneceği söyleniyor?',
      options: [
        'Düzenli müzik dinlemenin ve spor yapmanın',
        'Aralıklı tekrarla bağlamlı öğrenmenin',
        'Sağlıklı beslenmeyle yeterli uyku almanın',
        'Günlük tutmayla resim çalışması yapmanın',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kelimeleri liste hâlinde ezberleyen öğrenciler dört hafta sonra bu sözcüklerin ne kadarını unutuyor?',
      options: [
        'Yaklaşık yüzde onluk kısmını',
        'Tamamını hiç hatırlamadan',
        'Yüzde elliden daha fazlasını',
        'Sadece dörtte birlik bölümünü',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Kelimeleri diyalog ve dinleme metinleri içinde kullanan grupta hatırlama oranı nedir?',
      options: [
        'Yüzde ellinin biraz altında',
        'Yüzde atmışa yakın düzeyde',
        'Yüzde otuz civarında seyreder',
        'Yüzde seksen bandının üstünde',
      ],
      correctIndex: 3,
    },
    {
      promptUz: 'Bu sunum hangi tür verilere dayanıyor?',
      options: [
        'Doğrudan gözlemlenen deney bulgularına',
        'Genel olarak yapılan kişisel tahminlere',
        'Yıllar önce yazılmış klasik kitaplara',
        'Sadece öğrencilerin anlık yorumlarına',
      ],
      correctIndex: 0,
    },
  ],
  'b2-06': [
    {
      promptUz: 'Genç girişimci Kerem ilk projesinde ne yapsaydı büyük bir mali kayıp yaşamayacaktı?',
      options: [
        'Tüm reklam kampanyasını hemen durdursaydı',
        'Çalışmaya başladığı şirketi erkenden kapatsaydı',
        'Ürünün satış fiyatını yarı yarıya düşürseydi',
        'Satış öncesi alıcı ihtiyaçlarını araştırsaydı',
      ],
      correctIndex: 3,
    },
    {
      promptUz: 'Kimden destek alsaydı hatalarını çok daha erken fark edebilirdi?',
      options: [
        'Okuldan yakın bir arkadaşından',
        'Tecrübeli bir yol göstericiden',
        'Kredi aldığı ticari bankadan',
        'Bölgede çalışan bir gazeteciden',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Bütün zorluklara rağmen Kerem şimdi ne yapıyor?',
      options: [
        'Yılmayıp başarılı şirketini yönetiyor',
        'İş dünyasını tamamen bırakıp dinleniyor',
        'Farklı bir meslek alanına geçiş yaptı',
        'Eğitim için başka bir ülkeye yerleşti',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Kerem bu geçmiş tecrübeye nasıl bakıyor?',
      options: [
        'Boşa harcanmış gereksiz bir zaman kaybı',
        'Kimseye anlatmak istemediği bir başarısızlık',
        'Şimdiki konumuna zemin hazırlayan bir ders',
        'İş hayatıyla ilgisi olmayan eski bir anı',
      ],
      correctIndex: 2,
    },
  ],
  'b2-07': [
    {
      promptUz: 'Resmî e-postada alıcı ne için çevrimiçi toplantıya davet ediliyor?',
      options: [
        'Açık pozisyon için iş görüşmesi yapmak',
        'Gelecek dönem ortaklık önerisini görüşmek',
        'Yıllık bayram kutlamasına katılım sağlamak',
        'Uzmanların vereceği açık semineri dinlemek',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Çevrimiçi toplantı hangi tarihe planlanmış?',
      options: [
        '5 Mayıs tarihine',
        '25 Mayıs tarihine',
        '15 Mayıs tarihine',
        '1 Haziran tarihine',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Ekteki dosyada hangi bilgiler sunuluyor?',
      options: [
        'İşin içeriği, öngörülen maliyet ve zaman planı',
        'Şirkette çalışan tüm personelin fotoğrafları',
        'Yalnızca kurumun açık adresi ve telefonu',
        'Geçen yıllara ait eski mali denetim raporları',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'E-postanın sonunda ilgili kişiden neleri iletmesinden memnuniyet duyulacağı belirtiliyor?',
      options: [
        'Kimlik ve pasaport belgesinin taramasını',
        'Banka üzerinden yapılan ödemenin makbuzunu',
        'Sosyal medyada kullanılacak tanıtım metnini',
        'Soruları ya da farklı tarih önerilerini',
      ],
      correctIndex: 3,
    },
  ],
  'b2-08': [
    {
      promptUz: 'Arkadaşlar arasındaki küçük bir yanlış anlaşılma nasıl çözülüyor?',
      options: [
        'Birbirinden bir süre uzak kalarak',
        'Sükûnet içinde yüz yüze konuşarak',
        'Olayı ortak arkadaşlara anlatarak',
        'Hiçbir şey yapmadan zamana bırakarak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'İş yerinde çalışanlar birbiriyle yardımlaştığında ne güçleniyor?',
      options: [
        'Yıllık prim ve ücret sistemi',
        'Yöneticinin kurduğu sıkı denetim',
        'Birlikte çalışma ve dayanışma duygusu',
        'Çalışanlar arasındaki bireysel yarış',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Olgun bir iletişimin en önemli göstergesi nedir?',
      options: [
        'İnsanın kendi davranışını değerlendirebilmesi',
        'Başkalarının hatalarını sürekli gündeme getirmesi',
        'Anlaşmazlıkta kendi düşüncesini hep saklaması',
        'Her konuda son sözü söylemek için tartışması',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metni baştan sona hangi değeri merkeze alıyor?',
      options: [
        'Taviz verilmeyen sert bir iş disiplini',
        'Görevleri olabildiğince çabuk tamamlama',
        'Kişisel başarıyla öne çıkma arzusu',
        'İnsanların birbirini empatiyle dinlemesi',
      ],
      correctIndex: 3,
    },
  ],
  'b2-09': [
    {
      promptUz: 'Dijital çağda bilgiye erişimle birlikte aynı hızda ne yayılıyor?',
      options: [
        'Basılı kitap satışlarındaki artış',
        'Doğrulanmamış ve yanıltıcı içerikler',
        'Kâğıda basılan günlük gazeteler',
        'Şehirlerdeki elektrik birim fiyatları',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Medya okuryazarlığı artık kimler için temel bir beceri hâline geldi?',
      options: [
        'Sadece haber yazan gazeteciler için',
        'Yalnızca bilgisayar mühendisleri için',
        'Toplumda yaşayan her birey için',
        'Sadece üniversitedeki öğrenciler için',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Sürdürülebilir teknoloji projeleri neleri ölçmeyi ve optimize etmeyi mümkün kılıyor?',
      options: [
        'Enerji izi ve su harcamalarını',
        'Şehirler arası kara yolu mesafesini',
        'Evlerdeki kablosuz ağın hızını',
        'Metropollerdeki toplam nüfus artışını',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Dinleme metninin sonunda geleceğimizin neye bağlı olduğu vurgulanıyor?',
      options: [
        'Yeni cihazların satış fiyatlarının düşmesine',
        'Yeni yapılan yüksek binaların sayısına',
        'Sosyal medya platformlarının işlem hızına',
        'Dijital araçları ne kadar sorumlu kullandığımıza',
      ],
      correctIndex: 3,
    },
  ],
  'b2-10': [
    {
      promptUz: 'Etkili bir tartışmanın gerçek amacı nedir?',
      options: [
        'Karşımızdaki konuşmacıyı tamamen susturmak',
        'Görüşleri tutarlı gerekçelerle desteklemek',
        'Etki bırakmak için ses tonunu yükseltmek',
        'Konuyu derinleştirmeden çabukça kapatmak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'İkna edici konuşmacılar önce ne yaparlar?',
      options: [
        'Ulaştıkları son yargıyı hemen açıklarlar',
        'Söz alır almaz sert eleştiriye başlarlar',
        'Öteki görüşü dinleyip kesişen yönleri anarlar',
        'İddialarını destekleyen eski belgeler dağıtırlar',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Kendi tezlerini desteklerken nasıl ifadeler ve örnekler kullanırlar?',
      options: [
        'Bağlayıcı cümlelerle somut hayat örnekleri',
        'Konuyu yumuşatan kısa ve neşeli şakalar',
        'Dayanağı belirsiz olan gelecek tahminleri',
        'Konuyla dolaylı ilgili klasik şiir dizeleri',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Saygılı ve yapıcı bir üslup benimsendiğinde ne olabilir?',
      options: [
        'Katılımcılar konuşmayı yarıda bırakıp ayrılır',
        'Kimse başlangıçtaki düşüncesinden geri adım atmaz',
        'Toplantının süresi gereksiz biçimde uzayıp gider',
        'Keskin fikir ayrılıkları bile ortak karara varır',
      ],
      correctIndex: 3,
    },
  ],
};
