import type { SpeakingPack } from './types.ts';

export const SPEAKING_A2: Record<string, SpeakingPack> = {
  'a2-01': {
    titleUz: 'Sayohat haqida soʻzlab bering',
    scenarioUz:
      'Oʻtgan zamon feʼllari bilan oxirgi sayohatingiz taassurotlarini doʻstingizga aytib bering.',
    phrases: [
      {
        tr: 'Geçen hafta ailemle birlikte tarihi bir şehre gittik.',
        uz: 'Oʻtgan hafta oilam bilan birga tarixiy shaharga bordik.',
        tipUz: '“gittik” soʻzida ikki “t” tovushini aniq talaffuz qiling.',
      },
      {
        tr: 'Eski çarşıyı gezdik ve çok lezzetli yemekler yedik.',
        uz: 'Eski bozorni aylandik va juda mazali taomlar yedik.',
        tipUz: '“çarşıyı” soʻzidagi “ı” tovushlari bir xil qalin oʻqiladi.',
      },
      {
        tr: 'Bu geziyi gerçekten çok beğendim, harikaydı.',
        uz: 'Bu sayohat menga rostdan juda yoqdi, ajoyib edi.',
        tipUz: '“beğendim” soʻzida “ğ” oldingi “e” tovushini choʻzadi.',
      },
    ],
    roleplaySpeaker: 'Murat',
    roleplayPromptTr: 'Geçen hafta sonu nereye gittin, nasıl geçti?',
    roleplayPromptUz: 'Oʻtgan dam olish kuni qayerga bording, qanday oʻtdi?',
    suggestedReplies: [
      { tr: 'Bursa’ya gittim. Tarihi yerleri gezdim ve çok beğendim.', uz: 'Bursaga bordim. Tarixiy joylarni aylandim va juda yoqdi.' },
      { tr: 'Arkadaşlarımla pikniğe gittik, hava çok güzeldi.', uz: 'Doʻstlarim bilan sayrga bordik, havo juda yaxshi edi.' },
    ],
  },
  'a2-02': {
    titleUz: 'Kelajak rejalaringiz haqida',
    scenarioUz:
      'Kelasi yil rejalaringizni kelasi zamon (-acak/-ecek) bilan ishonchli ohangda ayting.',
    phrases: [
      {
        tr: 'Gelecek yıl Türkçemi çok daha iyi geliştireceğim.',
        uz: 'Kelasi yil turk tilimni ancha rivojlantiraman.',
        tipUz: '“geliştireceğim” soʻzi jonli nutqda “geliştireceim” kabi ravon oʻqiladi.',
      },
      {
        tr: 'Haftada üç gün düzenli spor yapacağım.',
        uz: 'Haftada uch kun muntazam sport bilan shugʻullanaman.',
        tipUz: '“yapacağım”da “ğ” yengil oʻqilib, soʻz silliq chiqadi.',
      },
      {
        tr: 'Yaz tatilinde yeni bir ülke görmek istiyorum.',
        uz: 'Yozgi taʼtilda yangi bir mamlakatni koʻrishni istayman.',
        tipUz: '“ülke”dagi “ü” tovushini yumshoq ayting.',
      },
    ],
    roleplaySpeaker: 'Leyla',
    roleplayPromptTr: 'Yeni yılda en büyük hedefin ne olacak?',
    roleplayPromptUz: 'Yangi yilda eng katta maqsading nima boʻladi?',
    suggestedReplies: [
      { tr: 'Türkçeyi akıcı konuşacağım ve yeni kitaplar okuyacağım.', uz: 'Turk tilida ravon gaplashaman va yangi kitoblar oʻqiyman.' },
      { tr: 'Daha düzenli spor yapacağım ve sağlığıma dikkat edeceğim.', uz: 'Muntazamroq sport bilan shugʻullanaman va sogʻligʻimga eʼtibor beraman.' },
    ],
  },
  'a2-03': {
    titleUz: 'Kafeda buyurtma bering',
    scenarioUz:
      'Istanbuldagi shinam kafeda ofitsiantga xushmuomalalik bilan buyurtma bering.',
    phrases: [
      {
        tr: 'Merhaba, menüyü görebilir miyim lütfen?',
        uz: 'Salom, menyuni koʻrsam boʻladimi, iltimos?',
        tipUz: '“görebilir miyim” birikmasini bitta ohangda silliq ayting.',
      },
      {
        tr: 'Orta şekerli bir Türk kahvesi alabilir miyim?',
        uz: 'Oʻrtacha shakarli turk qahvasi olsam boʻladimi?',
        tipUz: '“şekerli” soʻzida urgʻu oxirgi boʻgʻinga tushadi.',
      },
      {
        tr: 'Teşekkür ederim, hesabı kartla ödeyebilir miyim?',
        uz: 'Rahmat, hisobni karta bilan toʻlasam boʻladimi?',
        tipUz: '“ödeyebilir” soʻzini shoshmasdan, aniq boʻgʻinlarga boʻlib ayting.',
      },
    ],
    roleplaySpeaker: 'Kerem (Ofitsiant)',
    roleplayPromptTr: 'Hoş geldiniz! İçecek olarak ne tercih edersiniz?',
    roleplayPromptUz: 'Xush kelibsiz! Ichimlik sifatida nimani tanlaysiz?',
    suggestedReplies: [
      { tr: 'Bir bardak çay ve bir dilim pasta alabilir miyim lütfen?', uz: 'Bir stakan choy va bir boʻlak tort olsam boʻladimi, iltimos?' },
      { tr: 'Orta şekerli Türk kahvesi ve bir şişe su istiyorum.', uz: 'Oʻrtacha shakarli turk qahvasi va bir shisha suv istayman.' },
    ],
  },
  'a2-04': {
    titleUz: 'Tugʻilgan kunga taklif qiling',
    scenarioUz:
      'Doʻstingizga telefon qilib, kutilmagan tugʻilgan kun bazmiga taklif qiling.',
    phrases: [
      {
        tr: 'Cumartesi akşamı Elif için sürpriz parti yapıyoruz.',
        uz: 'Shanba kechqurun Elif uchun kutilmagan bazm qilyapmiz.',
        tipUz: '“sürpriz” soʻzini “sür-priz” tarzida tiniq talaffuz qiling.',
      },
      {
        tr: 'Sen de katılabilirsen hepimiz çok mutlu oluruz.',
        uz: 'Sen ham qatnasha olsang, hammamiz juda xursand boʻlamiz.',
        tipUz: '“katılabilirsen” soʻzida urgʻu “-li-” qismidan oldin seziladi.',
      },
      {
        tr: 'Saat yedide bizim evde buluşuyoruz, sakın unutma!',
        uz: 'Soat yettida bizning uyda uchrashamiz, aslo unutma!',
        tipUz: '“sakın unutma!”ni doʻstona, quvnoq ohangda ayting.',
      },
    ],
    roleplaySpeaker: 'Ece',
    roleplayPromptTr: 'Cumartesi akşamı parti saat kaçta başlıyor, ben ne getireyim?',
    roleplayPromptUz: 'Shanba kechqurun bazm soat nechada boshlanadi, men nima olib kelay?',
    suggestedReplies: [
      { tr: 'Saat yedide başlıyor. Hiçbir şey getirmene gerek yok, gelmen yeter!', uz: 'Soat yettida boshlanadi. Hech narsa olib kelishing shart emas, kelishing kifoya!' },
      { tr: 'Akşam yedide buluşuyoruz, küçük bir çiçek alabilirsin.', uz: 'Kechqurun yettida uchrashamiz, kichik gul olishing mumkin.' },
    ],
  },
  'a2-05': {
    titleUz: 'Taqqoslab gapiring',
    scenarioUz:
      'Shahar transporti yoki hayot tarzini “daha / en” bilan qiyoslang.',
    phrases: [
      {
        tr: 'Kısa mesafelerde bisiklet arabadan daha sağlıklı.',
        uz: 'Qisqa masofalarda velosiped mashinadan foydaliroq.',
        tipUz: '“sağlıklı”dagi “ğ” oldingi “a”ni choʻzadi, “ı” esa qattiq oʻqiladi.',
      },
      {
        tr: 'Metro trafik saatlerinde en hızlı ulaşım aracıdır.',
        uz: 'Metro tirband soatlarda eng tez transport vositasidir.',
        tipUz: '“en hızlı” birikmasida urgʻuni “en” soʻziga bering.',
      },
      {
        tr: 'Yağmurlu günlerde otobüs daha rahat oluyor.',
        uz: 'Yomgʻirli kunlarda avtobus qulayroq boʻladi.',
        tipUz: '“yağmurlu” soʻzini “yaa-mur-lu” kabi yumshoq ayting.',
      },
    ],
    roleplaySpeaker: 'Okan',
    roleplayPromptTr: 'Sence şehirde bisiklet mi yoksa araba mı daha iyi?',
    roleplayPromptUz: 'Seningcha, shaharda velosiped yaxshiroqmi yoki mashina?',
    suggestedReplies: [
      { tr: 'Bence bisiklet daha sağlıklı ve daha ekonomik.', uz: 'Menimcha, velosiped sogʻlomroq va tejamkorroq.' },
      { tr: 'Uzak yollar için araba daha rahat ama kısa yolda bisiklet en iyisi.', uz: 'Uzoq yoʻllar uchun mashina qulayroq, lekin qisqa yoʻlda velosiped eng yaxshisi.' },
    ],
  },
  'a2-06': {
    titleUz: 'Atrof-muhit boʻyicha tavsiya bering',
    scenarioUz:
      'Tabiatni asrash uchun “-malı/-meli” keraklik shaklida chaqiriq qiling.',
    phrases: [
      {
        tr: 'Çevremizi temiz tutmalı ve çöp atmamalıyız.',
        uz: 'Atrof-muhitimizni toza tutishimiz va chiqindi tashlamasligimiz kerak.',
        tipUz: '“atmamalıyız” soʻzida inkor urgʻusi “at” boʻgʻiniga tushadi.',
      },
      {
        tr: 'Evde su ve elektrik tasarrufu yapmalıyız.',
        uz: 'Uyda suv va elektrni tejashimiz kerak.',
        tipUz: '“tasarrufu” soʻzida ikki “r” tovushini aniq ayting.',
      },
      {
        tr: 'Hafta sonu parkta birlikte fidan dikmeliyiz.',
        uz: 'Dam olish kuni bogʻda birga koʻchat ekishimiz kerak.',
        tipUz: '“dikmeliyiz” soʻzini jonli va ruhlantiruvchi ohangda ayting.',
      },
    ],
    roleplaySpeaker: 'Merve',
    roleplayPromptTr: 'Doğayı korumak için günlük hayatta neler yapmalıyız?',
    roleplayPromptUz: 'Tabiatni asrash uchun kundalik hayotda nimalar qilishimiz kerak?',
    suggestedReplies: [
      { tr: 'Geri dönüşüme dikkat etmeli ve suyu gereksiz harcamamalıyız.', uz: 'Qayta ishlashga eʼtibor berishimiz va suvni behuda sarflamasligimiz kerak.' },
      { tr: 'Daha az plastik kullanmalı ve ağaç dikmeliyiz.', uz: 'Kamroq plastik ishlatishimiz va daraxt ekishimiz kerak.' },
    ],
  },
  'a2-07': {
    titleUz: 'Dorixonada maslahat soʻrang',
    scenarioUz:
      'Shifokor yoki dorixonachiga sogʻligʻingiz haqida oddiy gaplar bilan tushuntiring.',
    phrases: [
      {
        tr: 'İki gündür başım ve boğazım ağrıyor.',
        uz: 'Ikki kundan beri boshim va tomogʻim ogʻriyapti.',
        tipUz: '“boğazım” va “ağrıyor” soʻzlarida “ğ” oldingi unlini choʻzadi.',
      },
      {
        tr: 'Bu ilacı yemekten önce mi yoksa sonra mı almalıyım?',
        uz: 'Bu dorini ovqatdan oldinmi yoki keyinmi ichishim kerak?',
        tipUz: 'Savol urgʻusini “önce mi” va “sonra mı”ga teng taqsimlang.',
      },
      {
        tr: 'Yardımınız için çok teşekkür ederim, iyi günler.',
        uz: 'Yordamingiz uchun katta rahmat, xayrli kun.',
        tipUz: '“teşekkür ederim” birikmasini ravon va sokin ayting.',
      },
    ],
    roleplaySpeaker: 'Selçuk (Dorixonachi)',
    roleplayPromptTr: 'Geçmiş olsun! Şikâyetiniz nedir, ateşiniz var mı?',
    roleplayPromptUz: 'Shifo topsin! Shikoyatingiz nima, haroratingiz bormi?',
    suggestedReplies: [
      { tr: 'Boğazım ağrıyor ve biraz öksürüğüm var ama ateşim yok.', uz: 'Tomogʻim ogʻriyapti va biroz yoʻtalim bor, lekin haroratim yoʻq.' },
      { tr: 'Başım ağrıyor, uygun bir ilaç tavsiye edebilir misiniz?', uz: 'Boshim ogʻriyapti, mos dori tavsiya qila olasizmi?' },
    ],
  },
  'a2-08': {
    titleUz: 'Ertalabki odatlaringizni ayting',
    scenarioUz:
      'Keng zamon (-r/-ar/-er) bilan odatdagi ertalabki rejimingizni soʻzlab bering.',
    phrases: [
      {
        tr: 'Genellikle saat altıda uyanır ve su içerim.',
        uz: 'Odatda soat oltida uygʻonaman va suv ichaman.',
        tipUz: '“genellikle” soʻzida ikki “l” aniq seziladi.',
      },
      {
        tr: 'Kahvaltıdan önce on dakika spor yaparım.',
        uz: 'Nonushtadan oldin oʻn daqiqa sport bilan shugʻullanaman.',
        tipUz: '“kahvaltıdan” soʻzini “kah-val-tı-dan” tarzida aniq ayting.',
      },
      {
        tr: 'Düzenli uyku sayesinde gün boyu zinde kalırım.',
        uz: 'Muntazam uyqu tufayli kun boʻyi tetik yuraman.',
        tipUz: '“sayesinde” soʻzida urgʻu “-sin-” boʻgʻinidan oldin keladi.',
      },
    ],
    roleplaySpeaker: 'Sinem',
    roleplayPromptTr: 'Senin sabah rutinin nasıl? Genellikle kaçta kalkarsın?',
    roleplayPromptUz: 'Sening ertalabki rejming qanday? Odatda nechada uygʻonasan?',
    suggestedReplies: [
      { tr: 'Saat altıda uyanırım, biraz yürürüm ve kitap okurum.', uz: 'Soat oltida uygʻonaman, biroz yuraman va kitob oʻqiyman.' },
      { tr: 'Yedide kalkarım, kahvaltı yaparım ve hemen işe giderim.', uz: 'Yettida uygʻonaman, nonushta qilaman va darhol ishga ketaman.' },
    ],
  },
  'a2-09': {
    titleUz: 'Mehmonxonada xona band qiling',
    scenarioUz:
      'Resepsiyon xodimi bilan xona turi va nonushta haqida gaplashing.',
    phrases: [
      {
        tr: 'İki kişi için üç gecelik rezervasyon yaptırmak istiyorum.',
        uz: 'Ikki kishi uchun uch kechalik bandlov qildirmoqchiman.',
        tipUz: '“rezervasyon” soʻzida urgʻu oxirgi boʻgʻinga tushadi.',
      },
      {
        tr: 'Kahvaltı fiyata dahil mi, saat kaçta başlıyor?',
        uz: 'Nonushta narxga kiradimi, soat nechada boshlanadi?',
        tipUz: '“dahil mi” soʻzidagi “h” tovushini yumshoq ayting.',
      },
      {
        tr: 'Deniz manzaralı sessiz bir oda rica edebilir miyim?',
        uz: 'Dengiz manzarali tinch xona iltimos qilsam boʻladimi?',
        tipUz: '“manzaralı” soʻzidagi “ı” unlisini qattiq talaffuz qiling.',
      },
    ],
    roleplaySpeaker: 'Hakan (Resepsiyon)',
    roleplayPromptTr: 'Hoş geldiniz efendim! Kaç gece konaklayacaksınız?',
    roleplayPromptUz: 'Xush kelibsiz! Necha kecha qolasiz?',
    suggestedReplies: [
      { tr: 'Üç gece kalacağız. Kahvaltı dahil mi?', uz: 'Uch kecha qolamiz. Nonushta narxga kiradimi?' },
      { tr: 'İki gece için sessiz bir oda istiyorum lütfen.', uz: 'Ikki kecha uchun tinch xona istayman, iltimos.' },
    ],
  },
  'a2-10': {
    titleUz: 'Klubda oʻzingizni tanishtiring',
    scenarioUz:
      'Fotografiya yoki til klubining birinchi uchrashuvida qiziqishlaringiz haqida gapiring.',
    phrases: [
      {
        tr: 'Uzun zamandır doğa fotoğrafları çekmeye ilgi duyuyorum.',
        uz: 'Uzoq vaqtdan beri tabiat suratlarini olishga qiziqaman.',
        tipUz: '“fotoğrafları” soʻzidagi “ğ” yengil oʻqilib “o”ni choʻzadi.',
      },
      {
        tr: 'Kulübün hafta sonu etkinliklerine katılmak istiyorum.',
        uz: 'Klubning dam olish kunlari tadbirlarida qatnashishni istayman.',
        tipUz: '“etkinliklerine” soʻzini shoshmasdan, boʻgʻinlarga ajratib ayting.',
      },
      {
        tr: 'Yeni beceriler öğrenmek için çok heyecanlıyım.',
        uz: 'Yangi koʻnikmalar oʻrganish uchun juda hayajondaman.',
        tipUz: '“heyecanlıyım”dagi “c” tovushini oʻzbekcha “j” kabi ayting.',
      },
    ],
    roleplaySpeaker: 'Selin',
    roleplayPromptTr: 'Kulübümüze hoş geldin! En çok hangi tür fotoğrafları seviyorsun?',
    roleplayPromptUz: 'Klubimizga xush kelibsan! Eng koʻp qanday suratlarni yoqtirasan?',
    suggestedReplies: [
      { tr: 'En çok doğa ve eski şehir manzaralarını çekmeyi seviyorum.', uz: 'Eng koʻp tabiat va eski shahar manzaralarini suratga olishni yoqtiraman.' },
      { tr: 'İnsan portrelerini ve gün batımı fotoğraflarını çok beğeniyorum.', uz: 'Inson portretlari va quyosh botishi suratlarini juda yoqtiraman.' },
    ],
  },
};
