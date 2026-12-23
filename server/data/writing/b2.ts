import type { ServerWritingPack } from './types.ts';

export const WRITING_B2: Record<string, ServerWritingPack> = {
  'b2-01': {
    titleUz: 'Tarixiy obidani taʼmirlash haqida hisobot',
    scenarioUz:
      'Shahar kengashi uchun tarixiy bino yoki bogʻning qayta tiklangani haqida majhul nisbat (-ıl/-il/-n) shakllarida rasmiy qisqa xabar yozing.',
    minWords: 45,
    recommendedWords: '45–80 soʻz',
    keyPhrases: [
      { tr: 'restore edildi', uz: 'taʼmirlandi', match: ['restore', 'onarıld', 'yenilend'] },
      { tr: 'ziyarete açıldı', uz: 'tashrifga ochildi', match: ['açıldı', 'açılmış'] },
      { tr: 'tarafından', uz: 'tomonidan', match: ['tarafından'] },
      { tr: 'düzenlenecek', uz: 'tashkil etiladi', match: ['düzenlenecek', 'yapılacak', 'kullanılacak'] },
    ],
    checklistUz: [
      'Majhul nisbat feʼllarini kamida 3 marta qoʻllang',
      'Loyiha kim tomonidan amalga oshirilganini koʻrsating',
      'Rasmiy va betaraf uslubni saqlang',
    ],
    modelAnswerTr:
      'Şehrimizdeki tarihi kütüphane iki yıl süren kapsamlı çalışmaların ardından yeniden restore edildi ve geçen hafta ziyarete açıldı. Proje, kültür müdürlüğü ile yerel üniversite tarafından ortaklaşa yürütüldü. Restorasyon sürecinde eski taş duvarlar özenle onarıldı ve aydınlatma sistemi modernleştirildi. Yetkililerin açıklamasına göre binada her ay ücretsiz sergi ve söyleşiler düzenlenecek.',
    modelAnswerUz:
      'Shahrimizdagi tarixiy kutubxona ikki yil davom etgan keng koʻlamli ishlardan soʻng qayta tiklandi va oʻtgan hafta tashrif buyuruvchilarga ochildi. Loyiha madaniyat boshqarmasi va mahalliy universitet tomonidan hamkorlikda amalga oshirildi. Taʼmirlash jarayonida eski tosh devorlar sinchkovlik bilan tuzatildi va yoritish tizimi zamonaviylashtirildi. Mutasaddilarning maʼlum qilishicha, binoda har oy bepul koʻrgazma va uchrashuvlar tashkil etiladi.',
  },
  'b2-02': {
    titleUz: 'Tadbir tayyorgarligi boʻyicha ish topshirigʻi',
    scenarioUz:
      'Jamoangiz bilan konferensiya yoki seminar oʻtkazmoqchisiz. Kimga qanday ish buyurilganini orttirma nisbat (-tır/-dir/-t) shakllarida yozing.',
    minWords: 45,
    recommendedWords: '45–80 soʻz',
    keyPhrases: [
      { tr: 'kontrol ettirdik', uz: 'tekshirtirdik', match: ['kontrol ettir', 'hazırlat', 'yaptır'] },
      { tr: 'görevlendirdi', uz: 'topshiriq berdi', match: ['görevlendir', 'planla', 'sorumlu', 'başlat'] },
      { tr: 'katılımcı', uz: 'ishtirokchi', match: ['katılımcı', 'konuk', 'konuşmacı'] },
      { tr: 'program', uz: 'dastur', match: ['program', 'konferans', 'etkinlik'] },
    ],
    checklistUz: [
      'Orttirma nisbat feʼllarini (hazırlattık, yaptırdık) ishlating',
      'Kamida 3 ta aniq tashkiliy vazifani bayon qiling',
      'Tadbir maqsadini qisqa eslating',
    ],
    modelAnswerTr:
      'Önümüzdeki ay düzenleyeceğimiz teknoloji konferansı için tüm hazırlıkları başlattık. Önce teknik ekibe salonun ses sistemini kontrol ettirdik. Ardından bir tasarım ofisine afişleri ve dijital davetiyeleri hazırlattık. Yurt dışından gelecek konuşmacıların otel rezervasyonları ise asistanımıza yaptırıldı. Etkinlik sonunda katılımcılara kısa bir değerlendirme anketi doldurtularak sonuçlar raporlanacak.',
    modelAnswerUz:
      'Kelasi oy oʻtkazadigan texnologiya konferensiyamiz uchun barcha tayyorgarliklarni boshladik. Avval texnik jamoaga zalning ovoz tizimini tekshirtirdik. Soʻngra dizayn ofisiga afishalar va raqamli taklifnomalarni tayyorlattik. Xorijdan keladigan maʼruzachilarning mehmonxona bandlovlari esa assistentimizga qildirildi. Tadbir yakunida ishtirokchilarga qisqa baholash soʻrovnomasi toʻldirtirilib, natijalar hisobot qilinadi.',
  },
  'b2-03': {
    titleUz: 'Yangilik yoki matbuot bayonotini koʻchirma gapda yozing',
    scenarioUz:
      'Shahar hokimi yoki direktor bildirgan eʼlonni boshqa birovga yetkazib berayotgandek koʻchirma gap (-dığını belirtti/söyledi) yordamida yozing.',
    minWords: 45,
    recommendedWords: '45–80 soʻz',
    keyPhrases: [
      { tr: 'belirtti', uz: 'taʼkidladi', match: ['belirtti', 'söyledi', 'açıkladı', 'vurguladı'] },
      { tr: 'açılacağını', uz: 'ochilishini', match: ['acağını', 'eceğini', 'dığını', 'diğini'] },
      { tr: 'ifade etti', uz: 'bildirdi', match: ['ifade etti', 'duyurdu', 'hatırlattı'] },
      { tr: 'karar', uz: 'qaror', match: ['karar', 'proje', 'plan', 'hat'] },
    ],
    checklistUz: [
      'Oʻzlashtirma gap shakllarini (-dığını, -acağını) ishlating',
      'Xabar manbasini (hokim, vazir, direktor) koʻrsating',
      'Kamida 2 ta aniq qarorni yetkazing',
    ],
    modelAnswerTr:
      'Belediye başkanı sabah düzenlediği basın toplantısında şehir içi ulaşımda yeni adımlar atılacağını duyurdu. Başkan, yaz aylarına kadar elektrikli otobüs hatlarının açılacağını ve bisiklet yollarının genişletileceğini belirtti. Gazetecilerin maliyetle ilgili sorularına yanıt vererek bütçenin önemli bölümünün yeşil hibelerden karşılanacağını ifade etti. Ayrıca vatandaşların önerilerini çevrim içi portaldan paylaşabileceklerini hatırlattı.',
    modelAnswerUz:
      'Shahar hokimi ertalab oʻtkazgan matbuot anjumanida shahar ichi transportida yangi qadamlar tashlanishini maʼlum qildi. Hokim yoz oylarigacha elektr avtobus yoʻnalishlari ochilishini va velosiped yoʻlaklari kengaytirilishini taʼkidladi. Jurnalistlarning xarajat haqidagi savollariga javob berib, budjetning muhim qismi yashil grantlardan qoplanishini bildirdi. Shuningdek, fuqarolar takliflarini onlayn portaldan yuborishlari mumkinligini eslatdi.',
  },
  'b2-04': {
    titleUz: 'Qiyinchiliklarga qaramay yashil shahar',
    scenarioUz:
      'Shahar ekologiya muammolariga qaramay nimalar qilish kerakligini "-mesine rağmen / -dığı hâlde" zidlovchi bogʻlovchilari bilan tahlil qiling.',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'rağmen', uz: 'qaramay', match: ['rağmen', 'karşın'] },
      { tr: 'hâlde', uz: 'boʻlsa-da', match: ['hâlde', 'halde'] },
      { tr: 'geri dönüşüm', uz: 'qayta ishlash', match: ['geri dönüş', 'enerji', 'çevre'] },
      { tr: 'uzun vadede', uz: 'uzoq muddatda', match: ['uzun vade', 'sürdürülebilir', 'farkındalık'] },
    ],
    checklistUz: [
      '"-mesine rağmen" yoki "-dığı hâlde" konstruksiyalarini ishlating',
      'Muammo va yechimni muvozanatli koʻrsating',
      'Kuchli xulosa bilan tugating',
    ],
    modelAnswerTr:
      'Büyük şehirlerde nüfus hızla artmasına rağmen yeşil alanların korunması hayati önem taşımaktadır. Toplu taşıma gelişmiş olduğu hâlde pek çok vatandaş özel araç kullanmaya devam ediyor. Yüksek başlangıç maliyetlerine rağmen güneş enerjisine yatırım yapmak uzun vadede hem çevreye hem de bütçeye ciddi katkı sağlar. Dolayısıyla kalıcı bir başarı için altyapı kadar toplumsal farkındalık da güçlendirilmelidir.',
    modelAnswerUz:
      'Yirik shaharlarda aholi tez oʻsib borishiga qaramay, yashil hududlarni asrash hayotiy ahamiyatga ega. Jamoat transporti rivojlangan boʻlsa-da, koʻplab fuqarolar shaxsiy avtomobildan foydalanishda davom etmoqda. Boshlangʻich xarajatlar yuqori boʻlishiga qaramay, quyosh energiyasiga sarmoya kiritish uzoq muddatda ham atrof-muhitga, ham budjetga jiddiy hissa qoʻshadi. Demak, barqaror muvaffaqiyat uchun infratuzilma bilan birga ijtimoiy onglilik ham kuchaytirilishi lozim.',
  },
  'b2-05': {
    titleUz: 'Tadqiqot xulosasi va tavsiyalar',
    scenarioUz:
      'Raqamli va anʼanaviy usullarni solishtiradigan kichik akademik taqdimot xulosasini yozing (masalan, qogʻozda vs ekranda oʻqish).',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'araştırma', uz: 'tadqiqot', match: ['araştırma', 'çalışma', 'inceleme'] },
      { tr: 'gözlemlendi', uz: 'kuzatildi', match: ['gözlemlend', 'gösteriyor', 'ortaya çıktı'] },
      { tr: 'sonuç olarak', uz: 'xulosa qilib aytganda', match: ['sonuç olarak', 'dolayısıyla', 'kısacası'] },
      { tr: 'öneriliyor', uz: 'tavsiya etiladi', match: ['öner', 'tavsiye'] },
    ],
    checklistUz: [
      'Ilmiy, xolis va tushunarli uslubdan foydalaning',
      'Kuzatilgan asosiy farqni aniq ayting',
      'Amaliy tavsiya bilan yakunlang',
    ],
    modelAnswerTr:
      'Yürüttüğümüz araştırma, öğrencilerin not alma alışkanlıklarının kalıcı öğrenme üzerindeki etkisini inceledi. Veriler incelendiğinde, kâğıt kalem kullanan grubun temel kavramları dijital ortamda çalışanlara kıyasla daha uzun süre hatırladığı gözlemlendi. Bunun başlıca nedeni, elle yazma sırasında bilginin zihinsel olarak özetlenmesidir. Sonuç olarak, verimli bir tekrar süreci için klasik ve dijital araçların dengeli biçimde birleştirilmesi önerilmektedir.',
    modelAnswerUz:
      'Olib borgan tadqiqotimiz talabalarning eslatma olish odatlarining mustahkam oʻrganishga taʼsirini tahlil qildi. Maʼlumotlar koʻrib chiqilganda, qogʻoz-qalam ishlatgan guruh asosiy tushunchalarni raqamli muhitda ishlaganlarga nisbatan uzoqroq eslab qolgani kuzatildi. Buning asosiy sababi qoʻlda yozish chogʻida axborotning aqliy jihatdan qisqartirilishidir. Xulosa qilib aytganda, samarali takrorlash jarayoni uchun anʼanaviy va raqamli vositalarni muvozanatli uygʻunlashtirish tavsiya etiladi.',
  },
  'b2-06': {
    titleUz: 'Oʻtgan tajriba va "agar ... boʻlganida edi"',
    scenarioUz:
      'Hayotingiz yoki loyihangizdagi bir tajribaga ortga nazar solib, "-saydı ... -rdı" xayoliy shart shaklida tahliliy xulosa yozing.',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'olsaydım', uz: 'boʻlganimda edi', match: ['saydım', 'seydim', 'saydık', 'seydik'] },
      { tr: 'yapmazdım', uz: 'qilmas edim', match: ['zdım', 'zdim', 'rdım', 'rdim', 'lardı', 'lerdi'] },
      { tr: 'tecrübe', uz: 'tajriba', match: ['tecrübe', 'deneyim', 'ders'] },
      { tr: 'pişman', uz: 'afsus', match: ['pişman', 'önemli', 'değerli'] },
    ],
    checklistUz: [
      'Xayoliy shart (-saydı ... -rdı) konstruksiyasini kamida 2 marta qoʻllang',
      'Xato yoki kamchilikdan olingan saboqni yozing',
      'Ijobiy va yetuk yakun yasang',
    ],
    modelAnswerTr:
      'Beş yıl önceki küçük projeme yeniden başlama şansım olsaydı, ilk olarak daha ayrıntılı bir plan yapardım. Deneyimli bir danışmanla erken aşamada çalışsaydım, ilk aylardaki gereksiz harcamaları kesinlikle yapmazdım. Yine de hiçbir zorluktan pişman değilim; çünkü her hata bana paha biçilmez bir tecrübe kazandırdı. Önemli olan geçmişe takılmak değil, ders alıp daha kararlı ilerlemektir.',
    modelAnswerUz:
      'Besh yil avvalgi kichik loyihamni qaytadan boshlash imkonim boʻlganida edi, eng avval batafsilroq reja tuzgan boʻlardim. Tajribali maslahatchi bilan erta bosqichda ishlaganimda edi, dastlabki oylardagi ortiqcha xarajatlarni aslo qilmas edim. Shunga qaramay, hech bir qiyinchilikdan afsuslanmayman; chunki har bir xato menga bebaho tajriba berdi. Muhimi oʻtmishga bogʻlanib qolmaslik, saboq olib qatʼiyat bilan olgʻa intilishdir.',
  },
  'b2-07': {
    titleUz: 'Rasmiy hamkorlik taklif xati (E-pochta)',
    scenarioUz:
      'Turkiyadagi bir universitet yoki kompaniyaga qoʻshma taʼlim/madaniyat loyihasi boʻyicha rasmiy taklif e-pochtasini yozing.',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'Sayın Yetkili', uz: 'Hurmatli mutasaddi', match: ['sayın'] },
      { tr: 'iş birliği', uz: 'hamkorlik', match: ['iş birliği', 'ortak'] },
      { tr: 'memnuniyet duyarız', uz: 'mamnun boʻlamiz', match: ['memnuniyet', 'arzu ediyoruz'] },
      { tr: 'Saygılarımla', uz: 'Hurmat bilan', match: ['saygı'] },
    ],
    checklistUz: [
      'Rasmiy murojaat (Sayın ...) va yakun (Saygılarımla) ishlating',
      'Hamkorlik taklifining maqsadi va foydasini aniq yozing',
      'Uchrashuv yoki javob kutayotganingizni bildiring',
    ],
    modelAnswerTr:
      'Sayın Yetkili, kurumumuz son beş yıldır Türkiye ile Özbekistan arasındaki eğitim projelerinde aktif rol almaktadır. Önümüzdeki dönem düzenleyeceğimiz çevrim içi kültür haftasında kurumunuzla iş birliği yapmayı arzu ediyoruz. Katılımınız kapsamında öğrencilerinize özel bir seminer oturumu tahsis edilecektir. Ayrıntılı programı ekte sunuyor, konuyu uygun bir tarihte değerlendirmekten memnuniyet duyacağımızı belirtmek istiyoruz. Saygılarımla.',
    modelAnswerUz:
      'Hurmatli mutasaddi, tashkilotimiz soʻnggi besh yil davomida Turkiya va Oʻzbekiston oʻrtasidagi taʼlim loyihalarida faol ishtirok etib kelmoqda. Kelgusi mavsumda oʻtkazadigan onlayn madaniyat haftaligimizda tashkilotingiz bilan hamkorlik qilishni istaymiz. Ishtirokingiz doirasida talabalaringiz uchun maxsus seminar majlisi ajratiladi. Batafsil dasturni ilovada taqdim etib, masalani qulay sanada muhokama qilishdan mamnun boʻlishimizni bildiramiz. Hurmat bilan.',
  },
  'b2-08': {
    titleUz: 'Samarali jamoaviy ish haqida fikr',
    scenarioUz:
      'Ish yoki oʻqish jamoasida muvaffaqiyatga erishish uchun birgalikda harakat qilish (işteş feʼllar: buluşmak, paylaşmak, danışmak) haqida esse yozing.',
    minWords: 45,
    recommendedWords: '45–80 soʻz',
    keyPhrases: [
      { tr: 'görüş alışverişi', uz: 'fikr almashish', match: ['görüş', 'fikir alışveriş', 'tartış'] },
      { tr: 'birbirine güvenmek', uz: 'bir-biriga ishonish', match: ['birbir', 'güven', 'destek'] },
      { tr: 'iletişim', uz: 'muloqot', match: ['iletişim', 'anlaş'] },
      { tr: 'çözüm', uz: 'yechim', match: ['çözüm', 'başarı', 'uyum'] },
    ],
    checklistUz: [
      'Birgalikda ishlashga oid feʼllar (danışmak, paylaşmak, tartışmak) ishlating',
      'Muloqot uzilishining xavfini koʻrsating',
      'Konstruktiv tanqid va ishonch haqida xulosa bering',
    ],
    modelAnswerTr:
      'Başarılı bir proje yalnızca bireysel yetenekle değil, ekip üyelerinin uyum içinde çalışmasıyla gerçekleşir. Çalışanlar düzenli toplantılarda birbirlerine danışıp görüş alışverişinde bulunduğunda daha yaratıcı çözümler ortaya çıkar. Ancak iletişim kopukluğu yaşandığında küçük anlaşmazlıklar büyüyerek takvimi aksatabilir. Bu nedenle sağlıklı bir ekipte herkes sorumluluğu paylaşmalı ve yapıcı eleştiriyi açık yüreklilikle karşılamalıdır.',
    modelAnswerUz:
      'Muvaffaqiyatli loyiha nafaqat shaxsiy qobiliyat bilan, balki jamoa aʼzolarining uygʻun ishlashi bilan amalga oshadi. Xodimlar muntazam uchrashuvlarda bir-biri bilan maslahatlashib fikr almashganda, yanada ijodiy yechimlar paydo boʻladi. Biroq muloqot uzilishi yuz berganda kichik kelishmovchiliklar kattalashib, jadvalni buzishi mumkin. Shu bois sogʻlom jamoada hamma masʼuliyatni boʻlishishi va konstruktiv tanqidni ochiq koʻngil bilan qabul qilishi lozim.',
  },
  'b2-09': {
    titleUz: 'Raqamli media savodxonligi haqida sharh',
    scenarioUz:
      'Ijtimoiy tarmoqlardagi ishonchli va chalgʻituvchi maʼlumotlarni ajratish boʻyicha oʻquvchilarga murojaat yozing.',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'sosyal medya', uz: 'ijtimoiy tarmoq', match: ['sosyal medya', 'dijital'] },
      { tr: 'teyit etmek', uz: 'tekshirib tasdiqlash', match: ['teyit', 'doğrula', 'kontrol et'] },
      { tr: 'güvenilir kaynak', uz: 'ishonchli manba', match: ['güvenilir', 'kaynak', 'bilimsel'] },
      { tr: 'bilinçli', uz: 'ongli', match: ['bilinçli', 'sorumluluk'] },
    ],
    checklistUz: [
      'Ijtimoiy tarmoqlarning ijobiy va salbiy tomonlarini qisqa yoriting',
      'Xabarni tekshirish usulini (manba, dalil) ayting',
      'Masʼuliyatli foydalanishga chaqiring',
    ],
    modelAnswerTr:
      'Sosyal medya platformları güncel gelişmeleri hızla takip etmek için güçlü bir araçtır; ancak yanıltıcı bilgiler de aynı hızla yayılabilmektedir. Özellikle çevre ve sağlık gibi hassas konularda karşılaştığımız haberleri paylaşmadan önce güvenilir kaynaklardan teyit etmeliyiz. Tek bir başlığa bakarak karar vermek yerine bilimsel verilere başvurmak bilinçli dijital vatandaşlığın gereğidir. Doğru bilgiyi paylaşmak toplumsal sorumluluğumuzdur.',
    modelAnswerUz:
      'Ijtimoiy tarmoq platformalari dolzarb yangiliklarni tez kuzatish uchun kuchli vositadir; biroq chalgʻituvchi maʼlumotlar ham xuddi shunday tez tarqalishi mumkin. Ayniqsa, ekologiya va sogʻliq kabi nozik mavzularda duch kelgan xabarlarimizni ulashishdan avval ishonchli manbalardan tekshirib koʻrishimiz lozim. Bitta sarlavhaga qarab xulosa chiqarish oʻrniga, ilmiy maʼlumotlarga murojaat qilish ongli raqamli fuqarolik talabidir. Toʻgʻri axborotni ulashish ijtimoiy masʼuliyatimizdir.',
  },
  'b2-10': {
    titleUz: 'Bahs-munozarada qatʼiy va asosli fikr',
    scenarioUz:
      '"Texnologiya odamlarni yaqinlashtiradimi yoki uzoqlashtiradimi?" mavzusida dalillarga asoslangan qisqa bahs matnini yozing.',
    minWords: 50,
    recommendedWords: '50–85 soʻz',
    keyPhrases: [
      { tr: 'buna karşılık', uz: 'bunga qarshi', match: ['buna karşılık', 'öte yandan', 'ancak'] },
      { tr: 'kanıt', uz: 'dalil', match: ['kanıt', 'örnek', 'istatistik', 'göster'] },
      { tr: 'ikna', uz: 'ishontirish', match: ['ikna', 'argüman', 'savun'] },
      { tr: 'ölçülü', uz: 'meʼyorida', match: ['ölçü', 'denge', 'bilinçli'] },
    ],
    checklistUz: [
      'Oʻz pozitsiyangizni aniq bayon qiling',
      'Qarshi fikrga hurmat bilan javob bering',
      'Mantiqiy dalil va muvozanatli xulosa bering',
    ],
    modelAnswerTr:
      'Teknolojinin insan ilişkileri üzerindeki etkisi tartışılırken iki farklı görüş öne çıkıyor. Bir kesim anlık iletişimin mesafeleri ortadan kaldırdığını savunuyor. Buna karşılık diğer görüş, ekran bağımlılığının yüz yüze sohbeti zayıflattığını ileri sürüyor. Somut örneklere bakıldığında her iki argümanın da haklılık payı vardır. Dolayısıyla asıl mesele teknolojiyi suçlamak değil, onu ölçülü ve bilinçli kullanabilmektir.',
    modelAnswerUz:
      'Texnologiyaning inson munosabatlariga taʼsiri muhokama qilinarkan, ikki xil qarash ilgari surilmoqda. Bir guruh tezkor muloqot masofalarni yoʻqotishini himoya qiladi. Bunga qarshi boshqa fikr esa ekranga qaramlik yuzma-yuz suhbatni zaiflashtirishini taʼkidlaydi. Aniq misollarga qaralganda, har ikki dalilning ham haqiqat ulushi bor. Demak, asosiy masala texnologiyani ayblash emas, undan meʼyorida va ongli foydalana olishdir.',
  },
};
