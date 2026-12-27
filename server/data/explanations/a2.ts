import type { LessonExplanationPack } from './a1-a2.ts';

export const EXPLANATIONS_A2: Record<string, LessonExplanationPack> = {
  'a2-01': {
    explanationUz: `### Aniq oʻtgan zamon (Belirli Geçmiş Zaman: -dı / -di / -du / -dü / -tı / -ti / -tu / -tü)
Turk tilidagi **-dı** zamoni **oʻzingiz koʻrgan, ishtirok etgan yoki 100% aniq biladigan** tugallangan oʻtgan voqealar haqida gapirishda ishlatiladi. Oʻzbek tilidagi **-di** (*keldim, yozding, koʻrdik, oldilar*) zamoniga toʻliq mos keladi, ammo **8 ta varianti** bor.

### 8 ta shakl jadvali (4 talik unli uygʻunligi + Fıstıkçı Şahap)
| Oxirgi unli | Jarangli undosh / unlidan keyin | Jarangsiz undosh (**f, s, t, k, ç, ş, h, p**) dan keyin |
|---|---|---|
| **a, ı** | **-dı** (*al**dı**, kal**dı**, anla**dı***) | **-tı** (*bak**tı**, yap**tı**, çık**tı***) |
| **e, i** | **-di** (*gel**di**, bil**di**, izle**di***) | **-ti** (*git**ti**, iç**ti**, geç**ti***) |
| **o, u** | **-du** (*oku**du**, bul**du**, uyu**du***) | **-tu** (*koş**tu**, tut**tu**, konuş**tu***) |
| **ö, ü** | **-dü** (*gör**dü**, dön**dü**, yürü**dü***) | **-tü** (*düş**tü**, öp**tü**, bük**tü***) |

### Toʻliq tuslanish jadvali (Boʻlishli / Boʻlishsiz / Soʻroq)
| Shaxs | Boʻlishli (*gelmek*) | Boʻlishsiz (*gelmemek*) | Boʻlishli soʻroq | Boʻlishsiz soʻroq |
|---|---|---|---|---|
| **ben** | gel**dim** | gel**medim** | geldim **mi**? | gelmedim **mi**? |
| **sen** | gel**din** | gel**medin** | geldin **mi**? | gelmedin **mi**? |
| **o** | gel**di** | gel**medi** | geldi **mi**? | gelmedi **mi**? |
| **biz** | gel**dik** | gel**medik** | geldik **mi**? | gelmedik **mi**? |
| **siz** | gel**diniz** | gel**mediniz** | geldiniz **mi**? | gelmediniz **mi**? |
| **onlar** | gel**diler** | gel**mediler** | geldiler **mi**? | gelmediler **mi**? |

### Muhim: Shaxs qoʻshimchasining oʻrni va unli uygʻunligi
1. **Boʻlishsizda hech qachon "-tı/-ti" boʻlmaydi!** Chunki boʻlishsiz qoʻshimcha **-ma / -me** unli bilan tugaydi: *yap**madım*** (*yapmatım* ❌), *git**medik*** (*gitmetik* ❌), *oku**madı*** (*okumadı* ✅).
2. **Soʻroqda shaxs qoʻshimchasi fe'lning oʻzida qoladi!** Yuklama esa **har doim oxirida alohida** yoziladi:
   - *Dün sinemaya **gittin mi**?* ✅ (*gitti misin?* ❌)
   - *Ödevi **bitirdiniz mi**?* ✅ (*bitirdi misiniz?* ❌)
   - *Film **hoşunuza gitti mi**?* ✅ (*git + ti + mi?*)
3. **Ot va sifatlarda oʻtgan zamon ("edi" = -(y)dı/-(y)di/-(y)du/-(y)dü):**
   - *Dün çok yorgun**dum**.* (Kecha juda charchagan edim.)
   - *Evde**ydik**.* (Uyda edik — unlidan keyin **y**!)
   - *Hava soğuk**tu**.* (Havo sovuq edi — **k** jarangsiz → **tu**!)
   - *O doktor **değildi**.* (U shifokor emas edi.)

### Vaqt koʻrsatkichlari (oʻtgan zamon kalit soʻzlari)
*dün* (kecha), *dün akşam* (kecha kechqurun), *evvelsi gün* (avvalgi kun), *geçen hafta / ay / yıl* (oʻtgan hafta / oy / yil), *iki gün önce* (ikki kun oldin), *az önce* (hozirgina / bir oz oldin).

> Diqqat: **Oʻzbekcha bilan muhim farq!** *biz* shaxsida qoʻshimcha har doim **-k**: *geldi**k***, *baktı**k***, *okudu**k***, *gördü**k***. *onlar*da koʻpincha odamlar uchun *-dilar/-diler* qoʻyiladi (*Misafirler geldiler*), narsalar uchun esa birlik shakl afzal (*Yağmurlar başladı*).

> Koʻp uchraydigan xato: *Dün okula git**d**im* ❌ → **Dün okula gittim** ✅ (*t* jarangsiz — Fıstıkçı Şahap!). *Yemek pişir**di**niz **mı**?* ❌ → **Yemek pişirdiniz mi?** ✅ (*i* ingichka unli → **mi**!).`,
    examples: [
      { tr: 'Dün akşam arkadaşımla sinemaya gittik ve harika bir film izledik.', uz: 'Kecha kechqurun doʻstim bilan kinoteatrga bordik va ajoyib film koʻrdik.', noteUz: 'git + ti ("t" jarangsiz) + k; izle + di + k' },
      { tr: 'Ödevlerini zamanında bitirdin mi? — Evet, hepsini bitirdim.', uz: 'Vazifalaringni oʻz vaqtida tugatdingmi? — Ha, hammasini tugatdim.', noteUz: 'Shaxs qoʻshimchasi (-n) yuklamadan oldin keladi' },
      { tr: 'Bu hafta hiç televizyon izlemedim, sadece kitap okudum.', uz: 'Bu hafta umuman televizor koʻrmadim, faqat kitob oʻqidim.', noteUz: 'Boʻlishsiz: izle + me + di + m; oku + du + m' },
      { tr: 'Geçen yaz ailemle Kapadokya’da çok eğlendik.', uz: 'Oʻtgan yoz oilam bilan Kappadokiyada juda yaxshi dam oldik.', noteUz: 'eğlen + di + k (n jarangli → -di)' },
      { tr: 'Sabah erken kalktım, duş aldım ve kahvaltı yaptım.', uz: 'Ertalab erta turdim, dush qabul qildim va nonushta qildim.', noteUz: 'kalk + tı + m, yap + tı + m ("k, p" jarangsiz → -tı)' },
      { tr: 'Az önce öğretmen bize yeni sınav tarihini söyledi.', uz: 'Hozirgina oʻqituvchi bizga yangi imtihon sanasini aytdi.', noteUz: 'söyle + di ("az önce" = bir oz oldin)' },
      { tr: 'Dün hava çok soğuktu, bu yüzden evdeydik.', uz: 'Kecha havo juda sovuq edi, shuning uchun uyda edik.', noteUz: 'Sifat + -(y)tı/-(y)di: soğuk + tu, evde + y + dik' },
      { tr: 'Toplantıya katılmadınız mı? Sizi orada göremedik.', uz: 'Majlisda qatnashmadingizmi? Sizni u yerda koʻrmadik.', noteUz: 'Boʻlishsiz soʻroq: katıl + ma + dınız mı?' },
      { tr: 'Çocuklar parkta bütün öğleden sonra koştular ve güldüler.', uz: 'Bolalar bogʻda tushdan keyin boʻyi yugurishdi va kulishdi.', noteUz: 'koş + tu ("ş" jarangsiz) + lar; gül + dü + ler' },
      { tr: 'İki yıl önce İstanbul’a taşındım, o gün hava güneşli değildi.', uz: 'Ikki yil oldin Istanbulga koʻchdim, oʻsha kun quyoshli emas edi.', noteUz: 'değil + di (ot gapning oʻtgan zamon boʻlishsizi)' },
    ],
  },

  'a2-02': {
    explanationUz: `### Kelasi zamon (Gelecek Zaman: -(y)acak / -(y)ecek)
Kelajakdagi **aniq rejalar, va'dalar, niyatlar, dasturlar va taxminlar** uchun ishlatiladi. Turk tilida kelasi zamon **2 talik unli uygʻunligiga** boʻysunadi:
- Oxirgi unli **qalin** (**a, ı, o, u**) → **-(y)acak** (*al**acak***, *oku**yacak***, *konuş**acak***)
- Oxirgi unli **ingichka** (**e, i, ö, ü**) → **-(y)ecek** (*gel**ecek***, *izle**yecek***, *gör**ecek***)

### Toʻliq tuslanish jadvali va "k → ğ" yumshashi
**ben** va **biz** shaxslarida qoʻshimcha unli (*-ım/-im, -ız/-iz*) bilan boshlangani uchun **k** harfi **ğ** ga yumshaydi!

| Shaxs | Qalin (*almak*) | Ingichka (*gelmek*) | Unli tugagan (*okumak*) | Boʻlishsiz (*gitmek*) |
|---|---|---|---|---|
| **ben** | al**acağım** | gel**eceğim** | oku**yacağım** | git**meyeceğim** |
| **sen** | al**acaksın** | gel**eceksin** | oku**yacaksın** | git**meyeceksin** |
| **o** | al**acak** | gel**ecek** | oku**yacak** | git**meyecek** |
| **biz** | al**acağız** | gel**eceğiz** | oku**yacağız** | git**meyeceğiz** |
| **siz** | al**acaksınız** | gel**eceksiniz** | oku**yacaksınız** | git**meyeceksiniz** |
| **onlar** | al**acaklar** | gel**ecekler** | oku**yacaklar** | git**meyecekler** |

### Soʻroq va boʻlishsiz-soʻroq shakllari
Yuklama *-(y)acak/-ecek* dan keyin keladi va **shaxs qoʻshimchasi yuklamaga** ulanadi:
- *Yarın gele**cek misin**?* (Ertaga kelasanmi?) — *onlar:* *Gele**cekler mi**?*
- *Bize yardım ede**cek misiniz**?* (Bizga yordam berasizmi?)
- *Bu akşam sinemaya git**meyecek misiniz**?* (Bugun kechqurun kinoga bormaysizmi?)
- *Ben de sınava gire**cek miyim**?* (Men ham imtihonga kiramanmi?)

### Muhim istisno fe'llar (albatta yodlang!)
- **gitmek → gi**d**eceğim** (*giteceğim* ❌) — **t → d** yumshashi!
- **etmek → e**d**eceğiz** (*eteceğiz* ❌) — **t → d** yumshashi!
- **tatmak → ta**d**acaksınız** — **t → d** yumshashi!
- **yemek → y**iyeceğim** (*yeyeceğim* ❌) — unli torayishi!
- **demek → d**iyeceğim** (*deyeceğim* ❌) — unli torayishi!
- **Unli tugagan fe'l + "a/e":** *başla**yacağım***, *bekle**yeceğiz***, *dinle**yeceksin***. (Bu yerda **a/e** tushmaydi — faqat *-yor* da tushadi!)

### Yozma vs ogʻzaki nutq
Ogʻzaki nutqda turklar *yapacağım* → *"yapıcam"*, *geleceğiz* → *"gelicez"* deb qisqartirib talaffuz qilishadi. Bu faqat **tez soʻzlashuvda** eshitiladi — **yozuvda, imtihonda va rasmiy nutqda har doim toʻliq shakl** (*yapacağım, geleceğiz*) yoziladi!

### "Gelecek" + kelajak vaqt koʻrsatkichlari
*yarın* (ertaga), *öbür gün* (indin), *haftaya / gelecek hafta* (kelasi hafta), *gelecek ay / yıl* (kelasi oy / yil), *birazdan* (birozdan keyin), *yakında* (yaqinda), *bir gün* (bir kun kelib).

### Ot va sifatlar bilan kelajak ("olacak")
- *Yarın hava güzel **olacak**.* (Ertaga havo yaxshi boʻladi.)
- *Gelecek yıl mühendis **olacağım**.* (Kelasi yili muhandis boʻlaman.)

> Diqqat: **-(y)acak/-ecek** ning **-ma/-me** dan keyingi boʻlishsiz shaklida ham **"y"** bogʻlovchisi va **"k → ğ"** yumshashi ishlaydi: *yap + ma + **y** + aca**ğ** + ım = **yapmayacağım***.`,
    examples: [
      { tr: 'Yarın sabah erkenden yola çıkacağım ve öğleden önce varacağım.', uz: 'Ertaga erta tongda yoʻlga chiqaman va tushdan oldin yetib boraman.', noteUz: 'ben: k → ğ yumshashi (çıkacağım, varacağım)' },
      { tr: 'Gelecek yıl üniversiteden mezun olacağız.', uz: 'Kelasi yili universitetni bitiramiz.', noteUz: 'biz: ol + acak + ız → olacağız' },
      { tr: 'Hafta sonu toplantıya katılmayacağım, ailemle olacağım.', uz: 'Dam olish kuni majlisda qatnashmayman, oilam bilan boʻlaman.', noteUz: 'Boʻlishsiz: katıl + ma + y + acağ + ım' },
      { tr: 'Akşam bize uğrayacak mısınız? Çay hazırlayacağım.', uz: 'Kechqurun biznikiga kirib oʻtasizmi? Choy tayyorlayman.', noteUz: 'Soʻroq: uğra + y + acak mısınız?' },
      { tr: 'Haftaya Cuma günü İstanbul’a gideceğiz.', uz: 'Kelasi hafta juma kuni Istanbulga boramiz.', noteUz: 'git- → gid- yumshashi: gideceğiz' },
      { tr: 'Restoranda taze balık ve salata yiyeceğiz.', uz: 'Restoranda yangi baliq va salat yeymiz.', noteUz: 'Maxsus feʼl: yemek → yiyeceğiz' },
      { tr: 'Sana yarın kesinlikle cevap vereceğim, söz!', uz: 'Senga ertaga albatta javob beraman, vaʼda!', noteUz: 'Vaʼda ifodasi: ver + eceğ + im' },
      { tr: 'Bu kitapları kütüphaneden alıp evde okuyacağım.', uz: 'Bu kitoblarni kutubxonadan olib uyda oʻqiyman.', noteUz: 'Unlidan keyin "y": oku + y + acağ + ım' },
      { tr: 'Onlar bu yaz tatile çıkmayacaklar mı?', uz: 'Ular bu yoz taʼtilga chiqmaydilarmi?', noteUz: 'Boʻlishsiz soʻroq: çık + ma + y + acak + lar mı?' },
      { tr: 'Birazdan toplantı başlayacak, lütfen yerlerinize oturun.', uz: 'Birozdan keyin majlis boshlanadi, iltimos joylaringizga oʻtiring.', noteUz: 'başla + y + acak ("a" tushmaydi!)' },
    ],
  },

  'a2-03': {
    explanationUz: `### Xushmuomala iltimos va ruxsat: -(y)abilir miyim? / -(y)abilir misiniz?
Turk muloqot madaniyatida kafe, restoran, doʻkon, bank yoki rasmiy idorada *"Su getir!"*, *"Menü ver!"* kabi buyruqlar **qoʻpol** eshitiladi. Buning oʻrniga **imkoniyat (-abil/-ebil) + soʻroq yuklamasi** ishlatiladi.

| Maqsad | Shaxs | Formula | Tayyor misol | Oʻzbekcha |
|---|---|---|---|---|
| **Oʻzim uchun ruxsat** | ben | fe'l + **-(y)abilir miyim?** / **-(y)ebilir miyim?** | *Menüyü **alabilir miyim**?* | Menyuni olsam boʻladimi? |
| **Birgalikda ruxsat** | biz | fe'l + **-(y)abilir miyiz?** / **-(y)ebilir miyiz?** | *Buraya **oturabilir miyiz**?* | Bu yerga oʻtirsak boʻladimi? |
| **Rasmiy iltimos** | siz | fe'l + **-(y)abilir misiniz?** / **-(y)ebilir misiniz?** | *Su **getirebilir misiniz**?* | Suv olib kela olasizmi? |
| **Doʻstona iltimos** | sen | fe'l + **-(y)abilir misin?** / **-(y)ebilir misin?** | *Tuzu **uzatabilir misin**?* | Tuzni uzata olasanmi? |
| **Eng rasmiy / yuqori odob** | siz | fe'l + **-(y)abilir miydiniz?** | *Bir dakika **bekleyebilir miydiniz**?* | Bir daqiqa kutib tura olarmidingiz? |

### 2 talik unli uygʻunligi (-abil / -ebil) va "mi-" oʻzgarmasligi
- Oxirgi unli **qalin** (**a, ı, o, u**) → **-(y)abilir**: *bak**abilir** miyim?*, *sor**abilir** miyim?*, *otur**abilir** miyiz?*, *ulaş**abilir** misiniz?*.
- Oxirgi unli **ingichka** (**e, i, ö, ü**) → **-(y)ebilir**: *gel**ebilir** miyim?*, *gör**ebilir** miyim?*, *söyle**yebilir** misiniz?*, *ver**ebilir** misin?*.
- **Unutmang:** *-bil* boʻgʻini **i** unlisiga ega! Shuning uchun undan keyingi yuklama **har doim miyim / misin / miyiz / misiniz** boʻladi (*mıyım* ❌!).

### Muqobil xushmuomala shakllar (keng zamon bilan!)
Turk tilida kundalik nutqda **-(y)ar mısınız / -(y)er misiniz?** qolipi ham juda xushmuomala va tabiiy eshitiladi:
- *Bir bardak çay **alır mısınız**?* — Bir stakan choy ichasizmi? (taklif!)
- *Kapıyı **açar mısınız**?* — Eshikni ochib berasizmi?
- *Bana yardım **eder misiniz**?* — Menga yordam berasizmi?
- *Adınızı **söyler misiniz**?* — Ismingizni aytasizmi?

### Restoran va kafeda boshidan oxirigacha kerak boʻladigan iboralar
| Bosqich | Ofitsiant | Mijoz |
|---|---|---|
| Kutib olish | *Hoş geldiniz! Kaç kişisiniz?* | *İki kişiyiz. Pencere kenarı boş mu?* |
| Buyurtma | *Ne arzu edersiniz? / Siparişiniz?* | *Bir mercimek çorbası ve iskender alabilir miyim?* |
| Ichimlik | *İçecek ne alırsınız?* | *Ayran lütfen. Yemekten sonra da Türk kahvesi.* |
| Qahva turi | *Kahveniz nasıl olsun?* | *Orta şekerli / Sade (şekersiz) / Şekerli olsun.* |
| Taom payti | *Afiyet olsun!* (Yoqimli ishtaha!) | *Teşekkür ederim! / Elinize sağlık!* (Qoʻlingiz dard koʻrmasin!) |
| Toʻlov | *Nakit mi, kartla mı?* | *Hesabı alabilir miyim? Kartla ödeyebilir miyim?* |

> Mini-dialog (Restoranda):
> — **Affedersiniz, bakabilir misiniz? Menüyü görebilir miyiz?**
> — **Tabii, hemen getiriyorum. Buyurun.**
> — **Teşekkürler. İki mercimek çorbası, bir köfte ve bir şiş kebap alabilir miyiz?**
> — **İçecek olarak ne istersiniz?**
> — **Bir ayran, bir de şekersiz çay lütfen. Yemeklerin acı olup olmadığını sorabilir miyim?**
> — **Hayır, acı değil. Afiyet olsun!**

> Diqqat: **gitmek / etmek** fe'llari bu qolipda ham yumshaydi: *gi**d**ebilir miyim?*, *yardım e**d**ebilir misiniz?*, *tekrar e**d**ebilir misiniz?*. **demek / yemek**: *diyebilir misiniz?*, *yiyebilir miyiz?*.`,
    examples: [
      { tr: 'Affedersiniz, menüyü görebilir miyim?', uz: 'Kechirasiz, menyuni koʻrsam boʻladimi?', noteUz: 'gör (ö — ingichka) → -ebilir miyim?' },
      { tr: 'Bir mercimek çorbası ve soğuk bir ayran alabilir miyim?', uz: 'Bitta yasmiq shoʻrva va sovuq ayron olsam boʻladimi?', noteUz: 'al (a — qalin) → -abilir miyim? (mi- oʻzgarmaydi!)' },
      { tr: 'Pencere kenarındaki boş masaya oturabilir miyiz?', uz: 'Deraza yonidagi boʻsh stolga oʻtirsak boʻladimi?', noteUz: 'biz uchun ruxsat: -abilir miyiz?' },
      { tr: 'Hesabı kartla ödeyebilir misiniz, yoksa sadece nakit mi?', uz: 'Hisobni karta bilan qabul qila olasizmi yoki faqat naqdmi?', noteUz: 'öde (unli) + y + ebilir misiniz?' },
      { tr: 'Daha yavaş konuşabilir misiniz? Henüz Türkçe öğreniyorum.', uz: 'Sekinroq gapira olasizmi? Hali turkcha oʻrganyapman.', noteUz: 'konuş + abilir misiniz? (yavaş = sekin)' },
      { tr: 'Bir soru sorabilir miyim? Bu kelime ne demek?', uz: 'Bir savol soʻrasam boʻladimi? Bu soʻz nima degani?', noteUz: 'sor + abilir miyim?' },
      { tr: 'Tuzu ve peçeteyi uzatabilir misin lütfen?', uz: 'Tuzni va salfetkani uzata olasanmi, iltimos?', noteUz: 'Norasmiy iltimos: -abilir misin?' },
      { tr: 'Bir fincan orta şekerli Türk kahvesi alabilir miyiz?', uz: 'Bir finjon oʻrtacha shirin turk qahvasi olsak boʻladimi?', noteUz: 'Qahva turlari: sade / orta / şekerli' },
      { tr: 'Elinize sağlık, yemekler gerçekten çok lezzetliydi!', uz: 'Qoʻlingiz dard koʻrmasin, taomlar chindan ham juda mazali edi!', noteUz: 'Oshpaz va mezbonga bildiriladigan minnatdorchilik' },
      { tr: 'İçeri girebilir miyim? Size bir şey sormak istiyorum.', uz: 'Ichkariga kirsam boʻladimi? Sizdan bir narsa soʻramoqchiman.', noteUz: 'gir + ebilir miyim? (ruxsat soʻrash)' },
    ],
  },

  'a2-04': {
    explanationUz: `### Eshitilgan oʻtgan zamon (Belirsiz / Öğrenilen Geçmiş Zaman: -mış / -miş / -muş / -müş)
Turk tilidagi **-mış** zamoni oʻzbek tilidagi **-gan ekan / -ibdi / -mish** ma'nolarini beradi va **4 ta asosiy vaziyatda** qoʻllaniladi:
1. **Boshqa birovdan eshitilgan xabar:** *Ali dün İstanbul’a git**miş**.* (Ali kecha Istanbulga ketgan ekan / ketibdi — oʻz koʻzim bilan koʻrmadim.)
2. **Natijani keyin koʻrib ajablanish / payqash:** *Aaa, saçını kestir**miş**sin!* (Voy, sochingni oldiribsan-ku!) *Telefonumun şarjı bit**miş**!* (Telefonimning zaryadi tugab qolibdi!)
3. **Ertak, afsona va latifalar:** *Bir var**mış**, bir yok**muş**...* (Bir bor ekan, bir yoʻq ekan...)
4. **Yangiliklar / rasmiy bayonotlar** (*-mıştır* shakli B2 da alohida oʻrganiladi): *Tarihi bina restore edil**miş**.*

### 4 talik unli uygʻunligi (Fıstıkçı Şahap qoʻllanmaydi!)
| Oxirgi unli | Qoʻshimcha | ben | sen | o | biz | siz | onlar |
|---|---|---|---|---|---|---|---|
| **a, ı** | **-mış** | yaz**mışım** | yaz**mışsın** | yaz**mış** | yaz**mışız** | yaz**mışsınız** | yaz**mışlar** |
| **e, i** | **-miş** | gel**mişim** | gel**mişsin** | gel**miş** | gel**mişiz** | gel**mişsiniz** | gel**mişler** |
| **o, u** | **-muş** | uyu**muşum** | uyu**muşsun** | uyu**muş** | uyu**muşuz** | uyu**muşsunuz** | uyu**muşlar** |
| **ö, ü** | **-müş** | gör**müşüm** | gör**müşsün** | gör**müş** | gör**müşüz** | gör**müşsünüz** | gör**müşler** |

*(Fıstıkçı Şahap yoʻq, chunki **m** jarangli undosh: *git**miş***, *yap**mış***, *çık**mış***!)*

### "-dı" va "-mış" — qiyosiy jadval (eng muhim farq!)
| **-dı** (Oʻzim koʻrdim / 100% aniq) | **-mış** (Eshitdim / keyin bildim) | Ma'no farqi |
|---|---|---|
| *Dün çok kar yağ**dı**.* | *Dün çok kar yağ**mış**.* | 1) Koʻrib turdim. 2) Uxlab qolganimda yogʻibdi. |
| *Annem pasta yap**tı**.* | *Annem pasta yap**mış**.* | 1) Tayyorlashini koʻrdim. 2) Oshxonaga kirib koʻrib qoldim! |
| *Uyuya kal**dım**.* | *Uyuya kal**mışım**!* | 2) Beixtiyor uxlab qolibman! (hayrat!) |
| *Sınavı geç**ti**.* | *Sınavı geç**miş**.* | 1) Natijani oʻzim tekshirdim. 2) Doʻstim aytdi. |

### Boʻlishsiz va soʻroq shakllari
- **Boʻlishsiz:** fe'l + **-ma/-me** + **-mış/-miş** + shaxs → *gel**memiş*** (kelmabdi), *yap**mamış*** (qilmabdi), *oku**mamışlar*** (oʻqimabdilar).
- **Soʻroq:** *-(y)mış/miş/muş/müş* + **mı/mi/mu/mü** + shaxs → *O gel**miş mi**?*, *Sen uyu**muş musun**?*, *Çok pahalı**ymış mı**?*.

### Ot va sifatlarda "ekan" ma'nosi: -(y)mış / -(y)miş / -(y)muş / -(y)müş
- *Film çok **güzelmiş**.* (Film juda chiroyli ekan.)
- *Meğerse o **doktormuş**.* (Asli u shifokor ekan.)
- *Bu yemek çok **tuzluymuş**.* (Bu ovqat juda shoʻr ekan — unlidan keyin **y**!)
- *Dün hava **soğuk değilmiş**.* (Kecha havo sovuq emas ekan.)
- *Burada kimse **yokmuş**.* (Bu yerda hech kim yoʻq ekan.)

### "-mış" sifat vazifasida
- *kırıl**mış** cam* (singan oyna), *piş**miş** yemek* (pishgan ovqat), *haşlan**mış** yumurta* (qaynatilgan tuxum), *kurutul**muş** meyve* (quritilgan meva).

> Diqqat: Koʻp uchraydigan xato — *"Yorgunmış"* ❌ → **Yorgunmuş** ✅ (*u* → **muş**!). Shuningdek *uyumuş* dan keyin soʻroq yuklamasi **mu** boʻladi: *Uyu**muş musun**?* ✅ (*misin?* ❌).

> Eslatma: Oʻzbekcha **"...ibman!"** (*Unutibman! Uxlab qolibman!*) turkchada aynan **-mışım / -mişim** bilan aytiladi: *Unut**muşum**!*, *Uyuyakal**mışım**!*.`,
    examples: [
      { tr: 'Sabah kalktım, meğer gece çok yağmur yağmış.', uz: 'Ertalab tursam, asli kechasi koʻp yomgʻir yogʻgan ekan.', noteUz: 'Bevoita koʻrilmagan, izidan bilingan voqea' },
      { tr: 'Yakın arkadaşım geçen ay İzmir’e taşınmış.', uz: 'Yaqin doʻstim oʻtgan oy Izmirga koʻchib oʻtibdi.', noteUz: 'Boshqadan eshitilgan xabar: taşın + mış' },
      { tr: 'Tüh! Telefonumun şarjı tamamen bitmiş.', uz: 'Ey voh! Telefonimning zaryadi butunlay tugab qolibdi.', noteUz: 'Hozir payqalgan holat: bit + miş' },
      { tr: 'Bu restoranın yemekleri gerçekten çok lezzetliymiş.', uz: 'Bu restoranning taomlari chindan ham juda mazali ekan.', noteUz: 'Sifat + -(y)miş (tatib koʻrgach aytiladi)' },
      { tr: 'Meğerse yarın sınav ertelenmiş, ders yokmuş.', uz: 'Asli ertaga imtihon qoldirilgan ekan, dars yoʻq ekan.', noteUz: 'yok (o) → yokmuş; ertele + n + miş' },
      { tr: 'Çok özür dilerim, alarmı duymamışım ve uyuyakalmışım!', uz: 'Juda uzr soʻrayman, budilnikni eshitmabman va uxlab qolibman!', noteUz: 'Beixtiyor harakat: duy + ma + mış + ım' },
      { tr: 'Aaa, saçlarını kestirmişsin! Sana çok yakışmış.', uz: 'Voy, sochingni kestiribsan-ku! Senga juda yarashibdi.', noteUz: 'Koʻrib hayratlanish: kestir + miş + sin' },
      { tr: 'Dün toplantıya katılmış mısınız?', uz: 'Kecha majlisda qatnashgan ekansizmi?', noteUz: 'Soʻroq: katıl + mış mısınız?' },
      { tr: 'Bir varmış, bir yokmuş, evvel zaman içinde bir çocuk yaşarmış.', uz: 'Bir bor ekan, bir yoʻq ekan, qadim zamonda bir bola yashagan ekan.', noteUz: 'Ertak boshlash klassik qolipi' },
      { tr: 'Kardeşim henüz ödevini bitirmemiş, hâlâ çalışıyor.', uz: 'Ukam hali vazifasini tugatmabdi, hanuz oʻqiyapti.', noteUz: 'Boʻlishsiz: bitir + me + miş' },
    ],
  },

  'a2-05': {
    explanationUz: `### Qiyosiy daraja (Karşılaştırma: daha) — "...dan koʻra ...roq"
Oʻzbek tilida sifatga **-roq** qoʻshiladi (*kattaroq, tezroq, arzonroq*). Turk tilida esa sifat oʻzgarmaydi — uning oldiga **daha** qoʻyiladi!

**Toʻliq qolip:** **A, B + -dan / -den / -tan / -ten + daha + sifat**

| Qiyoslanayotgan juftlik | Turkcha gap | Oʻzbekcha | Izoh |
|---|---|---|---|
| Istanbul vs Anqara | *İstanbul, Ankara’**dan daha** kalabalık.* | Istanbul Anqaradan gavjumroq. | Ankara + ’dan |
| Samolyot vs avtobus | *Uçak otobüs**ten daha** hızlı.* | Samolyot avtobusdan tezroq. | *s* jarangsiz → **-ten** |
| Qish vs kuz | *Kış sonbahar**dan daha** soğuk.* | Qish kuzdan sovuqroq. | *r* jarangli → **-dan** |
| Men vs sen | *Ben sen**den daha** uzunum.* | Men sendan balandroqman. | shaxs qoʻshimchasi sifatga! |

### Kuchaytirish va kamaytirish darajalari
| Qolip | Ma'nosi | Misol | Tarjimasi |
|---|---|---|---|
| **daha + sifat** | ...roq | *daha güzel* | chiroyliroq |
| **çok daha + sifat** | ancha ...roq | *çok daha rahat* | ancha qulayroq |
| **biraz daha + sifat** | biroz ...roq | *biraz daha ucuz* | biroz arzonroq |
| **daha az + sifat** | kamroq ... | *daha az yorucu* | kamroq charchatadigan |
| **en + sifat** | eng ... | *en yüksek* | eng baland |
| **en az** | kamida / eng kam | *en az iki saat* | kamida ikki soat |
| **en fazla / en çok** | koʻpi bilan / eng koʻp | *en fazla beş kişi* | koʻpi bilan besh kishi |

### Ustunlik darajasi (En) — "guruhdagi eng ..."
Biror guruh ichidagi eng yuqori sifatni aytish uchun **izafet (-nın ... -ı)** bilan **en** juda koʻp qoʻllaniladi:
- *Türkiye’**nin en** büyük şehri İstanbul’dur.* (Turkiyaning eng katta shahri Istanbuldir.)
- *Dünya’**nın en** yüksek dağı Everest’tir.* (Dunyoning eng baland togʻi Everestdir.)
- *Sınıf**ın en** çalışkan öğrencisi.* (Sinfning eng tirishqoq oʻquvchisi.)
- ***En** sevdiğim yemek özbek pilavı.* (Eng yoqtirgan taomim oʻzbek oshi.)

### Tenglik va oʻxshatish: "kadar" va "gibi"
- **kadar (...dek / ...kabi darajada):** *Ahmet, Ali **kadar** çalışkan.* (Ahmet Ali kabi mehnatkash.)
- **Boʻlishsiz tenglik:** *Bugün dün **kadar** soğuk değil.* (Bugun kechagidek sovuq emas.)
- **gibi (...kabi / oʻxshash):** *Taş **gibi** sert.* (Toshdek qattiq.) *Senin **gibi**.* (Sendek.)
- **-ki bilan qisqartirish:** *Benim çantam sen**inki**nden daha ağır.* (Mening sumkam senikidan ogʻirroq — *sen + in + ki + n + den*.)

### Koʻp uchraydigan sifat juftliklari (antonimlar)
*büyük ↔ küçük* (katta–kichik), *uzun ↔ kısa* (uzun–qisqa), *hızlı ↔ yavaş* (tez–sekin), *pahalı ↔ ucuz* (qimmat–arzon), *rahat ↔ rahatsız* (qulay–noqulay), *kolay ↔ zor* (oson–qiyin), *yeni ↔ eski* (yangi–eski), *sıcak ↔ soğuk* (issiq–sovuq), *yakın ↔ uzak* (yaqin–uzoq), *kalabalık ↔ sakin* (gavjum–tinch).

> Diqqat: **Notoʻgʻri** va **Toʻgʻri**:
> - *büyükroq / hızlıroq* ❌ → **daha büyük / daha hızlı** ✅.
> - *Bu en daha güzel ev.* ❌ → **Bu en güzel ev.** ✅ (*en* va *daha* birga kelmaydi!).
> - *Uçak otobüs**den** hızlı.* ❌ → **Uçak otobüsten daha hızlı.** ✅ (*s* jarangsiz → **-ten**!).`,
    examples: [
      { tr: 'Hızlı tren otobüsten çok daha rahat ve güvenlidir.', uz: 'Tezyurar poyezd avtobusdan ancha qulayroq va xavfsizroqdir.', noteUz: 'Fıstıkçı Şahap: otobüs + ten; "çok daha" kuchaytirish' },
      { tr: 'Bu mağazadaki fiyatlar diğerinden biraz daha ucuz.', uz: 'Bu doʻkondagi narxlar narigisidan biroz arzonroq.', noteUz: 'diğeri + n + den + biraz daha + sifat' },
      { tr: 'İstanbul, Türkiye’nin en kalabalık şehridir.', uz: 'Istanbul — Turkiyaning eng gavjum shahridir.', noteUz: 'Izafet + ustunlik darajasi: "en"' },
      { tr: 'Benim telefonum seninki kadar yeni değil.', uz: 'Mening telefonim senikidek yangi emas.', noteUz: 'Boʻlishsiz tenglik: "kadar ... değil"' },
      { tr: 'Bu yıl kış geçen yıldan daha soğuk geçti.', uz: 'Bu yil qish oʻtgan yilgidan sovuqroq oʻtdi.', noteUz: 'yıl + dan + daha soğuk' },
      { tr: 'Sağlığınız için günde en az iki litre su içmelisiniz.', uz: 'Sogʻligʻingiz uchun kuniga kamida ikki litr suv ichishingiz kerak.', noteUz: 'en az = kamida' },
      { tr: 'Türkçe öğrenmek beklediğimden çok daha kolaymış.', uz: 'Turkcha oʻrganish kutganimdan ancha osonroq ekan.', noteUz: 'beklediğim + den + çok daha kolay + mış' },
      { tr: 'Kız kardeşim benden daha uzun ama ben ondan daha hızlı koşarım.', uz: 'Singlim mendan balandroq, lekin men undan tezroq yuguraman.', noteUz: 'Olmoshlar bilan qiyos: benden / ondan' },
      { tr: 'Bu mahalle merkeze göre daha sakin ve yeşil.', uz: 'Bu mahalla markazga nisbatan tinchroq va yashilroq.', noteUz: '"-a göre" = ...ga nisbatan' },
      { tr: 'Hayatımda izlediğim en etkileyici filmlerden biri buydu.', uz: 'Hayotimda koʻrgan eng taʼsirli filmlardan biri shu edi.', noteUz: 'en + sifat + -lardan biri' },
    ],
  },

  'a2-06': {
    explanationUz: `### Buyruq mayli (Emir Kipi) — koʻrsatma, iltimos va ogohlantirish
Buyruq maylida **ben** (men) va **biz** (biz) shaxslari **yoʻq** — oʻziga yoki birga bajarish uchun **istak mayli** ishlatiladi.

| Shaxs | Boʻlishli (*gel- / oku- / gör- / al-*) | Boʻlishsiz | Ma'nosi |
|---|---|---|---|
| **sen** | **Gel! / Oku! / Gör! / Al!** | **Gelme! / Okuma!** | Kel! / Kelma! |
| **o** | **Gelsin! / Okusun! / Görsün! / Alsın!** | **Gelmesin! / Okumasın!** | Kelsin! / Kelmasin! |
| **siz** (odobli / koʻplik) | **Gelin! / Okuyun! / Görün! / Alın!** | **Gelmeyin! / Okumayın!** | Keling! / Kelmang! |
| **siz** (juda rasmiy, yozma) | **Geliniz! / Okuyunuz! / Bakınız!** | **Gelmeyiniz! / Okumayınız!** | Marhamat, kelingiz! |
| **onlar** | **Gelsinler! / Okusunlar!** | **Gelmesinler! / Okumasınlar!** | Kelishsin! / Kelishmasin! |

*(Unli bilan tugagan fe'llarda **siz** shaxsida **"y"** bogʻlovchi harfi qoʻshiladi: *bekle**y**in!*, *oku**y**un!*, *dinle**y**in!*, *başla**y**ın!*.)*
*(Soʻroq **o / onlar** shaxslarida bor: *Gelsin mi?* — Kelsinmi? *Beklesinler mi?* — Kutishsinmi?)*

### Istak mayli (İstek Kipi: -(y)ayım / -(y)alım) — taklif va niyat
**ben** va **biz** uchun eng koʻp ishlatiladigan jonli muloqot shakli:

| Shaxs | Qalin (*a, ı, o, u*) | Ingichka (*e, i, ö, ü*) | Boʻlishsiz | Soʻroq (taklif) |
|---|---|---|---|---|
| **ben** | **-(y)ayım** (*bakayım, alayım*) | **-(y)eyim** (*gideyim, vereyim*) | *-mayayım / -meyeyim* | *Yardım edeyim **mi**?* |
| **biz** | **-(y)alım** (*bakalım, okuyalım*) | **-(y)elim** (*gidelim, yürüyelim*) | *-mayalım / -meyelim* | *Çay içelim **mi**?* |

**3 ta asosiy qoʻllanilish vaziyati:**
1. **Oʻz ixtiyori / yordam taklif qilish (ben):** *Sana bir bardak çay getire**yim**.* (Senga bir stakan choy olib kelay.) *Kapıyı aç**ayım mı**?* (Eshikni ochaymi?)
2. **Birgalikda reja / taklif (biz):** *Hafta sonu pikniğe gid**elim**.* (Dam olish kuni sayrga boraylik.) *Burada fotoğraf çek**elim mi**?* (Bu yerda rasmga tushaylikmi?)
3. **Oʻzini toʻxtatish / ogohlantirish:** *Geç kal**mayalım**!* (Kech qolmaylik!) *Yanlış anlam**ayalım**.* (Notoʻgʻri tushunmaylik.)

### Istisno fe'llar: gitmek, etmek, yemek, demek
- *gitmek:* **git!**, **gitsin!**, **gidin!**, **gideyim!**, **gidelim!** (**t → d** yumshashi!)
- *etmek:* **et!**, **etsin!**, **edin!**, **edeyim!**, **edelim!**
- *yemek:* **ye!**, **yesin!**, **yiyin!**, **yiyeyim!**, **yiyelim!**
- *demek:* **de!**, **desin!**, **deyin!**, **diyeyim!**, **diyelim!**

### Kundalik hayotda "Haydi!", "Lütfen", "Sakın!"
- **Haydi / Hadi!** — taklifga quvvat beradi: *Haydi başlayalım!* (Qani, boshlaylik!) *Hadi gidelim!* (Ketdik!)
- **Lütfen** — buyruqni iltimosga aylantiradi: *Lütfen sessiz olun.* (Iltimos, jim boʻling.)
- **Sakın!** — qat'iy ogohlantirish: *Sakın unutma!* (Aslo unutma!) *Sakın geç kalmayın!* (Aslo kech qolmang!)

> Diqqat: Koʻp uchraydigan xato — *"Gid**alım**"* ❌ → **Gidelim** ✅ (*i* ingichka unli → **-elim**!). Shuningdek rasmiy e'lonlarda *"Sigara içmeyiniz"*, *"Çöpleri yere atmayınız"*, *"Kemeri bağlayınız"* kabi **-ınız/-iniz** shakli uchraydi.

> Mini-dialog (Doʻstlar reja tuzmoqda):
> — **Hava çok güzel, bugün dışarıda yemek yiyelim mi?**
> — **Harika fikir! Ama geç kalmayalım, saat beşte buluşalım.**
> — **Tamam, Ahmet’i de çağıralım, o da gelsin!**`,
    examples: [
      { tr: 'Lütfen içeri girin ve rahatça oturun.', uz: 'Iltimos, ichkariga kiring va bemalol oʻtiring.', noteUz: 'Hurmat bilan "siz" buyruq shakli: -(ı/i)n' },
      { tr: 'Müze içinde lütfen flaşla fotoğraf çekmeyin.', uz: 'Muzey ichida iltimos chiroq bilan suratga olmang.', noteUz: 'Boʻlishsiz buyruq: -mayın / -meyin' },
      { tr: 'Haydi sahilde biraz yürüyelim ve deniz havası alalım!', uz: 'Qani, sohilda biroz sayr qilaylik va dengiz havosidan nafas olaylik!', noteUz: 'yürü + y + elim; al + alım' },
      { tr: 'Çantaların ağır görünüyor, sana yardım edeyim mi?', uz: 'Sumkalaring ogʻir koʻrinyapti, senga yordam beraymi?', noteUz: 'et- → ed- yumshashi; ben istak mayli' },
      { tr: 'Çocuklar içeride sessizce oynasınlar, bebek uyuyor.', uz: 'Bolalar ichkarida jim oʻynashsin, chaqaloq uxlayapti.', noteUz: 'onlar uchun buyruq: -sınlar' },
      { tr: 'Sakın pasaportunu evde unutma, havaalanında lazım olacak!', uz: 'Aslo pasportingni uyda unutma, aeroportda kerak boʻladi!', noteUz: 'sakın + boʻlishsiz buyruq (qatʼiy ogohlantirish)' },
      { tr: 'Biraz erken çıkalım ki trafiğe kalmayalım.', uz: 'Biroz erta chiqaylikki, tirbandlikka qolib ketmaylik.', noteUz: 'Boʻlishsiz istak: kal + ma + y + alım' },
      { tr: 'Lütfen kemerlerinizi bağlayınız ve telefonlarınızı kapatınız.', uz: 'Iltimos, kamarlaringizni taqingiz va telefonlaringizni oʻchiringiz.', noteUz: 'Rasmiy yozma/eʼlon buyruq shakli: -ınız/-iniz' },
      { tr: 'Önce kahvemizi içelim, sonra projeyi konuşalım.', uz: 'Avval qahvamizni ichaylik, keyin loyihani muhokama qilaylik.', noteUz: 'Ketma-ket taklif: iç + elim, konuş + alım' },
      { tr: 'Bana bak, bu akşamki toplantıya Ali de gelsin mi?', uz: 'Menga qara, bugun kechqurungi majlisga Ali ham kelsinmi?', noteUz: 'III shaxs buyruq soʻroq: gelsin mi?' },
    ],
  },

  'a2-07': {
    explanationUz: `### Ogʻriq va shikoyatlarni ifodalash qoliplari
Shifokor qabulida yoki dorixonada eng asosiy qolip:
**Tana a'zosi + egalik qoʻshimchasi + ağrıyor** (*ogʻriyapti*)

| Turkcha gap | Oʻzbekcha | Grammatik izoh |
|---|---|---|
| *Baş**ım** ağrıyor.* | Boshim ogʻriyapti. | baş + ım |
| *Boğaz**ım** ağrıyor.* | Tomogʻim ogʻriyapti. | boğaz + ım |
| *Diş**im** ağrıyor.* | Tishim ogʻriyapti. | diş + im |
| *Karn**ım** ağrıyor.* | Qornim ogʻriyapti. | *karın → karnım* (**unli tushishi!**) |
| *Burn**um** akıyor / tıkalı.* | Burnim oqyapti / bitib qolgan. | *burun → burnum* (**unli tushishi!**) |
| *Gözler**im** yanıyor.* | Koʻzlarim achishyapti. | koʻplik + egalik |
| *Sırt**ım** / Bel**im** ağrıyor.* | Orqam / belim ogʻriyapti. | |

### Muhim: 7 ta tana a'zosida **unli tushishi (ünlü düşmesi)**
Ikki boʻgʻinli bu soʻzlarga unli bilan boshlanadigan qoʻshimcha (egalik/kelishik) qoʻshilganda **ikkinchi boʻgʻindagi unli tushadi**:
- *kar**ı**n* → **karnım**, **karnı**, **karnımız** (qorin)
- *bur**u**n* → **burnum**, **burnu**, **burnun** (burun)
- *ağ**ı**z* → **ağzım**, **ağzı**, **ağzınız** (ogʻiz)
- *boy**u**n* → **boynum**, **boynu** (boʻyin)
- *göğ**ü**s* → **göğsüm**, **göğsü** (koʻkrak)
- *bey**i**n* → **beynim**, **beyni** (miya)
- *om**u**z* → **omzum**, **omzu** (yelka)

### Asosiy tana a'zolari lugʻati (boshdan oyoqqacha)
- **Bosh:** *baş / kafa* (bosh), *saç* (soch), *alın* (peshona — *alnım*!), *göz* (koʻz), *kulak* (quloq), *burun* (burun), *ağız* (ogʻiz), *dudak* (lab), *diş* (tish), *dil* (til), *boğaz* (tomoq), *boyun* (boʻyin).
- **Tana va qoʻl:** *omuz* (yelka), *göğüs* (koʻkrak), *kalp / yürek* (yurak), *sırt* (orqa/yelka), *bel* (bel), *karın / mide* (qorin / oshqozon), *kol* (bilak/qoʻl), *dirsek* (tirsak), *el* (kaft/qoʻl), *parmak* (barmoq).
- **Oyoq:** *bacak* (son/oyoq), *diz* (tizza), *ayak* (oyoq/panja), *topuk* (tovon).

### Shifokor qabulidagi asosiy alomatlar va iboralar
| Turkcha ibora | Oʻzbekcha |
|---|---|
| **Ateşim var / Ateşim yükseldi.** | Isitmam bor / Isitmam koʻtarildi. |
| **Öksürüyorum / Hapşırıyorum.** | Yoʻtalyapman / Aksiryapman. |
| **Midem bulanıyor.** | Koʻnglim ayniyapti. |
| **Başım dönüyor.** | Boshim aylanyapti. |
| **Üşüttüm / Grip oldum.** | Shamollab qoldim / Gripp boʻldim. |
| **Alerjim var.** (*İlaçlara alerjim var.*) | Allergiyam bor. |
| **Kendimi hâlsiz / yorgun hissediyorum.** | Oʻzimni holsiz / charchagan his qilyapman. |
| **Dünden beri / İki gündür...** | Kechadan beri / Ikki kundan beri... |

### Dorixona va dori qabul qilish qoliplari
- **reçete** (retsept), **ağrı kesici** (ogʻriq qoldiruvchi), **şurup** (sirop), **hap** (tabletka), **merhem / krem** (malham).
- *Bu ilacı **aç / tok karnına** günde iki kez alın.* — Bu dorini **och / toʻq qoringa** kuniga ikki marta iching.
- *Bol su **için** ve birkaç gün **dinlenin**.* — Koʻp suv iching va bir necha kun dam oling.
- **Sogʻlik tilaklari:** **Geçmiş olsun!** (Tezroq tuzalib keting!), **Acil şifalar dilerim.** (Tezroq shifo topishingizni tilayman!).

> Mini-dialog (Shifokor qabulida):
> — **Neyiniz var? Şikâyetiniz nedir?** (Nimangiz bezovta? Shikoyatingiz nima?)
> — **İki gündür boğazım ağrıyor, öksürüyorum ve ateşim var.**
> — **Bir bakalım... Ağzınızı açın lütfen. Üşütmüşsünüz. Size bir reçete yazacağım.**
> — **İlaçları nasıl kullanmalıyım?**
> — **Bu hapı yemeklerden sonra, tok karnına günde iki defa alın. Çok geçmiş olsun!**

> Diqqat: Oʻzbek tilida *"boshim ogʻridi"* oʻtgan zamonda ham aytiladi; turk tilida ayni damdagi ogʻriq uchun har doim **-yor** (*başım ağrıyor*) ishlatiladi. "Dorini ichish" uchun esa *almak* yoki *içmek* toʻgʻri (*ilacı aldım*).`,
    examples: [
      { tr: 'Dünden beri boğazım çok ağrıyor ve hafif ateşim var.', uz: 'Kechadan beri tomogʻim juda ogʻriyapti va biroz isitmam bor.', noteUz: 'dünden beri + egalik + ağrıyor' },
      { tr: 'Karnım çok ağrıyor, acilen doktora gitmem lazım.', uz: 'Qornim juda ogʻriyapti, zudlik bilan shifokorga borishim kerak.', noteUz: 'Unli tushishi: karın → karnım' },
      { tr: 'Burnum tıkalı olduğu için gece rahat uyuyamadım.', uz: 'Burnim bitib qolgani uchun kechasi yaxshi uxlay olmadim.', noteUz: 'Unli tushishi: burun → burnum' },
      { tr: 'Doktor bey, lütfen ağzınızı açın dedi ve boğazıma baktı.', uz: 'Shifokor, iltimos ogʻzingizni oching dedi va tomogʻimga qaradi.', noteUz: 'Unli tushishi: ağız → ağzınız' },
      { tr: 'Bu hapı yemeklerden sonra tok karnına günde iki kez alın.', uz: 'Bu tabletkani ovqatlardan keyin toʻq qoringa kuniga ikki marta iching.', noteUz: 'tok karnına = toʻq qoringa; aç karnına = och qoringa' },
      { tr: 'Herhangi bir ilaca alerjiniz var mı? — Hayır, yok.', uz: 'Biror doridan allergiyangiz bormi? — Yoʻq.', noteUz: 'ilaç → ilaca (ç → c yumshashi)' },
      { tr: 'Reçeteniz varsa ilaçları nöbetçi eczaneden alabilirsiniz.', uz: 'Retseptingiz boʻlsa dorilarni navbatchi dorixonadan olishingiz mumkin.', noteUz: 'nöbetçi eczane = navbatchi dorixona' },
      { tr: 'Başım dönüyor ve kendimi oldukça hâlsiz hissediyorum.', uz: 'Boshim aylanyapti va oʻzimni ancha holsiz his qilyapman.', noteUz: 'dönmek = aylanmoq; hâlsiz = kuchsiz/holsiz' },
      { tr: 'Üşütmüşsünüz, bol sıvı tüketin ve sıcak çorba için.', uz: 'Shamollab qolibsiz, koʻp suyuqlik iching va issiq shoʻrva tanovul qiling.', noteUz: 'Eshitilgan/xulosa maʼnosi: üşütmüşsünüz' },
      { tr: 'Çok geçmiş olsun, bir an önce iyileşip ayağa kalkın!', uz: 'Tezroq tuzalib keting, bir zumda sogʻayib oyoqqa turing!', noteUz: 'Klassik turk sogʻlik tilagi' },
    ],
  },

  'a2-08': {
    explanationUz: `### Keng zamon (Geniş Zaman: -r / -ar / -er / -ır / -ir / -ur / -ür)
Keng zamon turk tilining eng koʻp qirrali zamonidir. **4 ta asosiy ma'nosi** bor:
1. **Doimiy odatlar va kun tartibi:** *Her sabah erken kalk**ar**ım.* (Har tong erta turaman.)
2. **Umumiy haqiqatlar / tabiat qonunlari:** *Su yüz derecede kayna**r**.* (Suv 100 darajada qaynaydi.)
3. **Shaxsiy tamoyil / qat'iy fe'l-atvor:** *Asla yalan söyle**mem**.* (Hech qachon yolgʻon gapirmayman.)
4. **Xushmuomala iltimos / taklif:** *Kapıyı aç**ar mısınız**?* (Eshikni ochib berasizmi?) *Bir çay iç**er misiniz**?* (Choy ichasizmi?)

### Qoʻshimchani tanlashning 3 ta oltin qoidasi
1. **Unli bilan tugagan fe'llar** → faqat **-r**: *oku**r***, *başla**r***, *bekle**r***, *dinle**r***, *uyu**r***, *yürü**r***.
2. **Bir boʻgʻinli, undosh bilan tugagan fe'llar** → koʻpincha **-ar / -er**: *yap**ar***, *yaz**ar***, *aç**ar***, *iç**er***, *bak**ar***, *çık**ar***, *gi**der*** (*git- → gid-*), *e**der*** (*et- → ed-*).
3. **Koʻp boʻgʻinli, undosh bilan tugagan fe'llar** → **-ır / -ir / -ur / -ür**: *çalış**ır***, *öğren**ir***, *konuş**ur***, *düşün**ür***, *hazırlan**ır***, *bitir**ir***.

### ALBATTA YODLANG: 13 ta istisno bir boʻgʻinli fe'l (**-ır/-ir/-ur/-ür** oladi!)
| Fe'l | Keng zamon | Ma'nosi | Fe'l | Keng zamon | Ma'nosi |
|---|---|---|---|---|---|
| *almak* | **alır** | oladi | *olmak* | **olur** | boʻladi |
| *bilmek* | **bilir** | biladi | *ölmek* | **ölür** | oʻladi |
| *bulmak* | **bulur** | topadi | *sanmak* | **sanır** | oʻylaydi |
| *durmak* | **durur** | toʻxtaydi | *varmak* | **varır** | yetadi |
| *gelmek* | **gelir** | keladi | *vermek* | **verir** | beradi |
| *görmek* | **görür** | koʻradi | *vurmak* | **vurur** | uradi |
| *kalmak* | **kalır** | qoladi | | | |

### Toʻliq tuslanish jadvali (Boʻlishli / Boʻlishsiz / Soʻroq)
**Diqqat:** Boʻlishsizda **-maz / -mez** ishlatiladi, lekin **ben** va **biz** shaxslarida **"z" tushib qoladi**!

| Shaxs | Boʻlishli (*yapmak*) | Boʻlishsiz (*yapmamak*) | Soʻroq (*gelmek*) | Boʻlishsiz soʻroq |
|---|---|---|---|---|
| **ben** | yap**arım** | yap**mam** *(yapmazım ❌!)* | gelir **miyim**? | gel**mez miyim**? |
| **sen** | yap**arsın** | yap**mazsın** | gelir **misin**? | gel**mez misin**? |
| **o** | yap**ar** | yap**maz** | gelir **mi**? | gel**mez mi**? |
| **biz** | yap**arız** | yap**mayız** *(yapmazız ❌!)* | gelir **miyiz**? | gel**mez miyiz**? |
| **siz** | yap**arsınız** | yap**mazsınız** | gelir **misiniz**? | gel**mez misiniz**? |
| **onlar** | yap**arlar** | yap**mazlar** | gelirler **mi**? | gel**mezler mi**? |

### Hozirgi zamon (-yor) vs Keng zamon (-r/-ar/-er)
- *Şimdi kahve iç**iyor**um.* → Ayni shu lahzada qoʻlimda qahva bor.
- *Her sabah kahve iç**er**im.* → Mening doimiy odatim (hozir ichmayotgan boʻlsam ham).
- *Yarın gel**iyor**um.* → Aniq rejalashtirilgan kelajak.
- *İstersen yarın gel**ir**im.* → Tayyorlik / va'da / shartga bogʻliq kelajak!

### Takroriylik ravishlari (kalit soʻzlar)
*her zaman / daima* (doimo), *genellikle* (odatda), *sık sık* (tez-tez), *bazen / ara sıra* (ba'zan), *nadiren* (kamdan-kam), *asla / hiçbir zaman* (hech qachon — **boʻlishsiz fe'l bilan!**).

> Diqqat: Koʻp uchraydigan xato — *gel**er*** ❌ → **gelir** ✅ (13 ta istisnodan biri!); *yap**mazım*** ❌ → **yapmam** ✅; *iç**meziz*** ❌ → **içmeyiz** ✅!`,
    examples: [
      { tr: 'Her sabah saat altıda kalkar ve yarım saat spor yaparım.', uz: 'Har tong soat oltida turaman va yarim soat sport bilan shugʻullanaman.', noteUz: 'Bir boʻgʻinli: kalk + ar, yap + ar + ım' },
      { tr: 'Güneş doğudan doğar, batıdan batar.', uz: 'Quyosh sharqdan chiqadi, gʻarbdan botadi.', noteUz: 'Umumiy haqiqat / tabiat qonuni' },
      { tr: 'Asla yalan söylemem ve geç saatte kahve içmem.', uz: 'Hech qachon yolgʻon gapirmayman va kech payt qahva ichmayman.', noteUz: 'ben boʻlishsiz: "z" tushadi (-mam / -mem)' },
      { tr: 'Affedersiniz, şu pencereyi biraz açar mısınız?', uz: 'Kechirasiz, anavi derazani biroz ochib berasizmi?', noteUz: 'Xushmuomala iltimos: aç + ar mısınız?' },
      { tr: 'Hafta sonları genellikle ailemle evde kalırım.', uz: 'Dam olish kunlari odatda oilam bilan uyda qolaman.', noteUz: 'Istisno feʼl: kalmak → kalır' },
      { tr: 'Biz her zaman sözümüzü tutarız, merak etmeyin.', uz: 'Biz har doim vaʼdamizning ustidan chiqamiz, xavotir olmang.', noteUz: 'biz: tut + ar + ız' },
      { tr: 'Kardeşim erken yatmaz ama hafta içi vaktinde uyanır.', uz: 'Ukam erta yotmaydi, lekin ish kunlari vaqtida uygʻonadi.', noteUz: 'Boʻlishsiz: yat + maz; koʻp boʻgʻinli: uyan + ır' },
      { tr: 'İstersen bu konuyu sana daha sonra anlatırım.', uz: 'Xohlasang bu mavzuni senga keyinroq tushuntirib beraman.', noteUz: 'Oʻz ixtiyori / tayyorlik: anlat + ır + ım' },
      { tr: 'Ağaç yaşken eğilir, demir tavında dövülür.', uz: 'Daraxtni yoshligida eg, temirni qizigʻida bos.', noteUz: 'Maqollarda doim keng zamon ishlatiladi' },
      { tr: 'Bu yolu biliyor musunuz? Bilmezseniz size tarif ederim.', uz: 'Bu yoʻlni bilasizmi? Bilmasangiz sizga tushuntirib beraman.', noteUz: 'Istisno: bil → bilir / bilmez; et- → eder' },
    ],
  },

  'a2-09': {
    explanationUz: `### Joy koʻmakchilari (İsim Tamlaması qoidasi bilan!)
Turk tilida "bankning yonida", "bogʻning roʻparasida", "stolning ustida" kabi ifodalar **aniq qaratqichli birikma** (*A-nın B-si*) shaklida tuziladi:

**Formula:** **Joy + -(n)ın/in/un/ün + koʻmakchi + -(s)ı/i/u/ü + n + kelishik (-da / -a / -dan)**

| Koʻmakchi | Oʻzbekcha | Toʻliq misol | Kelishikli boshqa shakllar |
|---|---|---|---|
| **yanında** | yonida | *Banka**nın yanında*** | *yanına* (yoniga), *yanından* (yonidan) |
| **karşısında** | roʻparasida | *Park**ın karşısında*** | *karşısına* (roʻparasiga) |
| **arkasında** | orqasida | *Okul**un arkasında*** | *arkasına* (orqasiga), *arkasından* (orqasidan) |
| **önünde** | oldida | *Müze**nin önünde*** | *önüne* (oldiga), *önünden* (oldidandan/yonidan) |
| **içinde** | ichida | *Çanta**nın içinde*** | *içine* (ichiga), *içinden* (ichidan) |
| **dışında** | tashqarisida | *Şehir**in dışında*** | *dışına* (tashqarisiga), *dışından* |
| **üstünde / üzerinde** | ustida | *Masa**nın üstünde*** | *üstüne* (ustiga), *üstünden* (ustidan) |
| **altında** | ostida / tagida | *Köprü**nün altında*** | *altına* (ostiga), *altından* (ostidan) |
| **arasında** | orasida | *İki bina**nın arasında*** | *arasına* (orasiga), *arasından* (orasidan) |
| **etrafında** | atrofida | *Göl**ün etrafında*** | *etrafına* (atrofiga) |
| **köşesinde** | burchagida | *Cadde**nin köşesinde*** | *köşesine* (burchagiga) |

### Oʻzgaruvchan "n" bogʻlovchi harfi (juda muhim!)
1. **Qaratqichda (-nın/-nin/-nun/-nün):** soʻz **unli** bilan tugasa **"n"** qoʻshiladi: *banka**n**ın*, *müze**n**in*, *kutu**n**un*, *köprü**n**ün*.
2. **Koʻmakchidan keyin (III shaxs egalik + kelishik):** **har doim "n"** qoʻshiladi! *yanı**n**da*, *arkası**n**da*, *önü**n**e*, *altı**n**dan*.

### Yoʻl soʻrash va tushuntirish (Shahar navigatsiyasi)
- **Yoʻl soʻrash:** *Affedersiniz, en yakın metro istasyonu nerede?* / *Taksim’e nasıl gidebilirim?*
- **Yoʻl koʻrsatish:**
  - *Düz gidin.* (Toʻgʻriga yuring.) / *Dümdüz devam edin.* (Toʻppa-toʻgʻri davom eting.)
  - *Sağa / Sola dönün.* (Oʻngga / chapga buriling.)
  - *Trafik ışıklarından geçin.* (Svetofordan oʻting.)
  - *İlk / İkinci sokaktan sağa girin.* (Birinchi / ikkinchi koʻchadan oʻngga kiring.)
  - *Beş dakika yürüme mesafesinde.* (Besh daqiqa piyoda masofada.)
  - *Tam karşınızda göreceksiniz.* (Shundoqqina roʻparangizda koʻrasiz.)

### Mehmonxona va sayohatda zarur iboralar
| Vaziyat | Turkcha ibora | Oʻzbekcha |
|---|---|---|
| Bron | *İki gecelik tek / çift kişilik oda rezervasyonum var.* | Ikki kechalik bir / ikki kishilik xona bronim bor. |
| Vaqt | *Giriş (check-in) 14:00, çıkış (check-out) 12:00.* | Kirish 14:00, chiqish 12:00. |
| Qulaylik | *Kahvaltı fiyata dâhil mi? Wi-Fi şifresi nedir?* | Nonushta narxga kiradimi? Wi-Fi paroli nima? |
| Muammo | *Klima / Sıcak su çalışmıyor, bakabilir misiniz?* | Konditsioner / Issiq suv ishlamayapti, koʻrib bera olasizmi? |

> Mini-dialog (Yoʻl soʻrash):
> — **Affedersiniz, buralarda eczane var mı?**
> — **Evet, çok yakın. Düz gidin, ilk ışıklardan sola dönün. Eczane, büyük bankanın hemen yanında, parkın karşısında.**
> — **Yürüyerek ne kadar sürer?** — **En fazla beş dakika!**

> Diqqat: **Notoʻgʻri** va **Toʻgʻri**: *banka**nın** yanı**d**a* ❌ → **bankanın yanında** ✅; *okul**un** önü**d**e* ❌ → **okulun önünde** ✅; *sol**da** dönün* ❌ → **sola dönün** ✅ (*dönmek* yoʻnalishni talab qiladi!).`,
    examples: [
      { tr: 'Eczane, büyük bankanın hemen yanında bulunuyor.', uz: 'Dorixona katta bankning shundoqqina yonida joylashgan.', noteUz: 'banka + nın + yan + ı + n + da' },
      { tr: 'Düz gidin, trafik ışıklarından sola dönün ve ilerleyin.', uz: 'Toʻgʻriga yuring, svetofordan chapga buriling va davom eting.', noteUz: 'sol + a = sola (yönelme + dönmek)' },
      { tr: 'Otelimiz metro istasyonunun tam karşısında, çok merkezi.', uz: 'Mehmonxonamiz metro bekatining shundoqqina roʻparasida, juda markaziy.', noteUz: 'istasyon + un + karşı + sı + n + da' },
      { tr: 'Anahtarlarım çantanın içinde değil, masanın üstündeymiş.', uz: 'Kalitlarim sumkaning ichida emas, stolning ustida ekan.', noteUz: 'iç + i + n + de; üst + ü + n + de + y + miş' },
      { tr: 'Kedi sıcak olduğu için koltuğun altında uyuyor.', uz: 'Mushuk issiq boʻlgani uchun kresloning tagida uxlayapti.', noteUz: 'k → ğ yumshashi: koltuk → koltuğun altında' },
      { tr: 'Restoran, müze ile kütüphanenin arasında kalıyor.', uz: 'Restoran muzey bilan kutubxonaning orasida joylashgan.', noteUz: 'A ile B + nin arasında' },
      { tr: 'Giriş saati 14:00, çıkış ise 12:00. Kahvaltı fiyata dâhil mi?', uz: 'Kirish soati 14:00, chiqish esa 12:00. Nonushta narxga kiradimi?', noteUz: 'Mehmonxona qabulida muhim savol' },
      { tr: 'Odamızın penceresi denize bakıyor, manzara harika.', uz: 'Xonamizning derazasi dengizga qaragan, manzara ajoyib.', noteUz: 'odamız + ın penceresi; denize bakmak' },
      { tr: 'İkinci sokaktan sağa girin, beş dakika yürüme mesafesinde.', uz: 'Ikkinchi koʻchadan oʻngga kiring, besh daqiqa piyoda masofada.', noteUz: 'sağ + a girmek; yürüme mesafesi' },
      { tr: 'Çocuklar gölün etrafında bisiklet sürüyorlar.', uz: 'Bolalar koʻlning atrofida velosiped haydashyapti.', noteUz: 'göl + ün + etraf + ı + n + da' },
    ],
  },

  'a2-10': {
    explanationUz: `### Qobiliyat va imkoniyat (Yeterlilik: -(y)abil / -(y)ebil)
Biror ishni **qila olish**, **bilish** yoki **sharoit boʻlishini** bildirish uchun fe'lga **-(y)abil** (qalin) yoki **-(y)ebil** (ingichka) qoʻshiladi va undan keyin istalgan zamon hamda shaxs qoʻshimchasi keladi:

| Zamon | Boʻlishli | Boʻlishsiz (**-(y)ama / -(y)eme**) | Soʻroq |
|---|---|---|---|
| **Hozirgi (-yor)** | *konuş**abiliyorum*** (gapira olyapman) | *konuş**amıyorum*** (gapira olmayapman) | *konuş**abiliyor musun**?* |
| **Keng (-r)** | *yüz**ebilirim*** (suza olaman) | *yüz**emem*** (suza olmayman) | *yüz**ebilir misin**?* |
| **Oʻtgan (-dı)** | *yetiş**ebildik*** (yetib kela oldik) | *yetiş**emedik*** (yetib kela olmadik) | *yetiş**ebildiniz mi**?* |
| **Kelasi (-acak)** | *gel**ebileceğim*** (kela olaman) | *gel**emeyeceğim*** (kela olmayman) | *gel**ebilecek misiniz**?* |

### A2 darajaning ENG NOZIK NUQTASI: oddiy boʻlishsiz vs qobiliyat boʻlishsizi!
Boʻlishsiz shaklda **"-bil-" tushib qoladi** va faqat bitta **"-a- / -e-"** unlisi qoladi! U gap ma'nosini **tubdan** oʻzgartiradi:

| Oddiy boʻlishsiz (*xohlamadim / qilmadim*) | Imkoniyat boʻlishsizi (*qila olmadim / ilojim boʻlmadi*) |
|---|---|
| *Dün gel**me**dim.* (Kelmadim.) | *Dün gel**eme**dim.* (Kela **olmadim** — kasal edim!) |
| *Sınavı geç**me**di.* (Oʻtmadi.) | *Sınavı geç**eme**di.* (Oʻta **olmadi**!) |
| *Bu soruyu yap**mı**yorum.* (Qilmayapman.) | *Bu soruyu yap**amı**yorum.* (Qila **olmayapman** — qiyin!) |
| *Araba sür**me**m.* (Haydamayman.) | *Araba sür**eme**m.* (Hayday **olmayman** — bilmayman!) |
| *Yarın gel**meyeceğim**.* (Kelmayman.) | *Yarın gel**emeyeceğim**.* (Kela **olmayman** — ishim bor!) |

*(Eslatma: Ba'zi "ihtimal / ehtimol" gaplarda *"Yağmur yağabilir"* = "Yomgʻir yogʻishi mumkin" — bu yerda ham **-(y)abil** ishlatiladi!)*

### Hobbilar va yoqtirish: -mayı / -meyi sevmek
Biror **harakatni** yoqtirish, yomon koʻrish, xohlash yoki unutmaslik uchun fe'lga **-ma / -me** (harakat nomi) qoʻshilib, keyin fe'l talab qilgan kelishik ulanadi:
- **sevmek / nefret etmek / unutmak / bitirmek → tushum kelishigi (-(y)ı / -(y)i):**
  - *Müzik dinle**meyi** seviyorum.* (Musiqa tinglashni yaxshi koʻraman.)
  - *Kitap oku**mayı** çok severim.* (Kitob oʻqishni juda yoqtiraman.)
  - *Kapıyı kapat**mayı** unutma!* (Eshikni yopishni unutma!)
- **başlamak / çalışmak / alışmak / devam etmek → joʻnalish kelishigi (-(y)a / -(y)e):**
  - *Türkçe öğren**meye** başladım.* (Turkcha oʻrganishni boshladim.)
  - *Erken kalk**maya** alıştım.* (Erta turishga koʻnikdim.)
- **hoşlanmak / korkmak / vazgeçmek → chiqish kelishigi (-dan / -den):**
  - *Yüz**mekten** hoşlanıyorum.* (Suzishni yoqtiraman — bu yerda **-mak/-mek + tan**!)

### A2 daraja yakuniy grammatik xarita (11–20-darslar)
- **Zamonlar:** Aniq oʻtgan (**-dı**), Eshitilgan oʻtgan (**-mış**), Kelasi (**-(y)acak**), Keng zamon (**-r/-ar/-ir**).
- **Qiyoslash:** *daha*, *çok daha*, *en*, *kadar*.
- **Mayllar:** Buyruq (*gel/gelin/gelsin*), Istak (*-(y)ayım / -(y)alım*), Xushmuomala (*-(y)abilir miyim?*).
- **Tana & Yoʻnalish:** Unli tushishi (*karnım, burnum*), Joy koʻmakchilari (*bankanın yanında*), Qobiliyat (*-(y)abil / -(y)ama*).

> Diqqat: Koʻp uchraydigan xato — *"Gele**bilme**dim"* ❌! Kundalik va rasmiy turk tilida "kela olmadim" uchun har doim **qisqa shakl** — **gelemedim** ✅ ishlatiladi. *"-abilme-"* faqat juda kam hollarda ("ehtimol kelmasligi mumkin": *Gelmeyebilir*) ishlatiladi.`,
    examples: [
      { tr: 'Hem Türkçe hem İngilizce akıcı konuşabiliyorum.', uz: 'Ham turkcha, ham inglizcha ravon gapira olaman.', noteUz: 'konuş + abil + iyor + um (a/o/u → -abil)' },
      { tr: 'Dün çok hastaydım, bu yüzden toplantıya gelemedim.', uz: 'Kecha juda kasal edim, shuning uchun majlisga kela olmadim.', noteUz: 'Boʻlishsiz imkoniyat: gel + eme + di + m' },
      { tr: 'Özbek pilavını çok güzel pişirebiliyor musun?', uz: 'Oʻzbek oshini juda chiroyli pishira olasanmi?', noteUz: 'pişir + ebil + iyor musun?' },
      { tr: 'Bu akşam hava çok bulutlu, yağmur yağabilir.', uz: 'Bugun kechqurun havo juda bulutli, yomgʻir yogʻishi mumkin.', noteUz: '-(y)abil ning "ehtimol" maʼnosi' },
      { tr: 'İyi yüzemem ama doğada yürüyüş yapmayı çok severim.', uz: 'Yaxshi suza olmayman, lekin tabiatda sayr qilishni juda yoqtiraman.', noteUz: 'yüz + eme + m; yap + ma + y + ı sevmek' },
      { tr: 'Trafik yüzünden uçağa zamanında yetişemedik.', uz: 'Tirbandlik sababli samolyotga oʻz vaqtida yetib kela olmadik.', noteUz: 'yetiş + eme + di + k' },
      { tr: 'Evden çıkmadan önce ışıkları kapatmayı unutma!', uz: 'Uydan chiqishdan oldin chiroqlarni oʻchirishni unutma!', noteUz: 'kapat + ma + y + ı unutmak' },
      { tr: 'Artık İstanbul’daki hızlı hayata alıştım, rahatça gezebiliyorum.', uz: 'Endi Istanbuldagi tez hayotga oʻrgandim, bemalol aylana olyapman.', noteUz: 'gez + ebil + iyor + um' },
      { tr: 'Gelecek hafta sana uğrayamayacağım, şehir dışında olacağım.', uz: 'Kelasi hafta senikiga kira olmayman, shahar tashqarisida boʻlaman.', noteUz: 'Kelasi boʻlishsiz imkoniyat: uğra + y + ama + y + acağ + ım' },
      { tr: 'İki yıl önce hiç Türkçe konuşamıyordum, şimdi hikâye okuyabiliyorum.', uz: 'Ikki yil oldin umuman turkcha gapira olmasdim, hozir hikoya oʻqiy olyapman.', noteUz: 'konuş + amı + yor + du + m vs oku + y + abil + iyor + um' },
    ],
  },
};
