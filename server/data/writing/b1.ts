import type { ServerWritingPack } from './types.ts';

export const WRITING_B1: Record<string, ServerWritingPack> = {
  'b1-01': {
    titleUz: 'Vaqtni samarali boshqarish haqida maslahat',
    scenarioUz:
      'Doʻstingiz vaqti yetishmayotganidan shikoyat qildi. Unga kunlik reja tuzish va vaqtni toʻgʻri taqsimlash boʻyicha amaliy xat yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'zamanı yönetmek', uz: 'vaqtni boshqarish', match: ['zaman', 'plan'] },
      { tr: 'öncelik', uz: 'ustuvorlik', match: ['öncelik', 'önemli'] },
      { tr: 'mola vermek', uz: 'tanaffus qilish', match: ['mola', 'dinlen'] },
      { tr: 'tavsiye ederim', uz: 'tavsiya etaman', match: ['tavsiye', 'öneri', 'faydalı'] },
    ],
    checklistUz: [
      'Kamida 3 ta amaliy maslahat bering',
      'Sabab-oqibat bogʻlovchilaridan (çünkü, bu yüzden) foydalaning',
      'Oʻz tajribangizdan qisqa misol keltiring',
    ],
    modelAnswerTr:
      'Sevgili arkadaşım, zamanı yönetmek için önce günlük bir yapılacaklar listesi hazırlamanı tavsiye ederim. En önemli işlere öncelik verirsen gün içinde daha az stres yaşarsın. Ayrıca çalışırken her kırk beş dakikada bir kısa mola vermek dikkati artırıyor. Ben bu yöntemi kullanmaya başladığımdan beri hem derslerime hem de dinlenmeye rahatça vakit ayırabiliyorum.',
    modelAnswerUz:
      'Aziz doʻstim, vaqtni boshqarish uchun avval kunlik bajariladigan ishlar roʻyxatini tuzishingni tavsiya etaman. Eng muhim ishlarga ustuvorlik bersang, kun davomida kamroq stress sezasan. Bundan tashqari, ishlash paytida har qirq besh daqiqada qisqa tanaffus qilish diqqatni oshiradi. Men bu usuldan foydalana boshlaganimdan beri ham darslarimga, ham dam olishga bemalol vaqt ajrata olyapman.',
  },
  'b1-02': {
    titleUz: 'Agar shahrimizda bitta oʻzgarish qila olsam',
    scenarioUz:
      'Shart mayli (-sa/-se) yordamida oʻz shahringizni yashash uchun yanada qulayroq qilish haqida kichik insho yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'olsaydı', uz: 'boʻlganida edi', match: ['olsa', 'imkân', 'fırsat'] },
      { tr: 'yeşil alan', uz: 'yashil hudud', match: ['yeşil', 'park', 'ağaç'] },
      { tr: 'bisiklet yolu', uz: 'velosiped yoʻlagi', match: ['bisiklet', 'ulaşım', 'trafik'] },
      { tr: 'daha yaşanabilir', uz: 'yashash uchun qulayroq', match: ['yaşanabilir', 'rahat', 'huzurlu', 'temiz'] },
    ],
    checklistUz: [
      'Shart mayli (-sa/-se) shakllarini kamida 2 marta ishlating',
      'Kamida 2 ta aniq oʻzgarish taklif qiling',
      'Bu oʻzgarish odamlar hayotiga qanday taʼsir qilishini yozing',
    ],
    modelAnswerTr:
      'Şehrimizde bir değişiklik yapma imkânım olsaydı, önce yeşil alanları ve parkları çoğaltırdım. Ayrıca ana caddelerde güvenli bisiklet yolları açılsaydı insanlar işe daha rahat gider ve trafik azalırdı. Bunun yanında kütüphanelerin sayısı artsa gençler için harika çalışma ortamları oluşurdu. Kısacası, bu adımlar şehrimizi çok daha yaşanabilir bir yer hâline getirirdi.',
    modelAnswerUz:
      'Shahrimizda bitta oʻzgarish qilish imkonim boʻlganida edi, avval yashil hududlar va bogʻlarni koʻpaytirgan boʻlardim. Shuningdek, asosiy koʻchalarda xavfsiz velosiped yoʻlaklari ochilsa, odamlar ishga qulayroq borar va tirbandlik kamayar edi. Shu bilan birga, kutubxonalar soni oshsa, yoshlar uchun ajoyib oʻqish muhiti yaratilar edi. Qisqasi, bu qadamlar shahrimizni yashash uchun ancha qulay maskanga aylantirgan boʻlardi.',
  },
  'b1-03': {
    titleUz: 'Kichik bir yaxshilik hikoyasi',
    scenarioUz:
      'Oʻtmishda koʻrgan yoki eshitgan bir yaxshilik voqeasini hikoya zamoni (-mış/-miş yoki -dı/-di) yordamida qisqa hikoya qilib yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'bir gün', uz: 'bir kuni', match: ['bir gün', 'geçenlerde', 'yıllar önce'] },
      { tr: 'yardım etmiş', uz: 'yordam bergan', match: ['yardım', 'destek'] },
      { tr: 'teşekkür', uz: 'minnatdorchilik', match: ['teşekkür', 'mutlu', 'gülümse'] },
      { tr: 'unutamadım', uz: 'unuta olmadim', match: ['unut', 'hatırla', 'ders', 'iyilik'] },
    ],
    checklistUz: [
      'Voqeani boshlanish, rivoj va yakun bilan yozing',
      'Oʻtgan zamon shakllarini izchil qoʻllang',
      'Bu hikoyadan qanday xulosa chiqarganingizni qoʻshing',
    ],
    modelAnswerTr:
      'Bir gün yağmurlu bir akşamda yaşlı bir amca elindeki ağır poşetlerle karşıya geçmeye çalışıyordu. Yanından geçen genç bir öğrenci hemen durmuş ve poşetleri taşıyarak ona yardım etmiş. Hatta otobüs durağına kadar birlikte yürümüşler. Yaşlı amca ona içtenlikle teşekkür edip hayır duası vermiş. Küçük bir iyilik bile insanın bütün gününü güzelleştirebiliyor.',
    modelAnswerUz:
      'Bir kuni yomgʻirli oqshomda keksa bir amaki qoʻlidagi ogʻir xaltalar bilan yoʻldan oʻtishga harakat qilayotgan edi. Yonidan oʻtayotgan yosh talaba darhol toʻxtab, xaltalarni koʻtarib unga yordam bergan. Hatto avtobus bekatigacha birga yurishgan. Keksa amaki unga chin dildan rahmat aytib duo qilgan. Kichik bir yaxshilik ham insonning butun kunini goʻzallashtira oladi.',
  },
  'b1-04': {
    titleUz: 'Unutilmas safar taassurotnomasi',
    scenarioUz:
      'Kemada, poyezdda yoki avtobusda qilgan bir safaringiz haqida sayohat kundaligi (blog posti) uslubida yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'yolculuk', uz: 'sayohat', match: ['yolculuk', 'gezi', 'seyahat'] },
      { tr: 'manzara', uz: 'manzara', match: ['manzara', 'güneş', 'deniz', 'dağ'] },
      { tr: 'huzurlu', uz: 'osoyishta', match: ['huzur', 'keyif', 'harika', 'güzel'] },
      { tr: 'deneyim', uz: 'tajriba', match: ['deneyim', 'anı', 'hatıra'] },
    ],
    checklistUz: [
      'Transport turini va manzarani tasvirlang',
      'His-tuygʻularingizni ifodalovchi sifatlarni ishlating',
      'Boshqalarga tavsiya bilan yakunlang',
    ],
    modelAnswerTr:
      'İstanbul’da vapurla Boğaz yolculuğu yapmak benim için eşsiz bir deneyimdi. Güvertede otururken sıcak bir çay içtim ve denizin serin rüzgârını hissettim. Gün batımında şehrin ışıkları ve tarihi yapılar harika bir manzara oluşturdu. Bu sakin ve huzurlu yolculuk bütün yorgunluğumu aldı. Şehri ziyaret eden herkese vapura binmelerini mutlaka öneririm.',
    modelAnswerUz:
      'Istanbulda kema bilan Boʻgʻoz boʻylab sayohat qilish men uchun betakror tajriba boʻldi. Kemaning ochiq qismida oʻtirib issiq choy ichdim va dengizning salqin shabadasini his qildim. Quyosh botishida shahar chiroqlari va tarixiy binolar ajoyib manzara hosil qildi. Bu sokin va osoyishta sayohat butun charchogʻimni oldi. Shaharga tashrif buyurgan har kimga kemaga minishni albatta tavsiya qilaman.',
  },
  'b1-05': {
    titleUz: 'Masofaviy taʼlimning afzallik va kamchiliklari',
    scenarioUz:
      'Onlayn va yuzma-yuz oʻqishni taqqoslab, qaysi biri sizga qulayroq ekanini asoslab yozing.',
    minWords: 40,
    recommendedWords: '40–70 soʻz',
    keyPhrases: [
      { tr: 'uzaktan eğitim', uz: 'masofaviy taʼlim', match: ['uzaktan', 'çevrim içi', 'online'] },
      { tr: 'avantaj', uz: 'afzallik', match: ['avantaj', 'fayda', 'olumlu'] },
      { tr: 'buna karşın', uz: 'bunga qarshi', match: ['buna karşın', 'ancak', 'öte yandan', 'ama'] },
      { tr: 'yüz yüze', uz: 'yuzma-yuz', match: ['yüz yüze', 'sınıf'] },
    ],
    checklistUz: [
      'Kamida 2 ta afzallik va 1–2 ta kamchilik yozing',
      'Qiyoslash bogʻlovchilarini (ancak, öte yandan) ishlating',
      'Oʻz shaxsiy xulosangizni aniq bildiring',
    ],
    modelAnswerTr:
      'Uzaktan eğitim günümüzde öğrencilere büyük esneklik sağlıyor. En önemli avantajı yolda vakit kaybetmeden dünyanın her yerinden derslere katılabilmektir. Öte yandan, yüz yüze iletişimin eksikliği bazen motivasyonu düşürebiliyor ve dikkat dağılabiliyor. Bence en verimli model, teorik dersleri çevrim içi yaparken uygulamalı çalışmaları sınıfta yüz yüze gerçekleştirmektir.',
    modelAnswerUz:
      'Masofaviy taʼlim bugungi kunda talabalarga katta qulaylik bermoqda. Eng muhim afzalligi yoʻlda vaqt yoʻqotmasdan dunyoning istalgan nuqtasidan darslarda qatnasha olishdir. Boshqa tomondan, yuzma-yuz muloqotning yetishmasligi baʼzan ishtiyoqni tushirishi va diqqatni chalgʻitishi mumkin. Menimcha, eng samarali model nazariy darslarni onlayn oʻtib, amaliy mashgʻulotlarni sinfda yuzma-yuz bajarishdir.',
  },
  'b1-06': {
    titleUz: 'Birinchi ish tajribasi yoki amaliyot',
    scenarioUz:
      'Biror ishga topshirganingiz yoki birinchi ish tajribangizdan olgan saboqlaringiz haqida rasmiyroq qisqa matn yozing.',
    minWords: 40,
    recommendedWords: '40–70 soʻz',
    keyPhrases: [
      { tr: 'deneyim', uz: 'tajriba', match: ['deneyim', 'tecrübe', 'staj'] },
      { tr: 'sorumluluk', uz: 'masʼuliyat', match: ['sorumluluk', 'görev'] },
      { tr: 'takım çalışması', uz: 'jamoaviy ish', match: ['takım', 'ekip', 'iş birliği'] },
      { tr: 'öğrendim', uz: 'oʻrgandim', match: ['öğren', 'öğret', 'kazan', 'geliştir'] },
    ],
    checklistUz: [
      'Qaysi sohada ishlagan/oʻqiganingizni yozing',
      'Oʻrgangan kamida 2 ta koʻnikmangizni sanang',
      'Kelajak uchun maqsadingiz bilan yakunlang',
    ],
    modelAnswerTr:
      'İlk iş deneyimim bana sorumluluk almanın önemini öğretti. Bir ofiste staj yaparken hem müşterilerle iletişim kurmayı hem de zamanında görev teslim etmeyi deneyimledim. Başta biraz heyecanlıydım ama takım çalışması sayesinde kısa sürede uyum sağladım. Bu tecrübe kariyer hedeflerimi daha net belirlememe büyük katkı sağladı.',
    modelAnswerUz:
      'Birinchi ish tajribam menga masʼuliyat olishning ahamiyatini oʻrgatdi. Bir ofisda amaliyot oʻtash davomida ham mijozlar bilan muloqot qilishni, ham vazifalarni oʻz vaqtida topshirishni oʻrgandim. Boshida biroz hayajonlandim, lekin jamoaviy ish tufayli qisqa muddatda moslashdim. Bu tajriba kasbiy maqsadlarimni aniqroq belgilashimga katta hissa qoʻshdi.',
  },
  'b1-07': {
    titleUz: 'Sayohat oldi tayyorgarlik maslahatlari',
    scenarioUz:
      'Xorijga birinchi marta chiqayotgan doʻstingizga chamadon yigʻish va hujjatlar boʻyicha eslatma xat yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'pasaport', uz: 'pasport', match: ['pasaport', 'vize', 'bilet', 'belge'] },
      { tr: 'hazırlık', uz: 'tayyorgarlik', match: ['hazır', 'plan', 'liste'] },
      { tr: 'unutmadan', uz: 'unutmasdan', match: ['unutma', 'dikkat', 'önce'] },
      { tr: 'sigorta', uz: 'sugʻurta', match: ['sigorta', 'hava', 'kıyafet', 'bavul'] },
    ],
    checklistUz: [
      'Hujjatlar haqida muhim eslatma kiriting',
      'Kiyim yoki ob-havo boʻyicha maslahat bering',
      'Sayohatga yaxshi tilak bilan yakunlang',
    ],
    modelAnswerTr:
      'Yurt dışına çıkmadan önce küçük bir hazırlık listesi yapmanı öneririm. Önce pasaport, bilet ve seyahat sigortası belgelerini kontrol etmeyi unutma. Gideceğin şehrin hava durumuna uygun rahat kıyafetler seçersen bavulun gereksiz yere ağırlaşmaz. Ayrıca temel ilaçları ve şarj aletini el çantanda taşıman yolculuğunu çok kolaylaştırır. İyi yolculuklar!',
    modelAnswerUz:
      'Xorijga chiqishdan avval kichik tayyorgarlik roʻyxatini tuzishingni tavsiya etaman. Avval pasport, chipta va sayohat sugʻurtasi hujjatlarini tekshirishni unutma. Boradigan shahring ob-havosiga mos qulay kiyimlar tanlasang, chamadoning ortiqcha ogʻirlashmaydi. Shuningdek, zarur dorilar va zaryadlovchini qoʻl sumkangda olib yurishing safaringni ancha yengillashtiradi. Yaxshi yoʻllar!',
  },
  'b1-08': {
    titleUz: 'Shahar shovqini va sukunat haqida fikringiz',
    scenarioUz:
      'Kundalik hayotda sokinlikka va dam olishga nima uchun ehtiyoj sezishingizni ravishdoshlar (-arak/-erek, -ken) bilan yozing.',
    minWords: 45,
    recommendedWords: '45–75 soʻz',
    keyPhrases: [
      { tr: 'sessizlik', uz: 'sukunat', match: ['sessiz', 'sakin', 'huzur'] },
      { tr: 'dinlenerek', uz: 'dam olib', match: ['erek', 'arak'] },
      { tr: 'gürültü', uz: 'shovqin', match: ['gürültü', 'kalabalık', 'yoğun'] },
      { tr: 'zihin', uz: 'ong, zehn', match: ['zihin', 'düşün', 'enerji', 'odak'] },
    ],
    checklistUz: [
      'Ravishdosh shakllarini (-arak/-erek yoki -ken) ishlating',
      'Shovqinli va sokin muhitni solishtiring',
      'Shaxsiy odatingizni misol keltiring',
    ],
    modelAnswerTr:
      'Büyük şehirlerin gürültüsü içinde yaşarken insan zaman zaman sessizliğe ihtiyaç duyuyor. Ben akşamları telefonumu bir kenara bırakarak yarım saat sakin bir köşede otururum. Pencereden dışarı bakarken derin nefes almak zihnimi dinlendiriyor. Sessiz zamanlar sayesinde hem daha doğru düşünebiliyor hem de ertesi güne yeni bir enerjiyle başlıyorum.',
    modelAnswerUz:
      'Katta shaharlar shovqini ichida yashar ekan, inson vaqti-vaqti bilan sukunatga ehtiyoj sezadi. Men kechqurun telefonimni chetga qoʻyib, yarim soat sokin bir burchakda oʻtiraman. Derazadan tashqariga qarab chuqur nafas olish ongimni dam oldiradi. Sokin lahzalar tufayli ham toʻgʻriroq fikrlay olaman, ham ertangi kunga yangi quvvat bilan boshlayman.',
  },
  'b1-09': {
    titleUz: 'Bolaligingizdan qolgan bir xotira',
    scenarioUz:
      'Uyingizdagi eski bir buyum yoki bolaligingizga oid yoqimli xotirani tasvirlab yozing.',
    minWords: 40,
    recommendedWords: '40–70 soʻz',
    keyPhrases: [
      { tr: 'çocukluğum', uz: 'bolaligim', match: ['çocuklu', 'küçükken', 'eskiden'] },
      { tr: 'hatıra', uz: 'xotira', match: ['hatıra', 'anı', 'hatırla'] },
      { tr: 'dedem / ninem', uz: 'bobom / buvim', match: ['dede', 'nine', 'anne', 'baba', 'aile'] },
      { tr: 'değerli', uz: 'qadrli', match: ['değer', 'özel', 'kıymet', 'duygu'] },
    ],
    checklistUz: [
      'Xotiraning qaysi buyum yoki joy bilan bogʻliqligini yozing',
      'Kichik bir hissiy tafsilot qoʻshing',
      'Nima uchun bugun ham qadrli ekanini tushuntiring',
    ],
    modelAnswerTr:
      'Çocukluğumdan kalan en özel hatıralardan biri dedemin eski radyosudur. Akşamları ailecek oturup o radyodan klasik şarkılar dinlerdik. Radyonun sesi bazen cızırdasa da bize çok sıcak ve huzurlu gelirdi. Bugün evimizde hâlâ duruyor; ona her baktığımda ailemle geçirdiğim güzel günleri gülümseyerek hatırlıyorum.',
    modelAnswerUz:
      'Bolaligimdan qolgan eng qadrli xotiralardan biri bobomning eski radiosidir. Kechqurun oila davrasida oʻtirib oʻsha radiodan klassik qoʻshiqlar tinglardik. Radioning ovozi baʼzan xirillasa ham, bizga juda iliq va yoqimli tuyulardi. Bugun ham uyimizda saqlanib turibdi; unga har qaraganimda oilam bilan oʻtkazgan goʻzal kunlarni kulimsirab eslayman.',
  },
  'b1-10': {
    titleUz: 'Mehmondoʻstlik madaniyati haqida esse',
    scenarioUz:
      'Oʻzbek va turk xalqlari mehmondoʻstligining oʻxshash jihatlarini tasvirlab kichik matn yozing.',
    minWords: 50,
    recommendedWords: '50–80 soʻz',
    keyPhrases: [
      { tr: 'misafirperverlik', uz: 'mehmondoʻstlik', match: ['misafirperver', 'misafir'] },
      { tr: 'ortak değer', uz: 'mushtarak qadriyat', match: ['ortak', 'kültür', 'gelenek'] },
      { tr: 'sofra', uz: 'dasturxon', match: ['sofra', 'çay', 'yemek', 'ikram'] },
      { tr: 'güler yüz', uz: 'ochiq chehra', match: ['güler yüz', 'sıcak', 'samimi', 'saygı'] },
    ],
    checklistUz: [
      'Kamida 2 ta mushtarak odatni (choy, dasturxon, hurmat) tilga oling',
      'Fikrlarni bogʻlovchilar bilan birlashtiring',
      'Madaniy yaqinlik haqida chiroyli xulosa chiqaring',
    ],
    modelAnswerTr:
      'Misafirperverlik, hem Türk hem de Özbek kültürünün en güzel ortak değerlerinden biridir. İki halkta da eve gelen misafir güler yüzle karşılanır ve sofranın en güzel yerine oturtulur. Taze demlenmiş çay ile yapılan sıcak sohbetler dostlukları güçlendirir. Teknoloji ne kadar gelişirse gelişsin, bu samimi geleneği korumak ve yeni nesillere aktarmak hepimiz için çok önemlidir.',
    modelAnswerUz:
      'Mehmondoʻstlik ham turk, ham oʻzbek madaniyatining eng goʻzal mushtarak qadriyatlaridan biridir. Har ikki xalqda ham uyga kelgan mehmon ochiq chehra bilan kutib olinadi va dasturxonning eng yaxshi joyiga oʻtqaziladi. Yangi damlangan choy ustidagi iliq suhbatlar doʻstlikni mustahkamlaydi. Texnologiya qanchalik rivojlanmasin, bu samimiy anʼanani asrash va yangi avlodlarga yetkazish barchamiz uchun juda muhimdir.',
  },
};
