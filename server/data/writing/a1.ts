import type { ServerWritingPack } from './types.ts';

export const WRITING_A1: Record<string, ServerWritingPack> = {
  'a1-01': {
    titleUz: 'Oʻzingizni tanishtiruvchi qisqa xabar',
    scenarioUz:
      'Turk tili kursining birinchi kunidasiz. Guruh chatida salomlashing, ismingiz, qayerdan ekaningiz va tanishganingizdan xursand ekaningizni turk tilida yozing.',
    minWords: 15,
    recommendedWords: '15–30 soʻz',
    keyPhrases: [
      { tr: 'Merhaba', uz: 'Salom', match: ['merhaba', 'günaydın', 'selam'] },
      { tr: 'Benim adım', uz: 'Mening ismim', match: ['benim adım', 'adım'] },
      { tr: 'geliyorum', uz: 'kelyapman', match: ['geliyor', 'geldim', 'yaşıyor'] },
      { tr: 'Memnun oldum', uz: 'Tanishganimdan xursandman', match: ['memnun'] },
    ],
    checklistUz: [
      'Salomlashish iborasi bilan boshlang',
      'Ismingiz va shahringizni aniq yozing',
      'Gaplarni bosh harf bilan boshlab, nuqta bilan yakunlang',
    ],
    modelAnswerTr:
      'Merhaba! Benim adım Aziz. Ben Özbekistanlıyım ve Taşkent’ten geliyorum. Bugün Türkçe kursunun ilk günü. Hepinizle tanıştığıma çok memnun oldum. İyi dersler!',
    modelAnswerUz:
      'Salom! Mening ismim Aziz. Men oʻzbekistonlikman va Toshkentdan kelyapman. Bugun turk tili kursining birinchi kuni. Barchangiz bilan tanishganimdan juda xursandman. Yaxshi darslar!',
  },
  'a1-02': {
    titleUz: 'Xonangiz yoki sinfingizni tasvirlang',
    scenarioUz:
      'Oʻz xonangiz yoki kutubxonangizda nimalar borligini "var / yok" va koʻplik qoʻshimchalari (-lar/-ler) yordamida qisqa tasvirlab bering.',
    minWords: 18,
    recommendedWords: '18–35 soʻz',
    keyPhrases: [
      { tr: 'var', uz: 'bor', match: ['var'] },
      { tr: 'yok', uz: 'yoʻq', match: ['yok'] },
      { tr: 'kitaplar', uz: 'kitoblar', match: ['kitap', 'defter', 'kalem'] },
      { tr: 'masa', uz: 'stol', match: ['masa', 'sandalye', 'bilgisayar'] },
    ],
    checklistUz: [
      'Kamida 3 ta narsani sanab oʻting',
      'Nima borligini va nima yoʻqligini yozing',
      'Koʻplik qoʻshimchasini (-lar/-ler) toʻgʻri qoʻllang',
    ],
    modelAnswerTr:
      'Benim odamda bir masa ve iki sandalye var. Masanın üstünde kitaplar, defterler ve kalemler var. Odada televizyon yok ama küçük bir bilgisayar var. Odam çok temiz ve aydınlık.',
    modelAnswerUz:
      'Mening xonamda bitta stol va ikkita stul bor. Stol ustida kitoblar, daftarlar va qalamlar bor. Xonada televizor yoʻq, lekin kichik kompyuter bor. Xonam juda toza va yorugʻ.',
  },
  'a1-03': {
    titleUz: 'Doʻstingiz yoki qoʻshningiz haqida yozing',
    scenarioUz:
      'Bitta yaqin doʻstingiz yoki qoʻshningizning ismi, kasbi va qanday inson ekanligini 3–5 ta oddiy turkcha gapda yozing.',
    minWords: 18,
    recommendedWords: '18–35 soʻz',
    keyPhrases: [
      { tr: 'Onun adı', uz: 'Uning ismi', match: ['onun adı', 'adı'] },
      { tr: 'öğretmen / doktor', uz: 'oʻqituvchi / shifokor', match: ['öğretmen', 'doktor', 'mühendis', 'öğrenci', 'esnaf', 'aşçı'] },
      { tr: 'çalışkan', uz: 'mehnatsevar', match: ['çalışkan', 'iyi', 'güler yüzlü', 'yardımsever'] },
      { tr: 'yaşıyor', uz: 'yashaydi', match: ['yaşıyor', 'oturuyor'] },
    ],
    checklistUz: [
      'Ismi va kasbini kiriting',
      '1–2 ta xarakter sifatini ishlating',
      'Sodda va aniq gaplar tuzing',
    ],
    modelAnswerTr:
      'Benim komşumun adı Murat Bey. O çok iyi ve yardımsever bir insan. Murat Bey bir okulda öğretmen. O ailesiyle birlikte bizim apartmanda yaşıyor. Sabahları her zaman gülümseyerek selam veriyor.',
    modelAnswerUz:
      'Mening qoʻshnimning ismi Murodbek. U juda yaxshi va yordamsevar inson. Murodbek bir maktabda oʻqituvchi. U oilasi bilan birga bizning uyda yashaydi. Ertalab har doim kulimsirab salom beradi.',
  },
  'a1-04': {
    titleUz: 'Bir kunlik ish rejangiz',
    scenarioUz:
      'Ertalab necha soatda uygʻonishingiz, ish/dars qachon boshlanishi va kechqurun nima qilishingizni soatlar bilan yozing.',
    minWords: 20,
    recommendedWords: '20–40 soʻz',
    keyPhrases: [
      { tr: 'saat', uz: 'soat', match: ['saat'] },
      { tr: 'kalkıyorum', uz: 'uygʻonaman', match: ['kalk', 'uyan'] },
      { tr: 'gidiyorum', uz: 'boraman', match: ['gidiyor', 'başlıyor'] },
      { tr: 'akşam', uz: 'kechqurun', match: ['akşam', 'gece'] },
    ],
    checklistUz: [
      'Kamida 2 ta aniq vaqtni (soatni) koʻrsating',
      'Hozirgi zamon (-yor) qoʻshimchasini toʻgʻri ishlating',
      'Kun davomidagi tartibni saqlang',
    ],
    modelAnswerTr:
      'Ben her gün saat yedide kalkıyorum. Saat sekizde kahvaltı yapıyorum ve okula gidiyorum. Dersler saat dokuzda başlıyor ve öğleden sonra bitiyor. Akşam saat altıda eve dönüyorum, biraz dinleniyorum ve Türkçe çalışıyorum.',
    modelAnswerUz:
      'Men har kuni soat yettida uygʻonaman. Soat sakkizda nonushta qilaman va oʻqishga boraman. Darslar soat toʻqqizda boshlanadi va tushdan keyin tugaydi. Kechqurun soat oltida uyga qaytaman, biroz dam olaman va turk tili oʻrganaman.',
  },
  'a1-05': {
    titleUz: 'Oilangizni qisqa tanishtiring',
    scenarioUz:
      'Oilangizda nechta kishi borligini, ota-onangiz yoki aka-uka/opa-singillaringiz haqida egalik qoʻshimchalari bilan yozing.',
    minWords: 20,
    recommendedWords: '20–40 soʻz',
    keyPhrases: [
      { tr: 'ailem', uz: 'oilam', match: ['aile'] },
      { tr: 'annem / babam', uz: 'onam / otam', match: ['annem', 'babam'] },
      { tr: 'kardeşim', uz: 'uka/singlim', match: ['kardeş', 'ablam', 'abim', 'ağabeyim'] },
      { tr: 'seviyorum', uz: 'yaxshi koʻraman', match: ['seviyor', 'mutlu'] },
    ],
    checklistUz: [
      'Egalik qoʻshimchalarini (annem, babam, kardeşim) ishlating',
      'Oila aʼzolari sonini yozing',
      'Oila haqida iliq xulosa gap qoʻshing',
    ],
    modelAnswerTr:
      'Benim ailem dört kişilik. Babam mühendis, annem ise doktor. Bir küçük kardeşim var; o lisede okuyor. Akşamları birlikte yemek yiyoruz ve sohbet ediyoruz. Ailemi çok seviyorum.',
    modelAnswerUz:
      'Mening oilam toʻrt kishilik. Otam muhandis, onam esa shifokor. Bitta kichik ukam bor; u litseyda oʻqiydi. Kechqurun birga ovqatlanamiz va suhbatlashamiz. Oilamni juda yaxshi koʻraman.',
  },
  'a1-06': {
    titleUz: 'Sevimli mashgʻulotingiz haqida',
    scenarioUz:
      'Boʻsh vaqtingizda nima qilishni yaxshi koʻrasiz va nimani yoqtirmaysiz? "seviyorum / sevmiyorum" iboralari bilan yozing.',
    minWords: 18,
    recommendedWords: '18–35 soʻz',
    keyPhrases: [
      { tr: 'boş zamanlarımda', uz: 'boʻsh vaqtlarimda', match: ['boş zaman', 'boş vakit'] },
      { tr: 'seviyorum', uz: 'yaxshi koʻraman', match: ['seviyor', 'hoşlanıyor'] },
      { tr: 'sevmiyorum', uz: 'yoqtirmayman', match: ['sevmiyor', 'hoşlanmıyor'] },
      { tr: 'parkta', uz: 'bogʻda', match: ['park', 'yürüyüş', 'kitap', 'müzik', 'spor'] },
    ],
    checklistUz: [
      'Kamida 2 ta yoqtirgan mashgʻulotingizni yozing',
      '1 ta yoqtirmaydigan narsani ham kiriting',
      'Hozirgi zamon shakllarini toʻgʻri yozing',
    ],
    modelAnswerTr:
      'Boş zamanlarımda parkta yürümeyi ve kitap okumayı çok seviyorum. Hafta sonları arkadaşlarımla müzik dinliyorum. Ama evde bütün gün televizyon izlemeyi sevmiyorum. Güneşli havalarda dışarı çıkmak bana enerji veriyor.',
    modelAnswerUz:
      'Boʻsh vaqtlarimda bogʻda sayr qilishni va kitob oʻqishni juda yaxshi koʻraman. Dam olish kunlari doʻstlarim bilan musiqa tinglayman. Lekin uyda kun boʻyi televizor koʻrishni yoqtirmayman. Quyoshli havoda tashqariga chiqish menga quvvat beradi.',
  },
  'a1-07': {
    titleUz: 'Mahallangizni tasvirlang',
    scenarioUz:
      'Yashaydigan mahallangizda qaysi joylar borligini va u yer qanday ekanligini joylashuv qoʻshimchalari (-da/-de/-ta/-te) bilan yozing.',
    minWords: 20,
    recommendedWords: '20–40 soʻz',
    keyPhrases: [
      { tr: 'mahallemiz', uz: 'mahallamiz', match: ['mahalle'] },
      { tr: 'yanında / karşısında', uz: 'yonida / roʻparasida', match: ['yanında', 'karşısında', 'yakın', 'ortasında'] },
      { tr: 'market / fırın', uz: 'doʻkon / novvoyxona', match: ['market', 'fırın', 'eczane', 'park', 'kafe'] },
      { tr: 'sakin / güzel', uz: 'tinch / chiroyli', match: ['sakin', 'güzel', 'temiz', 'yeşil'] },
    ],
    checklistUz: [
      'Kamida 3 ta joy nomini (doʻkon, park, dorixona kabi) ishlating',
      'Joylashuv soʻzlaridan (yanında, karşısında) foydalaning',
      'Mahallangiz haqida umumiy fikringizni bildiring',
    ],
    modelAnswerTr:
      'Bizim mahallemiz çok sakin ve yeşil. Evimizin yanında küçük bir market ve taze ekmek satan bir fırın var. Marketin karşısında büyük bir park bulunuyor. Çocuklar akşamları o parkta oynuyorlar.',
    modelAnswerUz:
      'Bizning mahallamiz juda tinch va yashil. Uyimiz yonida kichik doʻkon va issiq non sotadigan novvoyxona bor. Doʻkon roʻparasida katta bogʻ joylashgan. Bolalar kechqurun oʻsha bogʻda oʻynashadi.',
  },
  'a1-08': {
    titleUz: 'Shahar boʻylab yoʻl koʻrsating',
    scenarioUz:
      'Bir sayyoh sizdan vokzal yoki kafega qanday borishni soʻradi. Oddiy buyruq va yoʻnalish soʻzlari bilan yoʻlni tushuntiring.',
    minWords: 18,
    recommendedWords: '18–35 soʻz',
    keyPhrases: [
      { tr: 'düz gidin', uz: 'toʻgʻriga boring', match: ['düz', 'ilerleyin'] },
      { tr: 'sağa / sola dönün', uz: 'oʻngga / chapga buriling', match: ['sağa', 'sola', 'dön'] },
      { tr: 'yakında', uz: 'yaqinda', match: ['yakın', 'dakika', 'metre'] },
      { tr: 'karşınızda', uz: 'roʻparangizda', match: ['karşınızda', 'yanında', 'solunda', 'sağında'] },
    ],
    checklistUz: [
      'Yoʻnalishni bosqichma-bosqich tushuntiring',
      'Kamida bitta burilish koʻrsating (sağa/sola)',
      'Xushmuomala yakunlovchi soʻz qoʻshing',
    ],
    modelAnswerTr:
      'Affedersiniz, müzeye gitmek çok kolay. Buradan düz gidin ve ikinci caddeden sağa dönün. Yaklaşık beş dakika yürüyün. Büyük kütüphanenin yanında müze karşınızda olacak. İyi gezmeler!',
    modelAnswerUz:
      'Kechirasiz, muzeyga borish juda oson. Bu yerdan toʻgʻriga boring va ikkinchi koʻchadan oʻngga buriling. Taxminan besh daqiqa yuring. Katta kutubxona yonida muzey roʻparangizda boʻladi. Yaxshi sayrlar!',
  },
  'a1-09': {
    titleUz: 'Sevimli faslingiz va dam olish rejangiz',
    scenarioUz:
      'Qaysi faslni eng koʻp yoqtirishingizni, ob-havo qanday boʻlishini va shu faslda nimalar qilishingizni yozing.',
    minWords: 20,
    recommendedWords: '20–40 soʻz',
    keyPhrases: [
      { tr: 'mevsim', uz: 'fasl', match: ['mevsim', 'ilkbahar', 'yaz', 'sonbahar', 'kış'] },
      { tr: 'hava', uz: 'ob-havo', match: ['hava'] },
      { tr: 'güneşli / sıcak', uz: 'quyoshli / issiq', match: ['güneşli', 'sıcak', 'serin', 'soğuk', 'yağmurlu', 'karlı'] },
      { tr: 'tatil / plan', uz: 'taʼtil / reja', match: ['tatil', 'plan', 'gitmek', 'gideceğ', 'gidiyor'] },
    ],
    checklistUz: [
      'Kamida 1 ta fasl va ob-havo sifatini yozing',
      'Oʻsha faslda qilmoqchi boʻlgan ishlaringizni sanab oʻting',
      'Gaplarni bir-biriga mantiqiy bogʻlang',
    ],
    modelAnswerTr:
      'En sevdiğim mevsim ilkbahar. İlkbaharda hava ılık ve güneşli oluyor, her yer çiçek açıyor. Ben hafta sonları ailemle pikniğe gitmeyi planlıyorum. Ayrıca akşamları bahçede çay içmek çok güzel.',
    modelAnswerUz:
      'Eng yaxshi koʻrgan faslim bahor. Bahorda ob-havo iliq va quyoshli boʻladi, hamma joy gullaydi. Men dam olish kunlari oilam bilan sayrga chiqishni rejalashtiryapman. Shuningdek, kechqurun bogʻda choy ichish juda yoqimli.',
  },
  'a1-10': {
    titleUz: 'Kechki ovqat uchun xarid roʻyxati va qisqa xat',
    scenarioUz:
      'Doʻstingizga doʻkondan nimalar olish kerakligini, miqdorini va narx haqidagi qisqa fikringizni turk tilida yozing.',
    minWords: 20,
    recommendedWords: '20–40 soʻz',
    keyPhrases: [
      { tr: 'kilo', uz: 'kilo', match: ['kilo', 'tane', 'litre', 'paket'] },
      { tr: 'domates / ekmek', uz: 'pomidor / non', match: ['domates', 'ekmek', 'elma', 'peynir', 'süt', 'salatalık'] },
      { tr: 'taze', uz: 'yangi, sarxil', match: ['taze', 'ucuz', 'pahalı'] },
      { tr: 'alalım', uz: 'olaylik', match: ['alalım', 'lazım', 'istiyor', 'alacağım'] },
    ],
    checklistUz: [
      'Kamida 4 ta mahsulot va miqdorini yozing',
      'Sifat qoʻshing (taze, ucuz, lezzetli)',
      'Xatni samimiy iltimos bilan yakunlang',
    ],
    modelAnswerTr:
      'Merhaba! Akşam yemeği için pazara gidiyorum. İki kilo domates, bir kilo salatalık, taze ekmek ve biraz peynir alacağım. Meyveler çok taze ve uygun fiyatlı. Başka bir şey lazım mı?',
    modelAnswerUz:
      'Salom! Kechki ovqat uchun bozorga ketyapman. Ikki kilo pomidor, bir kilo bodring, issiq non va biroz pishloq olaman. Mevalar juda sarxil va hamyonbop. Yana biror narsa kerakmi?',
  },
};
