import type { ListeningPack } from './types.ts';

export const LISTENING_B2: Record<string, ListeningPack> = {
  'b2-01': {
    dialogue: [
      { speaker: 'Sunucu', textTr: 'Yeni kültür merkezi inşaatının ne zaman tamamlanacağı açıklandı mı?', textUz: 'Yangi madaniyat markazi qurilishi qachon yakunlanishi eʼlon qilindimi?' },
      { speaker: 'Mühendis', textTr: 'Evet, son rapora göre proje gelecek ayın sonunda hizmete açılacak.', textUz: 'Ha, oxirgi hisobotga koʻra loyiha kelasi oyning oxirida foydalanishga topshiriladi.' },
      { speaker: 'Sunucu', textTr: 'İçeride hangi alanlar oluşturuldu? Halkın ilgisi nasıl?', textUz: 'Ichkarida qanday maydonlar yaratildi? Aholining qiziqishi qanday?' },
      { speaker: 'Mühendis', textTr: 'Modern bir kütüphane, konferans salonu ve sergi alanları özenle tasarlandı.', textUz: 'Zamonaviy kutubxona, konferensiya zali va koʻrgazma maydonlari puxta loyihalashtirildi.' },
      { speaker: 'Sunucu', textTr: 'Çevre düzenlemesi kapsamında yeni ağaçlar da dikildi mi?', textUz: 'Atrof-muhitni obodonlashtirish doirasida yangi daraxtlar ham ekildimi?' },
      { speaker: 'Mühendis', textTr: 'Elbette, park bölümüne üç yüz fidan dikildi ve enerji tasarruflu aydınlatma kuruldu.', textUz: 'Albatta, bogʻ qismiga uch yuzta koʻchat ekildi va energiya tejovchi yoritish tizimi oʻrnatildi.' },
    ],
    listeningScriptTr:
      'Belediye tarafından yürütülen şehir yenileme projesi kapsamında tarihi kütüphane binası baştan sona restore edildi. Çalışmalar sırasında orijinal taş duvarlar korundu ve modern bir dijital arşiv sistemi kuruldu. Ayrıca tüm okuma salonları engelli bireylerin kolayca erişebileceği şekilde yeniden düzenlendi. Yetkililer, yenilenen kütüphanenin önümüzdeki pazartesi günü resmî bir törenle halkın kullanımına sunulacağını duyurdu.',
    listeningTranslationUz:
      'Hokimiyat tomonidan amalga oshirilayotgan shaharni yangilash loyihasi doirasida tarixiy kutubxona binosi boshidan oxirigacha taʼmirlandi. Ishlar davomida asl tosh devorlar saqlab qolindi va zamonaviy raqamli arxiv tizimi oʻrnatildi. Bundan tashqari, barcha oʻquv zallari nogironligi boʻlgan shaxslar osongina kira oladigan tarzda qayta jihozlandi. Masʼullar yangilangan kutubxona kelasi dushanba kuni rasmiy marosim bilan aholiga topshirilishini eʼlon qildi.',
    listeningQuestion: {
      promptUz: 'Taʼmirlash ishlari davomida kutubxonada qaysi muhim tizim oʻrnatildi?',
      options: [
        'Yangi restoran va kafe',
        'Zamonaviy raqamli arxiv tizimi',
        'Sport zali va basseyn',
        'Yerosti avtoturargohi',
      ],
      correctIndex: 1,
    },
  },
  'b2-02': {
    dialogue: [
      { speaker: 'Nehir', textTr: 'Bu kadar kısa sürede bütün ofisi nasıl düzenlettin?', textUz: 'Bunchalik qisqa vaqt ichida butun ofisni qanday tartibga keltirtirding?' },
      { speaker: 'Otabek', textTr: 'Profesyonel bir ekibe taşıma ve temizlik işlerini yaptırdık.', textUz: 'Professional jamoaga koʻchirish va tozalash ishlarini bajartirdik.' },
      { speaker: 'Nehir', textTr: 'Belgelerin çevirisi de yetişti mi?', textUz: 'Hujjatlarning tarjimasi ham ulgurdimi?' },
      { speaker: 'Otabek', textTr: 'Evet, sözleşmeleri yeminli tercümana çevirtip müdüre imzalattık bile.', textUz: 'Ha, shartnomalarni notarial tarjimonga tarjima qildirib, rahbarga imzolatib ham qoʻydik.' },
      { speaker: 'Nehir', textTr: 'Peki kırılan bilgisayar ekranı ne oldu?', textUz: 'Xoʻsh, singan kompyuter ekrani nima boʻldi?' },
      { speaker: 'Otabek', textTr: 'Onu da teknik servise tamir ettirdim, yarın sabah teslim edecekler.', textUz: 'Uni ham texnik xizmatda taʼmirlatdim, ertaga ertalab topshirishadi.' },
    ],
    listeningScriptTr:
      'Büyük bir uluslararası konferansı organize etmek ciddi bir planlama gerektirir. Etkinlikten haftalar önce davetiyeleri hazırlatıp konuklara ulaştırmak, salonun ses sistemini uzmanlara kontrol ettirmek gerekir. Konferans günü ise sunumların eşzamanlı olarak üç dile çevrilmesini sağlamak için deneyimli tercümanlar görevlendirilir. İyi bir yönetici, her işi kendi yapmak yerine doğru kişilere yaptırarak verimliliği artırır.',
    listeningTranslationUz:
      'Yirik xalqaro konferensiyani tashkil etish jiddiy rejalashtirishni talab qiladi. Tadbirdan haftalar oldin taklifnomalarni tayyorlatib mehmonlarga yetkazish, zalning ovoz tizimini mutaxassislarga tekshirtirish kerak. Konferensiya kuni esa taqdimotlarni bir vaqtning oʻzida uch tilga tarjima qildirish uchun tajribali tarjimonlar jalb etiladi. Yaxshi rahbar har bir ishni oʻzi bajarish oʻrniga toʻgʻri mutaxassislarga bajartirib samaradorlikni oshiradi.',
    listeningQuestion: {
      promptUz: 'Matn muallifining fikricha, yaxshi rahbar samaradorlikni qanday oshiradi?',
      options: [
        'Hamma ishni yolgʻiz oʻzi bajarish orqali',
        'Vazifalarni toʻgʻri mutaxassislarga bajartirish orqali',
        'Tadbir muddatini doim kechiktirish orqali',
        'Tarjima xizmatidan voz kechish orqali',
      ],
      correctIndex: 1,
    },
  },
  'b2-03': {
    dialogue: [
      { speaker: 'Elvin', textTr: 'Müdür toplantıda projeyle ilgili neler söyledi? Ben yetişemedim.', textUz: 'Rahbar yigʻilishda loyiha haqida nimalar dedi? Men ulgura olmadim.' },
      { speaker: 'Madina', textTr: 'Bütçenin onaylandığını ve çalışmaların hızla başlayacağını belirtti.', textUz: 'Byudjet tasdiqlanganini va ishlar tez surʼatda boshlanishini maʼlum qildi.' },
      { speaker: 'Elvin', textTr: 'Teslim tarihi konusunda bir değişiklik olup olmadığını sordu mu?', textUz: 'Topshirish sanasi borasida oʻzgarish bor-yoʻqligini soʻradimi?' },
      { speaker: 'Madina', textTr: 'Evet, ekibin takvime uyup uymayacağını merak ettiğini söyledi.', textUz: 'Ha, jamoa jadvalga amal qila olish-olmasligiga qiziqayotganini aytdi.' },
      { speaker: 'Elvin', textTr: 'Bizim bölüm hakkında özel bir yorum yaptı mı?', textUz: 'Bizning boʻlim haqida alohida izoh bildirdimi?' },
      { speaker: 'Madina', textTr: 'Önceki raporu çok başarılı bulduğunu ve herkese teşekkür ettiğini iletti.', textUz: 'Oldingi hisobotni juda muvaffakiyatli deb topganini va hammaga minnatdorchilik bildirganini yetkazdi.' },
    ],
    listeningScriptTr:
      'Dün akşam yapılan basın toplantısında bakanlık sözcüsü, yeni eğitim reformunun önümüzdeki sonbaharda yürürlüğe gireceğini açıkladı. Sözcü, öğretmenlerin mesleki gelişimine yönelik ücretsiz programların artırılacağını ve kırsal bölgelerdeki okullara hızlı internet bağlanacağını vurguladı. Ayrıca gazetecilerin sorularını yanıtlarken, uygulamanın ilk yılında pilot okullardan düzenli geri bildirim alınacağını da sözlerine ekledi.',
    listeningTranslationUz:
      'Kecha kechqurun boʻlib oʻtgan matbuot anjumanida vazirlik matbuot kotibi yangi taʼlim islohoti kelasi kuzda kuchga kirishini eʼlon qildi. Kotib oʻqituvchilarning kasbiy rivojlanishiga qaratilgan bepul dasturlar koʻpaytirilishini va qishloq hududlaridagi maktablarga tezkor internet ulanishini taʼkidladi. Shuningdek, jurnalistlarning savollariga javob berar ekan, dasturning birinchi yilida tajriba maktablaridan muntazam fikr-mulohaza olinishini ham qoʻshimcha qildi.',
    listeningQuestion: {
      promptUz: 'Vazirlik kotibi qishloq hududlaridagi maktablar haqida nima dedi?',
      options: [
        'Ular yopilishini aytdi',
        'Ularga tezkor internet ulanishini taʼkidladi',
        'Dars soatlari qisqartirilishini bildirdi',
        'Faqat yozda ishlashini eʼlon qildi',
      ],
      correctIndex: 1,
    },
  },
  'b2-04': {
    dialogue: [
      { speaker: 'Cem', textTr: 'Yoğun trafiğe rağmen zamanında yetişebildin, tebrik ederim!', textUz: 'Qattiq tirbandlikka qaramay oʻz vaqtida yetib kela olding, tabriklayman!' },
      { speaker: 'Farida', textTr: 'Evden erken çıktığım hâlde köprüde neredeyse kırk dakika bekledim.', textUz: 'Uydan barvaqt chiqqan boʻlsam ham, koʻprikda deyarli qirq daqiqa kutdim.' },
      { speaker: 'Cem', textTr: 'Yorgun görünmene rağmen enerjin yerinde maşallah.', textUz: 'Charchagan koʻrinsang ham, gʻayrating joyida mashaalloh.' },
      { speaker: 'Farida', textTr: 'Bu toplantı benim için çok önemli. Bütün zorluklara rağmen projeyi bitirmek istiyorum.', textUz: 'Bu yigʻilish men uchun juda muhim. Barcha qiyinchiliklarga qaramay loyihani tugatmoqchiman.' },
      { speaker: 'Cem', textTr: 'Ayrıca daha önce bu alanda çalışmadığın hâlde müthiş bir analiz hazırlamışsın.', textUz: 'Bundan tashqari, avval bu sohada ishlamagan boʻlsang ham ajoyib tahlil tayyorlabsan.' },
      { speaker: 'Farida', textTr: 'Teşekkürler, çok araştırdım ama değdi.', textUz: 'Rahmat, koʻp izlandim, lekin bunga arzidi.' },
    ],
    listeningScriptTr:
      'İklim değişikliğinin etkileri her geçen yıl daha net hissedilmesine rağmen küresel ölçekte atılan adımlar hâlâ yeterli değil. Birçok ülke yenilenebilir enerjiye yatırım yaptığını bildirdiği hâlde fosil yakıt kullanımı yüksek seviyede seyrediyor. Uzmanlar, ekonomik maliyetlerden endişe edilmesine karşın uzun vadede temiz enerjiye geçmenin hem çevre hem de toplum sağlığı için tek çıkış yolu olduğunu savunuyor.',
    listeningTranslationUz:
      'Iqlim oʻzgarishining taʼsiri yil sayin aniqroq sezilishiga qaramay, global miqyosda qoʻyilayotgan qadamlar hanuz yetarli emas. Koʻplab davlatlar qayta tiklanuvchi energiyaga sarmoya kiritayotganini bildirgan boʻlsa-da, qazib olinadigan yoqilgʻidan foydalanish yuqori darajada qolmoqda. Mutaxassislar iqtisodiy xarajatlardan xavotir olinishiga qaramay, uzoq muddatda toza energiyaga oʻtish ham atrof-muhit, ham jamiyat salomatligi uchun yagona chiqish yoʻli ekanini taʼkidlashmoqda.',
    listeningQuestion: {
      promptUz: 'Mutaxassislarning fikricha, uzoq muddatda toza energiyaga oʻtish nima uchun yagona yoʻl?',
      options: [
        'Neft narxini oshirish uchun',
        'Ham atrof-muhit, ham jamiyat salomatligi uchun',
        'Qish faslini uzaytirish uchun',
        'Zavodlarni butunlay yopish uchun',
      ],
      correctIndex: 1,
    },
  },
  'b2-05': {
    dialogue: [
      { speaker: 'Dr. Kaya', textTr: 'Araştırma sonuçlarını grafiklerle desteklememiz izleyiciyi daha kolay ikna eder.', textUz: 'Tadqiqot natijalarini grafiklar bilan asoslashimiz tinglovchini osonroq ishontiradi.' },
      { speaker: 'Sitora', textTr: 'Kesinlikle hocam. İlk bölümde yöntemi ve örneklem grubunu özetleyeceğim.', textUz: 'Albatta ustoz. Birinchi boʻlimda usul va tadqiqot guruhini qisqacha bayon qilaman.' },
      { speaker: 'Dr. Kaya', textTr: 'Verilerde dikkat çeken en önemli bulgu neydi?', textUz: 'Maʼlumotlarda eʼtiborni tortgan eng muhim natija nima edi?' },
      { speaker: 'Sitora', textTr: 'Düzenli dinleme pratiği yapan öğrencilerin konuşma puanı yüzde otuz beş daha yüksek çıktı.', textUz: 'Muntazam tinglash mashqlarini bajargan talabalarning gapirish bali oʻttiz besh foiz yuqoriroq chiqdi.' },
      { speaker: 'Dr. Kaya', textTr: 'Bu son derece çarpıcı bir veri. Sonuç kısmında kısıtlılıklardan da kısaca söz et.', textUz: 'Bu nihoyatda taʼsirli maʼlumot. Xulosa qismida cheklovlar haqida ham qisqacha aytib oʻt.' },
      { speaker: 'Sitora', textTr: 'Önerileriniz için teşekkür ederim, slaytları bu akşam güncelleyeceğim.', textUz: 'Tavsiyalaringiz uchun rahmat, slaydlarni bugun kechqurun yangilayman.' },
    ],
    listeningScriptTr:
      'Bugünkü sunumumuzda, yabancı dil öğreniminde düzenli tekrarın ve bağlam temelli eğitimin hafıza üzerindeki kalıcı etkilerini inceleyeceğiz. Yapılan saha araştırmasına göre, kelimeleri tek başına liste hâlinde ezberleyen öğrenciler dört hafta sonra bu sözcüklerin yarısından fazlasını unutmaktadır. Buna karşılık aynı kelimeleri diyalog ve dinleme metinleri içinde kullanan grupta hatırlama oranı yüzde seksenin üzerinde seyretmektedir.',
    listeningTranslationUz:
      'Bugungi taqdimotimizda chet tilini oʻrganishda muntazam takrorlash va kontekstga asoslangan taʼlimning xotiraga uzoq muddatli taʼsirini koʻrib chiqamiz. Oʻtkazilgan amaliy tadqiqotga koʻra, soʻzlarni alohida roʻyxat holida yodlagan talabalar toʻrt haftadan keyin ularning yarmidan koʻpini unutishmoqda. Aksincha, oʻsha soʻzlarni dialog va tinglash matnlari ichida qoʻllagan guruhda eslab qolish darajasi sakson foizdan yuqori boʻlmoqda.',
    listeningQuestion: {
      promptUz: 'Tadqiqotga koʻra, soʻzlarni dialog va tinglash matnlari ichida qoʻllagan guruhda eslab qolish darajasi qancha?',
      options: [
        'Yigirma foiz atrofida',
        'Ellik foizdan kam',
        'Sakson foizdan yuqori',
        'Yüz foizga teng',
      ],
      correctIndex: 2,
    },
  },
  'b2-06': {
    dialogue: [
      { speaker: 'Hülya', textTr: 'Dün uçağı kaçırdığımıza hâlâ inanamıyorum.', textUz: 'Kecha samolyotga ulgura olmaganimizga hanuz ishonmayapman.' },
      { speaker: 'Timur', textTr: 'Biraz daha erken çıksaydık kesinlikle yetişirdik.', textUz: 'Biroz ertaroq chiqqanimizda, albatta ulgurardik.' },
      { speaker: 'Hülya', textTr: 'Üstelik yedek planımız da olsaydı o kadar stres yaşamazdık.', textUz: 'Ustiga-ustak zaxira rejamiz ham boʻlganida, bunchalik stress chekmasdik.' },
      { speaker: 'Timur', textTr: 'Haklısın. Ben de trafiğe bakmadan yola çıkmazsam iyi olurdu.', textUz: 'Haqsan. Men ham tirbandlikka qaramasdan yoʻlga chiqmaganim yaxshiroq edi.' },
      { speaker: 'Hülya', textTr: 'Neyse ki hava yolu şirketi bizi bugünkü uçuşa aktardı.', textUz: 'Xayriyatki, aviakompaniya bizni bugungi reysga oʻtkazib berdi.' },
      { speaker: 'Timur', textTr: 'Bu bize iyi bir ders oldu. Bir daha asla son dakikaya bırakmayacağız.', textUz: 'Bu bizga yaxshi saboq boʻldi. Boshqa hech qachon oxirgi daqiqaga qoldirmaymiz.' },
    ],
    listeningScriptTr:
      'Geçmişe baktığımızda herkesin “keşke” dediği anlar vardır. Genç girişimci Kerem, ilk projesini piyasaya sürmeden önce kapsamlı bir müşteri araştırması yapsaydı bu kadar büyük bir mali kayıp yaşamayacağını söylüyor. Ayrıca deneyimli bir mentordan destek alsaydı hatalarını çok daha erken fark edebilirdi. Yine de Kerem pes etmiyor; bu tecrübe olmasaydı bugünkü başarılı şirketini kuramayacağına inanıyor.',
    listeningTranslationUz:
      'Oʻtmishga nazar tashlaganimizda hamma “qaniydi” deydigan lahzalar boʻladi. Yosh tadbirkor Kerem birinchi loyihasini bozorga chiqarishdan oldin keng qamrovli mijoz tadqiqoti oʻtkazganida, bunchalik katta moliyaviy zarar koʻrmasligini aytmoqda. Shuningdek, tajribali ustozdan yordam olganida, xatolarini ancha erta payqay olar edi. Shunday boʻlsa-da, Kerem taslim boʻlmayapti; bu tajriba boʻlmaganida bugungi muvaffakiyatli kompaniyasini qura olmasligiga ishonadi.',
    listeningQuestion: {
      promptUz: 'Kerem birinchi loyihasida nimani amalga oshirganida katta zarar koʻrmasdi?',
      options: [
        'Bozorga chiqarishdan oldin keng qamrovli mijoz tadqiqoti oʻtkazganida',
        'Hech kim bilan maslahatlashmaganida',
        'Loyihani umuman boshlamaganida',
        'Reklama xarajatlarini nolga tushirganida',
      ],
      correctIndex: 0,
    },
  },
  'b2-07': {
    dialogue: [
      { speaker: 'Yönetici', textTr: 'Bu e-postayı göndermeden önce üslubunu biraz daha resmî yapalım.', textUz: 'Bu elektron xatni yuborishdan oldin uslubini biroz rasmiyroq qilaylik.' },
      { speaker: 'Zilola', textTr: 'Tabii efendim. “Selam” yerine “Sayın Yetkili” ile başlasam uygun olur mu?', textUz: 'Albatta. “Salom” oʻrniga “Hurmatli Masʼul” deb boshlasam maʼqul boʻladimi?' },
      { speaker: 'Yönetici', textTr: 'Çok daha profesyonel olur. Ekleri de tek tek belirtmeyi unutma.', textUz: 'Ancha professionalroq boʻladi. Ilovalarni ham bitta-bitta koʻrsatib oʻtishni unutma.' },
      { speaker: 'Zilola', textTr: 'Toplantı tarihini teyit etmeleri için nasıl bir cümle kurayım?', textUz: 'Uchrashuv sanasini tasdiqlashlari uchun qanday gap tuzay?' },
      { speaker: 'Yönetici', textTr: '“Uygunluğunuzu cuma gününe kadar bildirmenizi rica ederiz” yazabilirsin.', textUz: '“Oʻzingizga qulay vaqtni juma kunigacha maʼlum qilishingizni soʻraymiz” deb yozishing mumkin.' },
      { speaker: 'Zilola', textTr: 'Anladım, kapanışa da “Saygılarımla” ve iletişim bilgilerimi ekleyip hemen göndereyim.', textUz: 'Tushundim, yakuniga ham “Hurmat bilan” va aloqa maʼlumotlarimni qoʻshib darhol yuboray.' },
    ],
    listeningScriptTr:
      'Sayın İlgili, firmamızın yeni dönem iş birliği teklifini değerlendirmek üzere sizleri 15 Mayıs tarihinde gerçekleştireceğimiz çevrimiçi toplantıya davet ediyoruz. Ekteki dosyada proje kapsamı, tahmini bütçe ve uygulama takvimi ayrıntılı olarak sunulmuştur. Konuyla ilgili sorularınızı veya alternatif tarih önerilerinizi tarafımıza iletmenizden memnuniyet duyarız. İlginiz ve iş birliğiniz için şimdiden teşekkür eder, saygılarımızı sunarız.',
    listeningTranslationUz:
      'Hurmatli mutasaddi, firmamizning yangi davr hamkorlik taklifini koʻrib chiqish uchun sizni 15-may kuni oʻtkaziladigan onlayn uchrashuvga taklif qilamiz. Ilova qilingan faylda loyiha koʻlami, taxminiy byudjet va amalga oshirish jadvali batafsil taqdim etilgan. Mavzu yuzasidan savollaringiz yoki muqobil sana takliflaringizni bizga yuborishingizdan mamnun boʻlamiz. Eʼtiboringiz va hamkorligingiz uchun oldindan minnatdorchilik bildirib, hurmatimizni izhor etamiz.',
    listeningQuestion: {
      promptUz: 'Rasmiy xatga ilova qilingan faylda qanday maʼlumotlar bor?',
      options: [
        'Xodimlarning tugʻilgan kunlari roʻyxati',
        'Loyiha koʻlami, taxminiy byudjet va amalga oshirish jadvali',
        'Faqat kompaniya manzili',
        'Oʻtgan yilgi reklama suratlari',
      ],
      correctIndex: 1,
    },
  },
  'b2-08': {
    dialogue: [
      { speaker: 'Melis', textTr: 'İki ülke arasındaki görüşmeler nasıl sonuçlandı?', textUz: 'Ikki davlat oʻrtasidagi muzokaralar qanday yakunlandi?' },
      { speaker: 'Davron', textTr: 'Heyetler uzun süre tartıştı ama sonunda ortak bir anlaşmaya varıldı.', textUz: 'Delegatsiyalar uzoq tortishishdi, ammo oxirida umumiy kelishuvga erishildi.' },
      { speaker: 'Melis', textTr: 'Artık iki taraf sık sık yazışıp bilgi paylaşacak mı?', textUz: 'Endi ikkala tomon tez-tez yozishib maʼlumot almashadimi?' },
      { speaker: 'Davron', textTr: 'Evet, hatta uzmanlar ayda bir yüz yüze görüşecekler.', textUz: 'Ha, hatto mutaxassislar oyiga bir marta yuzma-yuz uchrashishadi.' },
      { speaker: 'Melis', textTr: 'Sen de toplantıya iyi hazırlandın mı?', textUz: 'Sen ham yigʻilishga yaxshi tayyorlandingmi?' },
      { speaker: 'Davron', textTr: 'İki gündür bütün belgelere çalışıp hazırlandım, artık kendime güveniyorum.', textUz: 'Ikki kundan beri barcha hujjatlarni oʻrganib tayyorlandim, endi oʻzimga ishonaman.' },
    ],
    listeningScriptTr:
      'İnsan ilişkilerinde karşılıklı anlayış büyük önem taşır. Bazen küçük bir yanlış anlaşılmadan dolayı arkadaşlar küser ama oturup sakinçe konuştuklarında sorun hemen çözülür. Aynı şekilde iş yerinde çalışanlar birbiriyle yardımlaştığında ve fikir alışverişinde bulunduğunda ekip ruhu güçlenir. Kişinin önce kendini sorgulayıp özeleştiri yapabilmesi ise olgun bir iletişimin en önemli göstergesidir.',
    listeningTranslationUz:
      'Inson munosabatlarida oʻzaro tushunish katta ahamiyatga ega. Baʼzan kichik tushunmovchilik tufayli doʻstlar xafa boʻlishadi, lekin oʻtirib xotirjam gaplashishganda muammo darhol hal boʻladi. Xuddi shuningdek, ish joyida xodimlar bir-biriga yordamlashganda va fikr almashganda jamoa ruhi mustahkamlanadi. Shaxsning avvalo oʻzini tanqidiy baholab, oʻzini tahlil qila olishi esa yetuk muloqotning eng muhim koʻrsatkichidir.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, yetuk muloqotning eng muhim koʻrsatkichi nima?',
      options: [
        'Boshqalarni tez-tez ayblash',
        'Oʻzini tanqidiy baholab, oʻzini tahlil qila olish',
        'Fikr almashishdan qochish',
        'Har doim sukut saqlash',
      ],
      correctIndex: 1,
    },
  },
  'b2-09': {
    dialogue: [
      { speaker: 'Onur', textTr: 'Sosyal medyada okuduğun her habere hemen inanıyor musun?', textUz: 'Ijtimoiy tarmoqlarda oʻqigan har bir yangilikka darhol ishonasanmi?' },
      { speaker: 'Shahlo', textTr: 'Asla! Önce haberin kaynağını ve başka güvenilir siteleri kontrol ediyorum.', textUz: 'Aslo! Avval xabarning manbasini va boshqa ishonchli saytlarni tekshiraman.' },
      { speaker: 'Onur', textTr: 'Doğru yapıyorsun. Yapay zekâ sayesinde artık sahte görseller çok gerçekçi görünüyor.', textUz: 'Toʻgʻri qilasan. Sunʼiy intellekt tufayli endi soxta suratlar juda haqiqiydek koʻrinmoqda.' },
      { speaker: 'Shahlo', textTr: 'Peki teknoloji çevre sorunlarını çözmeye de yardımcı olabilir mi sence?', textUz: 'Xoʻsh, texnologiya ekologik muammolarni hal qilishga ham yordam bera oladimi, seningcha?' },
      { speaker: 'Onur', textTr: 'Elbette! Akıllı enerji şebekeleri ve geri dönüşüm robotları şimdiden büyük fayda sağlıyor.', textUz: 'Albatta! Aqlli energiya tarmoqlari va qayta ishlash robotlari hozirdanoq katta foyda keltirmoqda.' },
      { speaker: 'Shahlo', textTr: 'Yani teknolojiyi hem bilinçli hem de doğayı koruyacak şekilde kullanmalıyız.', textUz: 'Demak, texnologiyadan ham ongli ravishda, ham tabiatni asraydigan tarzda foydalanishimiz kerak.' },
    ],
    listeningScriptTr:
      'Dijital çağda bilgiye erişim saniyeler içinde gerçekleşiyor; ancak bilgi kirliliği de aynı hızla yayılıyor. Medya okuryazarlığı artık yalnızca gazeteciler için değil, her vatandaş için temel bir beceri hâline geldi. Öte yandan sürdürülebilir teknoloji projeleri sayesinde karbon salınımını ölçmek ve su tüketimini optimize etmek mümkün oluyor. Geleceğimiz, teknolojiyi ne kadar etik kullandığımıza bağlıdır.',
    listeningTranslationUz:
      'Raqamli asrda axborotga kirish soniyalar ichida amalga oshmoqda; biroq soxta axborotlar ham xuddi shunday tezlikda tarqalmoqda. Media savodxonlik endi faqat jurnalistlar uchun emas, har bir fuqaro uchun asosiy koʻnikmaga aylandi. Boshqa tomondan, barqaror texnologiya loyihalari tufayli uglerod chiqindilarini oʻlchash va suv sarfini optimallashtirish mumkin boʻlmoqda. Kelajagimiz texnologiyadan qanchalik axloqli foydalanishimizga bogʻliq.',
    listeningQuestion: {
      promptUz: 'Audio tahlilga koʻra, media savodxonlik endi kimlar uchun asosiy koʻnikmaga aylandi?',
      options: [
        'Faqat dasturchilar uchun',
        'Har bir fuqaro uchun',
        'Faqat jurnalistlar uchun',
        'Faqat maktab oʻqituvchilari uchun',
      ],
      correctIndex: 1,
    },
  },
  'b2-10': {
    dialogue: [
      { speaker: 'Sinan', textTr: 'Uzaktan çalışma bence ofiste çalışmaktan çok daha verimli.', textUz: 'Masofadan ishlash, menimcha, ofisda ishlashdan ancha samaraliroq.' },
      { speaker: 'Dilnoza', textTr: 'Haklı olduğun noktalar var ancak ekip içi dayanışmanın zayıfladığını da göz ardı edemeyiz.', textUz: 'Haq boʻlgan jihatlaring bor, biroq jamoa ichidagi birdamlik sustlashayotganini ham eʼtibordan chetda qoldirolmaymiz.' },
      { speaker: 'Sinan', textTr: 'Peki yolda kaybedilen iki saati nasıl değerlendiriyorsun?', textUz: 'Xoʻsh, yoʻlda yoʻqotiladigan ikki soatni qanday baholaysan?' },
      { speaker: 'Dilnoza', textTr: 'Bu kesinlikle büyük bir avantaj. Tam da bu yüzden hibrit model bana daha mantıklı geliyor.', textUz: 'Bu albatta katta ustunlik. Aynan shuning uchun gibrid model menga mantiqliroq koʻrinadi.' },
      { speaker: 'Sinan', textTr: 'Haftada iki gün ofiste buluşup üç gün evden çalışmak fena fikir değil.', textUz: 'Haftada ikki kun ofisda uchrashib, uch kun uydan ishlash yomon fikr emas.' },
      { speaker: 'Dilnoza', textTr: 'Gördüğün gibi, iki yaklaşımın da güçlü yönlerini birleştirerek dengeli bir çözüm bulabiliriz.', textUz: 'Koʻrganingdek, ikkala yondashuvning ham kuchli tomonlarini birlashtirib, muvozanatli yechim topishimiz mumkin.' },
    ],
    listeningScriptTr:
      'Etkili bir tartışma, karşımızdaki kişiyi susturmak değil, fikirlerimizi mantıklı kanıtlarla savunabilmektir. İkna edici konuşmacılar önce karşı görüşü dikkatle dinler ve ortak noktaları vurgular. Ardından “sizin de belirttiğiniz gibi” gibi köprü ifadeler kullanarak kendi tezini somut örneklerle destekler. Saygılı ve yapıcı bir üslup benimsendiğinde, en sert görüş ayrılıkları bile verimli bir uzlaşıya dönüşebilir.',
    listeningTranslationUz:
      'Samarali bahs-munozara qarshimizdagi odamni jim qilish emas, balki fikrlarimizni mantiqiy dalillar bilan himoya qila olishdir. Ishontiruvchi notiqlar avvalo qarshi fikrni diqqat bilan tinglashadi va umumiy nuqtalarni taʼkidlashadi. Soʻngra “siz ham qayd etganingizdek” kabi bogʻlovchi iboralardan foydalanib, oʻz tezisini aniq misollar bilan asoslashadi. Hurmatli va konstruktiv uslub tanlanganda eng keskin fikr ayriliklari ham samarali kelishuvga aylanishi mumkin.',
    listeningQuestion: {
      promptUz: 'Ishontiruvchi notiqlar oʻz dalillarini aytishdan OLDIN nima qilishadi?',
      options: [
        'Ovozini baland koʻtarishadi',
        'Qarshi fikrni diqqat bilan tinglab, umumiy nuqtalarni taʼkidlashadi',
        'Munozarani toʻxtatishadi',
        'Mavzuni butunlay oʻzgartirishadi',
      ],
      correctIndex: 1,
    },
  },
};
