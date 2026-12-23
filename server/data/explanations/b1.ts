import type { LessonExplanationPack } from './a1-a2.ts';

export const EXPLANATIONS_B1: Record<string, LessonExplanationPack> = {
  'b1-01': {
    explanationUz: `### Majburiyat va maslahat mayli (Gereklilik Kipi: -malı / -meli)
Turk tilida **-malı / -meli** qoʻshimchasi oʻzbek tilidagi **"...ish kerak / lozim / shart / zarur"** ma'nolarini ifodalaydi. U **2 talik unli uygʻunligiga** boʻysunadi:
- Oxirgi unli **qalin** (**a, ı, o, u**) → **-malı**: *yap**malı***, *oku**malı***, *çalış**malı***, *konuş**malı***.
- Oxirgi unli **ingichka** (**e, i, ö, ü**) → **-meli**: *gel**meli***, *dinle**meli***, *gör**meli***, *düşün**meli***.

### Toʻliq tuslanish jadvali (Boʻlishli / Boʻlishsiz / Soʻroq)
| Shaxs | Boʻlishli (*çalışmak*) | Boʻlishsiz (*yapmamak*) | Soʻroq (*gitmek*) | Oʻtgan zamon ("kerak edi") |
|---|---|---|---|---|
| **ben** | çalış**malıyım** | yap**mamalıyım** | gitmeli **miyim**? | git**meliydim** |
| **sen** | çalış**malısın** | yap**mamalısın** | gitmeli **misin**? | git**meliydin** |
| **o** | çalış**malı** | yap**mamalı** | gitmeli **mi**? | git**meliydi** |
| **biz** | çalış**malıyız** | yap**mamalıyız** | gitmeli **miyiz**? | git**meliydik** |
| **siz** | çalış**malısınız** | yap**mamalısınız** | gitmeli **misiniz**? | git**meliydiniz** |
| **onlar** | çalış**malılar** | yap**mamalılar** | gitmeliler **mi**? | git**meliydiler** |

### 4 ta asosiy ma'nosi va vaziyatlari
1. **Maslahat berish:** *Her gün en az yirmi dakika pratik yap**malısın**.* (Har kuni kamida 20 daqiqa mashq qilishing kerak.)
2. **Qoida va axloqiy majburiyat:** *Trafik kurallarına uy**malıyız**.* (Yoʻl qoidalariga rioya qilishimiz shart.)
3. **Oʻtmishdagi afsus (-malıydım = "...ishim kerak edi"):** *Daha erken çık**malıydık**!* (Ertaroq chiqishimiz kerak edi!) *O sözü söyle**memeliydin**.* (U gapni aytmasliging kerak edi.)
4. **Kuchli taxmin ("boʻlsa kerak" — -mış olmalı):** *Uzun yol geldi, çok yorulmuş ol**malı**.* (Uzoq yoʻldan keldi, juda charchagan boʻlsa kerak.) *Telefonunu açmıyor, toplantıda ol**malı**.* (Telefonini koʻtarmayapti, majlisda boʻlsa kerak.)

### Majburiyatni ifodalashning 3 xil usuli (Farqlari bilan!)
| Tuzilma | Kuchlilik darajasi | Qolip | Misol |
|---|---|---|---|
| **-malı / -meli** | Maslahat, ichki zarurat, qoida | *fe'l + -malı + shaxs* | *Sınava iyi hazırlan**malıyım**.* |
| **-mak zorunda** | **Eng qat'iy** (tashqi bosim/qonun) | *fe'l-mak zorunda + shaxs* | *Pasaportumuzu göstermek **zorundayız**.* |
| **-mam gerek / lazım** | Kundalik, tabiiy ehtiyoj | *fe'l-ma + egalik + gerek/lazım* | *Şimdi git**mem lazım**.* (*Gerek* biroz rasmiyroq!) |

*(Boʻlishsiz farqi: **yapmamalıyım** = "qilmasligim kerak (taqiq/maslahat)"; **yapmak zorunda değilim** = "qilishga majbur emasman (ixtiyoriy!)". Bu ikki ma'no mutlaqo boshqa!)*

> Diqqat: **ben** va **biz** shaxslarida *-malı / -meli* dan keyin albatta **"y"** bogʻlovchi harfi qoʻshiladi: *yapmalı**y**ım*, *gitmeli**y**iz*. *-malım / -meliz* shakli **notoʻgʻri**. Shuningdek soʻroq yuklamasi **a/e** ga mos: *yapmalı **mıyım*** (*mı*), *gitmeli **miyim*** (*mi*).`,
    examples: [
      { tr: 'Sınavı başarıyla geçmek için düzenli tekrar yapmalısın.', uz: 'Imtihondan muvaffaqiyatli oʻtish uchun muntazam takrorlashing kerak.', noteUz: 'Maslahat: yap + malı + sın' },
      { tr: 'Kütüphanede yüksek sesle konuşmamalıyız.', uz: 'Kutubxonada baland ovozda gapirmasligimiz kerak.', noteUz: 'Boʻlishsiz: konuş + ma + malı + y + ız' },
      { tr: 'Saat oldukça geç oldu, artık eve varmış olmalı.', uz: 'Soat ancha kech boʻldi, endi uyga yetib borgan boʻlsa kerak.', noteUz: 'Kuchli taxmin: -mış olmalı' },
      { tr: 'Uçak kalkmadan iki saat önce havaalanında olmak zorundayım.', uz: 'Samolyot uchishidan ikki soat oldin aeroportda boʻlishga majburman.', noteUz: 'Qatʼiy tashqi majburiyat: -mak zorunda' },
      { tr: 'Bu belgeyi yarına kadar imzalayıp göndermem lazım.', uz: 'Bu hujjatni ertagacha imzolab yuborishim kerak.', noteUz: 'Kundalik "lazım" qolipi: gönder + me + m lazım' },
      { tr: 'Bana o konuda daha önce haber vermeliydin!', uz: 'Menga bu masala haqida oldinroq xabar berishing kerak edi!', noteUz: 'Oʻtgan majburiyat/afsus: ver + meli + y + din' },
      { tr: 'Yarın toplantıya katılmak zorunda değilsin, uzaktan bağlanabilirsin.', uz: 'Ertaga majlisda qatnashishga majbur emassan, masofadan ulanishing mumkin.', noteUz: 'zorunda değil = majbur emas (taqiq emas!)' },
      { tr: 'Çocuklar bu soğuk havada ince giyinmemeliler.', uz: 'Bolalar bu sovuq havoda yupqa kiyinmasliklari kerak.', noteUz: 'onlar boʻlishsiz: giyin + me + meli + ler' },
      { tr: 'Sunumda hangi grafiklere yer vermeliyim?', uz: 'Taqdimotda qaysi grafiklarga oʻrin berishim kerak?', noteUz: 'Soʻroq: ver + meli + y + im' },
      { tr: 'Raporu teslim etmeden önce tüm rakamları kontrol etmemiz gerekiyor.', uz: 'Hisobotni topshirishdan oldin barcha raqamlarni tekshirishimiz zarur.', noteUz: 'Rasmiy ehtiyoj: et + me + miz gerekiyor' },
    ],
  },

  'b1-02': {
    explanationUz: `### Shart mayli (Şart Kipi: -sa / -se) va Ehtimoliy shart (-arsa / -erse)
Turk tilida shart gaplar **eğer** (agar) soʻzi bilan yoki usiz tuziladi — asosiy yuk **fe'l qoʻshimchasida** boʻladi. Ikki asosiy shakl mavjud:

1. **Real shart (zamon + -(y)sa / -(y)se):** kelajakda yoki hozirda amalga oshishi mumkin boʻlgan shart. Eng koʻp **keng zamon + -sa/-se** ishlatiladi:
   - *Vaktim **olursa**, sana uğrarım.* (Vaqtim boʻlsa, senikiga kirib oʻtaman.)
   - *Yağmur **yağarsa**, evde kalırız.* (Yomgʻir yogʻsa, uyda qolamiz.)
   - *Şimdi **çıkıyorsan**, beni bekle.* (Hozir chiqayotgan boʻlsang, meni kut.)
   - *Ödevini **bitirdiysen**, oyun oynayabilirsin.* (Vazifangni tugatgan boʻlsang, oʻynashing mumkin.)
2. **Sof shart / istak / maslahat (fe'l + -sa / -se + shaxs):**
   - *Çok **çalışsan**, başarırsın.* (Koʻp oʻqisang, erishasan.)
   - *Biraz **dinlensen** iyi olur.* (Biroz dam olsang, yaxshi boʻladi.)

### Toʻliq tuslanish jadvali
| Shaxs | Sof shart (*bilmek*) | Real shart (*gelmek* + geniş) | Ot gapda (*hasta*) | Boʻlishsiz (*yapmamak*) |
|---|---|---|---|---|
| **ben** | bil**sem** | gelir**sem** | hasta**ysam** | yapmaz**sam** |
| **sen** | bil**sen** | gelir**sen** | hasta**ysan** | yapmaz**san** |
| **o** | bil**se** | gelir**se** | hasta**ysa** | yapmaz**sa** |
| **biz** | bil**sek** | gelir**sek** | hasta**ysak** | yapmaz**sak** |
| **siz** | bil**seniz** | gelir**seniz** | hasta**ysanız** | yapmaz**sanız** |
| **onlar** | bil**seler** | gelir**lerse** | hasta**ysalar** | yapmaz**larsa** |

*(Ot gapning boʻlishsizi: *hazır **değilsen*** — tayyor boʻlmasang; *evde **yoksa*** — uyda boʻlmasa; *vaktin **varsa*** — vaqting boʻlsa.)*

### "Keşke" bilan istak va orzu
- **Hozirgi / kelajak orzu:** *Keşke Türkçe çok akıcı konuş**sam**.* (Qaniydi turkcha juda ravon gapirsam.)
- **Oʻtgan afsus (B2 da chuqurlashtiriladi):** *Keşke daha erken başla**saydım**.* (Qaniydi ertaroq boshlaganimda edi.)

### Soʻroq soʻzlar + "-sa/-se" (Nozik idiomatik qolip!)
- **Ne yapsam?** — Nima qilsam ekan? (ikkilanish!)
- **Nereye gitsek?** — Qayerga borsak ekan?
- **Kimi arasam?** — Kimga qoʻngʻiroq qilsam ekan?
- **Madem (ki) ...:** *Madem geldin, biraz otur.* (Modomiki kelgan ekansan, biroz oʻtir.)

### "Eğer" majburiymi?
**Eğer** soʻzi gap boshida urgʻu beradi, lekin majburiy emas:
- *Eğer hava güzel olursa gideriz.* ✅
- *Hava güzel olursa gideriz.* ✅ (tabiiy kundalik nutqda **eğer** koʻpincha tushiriladi!)

> Diqqat: **biz** shaxsida shart mayli har doim **-k** bilan tugaydi: *gider**sek***, *bil**sek***, *çalışır**sak*** (*gidersez* ❌). Shuningdek *"onlar"* da *-lerse* tartibiga e'tibor bering: *gelir**lerse*** (*gelirseler* kamroq uchraydi).

> Amaliy mashq: *Otobüs___ kaçırır___ taksi tut___.* → Javob: *Otobüsü kaçırır**sak** taksi tut**arız**.*`,
    examples: [
      { tr: 'Eğer bu projeyi zamanında bitirirsek, ikramiye alacağız.', uz: 'Agar bu loyihani oʻz vaqtida tugatsak, mukofot olamiz.', noteUz: 'Real shart: bitir + ir + se + k' },
      { tr: 'Hava güzel olursa hafta sonu sahile pikniğe gideriz.', uz: 'Havo yaxshi boʻlsa, dam olish kuni sohilga sayrga boramiz.', noteUz: '"Eğer" tushirib qoldirilgan tabiiy shakl' },
      { tr: 'İstersen bu zor konuyu birlikte tekrar edelim.', uz: 'Xohlasang, bu qiyin mavzuni birga takrorlaylik.', noteUz: 'Shart (keng zamon) + istak mayli' },
      { tr: 'Keşke İstanbul’da birkaç gün daha kalabilsem!', uz: 'Qaniydi Istanbulda yana bir necha kun qola olsam!', noteUz: 'Orzu ifodasi: keşke + -abilsem' },
      { tr: 'Hasta değilsen yarınki toplantıya mutlaka katıl.', uz: 'Kasal boʻlmasang, ertangi majlisda albatta qatnash.', noteUz: 'Ot gap boʻlishsiz sharti: değil + se + n' },
      { tr: 'Yarın vaktin varsa sana yeni kafeyi göstereyim.', uz: 'Ertaga vaqting boʻlsa, senga yangi kafeni koʻrsatay.', noteUz: 'var + sa (ot gap sharti)' },
      { tr: 'Çok yorulduysanız biraz mola verip kahve içelim.', uz: 'Juda charchagan boʻlsangiz, biroz tanaffus qilib qahva ichaylik.', noteUz: 'Oʻtgan zamon + shart: yorul + du + y + sanız' },
      { tr: 'Bu hafta sonu nereye gitsek acaba? Kapadokya nasıl fikir?', uz: 'Bu dam olish kuni qayerga borsak ekan? Kappadokiya qanday fikr?', noteUz: 'Ikkilanish/maslahat: nereye git + se + k?' },
      { tr: 'Yağmur yağmazsa akşam parka yürüyüşe çıkacağız.', uz: 'Yomgʻir yogʻmasa, kechqurun bogʻga sayrga chiqamiz.', noteUz: 'Boʻlishsiz real shart: yağ + maz + sa' },
      { tr: 'Madem erken bitirdin, bana da biraz yardım eder misin?', uz: 'Modomiki erta tugatgan ekansan, menga ham biroz yordam berasanmi?', noteUz: 'madem + oʻtgan zamon (kontekstual shart)' },
    ],
  },

  'b1-03': {
    explanationUz: `### Ravishdoshlar (Zarf-Fiiller) — fikrni silliq va tabiiy bogʻlash
A1–A2 darajada biz ikkita alohida qisqa gap tuzar edik (*"Müzik dinledi. Ders çalıştı."*). B1 darajada esa **ravishdoshlar** yordamida ularni bitta chiroyli, ravon jumlaga birlashtiramiz: *"Müzik dinle**yerek** ders çalıştı."*

### Eng muhim 5 ta ravishdosh jadvali
| Qoʻshimcha | Vazifasi / Ma'nosi | Unli uygʻunligi | Misol | Oʻzbekcha |
|---|---|---|---|---|
| **-(y)arak / -(y)erek** | **Usul / vosita / birga** | 2 talik | *Gülümse**yerek** içeri girdi.* | Tabassum qilgan holda kirdi. |
| **-(y)ınca / -(y)ince / -(y)unca / -(y)ünce** | **Darhol ketma-ketlik** | 4 talik | *Eve var**ınca** beni ara.* | Uyga yetishing bilan qoʻngʻiroq qil. |
| **-madan / -meden** | **Bajarmasdan / oldin** | 2 talik | *Düşün**meden** karar verme.* | Oʻylamasdan qaror qilma. |
| **-(y)ıp / -(y)ip / -(y)up / -(y)üp** | **Bir xil zamondagi ketma-ket ish** | 4 talik | *Kapıyı aç**ıp** içeri girdi.* | Eshikni ochib ichkariga kirdi. |
| **-a ... -a / -e ... -e** | **Takrorlanuvchi usul** | 2 talik | *Koş**a** koş**a** geldi.* | Yugura-yugura keldi. |

### Nozik farqlar — qaysi birini qachon tanlaymiz?
1. **-(y)arak vs -(y)ıp:**
   - **-(y)arak** — asosiy ish **qanday usulda / qaysi vosita bilan** bajarilganini bildiradi (*Kitap **okuyarak** Türkçe öğrendim.* — kitob oʻqish orqali oʻrgandim).
   - **-(y)ıp** — bir ish **tugab, ortidan ikkinchisi** boshlanganini bildiradi (*Markete **gidip** ekmek aldım.* — doʻkonga borib, keyin non oldim).
   - *(Muhim: **-(y)ıp** da birinchi fe'lga zamon/shaxs qoʻshilmaydi! *Gidipim aldım* ❌ → **Gidip aldım** ✅.)*
2. **-(y)ınca ("...gach / ...ishi bilan"):**
   - *Haberi duy**unca** çok sevindik.* (Xabarni eshitishimiz bilan juda quvondik.)
   - *Hava kararı**nca** eve döndük.* (Qorongʻi tushgach uyga qaytdik — ikkita **boshqa-boshqa ega** ham boʻlishi mumkin!)
3. **-madan / -meden ning 2 ta ma'nosi:**
   - Harakatni bajarmay: *Kahvaltı yap**madan** çıktım.* (Nonushta qilmasdan chiqdim.)
   - "Oldin" (*-madan önce*): *Uyu**madan** (önce) dişlerimi fırçalarım.* (Uxlashdan oldin tishimni yuvaman.)
4. **"-a ... -a" juft ravishdoshi:**
   - *Ağla**ya** ağla**ya** anlattı.* (Yigʻlab-yigʻlab aytib berdi.)
   - *Güle güle!* ("Kula-kula / xursandchilik bilan boring!") — aynan shu grammatik qolip!

### Bogʻlovchi "y" va undosh yumshashi
Unli bilan tugagan fe'llarda **"y"** qoʻshiladi: *oku**y**arak*, *izle**y**ince*, *hazırla**y**ıp*, *bekle**y**e bekle**y**e*.
**gitmek / etmek** fe'llari bu yerda ham yumshaydi: *gi**d**ip*, *gi**d**erek*, *gi**d**ince*, *yardım e**d**erek*.

> Diqqat: **-(y)ıp** da **boʻlishsiz** ma'no uchun *-mayıp/-meyip* oʻrniga koʻpincha **-madan/-meden** ishlatiladi: *"Kahvaltı yapmayıp gittim"* ❌ (tabiiy emas) → **"Kahvaltı yapmadan gittim."** ✅.`,
    examples: [
      { tr: 'Her gün kitap okuyarak ve dinleyerek kelime hazinemi geliştirdim.', uz: 'Har kuni kitob oʻqib va tinglab soʻz boyligimni oshirdim.', noteUz: 'Usul/vosita: oku + y + arak, dinle + y + erek' },
      { tr: 'Haberi duyunca hemen havaalanına koştu.', uz: 'Xabarni eshitishi bilan darhol aeroportga yugurdi.', noteUz: 'Darhol ketma-ketlik: duy + unca (4 talik unli)' },
      { tr: 'Metni iyice okumadan soruları cevaplama.', uz: 'Matnni yaxshilab oʻqimasdan savollarga javob berma.', noteUz: 'Bajarmasdan: oku + madan' },
      { tr: 'Bavulunu hazırlayıp kapıdan dışarı çıktı.', uz: 'Chamadonini tayyorlab eshikdan tashqariga chiqdi.', noteUz: 'Ketma-ket harakat: hazırla + y + ıp' },
      { tr: 'Çocuk annesine bakarak neşeyle gülümsedi.', uz: 'Bola onasiga qarab quvonch bilan tabassum qildi.', noteUz: 'Bir vaqtdagi holat: bak + arak' },
      { tr: 'Eve gidip biraz dinleneceğim, sonra seni arayacağım.', uz: 'Uyga borib biroz dam olaman, keyin senga qoʻngʻiroq qilaman.', noteUz: 'git- → gid- yumshashi + -ip' },
      { tr: 'Yağmur durunca hep birlikte dışarı yürüyüşe çıktık.', uz: 'Yomgʻir toʻxtagach hammamiz tashqariga sayrga chiqdik.', noteUz: 'Ikki xil ega: "yağmur" va "biz" (-unca)' },
      { tr: 'Öğrenciler sınav salonuna konuşa konuşa girdiler.', uz: 'Talabalar imtihon zaliga gaplashib-gaplashib kirishdi.', noteUz: 'Takroriy usul: konuşa konuşa' },
      { tr: 'Hiç durmadan üç saat boyunca sunum üzerinde çalıştık.', uz: 'Hech toʻxtamasdan uch soat davomida taqdimot ustida ishladik.', noteUz: 'hiç + -madan = mutlaqo ...masdan' },
      { tr: 'Otobüsten inip sağa dönünce kütüphaneyi göreceksiniz.', uz: 'Avtobusdan tushib oʻngga burilishingiz bilan kutubxonani koʻrasiz.', noteUz: 'İki ravishdosh bir gapda: -ip + -ünce' },
    ],
  },

  'b1-04': {
    explanationUz: `### Sifatdoshlar (Sıfat-Fiiller) — oʻzbekcha "-gan" ning 2 xil turkcha tarjimasi!
Turk tilida inglizcha *who / which / that* kabi bogʻlovchi olmoshlar **yoʻq**. Ularning vazifasini **sifatdoshlar** bajaradi va aniqlanayotgan otdan **har doim oldin** keladi.

**Oʻzbek oʻquvchilari uchun eng muhim kashfiyot:** Oʻzbek tilida bitta **"-gan"** (*kelgan, oʻqigan, koʻrgan*) ishlatiladi. Turk tilida esa **"kim harakatni bajargan?"** degan savolga qarab **2 ta butunlay boshqa** qoʻshimcha tanlanadi!

### 1. Subyekt sifatdoshi: -(y)an / -(y)en
Agar ot harakatni **oʻzi bajarayotgan** boʻlsa (EGA = OT):
- *Türkçe **konuşan** öğrenci* — Turkcha **gapiradigan / gapirayotgan** talaba (talaba oʻzi gapiradi!).
- *Parkta **oturan** kadın* — Bogʻda **oʻtirgan** ayol.
- *Beni **arayan** arkadaşım* — Menga **qoʻngʻiroq qilgan** doʻstim.
- *Dün **gelen** misafirler* — Kecha **kelgan** mehmonlar.
- *İki kıtayı **birleştiren** şehir* — Ikki qit'ani **birlashtiruvchi** shahar.
- *Boʻlishsiz:* *Ödevini **yapmayan** öğrenci* — Vazifasini **bajarmagan** talaba.

### 2. Obyekt sifatdoshi: -dık / -dik / -duk / -dük (+ egalik!)
Agar ot harakatga **uchrayotgan obyekt** boʻlsa (EGA ≠ OT; harakatni *men, sen, u, biz, siz, ular* bajargan boʻlsa):
**Formula:** **fe'l + -dık/-dik/-duk/-dük/-tık/-tik/-tuk/-tük + egalik (k → ğ yumshashi!)**

| Shaxs | *okumak* (oʻqigan...) | *sevmek* (sevgan...) | *yapmak* (qilgan — Fıstıkçı Şahap!) |
|---|---|---|---|
| **benim** | oku**duğum** kitap | sev**diğim** şehir | yap**tığım** yemek |
| **senin** | oku**duğun** kitap | sev**diğin** şehir | yap**tığın** yemek |
| **onun** | oku**duğu** kitap | sev**diği** şehir | yap**tığı** yemek |
| **bizim** | oku**duğumuz** kitap | sev**diğimiz** şehir | yap**tığımız** yemek |
| **sizin** | oku**duğunuz** kitap | sev**diğiniz** şehir | yap**tığınız** yemek |
| **onların** | oku**dukları** kitap | sev**dikleri** şehir | yap**tıkları** yemek |

### 3. Kelajak sifatdoshi (obyekt): -(y)acak / -(y)ecek (+ egalik!)
- *Yarın **okuyacağım** kitap* — Ertaga **oʻqiydigan** kitobim.
- *Haftaya **gideceğimiz** şehir* — Kelasi hafta **boradigan** shahrimiz.
- *Sizlere **anlatacağım** konu* — Sizlarga **tushuntiradigan** mavzum.

### 4. Subyekt vs Obyekt — 100% tushunish uchun juftliklar!
| Subyekt (**-(y)an / -(y)en**) | Obyekt (**-dık + egalik**) |
|---|---|
| *Beni **arayan** arkadaş* (menga qoʻngʻiroq qilgan doʻst) | *Benim **aradığım** arkadaş* (men qidirayotgan/chaqirgan doʻst) |
| *Bu kitabı **yazan** yazar* (kitobni yozgan yozuvchi) | *Bu yazarın **yazdığı** kitap* (yozuvchi yozgan kitob) |
| *İngilizce **bilen** aday* (inglizcha biladigan nomzod) | *Adayın **bildiği** diller* (nomzod biladigan tillar) |
| *O filmi **izleyen** insanlar* (filmni koʻrgan odamlar) | *İnsanların **izlediği** film* (odamlar koʻrgan film) |

### Otsiz sifatdosh (Ot vazifasida ishlatilishi)
Ba'zan sifatdoshdan keyin ot tushib qoladi va qoʻshimcha oʻsha otning kelishigini oladi:
- *Beni **arayan**lar oldu mu?* (Menga qoʻngʻiroq qilgan**lar** boʻldimi?)
- *Söyledi**ğin**i tam anlamadım.* (Aytganing**ni** toʻliq tushunmadim.)

> Diqqat: **-(y)an** da **hech qachon egalik qoʻshimchasi** qoʻyilmaydi! *"Oturduğum yer"* ✅ (men oʻtirgan joy); *"Oturanım"* ❌. Shuningdek **-dık** da **onlar** shaxsidan tashqari barcha shaxslarda **k → ğ** yumshashi yuz beradi (*okuduğu*, *okudukları*).`,
    examples: [
      { tr: 'İki kıtayı birbirine bağlayan şehir İstanbul’dur.', uz: 'Ikki qitʼani bir-biriga bogʻlaydigan shahar Istanbuldir.', noteUz: 'Subyekt sifatdoshi: bağla + y + an' },
      { tr: 'Dün akşam izlediğim film gerçekten çok etkileyiciydi.', uz: 'Kecha kechqurun koʻrgan filmim chindan ham juda taʼsirli edi.', noteUz: 'Obyekt sifatdoshi: izle + diğ + im (k → ğ)' },
      { tr: 'Sana tavsiye ettiğim kitabı kütüphanede bulabildin mi?', uz: 'Senga tavsiya qilgan kitobimni kutubxonada topa oldingmi?', noteUz: 'Fıstıkçı Şahap + yumshash: et + tiğ + im' },
      { tr: 'Gelecek ay taşınacağımız ev denize oldukça yakın.', uz: 'Kelasi oy koʻchadigan uyimiz dengizga ancha yaqin.', noteUz: 'Kelajak obyekt: taşın + acağ + ımız' },
      { tr: 'Toplantıya katılan herkes raporunu zamanında teslim etti.', uz: 'Majlisda qatnashgan har bir kishi hisobotini vaqtida topshirdi.', noteUz: 'Subyekt: katıl + an' },
      { tr: 'Beni dün arayan kişi eski sınıf arkadaşımmış.', uz: 'Kecha menga qoʻngʻiroq qilgan kishi eski sinfdoshim ekan.', noteUz: 'Subyekt: ara + y + an (doʻst qoʻngʻiroq qildi)' },
      { tr: 'Söylediğiniz her şeyi dikkatle not aldım.', uz: 'Aytgan hamma narsangizni diqqat bilan qayd qildim.', noteUz: 'söyle + diğ + iniz' },
      { tr: 'Türkçeyi iyi bilmeyen adaylar mülakatta zorlandı.', uz: 'Turk tilini yaxshi bilmaydigan nomzodlar suhbatda qiynaldi.', noteUz: 'Boʻlishsiz subyekt: bil + me + y + en' },
      { tr: 'Annemin yaptığı böreğin tadı hâlâ aklımda.', uz: 'Onam pishirgan boʻrekning taʼmi hali ham yodimda.', noteUz: 'Qaratqich + obyekt: yap + tığ + ı' },
      { tr: 'Bugün görüşeceğimiz müşteri yarım saat gecikecekmiş.', uz: 'Bugun koʻrishadigan mijozimiz yarim soat kechikar ekan.', noteUz: 'Kelajak obyekt: görüş + eceğ + imiz' },
    ],
  },

  'b1-05': {
    explanationUz: `### Mantiqiy bogʻlovchilar tizimi (Bağlaçlar)
B1 darajada fikrni uzuq-yuluq qisqa gaplarda emas, **sabab → natija → qarama-qarshilik → qoʻshimcha → taqqoslash** mantiqiy zanjirida bogʻlash ravonlikning kalitidir.

| Vazifa | Turkcha bogʻlovchilar | Oʻzbekcha | Toʻliq misol |
|---|---|---|---|
| **Sabab** | **çünkü**, **zira** (rasmiy), **-dığı için** | chunki, negaki, ...gani uchun | *Gelmedim, **çünkü** hastaydım.* |
| **Natija** | **bu yüzden**, **bu nedenle**, **dolayısıyla**, **sonuç olarak**, **o hâlde** | shuning uchun, shu sababli, natijada, u holda | *Çok çalıştı, **bu yüzden** kazandı.* |
| **Qarama-qarshilik** | **ama**, **fakat**, **ancak**, **lakin**, **yine de**, **buna rağmen** | ammo, biroq, lekin, shunday boʻlsa ham | *Zordu **ancak** başardık.* |
| **Qoʻshimcha** | **ayrıca**, **üstelik**, **bunun yanı sıra**, **hatta**, **hem ... hem (de)** | bundan tashqari, ustiga-ustak, hatto | *Uygun, **ayrıca** çok kaliteli.* |
| **Taqqoslash** | **oysa**, **halbuki**, **ise** | holbuki, esa | *Ben erken geldim, **oysa** o hâlâ yok.* |
| **Tanlov** | **veya**, **ya da**, **ya ... ya (da)**, **ne ... ne (de)** | yoki, yo ... yo, na ... na | ***Ne** aradı **ne** mesaj attı.* |

### "Çünkü" vs "-dığı için" — soʻz tartibi farqi!
- **Çünkü** — asosiy gapdan **keyin** keladi (natija → sabab):
  *Dışarı çıkmadım, **çünkü** yağmur yağıyor.* (Tashqariga chiqmadim, chunki yomgʻir yogʻyapti.)
- **-dığı için** — asosiy gapdan **oldin** keladi (sabab → natija):
  *Yağmur yağ**dığı için** dışarı çıkmadım.* (Yomgʻir yogʻgani uchun tashqariga chiqmadim.)

### Koʻp ma'noli muhim bogʻlovchilar ("ancak", "ne ... ne", "ise")
1. **ancak:**
   - Qarama-qarshilik: *Otel biraz eski **ancak** çok temiz.* (biroq / ammo)
   - Cheklov: *Bu sorunu **ancak** sen çözebilirsin.* (faqatgina / faqat)
2. **ne ... ne (de) ("na ... na"):**
   - Turk tilida **ne ... ne** bilan kelgan fe'l odatda **boʻlishli** boʻladi!
   - ***Ne** çay **ne** kahve istiyorum.* ✅ (Na choy, na qahva xohlayman.)
3. **ise ("esa") — qiyoslash:**
   - *Ben çay seviyorum, kardeşim **ise** kahve seviyor.* (Men choyni yaxshi koʻraman, ukam **esa** qahvani.)

### "de / da" bogʻlovchisining imlosi (alohida yoziladi!)
- **Qoʻshimcha (-da/-de/-ta/-te):** qoʻshib yoziladi (*ev**de*** = uyda, *okul**da*** = maktabda).
- **Bogʻlovchi (da / de — "ham"):** **har doim alohida yoziladi** va **hech qachon "ta/te" boʻlmaydi!** (*Ben **de** geliyorum.* ✅ *Ben **te** ❌*; *Kitap **da** aldım.* ✅ *Kitap **ta** ❌*.)

> Diqqat: Koʻp uchraydigan xato — bitta gapda **çünkü** va **bu yüzden** ni birga ishlatish (*"Çünkü hastaydım, bu yüzden gelmedim."* ❌). Ikkitasidan faqat **bittasini** tanlang: ***Gelmedim, çünkü hastaydım.*** ✅ yoki ***Hastaydım, bu yüzden gelmedim.*** ✅.`,
    examples: [
      { tr: 'Trafik çok yoğundu, bu yüzden toplantıya on dakika geç kaldım.', uz: 'Tirbandlik juda kuchli edi, shuning uchun majlisga oʻn daqiqa kech qoldim.', noteUz: 'Sabab → natija ("bu yüzden")' },
      { tr: 'Planı beğendik, ancak bütçeyi yeniden gözden geçirmeliyiz.', uz: 'Rejani maʼqulladik, biroq byudjetni qayta koʻrib chiqishimiz kerak.', noteUz: 'Qarama-qarshilik: ancak = biroq' },
      { tr: 'Çok yorgunum, yine de söz verdiğim için mutlaka geleceğim.', uz: 'Juda charchaganman, shunday boʻlsa ham vaʼda berganim uchun albatta kelaman.', noteUz: 'Kutilmagan natija: yine de' },
      { tr: 'Bu otel temiz ve sakin; ayrıca merkeze çok yakın.', uz: 'Bu mehmonxona toza va tinch; bundan tashqari markazga juda yaqin.', noteUz: 'Qoʻshimcha dalil: ayrıca' },
      { tr: 'Sınavdan yüksek puan aldı, çünkü aylarca düzenli çalıştı.', uz: 'Imtihondan yuqori ball oldi, chunki oylab muntazam oʻqidi.', noteUz: 'Natija → sabab: çünkü' },
      { tr: 'Ben erken uyumayı severim, kardeşim ise gece çalışır.', uz: 'Men erta uxlashni yoqtiraman, ukam esa tunda ishlaydi.', noteUz: 'Qiyoslash: ise = esa' },
      { tr: 'Dün ne aradı ne de bir mesaj gönderdi.', uz: 'Kecha na qoʻngʻiroq qildi, na xabar yubordi.', noteUz: 'ne ... ne + boʻlishli feʼl!' },
      { tr: 'Sana güveniyorum, üstelik bu iş için en uygun kişi sensin.', uz: 'Senga ishonaman, ustiga-ustak bu ish uchun eng mos odam sensan.', noteUz: 'üstelik = ustiga-ustak (kuchliroq qoʻshimcha)' },
      { tr: 'Söz verdim, oysa vaktim gerçekten çok kısıtlı.', uz: 'Vaʼda berdim, holbuki vaqtim chindan ham juda cheklangan.', noteUz: 'oysa = holbuki / vaholanki' },
      { tr: 'Ben de bu kursa katılmak istiyorum, kitap da aldım.', uz: 'Men ham bu kursga qatnashmoqchiman, kitob ham oldim.', noteUz: 'Bogʻlovchi "de/da" alohida va "t"siz yoziladi' },
    ],
  },

  'b1-06': {
    explanationUz: `### Tajriba, kasb va davomiylik: -dır/-dir, -dan beri, -lık/-lik, olarak
Ish suhbatida (mülakat), rezyumeda (özgeçmiş) yoki tanishuvda **qachondan beri** va **qancha vaqtdan beri** ishlayotganingizni toʻgʻri ifodalash juda muhim.

| Qolip | Savoli | Formula | Misol | Oʻzbekcha |
|---|---|---|---|---|
| **-dır / -dir / -dur / -dür / -tır / -tir** | **Ne kadar zamandır?** (Qancha vaqtdan beri?) | *Muddat + -dır* | *Üç yıl**dır** burada çalışıyorum.* | Uch yildan beri bu yerda ishlayman. |
| **-dan / -den beri** | **Ne zamandan beri?** (Qachondan beri?) | *Boshlanish nuqtasi + -dan beri* | *2022’**den beri** İstanbul’dayım.* | 2022-yildan beri Istanbuldaman. |
| **-lık / -lik / -luk / -lük** | Necha yillik? (Sifat) | *Muddat + -lık + ot* | *Beş yıl**lık** deneyimim var.* | Besh yillik tajribam bor. |
| **olarak** | Kim sifatida? | *Kasb/rol + olarak* | *Mühendis **olarak** çalışıyorum.* | Muhandis sifatida ishlayman. |

### Muhim: Zamon tanlovi!
Turk tilida oʻtmishda boshlanib **hali ham davom etayotgan** ish-harakat uchun oʻtgan zamon **ishlatilmaydi** — doim **hozirgi zamon (-yor)** tanlanadi:
- *İki yıldır Türkçe **öğreniyorum**.* ✅ (Ikki yildan beri oʻrganyapman — hali ham!)
- *2020’den beri bu şirkette **çalışıyorum**.* ✅ (2020-yildan beri shu kompaniyada ishlayman.)
- *İki yıldır öğrendim.* ❌ (**-dır / -dan beri** boʻlishsiz tugagan holatda *-madım* bilan boʻlishi mumkin: *İki gündür onu **görmedim**.* — Ikki kundan beri uni koʻrmadim.)

### "-dır" vs "-dan beri" vs "önce" vs "boyunca"
- *Üç yıl**dır*** — 3 yildan beri (muddat, hali davom etyapti!)
- *Üç yıl **önce*** — 3 yil oldin (tugagan nuqta: *Üç yıl önce mezun oldum.*)
- *Üç yıl **boyunca*** — 3 yil davomida (*Üç yıl boyunca orada yaşadım.*)
- *Mezun oldu**ğumdan beri*** — bitirganimdan beri (fe'l + **-dık + egalik + -dan beri**!)

### Ish suhbati (Mülakat) va rezyume (Özgeçmiş) iboralari
| HR savoli | Professional turkcha javob |
|---|---|
| *Kendinizden bahseder misiniz?* | *Bilgisayar mühendisiyim, dört yıldır yazılım sektöründe çalışıyorum.* |
| *Güçlü yönleriniz nelerdir?* | *Takım çalışmasına yatkınım, çözüm odaklıyım ve hızlı öğrenirim.* |
| *Geliştirmek istediğiniz yönünüz?* | *Zaman zaman aşırı detaycı olabiliyorum ama önceliklendirme yapmaya çalışıyorum.* |
| *Neden bu pozisyona başvurdunuz?* | *Hem kendimi geliştirmek hem de şirketinize değer katmak istiyorum.* |
| *Beklentiniz nedir?* | *Uzun vadeli ve verimli bir iş birliği hedefliyorum.* |

> Diqqat: **-dır** da **Fıstıkçı Şahap** qoidasi ishlaydi: *üç **ay**dır* (*y* jarangli → **-dır**), *beş **saat**tir* (*t* jarangsiz → **-tir**), *iki **hafta**dır* (*a* unli → **-dır**), *on **gün**dür* (*n* jarangli → **-dür**).`,
    examples: [
      { tr: 'Dört yıldır yazılım geliştiricisi olarak çalışıyorum.', uz: 'Toʻrt yildan beri dasturchi sifatida ishlayman.', noteUz: 'Muddat + -dır; kasb + olarak; -yor' },
      { tr: 'Üniversiteden mezun olduğumdan beri bu sektördeyim.', uz: 'Universitetni bitirganimdan beri bu sohadaman.', noteUz: 'Feʼl bilan: ol + duğ + um + dan beri' },
      { tr: 'Yönetim alanında altı yıllık deneyimim bulunuyor.', uz: 'Boshqaruv sohasida olti yillik tajribam mavjud.', noteUz: 'Sifat: yıl + lık deneyim' },
      { tr: 'Takım çalışmasına yatkınım ve çözüm odaklıyım.', uz: 'Jamoaviy ishga moslashuvchanman va yechimga yoʻnaltirilganman.', noteUz: 'Suhbatda kuchli tomonlarni ifodalash' },
      { tr: 'Başvurunuzu değerlendirip en kısa sürede size dönüş yapacağız.', uz: 'Arizangizni koʻrib chiqib tez orada sizga javob qaytaramiz.', noteUz: 'dönüş yapmak = qaytib bogʻlanmoq' },
      { tr: 'Üç saattir seni bekliyorum, telefonun neden kapalıydı?', uz: 'Uch soatdan beri seni kutyapman, telefoning nega oʻchiq edi?', noteUz: 'Fıstıkçı Şahap: saat + tir ("t" jarangsiz)' },
      { tr: 'Beş yıl önce Taşkent’te işe başladım, iki yıl önce terfi aldım.', uz: 'Besh yil oldin Toshkentda ish boshladim, ikki yil oldin lavozimim koʻtarildi.', noteUz: 'önce = tugagan vaqt (oʻtgan zamon bilan!)' },
      { tr: 'İki yıl boyunca uluslararası bir projede görev aldım.', uz: 'Ikki yil davomida xalqaro loyihada ishtirok etdim.', noteUz: 'boyunca = davomida' },
      { tr: 'Özgeçmişimi ve referans mektubumu e-posta ile gönderdim.', uz: 'Rezyumem va tavsiyanomamni elektron pochta orqali yubordim.', noteUz: 'özgeçmiş = CV / rezyume' },
      { tr: 'Bu şirkette hem tecrübe kazanmak hem de sorumluluk almak istiyorum.', uz: 'Bu kompaniyada ham tajriba orttirish, ham masʼuliyat olishni xohlayman.', noteUz: 'hem ... hem de ... + maqsad' },
    ],
  },

  'b1-07': {
    explanationUz: `### Harakatlar ketma-ketligi: -madan önce va -dıktan sonra
Bir ish ikkinchisidan **oldin** yoki **keyin** yuz berganini koʻrsatish uchun turk tilida **2 ta eng muhim qolip** ishlatiladi:

| Qolip | Ma'nosi | Unli & Undosh qoidasi | Misol |
|---|---|---|---|
| **fe'l + -madan / -meden önce** | ...ishdan oldin | **2 talik** (*Fıstıkçı Şahap yoʻq*) | *Uyu**madan önce** kitap okurum.* |
| **fe'l + -dıktan / -dikten / -duktan / -dükten sonra** | ...gandan keyin | **4 talik + Fıstıkçı Şahap** | *Dersi bitir**dikten sonra** dinlenirim.* |

### Otlar va vaqt birliklari bilan "önce" / "sonra"
1. **Ot bilan (chiqish kelishigi -dan/-den/-tan/-ten MAJBURIY!):**
   - *Yemek**ten önce** ellerimizi yıkarız.* (Ovqatdan oldin qoʻllarimizni yuvamiz.)
   - *Toplantı**dan sonra** kahve içelim.* (Majlisdan keyin qahva ichaylik.)
   - *Ders**ten sonra** kütüphaneye gideceğim.* (Darsdan keyin kutubxonaga boraman.)
2. **Vaqt birliklari bilan (kelishiksiz!):**
   - *Beş dakika **sonra*** (besh daqiqadan keyin) — *beş dakikadan sonra* ❌ (odatda kelishiksiz!)
   - *Üç gün **önce*** (uch kun oldin)
   - *İki yıl **sonra*** (ikki yildan keyin)

### "-dıktan sonra" da 2 bosqichli Fıstıkçı Şahap tekshiruvi
Bu qoʻshimchada har doim **2 ta harfni** tekshiring:
1. **Fe'l oxiri** *f, s, t, k, ç, ş, h, p* dan biri boʻlsa → **-tık / -tik / -tuk / -tük**:
   - *çık- → çık**tıktan** sonra* | *git- → git**tikten** sonra* | *yap- → yap**tıktan** sonra* | *seç- → seç**tikten** sonra* | *konuş- → konuş**tuktan** sonra* | *düş- → düş**tükten** sonra*.
2. **Qoʻshimchaning ikkinchi qismi** (*-dık* "k" bilan tugagani uchun) **HAR DOIM "-tan / -ten"** boʻladi (*-dan / -den* hech qachon boʻlmaydi!).

### Ikki xil ega boʻlganda!
Bu qoliplarda **birinchi va ikkinchi gapning egasi har xil** boʻlsa ham qoʻshimcha oʻzgarmaydi — shunchaki egasini aniq yozing:
- ***Sen** gel**meden önce** odayı topladım.* (Sen kelishdan oldin men xonani yigʻishtirdim.)
- ***Biz** çık**tıktan sonra** yağmur başladı.* (Biz chiqqandan keyin yomgʻir boshlandi.)
- ***Film** bit**tikten sonra** sohbet ettik.* (Film tugagandan keyin suhbatlashdik.)

### "Beri" va "Kadar" bilan taqqoslash
- *Sabah**tan beri*** (ertalabdan beri — hali davom etyapti)
- *Akşam**a kadar*** (kechqurungacha — tugash nuqtasi)
- *Yat**madan önce*** (yotishdan oldin)
- *Uyan**dıktan sonra*** (uygʻongandan keyin)

> Diqqat: Koʻp uchraydigan xato — *gel**dikdan** sonra* ❌ → **geldikten sonra** ✅ (**k** dan keyin **t**!); *git**dikten** sonra* ❌ → **gittikten sonra** ✅ (**t** dan keyin **t**!). Shuningdek *uyumadan önce* oʻrniga ba'zan ogʻzaki nutqda *önce* tushirib ham aytiladi (*Uyuma**dan** süt içtim*).`,
    examples: [
      { tr: 'Evden çıkmadan önce pencereleri ve gazı kapatmayı unutma.', uz: 'Uydan chiqishdan oldin derazalar va gazni yopishni unutma.', noteUz: 'çık + madan önce (2 talik unli)' },
      { tr: 'Sınavı geçtikten sonra arkadaşlarla büyük bir kutlama yaptık.', uz: 'Imtihondan oʻtgandan keyin doʻstlar bilan katta bayram qildik.', noteUz: '"ç" jarangsiz → geç + tikten sonra' },
      { tr: 'Kahvaltıdan sonra birlikte sahilde yürüyüşe çıkacağız.', uz: 'Nonushtadan keyin birga sohilda sayrga chiqamiz.', noteUz: 'Ot + -dan sonra' },
      { tr: 'Kesin karar vermeden önce tüm avantaj ve dezavantajları düşünün.', uz: 'Qatʼiy qaror qabul qilishdan oldin barcha ustunlik va kamchiliklarni oʻylang.', noteUz: 'ver + meden önce' },
      { tr: 'Türkçeye alıştıktan sonra konuşmak bana çok kolay geldi.', uz: 'Turk tiliga oʻrganganimdan keyin gapirish menga juda oson tuyuldi.', noteUz: '"ş" jarangsiz → alış + tıktan sonra' },
      { tr: 'Misafirler gelmeden önce bütün yemekleri hazırladık.', uz: 'Mehmonlar kelishidan oldin barcha taomlarni tayyorladik.', noteUz: 'Ikki xil ega: "misafirler" va "biz"' },
      { tr: 'İki saat sonra havaalanında olacağız, üç gün önce bilet aldık.', uz: 'Ikki soatdan keyin aeroportda boʻlamiz, uch kun oldin chipta oldik.', noteUz: 'Vaqt birligi bilan kelishiksiz "sonra / önce"' },
      { tr: 'Mektubu okuduktan sonra derin bir nefes aldı.', uz: 'Xatni oʻqib boʻlgandan keyin chuqur nafas oldi.', noteUz: 'Unli + "u" → oku + duktan sonra' },
      { tr: 'Dersten önce mutlaka geçen haftanın notlarını gözden geçiririm.', uz: 'Darsdan oldin albatta oʻtgan haftaning qaydlarini koʻrib chiqaman.', noteUz: '"s" jarangsiz → ders + ten önce' },
      { tr: 'İstanbul’a taşındıktan sonra birçok yeni arkadaş edindim.', uz: 'Istanbulga koʻchganimdan keyin koʻplab yangi doʻstlar orttirdim.', noteUz: 'n jarangli → taşın + dıktan sonra' },
    ],
  },

  'b1-08': {
    explanationUz: `### Bir vaqtdagi harakatlar: -(y)ken — oʻzgarmas istisno qoʻshimcha!
Turk tilidagi **-(y)ken** qoʻshimchasi **"...ayotganda / ...ekan / ...ligimda"** ma'nosini bildirib, **ikki ish bir vaqtda** yuz berayotganini ifodalaydi. Uning eng ajoyib xususiyati: **unli uygʻunligiga ham, undosh uygʻunligiga ham HECH QACHON boʻysunmaydi** — doim **-ken** (*-kan* emas!) yoziladi.

### 1. Fe'llar bilan qoʻllanilishi (zamon + -(y)ken)
| Zamon | Formula | Misol | Oʻzbekcha |
|---|---|---|---|
| **Keng zamon** (*eng keng!*) | **-r / -ar / -er / -ır + ken** | *Müzik dinler**ken** ders çalışırım.* | Musiqa tinglayotib dars qilaman. |
| **Hozirgi zamon** | **-yor + ken** | *Uyuyor**ken** telefon çaldı.* | Uxlayotganimda telefon jiringladi. |
| **Kelasi zamon** | **-(y)acak / -(y)ecek + ken** | *Tam çıkacak**ken** yağmur yağdı.* | Endi chiqmoqchi boʻlib turganda yomgʻir yogʻdi. |
| **Eshitilgan oʻtgan** | **-mış / -miş + ken** | *Burası açılmış**ken** içeri bakalım.* | Ochilgan ekan, ichkariga qarab koʻraylik. |

*(Muhim: **Aniq oʻtgan zamon (-dı) bilan -ken ISHLATILMAYDI!** *"Geldi**ken**"* ❌ — buning oʻrniga *-ınca* yoki *-dığında* ishlatiladi.)*

### 2. Ot va sifatlarda ("...ligimda / ...da ekan")
Agar soʻz **unli** bilan tugasa, oʻrtada **"y"** bogʻlovchisi qoʻshiladi:
- *Çocuk**ken** köyde yaşardım.* (Bolaligimda qishloqda yashardim.)
- *Küçük**ken** çok meraklıydım.* (Kichkinaligimda juda qiziquvchan edim.)
- *Öğrenci**yken** yurtta kalıyordum.* (Talabaligimda yotoqxonada turardim.)
- *Evde**yken** rahat giyinirim.* (Uydaligimda qulay kiyinaman.)
- *Hasta**yken** dışarı çıkma.* (Kasalligingda tashqariga chiqma.)
- *Boş**ken** beni ara.* (Boʻsh boʻlganingda menga qoʻngʻiroq qil.)

### 3. Muhim: -ken shaxs qoʻshimchasi olmaydi!
Kim haqida gap ketayotgani gap boshidagi **egadan** yoki **asosiy fe'ldan** bilinadi:
- ***Ben** gelirken gördüm.* (Men kelayotganimda koʻrdim.)
- ***Sen** gelirken ekmek al.* (Sen kelayotganingda non ol.)
- ***O** gelirken şarkı söylüyordu.* (U kelayotganida qoʻshiq kuylayotgan edi.)
- ***Biz** İstanbul’dayken çok gezdik.* (Biz Istanbuldaligimizda koʻp aylandik.)

### 4. "-(y)ken" ning qarama-qarshilik ma'nosi ("...boʻlgani holda / ...ekan")
Ba'zan **-ken** "bir vaqtda" emas, balki **"holbuki / ...turib"** ma'nosini ham beradi:
- *Bütün gün evde**yken** bana hiç yardım etmedin!* (Kun boʻyi uyda boʻla turib menga umuman yordam bermading!)
- *Bunu yapabilecek**ken** neden vazgeçtin?* (Buni qila olar ekansan, nega voz kechding?)

> Diqqat: **Eng koʻp uchraydigan imlo xatosi!**
> *çocuk**kan*** ❌ → **çocukken** ✅
> *yazar**kan*** ❌ → **yazardı / yazarken** ✅
> *okur**kan*** ❌ → **okurken** ✅
> *burada**kan*** ❌ → **buradayken** ✅
> Turk tilida **"-kan"** degan qoʻshimcha **yoʻq**, har doim **-ken**!`,
    examples: [
      { tr: 'Müzik dinlerken derslere daha rahat odaklanabiliyorum.', uz: 'Musiqa tinglayotib darslarga osonroq diqqat jamlay olaman.', noteUz: 'Keng zamon + ken (dinler + ken)' },
      { tr: 'Eve gelirken marketten süt ve taze ekmek alır mısın?', uz: 'Uyga kelayotganda doʻkondan sut va yangi non olasanmi?', noteUz: 'gelir + ken (istisno "gel-" → "gelir")' },
      { tr: 'Çocukken yaz tatillerini dedemin köyünde geçirirdik.', uz: 'Bolaligimda yozgi taʼtillarni bobomning qishlogʻida oʻtkazardik.', noteUz: 'Ot + -ken (hech qachon "-kan" emas!)' },
      { tr: 'İstanbul’dayken mutlaka Topkapı Sarayı’nı ve Ayasofya’yı görün.', uz: 'Istanbuldaligingizda albatta Toʻpqopi saroyi va Ayo Sofiyani koʻring.', noteUz: 'Unlidan keyin "y" + ken' },
      { tr: 'Tam evden çıkacakken yoğun bir yağmur başladı.', uz: 'Endi uydan chiqmoqchi boʻlib turganimda kuchli yomgʻir boshlandi.', noteUz: '"tam ... -acakken" = ayni ...moqchi boʻlganda' },
      { tr: 'Dün gece film izlerken koltukta uyuyakalmışım.', uz: 'Kecha kechasi film koʻrayotib divanda uxlab qolibman.', noteUz: 'izler + ken + -mışım (payqalgan natija)' },
      { tr: 'Sen bu kadar yakındayken neden bize uğramadın?', uz: 'Sen shunchalik yaqindaligingda nega biznikiga kirmading?', noteUz: 'Qarama-qarshilik/tanqid maʼnosida -ken' },
      { tr: 'Yemek yaparken ellerimi sık sık yıkarım.', uz: 'Ovqat pishirayotganda qoʻllarimni tez-tez yuvaman.', noteUz: 'yapar + ken (oʻzgarmas "-ken")' },
      { tr: 'Otel rezervasyonunu yapmışken uçak biletini de alalım.', uz: 'Mehmonxona bronini qilib qoʻygan ekanmiz, samolyot chiptasini ham olaylik.', noteUz: 'Eshitilgan oʻtgan + ken' },
      { tr: 'Araba kullanırken telefonla konuşmak çok tehlikelidir.', uz: 'Mashina haydayotganda telefon bilan gaplashish juda xavflidir.', noteUz: 'kullanır + ken' },
    ],
  },

  'b1-09': {
    explanationUz: `### Oʻtmishdagi odatlar (Geniş Zamanın Hikâyesi: -ardı / -erdi / -ırdı / -irdi)
Bu murakkab zamon ingliz tilidagi ***used to / would*** va oʻzbek tilidagi **"...ardim / ...ar edik"** shakliga toʻliq mos keladi. U **ilgari muntazam bajarilgan, lekin hozir oʻzgargan odatlar**, bolalik xotiralari va oʻtmishdagi takrorlanuvchi voqealar haqida hikoya qilishda ishlatiladi.

### Yasash formulasi
**Fe'l oʻzagi + Keng zamon (-r / -ar / -er / -ır / -ir / -ur / -ür) + -dı / -di / -du / -dü + shaxs**

### Toʻliq tuslanish jadvali (Boʻlishli / Boʻlishsiz / Soʻroq)
| Shaxs | *gitmek* (borardim) | *okumak* (oʻqirdim) | *çalışmak* (ishlardim) | Boʻlishsiz (*içmemek*) | Soʻroq (*oynamak*) |
|---|---|---|---|---|---|
| **ben** | gid**erdim** | oku**rdum** | çalış**ırdım** | iç**mezdim** | oynar **mıydım**? |
| **sen** | gid**erdin** | oku**rdun** | çalış**ırdın** | iç**mezdin** | oynar **mıydın**? |
| **o** | gid**erdi** | oku**rdu** | çalış**ırdı** | iç**mezdi** | oynar **mıydı**? |
| **biz** | gid**erdik** | oku**rduk** | çalış**ırdık** | iç**mezdik** | oynar **mıydık**? |
| **siz** | gid**erdiniz** | oku**rdunuz** | çalış**ırdınız** | iç**mezdiniz** | oynar **mıydınız**? |
| **onlar** | gid**erlerdi** | oku**rlardı** | çalış**ırlardı** | iç**mezlerdi** | oynarlar **mıydı**? |

*(Muhim: **-maz / -mez** dan keyin **-dı / -di** keladi — **ben** va **biz** da **"z" tushmaydi!** *iç**mez**dim* ✅, *yap**maz**dık* ✅ — *içmemdim* ❌!)*

### "-dı" vs "-ardı/-erdi" vs "-ıyordu" — uchta oʻtgan zamon farqi!
| Zamon | Misol | Ma'no nozikligi |
|---|---|---|
| **-dı** (bir martalik) | *Dün parka **gittim**.* | Kecha **bir marta** bordim. |
| **-ardı / -erdi** (odat) | *Eskiden her gün parka **giderdim**.* | Ilgari har kuni borar edim (hozir bormayman). |
| **-ıyordu** (jarayon) | *Sen aradığında parkta **yürüyordum**.* | Qoʻngʻiroq qilganingda **ayni oʻsha paytda** yurib turgan edim. |

### Hikoya va xotira soʻzlari (kalit iboralar)
*eskiden* (avval / ilgari), *çocukken* (bolalikda), *gençliğimde* (yoshligimda), *o yıllarda* (oʻsha yillarda), *lisedeyken* (litseydaligimda), *bir zamanlar* (bir paytlar), *her yaz / her pazar* (har yoz / har yakshanba).

### "İsterdim" — xushmuomala istak!
Kundalik va rasmiy nutqda *"istiyorum"* dan yumshoqroq iltimos qilish uchun **-ardı / -erdi** ishlatiladi:
- *Size bir soru sormak **isterdim**.* (Sizga bir savol bermoqchi **edim**.)
- *Bir fincan çay almayı **isterdim**.* (Bir finjon choy ichishni xohlardim.)

> Diqqat: Keng zamonning **13 ta istisno fe'li** bu zamonda ham **-ır/-ir/-ur/-ür** oladi: *gel**ir**dim*, *al**ır**dık*, *gör**ür**dün*, *kal**ır**lardı*, *ol**ur**du*, *ver**ir**di*.`,
    examples: [
      { tr: 'Eskiden her yaz ailemle birlikte dedemin köyüne giderdik.', uz: 'Avval har yoz oilam bilan birga bobomning qishlogʻiga borardik.', noteUz: 'git → gider + di + k (takrorlanuvchi odat)' },
      { tr: 'Dedem her akşam sobanın başında bize eski hikâyeler anlatırdı.', uz: 'Bobom har kech pechka yonida bizga eski hikoyalar aytib berardi.', noteUz: 'Koʻp boʻgʻinli: anlat + ır + dı' },
      { tr: 'Lisedeyken çok erken uyanmazdım, hep son dakikada hazırlanırdım.', uz: 'Litseydaligimda juda erta uygʻonmasdim, doim oxirgi daqiqada tayyorlanardim.', noteUz: 'Boʻlishsizda "z" tushmaydi: uyan + maz + dı + m' },
      { tr: 'Bu mahallede çocuklar akşama kadar sokakta oyun oynardı.', uz: 'Bu mahallada bolalar kechgacha koʻchada oʻyin oʻynashardi.', noteUz: 'oyna + r + dı' },
      { tr: 'Eskiden uzaklardaki dostlarınıza mektup yazar mıydınız?', uz: 'Avval uzoqlardagi doʻstlaringizga xat yozarmidingiz?', noteUz: 'Soʻroq: yazar + mıydınız?' },
      { tr: 'O yıllarda teknoloji bu kadar gelişmiş değildi, kütüphanede araştırma yapardık.', uz: 'Oʻsha yillarda texnologiya bunchalik rivojlanmagan edi, kutubxonada izlanardik.', noteUz: 'yap + ar + dı + k' },
      { tr: 'Beş yıl önce hiç kahve içmezdim, şimdi her sabah içiyorum.', uz: 'Besh yil oldin umuman qahva ichmasdim, hozir har tong ichyapman.', noteUz: 'Oʻtmish odati (-mezdim) vs hozirgi odat (-iyorum)' },
      { tr: 'Üniversite yıllarında arkadaşlarla her Pazar maç izlerdik.', uz: 'Universitet yillarida doʻstlar bilan har yakshanba oʻyin koʻrardik.', noteUz: 'izle + r + di + k' },
      { tr: 'İzninizle size projeyle ilgili bir soru sormak isterdim.', uz: 'Ruxsatingiz bilan sizga loyiha haqida bir savol bermoqchi edim.', noteUz: 'Xushmuomala istak: ister + di + m' },
      { tr: 'Bir zamanlar burada küçük ama çok güzel bir kitapçı vardı.', uz: 'Bir paytlar bu yerda kichik, ammo juda chiroyli kitob doʻkoni bor edi.', noteUz: 'var + dı (xotira bayoni)' },
    ],
  },

  'b1-10': {
    explanationUz: `### Fikr bildirish, bahslashish va madaniy iboralar (B1 yakuni)
B1 darajani yakunlar ekansiz, faqat faktlarni bayon qilish emas, balki **oʻz nuqtayi nazaringizni asoslash**, **boshqaning fikriga odobli munosabat bildirish** va **turk muloqot madaniyatining** eng mashhur iboralarini oʻrinli qoʻllash muhimdir.

| Maqsad | Asosiy turkcha qoliplar | Oʻzbekcha muqobili |
|---|---|---|
| **Fikr bildirish** | *Bence... / Bana göre... / Kanaatimce... / Kişisel görüşüme göre...* | Menimcha... / Mening fikrimcha... |
| **Fikr soʻrash** | *Sence...? / Sizce...? / Bu konuda ne düşünüyorsunuz?* | Seningcha...? / Sizningcha...? |
| **Toʻliq qoʻshilish** | *Size tamamen katılıyorum. / Çok haklısınız. / Kesinlikle!* | Sizga toʻliq qoʻshilaman. / Juda haqsiz! |
| **Qisman qoʻshilish** | *Bir açıdan haklısınız ama... / Doğru, ancak...* | Bir tomondan haqsiz, lekin... |
| **Odobli rad etish** | *Maalesef size katılmıyorum. / Ben farklı düşünüyorum.* | Afsuski, sizga qoʻshilmayman. / Boshqacha oʻylayman. |
| **Dalil keltirish** | *Çünkü... / Örneğin... / Başka bir deyişle...* | Chunki... / Masalan... / Boshqacha aytganda... |

### Turk madaniyatida har kuni ishlatiladigan 8 ta "oltin ibora"
| Ibora | Qachon aytiladi? | Oʻzbekcha ruhi |
|---|---|---|
| **Kolay gelsin!** | Ishlayotgan har qanday odamga (sotuvchi, ustoz, haydovchi) | Hormang! / Ishingizga baraka! |
| **Elinize sağlık!** | Taom pishirgan yoki biror ishni chiroyli bajargan kishiga | Qoʻlingiz dard koʻrmasin! |
| **Afiyet olsun!** | Ovqatlanayotgan kishiga (yoki ovqatdan keyin) | Yoqimli ishtaha! / Osh boʻlsin! |
| **Geçmiş olsun!** | Bemor, charchagan yoki koʻngilsizlikka uchragan kishiga | Tezroq tuzalib keting! / Koʻrmagandek boʻling! |
| **Hayırlı olsun!** | Yangi uy, mashina, ish, telefon olgan kishiga | Muborak boʻlsin! / Xayrli boʻlsin! |
| **Başınız sağ olsun.** | Yaqinidan ayrilgan kishiga (hamdardlik) | Hamdardligimni qabul qiling! |
| **Rica ederim / Bir şey değil.** | *"Teşekkür ederim"* javobi | Arzimaydi! |
| **Kusura bakmayın.** | Kechikish yoki kichik xato uchun odobli uzr | Aybga buyurmang! / Xafa boʻlmang! |

### "Katılmak" fe'lining 2 xil ma'nosi (ikkalasi ham **-a/-e** oladi!)
1. **Ishtirok etmoq / qatnashmoq:** *Toplantı**ya** katıldım.* (Majlisda qatnashdim.)
2. **Fikriga qoʻshilmoq:** *Siz**e** tamamen katılıyorum.* (Sizga toʻliq qoʻshilaman.)

### B1 daraja yakuniy grammatik xarita (21–30-darslar)
- **Mayllar:** Majburiyat (**-malı / zorunda / lazım**), Shart (**-sa / -arsa**).
- **Qoʻshma gaplar:** Ravishdoshlar (**-(y)arak, -(y)ınca, -madan, -(y)ıp, -(y)ken**), Sifatdoshlar (**-(y)an, -dığım, -(y)acağım**).
- **Mantiq va vaqt:** Bogʻlovchilar (**çünkü, bu yüzden, ancak, oysa**), Davomiylik (**-dır, -dan beri, olarak**), Ketma-ketlik (**-madan önce, -dıktan sonra**), Oʻtmish odatlari (**-ardı/-erdi**).

> Diqqat: **B1 darajadan B2 ga oʻtish siri:** Har safar *"Bence güzel"* deyish oʻrniga, fikringizni **sabab + misol** bilan kengaytiring: *"Bence bu yöntem çok etkili, **çünkü** düzenli pratik yapmayı sağlıyor; **ayrıca** zaman tasarrufu **da** sunuyor."*`,
    examples: [
      { tr: 'Bence düzenli konuşma pratiği dil öğrenmede en etkili yöntemdir.', uz: 'Menimcha muntazam gaplashish mashqi til oʻrganishda eng samarali usuldir.', noteUz: 'Shaxsiy fikr: "Bence" / "Bana göre"' },
      { tr: 'Bu konuda size tamamen katılıyorum, gerçekten çok haklısınız.', uz: 'Bu masalada sizga toʻliq qoʻshilaman, chindan ham juda haqsiz.', noteUz: 'katılmak → size (joʻnalish kelishigi)' },
      { tr: 'Bir açıdan haklısınız ama farklı bir çözüm de düşünebiliriz.', uz: 'Bir jihatdan haqsiz, ammo boshqa yechimni ham oʻylashimiz mumkin.', noteUz: 'Odobli qisman qoʻshilish qolipi' },
      { tr: 'Kolay gelsin, iyi çalışmalar! Size nasıl yardımcı olabilirim?', uz: 'Hormang, ishingizga baraka! Sizga qanday yordam bera olaman?', noteUz: 'Kundalik turk madaniyatining asosiy iborasi' },
      { tr: 'Yeni işiniz hayırlı olsun, başarılarınızın devamını dilerim!', uz: 'Yangi ishingiz muborak boʻlsin, muvaffaqiyatlaringiz davomli boʻlsin!', noteUz: 'Tabrik iborasi: Hayırlı olsun!' },
      { tr: 'Maalesef bu görüşe katılmıyorum; başka bir açıdan bakmalıyız.', uz: 'Afsuski, bu qarashga qoʻshilmayman; boshqa nuqtayi nazardan qarashimiz kerak.', noteUz: 'Odobli rad etish + -malıyız' },
      { tr: 'Sizce çevrim içi eğitimin en büyük avantajı ve dezavantajı nedir?', uz: 'Sizningcha onlayn taʼlimning eng katta ustunligi va kamchiligi nima?', noteUz: 'Fikr soʻrash: "Sizce"' },
      { tr: 'Biraz geciktim, kusura bakmayın! Trafik çok yoğundu.', uz: 'Biroz kechikdim, aybga buyurmang! Tirbandlik juda kuchli edi.', noteUz: 'kusura bakmayın = uzr / aybga buyurmang' },
      { tr: 'Teşekkür ederim! — Rica ederim, her zaman bekleriz.', uz: 'Rahmat! — Arzimaydi, har doim kutamiz.', noteUz: 'Minnatdorchilik va javobi' },
      { tr: 'Kısacası, hem sabırlı hem de disiplinli olan herkes başarıya ulaşır.', uz: 'Qisqasi, ham sabrli, ham intizomli boʻlgan har bir kishi muvaffaqiyatga erishadi.', noteUz: 'Xulosa: kısacası + hem ... hem de' },
    ],
  },
};
