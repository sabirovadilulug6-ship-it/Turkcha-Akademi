import type { LessonExplanationPack } from './a1-a2.ts';

export const EXPLANATIONS_C1: Record<string, LessonExplanationPack> = {
  'c1-01': {
    explanationUz: `### Ibora (Deyim) va Maqol (Atasözü) — oʻzbekcha muqobillari bilan
C1 darajada nutqni ona tili sohibidek jonli, obrazli va ta'sirli qiladigan eng muhim vosita — **iboralar (deyimler)** va **maqollar (atasözleri)**dir.

| Xususiyat | **Ibora (Deyim)** | **Maqol (Atasözü)** |
|---|---|---|
| **Shakl** | Odatda fe'l birikmasi (*-mak / -mek*) | Toʻliq tugallangan hukm/gap |
| **Oʻzgaruvchanlik** | **Shaxs va zamonga qarab tuslanadi**: *göz ardı **ettik*** | **Oʻzgarmaydi**, qat'iy qolipda aytiladi |
| **Maqsadi** | Biror holat, hissiyot yoki harakatni obrazli tasvirlash | Umumiy hayotiy hikmat va saboq berish |
| **Misol** | *göz ardı etmek* (e'tiborsiz qoldirmoq) | *Damlaya damlaya göl olur.* (Tomchi tomib koʻl boʻladi.) |

### Eng koʻp qoʻllaniladigan 12 ta C1 iborasi
| Turkcha ibora | Soʻzma-soʻz ma'nosi | Haqiqiy ma'nosi | Oʻzbekcha muqobili |
|---|---|---|---|
| **göz ardı etmek** | koʻz ortiga qoʻymoq | e'tibordan chetda qoldirmoq | koʻz yummoq / e'tiborsiz qoldirmoq |
| **elinden geleni yapmak** | qoʻlidan kelganini qilmoq | bor imkoniyatini ishga solmoq | qoʻlidan kelganini qilmoq |
| **kulak asmak** | quloq ilmoq | gapga quloq solmoq / e'tibor bermoq | quloq solmoq |
| **dilinde tüy bitmek** | tilida tuk chiqmoq | qayta-qayta aytaverib charchamoq | aytaverib tili tolmoq |
| **göze almak** | koʻzga olmoq | xavf/mashaqqatga rozi boʻlmoq | tavakkal qilmoq / boʻyniga olmoq |
| **üstesinden gelmek** | ustidan kelmoq | qiyinchilikni yengib oʻtmoq | uddasidan chiqmoq |
| **gözden geçirmek** | koʻzdan kechirmoq | diqqat bilan tekshirmoq | koʻzdan kechirmoq |
| **ağırdan almak** | ogʻirdan olmoq | ishni paysalga solmoq / sust qilish | orqaga surmoq |
| **sırt çevirmek** | orqa oʻgirmoq | yuz oʻgirmoq / yordam bermaslik | yuz oʻgirmoq |
| **taşı gediğine koymak** | toshni oʻrniga qoʻymoq | juda oʻrinli javob bermoq | nishonga urmoq / oʻrinli gapirmoq |
| **bir taşla iki kuş vurmak** | bir tosh bilan ikki qush | bir harakatda ikki natija | bir oʻq bilan ikki quyonni urmoq |
| **ince eleyip sık dokumak** | mayda elab zich toʻqimoq | oʻta sinchkovlik bilan tekshirmoq | yetti oʻlchab bir kesmoq |

### Mashhur turk maqollari va oʻzbekcha juftlari
- ***Ağaç yaşken eğilir.*** — Daraxtni yoshligida eg (Yoshlikdagi tarbiya mustahkam).
- ***Acele işe şeytan karışır.*** — Shoshma-shosharlik yaxshi natija bermaydi.
- ***Bir elin nesi var, iki elin sesi var.*** — Birlashgan oʻzar, birlashmagan toʻzar.
- ***Sakla samanı, gelir zamanı.*** — Qadrlab saqlangan narsa bir kun albatta kerak boʻladi.
- ***Komşu komşunun külüne muhtaçtır.*** — Qoʻshni qoʻshnining kuliga ham muhtoj (ahillik haqida).
- ***Gülme komşuna, gelir başına.*** — Birovga kulma, boshingga tushadi.
- ***Keskin sirke küpüne zarar.*** — Haddan tashqari gʻazab avvalo egasiga zarar keltiradi.

### Iboralarda shaxs va egalik oʻzgarishi
Iboralarning ichidagi egalik qoʻshimchasi **gap egasiga** qarab oʻzgaradi:
- *Benim* → *dil**im**de tüy bitti*, *el**im**den geleni yaptım*.
- *Senin* → *el**in**den geleni yap*, *göz**ün**den kaçmasın*.
- *Onun* → *el**in**den geleni yaptı*, *kulağı**n**a küpe olsun* ("yodidan chiqmasin!").

> Diqqat: Iboralarni **soʻzma-soʻz tarjima qilmang** va rasmiy-huquqiy moddalarda haddan tashqari koʻp ishlatmang. Ular publitsistika, esse, notiqlik, suhbat va adabiy nutqda eng yuqori ta'sir beradi.`,
    examples: [
      { tr: 'Projedeki güvenlik risklerini hiçbir koşulda göz ardı etmemeliyiz.', uz: 'Loyihadagi xavfsizlik xavflarini hech qanday sharoitda eʼtibordan chetda qoldirmasligimiz kerak.', noteUz: 'göz ardı etmek = eʼtiborsiz qoldirmoq' },
      { tr: 'Bu başarıya ulaşmak için gece gündüz demeden elinden geleni yaptı.', uz: 'Bu muvaffaqiyatga erishish uchun kecha-kunduz demay qoʻlidan kelganini qildi.', noteUz: 'elinden geleni yapmak' },
      { tr: 'Aynı uyarıyı yapmaktan gerçekten dilimde tüy bitti!', uz: 'Bir xil ogohlantirishni aytaverib chindan ham tilim toldi!', noteUz: 'Egalik shaxsga mos: dilim-de' },
      { tr: 'Karşılaştığımız tüm zorlukların üstesinden ekip olarak geldik.', uz: 'Duch kelgan barcha qiyinchiliklarning uddasidan jamoa boʻlib chiqdik.', noteUz: '-ın üstesinden gelmek' },
      { tr: 'Bir elin nesi var, iki elin sesi var; birlikte daha güçlüyüz.', uz: 'Birlashgan oʻzar; birga yanada kuchlimiz.', noteUz: 'Maqol: hamkorlik va birlik haqida' },
      { tr: 'Sözleşmeyi imzalamadan önce ince eleyip sık dokumakta fayda var.', uz: 'Shartnomani imzolashdan oldin yetti oʻlchab bir kesishda foyda bor.', noteUz: 'ince eleyip sık dokumak' },
      { tr: 'Hem Türkçe öğrenerek hem sunum yaparak bir taşla iki kuş vurdum.', uz: 'Ham turkcha oʻrganib, ham taqdimot qilib bir oʻq bilan ikki quyonni urdim.', noteUz: 'Oʻzbekcha muqobili bilan deyarli bir xil' },
      { tr: 'Büyük bir yenilik yapmak istiyorsanız bazı riskleri göze almalısınız.', uz: 'Katta yangilik qilmoqchi boʻlsangiz, ayrim xatarlarni boʻyningizga olishingiz kerak.', noteUz: 'göze almak = tavakkal qilmoq' },
      { tr: 'Deneyimli uzmanların önerilerine kulak asmamak ciddi hataydı.', uz: 'Tajribali mutaxassislarning tavsiyalariga quloq solmaslik jiddiy xato edi.', noteUz: 'kulak asmak (koʻpincha boʻlishsizda ishlatiladi)' },
      { tr: 'Damlaya damlaya göl olur; her gün on yeni kelime bile büyük fark yaratır.', uz: 'Tomchi tomib koʻl boʻladi; har kuni oʻnta yangi soʻz ham katta farq yaratadi.', noteUz: 'Maqol: muntazam mehnat samarasi' },
    ],
  },

  'c1-02': {
    explanationUz: `### Adabiy uslub va leksik boylik (Edebî Üslup ve Anlatım Gücü)
C1 darajaning eng yorqin belgisi — **oddiy/joʻn soʻzlardan qochib, kontekstga eng aniq tushadigan boy sifat va fe'llarni tanlash**. Birgina *"güzel"* yoki *"önemli"* soʻzi oʻrniga oʻnlab nozik ma'noli sinonimlar mavjud:

| Kundalik oddiy soʻz | C1 adabiy / akademik muqobillari | Nozik ma'no farqi |
|---|---|---|
| *iyi / güzel* | **nitelikli**, **özgün**, **yetkin**, **etkileyici**, **ustaca** | sifatli, oʻziga xos, yetuk, ta'sirli, mahorat bilan |
| *önemli* | **kayda değer**, **belirleyici**, **kritik**, **hayati**, **esaslı** | e'tiborga molik, hal qiluvchi, oʻta muhim, tub/asosiy |
| *ilginç* | **çarpıcı**, **düşündürücü**, **dikkat çekici**, **sürükleyici** | hayratlanarli/yorqin, oʻylantiruvchi, diqqat tortuvchi, oʻziga tortuvchi |
| *açık / sade* | **yalın**, **berrak**, **duru**, **anlaşılır** | ortiqcha bezaksiz/ravon, tiniq, sof |
| *derin* | **derinlikli**, **kapsamlı**, **çok boyutlu**, **köklü** | teran, keng qamrovli, koʻp qirrali, ildizi chuqur |
| *anlatmak* | **betimlemek**, **aktarmak**, **yansıtmak**, **irdelemek** | tasvirlamoq, yetkazmoq, aks ettirmoq, chuqur tahlil qilmoq |
| *değiştirmek* | **dönüştürmek**, **şekillendirmek**, **yeniden yorumlamak** | tubdan oʻzgartirmoq, shakllantirmoq, qayta talqin qilmoq |

### Badiiy tasvir vositalari (Söz Sanatları)
| Tasvir vositasi | Ta'rifi | Turkcha adabiy misol |
|---|---|---|
| **Benzetme (Oʻxshatish)** | *gibi, kadar, andırmak* orqali | *Sözcükler bir nehir **gibi** akar.* (Soʻzlar daryo kabi oqadi.) |
| **Metafora (Istihora)** | *gibi*siz koʻchma ma'no | *Sözcükler bir çağın vicdanına **ayna tutar**.* |
| **Kişileştirme (Jonlantirish)** | Jonsiz narsaga inson xususiyati | *Rüzgâr pencerenin önünde **fısıldıyordu**.* |
| **Tezat (Qarama-qarshilik)** | Ziddiyatli tushunchalar yonma-yon | *Sessizliğin içinde **çığlık atan** bir hakikat.* |
| **Devrik cümle (Inversiya)** | Kesimni gap oʻrtasiga koʻchirish | *"**Yürüyordum** sessiz İstanbul sokaklarında akşamüstü."* |

### "Yalın" vs "Basit" — adabiyotda hal qiluvchi farq!
- **Yalın bir dil / üslup** → **maqtov!** (Sodda, ravon, ortiqcha sun'iy bezaksiz, lekin chuqur ma'noli!)
- **Basit bir dil / üslup** → koʻpincha **tanqid!** (Joʻn, yuzaki, kambagʻal.)
- Xuddi shunday: **özgün** (*original, takrorlanmas*) vs **garip/tuhaf** (*gʻalati*).

### Adabiy asarni tahlil qilish iboralari
- ***Eserde birey ile toplum arasındaki gerilim ustaca işlenmiştir.***
  *Tarjimasi:* Asarda shaxs va jamiyat oʻrtasidagi ziddiyat mahorat bilan yoritilgan.
- ***Yazarın iç monolog tekniği okura karakterin ruh dünyasını yakından tanıtır.***
  *Tarjimasi:* Muallifning ichki monolog usuli oʻquvchiga qahramonning ruhiy dunyosini yaqindan tanishtiradi.
- ***Final bölümü okurun zihninde kalıcı sorular bırakmaktadır.***
  *Tarjimasi:* Yakuniy boʻlim oʻquvchi zehnida unutilmas, teran savollar qoldirmoqda.

> Diqqat: **Uslubiy uygʻunlik (Register):** Ilmiy maqolada *"rüzgâr fısıldıyordu"* kabi badiiy metafora yozmang; badiiy hikoyada esa *"veriler ışığında özetlenmiştir"* kabi quruq byurokratik til ishlatmang. Ikkala dunyoni ajrata bilish C1 yetuklik belgisidir!`,
    examples: [
      { tr: 'Yazarın yalın ama derinlikli üslubu okuru ilk sayfadan içine çekiyor.', uz: 'Muallifning sodda, ammo teran uslubi oʻquvchini birinchi sahifadan oʻziga tortadi.', noteUz: 'yalın = maqtovli ravon soddalik' },
      { tr: 'Bu eserde çağın vicdanına ayna tutan çarpıcı gözlemler yer alıyor.', uz: 'Bu asarda davr vijdoniga oyna tutuvchi taʼsirli kuzatuvlar oʻrin olgan.', noteUz: 'Metafora (ayna tutmak) + çarpıcı' },
      { tr: 'Edebiyat, bir toplumun hafızasını geleceğe taşıyan canlı bir hazinedir.', uz: 'Adabiyot jamiyat xotirasini kelajakka eltuvchi jonli xazinadir.', noteUz: 'C1 taʼrif jumlasi + sifatdosh' },
      { tr: 'Her cümle üzerinde büyük bir titizlikle ve özenle durulduğu hissediliyor.', uz: 'Har bir jumla ustida katta sinchkovlik va eʼtibor bilan ishlangani seziladi.', noteUz: 'Majhul + adabiy baholash' },
      { tr: 'Roman, çok boyutlu karakterleri ve sürükleyici kurgusuyla dikkat çekiyor.', uz: 'Roman koʻp qirrali qahramonlari va oʻziga tortuvchi syujeti bilan eʼtiborni tortadi.', noteUz: 'kurgu = syujet/kompozitsiya; sürükleyici' },
      { tr: 'Kış akşamı pencerenin dışında rüzgâr eski şarkıları fısıldıyordu.', uz: 'Qish kechasida deraza tashqarisida shamol eski qoʻshiqlarni pichirlayotgan edi.', noteUz: 'Jonlantirish (kişileştirme)' },
      { tr: 'Dönüyordum eve, yorgun ama umutlu bir hâlde.', uz: 'Uyga qaytayotgan edim, charchagan, ammo umidvor holda.', noteUz: 'Devrik cümle (badiiy ritm uchun inversiya)' },
      { tr: 'Yazar, olayları yüzeysel geçiştirmek yerine köklerine kadar irdelemektedir.', uz: 'Muallif voqealarni yuzaki oʻtkazib yuborish oʻrniga ildizigacha chuqur tahlil qilmoqda.', noteUz: 'irdelemek = sinchiklab tahlil qilmoq' },
      { tr: 'Bu özgün çalışma, modern Türk öykücülüğünde kayda değer bir yere sahiptir.', uz: 'Bu oʻziga xos asar zamonaviy turk hikoyachiligida eʼtiborga molik oʻringa ega.', noteUz: 'özgün = original; kayda değer = eʼtiborga molik' },
      { tr: 'Öykünün sade dili basit değil, aksine berrak ve etkileyicidir.', uz: 'Hikoyaning sodda tili joʻn emas, aksincha tiniq va taʼsirlidir.', noteUz: 'yalın/sade vs basit qarama-qarshiligi' },
    ],
  },

  'c1-03': {
    explanationUz: `### Yuqori darajali akademik va publitsistik bogʻlovchilar
C1 matnlarda oddiy *"ama / çünkü / ayrıca / bu yüzden"* oʻrniga **nozik mantiqiy urgʻu va uslubiy salobat** beruvchi bogʻlovchilar ishlatiladi:

| Bogʻlovchi | Ma'nosi | Nozik vazifasi | Namuna gap |
|---|---|---|---|
| **öte yandan** | boshqa tomondan | Ikkinchi / muqobil jihatni ochadi | *Hızlıdır; **öte yandan** maliyeti yüksektir.* |
| **ne var ki** | biroq / ammo | Kutilgan natijani kesib qoʻyadigan toʻsiq | *Fikir parlaktı; **ne var ki** kaynak yetersizdi.* |
| **kaldı ki** | ustiga-ustak / qolaversa | Avvalgisidan **kuchliroq** qoʻshimcha dalil | *Zor bir iş, **kaldı ki** zamanımız da az.* |
| **-mak bir yana** | ...u yoqda tursin | Keskin kuchaytiruvchi taqqoslash | *Onaylamak **bir yana**, incelemedi bile.* |
| **bununla birlikte** | shu bilan birga | Yumshoq, diplomatik qarama-qarshilik | *Riskleri vardır; **bununla birlikte** denenmelidir.* |
| **nitekim** | darhaqiqat / chunonchi | Oldingi da'voni **real dalil** bilan tasdiqlash | *Erken çıktı; **nitekim** vaktinde yetişti.* |
| **bilhassa / özellikle** | ayniqsa | Asosiy obyektni ajratib koʻrsatish | *Bu yöntem **bilhassa** gençlerde etkilidir.* |
| **zira** | chunki / negaki | Rasmiy/adabiy sabab bogʻlovchisi | *Erteledik; **zira** şartlar uygun değildi.* |
| **aksine** | aksincha | Oldingi fikrni toʻliq rad etib teskarisini aytish | *Azalmadı; **aksine** iki kat arttı.* |
| **dolayısıyla** | natijada / shu sababli | Mantiqiy xulosa chiqarish | *Veri eksikti; **dolayısıyla** karar ertelendi.* |
| **söz gelimi / söz gelişi** | masalan / aytaylik | Misol keltirish (adabiy/rasmiy) | ***Söz gelimi**, küçük şehirlerde...* |

### Tinish belgilari qoidasi (C1 yozish siri!)
1. Ikki mustaqil gapni **öte yandan, ne var ki, bununla birlikte, dolayısıyla, nitekim, zira** bilan bogʻlaganda oldin **nuqta-vergul (;)** yoki yangi gap (.), keyin esa odatda **vergul (,)** qoʻyiladi.
2. **-mak bir yana** dan keyin **vergul (,)** va ikkinchi qismda koʻpincha **"bile"** (*hatto*) keladi:
   - *Teşekkür etmek **bir yana**, selam **bile** vermedi!*

### "Nitekim" vs "Dolayısıyla" — adashtirmang!
- **dolayısıyla** → sabab → **natija** (*Çok çalıştı; **dolayısıyla** kazandı.*)
- **nitekim** → taxmin/gap → **uni tasdiqlovchi fakt** (*Kazanacağını söylemişti; **nitekim** birinci oldu!*)

### Oddiy bogʻlovchilarni C1 ga koʻtarish jadvali
| Kundalik (A2–B1) | Akademik / Publitsistik (C1) |
|---|---|
| *ama / fakat* | **ne var ki / bununla birlikte / öte yandan** |
| *çünkü* | **zira / -ması nedeniyle** |
| *bu yüzden* | **dolayısıyla / bu bağlamda / neticede** |
| *ayrıca* | **kaldı ki / bunun yanı sıra** |

> Diqqat: **kaldı ki** oddiy *"ayrıca"* emas! U har doim *"buni qoʻyatur, bundan ham muhimrogʻi..."* degan kuchaytirilgan dalil keltirganda qoʻllaniladi: *Bu plan pahalı, **kaldı ki** uygulanabilirliği de şüpheli.*`,
    examples: [
      { tr: 'Öte yandan, bu yaklaşımın uzun vadeli sınırlılıkları da bulunmaktadır.', uz: 'Boshqa tomondan, bu yondashuvning uzoq muddatli cheklovlari ham mavjud.', noteUz: 'Ikkinchi tomonni ochuvchi bogʻlovchi' },
      { tr: 'Çözüm oldukça mantıklıydı; ne var ki saha verileriyle desteklenmedi.', uz: 'Yechim ancha mantiqli edi; biroq amaliy maʼlumotlar bilan tasdiqlanmadi.', noteUz: 'nuqta-vergul + ne var ki' },
      { tr: 'Kaldı ki, bu değişikliğin hukuki boyutu da henüz netleşmemiştir.', uz: 'Ustiga-ustak, bu oʻzgarishning huquqiy jihati ham hali aniqlashmagan.', noteUz: 'Kuchaytirilgan qoʻshimcha dalil' },
      { tr: 'Sorunu çözmek bir yana, daha da karmaşık bir hâle getirdi.', uz: 'Muammoni hal qilish u yoqda tursin, yanada murakkablashtirdi.', noteUz: '-mak bir yana (keskin taqqoslash)' },
      { tr: 'Düzenli çalışacağını söylemişti; nitekim sınavda birinci oldu.', uz: 'Muntazam oʻqishini aytgan edi; darhaqiqat imtihonda birinchi boʻldi.', noteUz: 'nitekim = dalil bilan tasdiqlash' },
      { tr: 'Projenin riskleri mevcuttur; bununla birlikte denenmeye değer.', uz: 'Loyihaning xatarlari mavjud; shu bilan birga sinab koʻrishga arziydi.', noteUz: 'Yumshoq qarama-qarshilik' },
      { tr: 'Uygulama herkes için faydalı oldu; bilhassa kırsal bölgelerdeki gençler yararlandı.', uz: 'Dastur hamma uchun foydali boʻldi; ayniqsa qishloq hududlaridagi yoshlar naf koʻrdi.', noteUz: 'bilhassa = ayniqsa' },
      { tr: 'Beklenen düşüş yaşanmadı; aksine talep geçen yıla göre arttı.', uz: 'Kutilgan pasayish yuz bermadi; aksincha talab oʻtgan yilga nisbatan oshdi.', noteUz: 'aksine = teskarisiga' },
      { tr: 'Toplantıyı ertelemek zorunda kaldık; zira gerekli belgeler yetişmedi.', uz: 'Majlisni kechiktirishga majbur boʻldik; zero zarur hujjatlar ulgurmadi.', noteUz: 'zira = rasmiy "chunki"' },
      { tr: 'Söz gelimi, küçük ölçekli işletmeler bu destekten ilk etapta faydalanabilir.', uz: 'Masalan, kichik hajmli korxonalar bu koʻmakdan birinchi bosqichda foydalanishi mumkin.', noteUz: 'söz gelimi = rasmiy "masalan"' },
    ],
  },

  'c1-04': {
    explanationUz: `### Tanqidiy maqola va akademik esse tuzilmasi (Tezis → Antitezis → Sintez)
Yuqori saviyadagi C1 esse **hissiy shiorlar** bilan emas, balki **vazmin tahlil, dalil va muvozanatli sintez** bilan yoziladi.

| Esse bosqichi | Asosiy vazifasi | Tayyor akademik qoliplar |
|---|---|---|
| **1. Kirish (Giriş)** | Mavzuning dolzarbligini va asosiy savolni qoʻyish | *Son yıllarda ... konusu akademik çevrelerde giderek daha fazla tartışılmaktadır.* |
| **2. Tezis (Gelişme 1)** | Asosiy pozitsiya, nazariya va dalillar | *Bu bağlamda öne çıkan ilk husus ...dır.* / *İlk olarak ... belirtilmelidir.* |
| **3. Antitezis (Gelişme 2)** | Qarshi qarashlarni adolat bilan koʻrib chiqish | *Buna karşılık, bazı araştırmacılar ... görüşünü savunmaktadır.* |
| **4. Sintez / Xulosa** | Ikki tomonni birlashtirgan yaxlit xulosa | *Kanaatimizce ... bütüncül bir yaklaşımla ele alınmalıdır.* |

### Shaxsiy fikrni "men"siz ifodalash (Akademik betaraflik — Hedging)
Akademik maqolada *"Ben düşünüyorum"* yoki *"Bence kesin böyle"* oʻrniga **yumshoq va ilmiy** shakllar afzal koʻriladi:
- **Kanaatimizce / Görüşümüze göre** — Fikrimizcha / qarashimizcha.
- **Gözlemlenmektedir** — Kuzatilmoqda.
- **Öne sürülmektedir / Savunulmaktadır** — Ilgari surilmoqda / himoya qilinmoqda.
- **...olduğu ileri sürülebilir.** — ...ekanligini ta'kidlash mumkin.
- **...şeklinde yorumlanabilir.** — ...tarzida talqin qilinishi mumkin.
- **...düşündürmektedir.** — ...degan fikrga olib kelmoqda (qat'iy hukm oʻrniga!).

### C1 akademik esseda muhim leksika
*bütüncül* (yaxlit, kompleks), *titizlik* (sinchkovlik), *zemin hazırlamak* (zamin yaratmoq), *olgu* (fakt / real hodisa), *yaklaşım* (yondashuv), *çerçevelemek* (ramkaga solmoq), *argüman* (dalil), *tutarsızlık* (izchil emaslik), *dönüştürücü* (oʻzgartiruvchi), *sorgulamak* (tanqidiy savol ostiga olmoq).

### Oddiy gapni C1 akademik gapga aylantirish (Solishtiring!)
- **Oddiy (B1):** *Bence bu konu önemli çünkü gelecekte çok sorun çıkacak.*
- **Akademik (C1):** *Söz konusu meselenin uzun vadeli etkileri **göz önünde bulundurulduğunda**, konunun **bütüncül bir çerçevede** ele alınması **büyük önem taşımaktadır**.*

### Namuna esse abzatsi (Qisqa model — turkcha va tarjimasi)
> **Türkçe:** Son yıllarda yapay zekânın eğitimdeki rolü giderek daha fazla tartışılmaktadır. Bu bağlamda öne çıkan ilk husus, kişiselleştirilmiş öğrenme imkânıdır. Buna karşılık, bazı uzmanlar aşırı teknoloji bağımlılığının eleştirel düşünmeyi zayıflatabileceğini savunmaktadır. Kanaatimizce teknoloji, öğretmenin yerini alan bir araç değil, eğitim sürecini destekleyen bütüncül bir unsur olarak konumlandırılmalıdır.
> **Oʻzbekcha tarjimasi:** Soʻnggi yillarda sunʼiy intellektning taʼlimdagi oʻrni tobora koʻproq muhokama qilinmoqda. Shu nuqtai nazardan ajralib turadigan birinchi jihat — shaxsiylashtirilgan taʼlim imkoniyatidir. Bunga qarshi oʻlaroq, ayrim mutaxassislar texnologiyaga haddan tashqari bogʻliqlik tanqidiy fikrlashni zaiflashtirishi mumkinligini taʼkidlamoqda. Fikrimizcha, texnologiya oʻqituvchining oʻrnini bosuvchi vosita emas, balki taʼlim jarayonini qoʻllab-quvvatlovchi yaxlit unsur sifatida koʻrilishi kerak.

> Diqqat: **Eleştirel** (*tanqidiy*) soʻzi faqat "yomonlash" emas! Akademik tilda **eleştirel düşünme** = *har bir dalilning kuchli va zaif tomonlarini xolis, isbotlangan holda tahlil qilish* demakdir.`,
    examples: [
      { tr: 'Kanaatimizce bu bulgu yeni akademik tartışmalara zemin hazırlayacaktır.', uz: 'Fikrimizcha, ushbu dalil yangi ilmiy munozaralarga zamin yaratadi.', noteUz: 'Akademik neytral pozitsiya + zemin hazırlamak' },
      { tr: 'Mesele yalnızca olguları sıralamakla değil, bütüncül bir sentezle çözülebilir.', uz: 'Masala faqat dalillarni sanash bilan emas, yaxlit sintez bilan hal qilinishi mumkin.', noteUz: 'olgu + bütüncül sentez' },
      { tr: 'Literatürde bu yaklaşımın tek başına yetersiz kaldığı sıklıkla öne sürülmektedir.', uz: 'Ilmiy adabiyotda bu yondashuv yolgʻiz oʻzi yetarli emasligi tez-tez ilgari surilmoqda.', noteUz: 'Majhul ilmiy uslub: öne sürülmektedir' },
      { tr: 'Araştırma verileri büyük bir titizlikle ve çok yönlü olarak karşılaştırılmıştır.', uz: 'Tadqiqot maʼlumotlari katta sinchkovlik bilan va koʻp qirrali tarzda solishtirilgan.', noteUz: 'titizlikle + çok yönlü' },
      { tr: 'Son yıllarda dijital etik konusu akademik çevrelerde yoğun biçimde tartışılmaktadır.', uz: 'Soʻnggi yillarda raqamli etika mavzusi ilmiy doiralarda qizgʻin muhokama qilinmoqda.', noteUz: 'Klassik esse kirish jumlasi' },
      { tr: 'Buna karşılık, bazı düşünürler geleneksel yöntemlerin hâlâ geçerli olduğunu savunmaktadır.', uz: 'Bunga qarshi oʻlaroq, ayrim mutafakkirlar anʼanaviy usullar hanuz dolzarb ekanini himoya qilmoqda.', noteUz: 'Antitezis qismi qolipi' },
      { tr: 'Bu durum, mevcut kuramların yeniden sorgulanması gerektiğini düşündürmektedir.', uz: 'Bu holat mavjud nazariyalarni qayta koʻrib chiqish kerakligini anglatmoqda.', noteUz: 'Hedging: düşündürmektedir' },
      { tr: 'Sunulan argümanlar arasındaki küçük tutarsızlıklar metnin ikna gücünü zayıflatmaktadır.', uz: 'Taqdim etilgan dalillar oʻrtasidagi kichik nomuvofiqliklar matnning ishontirish kuchini pasaytirmoqda.', noteUz: 'Tanqidiy tahlil iborasi' },
      { tr: 'Özetle, kuram ile uygulama arasındaki dengenin korunması belirleyici bir ölçüttür.', uz: 'Xulosa qilib aytganda, nazariya va amaliyot oʻrtasidagi muvozanatni saqlash hal qiluvchi mezondir.', noteUz: 'Sintez / xulosa jumlasi' },
      { tr: 'Söz konusu eğilim yalnızca yerel değil, küresel ölçekte değerlendirilmelidir.', uz: 'Mazkur tendensiya faqat mahalliy emas, balki global miqyosda baholanishi kerak.', noteUz: 'yalnızca ... değil, ... ölçekte' },
    ],
  },

  'c1-05': {
    explanationUz: `### Diplomatik, huquqiy va shartnoma tili (Sözleşme ve Diplomasi)
Xalqaro shartnomalar, memorandumlar va diplomatik bayonotlarda **har bir soʻz huquqiy kuchga ega**. Noaniqlikka yoʻl qoʻyilmaydi va maxsus qat'iy qoliplar qoʻllaniladi.

| Huquqiy / diplomatik qolip | Oʻzbekcha ma'nosi | Shartnoma moddasi misoli |
|---|---|---|
| **-mak üzere** | ...maqsadida / ...uchun | *İş birliğini geliştirmek **üzere** mutabakata varılmıştır.* |
| **-mak kaydıyla / şartıyla** | ...sharti bilan | *Gizlilik esaslarına uyulmak **kaydıyla** paylaşılabilir.* |
| **...uyarınca / gereğince** | ...ga muvofiq / ...ga binoan | *Sözleşmenin 4. maddesi **uyarınca**...* |
| **...kapsamında** | ...doirasida | *Bu anlaşma **kapsamında** yürütülen projeler...* |
| **...hâlinde / durumunda** | ...taqdirda / ...holatida | *İhlal **hâlinde** sözleşme feshedilir.* |
| **-dan / -den itibaren** | ...dan boshlab | *İmza tarihinden **itibaren** geçerlidir.* |
| **...saklı kalmak kaydıyla** | ...huquqi saqlangan holda | *Yasal haklar **saklı kalmak kaydıyla**...* |
| **...taahhüt eder** | ...majburiyatini oladi | *Yüklenici, zamanında teslim etmeyi **taahhüt eder**.* |

### Eng muhim huquqiy / diplomatik atamalar
- **taraflar** — tomonlar (shartnoma subyektlari)
- **yükümlülük** — majburiyat (*yasal yükümlülük* = qonuniy majburiyat)
- **mutabakat** — kelishuv, hamjihatlik (*mutabakata varmak* = kelishuvga erishmoq)
- **yürürlüğe girmek** — kuchga kirmoq (*yürürlükten kalkmak* = kuchini yoʻqotmoq)
- **feshetmek** — bekor qilmoq (*sözleşmenin feshi* = shartnomani bekor qilish)
- **müzakere** — muzokara (*müzakereleri sürdürmek*)
- **uzlaşı** — murosa / konsensus
- **gizlilik hükmü** — maxfiylik bandi
- **mücbir sebep** — fors-major (bartaraf etib boʻlmaydigan holat)

### Diplomatik yumshoqlik san'ati (Tactful Diplomacy)
Diplomatiyada keskin *"Hayır / Reddettik / Yanlış yaptınız"* oʻrniga **vazmin majhul va neytral iboralar** qoʻllaniladi:
- *Reddettik.* ❌ → ***Mevcut koşullar altında uygun görülmemiştir.*** ✅
- *Bunu yapmalısınız.* ❌ → ***Bu hususun ivedilikle değerlendirilmesi önem taşımaktadır.*** ✅
- *Anlaşamadık.* ❌ → ***Taraflar bazı başlıklarda görüş alışverişini sürdürme kararı almıştır.*** ✅

### "-mak üzere" ning 2 xil ma'nosini farqlang!
1. **Maqsad (rasmiy/diplomatik):** *Ortak bir fon oluşturmak **üzere** bir araya geldiler.* (tashkil etish uchun)
2. **Aynan yaqin harakat (barcha uslublarda):** *Toplantı başlamak **üzere**.* (boshlanish arafasida!)

> Diqqat: Huquqiy matnda **hükümler** (*moddalar/qoidalar*) va **esaslar** (*tamoyillar*) soʻzlari qat'iy tartibda ishlatiladi; *uyarınca* har doim **kelishiksiz** ot/izafetdan keyin keladi: *ilgili kanun **uyarınca*** ✅.`,
    examples: [
      { tr: 'Gizlilik esaslarına uyulmak kaydıyla tüm teknik belgeler paylaşılabilir.', uz: 'Maxfiylik tamoyillariga rioya qilish sharti bilan barcha texnik hujjatlar ulashilishi mumkin.', noteUz: '-mak kaydıyla (sharti bilan)' },
      { tr: 'Taraflar eğitim alanında iş birliğini artırmak üzere mutabakata varmıştır.', uz: 'Tomonlar taʼlim sohasida hamkorlikni oshirish boʻyicha kelishuvga erishgan.', noteUz: 'Maqsad maʼnosida: -mak üzere' },
      { tr: 'İlgili madde uyarınca tarafların yasal yükümlülükleri açıkça belirlenmiştir.', uz: 'Tegishli moddaga muvofiq tomonlarning qonuniy majburiyatlari aniq belgilangan.', noteUz: 'uyarınca = ga muvofiq' },
      { tr: 'İşbu sözleşme imzalandığı tarihten itibaren yürürlüğe girecektir.', uz: 'Ushbu shartnoma imzolangan sanadan boshlab kuchga kiradi.', noteUz: 'işbu = mazkur/ushbu; yürürlüğe girmek' },
      { tr: 'Hükümlerin ihlali hâlinde tarafımız sözleşmeyi tek taraflı feshedebilir.', uz: 'Qoidalar buzilgan taqdirda tomonimiz shartnomani bir tomonlama bekor qilishi mumkin.', noteUz: 'hâlinde + feshetmek' },
      { tr: 'Tüm yasal haklar saklı kalmak kaydıyla ek süre tanınmıştır.', uz: 'Barcha qonuniy huquqlar saqlangan holda qoʻshimcha muddat berilgan.', noteUz: 'Klassik huquqiy band' },
      { tr: 'Öneri, mevcut koşullar altında şimdilik uygun görülmemiştir.', uz: 'Taklif mavjud sharoitlarda hozircha maʼqul koʻrilmagan.', noteUz: 'Diplomatik yumshoq rad etish' },
      { tr: 'Mücbir sebepler dışında teslimat tarihinin ertelenmesi mümkün değildir.', uz: 'Fors-major holatlardan tashqari yetkazib berish sanasini kechiktirish mumkin emas.', noteUz: 'mücbir sebep = fors-major' },
      { tr: 'Toplantı başlamak üzere, lütfen delegeler salondaki yerlerini alsın.', uz: 'Majlis boshlanish arafasida, iltimos delegatlar zaldagi joylarini egallashsin.', noteUz: '-mak üzere (yaqin harakat maʼnosi)' },
      { tr: 'Uzlaşı sağlamak amacıyla taraflar görüş alışverişini yapıcı biçimde sürdürmektedir.', uz: 'Murosa topish maqsadida tomonlar konstruktiv fikr almashishni davom ettirmoqda.', noteUz: 'uzlaşı = konsensus/murosa' },
    ],
  },

  'c1-06': {
    explanationUz: `### Notiqlik, ritorika va ishontirish san'ati (Hitabet ve İkna)
Ta'sirli notiq faqat toʻgʻri grammatikani emas, balki **ritm, takror, kontrast, savol va pauzani** ongli boshqaradi. Turk notiqligida quyidagi qoliplar auditoriya diqqatini bir zumda oʻziga tortadi:

### Eng kuchli 6 ta ritorik qolip
| Qolip | Oʻzbekcha | Nutqdagi ta'siri / Misol |
|---|---|---|
| **Ne kadar ... olursa olsun** | Qanchalik ... boʻlmasin | *Söz konusu mesele **ne kadar karmaşık olursa olsun**, çözüm mümkündür.* |
| **Gerek ... gerek(se) ...** | Ham ..., ham ... (rasmiy) | ***Gerek** bireysel **gerekse** kurumsal düzeyde sorumluluk almalıyız.* |
| **Yalnızca ... değil, aynı zamanda ...** | Faqat ... emas, balki ... ham | *Bu **yalnızca** bir hedef **değil, aynı zamanda** ortak bir sorumluluktur.* |
| **Ne ... ne (de) ...** | Na ..., na ... | ***Ne** korku **ne de** belirsizlik bizi durdurabilir.* |
| **Sadece ... ile değil, ... ile de** | Faqat ... bilan emas, ... bilan ham | *Sözlerimizle değil, eylemlerimizle de örnek olmalıyız.* |
| **Şunu unutmamak gerekir ki...** | Shuni unutmaslik kerakki... | *Şunu unutmamak gerekir ki, güven uzun sürede inşa edilir.* |

### Uchlik qoida (Anafora / Ritmik takror)
Buyuk notiqlar asosiy gʻoyani xotiraga muhrlash uchun gap boshini **uch marta** bir xil soʻz bilan boshlaydi:
- *"Daha **açık** bir iletişim, daha **güçlü** bir güven ve daha **kalıcı** bir başarı..."*
- *"Bugün **cesaretle** konuşuyor, **akılla** planlıyor ve **kararlılıkla** ilerliyoruz."*

### Ritorik savol (Sözde Soru) — javob talab qilmaydigan kuchli urgʻu!
- *Geleceğimizi başkalarının ellerine bırakmaya **razı olabilir miyiz**?* (Albatta yoʻq!)
- *Değişimden korkarak ilerlemek **mümkün müdür**?* (Yoʻq!)

### Auditoriyadagi e'tirozga diplomatik javob
- *Tespitinizde **haklılık payı olmakla birlikte**, bir de uzun vadeli etkileri değerlendirelim.*
- *Bu kaygıyı **derinden anlıyorum**; tam da bu nedenle şeffaf bir yol haritası sunuyoruz.*

### Notiqning 3 ta oltin texnikasi
1. **Es verme (ma'noli sukut):** Muhim gapdan oldin va keyin 1–2 soniya toʻxtang.
2. **Vurgu (urgʻu):** Oʻzingiz tanlagan asosiy soʻzni (*yalnızca, bugün, birlikte*) biroz sekinroq va tiniqroq ayting.
3. **Kapanış çağrısı (yakuniy da'vat):** Nutqni aniq harakat chaqirigʻi bilan tugating (*"Gelin bu adımı bugün birlikte atalım!"*).

### Oddiy gap vs Notiqlik (Hitabet) uslubi
- **Oddiy:** *Bu zor ama birlikte başarabiliriz.*
  *Tarjimasi:* Bu qiyin, lekin birga uddalay olamiz.
- **Notiqlik (C1):** *Bu yol **ne kadar zorlu olursa olsun**, **gerek** bilgimiz **gerekse** kararlılığımızla hedefimize ulaşacağız; çünkü bu **yalnızca** bir proje **değil, aynı zamanda** ortak geleceğimizdir!*
  *Tarjimasi:* Bu yoʻl qanchalik mashaqqatli boʻlmasin, ham bilimimiz, ham qatʼiyatimiz bilan maqsadimizga erishamiz; chunki bu faqat bir loyiha emas, balki umumiy kelajagimizdir!

> Diqqat: **Hitabet** — bu baland ovozda yoki tez gapirish emas! Vazmin temp, aniq mantiq va auditoriya bilan koʻz aloqasi eng yuqori ishontirish kuchini beradi.`,
    examples: [
      { tr: 'Sorun ne kadar büyük olursa olsun, doğru stratejiyle mutlaka aşılabilir.', uz: 'Muammo qanchalik katta boʻlmasin, toʻgʻri strategiya bilan albatta yengib oʻtilishi mumkin.', noteUz: 'ne kadar ... olursa olsun' },
      { tr: 'Bu yalnızca bir proje değil, aynı zamanda geleceğe bırakacağımız ortak bir mirastır.', uz: 'Bu faqat bir loyiha emas, balki kelajakka qoldiradigan umumiy merosimizdir.', noteUz: 'yalnızca ... değil, aynı zamanda ...' },
      { tr: 'Tespitinizde haklılık payı olmakla birlikte farklı bir boyutu da göz önüne almalıyız.', uz: 'Kuzatuvingizda jon bor, ammo boshqa jihatni ham hisobga olishimiz kerak.', noteUz: 'Diplomatik eʼtirozni yumshatish' },
      { tr: 'Gerek öğrenciler gerekse öğretmenler bu yenilikten önemli ölçüde faydalanmaktadır.', uz: 'Ham talabalar, ham oʻqituvchilar bu yangilikdan sezilarli darajada foydalanmoqda.', noteUz: 'gerek ... gerekse ... (rasmiy juft)' },
      { tr: 'Daha açık bir iletişim, daha güçlü bir güven ve daha kalıcı bir başarı hedefliyoruz.', uz: 'Yanada ochiq muloqot, yanada mustahkam ishonch va yanada barqaror muvaffaqiyatni koʻzlayapmiz.', noteUz: 'Uchlik qoida (Anafora)' },
      { tr: 'Değişimden korkarak yeni ufuklara ulaşmamız gerçekten mümkün müdür?', uz: 'Oʻzgarishdan qoʻrqib yangi ufqlarga erishishimiz chindan ham mumkinmi?', noteUz: 'Ritorik savol (javob — "yoʻq")' },
      { tr: 'Şunu unutmamak gerekir ki, gerçek liderlik en zor anlarda belli olur.', uz: 'Shuni unutmaslik kerakki, haqiqiy liderlik eng qiyin lahzalarda namoyon boʻladi.', noteUz: 'Taʼsirli kirish / xulosa qolipi' },
      { tr: 'Ne zaman baskısı ne de belirsizlik ortak kararlılığımızı sarsabilir.', uz: 'Na vaqt bosimi, na noaniqlik umumiy qatʼiyatimizni larzaga sola oladi.', noteUz: 'ne ... ne de ... (boʻlishli feʼl!)' },
      { tr: 'Bu kaygıyı derinden anlıyorum; tam da bu nedenle şeffaf bir süreç yürütüyoruz.', uz: 'Bu xavotirni chuqur tushunaman; aynan shu sababli shaffof jarayon olib boryapmiz.', noteUz: 'tam da bu nedenle = aynan shu sababli' },
      { tr: 'Öyleyse gelin, sözü eyleme dönüştüren bu adımı bugün birlikte atalım!', uz: 'Unda keling, soʻzni amaliyotga aylantiruvchi bu qadamni bugun birga tashlaylik!', noteUz: 'Yakuniy daʼvat (call to action)' },
    ],
  },

  'c1-07': {
    explanationUz: `### "Yalancı Dostlar" (Soxta doʻst soʻzlar) — turk va oʻzbek tillari orasidagi tuzoqlar!
Oʻzbek va turk tillari qardosh boʻlgani uchun minglab umumiy ildizli soʻzlar oʻrganishni tezlashtiradi. **Ammo** asrlar davomida ayrim soʻzlarning ma'nosi **butunlay boshqa tomonga** siljib ketgan. Ularni bilish tushunmovchilik va noqulay vaziyatlardan 100% saqlaydi!

| Turkcha soʻz | Oʻzbekchada oʻxshaydi... | **Haqiqiy turkcha ma'nosi** | Oʻzbekcha ma'noni turkchada qanday aytiladi? |
|---|---|---|---|
| **bekâr** | bekor (ishsiz) | **boʻydoq / turmush qurmagan** | *boş / işsiz* |
| **yavaş** | yuvosh | **sekin** | *sakin / uysal* |
| **kardeş** | qardosh | **aka / uka / opa / singil** | *soydaş / kardeş halk* |
| **bayan** | bayon | **ayol / xonim** (rasmiy: *hanımefendi*) | *beyan / ifade* |
| **tuhaf** | tuhfa | **gʻalati / ajablanarli** | *hediye / armağan* |
| **yaramaz** | yaramas (yomon) | **shoʻx / toʻpolonchi** (bolaga nisbatan) | *işe yaramaz / kötü* |
| **hasta** | xasta (ogʻir) | **har qanday kasal / shamollagan** | *ağır hasta* |
| **ocak** | oʻchoq | **yanvar oyi** (va plita/oʻchoq) | *ocak* |
| **düşünmek** | tushunmoq | **oʻylamoq / fikrlamoq** | *anlamak!* |
| **sıra** | sira (hech) | **navbat / parta / qator** | *asla / hiç* |
| **kızmak** | qizmoq | **jahli chiqmoq / xafa boʻlmoq** | *ısınmak* |
| **çirkin** | chirkin (chirigan) | **xunuk / koʻrimsiz** | *çürük* |
| **misal / örnek** | misol | **misol / namuna** *(koʻplik: **misaller**)* | *örnek* |
| **subay** | *(adashmang: "soʻy/bosh" emas)* | **ofitser / zobit** | *askerî yetkili / subay* |

### Eng kulgili va eng xavfli 3 ta real xato!
1. *"Beni **düşündün** mü?"* → "Meni tushundingmi?" **EMAS!** Bu **"Meni oʻyladingmi?"** degani! ("Tushundingmi?" = *Beni **anladın** mı?*)
2. *"Biraz **yavaş** konuşun."* → "Yuvosh gapiring" **EMAS!** Bu **"Sekinroq gapiring"** degani!
3. *"Kardeşim **bekâr**."* → "Qardoshim bekor/ishsiz" **EMAS!** Bu **"Ukam hali uylanmagan"** degani!

### Grammatik "soxta doʻstlar" (Qoʻshimchalar taqqoslashi)
| Oʻzbekcha shakl | Turkcha mosligi | Muhim farq |
|---|---|---|
| **-yapman** (*kelyapman*) | **-(ı/i/u/ü)yorum** (*geliyorum*) | 4 xil unli + *a/e* torayishi |
| **-gan** (*kelgan / oʻqigan*) | **-(y)an** / **-dığım** | Subyekt (*gelen*) vs Obyekt (*okuduğum*) |
| **-moqchiman** (*bormoqchiman*) | **-mak istiyorum** (*gitmek istiyorum*) | Birikma fe'l |
| **-roq** (*kattaroq*) | **daha + sifat** (*daha büyük*) | Sifat oʻzgarmaydi! |
| **-dan** (*soʻradim*) | **-a/-e** (*öğretmene sordum*) | *sormak* joʻnalish oladi! |
| **-ka/-qa/-ga** (*menga*) | **bana / sana** | *ben+a=bana, sen+a=sana* |

> Diqqat: **Oʻzbekcha "oʻchoq" va "yanvar"**: *Ocak ayında doğdum* = "Yanvar oyida tugʻilganman". **Yana bir soʻz — "çalışmak":** u ham *"ishlamoq"*, ham *"oʻqimoq/dars qilmoq"*, ham *"harakat qilmoq"* (*öğrenmeye çalışıyorum*) degan 3 ma'noni beradi!`,
    examples: [
      { tr: 'Özür dilerim, biraz yavaş konuşabilir misiniz? Not alıyorum.', uz: 'Uzr, biroz sekinroq gapira olasizmi? Qayd yozyapman.', noteUz: 'yavaş = sekin (yuvosh emas!)' },
      { tr: 'Ağabeyim evli, küçük kardeşim ise henüz bekâr.', uz: 'Akam uylangan, kichik ukam esa hali boʻydoq.', noteUz: 'bekâr = boʻydoq (bekor/ishsiz emas!)' },
      { tr: 'Bu durumu bana anlatınca gerçekten çok tuhaf geldi.', uz: 'Bu holatni menga aytib berganida chindan ham juda gʻalati tuyuldi.', noteUz: 'tuhaf = gʻalati (tuhfa/sovgʻa emas!)' },
      { tr: 'Küçük yeğenim çok sevimli ama biraz yaramaz.', uz: 'Kichkina jiyanim juda yoqimtoy, lekin biroz shoʻx.', noteUz: 'yaramaz = shoʻx / toʻpolonchi' },
      { tr: 'Senin ne demek istediğini anladım, şimdi biraz düşüneyim.', uz: 'Nima demoqchi ekaningni tushundim, endi biroz oʻylab koʻray.', noteUz: 'anlamak = tushunmoq; düşünmek = oʻylamoq!' },
      { tr: 'Lütfen bana kızma, sadece şaka yapmak istedim.', uz: 'Iltimos mendan jahling chiqmasin, shunchaki hazillashmoqchi edim.', noteUz: 'kızmak = jahli chiqmoq (qizmoq emas!)' },
      { tr: 'Marketin kasasında uzun bir sıra vardı, on dakika bekledik.', uz: 'Doʻkon kassasida uzun navbat bor edi, oʻn daqiqa kutdik.', noteUz: 'sıra = navbat / parta / qator' },
      { tr: 'Elmalar çürük değil ama bu çizim biraz çirkin olmuş.', uz: 'Olmalar chirigan emas, lekin bu chizma biroz xunuk chiqibdi.', noteUz: 'çürük = chirigan; çirkin = xunuk' },
      { tr: 'Bu konuyu Türkçe öğretmenime sordum, hemen açıkladı.', uz: 'Bu mavzuni turk tili oʻqituvchimdan soʻradim, darhol tushuntirdi.', noteUz: 'sormak → -a/-e (grammatik farq)' },
      { tr: 'Ortak kökler öğrenmeyi hızlandırır ama anlam kaymalarına dikkat edilmelidir.', uz: 'Umumiy ildizlar oʻrganishni tezlashtiradi, ammo maʼno siljishlariga eʼtibor berish kerak.', noteUz: 'Qiyosiy tilshunoslik xulosasi' },
    ],
  },

  'c1-08': {
    explanationUz: `### Biznes, iqtisodiyot, startap va liderlik tili
Xalqaro kompaniyalar, boshqaruv kengashlari va strategik uchrashuvlarda faol qoʻllaniladigan **turk biznes iboralari**:

| Biznes iborasi | Oʻzbekcha ma'nosi | Kontekstual misol |
|---|---|---|
| **katma değer üretmek** | qoʻshilgan qiymat yaratmoq | *Yerli yazılım yüksek **katma değer üretmektedir**.* |
| **yol haritası çizmek** | yoʻl xaritasi belgilamoq | *Yeni çeyrek için net bir **yol haritası çizdik**.* |
| **rekabet avantajı** | raqobat ustunligi | *Müşteri deneyimi kalıcı **rekabet avantajı** sağlar.* |
| **sürdürülebilir büyüme** | barqaror oʻsish | ***Sürdürülebilir büyüme** temel stratejimizdir.* |
| **veriler ışığında** | ma'lumotlar asosida | *Pazar **verileri ışığında** yatırım kararı alındı.* |
| **risk yönetimi** | xatarlarni boshqarish | *Etkili **risk yönetimi** krizleri önler.* |
| **paydaş** | manfaatdor tomon (stakeholder) | *Tüm **paydaşlarla** şeffaf iletişim kurmalıyız.* |
| **ölçeklenebilir** | kengaytiriladigan (scalable) | ***Ölçeklenebilir** bir iş modeli geliştirdik.* |
| **geri dönüş (ROI / feedback)** | samara / fikr-mulohaza | *Yatırımın **geri dönüşü** beklentiyi aştı.* |
| **pazar payı** | bozor ulushi | *İki yılda **pazar payımızı** iki katına çıkardık.* |

### Liderlik va strategiya tili (C1 uslubiy qoliplar)
- ***Kriz dönemlerini bir tehdit değil, dönüşüm ve öğrenme fırsatı olarak görmek.***
  *Tarjimasi:* Inqiroz davrlarini tahdid emas, balki yangilanish va oʻrganish imkoniyati sifatida koʻrish.
- ***Yenilikçi düşünceyi kurum kültürünün merkezine yerleştirmek.***
  *Tarjimasi:* Innovatsion fikrlashni tashkilot madaniyatining markaziga joylashtirish.
- ***Çalışanların yetkinliklerini geliştirmeye uzun vadeli yatırım yapmak.***
  *Tarjimasi:* Xodimlarning salohiyatini oshirishga uzoq muddatli sarmoya kiritish.
- ***Kısa vadeli kâr yerine uzun vadeli değer yaratmaya odaklanmak.***
  *Tarjimasi:* Qisqa muddatli foyda oʻrniga uzoq muddatli qiymat yaratishga eʼtibor qaratish.

### Zamonaviy biznes atamalari juftligi
- **girişimci** (tadbirkor / entrepreneur) vs **girişim / start-up** (yangi biznes loyiha)
- **yatırımcı** (investor) vs **fon sağlamak** (mablagʻ jalb qilmoq)
- **iş insanı** (ishbilarmon — zamonaviy gender-neytral shakl!)
- **öngörü** (oldindan koʻra bilish / foresight) vs **öngörülü** (uzoqni koʻra biladigan)
- **verimlilik** (samaradorlik / efficiency) vs **etkinlik** (natijadorlik / effectiveness)

### Strategik yigʻilishda foydali kirish va qaror qoliplari
- ***Bu çeyrekte öncelikli hedeflerimizi üç ana başlıkta topladık.***
  *Tarjimasi:* Bu chorakdagi ustuvor maqsadlarimizni uch asosiy bandga jamladik.
- ***Elde edilen rakamlar ışığında kaynak dağılımını yeniden gözden geçirmemiz gerekiyor.***
  *Tarjimasi:* Olingan raqamlar asosida resurs taqsimotini qayta koʻrib chiqishimiz zarur.
- ***Kararımızı uygulanabilirlik ve maliyet-fayda dengesi açısından değerlendirelim.***
  *Tarjimasi:* Qarorimizni amaliy qoʻllanilishi hamda xarajat–foyda muvozanati nuqtai nazaridan baholaylik.

> Diqqat: **İşletme** (*korxona / menejment*), **şirket** (*kompaniya*), **kurum** (*tashkilot/muassasa*), **sektör** (*soha/tarmoq*) soʻzlari biznes matnlarda oʻz oʻrnida ishlatiladi. Shuningdek *"dönüşüm"* = transformatsiya (tub yangilanish), *"büyüme"* = oʻsish.`,
    examples: [
      { tr: 'Güncel pazar verileri ışığında yeni bir yol haritası çizilmiştir.', uz: 'Joriy bozor maʼlumotlari asosida yangi yoʻl xaritasi belgilandi.', noteUz: 'veriler ışığında + yol haritası' },
      { tr: 'Yenilikçi girişimler ülke ekonomisine yüksek katma değer sağlamaktadır.', uz: 'Innovatsion startaplar mamlakat iqtisodiyotiga yuqori qoʻshilgan qiymat keltirmoqda.', noteUz: 'katma değer = added value' },
      { tr: 'Güçlü bir öngörü, belirsizlik dönemlerinde liderlere yön gösterir.', uz: 'Kuchli oldindan koʻra bilish noaniqlik davrlarida liderlarga yoʻl koʻrsatadi.', noteUz: 'öngörü = foresight' },
      { tr: 'Kalıcı rekabet avantajı ancak müşteri güveni ve kaliteyle elde edilir.', uz: 'Barqaror raqobat ustunligi faqat mijoz ishonchi va sifat bilan qoʻlga kiritiladi.', noteUz: 'rekabet avantajı' },
      { tr: 'Tüm paydaşların görüşleri alınarak şeffaf bir süreç yürütülmüştür.', uz: 'Barcha manfaatdor tomonlarning fikrlari olinib shaffof jarayon olib borilgan.', noteUz: 'paydaş = stakeholder' },
      { tr: 'Ölçeklenebilir iş modelimiz sayesinde yeni pazarlara hızla açıldık.', uz: 'Kengaytiriladigan biznes modelimiz sharofati bilan yangi bozorlarga tez chiqdik.', noteUz: 'ölçeklenebilir = scalable' },
      { tr: 'Etkin bir risk yönetimi, beklenmedik krizlerin etkisini en aza indirir.', uz: 'Samarali xatarlarni boshqarish kutilmagan inqirozlar taʼsirini eng kamga tushiradi.', noteUz: 'en aza indirmek = minimallashtirmoq' },
      { tr: 'Liderler krizi bir tehdit değil, kurumsal dönüşüm fırsatı olarak görmelidir.', uz: 'Liderlar inqirozni tahdid emas, tashkiliy yangilanish imkoniyati sifatida koʻrishlari kerak.', noteUz: 'dönüşüm fırsatı' },
      { tr: 'Son iki yılda pazar payımızı %18 oranında büyütmeyi başardık.', uz: 'Soʻnggi ikki yilda bozor ulushimizni 18% ga oshirishga erishdik.', noteUz: 'pazar payı = market share' },
      { tr: 'Kısa vadeli kazançlar yerine sürdürülebilir büyümeye odaklanıyoruz.', uz: 'Qisqa muddatli foyda oʻrniga barqaror oʻsishga eʼtibor qaratyapmiz.', noteUz: 'sürdürülebilir büyüme' },
    ],
  },

  'c1-09': {
    explanationUz: `### Tarixiy, madaniy va falsafiy nutq qoliplari
Allomalar, umumiy turk–oʻzbek merosi, adabiyot va falsafiy gʻoyalar haqida C1 darajada soʻzlashda **kontekstual koʻmakchilar** nutqqa teranlik va akademik salobat beradi:

| Qolip | Oʻzbekcha ma'nosi | Misol |
|---|---|---|
| **...bağlamında** | ...kontekstida / doirasida | *Tarihsel **bağlamında** ele alınmalıdır.* |
| **...ışığında** | ...nuri ostida / asosida | *Bu bulgular **ışığında** yeniden değerlendirelim.* |
| **...vesilesiyle** | ...munosabati bilan | *Bu sempozyum **vesilesiyle** bir araya geldik.* |
| **aradan ... geçmesine rağmen** | oradan ... oʻtishiga qaramay | *Aradan **yüzyıllar geçmesine rağmen** unutulmadı.* |
| **...-dan ...-a uzanan** | ...dan ...gacha choʻzilgan | *Ali Kuşçu’**dan** Mimar Sinan’**a uzanan** miras.* |
| **...yüzyıllar boyunca** | asrlar davomida | ***Yüzyıllar boyunca** insanlığa ışık tutmuştur.* |
| **...kök salmak** | chuqur ildiz otmoq | *Bu gelenek Anadolu’da **kök salmıştır**.* |
| **...çağlar ötesi** | davrlardan ustun / boqiy | *Mevlânâ’nın **çağlar ötesi** mesajı...* |

### Umumiy turk–oʻzbek tarixiy va madaniy merosi leksikasi
- **hoşgörü** — bagʻrikenglik (*Mevlânâ’nın hoşgörü felsefesi*)
- **ortak kültürel miras** — umumiy madaniy meros
- **kalıcı iz bırakmak** — unutilmas / boqiy iz qoldirmoq
- **bilim ve düşünce dünyası** — ilm va tafakkur olami
- **rehberlik etmek / ışık tutmak** — yoʻl-yoʻriq koʻrsatmoq / nur sochmoq
- **çağdaş** — zamonaviy / davrga hamnafas
- **kadim** — qadimiy, azaliy (*kadim medeniyet* — qadimiy sivilizatsiya)
- **kuşaktan kuşağa aktarmak** — avloddan avlodga yetkazmoq

### Tarixiy shaxslar misolida C1 tasvir uslubi
- **Ali Kuşçu:** *Uluğ Bey Rasathanesi’nden İstanbul’a uzanan bir bilim köprüsü kuran büyük astronom ve matematikçi.*
  *Tarjimasi:* Ali Qushchi — Ulugʻbek rasadxonasidan Istanbulgacha ilm koʻprigini qurgan buyuk astronom va matematik.
- **Ali Şîr Nevâî / Yunus Emre:** *Söze ruh katan, insan sevgisi ve güzel ahlakı çağlar ötesi bir dille dile getiren büyük düşünürler.*
  *Tarjimasi:* Alisher Navoiy / Yunus Emre — Soʻzga ruh berib, insonparvarlik va goʻzal axloqni davrlardan ustun tilda tarannum etgan buyuk mutafakkirlar.
- **Mimar Sinan:** *Osmanlı mimarisinin zirvesini inşa eden, taşlara estetik ve mühendislik dehası kazandıran eşsiz sanatkâr.*
  *Tarjimasi:* Meʼmor Sinon — Usmonli meʼmorchiligining choʻqqisini yaratib, toshlarga estetik va muhandislik dahosini baxsh etgan betakror sanʼatkor.

### Oddiy gap vs Tarixiy-falsafiy C1 gap
- **Oddiy:** *Mevlânâ çok eski zamanda yaşadı ama hâlâ seviliyor.*
  *Tarjimasi:* Mavlono juda qadim zamonda yashagan, lekin hanuz seviladi.
- **C1:** *Aradan yüzyıllar geçmesine rağmen Mevlânâ’nın hoşgörü ve insan sevgisi eksenindeki çağlar ötesi felsefesi, tarihsel bağlamından kopmadan güncelliğini korumaktadır.*
  *Tarjimasi:* Oradan asrlar oʻtishiga qaramay, Mavlononing bagʻrikenglik va inson sevgisiga asoslangan boqiy falsafasi tarixiy kontekstidan uzilmasdan oʻz dolzarbligini saqlamoqda.

> Diqqat: **bağlam** soʻzini oʻzbekchaga *"bogʻlanish"* deb emas, **"kontekst"** deb tarjima qiling. Bir asarni, fikrni yoki hodisani oʻz davri muhitida tahlil qilishda eng toʻgʻri akademik atamadir.`,
    examples: [
      { tr: 'Bu kavram, tarihsel bağlamında incelendiğinde çok daha derin anlaşılır.', uz: 'Bu tushuncha tarixiy kontekstda oʻrganilganda ancha chuqurroq anglashiladi.', noteUz: 'tarihsel bağlamında = tarixiy kontekstda' },
      { tr: 'Aradan asırlar geçmesine rağmen hoşgörü felsefesi güncelliğini korumaktadır.', uz: 'Oradan asrlar oʻtishiga qaramay bagʻrikenglik falsafasi dolzarbligini saqlamoqda.', noteUz: 'güncelliğini korumak = dolzarbligini saqlamoq' },
      { tr: 'Ali Kuşçu’dan Mimar Sinan’a uzanan ortak bilim mirasımız çok zengindir.', uz: 'Ali Qushchidan Meʼmor Sinongacha choʻzilgan umumiy ilm merosimiz juda boydir.', noteUz: '-dan ... -a uzanan' },
      { tr: 'Bu uluslararası konferans vesilesiyle iki kardeş ülkenin araştırmacıları buluşmuştur.', uz: 'Ushbu xalqaro konferensiya munosabati bilan ikki qardosh davlat tadqiqotchilari uchrashdi.', noteUz: 'vesilesiyle = munosabati bilan' },
      { tr: 'Büyük düşünürlerin eserleri, çağlar ötesi bir dille insanlığa ışık tutmaktadır.', uz: 'Buyuk mutafakkirlarning asarlari davrlardan ustun til bilan insoniyatga nur sochmoqda.', noteUz: 'çağlar ötesi + ışık tutmak' },
      { tr: 'Kadim İpek Yolu, ticaretin yanı sıra fikirlerin ve sanatın da köprüsü olmuştur.', uz: 'Qadimiy Ipak yoʻli savdo bilan birga gʻoyalar va sanʼatning ham koʻprigi boʻlgan.', noteUz: 'kadim = qadimiy; -ın yanı sıra' },
      { tr: 'Sözlü edebiyat geleneğimiz kuşaktan kuşağa özenle aktarılmıştır.', uz: 'Ogʻzaki adabiyot anʼanamiz avloddan avlodga eʼtibor bilan yetkazilgan.', noteUz: 'kuşaktan kuşağa aktarmak' },
      { tr: 'Yeni arkeolojik bulgular ışığında bölgenin tarihi yeniden yazılmaktadır.', uz: 'Yangi arxeologik topilmalar asosida hudud tarixi qayta yozilmoqda.', noteUz: 'bulgular ışığında' },
      { tr: 'Yunus Emre’nin sevgi ve birlik anlayışı Anadolu’da yüzyıllardır kök salmıştır.', uz: 'Yunus Emroning muhabbat va birlik qarashi Anadoluda asrlar davomida ildiz otgan.', noteUz: 'kök salmak = ildiz otmoq' },
      { tr: 'Bu eşsiz eserler, insanlık hafızasında silinmez ve kalıcı bir iz bırakmıştır.', uz: 'Bu betakror asarlar insoniyat xotirasida oʻchmas va boqiy iz qoldirgan.', noteUz: 'kalıcı iz bırakmak' },
    ],
  },

  'c1-10': {
    explanationUz: `### Uslubiy moslashuvchanlik (Register Control) — A1–C1 mukammal sintezi
Chinakam C1 darajadagi til egasi **bitta fikrni** vaziyat, auditoriya va maqsadga qarab **3 xil uslubda** xatosiz ifodalay oladi:

| Fikr | **Kundalik / Doʻstona** | **Professional / Ish** | **Rasmiy / Akademik / Diplomatik** |
|---|---|---|---|
| **Uchrashuvni koʻchirish** | *"Yarın buluşsak olur mu? Bugün pek vaktim yok."* | *"Müsaitliğiniz varsa toplantıyı yarına erteleyebilir miyiz?"* | *"Program yoğunluğu nedeniyle görüşmenin yarına ertelenmesi hususunu bilgilerinize arz ederim."* |
| **Qarshi fikr bildirish** | *"Bence bu pek iyi fikir değil."* | *"Bu yaklaşımın bazı riskleri olduğunu düşünüyorum."* | *"Söz konusu öneri, mevcut koşullar altında sürdürülebilir görülmemektedir."* |
| **Yordam soʻrash** | *"Şuna bir bakabilir misin?"* | *"Bu belgeyi kısaca inceleyebilir misiniz?"* | *"Ekte sunulan belgenin tarafınızca değerlendirilmesini rica ederim."* |
| **Xato / muammo** | *"Kusura bakma, geç kaldım."* | *"Gecikme için özür dilerim, trafik yoğundu."* | *"Yaşanan aksaklık nedeniyle tarafınızdan özür dilenir."* |

### 50 darslik toʻliq sayohat xaritasi (A1 → C1)
| Daraja | Darslar | Egallangan asosiy bilimlar |
|---|---|---|
| **A1** | 1–10 | Alifbo (c/ç/ş/ğ/ı/İ/ö/ü), 2/4 talik unli uygʻunligi, Fıstıkçı Şahap, egalik, kelishiklar, hozirgi zamon (-yor), son/vaqt/kalendar |
| **A2** | 11–20 | Aniq (-dı) va eshitilgan (-mış) oʻtgan, kelasi (-(y)acak), keng zamon (-r/-ar/-ir), qiyoslash (daha/en), buyruq/istak, qobiliyat (-(y)abil / -(y)ama) |
| **B1** | 21–30 | Majburiyat (-malı/zorunda), shart (-sa), ravishdoshlar (-arak, -ınca, -madan, -ıp, -ken), sifatdoshlar (-an, -dığım), bogʻlovchilar, -ardı |
| **B2** | 31–40 | Nisbatlar (majhul, orttirma, oʻzaro, oʻzlik), koʻchirma gap, -masına rağmen, -mıştır/-maktadır, xayoliy shart (-saydı), rasmiy yozishma, sayesinde/yüzünden |
| **C1** | 41–50 | Iboralar va maqollar, adabiy uslub, akademik bogʻlovchilar, esse, diplomatiya, notiqlik, soxta doʻstlar, biznes, tarixiy-falsafiy nutq, register control |

### Eng muhim 5 ta oʻzbekcha → turkcha "oltin eslatma"
1. **Unli uygʻunligi** — doim **soʻnggi unliga** qarang (*kalemler, kitaplar, doktorum, öğretmenim*).
2. **Fıstıkçı Şahap** — *f, s, t, k, ç, ş, h, p* dan keyin **d → t** (*sınıfta, gittim, yaptıktan*).
3. **Subyekt vs Obyekt sifatdosh** — *gelen kişi* (oʻzi keldi) vs *okuduğum kitap* (men oʻqidim).
4. **Soxta doʻst soʻzlar** — *yavaş = sekin*, *bekâr = boʻydoq*, *düşünmek = oʻylamoq*, *tuhaf = gʻalati*.
5. **Uslub tanlovi** — doʻstlar bilan oddiy va iliq, rasmiy hujjatda *Sayın / arz ederim / -mıştır*.

### C1+ darajaga chiqish uchun haftalik amaliy reja
- **Haftada 2 ta** turkcha maqola yoki esseni oʻqing va 10 ta yangi iborani yozib oling.
- **Haftada 1 ta** podkast / TEDx / hujjatli film tinglang (*izlerken* soyalash/shadowing mashqi qiling).
- **Oʻz jumlangizda** bitta oddiy fikrni kundalik → professional → akademik uch shaklda yozib mashq qiling!

> Diqqat: **Yetkinlik** (malaka) va **akıcılık** (ravonlik) doimiy amaliyot bilan mustahkamlanadi. 50 ta darsni yakunlaganingiz bilan sizda eng kuchli akademik poydevor (**donanım**) bor. Endi yakuniy imtihonni topshirib, rasmiy sertifikatingizni qoʻlga kiriting!`,
    examples: [
      { tr: 'Artık Türkçe yalnızca öğrendiğim bir dil değil, içinde düşündüğüm bir dünyadır.', uz: 'Endi turk tili shunchaki oʻrgangan tilim emas, balki ichida fikrlaydigan dunyomdir.', noteUz: 'yalnızca ... değil, ... (C1 yakuniy sintez)' },
      { tr: 'Duruma göre günlük, profesyonel ya da akademik üslubu bilinçli olarak seçebiliyorum.', uz: 'Vaziyatga qarab kundalik, professional yoki akademik uslubni ongli tanlay olaman.', noteUz: 'Register control' },
      { tr: 'Yarın buluşsak olur mu? — Toplantıyı yarına erteleyebilir miyiz? — Ertelenmesini arz ederim.', uz: 'Ertaga uchrashsak boʻladimi? — Yigʻilishni ertaga koʻchira olamizmi? — Koʻchirilishini soʻrayman.', noteUz: 'Uch xil uslub qiyosi' },
      { tr: 'Elli dersi tamamlamak güçlü bir dil bilgisi ve akademik donanım kazandırır.', uz: 'Ellikta darsni yakunlash kuchli til bilimi va akademik salohiyat beradi.', noteUz: 'donanım = tayyorgarlik / salohiyat' },
      { tr: 'Kuramsal bilgiyi günlük konuşma pratiğiyle birleştirenler en hızlı ilerlemeyi kaydeder.', uz: 'Nazariy bilimni kundalik nutq amaliyoti bilan birlashtirganlar eng tez oʻsishga erishadi.', noteUz: 'Sifatdosh + C1 akademik feʼl (ilerleme kaydetmek)' },
      { tr: 'Bir dili gerçekten bilmek, o dilin kültürünü, mizahını ve inceliklerini de kavramaktır.', uz: 'Bir tilni chinakam bilish — oʻsha tilning madaniyati, yumori va nozikliklarini ham anglashdir.', noteUz: 'kavramak = chuqur anglamoq' },
      { tr: 'Söz konusu öneri mevcut koşullar altında sürdürülebilir görülmemektedir.', uz: 'Tilga olingan taklif mavjud sharoitlarda barqaror koʻrinmayapti.', noteUz: 'Diplomatik / rasmiy rad etish' },
      { tr: 'Her hafta bir makale okumak ve yeni deyimleri cümlede kullanmak kalıcılık sağlar.', uz: 'Har hafta bir maqola oʻqish va yangi iboralarni gapda ishlatish mustahkamlik beradi.', noteUz: 'kalıcılık = uzoq muddat xotirada qolish' },
      { tr: 'Okuduğum, dinlediğim ve konuştuğum her gün beni hedefime biraz daha yaklaştırıyor.', uz: 'Oʻqigan, tinglagan va gapirgan har kunim meni maqsadimga biroz yanada yaqinlashtiryapti.', noteUz: 'Obyekt sifatdosh + orttirma (yaklaştır-)' },
      { tr: 'Azminiz ve disiplinli çalışmanız için sizi yürekten tebrik ediyor, başarılar diliyoruz!', uz: 'Qatʼiyatingiz va intizomli mehnatingiz uchun sizni chin qalbdan tabriklaymiz va omad tilaymiz!', noteUz: 'Yakuniy tabrik (C1 bitiruv)' },
    ],
  },
};
