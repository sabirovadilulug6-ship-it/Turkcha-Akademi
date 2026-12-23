import type { SpeakingPack } from './types.ts';

export const SPEAKING_B1: Record<string, SpeakingPack> = {
  'b1-01': {
    titleUz: 'Vaqtni boshqarish boʻyicha maslahat bering',
    scenarioUz:
      'Ish va oʻqishga ulgurmayotgan doʻstingizga ogʻzaki maslahat bering.',
    phrases: [
      {
        tr: 'Öncelikle en önemli işleri belirleyip plan yapmalısın.',
        uz: 'Avvalo eng muhim ishlarni belgilab, reja tuzishing kerak.',
        tipUz: '“öncelikle” soʻzidagi “ö” yumaloq va tiniq chiqsin.',
      },
      {
        tr: 'Kısa molalar vermek dikkati ve verimliliği artırıyor.',
        uz: 'Qisqa tanaffuslar qilish diqqat va samaradorlikni oshiradi.',
        tipUz: '“verimliliği” soʻzida oxirgi “ğ” oldingi “i”ni yengil choʻzadi.',
      },
      {
        tr: 'Gün sonunda yaptıklarını gözden geçirmek çok faydalı.',
        uz: 'Kun oxirida bajargan ishlaringni koʻrib chiqish juda foydali.',
        tipUz: '“gözden geçirmek” iborasini tabiiy pauzasiz ayting.',
      },
    ],
    roleplaySpeaker: 'Tarık',
    roleplayPromptTr: 'Hiçbir şeye yetişemiyorum, zamanımı nasıl daha iyi planlayabilirim?',
    roleplayPromptUz: 'Hech narsaga ulgurmayapman, vaqtimni qanday yaxshiroq rejalashtirsam boʻladi?',
    suggestedReplies: [
      { tr: 'Her sabah kısa bir liste yap ve en önemli işten başla.', uz: 'Har tong qisqa roʻyxat tuz va eng muhim ishdan boshla.' },
      { tr: 'Çalışırken telefonunu uzak tut ve kırk beş dakikada bir mola ver.', uz: 'Ishlashda telefoningni uzoqroq qoʻy va har 45 daqiqada tanaffus qil.' },
    ],
  },
  'b1-02': {
    titleUz: 'Orzularingizdagi shahar haqida gapiring',
    scenarioUz:
      'Shart mayli (-sa/-se) yordamida shahrimizni qanday yaxshilash haqida fikringizni bildiring.',
    phrases: [
      {
        tr: 'Şehrimizde daha fazla park olsaydı hava çok temiz olurdu.',
        uz: 'Shahrimizda koʻproq bogʻ boʻlganida edi, havo juda toza boʻlardi.',
        tipUz: '“olsaydı” soʻzidan keyin kichik nafas pauzasi qiling.',
      },
      {
        tr: 'Bisiklet yolları genişlese trafik sorunu büyük ölçüde azalırdı.',
        uz: 'Velosiped yoʻlaklari kengaysa, tirbandlik muammosi ancha kamayardi.',
        tipUz: '“büyük ölçüde” iborasini aniq va vazmin ayting.',
      },
      {
        tr: 'Keşke her mahallede ücretsiz bir kütüphane açılsa.',
        uz: 'Qaniydi har bir mahallada bepul kutubxona ochilsa.',
        tipUz: '“keşke” soʻzida istak ohangini biroz ifodaliroq chiqaring.',
      },
    ],
    roleplaySpeaker: 'Nazlı',
    roleplayPromptTr: 'Şehrinde tek bir şeyi değiştirme şansın olsaydı neyi değiştirirdin?',
    roleplayPromptUz: 'Shahringda bitta narsani oʻzgartirish imkoning boʻlganida edi, nimani oʻzgartirarding?',
    suggestedReplies: [
      { tr: 'Daha fazla yeşil alan ve güvenli bisiklet yolu yapardım.', uz: 'Koʻproq yashil hudud va xavfsiz velosiped yoʻlagi qurar edim.' },
      { tr: 'Toplu taşımayı güçlendirip şehir merkezindeki trafiği azaltırdım.', uz: 'Jamoat transportini kuchaytirib, shahar markazidagi tirbandlikni kamaytirardim.' },
    ],
  },
  'b1-03': {
    titleUz: 'Bir yaxshilik voqeasini hikoya qiling',
    scenarioUz:
      'Koʻrgan yoki eshitgan bir samimiy voqeani oʻtgan/hikoya zamonda gapirib bering.',
    phrases: [
      {
        tr: 'Yağmurlu bir akşamda genç bir öğrenci yaşlı adama yardım etmiş.',
        uz: 'Yomgʻirli oqshomda yosh talaba keksa kishiga yordam bergan ekan.',
        tipUz: '“-miş” hikoya ohangida gap oxirini sokin yakunlang.',
      },
      {
        tr: 'O olaydan sonra herkesin yüzünde sıcak bir gülümseme oluştu.',
        uz: 'Oʻsha voqeadan soʻng hammaning yuzida iliq tabassum paydo boʻldi.',
        tipUz: '“gülümseme” soʻzini silliq va yumshoq ayting.',
      },
      {
        tr: 'Küçük bir iyilik bile insanın hayatını güzelleştirebilir.',
        uz: 'Kichik bir yaxshilik ham inson hayotini goʻzallashtira oladi.',
        tipUz: '“güzelleştirebilir” uzun soʻzini ritmik boʻgʻinlab oʻqing.',
      },
    ],
    roleplaySpeaker: 'Yusuf',
    roleplayPromptTr: 'Yakın zamanda seni mutlu eden küçük bir iyilik gördün mü?',
    roleplayPromptUz: 'Yaqinda seni xursand qilgan kichik bir yaxshilik koʻrdingmi?',
    suggestedReplies: [
      { tr: 'Evet, otobüste bir genç yaşlı bir teyzeye hemen yer verdi.', uz: 'Ha, avtobusda bir yigit keksa xolaga darhol joy berdi.' },
      { tr: 'Bir kafe çalışanı yağmurda kalan birine şemsiyesini ödünç verdi.', uz: 'Bir kafe xodimi yomgʻirda qolgan odamga soyabonini berib turdi.' },
    ],
  },
  'b1-04': {
    titleUz: 'Sayohat xotirangiz bilan boʻlishing',
    scenarioUz:
      'Kema, poyezd yoki togʻ safaringiz haqida jonli va ifodali gapiring.',
    phrases: [
      {
        tr: 'Vapurla Boğaz’ı geçmek benim için unutulmaz bir deneyimdi.',
        uz: 'Kema bilan Boʻgʻozdan oʻtish men uchun unutilmas tajriba boʻldi.',
        tipUz: '“Boğaz’ı” soʻzini yumshoq “ğ” bilan ravon oʻqing.',
      },
      {
        tr: 'Gün batımında şehrin ışıkları suya yansıyordu.',
        uz: 'Quyosh botishida shahar chiroqlari suvda aks etayotgan edi.',
        tipUz: '“yansıyordu” soʻzida urgʻu “-sı-” boʻgʻiniga tushadi.',
      },
      {
        tr: 'Bu huzurlu yolculuk bütün yorgunluğumu aldı.',
        uz: 'Bu osoyishta sayohat butun charchogʻimni oldi.',
        tipUz: '“yorgunluğumu”da “ğ” unlini choʻzib yumshoq chiqadi.',
      },
    ],
    roleplaySpeaker: 'Derya',
    roleplayPromptTr: 'En unutulmaz yolculuğun hangisiydi? Neden bu kadar sevdin?',
    roleplayPromptUz: 'Eng unutilmas sayohating qaysi edi? Nega shunchalik yoqdi?',
    suggestedReplies: [
      { tr: 'Vapur yolculuğuydu çünkü deniz manzarası ve çay harikaydı.', uz: 'Kema sayohati edi, chunki dengiz manzarasi va choy ajoyib edi.' },
      { tr: 'Dağlara yaptığımız tren yolculuğu çok sakin ve keyifliydi.', uz: 'Togʻlarga qilgan poyezd sayohatimiz juda sokin va maroqli edi.' },
    ],
  },
  'b1-05': {
    titleUz: 'Onlayn va yuzma-yuz taʼlimni muhokama qiling',
    scenarioUz:
      'Ikki taʼlim usulining ijobiy va salbiy tomonlarini muvozanatli tushuntiring.',
    phrases: [
      {
        tr: 'Uzaktan eğitim zaman kazandırıyor ve büyük esneklik sağlıyor.',
        uz: 'Masofaviy taʼlim vaqtni tejaydi va katta moslashuvchanlik beradi.',
        tipUz: '“sağlıyor”dagi “ğ” yengil oʻqiladi.',
      },
      {
        tr: 'Ancak yüz yüze iletişimde sınıf enerjisi daha güçlü oluyor.',
        uz: 'Biroq yuzma-yuz muloqotda sinf energiyasi kuchliroq boʻladi.',
        tipUz: '“ancak” soʻzidan keyin kichik pauza qiling.',
      },
      {
        tr: 'Bence en iyi çözüm, iki yöntemi dengeli biçimde birleştirmektir.',
        uz: 'Menimcha, eng yaxshi yechim ikki usulni muvozanatli birlashtirishdir.',
        tipUz: '“birleştirmektir” soʻzini shoshmasdan, aniq ayting.',
      },
    ],
    roleplaySpeaker: 'Kaan',
    roleplayPromptTr: 'Senin için uzaktan eğitim mi yoksa sınıfta eğitim mi daha verimli?',
    roleplayPromptUz: 'Seningcha, masofaviy taʼlimmi yoki sinfdagi taʼlim samaraliroqmi?',
    suggestedReplies: [
      { tr: 'Bence hibrit sistem en iyisi; hem esnek hem de etkileşimli.', uz: 'Menimcha, gibrid tizim eng yaxshisi; ham qulay, ham muloqotga boy.' },
      { tr: 'Yüz yüze dersi tercih ederim çünkü dikkatim daha iyi toplanıyor.', uz: 'Yuzma-yuz darsni afzal koʻraman, chunki diqqatim yaxshiroq jamlanadi.' },
    ],
  },
  'b1-06': {
    titleUz: 'Ish suhbatida oʻzingizni tanishtiring',
    scenarioUz:
      'Yangi ish yoki amaliyot suhbatida tajribangiz va kuchli tomonlaringizni ishonch bilan ayting.',
    phrases: [
      {
        tr: 'Takım çalışmasına uyumlu ve sorumluluk sahibi biriyim.',
        uz: 'Jamoaviy ishga moslashuvchan va masʼuliyatli insonman.',
        tipUz: '“sorumluluk” soʻzida oxirgi “k” aniq talaffuz qilinsin.',
      },
      {
        tr: 'Önceki deneyimimde iletişim becerilerimi önemli ölçüde geliştirdim.',
        uz: 'Oldingi tajribamda muloqot koʻnikmalarimni sezilarli rivojlantirdim.',
        tipUz: '“geliştirdim” soʻzida qatʼiy va xotirjam ohang saqlang.',
      },
      {
        tr: 'Yeni görevler üstlenmek ve öğrenmeye devam etmek istiyorum.',
        uz: 'Yangi vazifalarni olish va oʻrganishda davom etishni istayman.',
        tipUz: '“üstlenmek” soʻzini aniq boʻgʻinlar bilan ayting.',
      },
    ],
    roleplaySpeaker: 'Aylin (HR mutaxassisi)',
    roleplayPromptTr: 'Bize kendinizden ve en güçlü özelliğinizden kısaca bahseder misiniz?',
    roleplayPromptUz: 'Bizga oʻzingiz va eng kuchli xususiyatingiz haqida qisqa soʻzlab berasizmi?',
    suggestedReplies: [
      { tr: 'Disiplinliyim, hızlı öğrenirim ve ekip içinde uyumlu çalışırım.', uz: 'Intizomliman, tez oʻrganaman va jamoa ichida uygʻun ishlayman.' },
      { tr: 'Sorumluluk almaktan çekinmem ve zamanımı iyi planlarım.', uz: 'Masʼuliyat olishdan qoʻrqmayman va vaqtimni yaxshi rejalashtiraman.' },
    ],
  },
  'b1-07': {
    titleUz: 'Safar oldi reja tuzing',
    scenarioUz:
      'Sayohatga ketayotgan doʻstingiz bilan hujjatlar va tayyorgarlik haqida gaplashing.',
    phrases: [
      {
        tr: 'Yola çıkmadan önce pasaport ve biletini mutlaka kontrol et.',
        uz: 'Yoʻlga chiqishdan avval pasport va chiptangni albatta tekshir.',
        tipUz: '“kontrol” soʻzida urgʻu oxirgi boʻgʻinga tushadi.',
      },
      {
        tr: 'Hava durumuna göre rahat ayakkabı ve kıyafet almanı öneririm.',
        uz: 'Ob-havoga qarab qulay poyabzal va kiyim olishingni tavsiya etaman.',
        tipUz: '“öneririm” soʻzini iliq, doʻstona ohangda ayting.',
      },
      {
        tr: 'Önemli eşyalarını el çantanda taşırsan daha güvende olursun.',
        uz: 'Muhim buyumlaringni qoʻl sumkangda olib yursang, xavfsizroq boʻlasan.',
        tipUz: '“güvende” soʻzini sokin va ishonchli talaffuz qiling.',
      },
    ],
    roleplaySpeaker: 'Onur',
    roleplayPromptTr: 'İlk kez yurt dışına çıkıyorum, yanıma mutlaka ne almalıyım?',
    roleplayPromptUz: 'Birinchi marta xorijga chiqyapman, yonimga albatta nima olishim kerak?',
    suggestedReplies: [
      { tr: 'Pasaport, seyahat sigortası ve şarj aletini el çantana koy.', uz: 'Pasport, sayohat sugʻurtasi va zaryadlovchini qoʻl sumkanga sol.' },
      { tr: 'Belgelerini kontrol et ve hava durumuna uygun kıyafetler seç.', uz: 'Hujjatlaringni tekshir va ob-havoga mos kiyimlar tanla.' },
    ],
  },
  'b1-08': {
    titleUz: 'Sukunat va dam olish haqida',
    scenarioUz:
      'Ravishdoshlar (-arak/-erek) bilan stressdan xalos boʻlish usullaringizni ayting.',
    phrases: [
      {
        tr: 'Akşamları telefonumu kapatarak biraz sessizce dinlenirim.',
        uz: 'Kechqurun telefonimni oʻchirib, biroz jimlikda dam olaman.',
        tipUz: '“kapatarak” soʻzini bitta nafasda ravon oʻqing.',
      },
      {
        tr: 'Derin nefes alarak zihnimi sakinleştirmeye çalışırım.',
        uz: 'Chuqur nafas olib, ongimni tinchlantirishga harakat qilaman.',
        tipUz: '“sakinleştirmeye” soʻzini boʻgʻinlarni aniq ajratib ayting.',
      },
      {
        tr: 'Gürültüden uzaklaşmak insana taze bir enerji verir.',
        uz: 'Shovqindan uzoqlashish insonga yangi quvvat beradi.',
        tipUz: '“gürültüden”dagi “ü” tovushlarini yumaloq ayting.',
      },
    ],
    roleplaySpeaker: 'Gizem',
    roleplayPromptTr: 'Yoğun bir günün sonunda nasıl dinleniyorsun?',
    roleplayPromptUz: 'Band kun oxirida qanday dam olasan?',
    suggestedReplies: [
      { tr: 'Sessiz bir köşede çay içip kitap okuyarak dinleniyorum.', uz: 'Sokin bir burchakda choy ichib, kitob oʻqib dam olaman.' },
      { tr: 'Telefonumu bırakıp açık havada kısa bir yürüyüş yapıyorum.', uz: 'Telefonimni qoʻyib, ochiq havoda qisqa sayr qilaman.' },
    ],
  },
  'b1-09': {
    titleUz: 'Qadrli xotirangizni tasvirlang',
    scenarioUz:
      'Bolaligingizga oid eski buyum yoki oilaviy xotira haqida samimiy gapiring.',
    phrases: [
      {
        tr: 'Dedemin eski radyosunu görünce çocukluğumu hatırlıyorum.',
        uz: 'Bobomning eski radiosini koʻrganimda bolaligimni eslayman.',
        tipUz: '“hatırlıyorum” soʻzini “ha-tır-lı-yo-rum” kabi ravon ayting.',
      },
      {
        tr: 'Akşamları ailecek oturup sıcak hikâyeler dinlerdik.',
        uz: 'Kechqurun oila davrasida oʻtirib iliq hikoyalar tinglardik.',
        tipUz: '“hikâyeler” soʻzidagi “â” yengil choʻzib yumshoq oʻqiladi.',
      },
      {
        tr: 'Bu küçük hatıra benim için hâlâ çok değerli.',
        uz: 'Bu kichik xotira men uchun hali ham juda qadrli.',
        tipUz: '“hâlâ” soʻzidagi choʻziq unlilarga eʼtibor bering.',
      },
    ],
    roleplaySpeaker: 'Selma',
    roleplayPromptTr: 'Çocukluğundan sakladığın özel bir eşya veya hatıra var mı?',
    roleplayPromptUz: 'Bolaligingdan saqlab yurgan maxsus buyum yoki xotirang bormi?',
    suggestedReplies: [
      { tr: 'Evet, dedemin eski bir kitabı var, onu çok seviyorum.', uz: 'Ha, bobomning eski kitobi bor, uni juda yaxshi koʻraman.' },
      { tr: 'Aile fotoğraf albümümüz benim için en değerli hatıra.', uz: 'Oila suratlar albomimiz men uchun eng qadrli xotira.' },
    ],
  },
  'b1-10': {
    titleUz: 'Mehmondoʻstlik haqida fikringiz',
    scenarioUz:
      'Oʻzbek va turk madaniyatidagi umumiy qadriyatlar haqida ishonch bilan soʻzlang.',
    phrases: [
      {
        tr: 'Misafirperverlik bizim kültürümüzün en güzel ortak değeridir.',
        uz: 'Mehmondoʻstlik madaniyatimizning eng goʻzal mushtarak qadriyatidir.',
        tipUz: '“misafirperverlik” soʻzini sokin va tiniq talaffuz qiling.',
      },
      {
        tr: 'Eve gelen misafir daima güler yüzle ve ikramla karşılanır.',
        uz: 'Uyga kelgan mehmon doimo ochiq chehra va izzat-ikrom bilan kutib olinadi.',
        tipUz: '“karşılanır” soʻzida urgʻu oxirgi boʻgʻinda.',
      },
      {
        tr: 'Taze çay eşliğinde yapılan sohbetler dostluğu güçlendirir.',
        uz: 'Yangi choy ustidagi suhbatlar doʻstlikni mustahkamlaydi.',
        tipUz: '“güçlendirir” soʻzidagi “ü” va “ç” tovushlarini tiniq chiqaring.',
      },
    ],
    roleplaySpeaker: 'Ahmet',
    roleplayPromptTr: 'Türk ve Özbek kültürlerinde en sevdiğin ortak gelenek hangisi?',
    roleplayPromptUz: 'Turk va oʻzbek madaniyatlarida eng yoqtirgan umumiy anʼanang qaysi?',
    suggestedReplies: [
      { tr: 'Misafirperverlik ve çay eşliğinde sıcak sohbet etmeyi çok seviyorum.', uz: 'Mehmondoʻstlik va choy ustida iliq suhbatlashishni juda yaxshi koʻraman.' },
      { tr: 'Büyüklere saygı ve zengin sofra geleneği bence çok değerli.', uz: 'Kattalarga hurmat va boy dasturxon anʼanasi menimcha juda qadrli.' },
    ],
  },
};
