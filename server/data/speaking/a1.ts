import type { SpeakingPack } from './types.ts';

export const SPEAKING_A1: Record<string, SpeakingPack> = {
  'a1-01': {
    titleUz: 'Oʻzingizni tanishtiring',
    scenarioUz:
      'Turk tili kursining birinchi kunida sinfdoshingiz bilan tanishyapsiz. Quyidagi uchta gapni baland ovozda takrorlang va suhbatdosh savoliga javob bering.',
    phrases: [
      {
        tr: 'Merhaba, benim adım Aziz. Tanıştığımıza memnun oldum.',
        uz: 'Salom, mening ismim Aziz. Tanishganimizdan xursandman.',
        tipUz: '“Tanıştığımıza” soʻzidagi “ğ” yumshoq oʻqilib, oldingi unlini biroz choʻzadi.',
      },
      {
        tr: 'Ben Özbekistanlıyım, Taşkent’ten geliyorum.',
        uz: 'Men oʻzbekistonlikman, Toshkentdan kelyapman.',
        tipUz: 'Urgʻu odatda soʻzning oxirgi boʻgʻiniga tushadi.',
      },
      {
        tr: 'Günaydın! Nasılsınız, iyi misiniz?',
        uz: 'Xayrli tong! Qalaysiz, yaxshimisiz?',
        tipUz: 'Savol ohangida oxirgi “mısınız” qismi biroz koʻtarilib talaffuz qilinadi.',
      },
    ],
    roleplaySpeaker: 'Selin (Oʻqituvchi)',
    roleplayPromptTr: 'Merhaba! Hoş geldin. Senin adın ne ve nereden geliyorsun?',
    roleplayPromptUz: 'Salom! Xush kelibsan. Sening isming nima va qayerdan kelyapsan?',
    suggestedReplies: [
      { tr: 'Merhaba öğretmenim! Benim adım Aziz, Taşkent’ten geliyorum.', uz: 'Salom ustoz! Mening ismim Aziz, Toshkentdan kelyapman.' },
      { tr: 'Teşekkür ederim, hoş buldum. Ben Semerkantlıyım.', uz: 'Rahmat, xush koʻrdik. Men samarqandlikman.' },
    ],
  },
  'a1-02': {
    titleUz: 'Buyumlar haqida gapiring',
    scenarioUz:
      'Sinfda yoki kutubxonada nimalar bor-yoʻqligini aniq va ravon talaffuz qiling.',
    phrases: [
      {
        tr: 'Bu masada kitaplar, defterler ve kalemler var.',
        uz: 'Bu stolda kitoblar, daftarlar va qalamlar bor.',
        tipUz: '“kitaplar”da “a” qalin, “defterler”da “e” ingichka unli bilan uygʻunlashadi.',
      },
      {
        tr: 'Affedersiniz, burada boş sandalye var mı?',
        uz: 'Kechirasiz, bu yerda boʻsh stul bormi?',
        tipUz: '“Affedersiniz” soʻzini xushmuomala va sokin ohangda ayting.',
      },
      {
        tr: 'Odamda televizyon yok ama küçük bir bilgisayar var.',
        uz: 'Xonamda televizor yoʻq, lekin kichik kompyuter bor.',
        tipUz: '“yok” soʻzidan keyin qisqa pauza qilib, “ama” bilan davom eting.',
      },
    ],
    roleplaySpeaker: 'Emre',
    roleplayPromptTr: 'Sınıfınızda hangi eşyalar var? Bilgisayar var mı?',
    roleplayPromptUz: 'Sinfingizda qaysi buyumlar bor? Kompyuter bormi?',
    suggestedReplies: [
      { tr: 'Evet, sınıfta masalar, sandalyeler ve bir bilgisayar var.', uz: 'Ha, sinfda stollar, stullar va bitta kompyuter bor.' },
      { tr: 'Hayır, bilgisayar yok ama çok kitap var.', uz: 'Yoʻq, kompyuter yoʻq, lekin koʻp kitob bor.' },
    ],
  },
  'a1-03': {
    titleUz: 'Kasb va shaxsiyatni tasvirlang',
    scenarioUz:
      'Qoʻshningiz yoki doʻstingiz haqida sodda gaplar bilan gapirib bering.',
    phrases: [
      {
        tr: 'Komşum Murat Bey çok güler yüzlü bir öğretmen.',
        uz: 'Qoʻshnim Murodbek juda xushchaqchaq oʻqituvchi.',
        tipUz: '“güler yüzlü” birikmasidagi “ü” tovushini lablarni yumaloq qilib ayting.',
      },
      {
        tr: 'Benim en yakın arkadaşım hastanede doktor.',
        uz: 'Mening eng yaqin doʻstim kasalxonada shifokor.',
        tipUz: '“hastanede” soʻzida “h” yengil talaffuz qilinadi.',
      },
      {
        tr: 'O çok çalışkan ve yardımsever bir insan.',
        uz: 'U juda mehnatsevar va yordamsevar inson.',
        tipUz: '“çalışkan”dagi “ı” tovushini til orqaroqda, qattiqroq ayting.',
      },
    ],
    roleplaySpeaker: 'Ayşe',
    roleplayPromptTr: 'Senin komşun veya en yakın arkadaşın ne iş yapıyor?',
    roleplayPromptUz: 'Sening qoʻshning yoki eng yaqin doʻsting nima ish qiladi?',
    suggestedReplies: [
      { tr: 'Arkadaşım mühendis, o çok çalışkan bir insan.', uz: 'Doʻstim muhandis, u juda mehnatsevar inson.' },
      { tr: 'Komşum bir okulda Türkçe öğretmeni.', uz: 'Qoʻshnim bir maktabda turk tili oʻqituvchisi.' },
    ],
  },
  'a1-04': {
    titleUz: 'Soatlar va kun tartibini ayting',
    scenarioUz:
      'Har kunlik uygʻonish va ish/dars vaqtlaringizni turk tilida tabiiy tezlikda ayting.',
    phrases: [
      {
        tr: 'Ben her gün saat yedide kalkıyorum.',
        uz: 'Men har kuni soat yettida uygʻonaman.',
        tipUz: '“saat” soʻzida ikki “a” biroz choʻzib oʻqiladi.',
      },
      {
        tr: 'Derslerimiz saat dokuz buçukta başlıyor.',
        uz: 'Darslarimiz soat toʻqqiz yarimda boshlanadi.',
        tipUz: '“buçukta” soʻzida “ç” va “t” tovushlarini aniq ajrating.',
      },
      {
        tr: 'Akşam saat altıda eve dönüp dinleniyorum.',
        uz: 'Kechqurun soat oltida uyga qaytib dam olaman.',
        tipUz: '“dinleniyorum”da “yor” qoʻshimchasida urgʻu birinchi boʻgʻinga tushadi.',
      },
    ],
    roleplaySpeaker: 'Burak',
    roleplayPromptTr: 'Saat kaçta kalkıyorsun ve işin ya da dersin kaçta başlıyor?',
    roleplayPromptUz: 'Soat nechada uygʻonasan va ishing yoki darsing nechada boshlanadi?',
    suggestedReplies: [
      { tr: 'Saat yedide kalkıyorum, dersim dokuzda başlıyor.', uz: 'Soat yettida uygʻonaman, darsim toʻqqizda boshlanadi.' },
      { tr: 'Erken kalkıyorum ve saat sekizde okula gidiyorum.', uz: 'Erta uygʻonaman va soat sakkizda oʻqishga boraman.' },
    ],
  },
  'a1-05': {
    titleUz: 'Oilangiz haqida soʻzlab bering',
    scenarioUz:
      'Oila aʼzolaringizni egalik qoʻshimchalari bilan iliq ohangda tanishtiring.',
    phrases: [
      {
        tr: 'Benim ailem dört kişilik ve çok mutluyuz.',
        uz: 'Mening oilam toʻrt kishilik va juda baxtlimiz.',
        tipUz: '“kişilik” soʻzidagi “ş” yumshoq va tiniq chiqsin.',
      },
      {
        tr: 'Annem doktor, babam ise bir fabrikada mühendis.',
        uz: 'Onam shifokor, otam esa bir zavodda muhandis.',
        tipUz: '“mühendis” soʻzida “ü” va “e” tovushlarini ravon ayting.',
      },
      {
        tr: 'Akşamları ailemle birlikte yemek yiyoruz.',
        uz: 'Kechqurun oilam bilan birga ovqatlanamiz.',
        tipUz: '“yiyoruz” soʻzini “yiyo-ruz” deb silliq talaffuz qiling.',
      },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptTr: 'Ailen kaç kişilik? Kardeşin var mı?',
    roleplayPromptUz: 'Oilang nechta kishilik? Uka yoki singling bormi?',
    suggestedReplies: [
      { tr: 'Ailem dört kişilik. Bir küçük kardeşim var.', uz: 'Oilam toʻrt kishilik. Bitta kichik ukam bor.' },
      { tr: 'Beş kişilik bir aileyiz, iki ablam var.', uz: 'Besh kishilik oilamiz, ikkita opam bor.' },
    ],
  },
  'a1-06': {
    titleUz: 'Yoqtirgan mashgʻulotlaringiz',
    scenarioUz:
      'Boʻsh vaqtingizda nimalarni yoqtirishingiz va nimani yoqtirmasligingizni ayting.',
    phrases: [
      {
        tr: 'Boş zamanlarımda parkta yürümeyi çok seviyorum.',
        uz: 'Boʻsh vaqtlarimda bogʻda sayr qilishni juda yaxshi koʻraman.',
        tipUz: '“yürümeyi” soʻzini bitta nafasda silliq oʻqing.',
      },
      {
        tr: 'Müzik dinlemeyi seviyorum ama çok gürültü sevmiyorum.',
        uz: 'Musiqa tinglashni yaxshi koʻraman, lekin koʻp shovqinni yoqtirmayman.',
        tipUz: '“sevmiyorum”da inkor urgʻusi “sev” boʻgʻiniga tushadi.',
      },
      {
        tr: 'Hafta sonu arkadaşlarımla kitap okuyoruz.',
        uz: 'Dam olish kuni doʻstlarim bilan kitob oʻqiymiz.',
        tipUz: '“okuyoruz” soʻzini choʻzmasdan tabiiy tezlikda ayting.',
      },
    ],
    roleplaySpeaker: 'Can',
    roleplayPromptTr: 'Boş zamanlarında neler yapmayı seviyorsun?',
    roleplayPromptUz: 'Boʻsh vaqtlaringda nimalar qilishni yaxshi koʻrasan?',
    suggestedReplies: [
      { tr: 'Kitap okumayı ve parkta yürümeyi çok seviyorum.', uz: 'Kitob oʻqishni va bogʻda sayr qilishni juda yaxshi koʻraman.' },
      { tr: 'Arkadaşlarımla spor yapmayı ve müzik dinlemeyi seviyorum.', uz: 'Doʻstlarim bilan sport bilan shugʻullanishni va musiqa tinglashni yaxshi koʻraman.' },
    ],
  },
  'a1-07': {
    titleUz: 'Mahallangizni tasvirlang',
    scenarioUz:
      'Uyingiz atrofida qaysi joylar borligini doʻstingizga tushuntiring.',
    phrases: [
      {
        tr: 'Evimizin yanında küçük ve temiz bir fırın var.',
        uz: 'Uyimiz yonida kichik va toza novvoyxona bor.',
        tipUz: '“fırın” soʻzidagi ikkala “ı” tovushini bir xil chuqur oʻqing.',
      },
      {
        tr: 'Marketin tam karşısında büyük bir park bulunuyor.',
        uz: 'Doʻkonning naq roʻparasida katta bogʻ joylashgan.',
        tipUz: '“karşısında” soʻzida “ş” va “s” tovushlarini aniq ajrating.',
      },
      {
        tr: 'Bizim mahallemiz çok sakin ve güvenli.',
        uz: 'Bizning mahallamiz juda tinch va xavfsiz.',
        tipUz: '“güvenli”dagi “ü” tovushini yumshoq ayting.',
      },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptTr: 'Evinin yakınında market veya park var mı?',
    roleplayPromptUz: 'Uying yaqinida doʻkon yoki bogʻ bormi?',
    suggestedReplies: [
      { tr: 'Evet, evimizin yanında market, karşısında da park var.', uz: 'Ha, uyimiz yonida doʻkon, roʻparasida esa bogʻ bor.' },
      { tr: 'Mahallemizde eczane, fırın ve güzel bir kafe var.', uz: 'Mahallamizda dorixona, novvoyxona va chiroyli kafe bor.' },
    ],
  },
  'a1-08': {
    titleUz: 'Sayyohga yoʻl koʻrsating',
    scenarioUz:
      'Koʻchada bir sayyoh sizdan bekat yoki muzey yoʻlini soʻradi. Aniq va xushmuomala yoʻl koʻrsating.',
    phrases: [
      {
        tr: 'Buradan düz gidin ve ikinci caddeden sağa dönün.',
        uz: 'Bu yerdan toʻgʻriga boring va ikkinchi koʻchadan oʻngga buriling.',
        tipUz: '“sağa” soʻzidagi “ğ” talaffuz qilinmay, “a” tovushini choʻzadi.',
      },
      {
        tr: 'Yaklaşık beş dakika yürüyün, istasyon solunuzda.',
        uz: 'Taxminan besh daqiqa yuring, bekat chap tomoningizda.',
        tipUz: '“solunuzda” soʻzini ravon va sokin ayting.',
      },
      {
        tr: 'Affedersiniz, metroya nasıl gidebilirim?',
        uz: 'Kechirasiz, metroga qanday borsam boʻladi?',
        tipUz: '“gidebilirim” soʻzida urgʻu “-li-” boʻgʻinidan oldin seziladi.',
      },
    ],
    roleplaySpeaker: 'Mehmet (Sayyoh)',
    roleplayPromptTr: 'Affedersiniz, en yakın otobüs durağı nerede?',
    roleplayPromptUz: 'Kechirasiz, eng yaqin avtobus bekati qayerda?',
    suggestedReplies: [
      { tr: 'Düz gidin, eczaneden sola dönün. Durak karşınızda.', uz: 'Toʻgʻriga boring, dorixonadan chapga buriling. Bekat roʻparangizda.' },
      { tr: 'Çok yakın! Üç dakika yürüyün, hemen sağda.', uz: 'Juda yaqin! Uch daqiqa yuring, darhol oʻngda.' },
    ],
  },
  'a1-09': {
    titleUz: 'Ob-havo va fasl haqida gapiring',
    scenarioUz:
      'Bugungi ob-havo va sevimli faslingiz haqida suhbatlashing.',
    phrases: [
      {
        tr: 'Bugün hava çok güneşli ve ılık.',
        uz: 'Bugun ob-havo juda quyoshli va iliq.',
        tipUz: '“ılık” soʻzini yengil “ı” bilan toʻgʻri talaffuz qiling.',
      },
      {
        tr: 'En sevdiğim mevsim ilkbahar, her yer yeşil oluyor.',
        uz: 'Eng yaxshi koʻrgan faslim bahor, hamma joy yashil boʻladi.',
        tipUz: '“ilkbahar” soʻzidagi “h” tovushini aniq chiqaring.',
      },
      {
        tr: 'Kışın hava soğuk ama kar yağışı çok güzel.',
        uz: 'Qishda havo sovuq, lekin qor yogʻishi juda chiroyli.',
        tipUz: '“yağışı” soʻzida “ğ” oldingi unlini choʻzib yengil oʻqiladi.',
      },
    ],
    roleplaySpeaker: 'Elif',
    roleplayPromptTr: 'En sevdiğin mevsim hangisi ve bugün hava nasıl?',
    roleplayPromptUz: 'Eng yaxshi koʻrgan fasling qaysi va bugun ob-havo qanday?',
    suggestedReplies: [
      { tr: 'En sevdiğim mevsim ilkbahar. Bugün hava çok güzel.', uz: 'Eng yaxshi koʻrgan faslim bahor. Bugun ob-havo juda yaxshi.' },
      { tr: 'Yazı seviyorum çünkü güneşli ve sıcak havalar hoşuma gidiyor.', uz: 'Yozni yaxshi koʻraman, chunki quyoshli va issiq ob-havo yoqadi.' },
    ],
  },
  'a1-10': {
    titleUz: 'Bozorda xarid qiling',
    scenarioUz:
      'Sotuvchidan sabzavot va meva soʻrab, narxini bilib oling.',
    phrases: [
      {
        tr: 'İki kilo taze domates ve bir kilo elma lütfen.',
        uz: 'Ikki kilo yangi pomidor va bir kilo olma, iltimos.',
        tipUz: '“lütfen” soʻzini doimo xushmuomala ohangda ayting.',
      },
      {
        tr: 'Affedersiniz, bu peynirin fiyatı ne kadar?',
        uz: 'Kechirasiz, bu pishloqning narxi qancha?',
        tipUz: '“ne kadar?” savolida ohang oxirida pasayib tushadi.',
      },
      {
        tr: 'Hepsi toplam kaç lira tutuyor?',
        uz: 'Hammasi jami qancha lira boʻladi?',
        tipUz: '“toplam” soʻzini aniq urgʻu bilan ayting.',
      },
    ],
    roleplaySpeaker: 'Ali (Sotuvchi)',
    roleplayPromptTr: 'Hoş geldiniz! Bugün sebzeler çok taze. Ne almak istersiniz?',
    roleplayPromptUz: 'Xush kelibsiz! Bugun sabzavotlar juda sarxil. Nima olmoqchisiz?',
    suggestedReplies: [
      { tr: 'Bir kilo domates ve yarım kilo peynir alabilir miyim?', uz: 'Bir kilo pomidor va yarim kilo pishloq olsam boʻladimi?' },
      { tr: 'İki ekmek ve taze elma istiyorum. Fiyatı ne kadar?', uz: 'Ikki non va yangi olma istayman. Narxi qancha?' },
    ],
  },
};
