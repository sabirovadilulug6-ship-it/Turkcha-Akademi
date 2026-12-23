import type { ReadingPack } from './types.ts';

export const READING_A2: Record<string, ReadingPack> = {
  'a2-01': {
    titleTr: 'Unutulmaz Bir Bursa Gezisi',
    titleUz: 'Unutilmas Bursa sayohati',
    textTr:
      'Geçen hafta sonu arkadaşlarımla birlikte Bursa’ya günübirlik bir gezi yaptık. Sabah erken saatte vapura bindik ve yaklaşık iki saatte şehre ulaştık. Önce tarihi Ulu Cami’yi ziyaret ettik, ardından eski çarşıda dolaşıp hediyelik eşya baktık. Öğlen meşhur İskender kebabını yedik; gerçekten çok lezzetliydi. Daha sonra teleferikle Uludağ’a çıktık ve ormandaki serin havada yürüyüş yaptık. Akşam yorgun ama çok mutlu bir şekilde İstanbul’a döndük.',
    translationUz:
      'Oʻtgan dam olish kuni doʻstlarim bilan birga Bursaga bir kunlik sayohat qildik. Ertalab barvaqt kemaga chiqdik va taxminan ikki soatda shaharga yetib bordik. Avval tarixiy Ulu masjidni ziyorat qildik, soʻngra eski bozorda aylanib esdalik sovgʻalar koʻrdik. Tushda mashhur Iskandar kabobini yedik; haqiqatan ham juda mazali edi. Keyinroq kanat yoʻli bilan Uludogʻga chiqdik va oʻrmondagi salqin havoda sayr qildik. Kechqurun charchagan, ammo juda baxtiyor holda Istanbulga qaytdik.',
    keyWords: [
      { tr: 'günübirlik', uz: 'bir kunlik' },
      { tr: 'hediyelik eşya', uz: 'esdalik sovgʻa' },
      { tr: 'teleferik', uz: 'kanat yoʻli' },
    ],
    questions: [
      {
        promptUz: 'Sayohatchilar Bursaga nima bilan va qancha vaqtda yetib borishdi?',
        options: [
          'Avtobusda uch soatda',
          'Kemada taxminan ikki soatda',
          'Poyezdda bir soatda',
          'Mashinada toʻrt soatda',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Eski bozorda aylanishdan oldin ular qayerga tashrif buyurishdi?',
        options: ['Uludogʻga', 'Tarixiy Ulu masjidga', 'Muzeyga', 'Restoranga'],
        correctIndex: 1,
      },
      {
        promptUz: 'Tushlikda qanday taom yeyishdi?',
        options: ['Manti', 'Baliq', 'Iskandar kabobi', 'Yasmiq shoʻrva'],
        correctIndex: 2,
      },
      {
        promptUz: 'Uludogʻga nima yordamida chiqishdi?',
        options: ['Piyoda', 'Taksida', 'Kanat yoʻli (teleferik) bilan', 'Avtobusda'],
        correctIndex: 2,
      },
    ],
  },
  'a2-02': {
    titleTr: 'Yeni Yıl Hedeflerim',
    titleUz: 'Yangi yil maqsadlarim',
    textTr:
      'Önümüzdeki yıl benim için çok önemli olacak. Öncelikle her gün düzenli kitap okuyacağım ve yılda en az yirmi dört kitap bitireceğim. İkinci olarak sağlıklı besleneceğim ve haftada üç kez yüzme havuzuna gideceğim. Yaz tatilinde ise ailemle Kapadokya’yı gezeceğiz ve sıcak hava balonunu izleyeceğiz. Ayrıca sonbaharda iş yerimde yeni bir yabancı dil kursuna başlayacağım. Bütün bu planlar için şimdiden heyecanlıyım.',
    translationUz:
      'Kelayotgan yil men uchun juda muhim boʻladi. Avvalo, har kuni muntazam kitob oʻqiyman va yiliga kamida yigirma toʻrtta kitob tugataman. Ikkinchidan, sogʻlom ovqatlanaman va haftada uch marta suzish havzasiga boraman. Yozgi taʼtilda esa oilam bilan Kappadokiyani aylanamiz va havo sharlarini tomosha qilamiz. Shuningdek, kuzda ish joyimda yangi chet tili kursiga boshlayman. Barcha bu rejalar uchun hozirdanoq hayajondaman.',
    keyWords: [
      { tr: 'öncelikle', uz: 'avvalo' },
      { tr: 'beslenmek', uz: 'ovqatlanmoq' },
      { tr: 'heyecanlı', uz: 'hayajonli, qiziqqan' },
    ],
    questions: [
      {
        promptUz: 'Qahramon kelasi yili nechta kitob tugatishni rejalashtirmoqda?',
        options: ['Oʻn ikkita', 'Yigirmata', 'Kamida yigirma toʻrtta', 'Oʻttizta'],
        correctIndex: 2,
      },
      {
        promptUz: 'Haftada necha marta suzish havzasiga bormoqchi?',
        options: ['Bir marta', 'Ikki marta', 'Uch marta', 'Har kuni'],
        correctIndex: 2,
      },
      {
        promptUz: 'Yozgi taʼtilda oilasi bilan qayerga borishadi?',
        options: ['Antaliyaga', 'Kappadokiyaga', 'Izmirga', 'Trabzonga'],
        correctIndex: 1,
      },
      {
        promptUz: 'Kuzda qanday yangi ishni boshlaydi?',
        options: [
          'Yangi uy sotib oladi',
          'Yangi chet tili kursiga boshlaydi',
          'Haydovchilik guvohnomasini oladi',
          'Sport musobaqasida qatnashadi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-03': {
    titleTr: 'Boğaz Kenarında Bir Kafe',
    titleUz: 'Boʻgʻoz boʻyidagi bir kafe',
    textTr:
      'Geçen cuma akşamı Bebek sahilinde küçük ama şık bir kafeye gittik. İçerideki dekorasyon çok sıcaktı ve masalardan deniz manzarası görünüyordu. Garson bizi güler yüzle karşıladı ve menüyü getirdi. Ben hafif bir zeytinyağlı salata ve taze sıkılmış portakal suyu sipariş ettim. Arkadaşım ise sıcak çorba ile peynirli börek tercih etti. Tatlı olarak paylaştığımız künefe enfesti. Hesabı ödedikten sonra sahilde yarım saat yürüdük.',
    translationUz:
      'Oʻtgan juma kechqurun Bebek sohilidagi kichik, ammo koʻrkam kafega bordik. Ichkaridagi bezak juda iliq edi va stollardan dengiz manzarasi koʻrinardi. Ofitsiant bizni ochiq chehra bilan kutib oldi va menyuni keltirdi. Men yengil zaytun yogʻli salat va yangi siqilgan apelsin sharbati buyurtma qildim. Doʻstim esa issiq shoʻrva bilan pishloqli boʻrekni tanladi. Shirinlik sifatida boʻlishgan kunefamiz ajoyib edi. Hisobni toʻlagach, sohilda yarim soat sayr qildik.',
    keyWords: [
      { tr: 'manzara', uz: 'manzara' },
      { tr: 'sipariş etmek', uz: 'buyurtma bermoq' },
      { tr: 'enfest', uz: 'juda mazali, betakror' },
    ],
    questions: [
      {
        promptUz: 'Kafedagi stollardan nima koʻrinardi?',
        options: ['Shahar maydoni', 'Dengiz manzarasi', 'Togʻlar', 'Avtobus bekati'],
        correctIndex: 1,
      },
      {
        promptUz: 'Hikoya qiluvchi oʻzi nima buyurtma qildi?',
        options: [
          'Shoʻrva va boʻrek',
          'Zaytun yogʻli salat va apelsin sharbati',
          'Turk qahvasi va paxlava',
          'Kabob va ayron',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Ular shirinlik sifatida nimani boʻlishib yeyishdi?',
        options: ['Sutlach', 'Kunefa', 'Paxlava', 'Muzqaymoq'],
        correctIndex: 1,
      },
      {
        promptUz: 'Hisobni toʻlagandan keyin ular nima qilishdi?',
        options: [
          'Uyga darrov qaytishdi',
          'Sohilda yarim soat sayr qilishdi',
          'Yana choy ichishdi',
          'Kinoga kirishdi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-04': {
    titleTr: 'Sürpriz Doğum Günü',
    titleUz: 'Kutilmagan tugʻilgan kun',
    textTr:
      'Geçen salı arkadaşım Selin için sürpriz bir parti düzenlenmiş ama benim hiç haberim olmamış. Herkes saat altıda kafede toplanmış ve pastayı saklamış. Ben ise kütüphanede ders çalışıyormuşum, telefonumu da çantamda unutmuşum. Akşam eve döndüğümde annem “Arkadaşların seni çok aramış!” dedi. Fotoğrafları görünce çok şaşırdım; herkes harika eğlenmiş. Selin de benim için bir dilim pasta ayırmış. Bir dahaki sefere telefonumu mutlaka kontrol edeceğim.',
    translationUz:
      'Oʻtgan seshanba doʻstim Selin uchun kutilmagan ziyofat uyushtirilgan ekan, lekin mening umuman xabarim boʻlmabdi. Hamma soat oltida kafeda yigʻilib, tortni yashirib qoʻygan ekan. Men esa kutubxonada dars qilayotgan ekanman, telefonimni ham sumkamda unutib qoldiribman. Kechqurun uyga qaytganimda onam “Doʻstlaring seni koʻp qidirishibdi!” dedilar. Suratlarni koʻrib juda hayron qoldim; hamma ajoyib dam olibdi. Selin ham men uchun bir boʻlak tort olib qoʻyibdi. Keyingi safar telefonimni albatta tekshiraman.',
    keyWords: [
      { tr: 'düzenlemek', uz: 'tashkil etmoq' },
      { tr: 'saklamak', uz: 'yashirmoq' },
      { tr: 'ayırmak', uz: 'olib qoʻymoq' },
    ],
    questions: [
      {
        promptUz: 'Kutilmagan ziyofat kim uchun uyushtirilgan ekan?',
        options: ['Ona uchun', 'Selin uchun', 'Aka uchun', 'Oʻqituvchi uchun'],
        correctIndex: 1,
      },
      {
        promptUz: 'Qahramon oʻsha paytda qayerda boʻlgan?',
        options: ['Uyda', 'Kutubxonada', 'Doʻkonda', 'Bogʻda'],
        correctIndex: 1,
      },
      {
        promptUz: 'Selin u uchun nima olib qoʻygan ekan?',
        options: ['Sovgʻa', 'Bir boʻlak tort', 'Yangi kitob', 'Surat albomi'],
        correctIndex: 1,
      },
      {
        promptUz: 'Matn oxirida qahramon qanday qarorga keldi?',
        options: [
          'Ziyofatlarga bormaslikka',
          'Keyingi safar telefonini albatta tekshirishga',
          'Kutubxonada dars qilmaslikka',
          'Yangi telefon sotib olishga',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-05': {
    titleTr: 'Bisiklet mi, Araba mı?',
    titleUz: 'Velosipedmi yoki mashinami?',
    textTr:
      'Büyük şehirlerde kısa mesafeler için bisiklet kullanmak arabadan daha avantajlıdır. Öncelikle bisiklet çok daha ekonomiktir çünkü benzin ve park ücreti gerektirmez. Ayrıca trafik yoğunluğunda bisiklet bazen arabadan daha hızlı ilerler. Bununla birlikte uzun yolculuklarda ve kötü hava koşullarında araba kesinlikle daha rahattır. Sağlık açısından bakıldığında ise en faydalı ulaşım aracı yürümek ve bisiklete binmektir.',
    translationUz:
      'Katta shaharlarda qisqa masofalar uchun velosipeddan foydalanish mashinadan koʻra foydaliroqdir. Avvalo, velosiped ancha tejamkor, chunki benzin va avtoturargoh toʻlovini talab qilmaydi. Bundan tashqari, tirbandlik paytida velosiped baʼzan mashinadan tezroq harakatlanadi. Shu bilan birga, uzoq safarlarda va yomon ob-havo sharoitida mashina albatta qulayroqdir. Sogʻliq nuqtayi nazaridan qaraganda esa eng foydali transport turi piyoda yurish va velosiped minishdir.',
    keyWords: [
      { tr: 'avantajlı', uz: 'ustun, foydali' },
      { tr: 'ekonomik', uz: 'tejamkor' },
      { tr: 'ulaşım aracı', uz: 'transport vositasi' },
    ],
    questions: [
      {
        promptUz: 'Nima uchun velosiped mashinadan tejamkorroq?',
        options: [
          'Arzon sotilgani uchun',
          'Benzin va avtoturargoh toʻlovi talab qilmagani uchun',
          'Tezroq buzilmagani uchun',
          'Faqat yozda ishlatilgani uchun',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Qachon velosiped baʼzan mashinadan tezroq harakatlanadi?',
        options: ['Yomgʻirda', 'Tirbandlik paytida', 'Qishda', 'Kechasi'],
        correctIndex: 1,
      },
      {
        promptUz: 'Qaysi vaziyatlarda mashina qulayroq hisoblanadi?',
        options: [
          'Qisqa masofalarda',
          'Uzoq safarlarda va yomon ob-havo sharoitida',
          'Bogʻ ichida',
          'Bozor atrofida',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Sogʻliq uchun eng foydali transport turi nima deb aytilgan?',
        options: [
          'Metro va tramvay',
          'Piyoda yurish va velosiped minish',
          'Yengil avtomobil',
          'Taksi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-06': {
    titleTr: 'Gönüllüler İçin Çevre Çağrısı',
    titleUz: 'Koʻngillilar uchun atrof-muhit chaqirigʻi',
    textTr:
      'Sevgili öğrenciler, bu pazar sahilde temizlik etkinliği düzenliyoruz! Saat dokuzda giriş kapısında buluşalım ve eldivenlerimizi alalım. Etkinlik boyunca plastik şişeleri ve kâğıtları ayrı torbalara toplayın. Lütfen cam parçalarına dikkat edin ve onları yere atmayın. Çevremizi temiz tutmak hepimizin sorumluluğudur. Çalışma bitince birlikte çay içip dinlenelim. Haydi, doğayı korumak için sen de bize katıl!',
    translationUz:
      'Aziz talabalar, bu yakshanba sohilda tozalik tadbirini uyushtiryapmiz! Soat toʻqqizda kirish darvozasida uchrashaylik va qoʻlqoplarimizni olaylik. Tadbir davomida plastik butilkalar va qogʻozlarni alohida qoplarga yigʻing. Iltimos, shisha boʻlaklariga ehtiyot boʻling va ularni yerga tashlamang. Atrof-muhitimizni toza saqlash barchamizning masʼuliyatimizdir. Ish tugagach, birga choy ichib dam olaylik. Qani, tabiatni asrash uchun sen ham bizga qoʻshil!',
    keyWords: [
      { tr: 'gönüllü', uz: 'koʻngilli' },
      { tr: 'eldiven', uz: 'qoʻlqop' },
      { tr: 'sorumluluk', uz: 'masʼuliyat' },
    ],
    questions: [
      {
        promptUz: 'Tozalik tadbiri qachon va qayerda boʻlib oʻtadi?',
        options: [
          'Shanba kuni maktab hovlisida',
          'Yakshanba kuni sohilda',
          'Juma kuni bogʻda',
          'Dushanba kuni markazda',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Ishtirokchilar soat nechada va qayerda uchrashishlari kerak?',
        options: [
          '8:00 da bekatda',
          '9:00 da kirish darvozasida',
          '10:00 da kafeda',
          '11:00 da dengiz boʻyida',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Plastik butilkalar va qogʻozlarni qanday yigʻish soʻraladi?',
        options: ['Bir qopga', 'Alohida qoplarga', 'Yerga toʻplab', 'Qutiga solib'],
        correctIndex: 1,
      },
      {
        promptUz: 'Ish tugagach ular birga nima qilishmoqchi?',
        options: [
          'Film koʻrishmoqchi',
          'Choy ichib dam olishmoqchi',
          'Yana ishlashmoqchi',
          'Dars qilishmoqchi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-07': {
    titleTr: 'Eczanede Küçük Bir Tavsiye',
    titleUz: 'Dorixonada kichik maslahat',
    textTr:
      'Geçen hafta üşütüp doktora gittim. Doktor bana birkaç ilaç yazdı ve reçeteyle mahalle eczanesine uğradım. Eczacı ilaçları dikkatle hazırladı ve nasıl kullanacağımı kutuların üzerine yazdı. Ateş düşürücüyü sadece yüksek ateşim olursa içmemi söyledi. Vitaminleri ise her sabah kahvaltıdan sonra almam gerekiyordu. Ayrıca bol ılık bitki çayı içip üç gün evde dinlenmemi tavsiye etti. Tavsiyelerine uydum ve kısa sürede tamamen iyileştim.',
    translationUz:
      'Oʻtgan hafta shamollab shifokorga bordim. Shifokor menga bir nechta dori yozib berdi va retsept bilan mahalla dorixonasiga kirdim. Dorishunos dorilarni eʼtibor bilan tayyorladi va qanday ichishimni qutilar ustiga yozib qoʻydi. Isitma tushiruvchini faqat yuqori isitmam boʻlsa ichishimni aytdi. Vitaminlarni esa har kuni ertalab nonushtadan keyin ichishim kerak edi. Bundan tashqari, koʻp iliq oʻtli choy ichib, uch kun uyda dam olishimni maslahat berdi. Tavsiyalariga amal qildim va qisqa vaqtda butunlay tuzalib ketdim.',
    keyWords: [
      { tr: 'reçete', uz: 'retsept' },
      { tr: 'eczacı', uz: 'dorishunos' },
      { tr: 'iyileşmek', uz: 'tuzalmoq' },
    ],
    questions: [
      {
        promptUz: 'Dorishunos dorilarni qanday ichish kerakligini qayerga yozib qoʻydi?',
        options: ['Daftarga', 'Qutilar ustiga', 'Telefonga', 'Retsept orqasiga'],
        correctIndex: 1,
      },
      {
        promptUz: 'Isitma tushiruvchi dorini qachon ichish kerak edi?',
        options: [
          'Har kecha uxlashdan oldin',
          'Faqat yuqori isitma boʻlsa',
          'Nonushtadan oldin',
          'Kuniga uch marta',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Vitaminlarni kunning qaysi paytida ichish kerak edi?',
        options: [
          'Kechki ovqatdan keyin',
          'Har kuni ertalab nonushtadan keyin',
          'Tushlikdan oldin',
          'Faqat dam olish kunlari',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Uyda necha kun dam olish tavsiya etildi?',
        options: ['Bir kun', 'Ikki kun', 'Uch kun', 'Bir hafta'],
        correctIndex: 2,
      },
    ],
  },
  'a2-08': {
    titleTr: 'Bir Sabah Rutininin Gücü',
    titleUz: 'Ertalabki rejimning kuchi',
    textTr:
      'Eskiden sabahları hep geç kalkardım ve işe yetişmek için telaşlanırdım. Şimdi ise her sabah saat altıda uyanırım. İlk olarak bir bardak ılık su içerim ve on beş dakika esneme hareketleri yaparım. Ardından telefonuma bakmadan sakin bir kahvaltı hazırlarım. İşe gitmeden önce günün en önemli üç görevini küçük bir kâğıda yazarım. Bu basit alışkanlık sayesinde kendimi gün boyunca daha huzurlu ve üretken hissederim.',
    translationUz:
      'Ilgari ertalablari doim kech turardim va ishga ulgurish uchun shoshilardim. Hozir esa har kuni ertalab soat oltida uygʻonaman. Avvalo bir stakan iliq suv ichaman va oʻn besh daqiqa choʻzilish mashqlarini bajaraman. Soʻngra telefonimga qaramasdan xotirjam nonushta tayyorlayman. Ishga ketishdan oldin kunning eng muhim uchta vazifasini kichik qogʻozga yozaman. Bu oddiy odat tufayli kun davomida oʻzimni yanada xotirjam va samarali his qilaman.',
    keyWords: [
      { tr: 'telaşlanmak', uz: 'shoshilib hayajonlanmoq' },
      { tr: 'esneme', uz: 'choʻzilish mashqi' },
      { tr: 'üretken', uz: 'samarali, mahsuldor' },
    ],
    questions: [
      {
        promptUz: 'Qahramon hozir har kuni ertalab soat nechada uygʻonadi?',
        options: ['5:30 da', '6:00 da', '7:00 da', '8:00 da'],
        correctIndex: 1,
      },
      {
        promptUz: 'Iliq suv ichgandan keyin nima qiladi?',
        options: [
          'Televizor koʻradi',
          '15 daqiqa choʻzilish mashqlarini bajaradi',
          'Doʻstiga qoʻngʻiroq qiladi',
          'Kitob oʻqiydi',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Ishga ketishdan oldin qogʻozga nimalarni yozadi?',
        options: [
          'Xarid roʻyxatini',
          'Kunning eng muhim uchta vazifasini',
          'Yangi soʻzlarni',
          'Tushlik menyusini',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Bu odat uning kuniga qanday taʼsir koʻrsatadi?',
        options: [
          'Charchatib qoʻyadi',
          'Xotirjam va samarali his qilishiga yordam beradi',
          'Vaqtni koʻp oladi',
          'Hech narsani oʻzgartirmaydi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-09': {
    titleTr: 'Otelde İlk Günümüz',
    titleUz: 'Mehmonxonadagi birinchi kunimiz',
    textTr:
      'Uçaktan indikten sonra havaalanından tramvayla şehir merkezine ulaştık. Otelimiz sakin bir sokaktaydı ve resepsiyonda bizi güler yüzle karşıladılar. Giriş işlemleri sadece beş dakika sürdü. Odamız dördüncü kattaydı ve küçük bir balkonu vardı. Eşyalarımızı bıraktıktan sonra resepsiyondan bir şehir haritası aldık. Görevli bize en yakın müzeyi ve ünlü kebapçıyı haritada işaretledi. İlk akşamımızı şehrin ışıklarını izleyerek geçirdik.',
    translationUz:
      'Samolyotdan tushgach, aeroportdan tramvayda shahar markaziga yetib keldik. Mehmonxonamiz tinch koʻchada edi va qabulxonada bizni ochiq chehra bilan kutib olishdi. Roʻyxatdan oʻtish atigi besh daqiqa davom etdi. Xonamiz toʻrtinchi qavatda edi va kichik balkoni bor edi. Buyumlarimizni qoldirgach, qabulxonadan shahar xaritasini oldik. Xodim bizga eng yaqin muzeyni va mashhur kabobxonani xaritada belgilab berdi. Birinchi kechamizni shahar chiroqlarini tomosha qilib oʻtkazdik.',
    keyWords: [
      { tr: 'giriş işlemi', uz: 'roʻyxatdan oʻtish (check-in)' },
      { tr: 'görevli', uz: 'xodim' },
      { tr: 'işaretlemek', uz: 'belgilamoq' },
    ],
    questions: [
      {
        promptUz: 'Sayohatchilar aeroportdan markazga nima bilan borishdi?',
        options: ['Avtobusda', 'Taksida', 'Tramvayda', 'Poyezdda'],
        correctIndex: 2,
      },
      {
        promptUz: 'Mehmonxonada roʻyxatdan oʻtish qancha vaqt davom etdi?',
        options: ['2 daqiqa', '5 daqiqa', '15 daqiqa', 'Yarim soat'],
        correctIndex: 1,
      },
      {
        promptUz: 'Xodim xaritada nimalarni belgilab berdi?',
        options: [
          'Bozor va vokzalni',
          'Eng yaqin muzey va mashhur kabobxonani',
          'Shifoxona va dorixonani',
          'Bank va maktabni',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Birinchi kechalarini qanday oʻtkazishdi?',
        options: [
          'Uxlab dam olishdi',
          'Shahar chiroqlarini tomosha qilib oʻtkazishdi',
          'Xarid qilishdi',
          'Televizor koʻrishdi',
        ],
        correctIndex: 1,
      },
    ],
  },
  'a2-10': {
    titleTr: 'Fotoğrafçılık Kulübü',
    titleUz: 'Fotografiya klubi',
    textTr:
      'Üniversitede her hafta çarşamba günü fotoğrafçılık kulübünde buluşuyoruz. Ben henüz profesyonel bir kamera kullanamıyorum ama telefonumla oldukça güzel kareler yakalayabiliyorum. Kulüp başkanımız bize ışığı nasıl doğru kullanabileceğimizi gösteriyor. Geçen ay hep birlikte şehrin eski mahallelerine gittik ve tarihî evleri fotoğrafladık. En iyi yirmi fotoğraf yıl sonunda sergilenecek. Hobiler hem yeni dostluklar kurmamızı hem de yaratıcı düşünmemizi sağlıyor.',
    translationUz:
      'Universitetda har hafta chorshanba kuni fotografiya klubida uchrashamiz. Men hali professional kamera ishlata olmayman, lekin telefonim bilan ancha chiroyli kadrlarni ola olaman. Klub rahbarimiz bizga yorugʻlikdan qanday toʻgʻri foydalanishni koʻrsatadi. Oʻtgan oyda hammamiz shaharning eski mahallalariga bordik va tarixiy uylarni suratga oldik. Eng yaxshi yigirmata surat yil oxirida koʻrgazmaga qoʻyiladi. Sevimli mashgʻulotlar ham yangi doʻstliklar oʻrnatishga, ham ijodiy fikrlashga yordam beradi.',
    keyWords: [
      { tr: 'kare yakalamak', uz: 'chiroyli kadr olish' },
      { tr: 'sergilenmek', uz: 'koʻrgazmaga qoʻyilmoq' },
      { tr: 'yaratıcı', uz: 'ijodiy' },
    ],
    questions: [
      {
        promptUz: 'Fotografiya klubi qaysi kuni uchrashadi?',
        options: ['Dushanba', 'Chorshanba', 'Juma', 'Shanba'],
        correctIndex: 1,
      },
      {
        promptUz: 'Klub rahbari ularga nimani oʻrgatadi?',
        options: [
          'Kompyuter tuzatishni',
          'Yorugʻlikdan qanday toʻgʻri foydalanishni',
          'Rasm chizishni',
          'Video montaj qilishni',
        ],
        correctIndex: 1,
      },
      {
        promptUz: 'Yil oxirida nechta eng yaxshi surat koʻrgazmaga qoʻyiladi?',
        options: ['Oʻnta', 'Oʻn beshta', 'Yigirmata', 'Ellikta'],
        correctIndex: 2,
      },
      {
        promptUz: 'Matn oxirida hobilar nima foyda berishi aytiladi?',
        options: [
          'Koʻp pul olib kelishini',
          'Yangi doʻstliklar oʻrnatish va ijodiy fikrlashni',
          'Darslardan ozod boʻlishni',
          'Tezroq uxlashni',
        ],
        correctIndex: 1,
      },
    ],
  },
};
