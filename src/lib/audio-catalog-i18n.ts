import type { LanguageId } from './i18n';

type NonUzLang = Exclude<LanguageId, 'uz'>;

export interface AudioCatalogI18nEntry {
  id: string;
  titleUz: string;
  transcriptTr: string;
  translationUz: string;
  titles: Record<NonUzLang, string>;
  translations: Record<NonUzLang, string>;
}

const AUDIO_CATALOG_ENTRIES: AudioCatalogI18nEntry[] = [
  // ---------- A1 ----------
  {
    id: 'aud-a1-1',
    titleUz: 'Salomlashish va tanishuv (A1)',
    transcriptTr: 'Merhaba! Benim adım Aziz. Özbekistan’dan geliyorum, Taşkent’te yaşıyorum. Türkçe öğreniyorum ve yeni arkadaşlar ediniyorum. Tanıştığımıza çok memnun oldum!',
    translationUz: 'Salom! Mening ismim Aziz. Oʻzbekistondan kelyapman, Toshkentda yashayman. Turk tili oʻrganyapman va yangi doʻstlar orttiryapman. Tanishganimizdan juda xursandman!',
    titles: {
      en: 'Greetings and introductions (A1)',
      ru: 'Приветствие и знакомство (A1)',
      tg: 'Саломгӯӣ ва шиносоӣ (A1)',
      kaa: 'Sálemlesiw hám tanısıw (A1)',
      kk: 'Амандасу және танысу (A1)',
      az: 'Salamlaşma və tanışlıq (A1)',
      tr: 'Selamlaşma ve tanışma (A1)',
    },
    translations: {
      en: 'Hello! My name is Aziz. I am from Uzbekistan and I live in Tashkent. I am learning Turkish and making new friends. Very nice to meet you!',
      ru: 'Привет! Меня зовут Азиз. Я из Узбекистана, живу в Ташкенте. Я изучаю турецкий язык и нахожу новых друзей. Очень приятно познакомиться!',
      tg: 'Салом! Номи ман Азиз. Ман аз Ӯзбекистон меоям, дар Тошканд зиндагӣ мекунам. Забони туркиро меомӯзам ва дӯстони нав пайдо мекунам. Аз шиносоӣ хеле хурсандам!',
      kaa: 'Sálem! Meniń atım Aziz. Ózbekstannan kelip turmın, Tashkentte turamın. Túrik tilin úyrenip jatırmın jáne jańa dostar tauıp jatırmın. Tanısqanımızǵa óte quanıshtımın!',
      kk: 'Сәлем! Менің атым Азиз. Өзбекстаннан келіп тұрмын, Ташкентте тұрамын. Түрік тілін үйреніп жатырмын және жаңа достар тауып жатырмын. Танысқанымызға өте қуаныштымын!',
      az: 'Salam! Mənim adım Əzizdir. Özbəkistandan gəlirəm, Daşkənddə yaşayıram. Türk dili öyrənirəm və yeni dostlar qazanıram. Tanışlığımıza çox şadam!',
      tr: 'Merhaba! Benim adım Aziz. Özbekistan’dan geliyorum, Taşkent’te yaşıyorum. Türkçe öğreniyorum ve yeni arkadaşlar ediniyorum. Tanıştığımıza çok memnun oldum!',
    },
  },
  {
    id: 'aud-a1-2',
    titleUz: 'Vokzalda vaqt va poyezd eʼloni (A1)',
    transcriptTr: 'Sayın yolcular, Ankara hızlı treni saat on dört otuzda birinci perondan kalkacaktır. Lütfen biletlerinizi kontrol ediniz ve on dakika önce peronda hazır olunuz.',
    translationUz: 'Hurmatli yoʻlovchilar, Anqara tezyurar poyezdi soat 14:30 da birinchi perrondan joʻnaydi. Iltimos, chiptalaringizni tekshiring va oʻn daqiqa oldin perronda tayyor boʻling.',
    titles: {
      en: 'Train station schedule announcement (A1)',
      ru: 'Объявление на вокзале (A1)',
      tg: 'Эълони қатора дар истгоҳ (A1)',
      kaa: 'Vokzalda waqıt hám poyezd daǵazası (A1)',
      kk: 'Вокзалдағы пойыз хабарландыруы (A1)',
      az: 'Vağzalda qatar elanı (A1)',
      tr: 'İstasyonda tren anonsu (A1)',
    },
    translations: {
      en: 'Dear passengers, the high-speed train to Ankara will depart from platform one at 14:30. Please check your tickets and be ready on the platform ten minutes early.',
      ru: 'Уважаемые пассажиры, скоростной поезд в Анкару отправляется в 14:30 с первой платформы. Пожалуйста, проверьте свои билеты и будьте готовы на платформе за десять минут до отправления.',
      tg: 'Мусофирони муҳтарам, қатораи тезгарди Анқара соати 14:30 аз перрони якум ҳаракат мекунад. Лутфан, чиптаҳоятонро санҷед ва даҳ дақиқа пеш дар перрон омода бошед.',
      kaa: 'Qurmetti jolaushılar, Ankara júrdek poyızı saǵat 14:30-da birinshi perronnan jóneltiledi. Ótinemiz, biletterińizdi tekserip, on minut burın perronda dayın bolıńızdar.',
      kk: 'Құрметті жолаушылар, Анкара жүрдек пойызы сағат 14:30-да бірінші перроннан жөнелтіледі. Өтінеміз, билеттеріңізді тексеріп, он минут бұрын перронда дайын болыңыздар.',
      az: 'Hörmətli sərnişinlər, Ankara sürət qatarı saat 14:30-da birinci perondan yola düşəcək. Zəhmət olmasa biletlərinizi yoxlayın və on dəqiqə əvvəl peronda hazır olun.',
      tr: 'Sayın yolcular, Ankara hızlı treni saat on dört otuzda birinci perondan kalkacaktır. Lütfen biletlerinizi kontrol ediniz ve on dakika önce peronda hazır olunuz.',
    },
  },
  {
    id: 'aud-a1-3',
    titleUz: 'Uyda yakshanba tongi (A1)',
    transcriptTr: 'Bugün pazar. Annem mutfakta taze çay demliyor, babam balkonda gazete okuyor. Kardeşim odasında müzik dinliyor. Ben ise defterime yeni Türkçe kelimeler yazıyorum.',
    translationUz: 'Bugun yakshanba. Onam oshxonada yangi choy damlayapti, otam balkonda gazeta oʻqiyapti. Ukam xonasida musiqa tinglayapti. Men esa daftarimga yangi turkcha soʻzlar yozyapman.',
    titles: {
      en: 'Sunday morning at home (A1)',
      ru: 'Воскресное утро дома (A1)',
      tg: 'Субҳи якшанбе дар хона (A1)',
      kaa: 'Úyde ekshembi azanı (A1)',
      kk: 'Үйдегі жексенбі таңы (A1)',
      az: 'Evdə bazar səhəri (A1)',
      tr: 'Evde pazar sabahı (A1)',
    },
    translations: {
      en: 'Today is Sunday. My mom is brewing fresh tea in the kitchen, and my dad is reading the newspaper on the balcony. My sibling is listening to music in their room. I am writing new Turkish words in my notebook.',
      ru: 'Сегодня воскресенье. Мама заваривает свежий чай на кухне, папа читает газету на балконе. Брат слушает музыку в своей комнате. А я записываю новые турецкие слова в тетрадь.',
      tg: 'Имрӯз якшанбе аст. Модарам дар ошхона чойи тоза дам мекунад, падарам дар балкон рӯзнома мехонад. Додарам дар ҳуҷрааш мусиқӣ гӯш мекунад. Ман бошам ба дафтарам калимаҳои нави туркӣ менависам.',
      kaa: 'Búgin jeksenbi. Anam asúyde jańa shay demdep jatır, ákem balkonda gazet oqıp otır. Inim bólmesinde muzıka tıńdap jatır. Al men dápterime jańa túrikshe sózder jazıp otırmın.',
      kk: 'Бүгін жексенбі. Анам асүйде жаңа шай демдеп жатыр, әкем балконда газет оқып отыр. Інім бөлмесінде музыка тыңдап жатыр. Ал мен дәптеріме жаңа түрікше сөздер жазып отырмын.',
      az: 'Bu gün bazar günüdür. Anam mətbəxdə təzə çay dəmləyir, atam balkonda qəzet oxuyur. Qardaşım otağında musiqi dinləyir. Mən isə dəftərimə yeni türk sözləri yazıram.',
      tr: 'Bugün pazar. Annem mutfakta taze çay demliyor, babam balkonda gazete okuyor. Kardeşim odasında müzik dinliyor. Ben ise defterime yeni Türkçe kelimeler yazıyorum.',
    },
  },
  {
    id: 'aud-a1-4',
    titleUz: 'Bozorda meva-sabzavot xaridi (A1)',
    transcriptTr: 'Hoş geldiniz! Bir kilo kırmızı elma, yarım kilo domates ve iki ekmek almak istiyorum. Hepsi toplam yüz yirmi beş lira ediyor. Kartla ödeyebilir miyim? Teşekkürler, iyi günler!',
    translationUz: 'Xush kelibsiz! Bir kilo qizil olma, yarim kilo pomidor va ikkita non olmoqchiman. Hammasi bir yuz yigirma besh lira boʻladi. Karta bilan toʻlasam boʻladimi? Rahmat, xayrli kun!',
    titles: {
      en: 'Buying fruit and vegetables at the market (A1)',
      ru: 'Покупка овощей и фруктов на рынке (A1)',
      tg: 'Харидани меваву сабзавот дар бозор (A1)',
      kaa: 'Bazarda miywe-palız satıp alıw (A1)',
      kk: 'Базарда жеміс-көкөніс сатып алу (A1)',
      az: 'Bazarda meyvə-tərəvəz alış-verişi (A1)',
      tr: 'Pazarda meyve-sebze alışverişi (A1)',
    },
    translations: {
      en: 'Welcome! I would like to buy one kilo of red apples, half a kilo of tomatoes, and two loaves of bread. That comes to 125 lira in total. Can I pay by card? Thank you, have a nice day!',
      ru: 'Добро пожаловать! Я хочу купить килограмм красных яблок, полкило помидоров и два хлеба. Всего выходит сто двадцать пять лир. Могу я оплатить картой? Спасибо, хорошего дня!',
      tg: 'Хуш омадед! Мехоҳам як кило себи сурх, ним кило помидор ва ду нон харам. Ҳамагӣ яксаду бисту панҷ лира мешавад. Метавонам бо корт пардохт кунам? Ташаккур, рӯзи хуш!',
      kaa: 'Qosh keldińiz! Bir kilo qızıl alma, jartı kilo qızanaq jáne eki nan alǵım keledi. Barlıǵı júz jiırma bes lira boladı. Kartamen tóleuge bola ma? Raqmet, qayırlı kún!',
      kk: 'Қош келдіңіз! Бір кило қызыл алма, жарты кило қызанақ және екі нан алғым келеді. Барлығы жүз жиырма бес лира болады. Картамен төлеуге бола ма? Рақмет, қайырлы күн!',
      az: 'Xoş gəlmisiniz! Bir kilo qırmızı alma, yarım kilo pomidor və iki çörək almaq istəyirəm. Hamısı cəmi yüz iyirmi beş lirə edir. Kartla ödəyə bilərəmmi? Təşəkkürlər, xoş günlər!',
      tr: 'Hoş geldiniz! Bir kilo kırmızı elma, yarım kilo domates ve iki ekmek almak istiyorum. Hepsi toplam yüz yirmi beş lira ediyor. Kartla ödeyebilir miyim? Teşekkürler, iyi günler!',
    },
  },

  // ---------- A2 ----------
  {
    id: 'aud-a2-1',
    titleUz: 'Kafeda va restoranda buyurtma (A2)',
    transcriptTr: 'Affedersiniz, başlangıç olarak bir mercimek çorbası alabilir miyim? Ana yemek olarak ızgara tavuk ve pilav istiyorum. Yemekten sonra da orta şekerli bir Türk kahvesi lütfen.',
    translationUz: 'Kechirasiz, boshlanishiga bir kosa yasmiq shoʻrva olsam boʻladimi? Asosiy taom sifatida gril tovuq va palov xohlayman. Ovqatdan keyin esa oʻrtacha shakarli turk qahvasi iltimos.',
    titles: {
      en: 'Ordering at a cafe and restaurant (A2)',
      ru: 'Заказ в кафе и ресторане (A2)',
      tg: 'Фармоиш дар қаҳвахона ва тарабхона (A2)',
      kaa: 'Kafe hám restoranda buyırtpa (A2)',
      kk: 'Дәмхана мен мейрамханада тапсырыс (A2)',
      az: 'Kafe və restoranda sifariş (A2)',
      tr: 'Kafe ve restoranda sipariş (A2)',
    },
    translations: {
      en: 'Excuse me, could I have a bowl of lentil soup as a starter? For the main course, I would like grilled chicken and rice. And after the meal, a medium-sweet Turkish coffee, please.',
      ru: 'Извините, можно мне чечевичный суп на закуску? В качестве основного блюда я хочу курицу-гриль и плов. А после еды, пожалуйста, турецкий кофе средней сладости.',
      tg: 'Бубахшед, барои оғоз як коса шӯрбои наск гирам мешавад? Барои таоми асосӣ мурғи грил ва палов мехоҳам. Баъд аз хӯрок як қаҳваи туркии миёнаширин, лутфан.',
      kaa: 'Keshirińiz, bastauına bir kese jasımıq sorpasın alsam bola ma? Negizgi taǵam retinde gril tauıq pen palau qalaymın. Tamaqtan keyin ortasha qanttı túrik kofesin ákelińizshi.',
      kk: 'Кешіріңіз, бастауына бір кесе жасымық сорпасын алсам бола ма? Негізгі тағам ретінде гриль тауық пен палау қалаймын. Тамақтан кейін орташа қантты түрік кофесін әкеліңізші.',
      az: 'Bağışlayın, başlanğıc olaraq bir kasa mərci şorbası ala bilərəmmi? Əsas yemək kimi qril toyuq və plov istəyirəm. Yeməkdən sonra isə orta şəkərli türk qəhvəsi, zəhmət olmasa.',
      tr: 'Affedersiniz, başlangıç olarak bir mercimek çorbası alabilir miyim? Ana yemek olarak ızgara tavuk ve pilav istiyorum. Yemekten sonra da orta şekerli bir Türk kahvesi lütfen.',
    },
  },
  {
    id: 'aud-a2-2',
    titleUz: 'Sapanchaga dam olish sayohati (A2)',
    transcriptTr: 'Geçen hafta sonu Sapanca’ya gittik. Göl kenarında uzun bir yürüyüş yaptık, temiz hava aldık ve bol bol fotoğraf çektik. Akşamüstü yağmur başladı ama manzara harikaydı.',
    translationUz: 'Oʻtgan dam olish kuni Sapanchaga bordik. Koʻl boʻyida uzoq sayr qildik, toza havo oldik va koʻplab suratga tushdik. Kechqurun yomgʻir boshlandi, ammo manzara ajoyib edi.',
    titles: {
      en: 'Weekend trip to Sapanca (A2)',
      ru: 'Поездка на выходные в Сапанджу (A2)',
      tg: 'Сафари истироҳатӣ ба Сапанҷа (A2)',
      kaa: 'Sapanchaǵa dem alıs sayaxatı (A2)',
      kk: 'Сапанжаға демалыс саяхаты (A2)',
      az: 'Sapancaya həftəsonu səyahəti (A2)',
      tr: 'Sapanca hafta sonu gezisi (A2)',
    },
    translations: {
      en: 'Last weekend we went to Sapanca. We took a long walk by the lake, breathed fresh air, and took lots of photos. In the evening it started raining, but the view was wonderful.',
      ru: 'На прошлых выходных мы ездили в Сапанджу. Мы долго гуляли у озера, дышали свежим воздухом и сделали много фотографий. Вечером пошёл дождь, но вид был потрясающим.',
      tg: 'Рӯзҳои истироҳати гузашта ба Сапанҷа рафтем. Дар канори кӯл сайри тӯлонӣ кардем, ҳавои тоза гирифтем ва аксҳои зиёд гирифтем. Бегоҳӣ борон сар шуд, аммо манзара аҷоиб буд.',
      kaa: 'Ótken demalıs kúni Sapanjaǵa bardıq. Kól jaǵasında uzaq seruendedik, taza aua jutıp, kóptegen suretke tústik. Keshke qaray jańbır bastaldı, biraq kórinis keremet boldı.',
      kk: 'Өткен демалыс күні Сапанжаға бардық. Көл жағасында ұзақ серуендедік, таза ауа жұтып, көптеген суретке түстік. Кешке қарай жаңбыр басталды, бірақ көрініс керемет болды.',
      az: 'Keçən həftəsonu Sapancaya getdik. Göl kənarında uzun gəzinti etdik, təmiz hava aldıq və çoxlu şəkil çəkdik. Axşamüstü yağış başladı, amma mənzərə möhtəşəm idi.',
      tr: 'Geçen hafta sonu Sapanca’ya gittik. Göl kenarında uzun bir yürüyüş yaptık, temiz hava aldık ve bol bol fotoğraf çektik. Akşamüstü yağmur başladı ama manzara harikaydı.',
    },
  },
  {
    id: 'aud-a2-3',
    titleUz: 'Shifokordan sogʻliq maslahatlari (A2)',
    transcriptTr: 'Sağlıklı kalmak için her gün en az iki litre su içmeli ve otuz dakika yürüyüş yapmalıyız. Özellikle kışın C vitamini bakımından zengin meyveler bağışıklığımızı güçlendirir.',
    translationUz: 'Sogʻlom qolish uchun har kuni kamida ikki litr suv ichish va oʻttiz daqiqa piyoda yurish kerak. Ayniqsa qishda C vitaminiga boy mevalar immunitetimizni mustahkamlaydi.',
    titles: {
      en: 'Health advice from a doctor (A2)',
      ru: 'Советы врача о здоровье (A2)',
      tg: 'Маслиҳатҳои саломатӣ аз духтур (A2)',
      kaa: 'Shıpakerden den sawlıq másláhátleri (A2)',
      kk: 'Дәрігерден денсаулық кеңестері (A2)',
      az: 'Həkimdən sağlamlıq məsləhətləri (A2)',
      tr: 'Doktordan sağlık tavsiyeleri (A2)',
    },
    translations: {
      en: 'To stay healthy, we should drink at least two liters of water and walk for thirty minutes every day. Especially in winter, fruits rich in vitamin C strengthen our immunity.',
      ru: 'Чтобы оставаться здоровыми, нужно каждый день пить не менее двух литров воды и гулять тридцать минут. Особенно зимой фрукты, богатые витамином C, укрепляют наш иммунитет.',
      tg: 'Барои солим мондан бояд ҳар рӯз ҳадди ақал ду литр об нӯшем ва сӣ дақиқа пиёда гардем. Хусусан дар зимистон меваҳои бой аз витамини C иммунитети моро мустаҳкам мекунанд.',
      kaa: 'Deni sau bolu úshin kún sayın kem degende eki litr su iship, otız minut jayau júru kerek. Ásirese qısta S dárumenine bay jemister immunitetimizdi nıǵaytadı.',
      kk: 'Дені сау болу үшін күн сайын кем дегенде екі литр су ішіп, отыз минут жаяу жүру керек. Әсіресе қыста С дәруменіне бай жемістер иммунитетімізді нығайтады.',
      az: 'Sağlam qalmaq üçün hər gün ən azı iki litr su içməli və otuz dəqiqə piyada gəzməliyik. Xüsusilə qışda C vitamini ilə zəngin meyvələr immunitetimizi gücləndirir.',
      tr: 'Sağlıklı kalmak için her gün en az iki litre su içmeli ve otuz dakika yürüyüş yapmalıyız. Özellikle kışın C vitamini bakımından zengin meyveler bağışıklığımızı güçlendirir.',
    },
  },
  {
    id: 'aud-a2-4',
    titleUz: 'Sultonahmetga yoʻl koʻrsatish (A2)',
    transcriptTr: 'Caddeye kadar düz yürüyün, ışıklardan sola dönün. Tramvay durağı karşınızda olacak. Bağcılar yönüne giden tramvaya binin ve dört durak sonra meydanda inin.',
    translationUz: 'Katta koʻchagacha toʻgʻri yuring, svetofordan chapga buriling. Tramvay bekati qarshingizda boʻladi. Bogʻjilar tomonga ketadigan tramvayga chiqing va toʻrt bekatdan keyin maydonda tushing.',
    titles: {
      en: 'Directions to Sultanahmet (A2)',
      ru: 'Как пройти к Султанахмету (A2)',
      tg: 'Нишон додани роҳ ба Султонаҳмад (A2)',
      kaa: 'Sultanahmetke jol kórsetiw (A2)',
      kk: 'Сұлтанахметке жол көрсету (A2)',
      az: 'Sultanəhmədə yol göstərmək (A2)',
      tr: 'Sultanahmet’e yol tarifi (A2)',
    },
    translations: {
      en: 'Walk straight to the main street and turn left at the traffic lights. The tram stop will be right in front of you. Take the tram heading toward Bağcılar and get off at the square four stops later.',
      ru: 'Идите прямо до главной улицы, на светофоре поверните налево. Трамвайная остановка будет прямо перед вами. Сядьте на трамвай в сторону Багджылар и выйдите на площади через четыре остановки.',
      tg: 'То кӯчаи калон рост равед, аз чароғаки роҳ ба чап гардед. Истгоҳи трамвай рӯ ба рӯи шумо хоҳад буд. Ба трамвайе, ки ба сӯи Боғҷилар меравад, савор шавед ва пас аз чор истгоҳ дар майдон фароед.',
      kaa: 'Úlken kóshege deyin tura júrińiz, baǵdarshamnan solǵa burılıńız. Tramvay ayaldaması qarsıńızda boladı. Baǵjılar baǵıtına baratın tramvayǵa minip, tórt ayaldamadan keyin alańda túsińiz.',
      kk: 'Үлкен көшеге дейін тура жүріңіз, бағдаршамнан солға бұрылыңыз. Трамвай аялдамасы қарсыңызда болады. Бағжылар бағытына баратын трамвайға мініп, төрт аялдамадан кейін алаңда түсіңіз.',
      az: 'Əsas küçəyə qədər düz gedin, işıqfordan sola dönün. Tramvay dayanacağı qarşınızda olacaq. Bağcılar istiqamətinə gedən tramvaya minin və dörd dayanacaqdan sonra meydanda düşün.',
      tr: 'Caddeye kadar düz yürüyün, ışıklardan sola dönün. Tramvay durağı karşınızda olacak. Bağcılar yönüne giden tramvaya binin ve dört durak sonra meydanda inin.',
    },
  },
  {
    id: 'aud-a2-5',
    titleUz: 'Kafeda buyurtma berish (A2)',
    transcriptTr: 'Affedersiniz, bir fincan Türk kahvesi ve bir bardak su alabilir miyim? Şekerli olmasın, orta olsun lütfen.',
    translationUz: 'Kechirasiz, bir finjon turk qahvasi va bir stakan suv olsam boʻladimi? Shakarli boʻlmasin, oʻrtacha boʻlsin iltimos.',
    titles: {
      en: 'Ordering at a cafe (A2)',
      ru: 'Заказ в кафе (A2)',
      tg: 'Фармоиш дар қаҳвахона (A2)',
      kaa: 'Kafede buyırtpa beriw (A2)',
      kk: 'Дәмханада тапсырыс беру (A2)',
      az: 'Kafedə sifariş vermək (A2)',
      tr: 'Kafede sipariş verme (A2)',
    },
    translations: {
      en: 'Excuse me, could I have a cup of Turkish coffee and a glass of water? Not too sweet, medium please.',
      ru: 'Извините, можно мне чашку турецкого кофе и стакан воды? Не сладкий, пожалуйста, средней сладости.',
      tg: 'Бубахшед, як пиёла қаҳваи туркӣ ва як стакан об гирам мешавад? Ширин набошад, миёна бошад, лутфан.',
      kaa: 'Keshirińiz, bir shını túrik kofesi men bir staqan su alsam bola ma? Qanttı bolmasın, ortasha bolsın, ótinemin.',
      kk: 'Кешіріңіз, бір шыны түрік кофесі мен бір стақан су алсам бола ма? Қантты болмасын, орташа болсын, өтінемін.',
      az: 'Bağışlayın, bir fincan türk qəhvəsi və bir stəkan su ala bilərəmmi? Şəkərli olmasın, orta olsun zəhmət olmasa.',
      tr: 'Affedersiniz, bir fincan Türk kahvesi ve bir bardak su alabilir miyim? Şekerli olmasın, orta olsun lütfen.',
    },
  },

  // ---------- B1 ----------
  {
    id: 'aud-b1-1',
    titleUz: 'Istanbul madaniyati va Boʻgʻoz (B1)',
    transcriptTr: 'İstanbul, iki kıtayı birbirine bağlayan eşsiz bir şehirdir. Boğaz’da vapurla yolculuk yaparken hem tarihi yalıları hem de modern gökdelenleri aynı anda hissedersiniz.',
    translationUz: 'Istanbul ikki qitʼani bir-biriga bogʻlaydigan betakror shahardir. Boʻgʻozda kema bilan sayohat qilar ekansiz, ham tarixiy qasrlarni, ham zamonaviy osmonoʻpar binolarni bir vaqtning oʻzida his qilasiz.',
    titles: {
      en: 'Istanbul culture and the Bosphorus (B1)',
      ru: 'Культура Стамбула и Босфор (B1)',
      tg: 'Фарҳанги Истанбул ва Босфор (B1)',
      kaa: 'Istanbul mádeniyatı hám Boǵaz (B1)',
      kk: 'Ыстамбұл мәдениеті және Босфор (B1)',
      az: 'İstanbul mədəniyyəti və Boğaz (B1)',
      tr: 'İstanbul kültürü ve Boğaz (B1)',
    },
    translations: {
      en: 'Istanbul is a unique city connecting two continents. While traveling by ferry on the Bosphorus, you feel both the historic waterside mansions and the modern skyscrapers at the same time.',
      ru: 'Стамбул — уникальный город, соединяющий два континента. Путешествуя на пароме по Босфору, вы одновременно ощущаете и исторические особняки, и современные небоскрёбы.',
      tg: 'Истанбул шаҳри беназирест, ки ду қитъаро ба ҳам мепайвандад. Ҳангоми сафар бо киштӣ дар Босфор ҳам қасрҳои таърихӣ ва ҳам биноҳои осмобӯси муосирро якҷоя эҳсос мекунед.',
      kaa: 'Ístambul — eki qurlıqtı bir-birimen baylanıstıratın qaytalanbas qala. Bosforda kememen sayaxat jasap otırıp, tarixi saraylardı da, zamanaui záulim ǵimarattardı da bir mezette sezinesiz.',
      kk: 'Ыстамбұл — екі құрлықты бір-бірімен байланыстыратын қайталанбас қала. Босфорда кемемен саяхат жасап отырып, тарихи сарайларды да, заманауи зәулім ғимараттарды да бір мезетте сезінесіз.',
      az: 'İstanbul iki qitəni bir-birinə bağlayan bənzərsiz bir şəhərdir. Boğazda bərə ilə səyahət edərkən həm tarixi yalıları, həm də müasir göydələnləri eyni anda hiss edirsiniz.',
      tr: 'İstanbul, iki kıtayı birbirine bağlayan eşsiz bir şehirdir. Boğaz’da vapurla yolculuk yaparken hem tarihi yalıları hem de modern gökdelenleri aynı anda hissedersiniz.',
    },
  },
  {
    id: 'aud-b1-2',
    titleUz: 'Ish suhbatiga tayyorgarlik (B1)',
    transcriptTr: 'Başarılı bir iş görüşmesi için şirket hakkında araştırma yapmak gerekir. Görüşme sırasında göz teması kurmak, dürüst cevaplar vermek ve akıllıca sorular sormak güven yaratır.',
    translationUz: 'Muvaffakiyatli ish suhbati uchun kompaniya haqida tadqiqot qilish kerak. Suhbat paytida koʻz aloqasi oʻrnatish, samimiy javob berish va oʻrinli savollar soʻrash ishonch uygʻotadi.',
    titles: {
      en: 'Preparing for a job interview (B1)',
      ru: 'Подготовка к собеседованию (B1)',
      tg: 'Омодагӣ ба мусоҳибаи корӣ (B1)',
      kaa: 'Jumıs sáwbetine tayarlıq (B1)',
      kk: 'Жұмыс сұхбатына дайындық (B1)',
      az: 'İş müsahibəsinə hazırlıq (B1)',
      tr: 'İş görüşmesine hazırlık (B1)',
    },
    translations: {
      en: 'For a successful job interview, you need to research the company. Maintaining eye contact, giving honest answers, and asking thoughtful questions during the interview builds trust.',
      ru: 'Для успешного собеседования необходимо изучить информацию о компании. Зрительный контакт, честные ответы и умные вопросы во время интервью вызывают доверие.',
      tg: 'Барои мусоҳибаи кории муваффақ зарур аст, ки дар бораи ширкат таҳқиқ кунед. Ҳангоми мусоҳиба нигоҳи чашм, ҷавобҳои самимона ва саволҳои оқилона эътимод ба вуҷуд меоранд.',
      kaa: 'Sátti jumıs suxbatı úshin kompaniya turalı zertteu júrgizu kerek. Suxbat kezinde kózben baylanıs ornatu, adal jauap beru jáne orındı suraqtar qoyu senimdilik oyatadı.',
      kk: 'Сәтті жұмыс сұхбаты үшін компания туралы зерттеу жүргізу керек. Сұхбат кезінде көзбен байланыс орнату, адал жауап беру және орынды сұрақтар қою сенімділік оятады.',
      az: 'Uğurlu iş müsahibəsi üçün şirkət haqqında araşdırma aparmaq lazımdır. Müsahibə zamanı göz təması qurmaq, dürüst cavablar vermək və ağıllı suallar vermək etimad yaradır.',
      tr: 'Başarılı bir iş görüşmesi için şirket hakkında araştırma yapmak gerekir. Görüşme sırasında göz teması kurmak, dürüst cevaplar vermek ve akıllıca sorular sormak güven yaratır.',
    },
  },
  {
    id: 'aud-b1-3',
    titleUz: 'Eski mahalla hayoti xotiralari (B1)',
    transcriptTr: 'Eskiden komşular akşamları kapı önünde toplanıp sohbet ederlerdi. Çocuklar tablet yerine sokakta saklambaç oynardı. Herkes birbirinin yardımına koşar, bayramlar çok sıcak geçerdi.',
    translationUz: 'Ilgari qoʻshnilar kechqurunlari eshik oldida yigʻilib suhbatlashishardi. Bolalar planshet oʻrniga koʻchada bekinmachoq oʻynashardi. Hamma bir-birining yordamiga shoshilar, bayramlar juda iliq oʻtardi.',
    titles: {
      en: 'Memories of old neighborhood life (B1)',
      ru: 'Воспоминания о старом районе (B1)',
      tg: 'Хотираҳои ҳаёти маҳаллаи кӯҳна (B1)',
      kaa: 'Eski máhálle turmısı estelikleri (B1)',
      kk: 'Ескі ауыл өмірінің естеліктері (B1)',
      az: 'Köhnə məhəllə həyatı xatirələri (B1)',
      tr: 'Eski mahalle hayatı anıları (B1)',
    },
    translations: {
      en: 'In the past, neighbors used to gather in front of their doors in the evenings and chat. Children played hide-and-seek in the street instead of using tablets. Everyone rushed to help one another, and holidays were very warm.',
      ru: 'Раньше соседи по вечерам собирались у дверей и беседовали. Дети вместо планшетов играли на улице в прятки. Все спешили помочь друг другу, а праздники проходили очень тепло.',
      tg: 'Пештар ҳамсоягон бегоҳиҳо дар пеши дар ҷамъ омада сӯҳбат мекарданд. Кӯдакон ба ҷои планшет дар кӯча пинҳоншавӣ бозӣ мекарданд. Ҳама ба кумаки якдигар мешитофтанд ва идҳо хеле гарм мегузаштанд.',
      kaa: 'Burın kórshiler keshkisin esik aldına jinalıp áńgimelesetin. Balalar planshet ornına kóshede tıǵılmaq oynaytın. Bári bir-birine kómektesuge asıǵıp, merekeler óte jılı ótetin.',
      kk: 'Бұрын көршілер кешкісін есік алдына жиналып әңгімелесетін. Балалар планшет орнына көшеде тығылмақ ойнайтын. Бәрі бір-біріне көмектесуге асығып, мерекелер өте жылы өтетін.',
      az: 'Əvvəllər qonşular axşamlar qapı ağzında yığışıb söhbət edərdilər. Uşaqlar planşet əvəzinə küçədə gizlənpaç oynayardılar. Hamı bir-birinin köməyinə qaçardı, bayramlar çox isti keçərdi.',
      tr: 'Eskiden komşular akşamları kapı önünde toplanıp sohbet ederlerdi. Çocuklar tablet yerine sokakta saklambaç oynardı. Herkes birbirinin yardımına koşar, bayramlar çok sıcak geçerdi.',
    },
  },
  {
    id: 'aud-b1-4',
    titleUz: 'Turk mehmondoʻstligi va iboralar (B1)',
    transcriptTr: 'Bir misafire “Hoş geldiniz, sefa getirdiniz” demek gönülden bir dostluk ifadesidir. “Elinize sağlık” ve “Kolay gelsin” gibi sıcak sözler toplumdaki saygı bağlarını güçlendirir.',
    translationUz: 'Mehmonga “Xush kelibsiz, safolar keltirdingiz” deyish chin dildan doʻstlik ifodasidir. “Qoʻlingiz dard koʻrmasin” va “Horma” kabi iliq soʻzlar jamiyatdagi hurmat rishtalarini mustahkamlaydi.',
    titles: {
      en: 'Turkish hospitality and expressions (B1)',
      ru: 'Турецкое гостеприимство и выражения (B1)',
      tg: 'Меҳмоннавозии туркӣ ва ибораҳо (B1)',
      kaa: 'Túrk miymandoslıǵı hám iboralar (B1)',
      kk: 'Түрік қонақжайлылығы және тіркестер (B1)',
      az: 'Türk qonaqpərvərliyi və ifadələr (B1)',
      tr: 'Türk misafirperverliği ve ifadeler (B1)',
    },
    translations: {
      en: 'Saying “Welcome, you bring joy” to a guest is a heartfelt expression of friendship. Warm phrases like “Bless your hands” and “May it go smoothly” strengthen the bonds of respect in society.',
      ru: 'Сказать гостю «Добро пожаловать, вы принесли радость» — искреннее выражение дружбы. Тёплые слова вроде «Здоровья вашим рукам» и «Бог в помощь» укрепляют взаимное уважение в обществе.',
      tg: 'Ба меҳмон гуфтани «Хуш омадед, сафо овардед» ифодаи самимии дӯстӣ аст. Суханони гарм ба мисли «Дастатон дард накунад» ва «Монандӣ набинед» риштаҳои эҳтиромро дар ҷомеа мустаҳкам мекунанд.',
      kaa: 'Qonaqqa «Qosh keldińiz, sau-sálemet keldińiz» deu — shın júrekten dostıq belgisi. «Qolıńız dert kórmesin» jáne «Sharshamańız» siyaqtı jılı sózder qoǵamdaǵı sıylastıqtı nıǵaytadı.',
      kk: 'Қонаққа «Қош келдіңіз, сау-сәлемет келдіңіз» деу — шын жүректен достық белгісі. «Қолыңыз дерт көрмесін» және «Шаршамаңыз» сияқты жылы сөздер қоғамдағы сыйластықты нығайтады.',
      az: 'Qonağa “Xoş gəldiniz, səfa gətirdiniz” demək səmimi dostluq ifadəsidir. “Əlinizə sağlıq” və “Yorulmayasınız” kimi isti sözlər cəmiyyətdəki hörmət bağlarını gücləndirir.',
      tr: 'Bir misafire “Hoş geldiniz, sefa getirdiniz” demek gönülden bir dostluk ifadesidir. “Elinize sağlık” ve “Kolay gelsin” gibi sıcak sözler toplumdaki saygı bağlarını güçlendirir.',
    },
  },

  // ---------- B2 ----------
  {
    id: 'aud-b2-1',
    titleUz: 'Ilmiy taqdimot kirish qismi (B2)',
    transcriptTr: 'Bugünkü sunumumuzda, yabancı dil öğreniminde düzenli tekrarın ve bağlam temelli eğitimin hafıza üzerindeki kalıcı etkilerini saha verileri ışığında ayrıntılı olarak inceleyeceğiz.',
    translationUz: 'Bugungi taqdimotimizda chet tilini oʻrganishda muntazam takrorlash va kontekstga asoslangan taʼlimning xotiraga uzoq muddatli taʼsirini amaliy maʼlumotlar asosida batafsil koʻrib chiqamiz.',
    titles: {
      en: 'Opening of an academic presentation (B2)',
      ru: 'Вступление к научной презентации (B2)',
      tg: 'Қисми муқаддимавии муаррифии илмӣ (B2)',
      kaa: 'Ilimiy taqdimattıń kirisiw bólimi (B2)',
      kk: 'Ғылыми таныстырылымның кіріспесі (B2)',
      az: 'Elmi təqdimatın giriş hissəsi (B2)',
      tr: 'Bilimsel sunum giriş bölümü (B2)',
    },
    translations: {
      en: 'In today’s presentation, we will examine in detail the lasting effects of regular repetition and context-based learning on memory in foreign language acquisition, in light of field data.',
      ru: 'В сегодняшней презентации мы подробно рассмотрим долгосрочное влияние регулярного повторения и контекстного обучения на память при изучении иностранных языков на основе полевых данных.',
      tg: 'Дар муаррифии имрӯза мо таъсири дарозмуддати такрори мунтазам ва омӯзиши бар контекст асосёфтаро ба хотира ҳангоми омӯхтани забони хориҷӣ дар асоси маълумоти амалӣ муфассал баррасӣ мекунем.',
      kaa: 'Búgingi tanıstırılımımızda shet tilin úyrenude turaqtı qaytalau men kontekstke negizdelgen oqıtudıń este saqtauǵa uzaq merzimdi áserin dalalıq derekter negizinde jan-jaqtı qarastıramız.',
      kk: 'Бүгінгі таныстырылымымызда шет тілін үйренуде тұрақты қайталау мен контекстке негізделген оқытудың есте сақтауға ұзақ мерзімді әсерін далалық деректер негізінде жан-жақты қарастырамыз.',
      az: 'Bugünkü təqdimatımızda xarici dil öyrənilməsində müntəzəm təkrarın və kontekst əsaslı təhsilin yaddaşa qalıcı təsirlərini sahə məlumatları işığında ətraflı araşdıracağıq.',
      tr: 'Bugünkü sunumumuzda, yabancı dil öğreniminde düzenli tekrarın ve bağlam temelli eğitimin hafıza üzerindeki kalıcı etkilerini saha verileri ışığında ayrıntılı olarak inceleyeceğiz.',
    },
  },
  {
    id: 'aud-b2-2',
    titleUz: 'Matbuot anjumani va taʼlim islohoti (B2)',
    transcriptTr: 'Bakanlık sözcüsü, yeni eğitim reformunun sonbaharda yürürlüğe gireceğini açıkladı. Kırsal bölgelerdeki okullara hızlı internet bağlanacağı ve öğretmenlere ücretsiz kurslar açılacağı vurgulandı.',
    translationUz: 'Vazirlik matbuot kotibi yangi taʼlim islohoti kuzda kuchga kirishini eʼlon qildi. Qishloq hududlaridagi maktablarga tezkor internet ulanishi va oʻqituvchilar uchun bepul kurslar ochilishi taʼkidlandi.',
    titles: {
      en: 'Press conference and education reform (B2)',
      ru: 'Пресс-конференция и реформа образования (B2)',
      tg: 'Нишасти матбуотӣ ва ислоҳоти маориф (B2)',
      kaa: 'Baspa sóz konferenciyası hám bilimlendiriw reforması (B2)',
      kk: 'Баспасөз конференциясы және білім реформасы (B2)',
      az: 'Mətbuat konfransı və təhsil islahatı (B2)',
      tr: 'Basın toplantısı ve eğitim reformu (B2)',
    },
    translations: {
      en: 'The ministry spokesperson announced that the new education reform will take effect in the autumn. It was emphasized that rural schools will receive high-speed internet and free courses will be launched for teachers.',
      ru: 'Представитель министерства объявил, что новая реформа образования вступит в силу осенью. Подчёркивалось, что к школам в сельских районах проведут быстрый интернет, а для учителей откроют бесплатные курсы.',
      tg: 'Сухангӯи вазорат эълон кард, ки ислоҳоти нави маориф дар тирамоҳ мавриди амал қарор мегирад. Таъкид гардид, ки ба мактабҳои деҳот интернети баландсуръат пайваст мешавад ва барои омӯзгорон курсҳои ройгон кушода мешаванд.',
      kaa: 'Ministrliktiń baspasóz xatshısı jańa bilim beru reforması kúzde kúshine enetinin jariyaladı. Auıldıq jerlerdegi mektepterge jıldam internet qosılıp, muǵalimderge tegin kurstar ashılatını atap ótildi.',
      kk: 'Министрліктің баспасөз хатшысы жаңа білім беру реформасы күзде күшіне енетінін жариялады. Ауылдық жерлердегі мектептерге жылдам интернет қосылып, мұғалімдерге тегін курстар ашылатыны атап өтілді.',
      az: 'Nazirlik sözçüsü yeni təhsil islahatının payızda qüvvəyə minəcəyini açıqladı. Kənd yerlərindəki məktəblərə sürətli internet çəkiləcəyi və müəllimlər üçün ödənişsiz kurslar açılacağı vurğulandı.',
      tr: 'Bakanlık sözcüsü, yeni eğitim reformunun sonbaharda yürürlüğe gireceğini açıkladı. Kırsal bölgelerdeki okullara hızlı internet bağlanacağı ve öğretmenlere ücretsiz kurslar açılacağı vurgulandı.',
    },
  },
  {
    id: 'aud-b2-3',
    titleUz: 'Media savodxonlik va ekologiya (B2)',
    transcriptTr: 'Dijital çağda bilgi kirliliği hızla yayılıyor; bu nedenle medya okuryazarlığı her vatandaş için temel bir beceri hâline geldi. Geleceğimiz, teknolojiyi ne kadar etik kullandığımıza bağlıdır.',
    translationUz: 'Raqamli asrda soxta axborot tez tarqalmoqda; shuning uchun media savodxonlik har bir fuqaro uchun asosiy koʻnikmaga aylandi. Kelajagimiz texnologiyadan qanchalik axloqli foydalanishimizga bogʻliq.',
    titles: {
      en: 'Media literacy and ecology (B2)',
      ru: 'Медиаграмотность и экология (B2)',
      tg: 'Саводи расонаӣ ва экология (B2)',
      kaa: 'Media sawatlılıq hám ekologiya (B2)',
      kk: 'Медиасауаттылық және экология (B2)',
      az: 'Media savadlılığı və ekologiya (B2)',
      tr: 'Medya okuryazarlığı ve ekoloji (B2)',
    },
    translations: {
      en: 'In the digital age, misinformation spreads rapidly; therefore, media literacy has become an essential skill for every citizen. Our future depends on how ethically we use technology.',
      ru: 'В цифровую эпоху дезинформация распространяется быстро; поэтому медиаграмотность стала базовым навыком для каждого гражданина. Наше будущее зависит от того, насколько этично мы используем технологии.',
      tg: 'Дар асри рақамӣ маълумоти бардурӯғ зуд паҳн мешавад; бинобар ин саводи расонаӣ барои ҳар як шаҳрванд ба маҳорати асосӣ табдил ёфтааст. Ояндаи мо аз он вобаста аст, ки технологияро то чӣ андоза боахлоқона истифода мебарем.',
      kaa: 'Cifrlıq dáuirde jalǵan aqparat tez taraluda; sondıqtan mediasauattılıq árbir azamat úshin negizgi daǵdıǵa aynaldı. Bolashaǵımız texnologiyanı qanshalıqtı ádepti paydalanatınımızǵa baylanıstı.',
      kk: 'Цифрлық дәуірде жалған ақпарат тез таралуда; сондықтан медиасауаттылық әрбір азамат үшін негізгі дағдыға айналды. Болашағымыз технологияны қаншалықты әдепті пайдаланатынымызға байланысты.',
      az: 'Rəqəmsal əsrdə informasiya çirkliliyi sürətlə yayılır; buna görə də media savadlılığı hər bir vətəndaş üçün əsas bacarığa çevrilib. Gələcəyimiz texnologiyadan nə qədər etik istifadə etməyimizdən asılıdır.',
      tr: 'Dijital çağda bilgi kirliliği hızla yayılıyor; bu nedenle medya okuryazarlığı her vatandaş için temel bir beceri hâline geldi. Geleceğimiz, teknolojiyi ne kadar etik kullandığımıza bağlıdır.',
    },
  },
  {
    id: 'aud-b2-4',
    titleUz: 'Gibrid ish modeli boʻyicha munozara (B2)',
    transcriptTr: 'Uzaktan çalışma zamandan tasarruf sağlasa da ekip içi dayanışma ofiste daha güçlüdür. Bu nedenle pek çok şirket, her iki yaklaşımın avantajlarını birleştiren hibrit modeli tercih etmektedir.',
    translationUz: 'Masofadan ishlash vaqtni tejasa-da, jamoa ichidagi birdamlik ofisda kuchliroqdir. Shu sababli koʻplab kompaniyalar ikkala yondashuvning ustunliklarini birlashtiruvchi gibrid modelni tanlamoqda.',
    titles: {
      en: 'Debate on the hybrid work model (B2)',
      ru: 'Дискуссия о гибридной работе (B2)',
      tg: 'Мубоҳиса дар бораи кори гибридӣ (B2)',
      kaa: 'Gibrid jumıs modeli boyınsha tartıs (B2)',
      kk: 'Гибридті жұмыс моделі туралы пікірталас (B2)',
      az: 'Hibrid iş modeli üzrə müzakirə (B2)',
      tr: 'Hibrit çalışma modeli tartışması (B2)',
    },
    translations: {
      en: 'Although remote work saves time, team solidarity is stronger in the office. For this reason, many companies prefer the hybrid model that combines the advantages of both approaches.',
      ru: 'Хотя удалённая работа экономит время, командная сплочённость в офисе сильнее. Поэтому многие компании выбирают гибридную модель, объединяющую преимущества обоих подходов.',
      tg: 'Ҳарчанд кори фосилавӣ вақтро сарфа мекунад, ҳамбастагии гурӯҳӣ дар офис қавитар аст. Аз ин рӯ, бисёр ширкатҳо модели гибридиро интихоб мекунанд, ки афзалиятҳои ҳарду равишро муттаҳид месозад.',
      kaa: 'Qashıqtan jumıs isteu uaqıttı únemdese de, ujım ishindegi ıntımaq keńsede kúshtirek boladı. Sondıqtan kóptegen kompaniyalar eki tásildiń artıqshılıqtarın biriktiretin gibridti modeldi tańdauda.',
      kk: 'Қашықтан жұмыс істеу уақытты үнемдесе де, ұжым ішіндегі ынтымақ кеңседе күштірек болады. Сондықтан көптеген компаниялар екі тәсілдің артықшылықтарын біріктіретін гибридті модельді таңдауда.',
      az: 'Uzaqdan iş vaxta qənaət etsə də, komanda daxili həmrəylik ofisdə daha güclüdür. Buna görə də bir çox şirkət hər iki yanaşmanın üstünlüklərini birləşdirən hibrid modelə üstünlük verir.',
      tr: 'Uzaktan çalışma zamandan tasarruf sağlasa da ekip içi dayanışma ofiste daha güçlüdür. Bu nedenle pek çok şirket, her iki yaklaşımın avantajlarını birleştiren hibrit modeli tercih etmektedir.',
    },
  },

  // ---------- C1 ----------
  {
    id: 'aud-c1-1',
    titleUz: 'Adabiy uslub va til boyligi (C1)',
    transcriptTr: 'Dil, yalnızca bir iletişim aracı değil; aynı zamanda bir milletin hafızasını, düşünce biçimini ve estetik anlayışını geleceğe taşıyan canlı bir hazinedir. Edebî üslupta sessizlik bile anlamlıdır.',
    translationUz: 'Til faqatgina aloqa vositasi emas; ayni paytda bir millatning xotirasini, tafakkur tarzini va estetik qarashlarini kelajakka olib oʻtuvchi jonli xazinadir. Adabiy uslubda sukut ham maʼnolidir.',
    titles: {
      en: 'Literary style and richness of language (C1)',
      ru: 'Литературный стиль и богатство языка (C1)',
      tg: 'Услуби адабӣ ва ғановати забон (C1)',
      kaa: 'Ádebiy stil hám til baylıǵı (C1)',
      kk: 'Әдеби стиль және тіл байлығы (C1)',
      az: 'Ədəbi üslub və dil zənginliyi (C1)',
      tr: 'Edebî üslup ve dil zenginliği (C1)',
    },
    translations: {
      en: 'Language is not merely a tool for communication; it is also a living treasure carrying a nation’s memory, way of thinking, and aesthetic vision into the future. In literary style, even silence is meaningful.',
      ru: 'Язык — это не просто средство общения; это также живое сокровище, несущее в будущее память нации, образ мыслей и эстетическое восприятие. В литературном стиле даже молчание наполнено смыслом.',
      tg: 'Забон танҳо воситаи муошират нест; ҳамзамон ганҷинаи зиндаест, ки хотира, тарзи тафаккур ва дидгоҳҳои эстетикии миллатро ба оянда мебарад. Дар услуби адабӣ ҳатто сукут маънодор аст.',
      kaa: 'Til tek qarım-qatınas quralı ǵana emes; sonımen birge bir ulttıń jadın, oylau júyesin jáne estetikalıq kózqarastarın bolashaqqa jetkizetin tiri qazına. Ádebi stilde únsizdik te maǵınalı.',
      kk: 'Тіл тек қарым-қатынас құралы ғана емес; сонымен бірге бір ұлттың жадын, ойлау жүйесін және эстетикалық көзқарастарын болашаққа жеткізетін тірі қазына. Әдеби стильде үнсіздік те мағыналы.',
      az: 'Dil yalnız bir ünsiyyət vasitəsi deyil; eyni zamanda bir millətin yaddaşını, düşüncə tərzini və estetik anlayışını gələcəyə daşıyan canlı xəzinədir. Ədəbi üslubda səssizlik belə mənalıdır.',
      tr: 'Dil, yalnızca bir iletişim aracı değil; aynı zamanda bir milletin hafızasını, düşünce biçimini ve estetik anlayışını geleceğe taşıyan canlı bir hazinedir. Edebî üslupta sessizlik bile anlamlıdır.',
    },
  },
  {
    id: 'aud-c1-2',
    titleUz: 'Notiqlik va taʼsirli pauza sanʼati (C1)',
    transcriptTr: 'Usta hatipler karmaşık verileri insan hikâyeleriyle harmanlar ve önemli fikirleri bilinçli duraklamalarla vurgularlar. İnsanlar çoğu zaman ne söylediğinizden çok, onlara ne hissettirdiğinizi hatırlar.',
    translationUz: 'Tajribali notiqlar murakkab maʼlumotlarni insoniy hikoyalar bilan uygʻunlashtirishadi va muhim fikrlarni ongli pauzalar bilan taʼkidlashadi. Odamlar koʻpincha nima deganingizdan koʻra, qanday tuygʻu ulashganingizni eslashadi.',
    titles: {
      en: 'Rhetoric and the art of the pause (C1)',
      ru: 'Ораторское искусство и сила паузы (C1)',
      tg: 'Суханварӣ ва санъати таваққуфи таъсирбахш (C1)',
      kaa: 'Sheshenlik hám tásirli pauza óneri (C1)',
      kk: 'Шешендік және әсерлі үзіліс өнері (C1)',
      az: 'Natiqlik və təsirli fasilə sənəti (C1)',
      tr: 'Hitabet ve etkili duraklama sanatı (C1)',
    },
    translations: {
      en: 'Master speakers blend complex data with human stories and emphasize key ideas through deliberate pauses. People often remember how you made them feel far more than what you said.',
      ru: 'Мастерские ораторы сочетают сложные данные с человеческими историями и подчёркивают важные мысли осознанными паузами. Люди чаще запоминают не то, что вы сказали, а то, какие чувства вы в них пробудили.',
      tg: 'Суханварони ботаҷриба маълумоти мураккабро бо ҳикояҳои инсонӣ меомезанд ва андешаҳои муҳимро бо таваққуфҳои огоҳона таъкид мекунанд. Одамон бештар на он чи гуфтед, балки чӣ эҳсосе бахшидедро дар хотир нигоҳ медоранд.',
      kaa: 'Tájiribeli sheshender kúrdeli derekterdi adami xikayalarmen úylestirip, mańızdı oylardı sanalı úzilistermen ereksheleydi. Adamdar kóbine ne aytqanıńızdan góri, qanday sezim sıylaǵanıńızdı este saqtaydı.',
      kk: 'Тәжірибелі шешендер күрделі деректерді адами хикаялармен үйлестіріп, маңызды ойларды саналы үзілістермен ерекшелейді. Адамдар көбіне не айтқаныңыздан гөрі, қандай сезім сыйлағаныңызды есте сақтайды.',
      az: 'Usta natiqlər mürəkkəb məlumatları insan hekayələri ilə qovuşdurur və vacib fikirləri şüurlu fasilələrlə vurğulayırlar. İnsanlar çox vaxt nə dediyinizdən çox, onlara nə hiss etdirdiyinizi xatırlayırlar.',
      tr: 'Usta hatipler karmaşık verileri insan hikâyeleriyle harmanlar ve önemli fikirleri bilinçli duraklamalarla vurgularlar. İnsanlar çoğu zaman ne söylediğinizden çok, onlara ne hissettirdiğinizi hatırlar.',
    },
  },
  {
    id: 'aud-c1-3',
    titleUz: 'Turk va oʻzbek tillari qiyosiy tahlili (C1)',
    transcriptTr: 'Türk ve Özbek dilleri aynı sondan eklemeli yapıya sahiptir; bu durum öğrenimi hızlandırır. Ancak anlam kaymaları ve “yalancı eşdeğer” kelimelere karşı bilinçli bir dikkat göstermek gerekir.',
    translationUz: 'Turk va oʻzbek tillari bir xil qoʻshimchali tuzilishga ega; bu holat oʻrganishni tezlashtiradi. Biroq maʼno siljishlari va “soxta doʻstlar” soʻzlariga nisbatan ongli eʼtibor qaratish zarur.',
    titles: {
      en: 'Comparative analysis of Turkish and Uzbek (C1)',
      ru: 'Сравнительный анализ турецкого и узбекского (C1)',
      tg: 'Таҳлили муқоисавии туркӣ ва ӯзбекӣ (C1)',
      kaa: 'Túrk hám ózbek tillerin salıstırmalı analizlew (C1)',
      kk: 'Түрік және өзбек тілдерін салыстырмалы талдау (C1)',
      az: 'Türk və özbək dillərinin müqayisəli təhlili (C1)',
      tr: 'Türkçe ve Özbekçenin karşılaştırmalı analizi (C1)',
    },
    translations: {
      en: 'Turkish and Uzbek share the same agglutinative structure, which speeds up learning. However, one must pay conscious attention to semantic shifts and “false friend” words.',
      ru: 'Турецкий и узбекский языки имеют одинаковую агглютинативную структуру, что ускоряет обучение. Однако необходимо сознательно обращать внимание на сдвиги значений и «ложных друзей переводчика».',
      tg: 'Забонҳои туркӣ ва ӯзбекӣ сохтори ягонаи пасвандии часпанда доранд; ин омӯзишро метезонад. Аммо ба тағйироти маъноӣ ва калимаҳои «дӯстони бардурӯғ» бояд диққати огоҳона дод.',
      kaa: 'Túrik jáne ózbek tilderi birdey jalǵamalı qurılımǵa ie; bul úyrenudi jıldamdatadı. Alayda maǵınalıq auıtqular men «jalǵan balama» sózderge sanalı túrde nazar audaru qajet.',
      kk: 'Түрік және өзбек тілдері бірдей жалғамалы құрылымға ие; бұл үйренуді жылдамдатады. Алайда мағыналық ауытқулар мен «жалған балама» сөздерге саналы түрде назар аудару қажет.',
      az: 'Türk və özbək dilləri eyni iltisaqi quruluşa malikdir; bu hal öyrənməni sürətləndirir. Lakin məna sürüşmələrinə və “yalançı ekvivalent” sözlərə qarşı şüurlu diqqət göstərmək lazımdır.',
      tr: 'Türk ve Özbek dilleri aynı sondan eklemeli yapıya sahiptir; bu durum öğrenimi hızlandırır. Ancak anlam kaymaları ve “yalancı eşdeğer” kelimelere karşı bilinçli bir dikkat göstermek gerekir.',
    },
  },
  {
    id: 'aud-c1-4',
    titleUz: 'Ipak yoʻli va umumiy tafakkur merosi (C1)',
    transcriptTr: 'İbn Sina’dan Mevlana’ya, Ali Kuşçu’dan Yunus Emre’ye kadar ortak coğrafyamızın düşünürleri insanlık tarihine derin izler bırakmıştır. Bu mirası korumak köklerimizden aldığımız ışıkla geleceği inşa etmektir.',
    translationUz: 'Ibn Sinodan Mavlonoga, Ali Qushchidan Yunus Emrogacha umumiy mintaqamiz mutafakkirlari insoniyat tarixida chuqur iz qoldirganlar. Bu merosni asrash ildizlarimizdan olgan nur bilan kelajakni bunyod etishdir.',
    titles: {
      en: 'The Silk Road and shared intellectual heritage (C1)',
      ru: 'Шёлковый путь и общее наследие мысли (C1)',
      tg: 'Роҳи абрешим ва мероси муштараки тафаккур (C1)',
      kaa: 'Jibek jolı hám ulıwma oylaw miyrası (C1)',
      kk: 'Жібек жолы және ортақ ойлау мұрасы (C1)',
      az: 'İpək yolu və ortaq təfəkkür irsi (C1)',
      tr: 'İpek Yolu ve ortak düşünce mirası (C1)',
    },
    translations: {
      en: 'From Ibn Sina to Rumi, from Ali Qushji to Yunus Emre, the thinkers of our shared region left deep marks on human history. Preserving this heritage means building the future with the light drawn from our roots.',
      ru: 'От Ибн Сины до Руми, от Али Кушчи до Юнуса Эмре — мыслители нашего общего региона оставили глубокий след в истории человечества. Сохранить это наследие — значит строить будущее со светом наших корней.',
      tg: 'Аз Ибни Сино то Мавлоно, аз Алӣ Қушчӣ то Юнус Эмре мутафаккирони минтақаи муштараки мо дар таърихи башарият осори амиқ гузоштаанд. Ҳифзи ин мерос бунёди оянда бо нури решаҳои мост.',
      kaa: 'Ibn Sinadan Máulanaǵa, Áli Qusshıdan Yunus Ámirege deyin ortaq óńirimizdiń oyshıldarı adamzat tarixında tereń iz qaldırdı. Bul muranı saqtau — tamırımızdan alǵan nurmen bolashaqtı quru.',
      kk: 'Ибн Синадан Мәуланаға, Әли Құсшыдан Юнус Әміреге дейін ортақ өңіріміздің ойшылдары адамзат тарихында терең із қалдырды. Бұл мұраны сақтау — тамырымыздан алған нұрмен болашақты құру.',
      az: 'İbn Sinadan Mövlanaya, Əli Quşçudan Yunus Əmrəyə qədər ortaq coğrafiyamızın mütəfəkkirləri bəşəriyyət tarixində dərin izlər buraxmışlar. Bu irsi qorumaq köklərimizdən aldığımız işıqla gələcəyi inşa etməkdir.',
      tr: 'İbn Sina’dan Mevlana’ya, Ali Kuşçu’dan Yunus Emre’ye kadar ortak coğrafyamızın düşünürleri insanlık tarihine derin izler bırakmıştır. Bu mirası korumak köklerimizden aldığımız ışıkla geleceği inşa etmektir.',
    },
  },
];

function normalizeKey(value?: string): string {
  if (!value) return '';
  return value
    .trim()
    .toLowerCase()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/[“”«»"]/g, '"')
    .replace(/\s+/g, ' ');
}

const BY_ID = new Map<string, AudioCatalogI18nEntry>();
const BY_TITLE = new Map<string, AudioCatalogI18nEntry>();
const BY_TRANSCRIPT = new Map<string, AudioCatalogI18nEntry>();
const BY_TRANSLATION = new Map<string, AudioCatalogI18nEntry>();

for (const entry of AUDIO_CATALOG_ENTRIES) {
  BY_ID.set(entry.id, entry);
  BY_TITLE.set(normalizeKey(entry.titleUz), entry);
  BY_TRANSCRIPT.set(normalizeKey(entry.transcriptTr), entry);
  BY_TRANSLATION.set(normalizeKey(entry.translationUz), entry);
}

function findEntry(params: {
  trackId?: string;
  titleUz?: string;
  transcriptTr?: string;
  translationUz?: string;
}): AudioCatalogI18nEntry | undefined {
  if (params.trackId) {
    const byId = BY_ID.get(params.trackId);
    if (byId) return byId;
  }
  if (params.transcriptTr) {
    const byTranscript = BY_TRANSCRIPT.get(normalizeKey(params.transcriptTr));
    if (byTranscript) return byTranscript;
  }
  if (params.titleUz) {
    const byTitle = BY_TITLE.get(normalizeKey(params.titleUz));
    if (byTitle) return byTitle;
  }
  if (params.translationUz) {
    const byTranslation = BY_TRANSLATION.get(normalizeKey(params.translationUz));
    if (byTranslation) return byTranslation;
  }
  return undefined;
}

export function getLocalizedAudioTitle(
  trackId: string,
  fallbackUz: string,
  lang: LanguageId,
  transcriptTr?: string,
  translationUz?: string
): string {
  if (lang === 'uz') return fallbackUz;
  const entry = findEntry({ trackId, titleUz: fallbackUz, transcriptTr, translationUz });
  return entry?.titles[lang] || fallbackUz;
}

export function getLocalizedAudioTranslation(
  trackId: string,
  fallbackUz: string,
  lang: LanguageId,
  transcriptTr?: string,
  titleUz?: string
): string {
  if (lang === 'uz') return fallbackUz;
  const entry = findEntry({ trackId, titleUz, transcriptTr, translationUz: fallbackUz });
  return entry?.translations[lang] || fallbackUz;
}

export function hasStaticAudioTranslation(
  track: { id: string; titleUz: string; transcriptTr: string; translationUz: string },
  lang: LanguageId
): boolean {
  if (lang === 'uz') return true;
  const entry = findEntry({
    trackId: track.id,
    titleUz: track.titleUz,
    transcriptTr: track.transcriptTr,
    translationUz: track.translationUz,
  });
  return Boolean(entry?.titles[lang] && entry?.translations[lang]);
}

export { AUDIO_CATALOG_ENTRIES };
