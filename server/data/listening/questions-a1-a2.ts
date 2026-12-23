import type { ListeningQuestionItem } from '../../../src/types/academy.ts';

export const LISTENING_QUESTIONS_A1_A2: Record<string, ListeningQuestionItem[]> = {
  'a1-01': [
    {
      promptUz: 'Audio boshida oʻqituvchi oʻzini kim deb tanishtiradi?',
      options: ['Dilnoza', 'Madina', 'Ayşe', 'Nigora'],
      correctIndex: 0,
    },
    {
      promptUz: 'Dilnoza qayerdan kelyapti?',
      options: ['Toshkentdan', 'Anqaradan', 'Istanbuldan', 'Samarqanddan'],
      correctIndex: 2,
    },
    {
      promptUz: 'Sinfdagi oʻquvchilar Aziz va Madina qayerlik?',
      options: [
        'Aziz Anqaradan, Madina Istanbuldan',
        'Aziz Toshkentdan, Madina Samarqanddan',
        'Aziz Samarqanddan, Madina Toshkentdan',
        'Ikkalasi ham Istanbuldan',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida dars tugaganda ular nima deyishadi?',
      options: [
        '“Günaydın!”',
        '“Nasılsınız?”',
        '“Hoşça kalın, görüşürüz!”',
        '“Teşekkür ederim!”',
      ],
      correctIndex: 2,
    },
  ],
  'a1-02': [
    {
      promptUz: 'Matn boshida sinf qanday tasvirlanadi?',
      options: [
        'Kichkina va qorongʻi',
        'Katta va yorugʻ',
        'Eski va sovuq',
        'Tor va shovqinli',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Devorda nimalar osilgan?',
      options: [
        'Soat va televizor',
        'Xaritalar va rangli suratlar',
        'Kitoblar va lugʻatlar',
        'Gullar va chiroqlar',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Hikoya qiluvchining partasida nechta kitob va qanday qalamlar bor?',
      options: [
        'Ikki kitob va koʻk qalamlar',
        'Toʻrtta kitob, bitta daftar va qizil qalamlar',
        'Uchta daftar va yashil qalamlar',
        'Bitta lugʻat va qora qalam',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio yakunida bogʻda nimalar borligi aytiladi?',
      options: [
        'Avtobuslar va mashinalar',
        'Chiroyli gullar, baland daraxtlar va yoqimli mushuklar',
        'Partalar va stullar',
        'Faqat oʻquvchilar va oʻqituvchilar',
      ],
      correctIndex: 1,
    },
  ],
  'a1-03': [
    {
      promptUz: 'Jasur necha yoshda va qaysi fakultetda oʻqiydi?',
      options: [
        '20 yoshda, muhandislik fakultetida',
        '22 yoshda, tibbiyot fakultetida',
        '25 yoshda, huquq fakultetida',
        '19 yoshda, filologiya fakultetida',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Jasurning onasi va otasi kim boʻlib ishlaydi?',
      options: [
        'Onasi shifokor, otasi muhandis',
        'Onasi oʻqituvchi, otasi meʼmor',
        'Onasi hamshira, otasi oʻqituvchi',
        'Ikkalasi ham meʼmor',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Eng yaxshi doʻsti Emrah qanday inson?',
      options: [
        'Jiddiy va kamgap',
        'Quvnoq va yordamga tayyor',
        'Qattiqqoʻl va shoshqaloq',
        'Charchagan va gʻamgin',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida ular dam olish kunlari oʻzlarini qanday his qilishlari aytiladi?',
      options: [
        'Juda charchagan',
        'Biroq biroz zerikkan',
        'Charchagan emas, aksincha juda gʻayratli',
        'Uydan chiqmaydigan',
      ],
      correctIndex: 2,
    },
  ],
  'a1-04': [
    {
      promptUz: 'Anqara tezyurar poyezdi soat nechada va qaysi perrondan joʻnaydi?',
      options: [
        '14:30 da, birinchi perrondan',
        '18:45 da, ikkinchi perrondan',
        '10:30 da, uchinchi perrondan',
        '14:15 da, toʻrtinchi perrondan',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Chipta narxi qancha?',
      options: ['150 lira', '200 lira', '250 lira', '350 lira'],
      correctIndex: 2,
    },
    {
      promptUz: 'Safar qancha davom etadi va poyezd Anqaraga soat nechada yetib boradi?',
      options: [
        '3 soat davom etib, 17:30 da yetadi',
        '4 soat 15 daqiqa davom etib, 18:45 da yetadi',
        '5 soat davom etib, 19:30 da yetadi',
        '2 soat 30 daqiqa davom etib, 17:00 da yetadi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Eʼlon oxirida yoʻlovchilardan joʻnashdan necha daqiqa oldin perronda boʻlish soʻraladi?',
      options: ['5 daqiqa oldin', '10 daqiqa oldin', '20 daqiqa oldin', '30 daqiqa oldin'],
      correctIndex: 1,
    },
  ],
  'a1-05': [
    {
      promptUz: 'Malika oilasining uyi qayerda joylashgan?',
      options: [
        'Shovqinli markazda',
        'Tinch mahallada',
        'Dengiz boʻyida',
        'Qishloq chekkasida',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Malikaning otasi Rustam qayerda ishlaydi?',
      options: ['Maktabda', 'Shifoxonada', 'Bankda', 'Doʻkonda'],
      correctIndex: 2,
    },
    {
      promptUz: 'Buvimi va bobosi ularning uyiga qachon kelishadi?',
      options: [
        'Har kuni ertalab',
        'Dam olish kunlari',
        'Oyning oxirida',
        'Faqat bayramlarda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kechqurunlari oila aʼzolari birgalikda nima qilishadi?',
      options: [
        'Kino koʻrishadi va sayr qilishadi',
        'Choy ichishadi, eski suratlarga qarashadi va suhbatlashishadi',
        'Bozorga borishadi',
        'Dars tayyorlashadi',
      ],
      correctIndex: 1,
    },
  ],
  'a1-06': [
    {
      promptUz: 'Onasi oshxonada nima qilyapti?',
      options: [
        'Gazeta oʻqiyapti',
        'Nonushta tayyorlayapti va yangi choy damlayapti',
        'Musiqa tinglayapti',
        'Xabar yozyapti',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Otasi qayerda oʻtirib nima qilyapti?',
      options: [
        'Mehmonxonada televizor koʻryapti',
        'Balkonda gazeta oʻqiyapti va qahva ichyapti',
        'Oshxonada ovqat pishiryapti',
        'Bogʻda sayr qilyapti',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Hikoya qiluvchining ukasi hozir nima bilan band?',
      options: [
        'Dars qilyapti',
        'Xonasida musiqa tinglayapti',
        'Choy damlayapti',
        'Uxlab yotibdi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida tashqaridagi ob-havo qanday tasvirlanadi?',
      options: [
        'Qor yogʻyapti',
        'Jaziram issiq',
        'Mayin yomgʻir yogʻyapti',
        'Kuchli shamol esyapti',
      ],
      correctIndex: 2,
    },
  ],
  'a1-07': [
    {
      promptUz: 'Yangi kvartira nechanchi qavatda joylashgan?',
      options: ['Ikkinchi qavatda', 'Uchinchi qavatda', 'Beshinchi qavatda', 'Birinchi qavatda'],
      correctIndex: 2,
    },
    {
      promptUz: 'Mehmonxonada qanday buyumlar bor?',
      options: [
        'Katta divan, televizor va yogʻoch stol',
        'Muzlatkich va pech',
        'Keng shkaf va ikkita chiroq',
        'Kompyuter va kitob javoni',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Oshxonada nima YOʻQ?',
      options: ['Muzlatkich', 'Pech', 'Idish yuvish mashinasi', 'Stol'],
      correctIndex: 2,
    },
    {
      promptUz: 'Audio oxirida uyning eng yoqimli jihati nima deb aytiladi?',
      options: [
        'Metro bekati yonidaligi',
        'Koʻcha shovqinidan uzoq, doim osoyishta ekanligi',
        'Bozorga yaqinligi',
        'Birinchi qavatdaligi',
      ],
      correctIndex: 1,
    },
  ],
  'a1-08': [
    {
      promptUz: 'Qahramon dushanba kuni ishdan keyin qayerga boradi?',
      options: ['Kutubxonaga', 'Kursga', 'Kafega', 'Dengiz boʻyiga'],
      correctIndex: 1,
    },
    {
      promptUz: 'Chorshanba kuni u qayerdan yangi kitoblar oladi?',
      options: ['Doʻkondan', 'Kutubxonadan', 'Doʻstidan', 'Kursdan'],
      correctIndex: 1,
    },
    {
      promptUz: 'Juma kuni u kim bilan kafega kiradi?',
      options: ['Oilasi bilan', 'Hamkasblari bilan', 'Doʻstlari bilan', 'Yolgʻiz oʻzi'],
      correctIndex: 2,
    },
    {
      promptUz: 'Shanba kuni qahramonga nima juda yoqadi?',
      options: [
        'Bozorda xarid qilish',
        'Dengizdan esayotgan salqin shabada',
        'Kino koʻrish',
        'Uyda uxlash',
      ],
      correctIndex: 1,
    },
  ],
  'a1-09': [
    {
      promptUz: 'Bahor qaysi oyda boshlanadi?',
      options: ['Fevralda', 'Martda', 'Aprelda', 'Mayda'],
      correctIndex: 1,
    },
    {
      promptUz: 'Yoz oylarida odamlar nima qilishadi?',
      options: [
        'Taʼtilga chiqib, dengizda choʻmilishadi',
        'Qor oʻynashadi',
        'Uyda issiq choy ichishadi',
        'Hosil yigʻishadi',
      ],
      correctIndex: 0,
    },
    {
      promptUz: 'Qaysi oylarda barglar sargʻayadi va yomgʻirlar koʻpayadi?',
      options: [
        'Mart, aprel, may',
        'Iyun, iyul, avgust',
        'Sentabr, oktabr, noyabr',
        'Dekabr, yanvar, fevral',
      ],
      correctIndex: 2,
    },
    {
      promptUz: 'Audio oxirida qishda qayerlarda qor yogʻishi aytiladi?',
      options: [
        'Dengiz boʻyida',
        'Baland shaharlarda',
        'Faqat Istanbulda',
        'Har bir shaharda',
      ],
      correctIndex: 1,
    },
  ],
  'a1-10': [
    {
      promptUz: 'Qahramon har shanba ertalab qayerga boradi?',
      options: ['Supermarketga', 'Mahalla bozoriga', 'Kafega', 'Bogʻga'],
      correctIndex: 1,
    },
    {
      promptUz: 'Nima uchun u supermarket oʻrniga bozorni tanlaydi?',
      options: [
        'Uyiga yaqinligi uchun',
        'Meva va sabzavotlar yangiroq va arzonroq boʻlgani uchun',
        'Karta bilan toʻlash mumkinligi uchun',
        'Kechqurun ochiq boʻlgani uchun',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Nonushta uchun avval nimalar sotib oladi?',
      options: [
        'Apelsin va banan',
        'Pishloq, zaytun va tuxum',
        'Non va sut',
        'Pomidor va bodring',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Xarid tugagach u kunning qolgan qismini qanday oʻtkazadi?',
      options: [
        'Kutubxonada dars qiladi',
        'Oilasi bilan oʻtkazadi',
        'Sport zaliga boradi',
        'Kinoga boradi',
      ],
      correctIndex: 1,
    },
  ],
  'a2-01': [
    {
      promptUz: 'Shanba ertalab sayohatchilar qayerga yoʻlga chiqishdi?',
      options: ['Antaliyaga', 'Sapancha tomon', 'Anqaraga', 'Bursaga'],
      correctIndex: 1,
    },
    {
      promptUz: 'Koʻl boʻyida ular nimalar qilishdi?',
      options: [
        'Dengizda choʻmilishdi',
        'Uzoq sayr qilishdi, toza havo olishdi va suratga tushishdi',
        'Velosiped haydashdi',
        'Kitob oʻqishdi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Tushlikda ular nima yeyishdi?',
      options: ['Shoʻrva va non', 'Yangi baliq', 'Kabob va palov', 'Manti va choy'],
      correctIndex: 1,
    },
    {
      promptUz: 'Kechqurun ob-havo qanday oʻzgardi?',
      options: [
        'Qor yogʻa boshladi',
        'Yomgʻir boshlandi, ammo manzara ajoyib edi',
        'Kuchli shamol boʻldi',
        'Juda issiq boʻldi',
      ],
      correctIndex: 1,
    },
  ],
  'a2-02': [
    {
      promptUz: 'Kelasi oyda qahramon hayotida qanday oʻzgarish boshlanadi?',
      options: [
        'Maktabga kiradi',
        'Universitetni bitirib, texnologiya kompaniyasida amaliyot oʻtaydi',
        'Yangi uy sotib oladi',
        'Boshqa davlatga koʻchadi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Birinchi hafta u ofisda nima qiladi?',
      options: [
        'Yangi loyiha boshlaydi',
        'Ofisga koʻnikadi va yangi hamkasblari bilan tanishadi',
        'Imtihon topshiradi',
        'Taʼtilga chiqadi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Kechqurunlari u qaysi kursga qatnashadi?',
      options: [
        'Turk tili kursiga',
        'Ingliz tilini rivojlantirish uchun onlayn kursga',
        'Dasturlash kursiga',
        'Musiqa kursiga',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida qahramon kelasi yil haqida qanday fikrda?',
      options: [
        'Juda qiyin va zerikarli boʻladi',
        'Samarali va unutilmas oʻtadi',
        'Tashvishli boʻladi',
        'Tez tugab qoladi',
      ],
      correctIndex: 1,
    },
  ],
  'a2-03': [
    {
      promptUz: 'Kadikoʻydagi kichik restoran qaysi paytda odamlarga toʻlib ketadi?',
      options: ['Ertalab', 'Har kuni tushda', 'Kechasi', 'Faqat yakshanbada'],
      correctIndex: 1,
    },
    {
      promptUz: 'Mijozlarga eng koʻp qaysi asosiy taomlar yoqadi?',
      options: [
        'Kabob va palov',
        'Uy manti va issiq yasmiq shoʻrva',
        'Baliq va salat',
        'Tovuq va makaron',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Shirinlik sifatida nimalar buyurtma qilinadi?',
      options: ['Tort va muzqaymoq', 'Sutlach va paxlava', 'Keks va murabbo', 'Meva va shokolad'],
      correctIndex: 1,
    },
    {
      promptUz: 'Kechqurunlari ofitsiantlar mehmonlarga nima tortishadi?',
      options: ['Sovuq ayron', 'Yangi damlangan choy', 'Turk qahvasi', 'Meva sharbati'],
      correctIndex: 1,
    },
  ],
  'a2-04': [
    {
      promptUz: 'Kecha tunda qahramon uxlayotganda tashqarida nima boʻlibdi?',
      options: ['Kuchli qor yogʻibdi', 'Kuchli boʻron boʻlibdi', 'Issiq shamol esibdi', 'Zilzila boʻlibdi'],
      correctIndex: 1,
    },
    {
      promptUz: 'Qoʻshnisining aytishicha, elektr necha soatga oʻchgan?',
      options: ['Bir soatga', 'Ikki soatga', 'Uch soatga', 'Yarim soatga'],
      correctIndex: 1,
    },
    {
      promptUz: 'Nima uchun qahramon onasining ertalabki qoʻngʻirogʻini eshitmagan?',
      options: [
        'Telefonini yoʻqotib qoʻygan',
        'Telefonining zaryadi tugab qolgan',
        'Uyda boʻlmagan',
        'Darsda boʻlgan',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida bugungi ob-havo qanday ekani aytiladi?',
      options: [
        'Hali ham yomgʻir yogʻyapti',
        'Havo yana ochilibdi va quyosh chiqibdi',
        'Qattiq sovuq tushibdi',
        'Tuman qoplabdi',
      ],
      correctIndex: 1,
    },
  ],
  'a2-05': [
    {
      promptUz: 'Turkiyaning eng gavjum shahri va hududi kattaroq shahri qaysilar?',
      options: [
        'Eng gavjumi Anqara, kattarogʻi Izmir',
        'Eng gavjumi Istanbul, hududi kattarogʻi Konya',
        'Eng gavjumi Konya, kattarogʻi Istanbul',
        'Ikkalasi ham Antalya',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Qishda Turkiyaning eng sovuq shaharlaridan biri sifatida qaysi shahar tilga olingan?',
      options: ['Antalya', 'Erzurum', 'Izmir', 'Bursa'],
      correctIndex: 1,
    },
    {
      promptUz: 'Nima uchun metro avtobusdan tezroq?',
      options: [
        'Chiptasi arzonligi uchun',
        'Shahar tirbandligiga tushmagani uchun',
        'Bekatlari kamligi uchun',
        'Kechasi ham yurgani uchun',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida talabalar uchun uydan koʻra qayer samaraliroq deyiladi?',
      options: ['Kafe', 'Kutubxona', 'Bogʻ', 'Doʻkon'],
      correctIndex: 1,
    },
  ],
  'a2-06': [
    {
      promptUz: 'Dars boshida oʻquvchilardan telefonlarini nima qilish soʻraladi?',
      options: [
        'Sumkadan chiqarib qoʻyish',
        'Ovozsiz rejimga qoʻyish',
        'Oʻqituvchiga berish',
        'Oʻchirib qoʻyish',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Doʻstingiz gapirayotganda qanday yoʻl tutish kerak?',
      options: [
        'Tezroq savol berish',
        'Soʻzini boʻlmasdan diqqat bilan tinglash',
        'Daftar yozib oʻtirish',
        'Boshqa mavzuga oʻtish',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Dars tugagach partani qanday qoldirish lozim?',
      options: ['Ochiq', 'Toza', 'Kitoblar bilan', 'Tartibsiz'],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio yakunida oʻquvchilardan nechanchi sahifadagi dialogni oʻqish soʻraladi?',
      options: ['5-sahifa', '10-sahifa', '12-sahifa', '15-sahifa'],
      correctIndex: 2,
    },
  ],
  'a2-07': [
    {
      promptUz: 'Har kuni kamida qancha suv ichish va qancha piyoda yurish tavsiya etiladi?',
      options: [
        '1 litr suv va 15 daqiqa yurish',
        '2 litr suv va 30 daqiqa yurish',
        '3 litr suv va 10 daqiqa yurish',
        '2 litr suv va 60 daqiqa yurish',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Qish oylarida immunitetni nima mustahkamlaydi?',
      options: [
        'Koʻp qahva ichish',
        'C vitaminiga boy meva va sabzavotlar isteʼmol qilish',
        'Kechgacha uxlamaslik',
        'Sovuq suv ichish',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Oʻzimizni charchagan his qilganimizda nima qilmasligimiz kerak?',
      options: [
        'Piyoda yurmasligimiz kerak',
        'Kech soatlargacha kompyuter oldida oʻtirmasligimiz kerak',
        'Meva yemasligimiz kerak',
        'Suv ichmasligimiz kerak',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida charchoqni yoʻqotish uchun yana nima muhimligi aytiladi?',
      options: ['Yetarlicha uxlash', 'Televizor koʻrish', 'Shirinlik yeyish', 'Koʻproq ishlash'],
      correctIndex: 0,
    },
  ],
  'a2-08': [
    {
      promptUz: 'Matn boshida choy madaniyati qanday taʼriflanadi?',
      options: [
        'Faqat bayram odati',
        'Kundalik hayotning ajralmas qismi',
        'Faqat qishki odat',
        'Yoshlar orasidagi yangi moda',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Turk choyi odatda qanday idishda tortiladi?',
      options: [
        'Katta chinni finjonda',
        'Nozik belli (ince belli) stakanda',
        'Plastik stakanda',
        'Shisha bankada',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Mehmon kelganda koʻpchilik darhol nima qiladi?',
      options: [
        'Qahva pishiradi',
        'Choy damlaydi',
        'Dasturxon yigʻadi',
        'Bozorga chiqadi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Oila aʼzolari qaysi kuni ertalab albatta bir dasturxon atrofida yigʻilishadi?',
      options: ['Dushanba', 'Juma', 'Shanba', 'Yakshanba'],
      correctIndex: 3,
    },
  ],
  'a2-09': [
    {
      promptUz: 'Svetofordan qaysi tomonga burilish kerak?',
      options: ['Oʻngga', 'Chapga', 'Orqaga', 'Toʻgʻriga'],
      correctIndex: 1,
    },
    {
      promptUz: 'Tramvay bekati qayerda joylashgan boʻladi?',
      options: ['Koʻcha oxirida', 'Roʻparada', 'Chap tomondagi bogʻda', 'Metro ichida'],
      correctIndex: 1,
    },
    {
      promptUz: 'Qaysi tomonga ketadigan tramvayga chiqish va nechta bekat yurish kerak?',
      options: [
        'Kabatosh tomonga, ikki bekat',
        'Bogʻjilar tomonga, toʻrt bekat',
        'Taksim tomonga, uch bekat',
        'Kadikoʻy tomonga, besh bekat',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida Sultonahmet maydonida qaysi joylar piyoda masofada ekani aytiladi?',
      options: [
        'Galata minorasi va Taksim',
        'Ayasofiya, Sultonahmet masjidi va Yerebatan sarniji',
        'Toʻpqopi saroyi va aeroport',
        'Bozor va vokzal',
      ],
      correctIndex: 1,
    },
  ],
  'a2-10': [
    {
      promptUz: 'Qahramonning bobosi necha yoshida kompyuter ishlatishni oʻrgangan?',
      options: ['55 yoshida', '60 yoshida', '65 yoshida', '70 yoshida'],
      correctIndex: 2,
    },
    {
      promptUz: 'Bobosi hozir kompyuter yordamida nima qila oladi?',
      options: [
        'Dastur yozadi',
        'Nabiralari bilan videoqoʻngʻiroq qila oladi',
        'Kitob nashr etadi',
        'Musiqa bastalaydi',
      ],
      correctIndex: 1,
    },
    {
      promptUz: 'Singlisi kuniga necha daqiqa mashq qilib pianino chalishni oʻrgangan?',
      options: ['10 daqiqa', '20 daqiqa', '45 daqiqa', '60 daqiqa'],
      correctIndex: 1,
    },
    {
      promptUz: 'Audio oxirida muntazam shugʻullansangiz nimalarga erishishingiz aytiladi?',
      options: [
        'Tez yugura olasiz',
        'Turkcha oʻylay olasiz, gazeta oʻqiy olasiz va tabiiy gaplasha olasiz',
        'Rasm chiza olasiz',
        'Qoʻshiq ayta olasiz',
      ],
      correctIndex: 1,
    },
  ],
};
