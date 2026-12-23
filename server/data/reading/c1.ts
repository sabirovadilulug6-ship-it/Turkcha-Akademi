import type { ReadingPack } from './types.ts';

export const READING_C1: Record<string, ReadingPack> = {
  'c1-01': {
    titleTr: 'Dilin Hafızası: Deyimler ve Atasözleri',
    titleUz: 'Til xotirasi: iboralar va maqollar',
    textTr:
      'Deyimler ve atasözleri, bir milletin yüzyıllar boyunca damıttığı hayat tecrübesinin en özlü ifadesidir. Söz gelimi Türkçede “gözden düşmek” ya da “kulağına küpe olmak” gibi deyimler, yalın bir eylemi anlatmaktan öte derin bir psikolojik ve kültürel çağrışım taşır. Bir dili ileri düzeyde öğrenen kişinin asıl sınavı, sözlük anlamını bildiği kelimelerden oluşan bu kalıplaşmış ifadeleri bağlam içinde doğru sezebilmektir. Zira aynı kavram iki farklı kültürde bambaşka imgelerle dile getirilebilir. Bu nedenle atasözlerini yalnızca ezberlemek değil, doğdukları toplumsal zemini de kavramak, dilde gerçek ustalığa giden kapıyı aralar.',
    translationUz:
      'Iboralar va maqollar bir xalqning asrlar davomida saralab toʻplagan hayotiy tajribasining eng loʻnda ifodasidir. Masalan, turk tilidagi “gözden düşmek” (nazardan tushmoq) yoki “kulağına küpe olmak” (qulogʻiga halqa boʻlmoq, saboq olmoq) kabi iboralar oddiy harakatni tasvirlashdan tashqari chuqur psixologik va madaniy assotsiatsiyaga ega. Tilni yuqori darajada oʻrganayotgan kishining haqiqiy sinovi lugʻaviy maʼnosini biladigan soʻzlardan tashkil topgan bu qoliplashgan birikmalarni kontekstda toʻgʻri ilgʻay olishdir. Zero, bir xil tushuncha ikki xil madaniyatda butunlay boshqacha obrazlar bilan ifodalanishi mumkin. Shu bois maqollarni shunchaki yodlash emas, balki ular tugʻilgan ijtimoiy zaminni ham anglash tilda haqiqiy mahorat eshigini ochadi.',
    keyWords: [
      { tr: 'damıtılmış tecrübe', uz: 'saralangan, sayqallangan tajriba' },
      { tr: 'çağrışım', uz: 'assotsiatsiya, uygʻotilgan tasavvur' },
      { tr: 'kalıplaşmış ifade', uz: 'qoliplashgan, turgʻun ifoda' },
    ],
    questions: [
      {
        promptUz: 'Matnga koʻra, iboralar va maqollar nimaning eng loʻnda ifodasidir?',
        options: [
          'Zamonaviy texnologiya yutuqlarining',
          'Xalqning asrlar davomida toʻplagan hayotiy tajribasining',
          'Faqat grammatik qoidalarning',
          'Shaharlar geografiyasining',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tilni yuqori darajada oʻrganayotgan kishining haqiqiy sinovi nima?',
        options: [
          'Eng uzun soʻzlarni tez talaffuz qilish',
          'Turgʻun ifodalarni kontekstda toʻgʻri ilgʻay olish',
          'Barcha kitoblarni tarjima qilish',
          'Shevalarda yozishni oʻrganish',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Muallif bir xil tushunchaning turli madaniyatlarda qanday ifodalanishini aytadi?',
        options: [
          'Har doim bir xil soʻzlar bilan',
          'Umuman tarjima qilinmasdan',
          'Butunlay boshqacha obrazlar bilan',
          'Faqat raqamlar orqali',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Tilda haqiqiy mahorat eshigini ochish uchun nima zarur?',
        options: [
          'Maqollarni faqat daftarga koʻchirish',
          'Maqollardan butunlay voz kechish',
          'Faqat kundalik soʻzlarni ishlatish',
          'Maqollar tugʻilgan ijtimoiy zaminni ham anglash',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-02': {
    titleTr: 'Edebi Üslupta İmgenin ve Sessizliğin Gücü',
    titleUz: 'Adabiy uslubda obraz va sukutning kuchi',
    textTr:
      'Nitelikli bir edebî metin, okura her şeyi açıkça söylemekten ziyade, kelimelerin arasındaki boşluklarda düşünme alanı açar. Yazarın seçtiği tek bir sıfat veya kurduğu alışılmadık bir mecaz, sayfalarca süren bir açıklamadan daha yoğun bir duygu uyandırabilir. Özellikle sonbaharın solgun ışığını ya da eski bir istasyonun terk edilmişliğini betimlerken kullanılan ritim, cümlelere müzikal bir akışkanlık kazandırır. Buna karşın yapay ve süslemeye dayalı bir anlatım, metnin inandırıcılığını zedeler. Gerçek üslup ustalığı, sadelik ile derinlik arasındaki o hassas dengeyi koruyabilmektir.',
    translationUz:
      'Sifatli adabiy matn oʻquvchiga hamma narsani ochiq-oydin aytishdan koʻra, soʻzlar orasidagi boʻshliqlarda tafakkur maydonini ochadi. Yozuvchi tanlagan bitta sifat yoki yaratgan kutilmagan majoz sahifalab davom etadigan izohdan koʻra kuchliroq hissiyot uygʻotishi mumkin. Ayniqsa, kuzning xira nurini yoki eski bekatning kimsasizligini tasvirlashda qoʻllangan ritm jumlalarga musiqiy ravonlik baxsh etadi. Bunga qarshi oʻlaroq, sunʼiy va bezakbozlikka asoslangan bayon matnning ishonchliligiga putur yetkazadi. Haqiqiy uslub mahorati soddalik bilan teranlik oʻrtasidagi oʻsha nozik muvozanatni saqlay olishdir.',
    keyWords: [
      { tr: 'mecaz', uz: 'majoz, metafora' },
      { tr: 'akışkanlık kazandırmak', uz: 'ravonlik baxsh etmoq' },
      { tr: 'hassas denge', uz: 'nozik muvozanat' },
    ],
    questions: [
      {
        promptUz: 'Sifatli adabiy matn oʻquvchiga qanday imkoniyat yaratadi?',
        options: [
          'Hamma narsani tayyor xulosa sifatida beradi',
          'Soʻzlar orasidagi boʻshliqlarda tafakkur maydoni ochadi',
          'Hech qanday tasvir bermaydi',
          'Faqat faktlarni roʻyxatlaydi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Kutilmagan majoz va tanlangan sifat qanday taʼsir koʻrsatishi mumkin?',
        options: [
          'Oʻquvchini chalgʻitishi',
          'Matnni tushunarsiz qilishi',
          'Sahifalab yozilgan izohdan kuchliroq hissiyot uygʻotishi',
          'Tarixiy xatolarga olib kelishi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Sunʼiy va bezakbozlikka asoslangan bayon matnga qanday taʼsir qiladi?',
        options: [
          'Matnning ishonchliligiga putur yetkazadi',
          'Matnni klassik asarga aylantiradi',
          'Tarjimani osonlashtiradi',
          'Oʻqish tezligini oshiradi',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muallifga koʻra, haqiqiy uslub mahorati nimada?',
        options: [
          'Iloji boricha murakkab soʻzlar ishlatishda',
          'Har bir jumlani qisqa yozishda',
          'Faqat dialoglarga tayanishda',
          'Soddalik va teranlik oʻrtasidagi nozik muvozanatni saqlashda',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-03': {
    titleTr: 'Akademik Metinlerde Bağlaçların Mimari Rolü',
    titleUz: 'Akademik matnlarda bogʻlovchilarning meʼmoriy roli',
    textTr:
      'Akademik bir makalenin ikna ediciliği yalnızca verilerin doğruluğuna değil, aynı zamanda argümanlar arasındaki mantıksal bağın sağlamlığına dayanır. Kaldı ki birbirinden kopuk paragraflar, en parlak hipotezleri dahi gölgeleyebilir. Bu bağlamda “oysa”, “ne var ki”, “bununla birlikte” ve “nitekim” gibi söylem belirleyicileri, düşüncenin yönünü okura açıkça işaret eder. Söz gelimi bir tezi destekleyen bulgu sunulurken “nitekim” kullanılırken, beklentinin aksine gelişen bir sonuç “ne var ki” ile vurgulanır. Dolayısıyla akademik bağlaçlara hâkim olmak, yalnızca dil bilgisi inceliği değil, disiplinli düşünmenin de temel göstergesidir.',
    translationUz:
      'Akademik maqolaning ishontiruvchanligi faqat maʼlumotlarning toʻgʻriligiga emas, balki dalillar oʻrtasidagi mantiqiy bogʻliqlikning mustahkamligiga ham tayanadi. Qolaversa, bir-biridan uzilgan xatboshilar eng yorqin farazlarga ham soya solishi mumkin. Shu nuqtayi nazardan, “oysa” (holbuki), “ne var ki” (biroq, shunday boʻlsa-da), “bununla birlikte” (shu bilan birga) va “nitekim” (darhaqiqat, natijada) kabi nutq belgilagichlari fikr yoʻnalishini oʻquvchiga aniq koʻrsatib beradi. Masalan, tezisni tasdiqlovchi dalil keltirilganda “nitekim” ishlatilsa, kutilganidan farqli natija “ne var ki” bilan taʼkidlanadi. Demak, akademik bogʻlovchilarni mukammal egallash nafaqat grammatik noziklik, balki intizomli tafakkurning ham asosiy koʻrsatkichidir.',
    keyWords: [
      { tr: 'kaldı ki', uz: 'qolaversa, buning ustiga' },
      { tr: 'söylem belirleyicisi', uz: 'nutq/diskurs belgilagichi' },
      { tr: 'nitekim', uz: 'darhaqiqat, shunga koʻra' },
    ],
    questions: [
      {
        promptUz: 'Akademik maqolaning ishontiruvchanligi maʼlumotlardan tashqari yana nimaga tayanadi?',
        options: [
          'Rangli rasmlarning koʻpligiga',
          'Dalillar oʻrtasidagi mantiqiy bogʻliqlik mustahkamligiga',
          'Maqola hajmining qisqaligiga',
          'Yorqin sarlavhalar tanlashga',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tezisni tasdiqlovchi dalil keltirilganda qaysi bogʻlovchi ishlatiladi?',
        options: ['“Ne var ki”', '“Oysa”', '“Nitekim”', '“Aksine”'],
        correctIndex: 2,
      },
      {
        promptUz: 'Kutilganidan farqli natijani taʼkidlash uchun qaysi bogʻlovchi qoʻllanadi?',
        options: ['“Ne var ki”', '“Nitekim”', '“Öyleyse”', '“Üstelik”'],
        correctIndex: 0,
      },
      {
        promptUz: 'Muallif akademik bogʻlovchilarni egallashni yana nimaning koʻrsatkichi deb ataydi?',
        options: [
          'Tez yozish qobiliyatining',
          'Badiiy isteʼdodning',
          'Kuchli xotiraning',
          'Intizomli tafakkurning',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-04': {
    titleTr: 'Eleştirel Düşünce ve Nesnel Yorum Sanatı',
    titleUz: 'Tanqidiy fikrlash va xolis sharhlash sanʼati',
    textTr:
      'Eleştirel bir deneme yazmak, bir eseri veya fikri kayıtsız şartsız yermek anlamına gelmez. Tam tersine, sağlıklı eleştiri hem güçlü yönleri hakkaniyetle teslim etmeyi hem de eksik kalan halkaları gerekçeleriyle ortaya koymayı gerektirir. Yazar, kendi ön yargılarını bir kenara bırakıp metni iç tutarlılığı açısından sorgulamadıkça nesnel bir yargıya ulaşamaz. Bu süreçte abartılı övgüler ne denli yüzeyselse, dayanaksız suçlamalar da o denli verimsizdir. Nitelikli eleştiri okuru hazır bir kanaate yönlendirmez; ona farklı açılardan bakma cesareti ve ölçütü kazandırır.',
    translationUz:
      'Tanqidiy esse yozish bir asar yoki gʻoyani soʻzsiz qoralash degani emas. Aksincha, sogʻlom tanqid ham kuchli jihatlarni adolat bilan eʼtirof etishni, ham yetishmayotgan boʻgʻinlarni asosli ravishda ochib berishni talab qiladi. Yozuvchi oʻz xurofotlarini bir chetga surib, matnni ichki izchilligi nuqtayi nazaridan savol ostiga olmaguncha xolis hukmga kela olmaydi. Bu jarayonda haddan tashqari maqtovlar qanchalik yuzaki boʻlsa, asossiz ayblovlar ham shunchalik samarasizdir. Sifatli tanqid oʻquvchini tayyor xulosaga undamaydi; unga turli rakurslardan qarash jasorati va mezonini beradi.',
    keyWords: [
      { tr: 'hakkaniyetle teslim etmek', uz: 'adolat bilan eʼtirof etmoq' },
      { tr: 'iç tutarlılık', uz: 'ichki izchillik' },
      { tr: 'dayanaksız suçlama', uz: 'asossiz ayblov' },
    ],
    questions: [
      {
        promptUz: 'Matnga koʻra, sogʻlom tanqid nimani talab qiladi?',
        options: [
          'Asarni butunlay rad etishni',
          'Kuchli jihatlarni adolat bilan eʼtirof etib, kamchiliklarni asosli koʻrsatishni',
          'Faqat maqtovlar yozishni',
          'Muallif hayotini muhokama qilishni',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Xolis hukmga kelish uchun tanqidchi nima qilishi kerak?',
        options: [
          'Ommabop fikrni takrorlashi',
          'Tez xulosa chiqarishi',
          'Oʻz xurofotlarini chetga surib, matnning ichki izchilligini tekshirishi',
          'Faqat hissiyotlarga tayanishi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Haddan tashqari maqtovlar va asossiz ayblovlar qanday baholanadi?',
        options: [
          'Yuzaki va samarasiz',
          'Ijodiy va foydali',
          'Zamonaviy va zarur',
          'Ilmiy va aniq',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Sifatli tanqid oʻquvchiga nima beradi?',
        options: [
          'Tayyor hukm va qatʼiy qoida',
          'Kitob oʻqimaslik huquqi',
          'Tezkor xulosa yodlash usuli',
          'Turli rakurslardan qarash jasorati va mezoni',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-05': {
    titleTr: 'Diplomatik Dilde İncelik ve Kesinlik',
    titleUz: 'Diplomatik tilda noziklik va aniqlik',
    textTr:
      'Hukuk metinleri ile diplomatik yazışmalar, ilk bakışta benzer bir resmîyet taşısa da amaçları bakımından farklılaşır. Hukuki sözleşmelerde her madde yoruma kapalı, açık ve bağlayıcı olmak zorundadır; zira en küçük bir belirsizlik ciddi uyuşmazlıklara yol açabilir. Diplomasi dilinde ise bazen taraflara manevra alanı tanıyan, ölçülü ve uzlaşmacı ifadeler bilinçli olarak tercih edilir. Nezaket kalıpları sert eleştirileri yumuşatırken temel ilkelerden ödün verilmemesi esastır. Bu nedenle başarılı bir müzakereci, hangi cümlenin kesin bir taahhüt, hangisinin iyi niyet beyanı olduğunu anında ayırt edebilmelidir.',
    translationUz:
      'Huquqiy matnlar va diplomatik yozishmalar bir qarashda oʻxshash rasmiylikka ega boʻlsa-da, maqsadlari jihatidan farqlanadi. Huquqiy shartnomalarda har bir modda talqinga oʻrin qoldirmaydigan, aniq va majburiy boʻlishi shart; zero, eng kichik noaniqlik ham jiddiy nizolarga olib kelishi mumkin. Diplomatiya tilida esa baʼzan tomonlarga harakat erkinligi qoldiradigan, vazmin va murosa ruhidagi iboralar ongli ravishda tanlanadi. Xushmuomalalik qoliplari keskin tanqidlarni yumshatgan holda, asosiy tamoyillardan voz kechmaslik muhim sanaladi. Shu bois muvaffaqiyatli muzokarachi qaysi jumla qatʼiy majburiyat, qaysi biri esa ezgu niyat bayoni ekanini darhol ajrata olishi lozim.',
    keyWords: [
      { tr: 'bağlayıcı', uz: 'majburiy kuchga ega' },
      { tr: 'uyuşmazlık', uz: 'nizo, kelishmovchilik' },
      { tr: 'ödün vermemek', uz: 'yon bermaslik, voz kechmaslik' },
    ],
    questions: [
      {
        promptUz: 'Huquqiy shartnomalarda har bir modda qanday boʻlishi shart?',
        options: [
          'Badiiy va obrazli',
          'Talqinga oʻrin qoldirmaydigan, aniq va majburiy',
          'Qisqa va umumiy',
          'Hissiyotga boy',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Diplomatiya tilida nega vazmin va murosa ruhidagi iboralar tanlanadi?',
        options: [
          'Shartnoma tuzmaslik uchun',
          'Xatolarni yashirish uchun',
          'Tomonlarga harakat erkinligi (manyovr maydoni) qoldirish uchun',
          'Tarjimon ishini murakkablashtirish uchun',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Xushmuomalalik qoliplari keskin tanqidlarni yumshatsa-da, nima muhim sanaladi?',
        options: [
          'Asosiy tamoyillardan voz kechmaslik',
          'Hamma talablarga rozi boʻlish',
          'Yigʻilishni tez tugatish',
          'Yozma hujjat saqlamaslik',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muvaffaqiyatli muzokarachi nimani darhol ajrata olishi kerak?',
        options: [
          'Matnning shrift hajmini',
          'Xonadagi mehmonlar ismini',
          'Shartnoma qogʻozining sifatini',
          'Qaysi jumla qatʼiy majburiyat, qaysi biri ezgu niyat bayoni ekanini',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-06': {
    titleTr: 'Kürsüde İkna: Hitabet Sanatının Üç Direği',
    titleUz: 'Minbarda ishontirish: notiqlik sanʼatining uch ustuni',
    textTr:
      'Klasik retorikten bu yana etkili bir konuşmanın üç temel unsura dayandığı kabul edilir: güvenilirlik, mantık ve duygu. Dinleyiciler konuşmacının konusuna hâkim ve samimi olduğuna inanmadıkça en parlak cümleler dahi karşılık bulmaz. Mantık boyutu sağlam delillerle zihni ikna ederken, yerinde kullanılan hikâyeler ve metaforlar dinleyicinin duygusal bağ kurmasını sağlar. Ayrıca ses tonundaki bilinçli değişimler ve stratejik duraklamalar, önemli mesajların bellekte yer etmesine yardımcı olur. Unutulmaz konuşmalar çoğu zaman ezberlenmiş kusursuz metinlerden değil, izleyiciyle kurulan gerçek temastan doğar.',
    translationUz:
      'Klassik ritorikadan buyon samarali nutq uch asosiy unsurga tayanishi eʼtirof etiladi: ishonchlilik, mantiq va hissiyot. Tinglovchilar notiqning oʻz mavzusini chuqur bilishi va samimi ekaniga ishonmaguncha, eng yorqin jumlalar ham aks-sado topmaydi. Mantiq qismi mustahkam dalillar bilan ongni ishontirsa, oʻrinli qoʻllangan hikoya va metaforalar tinglovchining hissiy bogʻlanishiga zamin yaratadi. Bundan tashqari, ovoz ohangidagi ongli oʻzgarishlar va strategik toʻxtalishlar muhim xabarlarning xotirada muhrlanishiga yordam beradi. Unutilmas nutqlar aksariyat hollarda yodlangan mukammal matnlardan emas, tomoshabin bilan oʻrnatilgan haqiqiy muloqotdan tugʻiladi.',
    keyWords: [
      { tr: 'karşılık bulmak', uz: 'aks-sado topmoq, qabul qilinmoq' },
      { tr: 'stratejik duraklama', uz: 'strategik pauza, toʻxtalish' },
      { tr: 'bellekte yer etmek', uz: 'xotirada muhrlanmoq' },
    ],
    questions: [
      {
        promptUz: 'Klassik ritorikaga koʻra, samarali nutqning uch ustuni qaysilar?',
        options: [
          'Tezlik, baland ovoz va hazil',
          'Ishonchlilik, mantiq va hissiyot',
          'Uzunlik, murakkablik va jiddiylik',
          'Slayd, raqam va jadval',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tinglovchining hissiy bogʻlanishini nima taʼminlaydi?',
        options: [
          'Faqat statistik jadvallar',
          'Quruq taʼriflar',
          'Oʻrinli qoʻllangan hikoya va metaforalar',
          'Tez-tez mavzuni oʻzgartirish',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Ovoz ohangidagi oʻzgarishlar va strategik pauzalar nimaga yordam beradi?',
        options: [
          'Muhim xabarlarning xotirada muhrlanishiga',
          'Nutqni imkon qadar uzaytirishga',
          'Tinglovchilarni uxlashiga',
          'Savollarni kamaytirishga',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Muallifga koʻra, unutilmas nutqlar nimadan tugʻiladi?',
        options: [
          'Faqat yodlangan mukammal matnlardan',
          'Katta mikrofon tizimidan',
          'Boshqalarning nutqini koʻchirishdan',
          'Tomoshabin bilan oʻrnatilgan haqiqiy muloqotdan',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-07': {
    titleTr: 'Türkçe ve Özbekçe Arasındaki Yalancı Eş Değerler',
    titleUz: 'Turk va oʻzbek tillari oʻrtasidagi soxta muqobillar',
    textTr:
      'Aynı dil ailesine mensup Türkçe ile Özbekçe, sondan eklemeli yapıları ve ortak kökleriyle öğrencilere büyük bir başlangıç avantajı sunar. Ne var ki bu yakınlık zaman zaman “yalancı eş değer” adı verilen yanıltıcı benzerliklere de zemin hazırlar. Örneğin yazılış ve sesletim bakımından birbirini andıran kimi kelimeler, tarihsel süreçte farklı anlam alanlarına kaymıştır. Ayrıca cümle vurgusu ve bazı fiil çekim eklerinin kullanım sıklığı iki dilde özgün biçimde gelişmiştir. Dolayısıyla karşılaştırmalı dil bilimi perspektifiyle çalışmak, öğrencinin hem gereksiz aktarım hatalarını önler hem de iki kardeş dilin zenginliğini derinlemesine kavramasını sağlar.',
    translationUz:
      'Bir til oilasiga mansub turk va oʻzbek tillari agglyutinativ (qoʻshimchalar ketma-ket ulanadigan) tuzilishi va umumiy oʻzaklari bilan oʻrganuvchilarga katta boshlangʻich ustunlik beradi. Biroq bu yaqinlik vaqti-vaqti bilan “soxta muqobillar” deb ataladigan chalgʻituvchi oʻxshashliklarga ham zamin yaratadi. Masalan, yozilishi va talaffuzi jihatidan bir-birini eslatuvchi ayrim soʻzlar tarixiy jarayonda turli maʼno sohalariga siljigan. Shuningdek, gap urgʻusi va ayrim feʼl qoʻshimchalarining qoʻllanish chastotasi ikki tilda oʻziga xos rivojlangan. Demak, qiyosiy tilshunoslik nuqtayi nazaridan oʻrganish talabani ortiqcha koʻchirish xatolaridan himoya qiladi va ikki qardosh til boyligini chuqurroq anglashga yordam beradi.',
    keyWords: [
      { tr: 'sondan eklemeli', uz: 'agglyutinativ (oʻzakdan keyin qoʻshimcha ulanuvchi)' },
      { tr: 'yalancı eş değer', uz: 'soxta muqobil (bir xil shaklli, boshqa maʼnoli soʻz)' },
      { tr: 'aktarım hatası', uz: 'ona tilidan koʻchirish (interferensiya) xatosi' },
    ],
    questions: [
      {
        promptUz: 'Turk va oʻzbek tillari qaysi xususiyatlari bilan boshlangʻich ustunlik beradi?',
        options: [
          'Turli alifbolari bilan',
          'Agglyutinativ tuzilishi va umumiy oʻzaklari bilan',
          'Yevropa soʻzlarining koʻpligi bilan',
          'Qisqa jumlalari bilan',
        ],
        correctIndex: 1,
      },
      {
        promptUz: '“Soxta muqobillar” tushunchasi nimani anglatadi?',
        options: [
          'Hech qachon uchramaydigan soʻzlarni',
          'Yangi ixtiro qilingan atamalarni',
          'Shaklan oʻxshash, ammo tarixiy jarayonda boshqa maʼno olgan soʻzlarni',
          'Faqat shevada ishlatiladigan iboralarni',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Matnda ikki tilda oʻziga xos rivojlangan yana qaysi jihatlar tilga olingan?',
        options: [
          'Gap urgʻusi va ayrim feʼl qoʻshimchalari chastotasi',
          'Faqat tinish belgilari',
          'Raqamlar yozilishi',
          'Harflar soni',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Qiyosiy tilshunoslik nuqtayi nazaridan oʻrganish nima beradi?',
        options: [
          'Bitta tilni unutishga olib keladi',
          'Faqat yodlash tezligini oshiradi',
          'Grammatikadan qochishga yordam beradi',
          'Koʻchirish xatolarini oldini oladi va til boyligini chuqur anglatadi',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-08': {
    titleTr: 'Dönüşüm Çağında Liderlik ve İnovasyon',
    titleUz: 'Oʻzgarishlar davrida liderlik va innovatsiya',
    textTr:
      'Küresel ekonomide belirsizliklerin arttığı dönemlerde klasik hiyerarşik yönetim anlayışı yerini çevik liderliğe bırakmaktadır. Yenilikçi liderler, çalışanlarına yalnızca görev listesi dağıtan kişiler değil, onlara deneme ve yanılma özgürlüğü tanıyan rehberlerdir. Çünkü çığır açan buluşlar çoğu zaman hatadan korkulmayan psikolojik güven ortamlarında ortaya çıkar. Öte yandan sürdürülebilir inovasyon, kısa vadeli kâr hırsından ziyade toplumsal ihtiyaca yanıt veren uzun soluklu stratejiler gerektirir. Böylece işletmeler hem değişen piyasa koşullarına uyum sağlar hem de paydaşlarının güvenini kalıcı biçimde kazanır.',
    translationUz:
      'Global iqtisodiyotda noaniqliklar ortib borayotgan davrlarda klassik iyerarxik boshqaruv qarashi oʻrnini moslashuvchan (chaqqon) liderlikka boʻshatib bermoqda. Innovatsion liderlar xodimlariga shunchaki vazifalar roʻyxatini tarqatadigan shaxslar emas, balki ularga sinash va xato qilish erkinligini beradigan yoʻlboshchilardir. Zero, tub burilish yasaydigan kashfiyotlar aksariyat hollarda xatodan qoʻrqilmaydigan psixologik xavfsizlik muhitida yuzaga keladi. Boshqa tomondan, barqaror innovatsiya qisqa muddatli foyda quvishdan koʻra, jamiyat ehtiyojiga javob beradigan uzoq muddatli strategiyalarni talab qiladi. Shu tariqa korxonalar ham oʻzgaruvchan bozor sharoitiga moslashadi, ham manfaatdor tomonlar ishonchini mustahkam qozonadi.',
    keyWords: [
      { tr: 'çevik liderlik', uz: 'moslashuvchan, chaqqon liderlik' },
      { tr: 'çığır açan buluş', uz: 'tub burilish yasovchi kashfiyot' },
      { tr: 'uzun soluklu strateji', uz: 'uzoq muddatli, puxta strategiya' },
    ],
    questions: [
      {
        promptUz: 'Noaniqliklar davrida klassik iyerarxik boshqaruv oʻrnini nima egallamoqda?',
        options: [
          'Qattiq nazorat tizimi',
          'Moslashuvchan (chaqqon) liderlik',
          'Yolgʻiz qaror qabul qilish',
          'Qogʻozbozlikka asoslangan tartib',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Tub burilish yasaydigan kashfiyotlar odatda qanday muhitda paydo boʻladi?',
        options: [
          'Haddan tashqari jazo qoʻllaniladigan joyda',
          'Faqat yirik banklar ichida',
          'Xatodan qoʻrqilmaydigan psixologik xavfsizlik muhitida',
          'Muloqot taqiqlangan ofisda',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Barqaror innovatsiya nimalarni talab qiladi?',
        options: [
          'Jamiyat ehtiyojiga javob beradigan uzoq muddatli strategiyalarni',
          'Faqat qisqa muddatli foydani',
          'Barcha xodimlarni almashtirishni',
          'Reklama budjetini oshirishni',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Bunday yondashuv korxonalarga qanday qoʻshaloq foyda keltiradi?',
        options: [
          'Soliqdan ozod boʻlish va arzon bino',
          'Tezroq sotilish va yopilish',
          'Raqobatdan qochish va jimlik',
          'Bozor sharoitiga moslashish va barqaror ishonch qozonish',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-09': {
    titleTr: 'İpek Yolu’nun Ortak Düşünce Mirası',
    titleUz: 'Ipak yoʻlining umumiy tafakkur merosi',
    textTr:
      'Tarihi İpek Yolu, yalnızca ipek ve baharatın taşındığı bir ticaret güzergâhı değil, aynı zamanda fikirlerin, bilimin ve sanatın aktığı canlı bir köprüydü. Semerkant, Buhara, Horasan ve Anadolu kentleri arasında yolculuk eden âlimler, astronomiden tıbba kadar pek çok alanda ortak bir entelektüel birikim oluşturdular. Bu etkileşim sayesinde bir bölgede yazılan eserler kısa sürede diğer merkezlerde okunmuş, yorumlanmış ve geliştirilmiştir. Bugün bu mirası canlı tutmak, yalnızca geçmişe duyulan bir nostalji değil, kültürler arası anlayışı güçlendiren çağdaş bir sorumluluktur.',
    translationUz:
      'Tarixiy Ipak yoʻli nafaqat ipak va ziravorlar tashilgan savdo yoʻlagi, balki gʻoyalar, ilm-fan va sanʼat oqib oʻtgan jonli koʻprik ham edi. Samarqand, Buxoro, Xuroson va Anadolu shaharlari oʻrtasida safar qilgan olimlar astronomiyadan tibbiyotgacha koʻplab sohalarda umumiy intellektual boylik yaratdilar. Bu oʻzaro taʼsir tufayli bir hududda yozilgan asarlar qisqa muddatda boshqa markazlarda oʻqilgan, sharhlangan va boyitilgan. Bugun ushbu merosni asrab-avaylash faqat oʻtmishga boʻlgan sogʻinch emas, balki madaniyatlararo tushunishni mustahkamlaydigan zamonaviy masʼuliyatdir.',
    keyWords: [
      { tr: 'ticaret güzergâhı', uz: 'savdo yoʻlagi, marshrut' },
      { tr: 'entelektüel birikim', uz: 'intellektual boylik, meros' },
      { tr: 'kültürler arası anlayış', uz: 'madaniyatlararo tushunish' },
    ],
    questions: [
      {
        promptUz: 'Ipak yoʻli savdo yoʻlagi boʻlishdan tashqari yana qanday vazifani bajargan?',
        options: [
          'Faqat harbiy chegara vazifasini',
          'Gʻoyalar, ilm-fan va sanʼat oqib oʻtgan jonli koʻprik vazifasini',
          'Dengiz portlari tarmogʻini',
          'Yopiq qalʼalar zanjirini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Olimlar qaysi shaharlar va hududlar oʻrtasida safar qilib umumiy meros yaratishgan?',
        options: [
          'Parij, London va Rim',
          'Tokio va Pekin',
          'Samarqand, Buxoro, Xuroson va Anadolu',
          'Qohira va Iskandariya',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Bu oʻzaro taʼsir natijasida yozilgan asarlar bilan nima sodir boʻlgan?',
        options: [
          'Qisqa muddatda boshqa markazlarda oʻqilgan, sharhlangan va boyitilgan',
          'Faqat bitta kutubxonada yopiq saqlangan',
          'Tezda unutilib ketgan',
          'Savdo maqsadida sotib yuborilgan',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Bugun ushbu merosni asrab-avaylash qanday maʼno kasb etadi?',
        options: [
          'Faqat sayyohlar uchun suratga olish',
          'Eski kiyimlarni kiyish',
          'Tarixiy filmlarni taqiqlash',
          'Madaniyatlararo tushunishni mustahkamlaydigan zamonaviy masʼuliyat',
        ],
        correctIndex: 3,
      },
    ],
  },
  'c1-10': {
    titleTr: 'A1’den C1’e: Yaşam Boyu Dil Yolculuğu',
    titleUz: 'A1 dan C1 gacha: umrbod til sayohati',
    textTr:
      'Yeni bir dili öğrenmeye başladığımız ilk gün kurduğumuz sade bir “Merhaba” cümlesi, aslında uzun ve dönüştürücü bir yolculuğun ilk adımıdır. A1 düzeyinde kelimeleri bir araya getirmekle uğraşırken C1 seviyesine ulaştığımızda artık yalnızca bilgi aktarmaz; nüansları yakalar, mizahı anlar ve kendi düşünce tarzımızı incelikle ifade ederiz. Ancak dilde yetkinlik, bir sertifikayla sona eren sabit bir durak değildir. Her okunan makale, dinlenen söyleşi ve kurulan samimi sohbet, ifade gücümüzü biraz daha keskinleştirir. Gerçek ustalık, dili bir ders konusu olmaktan çıkarıp dünyayı anlamanın doğal bir penceresine dönüştürmektir.',
    translationUz:
      'Yangi til oʻrganishni boshlagan birinchi kunimizda aytgan oddiy “Merhaba” soʻzimiz aslida uzoq va insonni oʻzgartiruvchi sayohatning ilk qadamidir. A1 darajasida soʻzlarni birlashtirish bilan mashgʻul boʻlsak, C1 darajasiga yetganimizda endi shunchaki maʼlumot yetkazmaymiz; nozik maʼno qirralarini ilgʻaymiz, yumorini tushunamiz va oʻz tafakkur tarzimizni nafis ifodalaymiz. Biroq tildagi yetuklik bitta sertifikat bilan tugaydigan qoʻzgʻalmas bekat emas. Oʻqilgan har bir maqola, tinglangan suhbat va samimiy muloqot ifoda kuchimizni yanada charxlaydi. Haqiqiy mahorat tilni dars mavzusi boʻlishdan chiqarib, dunyoni anglashning tabiiy oynasiga aylantirishdir.',
    keyWords: [
      { tr: 'nüansları yakalamak', uz: 'nozik maʼno qirralarini ilgʻamoq' },
      { tr: 'yetkinlik', uz: 'yetuklik, kamolot' },
      { tr: 'ifade gücünü keskinleştirmek', uz: 'ifoda kuchini charxlamoq' },
    ],
    questions: [
      {
        promptUz: 'Matn boshida oddiy “Merhaba” soʻzi nimaga oʻxshatilgan?',
        options: [
          'Kichik bir imtihon savoliga',
          'Uzoq va oʻzgartiruvchi sayohatning ilk qadamiga',
          'Eng qiyin grammatik qoidaga',
          'Sayohat yakuniga',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'C1 darajasiga yetgan kishi nimani bajara oladi?',
        options: [
          'Faqat soʻzlarni lugʻatdan oʻqiy oladi',
          'Faqat qisqa javoblar bera oladi',
          'Nozik maʼnolarni ilgʻaydi, yumorni tushunadi va tafakkurini nafis ifodalaydi',
          'Barcha tillarni tarjimasiz biladi',
        ],
        correctIndex: 2,
      },
      {
        promptUz: 'Muallif tildagi yetuklik haqida qanday fikr bildiradi?',
        options: [
          'U sertifikat bilan tugaydigan bekat emas',
          'U bir oyda toʻliq tugaydi',
          'U faqat yosh bolalarga xos',
          'U faqat grammatika yodlashdan iborat',
        ],
        correctIndex: 0,
      },
      {
        promptUz: 'Matnga koʻra, haqiqiy mahorat nimada?',
        options: [
          'Eng koʻp diplom toʻplashda',
          'Hech qachon lugʻat ochmaslikda',
          'Tezroq oʻqish musobaqasida yutishda',
          'Tilni dunyoni anglashning tabiiy oynasiga aylantirishda',
        ],
        correctIndex: 3,
      },
    ],
  },
};
