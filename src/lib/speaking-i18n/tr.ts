import type { SpeakingTaskTranslation } from './types';

export const SPEAKING_TR: Record<string, SpeakingTaskTranslation> = {
  'a1-03': {
    titleUz: 'Meslek ve kişiliği betimleyin',
    scenarioUz: 'Komşunuz veya arkadaşınız hakkında basit cümlelerle konuşun.',
    phrases: [
      { uz: 'Komşum Murat Bey çok güler yüzlü bir öğretmen.', tipUz: '“güler yüzlü” ifadesindeki “ü” sesini dudaklarınızı yuvarlayarak söyleyin.' },
      { uz: 'En yakın arkadaşım hastanede doktor.', tipUz: '“hastanede” sözcüğünde “h” harfini hafifçe telaffuz edin.' },
      { uz: 'O çok çalışkan ve yardımsever bir insan.', tipUz: '“çalışkan”daki “ı” sesini dil geride, net biçimde çıkarın.' },
    ],
    roleplaySpeaker: 'Ayşe',
    roleplayPromptUz: 'Senin komşun veya en yakın arkadaşın ne iş yapıyor?',
    suggestedReplies: [
      'Arkadaşım mühendis, o çok çalışkan bir insan.',
      'Komşum bir okulda Türkçe öğretmeni.',
    ],
  },
  'a1-04': {
    titleUz: 'Saatleri ve günlük rutininizi söyleyin',
    scenarioUz: 'Her gün uyanma ve iş/ders saatlerinizi doğal hızda Türkçe olarak söyleyin.',
    phrases: [
      { uz: 'Ben her gün saat yedide kalkıyorum.', tipUz: '“saat” sözcüğünde iki “a” sesini hafifçe uzatın.' },
      { uz: 'Derslerimiz saat dokuz buçukta başlıyor.', tipUz: '“buçukta” sözcüğünde “ç” ve “t” seslerini net ayırın.' },
      { uz: 'Akşam saat altıda eve dönüp dinleniyorum.', tipUz: '“dinleniyorum”da vurgu “-yor” ekinden hemen önce duyulur.' },
    ],
    roleplaySpeaker: 'Burak',
    roleplayPromptUz: 'Saat kaçta kalkıyorsun ve işin ya da dersin kaçta başlıyor?',
    suggestedReplies: [
      'Saat yedide kalkıyorum, dersim dokuzda başlıyor.',
      'Erken kalkıyorum ve saat sekizde okula gidiyorum.',
    ],
  },
  'a1-05': {
    titleUz: 'Ailenizden söz edin',
    scenarioUz: 'Aile üyelerinizi iyelik ekleriyle sıcak bir tonla tanıtın.',
    phrases: [
      { uz: 'Benim ailem dört kişilik ve çok mutluyuz.', tipUz: '“kişilik” sözcüğündeki “ş” yumuşak ve net çıksın.' },
      { uz: 'Annem doktor, babam ise bir fabrikada mühendis.', tipUz: '“mühendis” sözcüğünde “ü” ve “e” seslerini akıcı söyleyin.' },
      { uz: 'Akşamları ailemle birlikte yemek yiyoruz.', tipUz: '“yiyoruz” sözcüğünü “yiyo-ruz” gibi yumuşak telaffuz edin.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'Ailen kaç kişilik? Kardeşin var mı?',
    suggestedReplies: [
      'Ailem dört kişilik. Bir küçük kardeşim var.',
      'Beş kişilik bir aileyiz, iki ablam var.',
    ],
  },
  'a1-06': {
    titleUz: 'Sevdiğiniz etkinlikler',
    scenarioUz: 'Boş zamanlarınızda neleri sevdiğinizi ve neyi sevmediğinizi söyleyin.',
    phrases: [
      { uz: 'Boş zamanlarımda parkta yürümeyi çok seviyorum.', tipUz: '“yürümeyi” sözcüğünü tek nefeste akıcı okuyun.' },
      { uz: 'Müzik dinlemeyi seviyorum ama çok gürültü sevmiyorum.', tipUz: '“sevmiyorum”da olumsuzluk vurgusu “sev” hecesindedir.' },
      { uz: 'Hafta sonu arkadaşlarımla kitap okuyoruz.', tipUz: '“okuyoruz” sözcüğünü uzatmadan doğal hızda söyleyin.' },
    ],
    roleplaySpeaker: 'Can',
    roleplayPromptUz: 'Boş zamanlarında neler yapmayı seviyorsun?',
    suggestedReplies: [
      'Kitap okumayı ve parkta yürümeyi çok seviyorum.',
      'Arkadaşlarımla spor yapmayı ve müzik dinlemeyi seviyorum.',
    ],
  },
  'a1-07': {
    titleUz: 'Mahallenizi betimleyin',
    scenarioUz: 'Evinizin çevresinde hangi yerlerin bulunduğunu arkadaşınıza anlatın.',
    phrases: [
      { uz: 'Evimizin yanında küçük ve temiz bir fırın var.', tipUz: '“fırın” sözcüğündeki iki “ı” sesini aynı kalınlıkta okuyun.' },
      { uz: 'Marketin tam karşısında büyük bir park bulunuyor.', tipUz: '“karşısında” sözcüğünde “ş” ve “s” seslerini net ayırın.' },
      { uz: 'Bizim mahallemiz çok sakin ve güvenli.', tipUz: '“güvenli”deki “ü” sesini yumuşak söyleyin.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Evinin yakınında market veya park var mı?',
    suggestedReplies: [
      'Evet, evimizin yanında market, karşısında da park var.',
      'Mahallemizde eczane, fırın ve güzel bir kafe var.',
    ],
  },
  'a1-08': {
    titleUz: 'Turiste yol tarif edin',
    scenarioUz: 'Sokakta bir turist size durak veya müze yolunu sordu. Açık ve nazikçe tarif edin.',
    phrases: [
      { uz: 'Buradan düz gidin ve ikinci caddeden sağa dönün.', tipUz: '“sağa” sözcüğündeki “ğ” okunmaz, “a” sesini uzatır.' },
      { uz: 'Yaklaşık beş dakika yürüyün, istasyon solunuzda.', tipUz: '“solunuzda” sözcüğünü akıcı ve sakin söyleyin.' },
      { uz: 'Affedersiniz, metroya nasıl gidebilirim?', tipUz: '“gidebilirim” sözcüğünde vurgu “-li-” hecesinden önce gelir.' },
    ],
    roleplaySpeaker: 'Mehmet (Turist)',
    roleplayPromptUz: 'Affedersiniz, en yakın otobüs durağı nerede?',
    suggestedReplies: [
      'Düz gidin, eczaneden sola dönün. Durak karşınızda.',
      'Çok yakın! Üç dakika yürüyün, hemen sağda.',
    ],
  },
  'a1-09': {
    titleUz: 'Hava durumu ve mevsim hakkında konuşun',
    scenarioUz: 'Bugünkü hava ve sevdiğiniz mevsim hakkında sohbet edin.',
    phrases: [
      { uz: 'Bugün hava çok güneşli ve ılık.', tipUz: '“ılık” sözcüğünü hafif “ı” sesiyle doğru telaffuz edin.' },
      { uz: 'En sevdiğim mevsim ilkbahar, her yer yeşil oluyor.', tipUz: '“ilkbahar” sözcüğündeki “h” sesini net çıkarın.' },
      { uz: 'Kışın hava soğuk ama kar yağışı çok güzel.', tipUz: '“yağışı” sözcüğünde “ğ” önceki ünlüyü yumuşakça uzatır.' },
    ],
    roleplaySpeaker: 'Elif',
    roleplayPromptUz: 'En sevdiğin mevsim hangisi ve bugün hava nasıl?',
    suggestedReplies: [
      'En sevdiğim mevsim ilkbahar. Bugün hava çok güzel.',
      'Yazı seviyorum çünkü güneşli ve sıcak havalar hoşuma gidiyor.',
    ],
  },
  'a1-10': {
    titleUz: 'Pazarda alışveriş yapın',
    scenarioUz: 'Satıcıdan sebze ve meyve isteyip fiyatını öğrenin.',
    phrases: [
      { uz: 'İki kilo taze domates ve bir kilo elma lütfen.', tipUz: '“lütfen” sözcüğünü her zaman nazik bir tonla söyleyin.' },
      { uz: 'Affedersiniz, bu peynirin fiyatı ne kadar?', tipUz: '“ne kadar?” sorusunda ses tonu sonda hafifçe düşer.' },
      { uz: 'Hepsi toplam kaç lira tutuyor?', tipUz: '“toplam” sözcüğünü belirgin vurguyla söyleyin.' },
    ],
    roleplaySpeaker: 'Ali (Satıcı)',
    roleplayPromptUz: 'Hoş geldiniz! Bugün sebzeler çok taze. Ne almak istersiniz?',
    suggestedReplies: [
      'Bir kilo domates ve yarım kilo peynir alabilir miyim?',
      'İki ekmek ve taze elma istiyorum. Fiyatı ne kadar?',
    ],
  },
  'a2-01': {
    titleUz: 'Gezinizi anlatın',
    scenarioUz: 'Geçmiş zaman fiilleriyle son gezinizin izlenimlerini arkadaşınıza aktarın.',
    phrases: [
      { uz: 'Geçen hafta ailemle birlikte tarihi bir şehre gittik.', tipUz: '“gittik” sözcüğünde çift “t” sesini net telaffuz edin.' },
      { uz: 'Eski çarşıyı gezdik ve çok lezzetli yemekler yedik.', tipUz: '“çarşıyı” sözcüğündeki “ı” sesleri aynı kalınlıkta okunur.' },
      { uz: 'Bu geziyi gerçekten çok beğendim, harikaydı.', tipUz: '“beğendim” sözcüğünde “ğ” önceki “e” sesini uzatır.' },
    ],
    roleplaySpeaker: 'Murat',
    roleplayPromptUz: 'Geçen hafta sonu nereye gittin, nasıl geçti?',
    suggestedReplies: [
      'Bursa’ya gittim. Tarihi yerleri gezdim ve çok beğendim.',
      'Arkadaşlarımla pikniğe gittik, hava çok güzeldi.',
    ],
  },
  'a2-02': {
    titleUz: 'Gelecek planlarınız hakkında',
    scenarioUz: 'Gelecek yıl planlarınızı gelecek zaman (-acak/-ecek) ile güvenli bir tonla söyleyin.',
    phrases: [
      { uz: 'Gelecek yıl Türkçemi çok daha iyi geliştireceğim.', tipUz: 'Doğal konuşmada “geliştireceğim” akıcı biçimde “geliştireceim” gibi duyulur.' },
      { uz: 'Haftada üç gün düzenli spor yapacağım.', tipUz: '“yapacağım”da “ğ” yumuşak okunur, geçiş akıcı olur.' },
      { uz: 'Yaz tatilinde yeni bir ülke görmek istiyorum.', tipUz: '“ülke”deki “ü” sesini yumuşak söyleyin.' },
    ],
    roleplaySpeaker: 'Leyla',
    roleplayPromptUz: 'Yeni yılda en büyük hedefin ne olacak?',
    suggestedReplies: [
      'Türkçeyi akıcı konuşacağım ve yeni kitaplar okuyacağım.',
      'Daha düzenli spor yapacağım ve sağlığıma dikkat edeceğim.',
    ],
  },
  'a2-03': {
    titleUz: 'Kafede sipariş verin',
    scenarioUz: 'İstanbul’da şirin bir kafede garsona nazikçe sipariş verin.',
    phrases: [
      { uz: 'Merhaba, menüyü görebilir miyim lütfen?', tipUz: '“görebilir miyim” öbeğini tek bir tonlamayla akıcı söyleyin.' },
      { uz: 'Orta şekerli bir Türk kahvesi alabilir miyim?', tipUz: '“şekerli” sözcüğünde vurgu son hecededir.' },
      { uz: 'Teşekkür ederim, hesabı kartla ödeyebilir miyim?', tipUz: '“ödeyebilir” sözcüğünü acele etmeden, net hecelerle söyleyin.' },
    ],
    roleplaySpeaker: 'Kerem (Garson)',
    roleplayPromptUz: 'Hoş geldiniz! İçecek olarak ne tercih edersiniz?',
    suggestedReplies: [
      'Bir bardak çay ve bir dilim pasta alabilir miyim lütfen?',
      'Orta şekerli Türk kahvesi ve bir şişe su istiyorum.',
    ],
  },
  'a2-04': {
    titleUz: 'Doğum gününe davet edin',
    scenarioUz: 'Arkadaşınızı arayıp sürpriz doğum günü partisine davet edin.',
    phrases: [
      { uz: 'Cumartesi akşamı Elif için sürpriz parti yapıyoruz.', tipUz: '“sürpriz” sözcüğünü “sür-priz” şeklinde net telaffuz edin.' },
      { uz: 'Sen de katılabilirsen hepimiz çok mutlu oluruz.', tipUz: '“katılabilirsen” sözcüğünde vurgu “-li-” kısmından öncedir.' },
      { uz: 'Saat yedide bizim evde buluşuyoruz, sakın unutma!', tipUz: '“sakın unutma!” ifadesini samimi ve neşeli bir tonla söyleyin.' },
    ],
    roleplaySpeaker: 'Ece',
    roleplayPromptUz: 'Cumartesi akşamı parti saat kaçta başlıyor, ben ne getireyim?',
    suggestedReplies: [
      'Saat yedide başlıyor. Hiçbir şey getirmene gerek yok, gelmen yeter!',
      'Akşam yedide buluşuyoruz, küçük bir çiçek alabilirsin.',
    ],
  },
  'a2-05': {
    titleUz: 'Karşılaştırma yapın',
    scenarioUz: 'Şehir içi ulaşımı veya yaşam tarzını “daha / en” ile karşılaştırın.',
    phrases: [
      { uz: 'Kısa mesafelerde bisiklet arabadan daha sağlıklı.', tipUz: '“sağlıklı”daki “ğ” önceki “a”yı uzatır, “ı” ise kalın okunur.' },
      { uz: 'Metro trafik saatlerinde en hızlı ulaşım aracıdır.', tipUz: '“en hızlı” ifadesinde vurguyu “en” sözcüğüne verin.' },
      { uz: 'Yağmurlu günlerde otobüs daha rahat oluyor.', tipUz: '“yağmurlu” sözcüğünü “yaa-mur-lu” gibi yumuşak söyleyin.' },
    ],
    roleplaySpeaker: 'Okan',
    roleplayPromptUz: 'Sence şehirde bisiklet mi yoksa araba mı daha iyi?',
    suggestedReplies: [
      'Bence bisiklet daha sağlıklı ve daha ekonomik.',
      'Uzak yollar için araba daha rahat ama kısa yolda bisiklet en iyisi.',
    ],
  },
  'a2-06': {
    titleUz: 'Çevre konusunda öneri verin',
    scenarioUz: 'Doğayı korumak için “-malı/-meli” gereklilik kipiyle çağrı yapın.',
    phrases: [
      { uz: 'Çevremizi temiz tutmalı ve çöp atmamalıyız.', tipUz: '“atmamalıyız” sözcüğünde olumsuzluk vurgusu “at” hecesindedir.' },
      { uz: 'Evde su ve elektrik tasarrufu yapmalıyız.', tipUz: '“tasarrufu” sözcüğünde çift “r” sesini net söyleyin.' },
      { uz: 'Hafta sonu parkta birlikte fidan dikmeliyiz.', tipUz: '“dikmeliyiz” sözcüğünü canlı ve cesaretlendirici söyleyin.' },
    ],
    roleplaySpeaker: 'Merve',
    roleplayPromptUz: 'Doğayı korumak için günlük hayatta neler yapmalıyız?',
    suggestedReplies: [
      'Geri dönüşüme dikkat etmeli ve suyu gereksiz harcamamalıyız.',
      'Daha az plastik kullanmalı ve ağaç dikmeliyiz.',
    ],
  },
  'a2-07': {
    titleUz: 'Eczanede tavsiye isteyin',
    scenarioUz: 'Doktor veya eczacıya şikâyetinizi basit cümlelerle anlatın.',
    phrases: [
      { uz: 'İki gündür başım ve boğazım ağrıyor.', tipUz: '“boğazım” ve “ağrıyor” sözcüklerinde “ğ” önceki ünlüyü uzatır.' },
      { uz: 'Bu ilacı yemekten önce mi yoksa sonra mı almalıyım?', tipUz: 'Soru vurgusunu “önce mi” ve “sonra mı” üzerine eşit dağıtın.' },
      { uz: 'Yardımınız için çok teşekkür ederim, iyi günler.', tipUz: '“teşekkür ederim” öbeğini akıcı ve sakin söyleyin.' },
    ],
    roleplaySpeaker: 'Selçuk (Eczacı)',
    roleplayPromptUz: 'Geçmiş olsun! Şikâyetiniz nedir, ateşiniz var mı?',
    suggestedReplies: [
      'Boğazım ağrıyor ve biraz öksürüğüm var ama ateşim yok.',
      'Başım ağrıyor, uygun bir ilaç tavsiye edebilir misiniz?',
    ],
  },
  'a2-08': {
    titleUz: 'Sabah alışkanlıklarınızı söyleyin',
    scenarioUz: 'Geniş zaman (-r/-ar/-er) ile olağan sabah rutininizi anlatın.',
    phrases: [
      { uz: 'Genellikle saat altıda uyanır ve su içerim.', tipUz: '“genellikle” sözcüğünde çift “l” net duyulur.' },
      { uz: 'Kahvaltıdan önce on dakika spor yaparım.', tipUz: '“kahvaltıdan” sözcüğünü “kah-val-tı-dan” gibi net söyleyin.' },
      { uz: 'Düzenli uyku sayesinde gün boyu zinde kalırım.', tipUz: '“sayesinde” sözcüğünde vurgu “-sin-” hecesinden önce gelir.' },
    ],
    roleplaySpeaker: 'Sinem',
    roleplayPromptUz: 'Senin sabah rutinin nasıl? Genellikle kaçta kalkarsın?',
    suggestedReplies: [
      'Saat altıda uyanırım, biraz yürürüm ve kitap okurum.',
      'Yedide kalkarım, kahvaltı yaparım ve hemen işe giderim.',
    ],
  },
  'a2-09': {
    titleUz: 'Otelde oda ayırtın',
    scenarioUz: 'Resepsiyon görevlisiyle oda türü ve kahvaltı hakkında konuşun.',
    phrases: [
      { uz: 'İki kişi için üç gecelik rezervasyon yaptırmak istiyorum.', tipUz: '“rezervasyon” sözcüğünde vurgu son hecededir.' },
      { uz: 'Kahvaltı fiyata dahil mi, saat kaçta başlıyor?', tipUz: '“dahil mi” ifadesindeki “h” sesini yumuşak söyleyin.' },
      { uz: 'Deniz manzaralı sessiz bir oda rica edebilir miyim?', tipUz: '“manzaralı” sözcüğündeki “ı” ünlüsünü kalın telaffuz edin.' },
    ],
    roleplaySpeaker: 'Hakan (Resepsiyon)',
    roleplayPromptUz: 'Hoş geldiniz efendim! Kaç gece konaklayacaksınız?',
    suggestedReplies: [
      'Üç gece kalacağız. Kahvaltı dahil mi?',
      'İki gece için sessiz bir oda istiyorum lütfen.',
    ],
  },
  'a2-10': {
    titleUz: 'Kulüpte kendinizi tanıtın',
    scenarioUz: 'Fotoğrafçılık veya dil kulübünün ilk buluşmasında ilgi alanlarınızı anlatın.',
    phrases: [
      { uz: 'Uzun zamandır doğa fotoğrafları çekmeye ilgi duyuyorum.', tipUz: '“fotoğrafları” sözcüğündeki “ğ” yumuşak okunup “o”yu uzatır.' },
      { uz: 'Kulübün hafta sonu etkinliklerine katılmak istiyorum.', tipUz: '“etkinliklerine” sözcüğünü acele etmeden heceleyerek söyleyin.' },
      { uz: 'Yeni beceriler öğrenmek için çok heyecanlıyım.', tipUz: '“heyecanlıyım”daki “c” sesini net çıkarın.' },
    ],
    roleplaySpeaker: 'Selin',
    roleplayPromptUz: 'Kulübümüze hoş geldin! En çok hangi tür fotoğrafları seviyorsun?',
    suggestedReplies: [
      'En çok doğa ve eski şehir manzaralarını çekmeyi seviyorum.',
      'İnsan portrelerini ve gün batımı fotoğraflarını çok beğeniyorum.',
    ],
  },
  'b1-01': {
    titleUz: 'Zaman yönetimi tavsiyesi verin',
    scenarioUz: 'İş ve derse yetişemeyen arkadaşınıza sözlü tavsiyede bulunun.',
    phrases: [
      { uz: 'Öncelikle en önemli işleri belirleyip plan yapmalısın.', tipUz: '“öncelikle” sözcüğündeki “ö” yuvarlak ve net çıksın.' },
      { uz: 'Kısa molalar vermek dikkati ve verimliliği artırıyor.', tipUz: '“verimliliği” sözcüğünde son “ğ” önceki “i”yi hafifçe uzatır.' },
      { uz: 'Gün sonunda yaptıklarını gözden geçirmek çok faydalı.', tipUz: '“gözden geçirmek” deyimini doğal biçimde duraksamadan söyleyin.' },
    ],
    roleplaySpeaker: 'Tarık',
    roleplayPromptUz: 'Hiçbir şeye yetişemiyorum, zamanımı nasıl daha iyi planlayabilirim?',
    suggestedReplies: [
      'Her sabah kısa bir liste yap ve en önemli işten başla.',
      'Çalışırken telefonunu uzak tut ve kırk beş dakikada bir mola ver.',
    ],
  },
  'b1-02': {
    titleUz: 'Hayalinizdeki şehirden söz edin',
    scenarioUz: 'Şart kipi (-sa/-se) kullanarak şehrinizi nasıl geliştireceğinizi anlatın.',
    phrases: [
      { uz: 'Şehrimizde daha fazla park olsaydı hava çok temiz olurdu.', tipUz: '“olsaydı” sözcüğünden sonra kısa bir nefes duraklaması yapın.' },
      { uz: 'Bisiklet yolları genişlese trafik sorunu büyük ölçüde azalırdı.', tipUz: '“büyük ölçüde” ifadesini net ve ölçülü söyleyin.' },
      { uz: 'Keşke her mahallede ücretsiz bir kütüphane açılsa.', tipUz: '“keşke” sözcüğünde dilek tonunu biraz daha belirgin verin.' },
    ],
    roleplaySpeaker: 'Nazlı',
    roleplayPromptUz: 'Şehrinde tek bir şeyi değiştirme şansın olsaydı neyi değiştirirdin?',
    suggestedReplies: [
      'Daha fazla yeşil alan ve güvenli bisiklet yolu yapardım.',
      'Toplu taşımayı güçlendirip şehir merkezindeki trafiği azaltırdım.',
    ],
  },
  'b1-03': {
    titleUz: 'Bir iyilik hikâyesi anlatın',
    scenarioUz: 'Gördüğünüz veya duyduğunuz samimi bir olayı duyulan geçmiş zaman (-mış) ile aktarın.',
    phrases: [
      { uz: 'Yağmurlu bir akşamda genç bir öğrenci yaşlı adama yardım etmiş.', tipUz: '“-miş” anlatı tonunda cümle sonunu sakin bitirin.' },
      { uz: 'O olaydan sonra herkesin yüzünde sıcak bir gülümseme oluştu.', tipUz: '“gülümseme” sözcüğünü akıcı ve yumuşak söyleyin.' },
      { uz: 'Küçük bir iyilik bile insanın hayatını güzelleştirebilir.', tipUz: '“güzelleştirebilir” sözcüğünü ritmik heceleyerek okuyun.' },
    ],
    roleplaySpeaker: 'Yusuf',
    roleplayPromptUz: 'Yakın zamanda seni mutlu eden küçük bir iyilik gördün mü?',
    suggestedReplies: [
      'Evet, otobüste bir genç yaşlı bir teyzeye hemen yer verdi.',
      'Bir kafe çalışanı yağmurda kalan birine şemsiyesini ödünç verdi.',
    ],
  },
  'b1-04': {
    titleUz: 'Gezi anınızı paylaşın',
    scenarioUz: 'Vapur, tren veya dağ yolculuğunuzdan canlı ve etkileyici biçimde söz edin.',
    phrases: [
      { uz: 'Vapurla Boğaz’ı geçmek benim için unutulmaz bir deneyimdi.', tipUz: '“Boğaz’ı” sözcüğünü yumuşak “ğ” ile akıcı okuyun.' },
      { uz: 'Gün batımında şehrin ışıkları suya yansıyordu.', tipUz: '“yansıyordu” sözcüğünde vurgu “-sı-” hecesindedir.' },
      { uz: 'Bu huzurlu yolculuk bütün yorgunluğumu aldı.', tipUz: '“yorgunluğumu”da “ğ” ünlüyü uzatıp yumuşatır.' },
    ],
    roleplaySpeaker: 'Derya',
    roleplayPromptUz: 'En unutulmaz yolculuğun hangisiydi? Neden bu kadar sevdin?',
    suggestedReplies: [
      'Vapur yolculuğuydu çünkü deniz manzarası ve çay harikaydı.',
      'Dağlara yaptığımız tren yolculuğu çok sakin ve keyifliydi.',
    ],
  },
  'b1-05': {
    titleUz: 'Çevrim içi ve yüz yüze eğitimi tartışın',
    scenarioUz: 'İki eğitim yönteminin olumlu ve olumsuz yönlerini dengeli açıklayın.',
    phrases: [
      { uz: 'Uzaktan eğitim zaman kazandırıyor ve büyük esneklik sağlıyor.', tipUz: '“sağlıyor”daki “ğ” hafif okunur.' },
      { uz: 'Ancak yüz yüze iletişimde sınıf enerjisi daha güçlü oluyor.', tipUz: '“ancak” sözcüğünden sonra kısa bir duraklama yapın.' },
      { uz: 'Bence en iyi çözüm, iki yöntemi dengeli biçimde birleştirmektir.', tipUz: '“birleştirmektir” sözcüğünü acele etmeden net söyleyin.' },
    ],
    roleplaySpeaker: 'Kaan',
    roleplayPromptUz: 'Senin için uzaktan eğitim mi yoksa sınıfta eğitim mi daha verimli?',
    suggestedReplies: [
      'Bence hibrit sistem en iyisi; hem esnek hem de etkileşimli.',
      'Yüz yüze dersi tercih ederim çünkü dikkatim daha iyi toplanıyor.',
    ],
  },
  'b1-06': {
    titleUz: 'İş görüşmesinde kendinizi tanıtın',
    scenarioUz: 'İş veya staj görüşmesinde deneyiminizi ve güçlü yönlerinizi güvenle anlatın.',
    phrases: [
      { uz: 'Takım çalışmasına uyumlu ve sorumluluk sahibi biriyim.', tipUz: '“sorumluluk” sözcüğünde son “k” net telaffuz edilsin.' },
      { uz: 'Önceki deneyimimde iletişim becerilerimi önemli ölçüde geliştirdim.', tipUz: '“geliştirdim” sözcüğünde kararlı ve sakin bir ton koruyun.' },
      { uz: 'Yeni görevler üstlenmek ve öğrenmeye devam etmek istiyorum.', tipUz: '“üstlenmek” sözcüğünü net hecelerle söyleyin.' },
    ],
    roleplaySpeaker: 'Aylin (İK Uzmanı)',
    roleplayPromptUz: 'Bize kendinizden ve en güçlü özelliğinizden kısaca bahseder misiniz?',
    suggestedReplies: [
      'Disiplinliyim, hızlı öğrenirim ve ekip içinde uyumlu çalışırım.',
      'Sorumluluk almaktan çekinmem ve zamanımı iyi planlarım.',
    ],
  },
  'b1-07': {
    titleUz: 'Yolculuk öncesi plan yapın',
    scenarioUz: 'Seyahate çıkacak arkadaşınızla belgeler ve hazırlık hakkında konuşun.',
    phrases: [
      { uz: 'Yola çıkmadan önce pasaport ve biletini mutlaka kontrol et.', tipUz: '“kontrol” sözcüğünde vurgu son hecededir.' },
      { uz: 'Hava durumuna göre rahat ayakkabı ve kıyafet almanı öneririm.', tipUz: '“öneririm” sözcüğünü sıcak, dostça bir tonla söyleyin.' },
      { uz: 'Önemli eşyalarını el çantanda taşırsan daha güvende olursun.', tipUz: '“güvende” sözcüğünü sakin ve güvenli telaffuz edin.' },
    ],
    roleplaySpeaker: 'Onur',
    roleplayPromptUz: 'İlk kez yurt dışına çıkıyorum, yanıma mutlaka ne almalıyım?',
    suggestedReplies: [
      'Pasaport, seyahat sigortası ve şarj aletini el çantana koy.',
      'Belgelerini kontrol et ve hava durumuna uygun kıyafetler seç.',
    ],
  },
  'b1-08': {
    titleUz: 'Sessizlik ve dinlenme üzerine',
    scenarioUz: 'Zarf-fiiller (-arak/-erek) ile stresten arınma yöntemlerinizi anlatın.',
    phrases: [
      { uz: 'Akşamları telefonumu kapatarak biraz sessizce dinlenirim.', tipUz: '“kapatarak” sözcüğünü tek nefeste akıcı okuyun.' },
      { uz: 'Derin nefes alarak zihnimi sakinleştirmeye çalışırım.', tipUz: '“sakinleştirmeye” sözcüğünde heceleri net ayırın.' },
      { uz: 'Gürültüden uzaklaşmak insana taze bir enerji verir.', tipUz: '“gürültüden”deki “ü” seslerini yuvarlayarak söyleyin.' },
    ],
    roleplaySpeaker: 'Gizem',
    roleplayPromptUz: 'Yoğun bir günün sonunda nasıl dinleniyorsun?',
    suggestedReplies: [
      'Sessiz bir köşede çay içip kitap okuyarak dinleniyorum.',
      'Telefonumu bırakıp açık havada kısa bir yürüyüş yapıyorum.',
    ],
  },
  'b1-09': {
    titleUz: 'Değerli bir anınızı anlatın',
    scenarioUz: 'Çocukluğunuza ait eski bir eşyadan veya aile anısından samimiyetle söz edin.',
    phrases: [
      { uz: 'Dedemin eski radyosunu görünce çocukluğumu hatırlıyorum.', tipUz: '“hatırlıyorum” sözcüğünü “ha-tır-lı-yo-rum” gibi akıcı söyleyin.' },
      { uz: 'Akşamları ailecek oturup sıcak hikâyeler dinlerdik.', tipUz: '“hikâyeler” sözcüğündeki “â” hafifçe uzatılarak yumuşak okunur.' },
      { uz: 'Bu küçük hatıra benim için hâlâ çok değerli.', tipUz: '“hâlâ” sözcüğündeki uzun ünlülere dikkat edin.' },
    ],
    roleplaySpeaker: 'Selma',
    roleplayPromptUz: 'Çocukluğundan sakladığın özel bir eşya veya hatıra var mı?',
    suggestedReplies: [
      'Evet, dedemin eski bir kitabı var, onu çok seviyorum.',
      'Aile fotoğraf albümümüz benim için en değerli hatıra.',
    ],
  },
  'b1-10': {
    titleUz: 'Misafirperverlik hakkında düşünceniz',
    scenarioUz: 'Özbek ve Türk kültürlerindeki ortak değerlerden güvenle söz edin.',
    phrases: [
      { uz: 'Misafirperverlik bizim kültürümüzün en güzel ortak değeridir.', tipUz: '“misafirperverlik” sözcüğünü sakin ve net telaffuz edin.' },
      { uz: 'Eve gelen misafir daima güler yüzle ve ikramla karşılanır.', tipUz: '“karşılanır” sözcüğünde vurgu son hecededir.' },
      { uz: 'Taze çay eşliğinde yapılan sohbetler dostluğu güçlendirir.', tipUz: '“güçlendirir”deki “ü” ve “ç” seslerini net çıkarın.' },
    ],
    roleplaySpeaker: 'Ahmet',
    roleplayPromptUz: 'Türk ve Özbek kültürlerinde en sevdiğin ortak gelenek hangisi?',
    suggestedReplies: [
      'Misafirperverlik ve çay eşliğinde sıcak sohbet etmeyi çok seviyorum.',
      'Büyüklere saygı ve zengin sofra geleneği bence çok değerli.',
    ],
  },
  'b2-01': {
    titleUz: 'Resmî haber aktarma (Edilgen çatı)',
    scenarioUz: 'Tarihi bir bina veya kültür merkezinin açılışını spiker tonunda açık ve resmî biçimde anlatın.',
    phrases: [
      { uz: 'Tarihi kervansaray üç yıllık restorasyonun ardından yeniden açıldı.', tipUz: '“restorasyonun” sözcüğünü akıcı ve resmî bir tonla telaffuz edin.' },
      { uz: 'Proje, kültür bakanlığı ve üniversite tarafından ortaklaşa yürütüldü.', tipUz: '“ortaklaşa yürütüldü” kısmında “ü” seslerini eşit yumuşaklıkta söyleyin.' },
      { uz: 'Binanın üst katları araştırma kütüphanesi olarak kullanılacak.', tipUz: '“kullanılacak” sözcüğünde çift “l” net duyulsun.' },
    ],
    roleplaySpeaker: 'Hakan (Muhabir)',
    roleplayPromptUz: 'Restorasyon çalışmaları nasıl yürütüldü ve bina nasıl kullanılacak?',
    suggestedReplies: [
      'Çalışmalar uzman ekipler tarafından yürütüldü; bina artık kütüphane olarak kullanılacak.',
      'Duvarlar özenle onarıldı ve her hafta ücretsiz söyleşiler düzenlenecek.',
    ],
  },
  'b2-02': {
    titleUz: 'Etkinlik organizatörü olarak rapor verin',
    scenarioUz: 'Ettirgen fiillerle konferans hazırlıklarını yöneticinize sözlü olarak aktarın.',
    phrases: [
      { uz: 'Teknik ekibe salonun ses ve görüntü sistemlerini kontrol ettirdik.', tipUz: '“ettirdik” sözcüğünde çift “t” sesini net ayırın.' },
      { uz: 'Konuşmacıların otel rezervasyonlarını asistanımıza yaptırdık.', tipUz: '“rezervasyonlarını” sözcüğünü acele etmeden ritmik söyleyin.' },
      { uz: 'Etkinlik sonunda katılımcılara kısa bir anket doldurtacağız.', tipUz: '“doldurtacağız” sözcüğünde “ğ” yumuşak okunur.' },
    ],
    roleplaySpeaker: 'Murat (Müdür)',
    roleplayPromptUz: 'Konferans öncesi davetiyeler ve teknik kontroller hazır mı?',
    suggestedReplies: [
      'Evet, davetiyeleri tasarım ekibine hazırlattık, ses sistemini de kontrol ettirdik.',
      'Tüm hazırlıklar tamamlandı; tercümanlarla da anlaşma yapıldı.',
    ],
  },
  'b2-03': {
    titleUz: 'Basın açıklamasını aktarın',
    scenarioUz: 'Önemli bir haberi dolaylı anlatımla (-dığını belirtti / -acağını açıkladı) iletin.',
    phrases: [
      { uz: 'Başkan, yaz aylarına kadar elektrikli otobüslerin başlayacağını duyurdu.', tipUz: '“başlayacağını” sözcüğünü tek nefeste akıcı okuyun.' },
      { uz: 'Bütçenin büyük kısmının hibelerden karşılanacağını belirtti.', tipUz: '“karşılanacağını” sözcüğünde “ş” ve “ğ” seslerine dikkat edin.' },
      { uz: 'Vatandaşların önerilerini çevrim içi platformdan paylaşabileceğini hatırlattı.', tipUz: '“çevrim içi” ifadesini belirgin vurguyla söyleyin.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'Toplantıda belediye başkanı trafik sorunu için ne söyledi?',
    suggestedReplies: [
      'Bisiklet yollarının genişletileceğini ve akıllı ışıkların kurulacağını söyledi.',
      'Yeni elektrikli otobüs hatlarının açılacağını belirtti.',
    ],
  },
  'b2-04': {
    titleUz: 'Karşıt kanıtlarla görüş bildirin',
    scenarioUz: 'Çevre ve şehir hayatı hakkında “rağmen / hâlde” bağlaçlarıyla akıcı konuşun.',
    phrases: [
      { uz: 'Nüfus hızla artmasına rağmen yeşil alanları korumalıyız.', tipUz: '“rağmen” sözcüğünde “ğ” önceki “a”yı uzatır.' },
      { uz: 'Toplu taşıma gelişmiş olduğu hâlde birçok kişi özel araç kullanıyor.', tipUz: '“hâlde” sözcüğündeki “â” hafifçe uzatılarak okunur.' },
      { uz: 'Yüksek maliyetlere karşın temiz enerji uzun vadede kazandırır.', tipUz: '“karşın” ve “kazandırır” sözcüklerini kararlı bir tonla söyleyin.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Sence şehirlerde geri dönüşüm alışkanlığı neden yavaş gelişiyor?',
    suggestedReplies: [
      'Altyapı kurulmuş olmasına rağmen toplumsal farkındalık hâlâ yeterli değil.',
      'İnsanlar önemi bildikleri hâlde günlük alışkanlıklarını değiştirmekte zorlanıyor.',
    ],
  },
  'b2-05': {
    titleUz: 'Akademik sunum yapın',
    scenarioUz: 'Küçük bir araştırmanın sonuçlarını dinleyicilere akıcı ve güvenli biçimde sunun.',
    phrases: [
      { uz: 'Bu araştırmada iki farklı çalışma yöntemini karşılaştırdık.', tipUz: '“karşılaştırdık” sözcüğünde vurguyu dengeli tutun.' },
      { uz: 'Elde edilen veriler elle not almanın hafızayı güçlendirdiğini gösterdi.', tipUz: '“güçlendirdiğini” sözcüğünü ritmik ve akıcı telaffuz edin.' },
      { uz: 'Sonuç olarak her iki yöntemi dengeli kullanmanızı öneriyoruz.', tipUz: '“sonuç olarak”tan sonra kısa bir nefes duraklaması yapın.' },
    ],
    roleplaySpeaker: 'Profesör Kaan',
    roleplayPromptUz: 'Çalışmanızdan çıkardığınız en temel sonuç nedir?',
    suggestedReplies: [
      'Bilginin özetlenerek yazılması kavramların daha kalıcı olmasını sağlıyor.',
      'Klasik not alma ile dijital tekrarı birlikte kullanmak en yüksek verimi veriyor.',
    ],
  },
  'b2-06': {
    titleUz: 'Varsayımsal koşulla deneyimi anlatın',
    scenarioUz: '“Eğer ... yapsaydım” yapısıyla geçmişteki bir kararı çözümleyin.',
    phrases: [
      { uz: 'Pazar araştırmasını daha dikkatli yapsaydık gereksiz harcama yapmazdık.', tipUz: '“yapsaydık” ile “yapmazdık” arasında mantıklı bir duraklama yapın.' },
      { uz: 'Erken aşamada bir danışmanla çalışsaydım süreç çok daha hızlı ilerlerdi.', tipUz: '“danışmanla” sözcüğündeki “ş” ve “n” seslerini net söyleyin.' },
      { uz: 'Her yanlış karar bana gelecek için değerli bir tecrübe kazandırdı.', tipUz: '“kazandırdı” sözcüğünü güvenli ve sakin bir tonla bitirin.' },
    ],
    roleplaySpeaker: 'Kerem',
    roleplayPromptUz: 'İlk projenize bugün tekrar başlasaydınız neyi farklı yapardınız?',
    suggestedReplies: [
      'Daha küçük bir adımla başlar ve fikrimi önce sahada test ederdim.',
      'Deneyimli bir mentor bulup bütçemi daha dikkatli planlardım.',
    ],
  },
  'b2-07': {
    titleUz: 'Resmî iş birliği görüşmesi',
    scenarioUz: 'Yurt dışındaki bir ortakla telefon veya çevrim içi toplantıda öneri sunun.',
    phrases: [
      { uz: 'Kurumunuzla önümüzdeki dönem ortak bir proje yürütmeyi arzu ediyoruz.', tipUz: '“arzu ediyoruz” ifadesini nazik ve ölçülü bir tonla söyleyin.' },
      { uz: 'Etkinlik kapsamında kurumunuza özel bir tanıtım standı tahsis edilecektir.', tipUz: '“tahsis edilecektir” resmî öbeğini açık telaffuz edin.' },
      { uz: 'Uygun olduğunuz bir tarihte ayrıntıları değerlendirmekten memnuniyet duyarız.', tipUz: '“memnuniyet” sözcüğünü yumuşak ve resmî bir tonla söyleyin.' },
    ],
    roleplaySpeaker: 'Elif Hanım (Ortak)',
    roleplayPromptUz: 'Teklifiniz ilgi çekici görünüyor. Taslak programı ne zaman paylaşabilirsiniz?',
    suggestedReplies: [
      'Ayrıntılı programı ve bütçe planını bugün e-posta ile iletebiliriz.',
      'Hafta içinde size ulaştırıp ardından çevrim içi bir toplantı planlayalım.',
    ],
  },
  'b2-08': {
    titleUz: 'Ekip toplantısında görüş alışverişi',
    scenarioUz: 'Çalışma arkadaşlarınızla yapıcı iletişim ve iş birliği üzerine konuşun.',
    phrases: [
      { uz: 'Düzenli toplantılarda görüş alışverişinde bulunmak çözümleri hızlandırır.', tipUz: '“alışverişinde” sözcüğünde “ş” seslerini eşit netlikte söyleyin.' },
      { uz: 'Ekip üyelerinin birbirine güvenmesi projenin temel direğidir.', tipUz: '“güvenmesi” sözcüğünde “ü” yumuşak telaffuz edilir.' },
      { uz: 'Yapıcı eleştiriler hepimizin daha iyi sonuç almasını sağlar.', tipUz: '“yapıcı”daki “ı” sesini kalın ve net söyleyin.' },
    ],
    roleplaySpeaker: 'Caner',
    roleplayPromptUz: 'Takım içindeki iletişim sorunlarını nasıl çözebiliriz?',
    suggestedReplies: [
      'Haftalık kısa toplantılar yapıp herkesin görüşünü dikkatle dinlemeliyiz.',
      'Sorumlulukları açıkça paylaşırsak anlaşmazlıklar büyük ölçüde azalır.',
    ],
  },
  'b2-09': {
    titleUz: 'Dijital medya konusunda farkındalık yaratın',
    scenarioUz: 'Gençlere güvenilir kaynakları doğrulamayı ve bilinçli tüketimi anlatın.',
    phrases: [
      { uz: 'Herhangi bir haberi paylaşmadan önce güvenilir kaynaklardan teyit etmeliyiz.', tipUz: '“teyit” sözcüğünü net biçimde iki hecede “te-yit” olarak söyleyin.' },
      { uz: 'Yanıltıcı paylaşımlar toplumun güvenini ciddi biçimde zedeleyebilir.', tipUz: '“zedeleyebilir” sözcüğünü acele etmeden akıcı telaffuz edin.' },
      { uz: 'Sürdürülebilir bir gelecek için bilinçli tüketim alışkanlığı kazanmalıyız.', tipUz: '“sürdürülebilir” sözcüğündeki üç “ü” sesini de yuvarlak söyleyin.' },
    ],
    roleplaySpeaker: 'Buse',
    roleplayPromptUz: 'Sosyal medyadaki yanlış bilgilerin önüne nasıl geçebiliriz?',
    suggestedReplies: [
      'Sadece başlığı değil kaynağı da kontrol edip bilimsel veriye bakmalıyız.',
      'Emin olmadığımız haberleri paylaşmamak en basit ve etkili adımdır.',
    ],
  },
  'b2-10': {
    titleUz: 'Tartışmada kanıt sunun',
    scenarioUz: 'Karşıt görüşe sakin, saygılı ve mantıklı kanıtlarla yanıt verin.',
    phrases: [
      { uz: 'Görüşünüze saygı duyuyorum; ancak veriler farklı bir tablo gösteriyor.', tipUz: '“ancak” sözcüğünde kısa bir vurgu ve duraklama kullanın.' },
      { uz: 'Somut örnekler konuşmanın ikna gücünü önemli ölçüde artırır.', tipUz: '“ikna gücünü” ifadesini ölçülü ve kararlı söyleyin.' },
      { uz: 'Asıl amacımız rakibi yenmek değil, ortak bir çözüme yaklaşmaktır.', tipUz: '“yaklaşmaktır” sözcüğünü güvenli bir tonla bitirin.' },
    ],
    roleplaySpeaker: 'Eren',
    roleplayPromptUz: 'Tartışma sırasında karşı tarafın fikrine katılmadığında nasıl tepki verirsin?',
    suggestedReplies: [
      'Sözünü kesmeden dinler, ardından mantıklı kanıtlarla kendi görüşümü açıklarım.',
      'Duygusal tepki yerine somut örnekler ve saygılı bir dil kullanırım.',
    ],
  },
  'c1-01': {
    titleUz: 'Deyimlerle canlı konuşma',
    scenarioUz: 'Türkçe deyim ve atasözlerini doğal tonlama ve duraklamalarla konuşmanızda kullanın.',
    phrases: [
      { uz: 'Aceleyle alınan o karar hepimize ders olup kulağımıza küpe oldu.', tipUz: '“kulağımıza küpe oldu” deyimini bölmeden tek bir bütün olarak söyleyin.' },
      { uz: 'Deyimler ve atasözleri bir milletin asırlık hayat tecrübesini taşır.', tipUz: '“asırlık” sözcüğünde “ı” sesini kalın ve net söyleyin.' },
      { uz: 'Düzenli çalışmanın gücü “damlaya damlaya göl olur” sözünde saklıdır.', tipUz: 'Atasözünden hemen önce kısa bir duraklama yaparak onu öne çıkarın.' },
    ],
    roleplaySpeaker: 'Ayla Hoca',
    roleplayPromptUz: 'Günlük hayatta en sevdiğin Türkçe deyim veya atasözü hangisidir?',
    suggestedReplies: [
      'En sevdiğim söz “damlaya damlaya göl olur”; çünkü sabrın değerini hatırlatır.',
      '“Kulağına küpe olmak” deyimini çok severim, deneyimin önemini çok güzel anlatır.',
    ],
  },
  'c1-02': {
    titleUz: 'Edebî ve etkileyici okuma',
    scenarioUz: 'Şiirsel ritim ve tonlamaya dikkat ederek imgeli cümleleri etkileyici biçimde seslendirin.',
    phrases: [
      { uz: 'Sonbaharın solgun ışığı eski caddenin taş duvarlarına usulca dokunuyordu.', tipUz: 'Tonlamayı sakin ve yumuşak tutarak “usulca” sözcüğünü nazik söyleyin.' },
      { uz: 'Seçilen tek bir mecaz, sayfalarca açıklamadan daha güçlü bir duygu uyandırır.', tipUz: '“uyandırır” sözcüğünü zarif ve ölçülü bitirin.' },
      { uz: 'Gerçek üslup ustalığı, sadelik ile derinlik arasındaki dengeyi korumaktır.', tipUz: '“sadelik” ve “derinlik” sözcüklerine eşit ritmik vurgu verin.' },
    ],
    roleplaySpeaker: 'Kemal',
    roleplayPromptUz: 'Sence bir edebi metni unutulmaz kılan en önemli özellik nedir?',
    suggestedReplies: [
      'Yapay süslemeden uzak, derin ama sade bir dil ve güçlü imgelerdir.',
      'Okura kelimelerin arasında kendi hayal dünyasını kurma alanı açmasıdır.',
    ],
  },
  'c1-03': {
    titleUz: 'Akademik seminer konuşması',
    scenarioUz: 'Üst düzey bağlaçlarla (“nitekim”, “ne var ki”, “dolayısıyla”) bilimsel görüşünüzü sunun.',
    phrases: [
      { uz: 'Nitekim elde edilen bulgular başlangıçtaki hipotezimizi açıkça doğrulamaktadır.', tipUz: '“nitekim” sözcüğünden sonra mantıksal bir duraklama yapın.' },
      { uz: 'Ne var ki yalnızca niceliksel veriler karmaşık süreçleri açıklamaya yetmez.', tipUz: '“niceliksel” sözcüğünü acele etmeden net vurguyla söyleyin.' },
      { uz: 'Dolayısıyla disiplinler arası bir yaklaşım benimsemek kaçınılmaz hâle gelmiştir.', tipUz: '“kaçınılmaz” sözcüğündeki “ı” seslerini aynı kalınlıkta söyleyin.' },
    ],
    roleplaySpeaker: 'Doç. Dr. Selim',
    roleplayPromptUz: 'Akademik bir makalede bağlaçların rolünü nasıl değerlendirirsiniz?',
    suggestedReplies: [
      'Argümanlar arasında mantıksal bir köprü kurarak metnin ikna gücünü artırırlar.',
      'Okurun düşüncenin yönünü kolayca takip etmesini sağlayan mimari unsurlardır.',
    ],
  },
  'c1-04': {
    titleUz: 'Nesnel eleştirel yorum yapın',
    scenarioUz: 'Bir eser veya fikir hakkında adil, kanıta dayalı sözlü değerlendirme yapın.',
    phrases: [
      { uz: 'Sağlıklı eleştiri hem güçlü yönleri hem de eksiklikleri hakkaniyetle ortaya koyar.', tipUz: '“hakkaniyetle” sözcüğünde çift “k” net duyulsun.' },
      { uz: 'Ön yargılardan sıyrılmadan nesnel bir değerlendirmeye ulaşmak mümkün değildir.', tipUz: '“sıyrılmadan” sözcüğündeki “ı” seslerini akıcı söyleyin.' },
      { uz: 'Abartılı övgüler kadar dayanaksız suçlamalar da fikir tartışmasını zayıflatır.', tipUz: 'Cümleyi sakin ve dengeli bir tonla tamamlayın.' },
    ],
    roleplaySpeaker: 'Nihan',
    roleplayPromptUz: 'Yapıcı bir eleştiriyi yıkıcı eleştiriden ayıran temel çizgi nedir?',
    suggestedReplies: [
      'Yapıcı eleştiri kişiye değil esere odaklanır ve somut gerekçelere dayanır.',
      'Gelişim için yol gösterir; hazır yargı vermek yerine düşünmeye davet eder.',
    ],
  },
  'c1-05': {
    titleUz: 'Diplomatik üslupla konuşun',
    scenarioUz: 'Hassas bir müzakerede temel ilkelerden ödün vermeden ölçülü ve nazik bir açıklama yapın.',
    phrases: [
      { uz: 'Karşılıklı saygı çerçevesinde yapıcı bir uzlaşmaya varmayı temenni ediyoruz.', tipUz: '“temenni” sözcüğünde çift “n” sesini yumuşak söyleyin.' },
      { uz: 'Temel ilkelerden ödün vermeden esnek çözümler üretmek mümkündür.', tipUz: '“ödün vermeden” ifadesini ölçülü ve kararlı telaffuz edin.' },
      { uz: 'Bu madde taraflar açısından açık ve bağlayıcı nitelik taşımaktadır.', tipUz: '“bağlayıcı”daki “ğ” önceki “a”yı hafifçe uzatır.' },
    ],
    roleplaySpeaker: 'Diplomat Murat Bey',
    roleplayPromptUz: 'Müzakerelerde hassas bir konuda karşı tarafı kırmadan nasıl itiraz edersiniz?',
    suggestedReplies: [
      'Önce ortak noktaları vurgular, ardından çekincelerimizi ölçülü bir dille ifade ederim.',
      'Nezaket kalıplarını koruyarak ilkelerimizden sapmadan alternatif öneri sunarım.',
    ],
  },
  'c1-06': {
    titleUz: 'Kürsüde hitabet alıştırması',
    scenarioUz: 'Duraklama, vurgu ve ses tonunu kullanarak dinleyicilere ilham veren bir konuşma yapın.',
    phrases: [
      { uz: 'Unutulmaz konuşmalar ezberlenmiş cümlelerden değil, gerçek samimiyetten doğar.', tipUz: '“değil” sözcüğünden sonra yarım saniyelik stratejik duraklama yapın.' },
      { uz: 'Sağlam mantık zihni ikna eder, doğru hikâye ise kalbe dokunur.', tipUz: '“kalbe dokunur” öbeğini daha sıcak ve sakin bir tonla söyleyin.' },
      { uz: 'Stratejik duraklamalar önemli mesajların bellekte yer etmesini sağlar.', tipUz: '“bellekte” sözcüğünde çift “l” net duyulsun.' },
    ],
    roleplaySpeaker: 'Eda',
    roleplayPromptUz: 'Topluluk önünde konuşurken heyecanı yönetmek için ne önerirsin?',
    suggestedReplies: [
      'Derin bir nefes alıp ilk cümleyi yavaş ve sakin söylemek çok işe yarıyor.',
      'Kusursuz olmaya değil, izleyiciyle samimi bir bağ kurmaya odaklanırım.',
    ],
  },
  'c1-07': {
    titleUz: 'Karşılaştırmalı dil bilimi söyleşisi',
    scenarioUz: 'Türkçe ve Özbekçenin yakınlığı ve “yalancı eş değerler” üzerine uzman gibi konuşun.',
    phrases: [
      { uz: 'Türkçe ve Özbekçe sondan eklemeli yapılarıyla ortak bir kökene sahiptir.', tipUz: '“sondan eklemeli” ifadesini net ve bilimsel bir tonla söyleyin.' },
      { uz: 'Yalancı eş değer kelimeler dikkat edilmezse aktarım hatalarına yol açabilir.', tipUz: '“eş değer” birleşiminde “ğ” yumuşakça uzatılır.' },
      { uz: 'Karşılaştırmalı yaklaşım iki kardeş dilin inceliklerini daha net görünür kılar.', tipUz: '“görünür kılar” sözcüklerini kararlı ve akıcı söyleyin.' },
    ],
    roleplaySpeaker: 'Dr. Timur',
    roleplayPromptUz: 'Bir Özbek öğrencinin Türkçe öğrenirken en çok neye dikkat etmesi gerekir?',
    suggestedReplies: [
      'Benzer görünen ama anlamı farklılaşmış yalancı eş değerlere dikkat etmelidir.',
      'Ses uyumu ve doğal İstanbul Türkçesi vurgusunu bol bol dinleyerek pekiştirmelidir.',
    ],
  },
  'c1-08': {
    titleUz: 'Liderlik ve inovasyon tartışması',
    scenarioUz: 'Modern yönetim, güven ortamı ve inovasyon hakkında bir lider olarak görüş bildirin.',
    phrases: [
      { uz: 'Çevik liderlik, çalışanlara yalnızca görev değil güven ve özerklik de tanır.', tipUz: '“özerklik” sözcüğündeki “ö” ve “k” seslerini net çıkarın.' },
      { uz: 'Çığır açan yenilikler hatadan korkulmayan ekiplerde filizlenir.', tipUz: '“çığır açan” ifadesindeki “ğ” ve “ı” seslerine dikkat edin.' },
      { uz: 'Uzun soluklu stratejiler kısa vadeli kazançlardan çok daha kalıcıdır.', tipUz: '“uzun soluklu” ifadesini akıcı ve vakur söyleyin.' },
    ],
    roleplaySpeaker: 'Sarp (Yatırımcı)',
    roleplayPromptUz: 'Yenilikçi bir ekibi yönetirken liderin en büyük önceliği ne olmalıdır?',
    suggestedReplies: [
      'Fikirlerin özgürce paylaşılabildiği psikolojik bir güven ortamı oluşturmaktır.',
      'Kısa vadeli baskı yerine ekibe net bir vizyon ve deneme alanı sunmaktır.',
    ],
  },
  'c1-09': {
    titleUz: 'Kültürel miras üzerine sunum',
    scenarioUz: 'İpek Yolu âlimleri ve ortak düşünce mirası hakkında gururla ve akıcılıkla konuşun.',
    phrases: [
      { uz: 'Tarihi İpek Yolu, ticaretin yanında bilimin ve sanatın da aktığı canlı bir köprüydü.', tipUz: '“İpek Yolu” ve “köprüydü” sözcüklerini net ve sıcak söyleyin.' },
      { uz: 'Semerkant, Buhara ve Anadolu kentleri ortak bir entelektüel birikim oluşturdu.', tipUz: '“entelektüel” sözcüğünü acele etmeden heceleyerek söyleyin.' },
      { uz: 'Bu mirası yaşatmak kültürler arası anlayışı güçlendiren çağdaş bir sorumluluktur.', tipUz: '“sorumluluktur” sözcüğünde kararlı ve vakur bir kapanış verin.' },
    ],
    roleplaySpeaker: 'Moderatör',
    roleplayPromptUz: 'Ortak düşünce mirasımız bugünün gençlerine nasıl ilham verebilir?',
    suggestedReplies: [
      'Bilimin sınır tanımadığını ve iş birliğinin büyük eserler doğurduğunu gösterir.',
      'Farklı kültürlere açıklık ve ortak değerlere saygı bilincini güçlendirir.',
    ],
  },
  'c1-10': {
    titleUz: 'Final ustalık konuşması (A1–C1)',
    scenarioUz: 'Kurs sonunda dil yolculuğunuzu özetleyin ve gelecekteki hedefinizi güvenle duyurun.',
    phrases: [
      { uz: 'Basit bir merhabayla başlayan bu yolculuk bana yepyeni bir pencere açtı.', tipUz: '“yepyeni” sözcüğündeki pekiştirme vurgusunu net verin.' },
      { uz: 'Artık yalnızca bilgi aktarmıyor, nüansları ve kültürel incelikleri de sezebiliyorum.', tipUz: '“nüansları” ve “incelikleri” sözcüklerini net söyleyin.' },
      { uz: 'Dilde gerçek ustalık, yaşam boyu merak ve süreklilikle devam eder.', tipUz: 'Son cümleyi güvenli ve törensel bir tonla tamamlayın.' },
    ],
    roleplaySpeaker: 'Akademi Müdürü',
    roleplayPromptUz: 'C1 düzeyine ulaşan biri olarak yeni başlayanlara tek bir öğüt verseniz ne derdiniz?',
    suggestedReplies: [
      'Hata yapmaktan korkmadan her gün küçük de olsa düzenli konuşma pratiği yapın.',
      'Dili sadece bir ders değil, yeni bir kültür ve dostluk köprüsü olarak görün.',
    ],
  },
};
