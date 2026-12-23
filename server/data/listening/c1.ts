import type { ListeningPack } from './types.ts';

export const LISTENING_C1: Record<string, ListeningPack> = {
  'c1-01': {
    dialogue: [
      { speaker: 'Prof. Demir', textTr: 'Deyimleri yerinde kullanmak, bir yabancı dili ana dili düzeyine yaklaştırmanın anahtarıdır.', textUz: 'Iboralarni oʻrnida ishlatish chet tilini ona tili darajasiga yaqinlashtirish kalitidir.' },
      { speaker: 'Shahzoda', textTr: 'Haklısınız hocam. Mesela “gözden düşmek” ile “göze girmek” zıt ama çok etkili ifadeler.', textUz: 'Haqsiz ustoz. Masalan, “koʻzdan tushish” va “koʻzga koʻrinish/mehr qozonish” qarama-qarshi, ammo juda taʼsirli iboralar.' },
      { speaker: 'Prof. Demir', textTr: 'Doğru. Peki atasözleriyle deyimler arasındaki temel farkı nasıl açıklarsın?', textUz: 'Toʻgʻri. Xoʻsh, maqollar bilan iboralar oʻrtasidagi asosiy farqni qanday tushuntirasan?' },
      { speaker: 'Shahzoda', textTr: 'Atasözleri öğüt ve genel hüküm taşır; deyimler ise bir durumu canlı biçimde betimler.', textUz: 'Maqollar nasihat va umumiy xulosa tashiydi; iboralar esa bir holatni jonli tasvirlaydi.' },
      { speaker: 'Prof. Demir', textTr: 'Harika bir tespit! “Damlaya damlaya göl olur” sabrı, “ağzı kulaklarına varmak” ise sevinci anlatır.', textUz: 'Ajoyib kuzatuv! “Toma-toma koʻl boʻlur” sabrni, “ogʻzi qulogʻiga yetish” esa quvonchni ifodalaydi.' },
      { speaker: 'Shahzoda', textTr: 'Üstelik Özbekçedeki benzer ifadelerle karşılaştırınca hafızada çok daha kolay kalıyor.', textUz: 'Ustiga-ustak oʻzbek tilidagi oʻxshash iboralar bilan qiyoslaganda xotirada ancha oson qoladi.' },
    ],
    listeningScriptTr:
      'Türkçenin söz varlığına derinlik katan en zengin kaynaklardan biri deyimler ve atasözleridir. Yüzyılların yaşam tecrübesini damıtan bu kalıplar, yalnızca estetik bir tat vermekle kalmaz; aynı zamanda konuşmacının duygu tonunu en kısa yoldan karşı tarafa aktarır. Örneğin “kulak ardı etmek” uyarılara aldırmamayı, “iğneyle kuyu kazmak” ise olağanüstü bir sabır gerektiren işi ifade eder. Bir dili gerçekten kavramak, o kültürün mecaz dünyasına girmekle mümkündür.',
    listeningTranslationUz:
      'Turk tilining soʻz boyligiga teranlik bagʻishlaydigan eng boy manbalardan biri iboralar va maqollardir. Asrlar davomidagi hayotiy tajribani mujassam etgan bu qoliplar nafaqat estetik zavq beradi, balki soʻzlovchining hissiy ohangini ham eng qisqa yoʻl bilan tinglovchiga yetkazadi. Masalan, “kulak ardı etmek” ogohlantirishlarga eʼtibor bermaslikni, “iğneyle kuyu kazmak” esa ulkan sabr talab etadigan ishni bildiradi. Tilni chinakam anglash oʻsha madaniyatning majoziy olamiga kirish orqali mumkin boʻladi.',
    listeningQuestion: {
      promptUz: 'Tinglangan matnga koʻra, “iğneyle kuyu kazmak” iborasi nimani anglatadi?',
      options: [
        'Ogohlantirishlarga eʼtibor bermaslikni',
        'Ulkan sabr talab etadigan mashaqqatli ishni',
        'Tezda xulosa chiqarishni',
        'Birovga ishonchsizlik bildirishni',
      ],
      correctIndex: 1,
    },
  },
  'c1-02': {
    dialogue: [
      { speaker: 'Edebiyatçı', textTr: 'Bir metni edebî kılan şey süslü kelimeler mi yoksa anlam derinliği midir?', textUz: 'Matnni adabiy qiladigan narsa bezakli soʻzlarmi yoki maʼno teranligimi?' },
      { speaker: 'Madina', textTr: 'Bence yalın ama çağrışım gücü yüksek bir anlatım her zaman daha kalıcıdır.', textUz: 'Menimcha, sodda, ammo tasavvur uygʻotuvchi qudrati yuqori ifoda doimo uzoqroq yashaydi.' },
      { speaker: 'Edebiyatçı', textTr: 'Katılıyorum. Gereksiz sıfatlardan arınmış bir cümle okuyucunun hayal gücüne alan açar.', textUz: 'Qoʻshilaman. Ortiqcha sifatlardan tozalangan gap oʻquvchining tasavvuriga kenglik ochadi.' },
      { speaker: 'Madina', textTr: 'Yine de ritim ve ses uyumu da metnin duygusal etkisini katlıyor, değil mi?', textUz: 'Shunday boʻlsa-da, ohang va tovush uygʻunligi ham matnning hissiy taʼsirini oshiradi, shunday emasmi?' },
      { speaker: 'Edebiyatçı', textTr: 'Elbette. Türkçenin ünlü uyumu ve devrik cümle olanakları şairlere eşsiz bir müzikalite sunar.', textUz: 'Albatta. Turk tilining unlilar uygʻunligi va inversiya imkoniyatlari shoirlarga betakror ohangdorlik beradi.' },
      { speaker: 'Madina', textTr: 'Bu yüzden klasik eserleri orijinal dilinde sesli okumak bambaşka bir deneyim.', textUz: 'Shuning uchun mumtoz asarlarni asl tilida ovoz chiqarib oʻqish butunlay boshqacha tajriba.' },
    ],
    listeningScriptTr:
      'Dil, yalnızca bir iletişim aracı değil; aynı zamanda bir milletin hafızasını, düşünce biçimini ve estetik anlayışını geleceğe taşıyan canlı bir hazinedir. Büyük yazarlar, herkesin her gün kullandığı sıradan sözcükleri öyle ustalıkla yan yana getirirler ki cümle birdenbire unutulmaz bir görüntüye dönüşür. Edebî üslupta sessizlik bile anlamlıdır; söylenmeyenler, söylenenler kadar güçlü bir yankı uyandırır ve okuru metnin aktif bir ortağına dönüştürür.',
    listeningTranslationUz:
      'Til faqatgina aloqa vositasi emas; ayni paytda bir millatning xotirasini, tafakkur tarzini va estetik qarashlarini kelajakka olib oʻtuvchi jonli xazinadir. Buyuk yozuvchilar hamma har kuni ishlatadigan oddiy soʻzlarni shunchalik mahorat bilan yonma-yon qoʻyishadiki, gap kutilmaganda unutilmas manzaraga aylanadi. Adabiy uslubda sukut ham maʼnolidir; aytilmagan fikrlar aytilganlari kabi kuchli aks-sado beradi va oʻquvchini matnning faol hamkoriga aylantiradi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, adabiy uslubda “aytilmagan fikrlar” qanday rol oʻynaydi?',
      options: [
        'Matnni tushunarsiz qilib qoʻyadi',
        'Aytilganlari kabi kuchli aks-sado berib, oʻquvchini matnning faol hamkoriga aylantiradi',
        'Faqat qisqa hikoyalarda uchraydi',
        'Yozuvchining lugʻat boyligi kamligini koʻrsatadi',
      ],
      correctIndex: 1,
    },
  },
  'c1-03': {
    dialogue: [
      { speaker: 'Danışman', textTr: 'Makalenin giriş bölümü güçlü; ne var ki paragraflar arasındaki geçişler biraz keskin.', textUz: 'Maqolaning kirish qismi kuchli; biroq xatboshilar orasidagi oʻtishlar biroz keskin.' },
      { speaker: 'Akmal', textTr: 'Haklısınız hocam. “Öte yandan”, “nitekim” ve “buna mukabil” gibi bağlaçları daha bilinçli kullanmalıyım.', textUz: 'Haqsiz ustoz. “Boshqa tomondan”, “darhaqiqat” va “buning evaziga” kabi bogʻlovchilarni ongliroq qoʻllashim kerak.' },
      { speaker: 'Danışman', textTr: 'Evet, ayrıca “hatta” ve “üstelik” gibi ifadeleri aynı paragrafta üst üste tekrarlama.', textUz: 'Ha, shuningdek “hatto” va “ustiga-ustak” kabi iboralarni bir xatboshida ketma-ket takrorlama.' },
      { speaker: 'Akmal', textTr: 'Sonuç bölümünde “dolayısıyla” yerine “hâliyle” ya da “sonuç itibarıyla” daha mı akademik olur?', textUz: 'Xulosa qismida “binobarin” oʻrniga “tabiiy ravishda” yoki “xulosa oʻrnida” akademikroq boʻladimi?' },
      { speaker: 'Danışman', textTr: '“Sonuç itibarıyla” resmi ve akademik metinlerde çok dengeli bir kapanış sağlar.', textUz: '“Sonuç itibarıyla” rasmiy va akademik matnlarda juda muvozanatli yakun yaratadi.' },
      { speaker: 'Akmal', textTr: 'Önerileriniz ışığında metnin akışını baştan sona yeniden düzenleyeceğim.', textUz: 'Tavsiyalaringiz asosida matn oqimini boshidan oxirigacha qayta tartiblayman.' },
    ],
    listeningScriptTr:
      'İleri düzey akademik yazında düşünceler arasındaki mantıksal bağın açıkça kurulması şarttır. Yalnızca doğru bilgi sunmak yeterli değildir; zira okuyucu argümanın nasıl ilerlediğini izlemek ister. Öte yandan geçiş ifadelerini mekanik biçimde sıralamak da metnin doğallığını zedeler. Nitekim nitelikli bir araştırmacı, her bağlacı tam olarak üstlendiği işlev doğrultusunda seçer; böylece okuyucu karmaşık fikirler arasında bile zahmetsizce yol alabilir.',
    listeningTranslationUz:
      'Yuqori darajadagi akademik yozuvda fikrlar oʻrtasidagi mantiqiy bogʻliqlikning aniq oʻrnatilishi shart. Faqat toʻgʻri maʼlumot berish yetarli emas, zero oʻquvchi argument qanday rivojlanayotganini kuzatishni xohlaydi. Boshqa tomondan, oʻtish iboralarini mexanik ravishda tizib chiqish ham matn tabiiyligiga zarar yetkazadi. Darhaqiqat, malakali tadqiqotchi har bir bogʻlovchini aynan oʻz vazifasiga mos tanlaydi; shu tariqa oʻquvchi murakkab gʻoyalar orasida ham qiynalmasdan yoʻl topa oladi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, oʻtish iboralarini mexanik ravishda tizib chiqish nimaga olib keladi?',
      options: [
        'Matnning akademik qiymatini ikki barobar oshiradi',
        'Matnning tabiiyligiga zarar yetkazadi',
        'Maqola hajmini qisqartiradi',
        'Imlo xatolarini kamaytiradi',
      ],
      correctIndex: 1,
    },
  },
  'c1-04': {
    dialogue: [
      { speaker: 'Editör', textTr: 'Eleştirel denemenizde tez net; ancak karşıt argümana yeterince yer vermemişsiniz.', textUz: 'Tanqidiy essengizda tezis aniq; ammo qarshi argumentga yetarlicha oʻrin bermabsiz.' },
      { speaker: 'Lobar', textTr: 'Bu eksiklik yazının ikna gücünü zayıflatıyor mu?', textUz: 'Bu kamchilik maqolaning ishontirish kuchini susaytiryaptimi?' },
      { speaker: 'Editör', textTr: 'Evet. Oysa karşı görüşü tarafsızca özetleyip ardından çürütürseniz metin çok daha sağlam durur.', textUz: 'Ha. Vaholanki, qarshi fikrni xolis umumlashtirib, soʻngra asosli rad etsangiz, matn ancha mustahkam boʻladi.' },
      { speaker: 'Lobar', textTr: 'Örnekleri akademik kaynaklarla mı yoksa güncel gözlemlerle mi güçlendirmeliyim?', textUz: 'Misollarni akademik manbalar bilanmi yoki zamonaviy kuzatuvlar bilan kuchaytiray?' },
      { speaker: 'Editör', textTr: 'İkisinin dengeli sentezi en idealidir; üstelik abartılı genellemelerden mutlaka kaçınmalısınız.', textUz: 'Ikkalasining muvozanatli sintezi eng maqbuli; ustiga-ustak boʻrttirilgan umumlashtirishlardan albatta qochishingiz kerak.' },
      { speaker: 'Lobar', textTr: 'Eleştirileriniz çok yapıcı oldu. Yeni taslağı hafta sonuna kadar iletirim.', textUz: 'Tanqidlaringiz juda konstruktiv boʻldi. Yangi qoralamani dam olish kunigacha yuboraman.' },
    ],
    listeningScriptTr:
      'Eleştirel bir makale kaleme almak, yalnızca kişisel beğenileri sıralamak anlamına gelmez. İyi bir deneme yazarı, ele aldığı meseleyi tarihsel ve toplumsal bağlamıyla birlikte değerlendirir; duygusal tepkilerden uzak durarak kanıta dayalı bir sorgulama yürütür. Kendi varsayımlarını dahi sorgulamaktan çekinmeyen bir üslup, okura düşünme alanı bırakır. Çünkü gerçek eleştiri yıkmayı değil, daha derin bir anlayış inşa etmeyi amaçlar.',
    listeningTranslationUz:
      'Tanqidiy maqola yozish shunchaki shaxsiy yoqtirishlarni sanab oʻtishni anglatmaydi. Yaxshi esse muallifi koʻrib chiqayotgan masalasini tarixiy va ijtimoiy konteksti bilan birgalikda baholaydi; hissiy munosabatlardan yiroq turib, dalillarga asoslangan tahlil olib boradi. Hatto oʻz farazlarini ham savol ostiga olishdan choʻchimaydigan uslub oʻquvchiga fikrlash makonini qoldiradi. Chunki haqiqiy tanqid buzishni emas, chuqurroq tushunishni barpo etishni maqsad qiladi.',
    listeningQuestion: {
      promptUz: 'Audio tahlilga koʻra, haqiqiy tanqidning asosiy maqsadi nima?',
      options: [
        'Muallifning shaxsiy hissiyotlarini oshkor qilish',
        'Chuqurroq tushunishni barpo etish',
        'Barcha avvalgi gʻoyalarni rad etish',
        'Qisqa sarlavhalar yaratish',
      ],
      correctIndex: 1,
    },
  },
  'c1-05': {
    dialogue: [
      { speaker: 'Hukukçu', textTr: 'Sözleşmenin yedinci maddesinde yer alan yükümlülük ifadesi yeterince açık değil.', textUz: 'Shartnomaning yettinchi bandidagi majburiyat iborasi yetarlicha aniq emas.' },
      { speaker: 'Sardor', textTr: 'Haklısınız, olası bir uyuşmazlıkta farklı yorumlara yol açabilir.', textUz: 'Haqsiz, ehtimoliy nizoda turlicha talqinlarga olib kelishi mumkin.' },
      { speaker: 'Hukukçu', textTr: 'Bu nedenle “makul süre” yerine net olarak “on iş günü içinde” ibaresini ekleyelim.', textUz: 'Shu sababli “oʻrinli muddat” oʻrniga aniq qilib “oʻn ish kuni ichida” iborasini kiritaylik.' },
      { speaker: 'Sardor', textTr: 'Mücbir sebep maddesi de her iki tarafı eşit biçimde koruyor mu?', textUz: 'Fors-major bandi ham har ikki tomonni teng himoya qiladimi?' },
      { speaker: 'Hukukçu', textTr: 'Evet, tarafların kontrolü dışındaki olağanüstü durumlar açıkça tanımlanmış durumda.', textUz: 'Ha, tomonlar nazoratidan tashqaridagi favqulodda holatlar aniq belgilab qoʻyilgan.' },
      { speaker: 'Sardor', textTr: 'Harika. Diplomatik ve hukuki dilde her kelimenin netliği gerçekten hayati önem taşıyor.', textUz: 'Ajoyib. Diplomatik va huquqiy tilda har bir soʻzning aniqligi haqiqatan ham hayotiy ahamiyatga ega.' },
    ],
    listeningScriptTr:
      'Diplomasi ve sözleşme dilinde tek bir sözcük bile uluslararası ilişkilerin seyrini etkileyebilir. Bu nedenle müzakere metinlerinde hem kesinlik hem de ölçülülük aynı anda gözetilir. Sert ve suçlayıcı ifadeler yerine “kaygı verici bulunmuştur” veya “karşılıklı mutabakata varılmıştır” gibi dengeli kalıplar tercih edilir. Benzer biçimde ticari sözleşmelerde tarafların hak, yetki ve sorumlulukları yoruma açık bırakılmayacak bir berraklıkla kaleme alınır.',
    listeningTranslationUz:
      'Diplomatiya va shartnoma tilida bitta soʻz ham xalqaro munosabatlar yoʻnalishiga taʼsir qilishi mumkin. Shu sababli muzokara matnlarida ham aniqlik, ham vazminlik bir vaqtning oʻzida saqlanadi. Keskin va ayblovchi iboralar oʻrniga “xavotirli deb topildi” yoki “oʻzaro kelishuvga erishildi” kabi muvozanatli qoliplar tanlanadi. Xuddi shuningdek, tijorat shartnomalarida tomonlarning huquq, vakolat va masʼuliyatlari turlicha talqinga oʻrin qoldirmaydigan tiniqlik bilan yoziladi.',
    listeningQuestion: {
      promptUz: 'Diplomatik matnlarda keskin va ayblovchi iboralar oʻrniga qanday uslub qoʻllanadi?',
      options: [
        'Hazil-mutoyibaga boy uslub',
        'Muvozanatli, vazmin va aniq qoliplar',
        'Qisqartirilgan norasmiy soʻzlar',
        'Koʻchma maʼnoli sheʼriy iboralar',
      ],
      correctIndex: 1,
    },
  },
  'c1-06': {
    dialogue: [
      { speaker: 'Koç', textTr: 'Konuşmanın ilk otuz saniyesinde dinleyiciyle bağ kurmak belirleyicidir.', textUz: 'Nutqning dastlabki oʻttiz soniyasida tinglovchi bilan aloqa oʻrnatish hal qiluvchi ahamiyatga ega.' },
      { speaker: 'Madinabonu', textTr: 'Peki konuşmaya kuru bir teşekkürle değil de kısa bir soruyla başlamak daha mı etkili?', textUz: 'Xoʻsh, nutqni quruq minnatdorchilik bilan emas, qisqa savol bilan boshlash taʼsirliroqmi?' },
      { speaker: 'Koç', textTr: 'Kesinlikle. Merak uyandıran bir soru ya da çarpıcı bir gözlem salonu hemen odaklandırır.', textUz: 'Albatta. Qiziqish uygʻotuvchi savol yoki taʼsirli kuzatuv zalni darhol diqqatga jalb qiladi.' },
      { speaker: 'Madinabonu', textTr: 'Bazen heyecanlandığımda çok hızlı konuşuyorum, bunu nasıl kontrol edebilirim?', textUz: 'Baʼzan hayajonlanganimda juda tez gapirib yuboraman, buni qanday nazorat qilsam boʻladi?' },
      { speaker: 'Koç', textTr: 'Önemli cümlelerden önce ve sonra iki saniyelik bilinçli duraklamalar yapmayı dene.', textUz: 'Muhim gaplardan oldin va keyin ikki soniyalik ongli pauza qilishga harakat qil.' },
      { speaker: 'Madinabonu', textTr: 'Ses tonu ve duraklama gerçekten kelimeler kadar güçlüymüş, bunu prova edeceğim.', textUz: 'Ovoz ohangi va pauza haqiqatan ham soʻzlar kabi kuchli ekan, buni mashq qilaman.' },
    ],
    listeningScriptTr:
      'Etkili bir hitabet, yüksek sesle konuşmaktan değil, dinleyicinin zihninde iz bırakan bir ritim kurmaktan doğar. Usta hatipler karmaşık verileri insan hikâyeleriyle harmanlar ve önemli fikirleri stratejik duraklamalarla vurgularlar. Beden dili, göz teması ve doğal ses iniş çıkışları sözlerin inandırıcılığını tamamlar. Unutmamak gerekir ki insanlar çoğu zaman ne söylediğinizden çok, onlara ne hissettirdiğinizi hatırlar.',
    listeningTranslationUz:
      'Taʼsirchan notiqlik baland ovozda gapirishdan emas, tinglovchi ongida iz qoldiruvchi ritm yaratishdan tugʻiladi. Tajribali notiqlar murakkab maʼlumotlarni insoniy hikoyalar bilan uygʻunlashtirishadi va muhim fikrlarni oʻrinli pauzalar bilan taʼkidlashadi. Tana tili, koʻz aloqasi va tabiiy ovoz tebranishlari soʻzlarning ishonchliligini toʻldiradi. Unutmaslik kerakki, odamlar koʻpincha nima deganingizdan koʻra, ularga qanday tuygʻu ulashganingizni eslab qolishadi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, tajribali notiqlar murakkab maʼlumotlarni nima bilan uygʻunlashtirishadi?',
      options: [
        'Juda uzun jadvallar bilan',
        'Insoniy hikoyalar bilan',
        'Chet tilidagi atamalar bilan',
        'Tez va uzluksiz nutq bilan',
      ],
      correctIndex: 1,
    },
  },
  'c1-07': {
    dialogue: [
      { speaker: 'Dilbilimci', textTr: 'Türkçe ve Özbekçe aynı dil ailesinden geldiği için birçok ortak yapıya sahiptir.', textUz: 'Turk va oʻzbek tillari bir til oilasiga mansub boʻlgani uchun koʻplab umumiy tuzilmalarga ega.' },
      { speaker: 'Azizbek', textTr: 'Evet hocam, ama “yalancı eşdeğer” dediğimiz kelimeler bazen bizi yanıltabiliyor.', textUz: 'Ha ustoz, lekin “soxta doʻstlar” deb ataladigan soʻzlar baʼzan bizni chalgʻitib qoʻyishi mumkin.' },
      { speaker: 'Dilbilimci', textTr: 'Çok doğru! Bunun en ünlü örneği hangi kelimedir sence?', textUz: 'Juda toʻgʻri! Seningcha, buning eng mashhur misoli qaysi soʻz?' },
      { speaker: 'Azizbek', textTr: 'Örneğin Özbekçedeki “mehmon” ile Türkçedeki “misafir” farklı; “dur” ve “tur” de bağlama göre değişiyor.', textUz: 'Masalan, oʻzbekchadagi “mehmon” va turkchadagi “misafir” farqli; “dur” va “tur” ham kontekstga qarab oʻzgaradi.' },
      { speaker: 'Dilbilimci', textTr: 'Ayrıca ünlü uyumu Türkçede daha katı işlerken Özbekçede tarihî süreçle farklılaşmıştır.', textUz: 'Shuningdek, unlilar uygʻunligi turk tilida qatʼiyroq ishlasa, oʻzbek tilida tarixiy jarayonda farqlashgan.' },
      { speaker: 'Azizbek', textTr: 'Bu karşılaştırmalı bakış açısı her iki dilin mantığını kavramayı çok kolaylaştırıyor.', textUz: 'Bu qiyosiy yondashuv har ikki tilning mantiqini anglashni ancha osonlashtiradi.' },
    ],
    listeningScriptTr:
      'Türk ve Özbek dillerinin karşılaştırmalı incelenmesi, sadece dil öğrenimini hızlandırmakla kalmaz; iki kardeş kültürün ortak tarihî mirasını da gün yüzüne çıkarır. Her iki dil de sondan eklemeli yapıya sahiptir ve cümle dizimi genellikle özne, nesne, yüklem şeklindedir. Bununla birlikte ses değişimleri, kelime anlam kaymaları ve modern terminoloji tercihleri bakımından bilinçli bir dikkat göstermek gerekir.',
    listeningTranslationUz:
      'Turk va oʻzbek tillarining qiyosiy tahlili nafaqat til oʻrganishni tezlashtiradi, balki ikki qardosh madaniyatning umumiy tarixiy merosini ham yuzaga chiqaradi. Har ikki til ham qoʻshimchali (agglyutinativ) tuzilishga ega va gap tartibi odatda ega, toʻldiruvchi, kesim shaklidadir. Shu bilan birga, tovush oʻzgarishlari, soʻz maʼno siljishlari va zamonaviy atama tanlovlari jihatidan ongli eʼtibor qaratish zarur.',
    listeningQuestion: {
      promptUz: 'Matnda turk va oʻzbek tillarining qaysi umumiy grammatik xususiyati qayd etilgan?',
      options: [
        'Ikkalasi ham qoʻshimchali (sondan eklemeli) va ega-toʻldiruvchi-kesim tartibiga ega',
        'Ikkalasida ham otlar jins kategoriyasiga ega',
        'Ikkalasida ham feʼl har doim gap boshida keladi',
        'Ikkalasida ham hech qanday kelishik qoʻshimchasi yoʻq',
      ],
      correctIndex: 0,
    },
  },
  'c1-08': {
    dialogue: [
      { speaker: 'Yatırımcı', textTr: 'Girişiminizin önümüzdeki üç yıl için büyüme stratejisi nedir?', textUz: 'Startapingizning kelasi uch yil uchun oʻsish strategiyasi nima?' },
      { speaker: 'Ravshan', textTr: 'İlk yıl iç pazarda sürdürülebilir gelir hedefliyoruz, ardından bölgesel açılım planlıyoruz.', textUz: 'Birinchi yili ichki bozorda barqaror daromadni maqsad qilyapmiz, keyin mintaqaviy kengayishni rejalashtiryapmiz.' },
      { speaker: 'Yatırımcı', textTr: 'Rekabet avantajınızı tek cümleyle nasıl özetlersiniz?', textUz: 'Raqobat ustunligingizni bitta gap bilan qanday ifodalaysiz?' },
      { speaker: 'Ravshan', textTr: 'Müşteri verilerini gerçek zamanlı analiz ederek operasyon maliyetlerini yüzde yirmi beş düşürüyoruz.', textUz: 'Mijoz maʼlumotlarini real vaqt rejimida tahlil qilib, operatsion xarajatlarni yigirma besh foizga kamaytiryapmiz.' },
      { speaker: 'Yatırımcı', textTr: 'Ekibiniz büyürken şirket kültürünü nasıl korumayı düşünüyorsunuz?', textUz: 'Jamoangiz kengayar ekan, kompaniya madaniyatini qanday saqlab qolmoqchisiz?' },
      { speaker: 'Ravshan', textTr: 'Şeffaf iletişim, ölçülebilir hedefler ve sürekli öğrenme ilkelerinden asla taviz vermeyeceğiz.', textUz: 'Shaffof muloqot, oʻlchab boʻladigan maqsadlar va uzluksiz oʻrganish tamoyillaridan aslo chekinmaymiz.' },
    ],
    listeningScriptTr:
      'Sürdürülebilir ekonomik büyüme, yalnızca kısa vadeli kârlılıkla ölçülemez. Çağdaş liderlik anlayışı, inovasyon kapasitesini toplumsal sorumluluk ve finansal disiplinle birleştirmeyi gerektirir. Belirsiz piyasa koşullarında başarılı olan girişimler, değişime hızla uyum sağlayan, veri odaklı kararlar alan ve çalışanlarının potansiyeline yatırım yapan kurumlardır. Kriz dönemleri ise çoğu zaman cesur ve vizyoner ekipler için yeni fırsatlar doğurur.',
    listeningTranslationUz:
      'Barqaror iqtisodiy oʻsishni faqat qisqa muddatli foyda bilan oʻlchab boʻlmaydi. Zamonaviy liderlik qarashi innovatsion salohiyatni ijtimoiy masʼuliyat va moliyaviy intizom bilan birlashtirishni talab qiladi. Noaniq bozor sharoitlarida muvaffaqiyat qozonadigan korxonalar oʻzgarishlarga tez moslashadigan, maʼlumotlarga asoslangan qarorlar qabul qiladigan va xodimlar salohiyatiga sarmoya kiritadigan tashkilotlardir. Inqiroz davrlari esa koʻpincha jasur va uzoqni koʻruvchi jamoalar uchun yangi imkoniyatlar ochadi.',
    listeningQuestion: {
      promptUz: 'Noaniq bozor sharoitlarida qaysi korxonalar muvaffaqiyat qozonadi?',
      options: [
        'Oʻzgarishlarni butunlay rad etadigan korxonalar',
        'Tez moslashadigan, maʼlumotlarga asoslangan va xodimlarga sarmoya kiritadigan korxonalar',
        'Faqat qisqa muddatli daromadga eʼtibor qaratadigan kompaniyalar',
        'Yangi texnologiyalardan foydalanmaydigan firmalar',
      ],
      correctIndex: 1,
    },
  },
  'c1-09': {
    dialogue: [
      { speaker: 'Tarihçi', textTr: 'İpek Yolu yalnızca ticaret kervanlarının geçtiği bir güzergâh değildi.', textUz: 'Ipak yoʻli faqat savdo karvonlari oʻtgan yoʻnalish emas edi.' },
      { speaker: 'Zulayho', textTr: 'Aynı zamanda fikirlerin, bilimin ve sanat eserlerinin buluştuğu büyük bir kültür köprüsüydü.', textUz: 'U ayni paytda gʻoyalar, ilm-fan va sanʼat asarlari uchrashgan ulkan madaniyat koʻprigi edi.' },
      { speaker: 'Tarihçi', textTr: 'Kesinlikle. Semerkant ve Buhara’dan Anadolu’ya uzanan bu etkileşim ortak bir düşünce dünyası oluşturdu.', textUz: 'Albatta. Samarqand va Buxorodan Anadolugacha choʻzilgan bu oʻzaro taʼsir umumiy tafakkur olamini shakllantirdi.' },
      { speaker: 'Zulayho', textTr: 'Peki bu mirası günümüz gençlerine en etkili biçimde nasıl aktarabiliriz?', textUz: 'Xoʻsh, bu merosni bugungi yoshlarga eng samarali tarzda qanday yetkazishimiz mumkin?' },
      { speaker: 'Tarihçi', textTr: 'Kuru tarih ezberi yerine el yazmalarını dijitalleştirip etkileşimli sergiler hazırlayarak.', textUz: 'Quruq sanalar yodlash oʻrniga qoʻlyozmalarni raqamlashtirib, interaktiv koʻrgazmalar tayyorlash orqali.' },
      { speaker: 'Zulayho', textTr: 'Geçmişiyle canlı bağ kuran toplumlar geleceği çok daha bilinçli inşa eder.', textUz: 'Oʻtmishi bilan jonli aloqa oʻrnatgan jamiyatlar kelajakni ancha ongliroq bunyod etadi.' },
    ],
    listeningScriptTr:
      'Kültürel miras, yalnızca taş yapılar ve müze vitrinlerinden ibaret değildir; bir toplumun yüzyıllar boyunca ürettiği bilim, felsefe, müzik ve insanlık değerlerinin bütünüdür. İbn Sina’dan Mevlana’ya, Ali Kuşçu’dan Yunus Emre’ye kadar ortak coğrafyamızın düşünürleri evrensel insanlık tarihine derin izler bırakmıştır. Bu mirası korumak geçmişte yaşamak değil, köklerimizden aldığımız ışıkla çağın sorularına özgün cevaplar üretebilmektir.',
    listeningTranslationUz:
      'Madaniy meros faqat tosh binolar va muzey vitrinalaridan iborat emas; u bir jamiyat asrlar davomida yaratgan ilm-fan, falsafa, musiqa va insoniy qadriyatlar majmuasidir. Ibn Sinodan Mavlonoga, Ali Qushchidan Yunus Emrogacha umumiy mintaqamiz mutafakkirlari jahon insoniyat tarixida chuqur iz qoldirganlar. Bu merosni asrash oʻtmishda yashash emas, balki ildizlarimizdan olgan nur bilan zamon savollariga oʻziga xos javoblar yarata olishdir.',
    listeningQuestion: {
      promptUz: 'Notiqning fikricha, madaniy merosni asrash nimani anglatadi?',
      options: [
        'Zamonaviy ilm-fandan voz kechishni',
        'Ildizlardan olgan nur bilan zamon savollariga oʻziga xos javoblar yarata olishni',
        'Faqat eski muzeylarga borishni',
        'Faqat oʻtmishdagi hayotni takrorlashni',
      ],
      correctIndex: 1,
    },
  },
  'c1-10': {
    dialogue: [
      { speaker: 'Dilnoza Hoca', textTr: 'Tebrik ederim! A1 seviyesinden başlayıp C1 ustalığına kadar elli dersi tamamladın.', textUz: 'Tabriklayman! A1 darajasidan boshlab C1 mahoratigacha ellikta darsni yakunlading.' },
      { speaker: 'Öğrenci', textTr: 'Teşekkür ederim hocam. Başlangıçta selamlaşmak bile zor geliyordu, şimdi rahatça tartışabiliyorum.', textUz: 'Rahmat ustoz. Boshlanishida salomlashish ham qiyin tuyulardi, hozir bemalol bahslasha olyapman.' },
      { speaker: 'Dilnoza Hoca', textTr: 'Bunu en çok hangi alışkanlığına borçlusun?', textUz: 'Bunga eng koʻp qaysi odating tufayli erishding?' },
      { speaker: 'Öğrenci', textTr: 'Her gün düzenli dinleme yapmak, kelimeleri bağlam içinde tekrarlamak ve hata yapmaktan korkmamak.', textUz: 'Har kuni muntazam tinglash, soʻzlarni kontekstda takrorlash va xato qilishdan qoʻrqmaslik.' },
      { speaker: 'Dilnoza Hoca', textTr: 'Harika! Bundan sonra dil yolculuğunu nasıl sürdürmeyi planlıyorsun?', textUz: 'Ajoyib! Bundan keyin til sayohatingni qanday davom ettirishni rejalashtiryapsan?' },
      { speaker: 'Öğrenci', textTr: 'Türkçe romanlar okuyacağım, akademik konferansları izleyeceğim ve kendi makalelerimi yazacağım.', textUz: 'Turkcha romanlar oʻqiyman, akademik konferensiyalarni kuzataman va oʻz maqolalarimni yozaman.' },
      { speaker: 'Dilnoza Hoca', textTr: 'Unutma: dil öğrenimi varış noktası değil, ömür boyu süren keşif dolu bir yolculuktur!', textUz: 'Unutma: til oʻrganish oxirgi bekat emas, bir umr davom etadigan kashfiyotlarga boy safardir!' },
    ],
    listeningScriptTr:
      'A1’den C1’e uzanan bu uzun ve disiplinli yolculukta yalnızca dil bilgisi kurallarını ve binlerce kelimeyi öğrenmediniz; aynı zamanda Türkçe düşünmeyi, farklı bakış açılarını anlamayı ve kendinizi özgüvenle ifade etmeyi de başardınız. Ustalık düzeyi, hiçbir hata yapmamak değil; en ince anlam nüanslarını yakalayıp her ortamda doğal ve etkili iletişim kurabilmektir. Yeni hedeflerinizde ve Türkçe dolu geleceğinizde size sonsuz başarılar dileriz.',
    listeningTranslationUz:
      'A1 dan C1 gacha choʻzilgan bu uzoq va intizomli safarda faqatgina grammatika qoidalari va minglab soʻzlarni oʻrganmadingiz; ayni paytda turkcha fikrlashni, turli nuqtayi nazarlarni tushunishni va oʻzingizni ishonch bilan ifodalashni ham uddaladingiz. Mahorat darajasi mutlaqo xato qilmaslik emas, balki eng nozik maʼno qirralarini ilgʻab, har qanday muhitda tabiiy va samarali muloqot qila olishdir. Yangi maqsadlaringizda va turk tiliga boy kelajagingizda sizga ulkan muvaffaqiyatlar tilaymiz.',
    listeningQuestion: {
      promptUz: 'Yakuniy murojaatda “mahorat darajasi” qanday taʼriflangan?',
      options: [
        'Hech qachon bitta ham xato qilmaslik',
        'Eng nozik maʼno qirralarini ilgʻab, har qanday muhitda tabiiy va samarali muloqot qila olish',
        'Faqat lugʻatdagi barcha soʻzlarni yoddan bilish',
        'Faqat yozma tarjima bilan cheklanish',
      ],
      correctIndex: 1,
    },
  },
};
