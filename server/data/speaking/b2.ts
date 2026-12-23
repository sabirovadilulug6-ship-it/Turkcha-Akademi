import type { SpeakingPack } from './types.ts';

export const SPEAKING_B2: Record<string, SpeakingPack> = {
  'b2-01': {
    titleUz: 'Rasmiy yangilikni yetkazish (Majhul nisbat)',
    scenarioUz:
      'Tarixiy bino yoki madaniyat markazi ochilishi haqida diktor ohangida aniq va rasmiy gapiring.',
    phrases: [
      {
        tr: 'Tarihi kervansaray üç yıllık restorasyonun ardından yeniden açıldı.',
        uz: 'Tarixiy karvonsaroy uch yillik restavratsiyadan soʻng qayta ochildi.',
        tipUz: '“restorasyonun” soʻzini ravon va rasmiy ohangda talaffuz qiling.',
      },
      {
        tr: 'Proje, kültür bakanlığı ve üniversite tarafından ortaklaşa yürütüldü.',
        uz: 'Loyiha madaniyat vazirligi va universitet tomonidan hamkorlikda olib borildi.',
        tipUz: '“ortaklaşa yürütüldü” qismida “ü” tovushlarini bir xil yumshoq ayting.',
      },
      {
        tr: 'Binanın üst katları araştırma kütüphanesi olarak kullanılacak.',
        uz: 'Binoning yuqori qavatlari tadqiqot kutubxonasi sifatida foydalaniladi.',
        tipUz: '“kullanılacak” soʻzida ikki “l” aniq sezilsin.',
      },
    ],
    roleplaySpeaker: 'Hakan (Muxbir)',
    roleplayPromptTr: 'Restorasyon çalışmaları nasıl yürütüldü ve bina nasıl kullanılacak?',
    roleplayPromptUz: 'Restavratsiya ishlari qanday olib borildi va bino qanday ishlatiladi?',
    suggestedReplies: [
      { tr: 'Çalışmalar uzman ekipler tarafından yürütüldü; bina artık kütüphane olarak kullanılacak.', uz: 'Ishlar mutaxassis jamoalar tomonidan olib borildi; bino endi kutubxona sifatida ishlatiladi.' },
      { tr: 'Duvarlar özenle onarıldı ve her hafta ücretsiz söyleşiler düzenlenecek.', uz: 'Devorlar sinchkovlik bilan taʼmirlandi va har hafta bepul suhbatlar tashkil etiladi.' },
    ],
  },
  'b2-02': {
    titleUz: 'Tadbir tashkilotchisi sifatida hisobot bering',
    scenarioUz:
      'Orttirma nisbat feʼllari bilan konferensiya tayyorgarligini rahbarga ogʻzaki tushuntiring.',
    phrases: [
      {
        tr: 'Teknik ekibe salonun ses ve görüntü sistemlerini kontrol ettirdik.',
        uz: 'Texnik jamoaga zalning ovoz va tasvir tizimlarini tekshirtirdik.',
        tipUz: '“ettirdik” soʻzida ikki “t” tovushini aniq ajrating.',
      },
      {
        tr: 'Konuşmacıların otel rezervasyonlarını asistanımıza yaptırdık.',
        uz: 'Maʼruzachilarning mehmonxona bandlovlarini assistentimizga qildirdik.',
        tipUz: '“rezervasyonlarını” uzun soʻzini shoshmasdan, ritmik ayting.',
      },
      {
        tr: 'Etkinlik sonunda katılımcılara kısa bir anket doldurtacağız.',
        uz: 'Tadbir yakunida ishtirokchilarga qisqa soʻrovnoma toʻldirtiramiz.',
        tipUz: '“doldurtacağız” soʻzida “ğ” yumshoq oʻqiladi.',
      },
    ],
    roleplaySpeaker: 'Murat (Direktor)',
    roleplayPromptTr: 'Konferans öncesi davetiyeler ve teknik kontroller hazır mı?',
    roleplayPromptUz: 'Konferansiya oldidan taklifnomalar va texnik tekshiruvlar tayyormi?',
    suggestedReplies: [
      { tr: 'Evet, davetiyeleri tasarım ekibine hazırlattık, ses sistemini de kontrol ettirdik.', uz: 'Ha, taklifnomalarni dizayn jamoasiga tayyorlattik, ovoz tizimini ham tekshirtirdik.' },
      { tr: 'Tüm hazırlıklar tamamlandı; tercümanlarla da anlaşma yapıldı.', uz: 'Barcha tayyorgarliklar yakunlandi; tarjimonlar bilan ham kelishuv tuzildi.' },
    ],
  },
  'b2-03': {
    titleUz: 'Matbuot bayonotini yetkazing',
    scenarioUz:
      'Koʻchirma gap (-dığını belirtti / -acağını açıkladı) shaklida muhim xabarni yetkazing.',
    phrases: [
      {
        tr: 'Başkan, yaz aylarına kadar elektrikli otobüslerin başlayacağını duyurdu.',
        uz: 'Hokim yoz oylarigacha elektr avtobuslar ishga tushishini maʼlum qildi.',
        tipUz: '“başlayacağını” soʻzini bitta nafasda ravon oʻqing.',
      },
      {
        tr: 'Bütçenin büyük kısmının hibelerden karşılanacağını belirtti.',
        uz: 'Budjetning katta qismi grantlardan qoplanishini taʼkidladi.',
        tipUz: '“karşılanacağını” soʻzida “ş” va “ğ” tovushlariga eʼtibor bering.',
      },
      {
        tr: 'Vatandaşların önerilerini çevrim içi platformdan paylaşabileceğini hatırlattı.',
        uz: 'Fuqarolar takliflarini onlayn platformadan yuborishi mumkinligini eslatdi.',
        tipUz: '“çevrim içi” iborasini aniq urgʻu bilan ayting.',
      },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptTr: 'Toplantıda belediye başkanı trafik sorunu için ne söyledi?',
    roleplayPromptUz: 'Majlisda shahar hokimi tirbandlik muammosi haqida nima dedi?',
    suggestedReplies: [
      { tr: 'Bisiklet yollarının genişletileceğini ve akıllı ışıkların kurulacağını söyledi.', uz: 'Velosiped yoʻlaklari kengaytirilishi va aqlli svetoforlar oʻrnatilishini aytdi.' },
      { tr: 'Yeni elektrikli otobüs hatlarının açılacağını belirtti.', uz: 'Yangi elektr avtobus yoʻnalishlari ochilishini taʼkidladi.' },
    ],
  },
  'b2-04': {
    titleUz: 'Zidlovchi dalillar bilan fikr bildiring',
    scenarioUz:
      'Ekologiya va shahar hayoti haqida “rağmen / hâlde” bogʻlovchilari bilan ravon gapiring.',
    phrases: [
      {
        tr: 'Nüfus hızla artmasına rağmen yeşil alanları korumalıyız.',
        uz: 'Aholi tez oʻsib borishiga qaramay, yashil hududlarni asrashimiz kerak.',
        tipUz: '“rağmen” soʻzida “ğ” oldingi “a”ni choʻzadi.',
      },
      {
        tr: 'Toplu taşıma gelişmiş olduğu hâlde birçok kişi özel araç kullanıyor.',
        uz: 'Jamoat transporti rivojlangan boʻlsa-da, koʻpchilik shaxsiy mashina ishlatadi.',
        tipUz: '“hâlde” soʻzidagi “â” yengil choʻzib oʻqiladi.',
      },
      {
        tr: 'Yüksek maliyetlere karşın temiz enerji uzun vadede kazandırır.',
        uz: 'Yuqori xarajatlarga qaramay, toza energiya uzoq muddatda foyda keltiradi.',
        tipUz: '“karşın” va “kazandırır” soʻzlarini qatʼiy ohangda ayting.',
      },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptTr: 'Sence şehirlerde geri dönüşüm alışkanlığı neden yavaş gelişiyor?',
    roleplayPromptUz: 'Seningcha, shaharlarda qayta ishlash odati nega sekin rivojlanyapti?',
    suggestedReplies: [
      { tr: 'Altyapı kurulmuş olmasına rağmen toplumsal farkındalık hâlâ yeterli değil.', uz: 'Infratuzilma yaratilgan boʻlishiga qaramay, ijtimoiy onglilik hali yetarli emas.' },
      { tr: 'İnsanlar önemi bildikleri hâlde günlük alışkanlıklarını değiştirmekte zorlanıyor.', uz: 'Odamlar ahamiyatini bilsalar-da, kundalik odatlarini oʻzgartirishda qiynalishmoqda.' },
    ],
  },
  'b2-05': {
    titleUz: 'Akademik taqdimot qiling',
    scenarioUz:
      'Kichik tadqiqot natijalarini tinglovchilarga ravon va ishonchli tarzda taqdim eting.',
    phrases: [
      {
        tr: 'Bu araştırmada iki farklı çalışma yöntemini karşılaştırdık.',
        uz: 'Ushbu tadqiqotda ikki xil oʻqish usulini taqqosladik.',
        tipUz: '“karşılaştırdık” soʻzida urgʻuni barqaror saqlang.',
      },
      {
        tr: 'Elde edilen veriler elle not almanın hafızayı güçlendirdiğini gösterdi.',
        uz: 'Olingan maʼlumotlar qoʻlda yozish xotirani mustahkamlashini koʻrsatdi.',
        tipUz: '“güçlendirdiğini” soʻzini ritmik va ravon talaffuz qiling.',
      },
      {
        tr: 'Sonuç olarak her iki yöntemi dengeli kullanmanızı öneriyoruz.',
        uz: 'Xulosa qilib aytganda, har ikki usuldan muvozanatli foydalanishni tavsiya etamiz.',
        tipUz: '“sonuç olarak”dan keyin qisqa nafas pauzasi qiling.',
      },
    ],
    roleplaySpeaker: 'Professor Kaan',
    roleplayPromptTr: 'Çalışmanızdan çıkardığınız en temel sonuç nedir?',
    roleplayPromptUz: 'Tadqiqotingizdan chiqargan eng asosiy xulosangiz nima?',
    suggestedReplies: [
      { tr: 'Bilginin özetlenerek yazılması kavramların daha kalıcı olmasını sağlıyor.', uz: 'Axborotning qisqartirib yozilishi tushunchalarning mustahkam qolishini taʼminlaydi.' },
      { tr: 'Klasik not alma ile dijital tekrarı birlikte kullanmak en yüksek verimi veriyor.', uz: 'Anʼanaviy yozuv va raqamli takrorlashni birga qoʻllash eng yuqori samarani beradi.' },
    ],
  },
  'b2-06': {
    titleUz: 'Tajriba haqida xayoliy shart bilan gapiring',
    scenarioUz:
      '“Agar ... qilganimda edi” tuzilmasi bilan oʻtmishdagi bir qarorni tahlil qiling.',
    phrases: [
      {
        tr: 'Pazar araştırmasını daha dikkatli yapsaydık gereksiz harcama yapmazdık.',
        uz: 'Bozor tadqiqotini eʼtiborliroq qilganimizda edi, ortiqcha xarajat qilmas edik.',
        tipUz: '“yapsaydık” va “yapmazdık” oʻrtasida mantiqiy pauza bering.',
      },
      {
        tr: 'Erken aşamada bir danışmanla çalışsaydım süreç çok daha hızlı ilerlerdi.',
        uz: 'Erta bosqichda maslahatchi bilan ishlaganimda edi, jarayon ancha tezroq ketardi.',
        tipUz: '“danışmanla” soʻzidagi “ş” va “n” tovushlarini tiniq ayting.',
      },
      {
        tr: 'Her yanlış karar bana gelecek için değerli bir tecrübe kazandırdı.',
        uz: 'Har bir notoʻgʻri qaror menga kelajak uchun qimmatli tajriba berdi.',
        tipUz: '“kazandırdı” soʻzini ishonchli va sokin ohangda yakunlang.',
      },
    ],
    roleplaySpeaker: 'Kerem',
    roleplayPromptTr: 'İlk projenize bugün tekrar başlasaydınız neyi farklı yapardınız?',
    roleplayPromptUz: 'Birinchi loyihangizni bugun qayta boshlasangiz, nimani boshqacha qilar edingiz?',
    suggestedReplies: [
      { tr: 'Daha küçük bir adımla başlar ve fikrimi önce sahada test ederdim.', uz: 'Kichikroq qadam bilan boshlab, gʻoyamni avval amaliyotda sinab koʻrardim.' },
      { tr: 'Deneyimli bir mentor bulup bütçemi daha dikkatli planlardım.', uz: 'Tajribali mentor topib, budjetimni eʼtiborliroq rejalashtirardim.' },
    ],
  },
  'b2-07': {
    titleUz: 'Rasmiy hamkorlik muzokarasi',
    scenarioUz:
      'Xorijiy hamkor bilan telefon yoki onlayn uchrashuvda taklif bildiring.',
    phrases: [
      {
        tr: 'Kurumunuzla önümüzdeki dönem ortak bir proje yürütmeyi arzu ediyoruz.',
        uz: 'Tashkilotingiz bilan kelgusi mavsumda qoʻshma loyiha amalga oshirishni istaymiz.',
        tipUz: '“arzu ediyoruz” iborasini muloyim va vazmin ohangda ayting.',
      },
      {
        tr: 'Etkinlik kapsamında kurumunuza özel bir tanıtım standı tahsis edilecektir.',
        uz: 'Tadbir doirasida tashkilotingizga maxsus taqdimot stendi ajratiladi.',
        tipUz: '“tahsis edilecektir” rasmiy birikmasini aniq talaffuz qiling.',
      },
      {
        tr: 'Uygun olduğunuz bir tarihte ayrıntıları değerlendirmekten memnuniyet duyarız.',
        uz: 'Qulay boʻlgan sanada tafsilotlarni muhokama qilishdan mamnun boʻlamiz.',
        tipUz: '“memnuniyet” soʻzini yumshoq va rasmiy ohangda ayting.',
      },
    ],
    roleplaySpeaker: 'Elif Hanım (Hamkor)',
    roleplayPromptTr: 'Teklifiniz ilgi çekici görünüyor. Taslak programı ne zaman paylaşabilirsiniz?',
    roleplayPromptUz: 'Taklifingiz qiziqarli koʻrinmoqda. Dastur loyihasini qachon yubora olasiz?',
    suggestedReplies: [
      { tr: 'Ayrıntılı programı ve bütçe planını bugün e-posta ile iletebiliriz.', uz: 'Batafsil dastur va budjet rejasini bugun e-pochta orqali yuborishimiz mumkin.' },
      { tr: 'Hafta içinde size ulaştırıp ardından çevrim içi bir toplantı planlayalım.', uz: 'Hafta ichida sizga yetkazib, soʻngra onlayn uchrashuv rejalashtiraylik.' },
    ],
  },
  'b2-08': {
    titleUz: 'Jamoa yigʻilishida fikr almashing',
    scenarioUz:
      'Hamkasblaringiz bilan konstruktiv muloqot va hamkorlik haqida gaplashing.',
    phrases: [
      {
        tr: 'Düzenli toplantılarda görüş alışverişinde bulunmak çözümleri hızlandırır.',
        uz: 'Muntazam uchrashuvlarda fikr almashish yechimlarni tezlashtiradi.',
        tipUz: '“alışverişinde” soʻzida “ş” tovushlarini bir xil aniq ayting.',
      },
      {
        tr: 'Ekip üyelerinin birbirine güvenmesi projenin temel direğidir.',
        uz: 'Jamoa aʼzolarining bir-biriga ishonishi loyihaning asosiy ustunidir.',
        tipUz: '“güvenmesi” soʻzida “ü” yumshoq talaffuz qilinadi.',
      },
      {
        tr: 'Yapıcı eleştiriler hepimizin daha iyi sonuç almasını sağlar.',
        uz: 'Konstruktiv tanqidlar barchamizning yaxshiroq natija olishimizni taʼminlaydi.',
        tipUz: '“yapıcı”dagi “ı” tovushini qattiq va tiniq ayting.',
      },
    ],
    roleplaySpeaker: 'Caner',
    roleplayPromptTr: 'Takım içindeki iletişim sorunlarını nasıl çözebiliriz?',
    roleplayPromptUz: 'Jamoa ichidagi muloqot muammolarini qanday hal qilishimiz mumkin?',
    suggestedReplies: [
      { tr: 'Haftalık kısa toplantılar yapıp herkesin görüşünü dikkatle dinlemeliyiz.', uz: 'Haftalik qisqa uchrashuvlar oʻtkazib, hammaning fikrini diqqat bilan tinglashimiz kerak.' },
      { tr: 'Sorumlulukları açıkça paylaşırsak anlaşmazlıklar büyük ölçüde azalır.', uz: 'Masʼuliyatni ochiq boʻlishsak, kelishmovchiliklar ancha kamayadi.' },
    ],
  },
  'b2-09': {
    titleUz: 'Raqamli media haqida ogohlantiring',
    scenarioUz:
      'Yoshlarga ishonchli manbalarni tekshirish va ongli isteʼmol haqida tushuntiring.',
    phrases: [
      {
        tr: 'Herhangi bir haberi paylaşmadan önce güvenilir kaynaklardan teyit etmeliyiz.',
        uz: 'Har qanday xabarni ulashishdan avval ishonchli manbalardan tasdiqlashimiz kerak.',
        tipUz: '“teyit” soʻzini aniq ikki boʻgʻinda “te-yit” deb ayting.',
      },
      {
        tr: 'Yanıltıcı paylaşımlar toplumun güvenini ciddi biçimde zedeleyebilir.',
        uz: 'Chalgʻituvchi postlar jamiyat ishonchiga jiddiy putur yetkazishi mumkin.',
        tipUz: '“zedeleyebilir” soʻzini shoshmasdan ravon talaffuz qiling.',
      },
      {
        tr: 'Sürdürülebilir bir gelecek için bilinçli tüketim alışkanlığı kazanmalıyız.',
        uz: 'Barqaror kelajak uchun ongli isteʼmol odatini egallashimiz kerak.',
        tipUz: '“sürdürülebilir” soʻzidagi uchala “ü” tovushini yumaloq ayting.',
      },
    ],
    roleplaySpeaker: 'Buse',
    roleplayPromptTr: 'Sosyal medyadaki yanlış bilgilerin önüne nasıl geçebiliriz?',
    roleplayPromptUz: 'Ijtimoiy tarmoqlardagi notoʻgʻri maʼlumotlarning oldini qanday olishimiz mumkin?',
    suggestedReplies: [
      { tr: 'Sadece başlığı değil kaynağı da kontrol edip bilimsel veriye bakmalıyız.', uz: 'Faqat sarlavhani emas, manbani ham tekshirib ilmiy maʼlumotga qarashimiz kerak.' },
      { tr: 'Emin olmadığımız haberleri paylaşmamak en basit ve etkili adımdır.', uz: 'Ishonchimiz komil boʻlmagan xabarlarni ulashmaslik eng oddiy va samarali qadamdir.' },
    ],
  },
  'b2-10': {
    titleUz: 'Munozarada dalil keltiring',
    scenarioUz:
      'Qarama-qarshi fikrga xotirjam, hurmat bilan va mantiqiy dalillar bilan javob bering.',
    phrases: [
      {
        tr: 'Görüşünüze saygı duyuyorum; ancak veriler farklı bir tablo gösteriyor.',
        uz: 'Fikringizni hurmat qilaman; biroq maʼlumotlar boshqacha manzarani koʻrsatmoqda.',
        tipUz: '“ancak” soʻzida qisqa urgʻu va pauza ishlating.',
      },
      {
        tr: 'Somut örnekler konuşmanın ikna gücünü önemli ölçüde artırır.',
        uz: 'Aniq misollar nutqning ishontirish kuchini sezilarli oshiradi.',
        tipUz: '“ikna gücünü” iborasini vazmin va qatʼiy ayting.',
      },
      {
        tr: 'Asıl amacımız rakibi yenmek değil, ortak bir çözüme yaklaşmaktır.',
        uz: 'Asl maqsadimiz raqibni yengish emas, umumiy yechimga yaqinlashishdir.',
        tipUz: '“yaklaşmaktır” soʻzini ishonchli ohangda yakunlang.',
      },
    ],
    roleplaySpeaker: 'Eren',
    roleplayPromptTr: 'Tartışma sırasında karşı tarafın fikrine katılmadığında nasıl tepki verirsin?',
    roleplayPromptUz: 'Bahs paytida qarshi tomon fikriga qoʻshilmaganingda qanday munosabat bildirasiz?',
    suggestedReplies: [
      { tr: 'Sözünü kesmeden dinler, ardından mantıklı kanıtlarla kendi görüşümü açıklarım.', uz: 'Gapini boʻlmasdan tinglab, soʻngra mantiqiy dalillar bilan oʻz fikrimni tushuntiraman.' },
      { tr: 'Duygusal tepki yerine somut örnekler ve saygılı bir dil kullanırım.', uz: 'Hissiy reaksiya oʻrniga aniq misollar va hurmatli til ishlataman.' },
    ],
  },
};
