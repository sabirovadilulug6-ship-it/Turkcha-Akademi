import type { LessonExplanationPack } from './a1-a2.ts';

export const EXPLANATIONS_B2: Record<string, LessonExplanationPack> = {
  'b2-01': {
    explanationUz: `### Majhul nisbat (Edilgen Çatı) — bajaruvchi noma'lum yoki muhim boʻlmaganda
Rasmiy hujjatlar, yangiliklar, ilmiy maqolalar, qonunlar va e'lonlarda majhul nisbat juda keng ishlatiladi: *"Kutubxona ochildi"*, *"Shartnoma imzolandi"*, *"Murojaat koʻrib chiqilmoqda"*. Oʻzbek tilidagi **-il / -in** qoʻshimchasiga toʻliq mos keladi.

### Qoʻshimchani tanlashning 3 ta oltin qoidasi
| Fe'lning oxirgi harfi | Majhul qoʻshimchasi | Misollar (Aniq → Majhul) | Oʻzbekcha |
|---|---|---|---|
| **Unli** (*a, e, ı, i, o, ö, u, ü*) | **-n** | *oku- → oku**n**mak*; *temizle- → temizle**n**mek*; *imzala- → imzala**n**mak*; *söyle- → söyle**n**mek* | oʻqilmoq, tozalanmoq, imzolanmoq, aytilmoq |
| **"l" undoshi** | **-ın / -in / -un / -ün** | *al- → al**ın**mak*; *bil- → bil**in**mek*; *bul- → bul**un**mak*; *sil- → sil**in**mek*; *böl- → böl**ün**mek* | olinmoq, bilinmoq, topilmoq, oʻchirilmoq, boʻlinmoq |
| **Boshqa barcha undoshlar** | **-ıl / -il / -ul / -ül** | *aç- → aç**ıl**mak*; *yaz- → yaz**ıl**mak*; *gör- → gör**ül**mek*; *kur- → kur**ul**mak*; *yap- → yap**ıl**mak* | ochilmoq, yozilmoq, koʻrilmoq, tuzilmoq, qilinmoq |

### Aniq gapni majhul gapga aylantirish (Qadam-baqadam!)
1. **Aniq gap:** *Müdür **sözleşmeyi** imzaladı.* (Direktor shartnomani imzoladi.)
2. **Toʻldiruvchi ega boʻladi** (*tushum kelishigi tushadi!*): ***Sözleşme*** ...
3. **Fe'lga majhul qoʻshimcha qoʻshiladi:** *... imzala**n**dı.*
4. **Agar bajaruvchi kerak boʻlsa:** ***tarafından*** (tomonidan) yoki ***-ca / -ce*** (tashkilot/rasmiy organ) qoʻshiladi:
   - *Sözleşme **müdür tarafından** imzalandı.* (Shartnoma direktor tomonidan imzolandi.)
   - *Karar **bakanlıkça** duyuruldu.* (Qaror vazirlik tomonidan e'lon qilindi.)

### Majhul nisbat barcha zamonlarda
| Zamon | Misol (*yapmak → yapılmak*) | Oʻzbekcha |
|---|---|---|
| Hozirgi | *yapıl**ıyor*** | qilinyapti |
| Aniq oʻtgan | *yapıl**dı*** | qilindi |
| Rasmiy oʻtgan | *yapıl**mıştır*** | amalga oshirilgan |
| Kelasi | *yapıl**acak*** | qilinadi / amalga oshiriladi |
| Keng zamon | *yapıl**ır*** | qilinadi (odat/qoida) |
| Majburiyat | *yapıl**malı*** | qilinishi kerak |

### Oʻtimsiz fe'llarda majhul nisbat (Shaxssiz gaplar / Taqiqlar)
Oʻtimsiz fe'llar ham majhul boʻla oladi — bunda gapning egasi yoʻq, ma'no **"hech kim / hammaga tegishli qoida"**:
- *Burada sigara iç**il**mez.* (Bu yerda chekilmaydi.)
- *Bu kapıdan gir**il**mez.* (Bu eshikdan kirilmaydi.)
- *Çimlere bas**ıl**maz.* (Maysaga bosilmaydi.)
- *Biletlerle içeri gir**il**ir.* (Chiptalar bilan ichkariga kiriladi.)

> Diqqat: **Notoʻgʻri** va **Toʻgʻri**:
> - *al**ıl**dı / bul**ul**du / sil**il**di* ❌ → **alındı / bulundu / silindi** ✅ (**l** dan keyin **-ın/-in/-un/-ün**!).
> - *yaz**ın**dı / aç**ın**dı* ❌ → **yazıldı / açıldı** ✅.
> - **Istisno yumshash:** *ye- → ye**n**mek* / *yeni**l**mek*; *de- → de**n**mek* / *deni**l**mek*; *et- → e**d**ilmek*; *git- → gi**d**ilmek*.`,
    examples: [
      { tr: 'Yeni kültür merkezi dün resmî törenle açıldı.', uz: 'Yangi madaniyat markazi kecha rasmiy marosim bilan ochildi.', noteUz: 'aç + ıl + dı (undosh → -ıl)' },
      { tr: 'Sözleşme her iki taraf tarafından dikkatle incelenip imzalandı.', uz: 'Shartnoma har ikki tomon tomonidan diqqat bilan oʻrganilib imzolandi.', noteUz: 'Unli → imzala + n + dı; tarafından' },
      { tr: 'Toplantı yoğun program nedeniyle gelecek haftaya ertelendi.', uz: 'Majlis tigʻiz dastur sababli kelasi haftaga qoldirildi.', noteUz: 'ertele + n + di' },
      { tr: 'Bu sınavda sözlük ve telefon kullanılmasına izin verilmez.', uz: 'Bu imtihonda lugʻat va telefondan foydalanishga ruxsat berilmaydi.', noteUz: 'ver + il + mez ("r" undoshi → -il)' },
      { tr: 'Kayıp cüzdan güvenlik görevlilerince bulundu ve sahibine teslim edildi.', uz: 'Yoʻqolgan hamyon xavfsizlik xodimlari tomonidan topildi va egasiga topshirildi.', noteUz: 'bul ("l") → bulun + du; et- → edil + di' },
      { tr: 'Alınan tüm kararlar kurul tarafından onaylanmıştır.', uz: 'Qabul qilingan barcha qarorlar kengash tomonidan tasdiqlangan.', noteUz: 'al ("l") → alın + an; onaylan + mıştır' },
      { tr: 'Bu salonda sigara içilmez ve yüksek sesle konuşulmaz.', uz: 'Bu zalda chekilmaydi va baland ovozda gaplashilmaydi.', noteUz: 'Umumiy qoida va taqiq (shaxssiz majhul)' },
      { tr: 'Yaz boyunca bu yolda bakım çalışmaları yapılacaktır.', uz: 'Yoz davomida bu yoʻlda taʼmirlash ishlari olib boriladi.', noteUz: 'Kelasi majhul: yap + ıl + acaktır' },
      { tr: 'Müzedeki tarihî eserler büyük bir özenle korunmaktadır.', uz: 'Muzeydagi tarixiy asarlar katta eʼtibor bilan saqlanmoqda.', noteUz: 'koru + n + maktadır (rasmiy davomiy)' },
      { tr: 'Başvuru sonuçları cuma günü internet sitesinde duyurulacak.', uz: 'Ariza natijalari juma kuni internet saytida eʼlon qilinadi.', noteUz: 'duyur + ul + acak' },
    ],
  },

  'b2-02': {
    explanationUz: `### Orttirma nisbat (Ettirgen Çatı) — ishni boshqa birovga bajartirish
Oʻzbek tilidagi **-dir / -tir / -t / -ir** (*yozdirdim, tozalatdim, oʻqitdim, pishirtirdim*) qoʻshimchasiga toʻliq mos keladi. Ishni bajaruvchi **oʻzi emas**, balki **boshqa birovga** (sartaroshga, ustaga, talabaga, xodimga) qildiradi.

### 4 xil qoʻshimchani tanlash jadvali
| Fe'l turi | Qoʻshimcha | Misollar (Asl → Orttirma) | Oʻzbekcha |
|---|---|---|---|
| **Unli** bilan tugagan yoki **r / l** bilan tugagan **koʻp boʻgʻinli** fe'llar | **-t** | *temizle → temizle**t**mek*; *boya → boya**t**mak*; *yıka → yıka**t**mak*; *getir → getir**t**mek*; *düzel → düzel**t**mek* | tozalatmoq, boʻyatmoq, yuvdirmoq, keltirtirmoq, tuzattirmoq |
| **Koʻpchilik undosh** bilan tugagan fe'llar | **-dır / -dir / -dur / -dür** *(Fıstıkçı Şahap → **-tır / -tir / -tur / -tür**)* | *yaz → yaz**dır**mak*; *bil → bil**dir**mek*; *bul → bul**dur**mak*; *yap → yap**tır**mak*; *kes → kes**tir**mek*; *aç → aç**tır**mak* | yozdirmoq, bildirmoq, toptirmoq, qildirmoq, kestirmoq, ochtirmoq |
| **Ayrim bir boʻgʻinli maxsus fe'llar** | **-ıt / -it / -ut / -üt** | *kork → kork**ut**mak*; *ak → ak**ıt**mak*; *kok → kok**ut**mak*; *sark → sark**ıt**mak* | qoʻrqitmoq, oqizmoq, hid chiqartmoq (sasitmoq), osiltirmoq |
| **Maxsus bir boʻgʻinli fe'llar** | **-ır / -ir / -ur / -ür** | *piş → piş**ir**mek*; *düş → düş**ür**mek*; *bit → bit**ir**mek*; *iç → iç**ir**mek*; *uç → uç**ur**mak*; *doğ → doğ**ur**mak* | pishirmoq, tushirmoq, bitirmoq, ichirmoq, uchirmoq |

### Gapdagi kelishiklar (Ikki toʻldiruvchi qoidasi!)
1. **Asl fe'l oʻtimsiz boʻlsa** (*uyumak, gülmek, ağlamak*):
   - *Çocuk uyudu.* → *Anne **çocuğu** uyu**ttu**.* (Ona bolani uxlatdi — **tushum -ı/-i**!)
2. **Asl fe'l oʻtimli boʻlsa** (*okumak, yazmak, imzalamak*):
   - *Kimga* (**-a/-e**) + *nimani* (**-ı/-i**) + *fe'l-dır*
   - *Öğretmen **öğrencilere** **metni** oku**ttu**.* (Oʻqituvchi oʻquvchilarga matnni oʻqitdi.)
   - *Müdür **asistanına** **raporu** yaz**dırdı**.* (Direktor yordamchisiga hisobotni yozdirdi.)
3. **Bajaruvchi aytilmasa (xizmat koʻrsatish — sartarosh, usta, shifokor):**
   - *Saçımı kes**tirdim**.* (Sochimni oldirdim.)
   - *Bilgisayarımı tamir et**tirdim**.* (Kompyuterimni tuzattirdim.)
   - *Dişlerimi kontrol et**tirdim**.* (Tishlarimni tekshirtirdim.)

### Qoʻshaloq orttirish (Katmerli ettirgen)
Ba'zan ogʻzaki nutqda ikki marta orttirish uchraydi: *yaptır**t**mak* (kimgadir aytib, yana boshqaga qildirish), *temizle**ttir**mek*, *boyat**tır**mak*. Rasmiy yozuvda oddiy shakl (*yaptırmak, temizletmek*) afzalroq.

### Ma'nosini bilib qoʻyish kerak boʻlgan "doimiy" orttirma fe'llar
*bitirmek* (tugatmoq), *geçirmek* (oʻtkazmoq), *hazırlatmak* (tayyorlatmoq), *hatırlatmak* (eslatmoq), *unutturmak* (unuttirmoq), *hissettirmek* (his qildirmoq), *değiştirmek* (almashtirmoq).

> Diqqat: **Notoʻgʻri** va **Toʻgʻri**: *temizle**dir**mek* ❌ → **temizletmek** ✅ (unli bilan tugagani uchun **-t**!); *kes**dir**mek* ❌ → **kestirmek** ✅ (**s** jarangsiz → **-tir**!); *piş**dir**mek* ❌ → **pişirmek** ✅.`,
    examples: [
      { tr: 'Vaktim olmadığı için arabayı oto yıkamada yıkattım.', uz: 'Vaqtim boʻlmagani uchun mashinani yuvish shoxobchasida yuvdirdim.', noteUz: 'yıka (unli) + t + tı + m' },
      { tr: 'Öğretmen öğrencilere bu uzun şiiri tek tek ezberletti.', uz: 'Oʻqituvchi oʻquvchilarga bu uzun sheʼrni bitta-bitta yodlatdi.', noteUz: 'ezberle + t + ti (kimga: öğrencilere)' },
      { tr: 'Ev sahibi taşınmadan önce tüm odaların duvarlarını boyattı.', uz: 'Uy egasi koʻchib oʻtishdan oldin barcha xonalar devorlarini boʻyatdi.', noteUz: 'boya + t + tı' },
      { tr: 'Bu resmî belgeyi mutlaka müdüre imzalatmamız gerekiyor.', uz: 'Bu rasmiy hujjatni albatta direktorga imzolatishimiz kerak.', noteUz: 'Kimga (-e) + nimani (-i) + imzala-t' },
      { tr: 'Yarın düğüne gideceğim için kuaförde saçımı kestireceğim.', uz: 'Ertaga toʻyga boradiganim uchun sartaroshxonada sochimni oldiraman.', noteUz: 'kes ("s" jarangsiz) + tir + eceğim' },
      { tr: 'Bilgisayarım bozulunca onu uzman bir ustaya tamir ettirdim.', uz: 'Kompyuterim buzilgach, uni tajribali ustaga tuzattirdim.', noteUz: 'tamir et + tir + dim' },
      { tr: 'Anneni çok endişelendiriyorsun, ona hemen haber ver!', uz: 'Onangni juda xavotirga solyapsan, unga darhol xabar ber!', noteUz: 'endişelen + dir (xavotirlantirmoq)' },
      { tr: 'Büyük şirketler genellikle yeni yazılımlarını dışarıda yaptırır.', uz: 'Yirik kompaniyalar odatda yangi dasturlarini tashqarida tayyorlatadi.', noteUz: 'yap ("p" jarangsiz) + tır + ır' },
      { tr: 'O güzel haber herkesi sevindirdi ve yüzleri güldürdü.', uz: 'Oʻsha xushxabar hammani quvontirdi va yuzlarni kuldirdi.', noteUz: 'sevin + dir; gül + dür' },
      { tr: 'Garsona iki bardak taze demlenmiş çay getirttik.', uz: 'Ofitsiantga ikki stakan yangi damlangan choy keltirtirdik.', noteUz: 'r bilan tugagan koʻp boʻgʻinli → getir + t + tik' },
    ],
  },

  'b2-03': {
    explanationUz: `### Bilvosita nutq / Koʻchirma gap (Dolaylı Anlatım)
Birovning aytgan gapini qoʻshtirnoqqa olmasdan, **oʻz nutqingiz tarkibiga** qoʻshib yetkazish uchun **4 ta qolip** ishlatiladi. Bu yangiliklar, ish uchrashuvlari va B2–C1 imtihonlarining eng muhim grammatik mavzusidir.

| Gap turi | Toʻgʻridan-toʻgʻri gap | Bilvosita gap qolipi | Misol (Aylantirilgan shakl) |
|---|---|---|---|
| **1. Hozirgi / oʻtgan xabar** | *Ali: "Ben evdeyim."* / *"Geldim."* | **-dığını / -diğini / -duğunu / -düğünü söyledi** | *Ali evde **olduğunu** / **geldiğini** söyledi.* |
| **2. Kelajak xabar** | *Ayşe: "Yarın geleceğim."* | **-(y)acağını / -(y)eceğini belirtti** | *Ayşe yarın **geleceğini** belirtti.* |
| **3. Buyruq / iltimos** | *Hoca: "Ödevinizi yapın!"* | **-masını / -mesini istedi (söyledi)** | *Hoca ödevimizi **yapmamızı** istedi.* |
| **4. Ha/Yoʻq savoli** | *Ahmet: "Sınavı geçtin mi?"* | **-ıp ...-madığını sordu** | *Ahmet sınavı **geçip geçmediğimi** sordu.* |

### 5. Soʻroq soʻzli savollarni yetkazish (*ne, nerede, ne zaman, kim, neden, nasıl*)
Bunday savollarda **-ıp ...-madığını** ishlatilmaydi — oddiy **-dığını / -(y)acağını** ishlatiladi:
- *"Saat kaçta geliyorsun?"* → *Bana **saat kaçta geldiğimi** sordu.* (Mendan soat nechada kelishimni soʻradi.)
- *"Nereye gideceksin?"* → ***Nereye gideceğimi** sordu.* (Qayerga borishimni soʻradi.)
- *"Bu kitabı nereden aldın?"* → *Bu kitabı **nereden aldığımı** sordu.*

### Ot gaplarni bilvosita nutqqa aylantirish ("olduğunu"!)
Toʻgʻridan-toʻgʻri gapda fe'l boʻlmasa (*"Çok yorgunum."*, *"Hava güzel."*, *"Param yok."*), bilvosita gapga aylantirganda **olmak** fe'li qoʻshiladi:
- *"Ben çok yorgunum."* → *Çok yorgun **olduğunu** söyledi.*
- *"Bugün vaktim yok."* → *Bugün vaktinin **olmadığını** belirtti.* (yok → **olmadığını**!)
- *"Bir fikrim var."* → *Bir fikrinin **olduğunu** ifade etti.* (var → **olduğunu**!)

### Olmoshlar va egaliklar qanday oʻzgaradi?
- *Mehmet: "**Ben** **senin** kitabını okudum."* → *Mehmet **benim** kitabımı **okuduğunu** söyledi.* (egalik **-u** → III shaxs!)
- *Annem bana: "Erken uyu!"* → *Annem bana erken **uyumamı** söyledi.* (**benim** uxlashim → *-mamı*!)
- *Doktor: "İlacınızı alın."* → *Doktor ilacımı **almamı** tavsiye etti.*

### "Söylemek" oʻrniga ishlatiladigan boy C1/B2 fe'llari
- **Xabar:** *belirtmek* (ta'kidlamoq), *açıklamak* (e'lon qilmoq/izohlamoq), *ifade etmek* (ifodalamoq), *bildirmek* (ma'lum qilmoq), *dile getirmek* (tilga olmoq).
- **Ogohlantirish/maslahat:** *uyarmak* (ogohlantirmoq), *hatırlatmak* (eslatmoq), *önermek / tavsiye etmek* (tavsiya qilmoq), *rica etmek* (iltimos qilmoq).

> Diqqat: Koʻp uchraydigan xato — *"Geldi**ğini**"* oʻrniga *"Geldi**ği** söyledi"* ❌ (tushum kelishigi **-(n)ı / -(n)i** majburiy, chunki *söylemek / sormak / istemek* tushum kelishigini talab qiladi!).`,
    examples: [
      { tr: 'Müdür, yarınki toplantının saat üçe ertelendiğini açıkladı.', uz: 'Direktor ertangi majlis soat uchga qoldirilganini eʼlon qildi.', noteUz: 'Majhul + xabar: ertelen + diğ + i + n + i' },
      { tr: 'Kerem gelecek hafta İstanbul’a kesin olarak döneceğini söyledi.', uz: 'Kerem kelasi hafta Istanbulga albatta qaytishini aytdi.', noteUz: 'Kelajak xabar: dön + eceğ + i + n + i' },
      { tr: 'Öğretmen öğrencilerden sınav sırasında sessiz olmalarını rica etti.', uz: 'Oʻqituvchi oʻquvchilardan imtihon paytida jim boʻlishlarini iltimos qildi.', noteUz: 'Iltimos/buyruq: ol + ma + ları + n + ı' },
      { tr: 'Arkadaşım bana projeyi zamanında bitirip bitirmediğimi sordu.', uz: 'Doʻstim mendan loyihani oʻz vaqtida tugatgan-tugatmaganimni soʻradi.', noteUz: 'Ha/yoʻq savol: bitirip bitirmediğimi' },
      { tr: 'Meteoroloji, yarın bölgede kuvvetli rüzgâr beklendiğini uyardı.', uz: 'Meteorologiya ertaga hududda kuchli shamol kutilayotgani haqida ogohlantirdi.', noteUz: 'Yangilik uslubi + uyarmak' },
      { tr: 'Doktor bana daha fazla su içmemi ve yürüyüş yapmamı tavsiye etti.', uz: 'Shifokor menga koʻproq suv ichishimni va sayr qilishimni tavsiya qildi.', noteUz: 'Buyruq/maslahat: iç + me + m + i' },
      { tr: 'Ahmet bugün çok yorgun olduğunu ve erken uyuyacağını ifade etti.', uz: 'Ahmet bugun juda charchaganini va erta uxlashini bildirdi.', noteUz: 'Ot gap → olduğunu + kelajak → uyuyacağını' },
      { tr: 'Bana yeni işime ne zaman başlayacağımı sordular.', uz: 'Mendan yangi ishimga qachon boshlashimni soʻrashdi.', noteUz: 'Soʻroq soʻzli savol: ne zaman başla + y + acağ + ım + ı' },
      { tr: 'Görevli, şu anda içeride hiç yer olmadığını belirtti.', uz: 'Xodim hozir ichkarida umuman joy yoʻqligini taʼkidladi.', noteUz: 'yok → olmadığını; var → olduğunu' },
      { tr: 'Annem evden çıkmadan önce pencereleri kapatmam gerektiğini hatırlattı.', uz: 'Onam uydan chiqishdan oldin derazalarni yopishim kerakligini eslatdi.', noteUz: 'gerek → gerek + tiğ + i + n + i' },
    ],
  },

  'b2-04': {
    explanationUz: `### Yuqori darajali qarama-qarshilik: -masına rağmen, -dığı hâlde, -masına karşın
B2 darajada oddiy *"ama / fakat / ancak"* oʻrniga **kutilmagan qarama-qarshilikni** kuchli va elegant ifodalaydigan **4 ta qolip** ishlatiladi:

| Tuzilma | Grammatik formula | Oʻzbekcha | Rasmiylik darajasi |
|---|---|---|---|
| **-masına rağmen** | *fe'l + -ma/-me + egalik + -(n)a + **rağmen*** | ...ishiga qaramay | Umumiy / rasmiy |
| **-masına karşın** | *fe'l + -ma/-me + egalik + -(n)a + **karşın*** | ...ishiga qaramay | Sof turkcha / rasmiy |
| **-dığı hâlde** | *fe'l + -dık + egalik + **hâlde*** | ...gan boʻlsa-da / ...gan holda | Umumiy / yozma |
| **ot + -(y)a rağmen** | *ot + joʻnalish (-a/-e) + **rağmen / karşın*** | ...ga qaramay | Juda keng |

### Toʻliq shaxs jadvali (*çalışmak* — "oʻqishimga qaramay / oʻqigan boʻlsam-da")
| Shaxs | **-masına rağmen** | **-dığı hâlde** |
|---|---|---|
| **ben** | çalış**mama rağmen** | çalış**tığım hâlde** |
| **sen** | çalış**mana rağmen** | çalış**tığın hâlde** |
| **o** | çalış**masına rağmen** | çalış**tığı hâlde** |
| **biz** | çalış**mamıza rağmen** | çalış**tığımız hâlde** |
| **siz** | çalış**manıza rağmen** | çalış**tığınız hâlde** |
| **onlar** | çalış**malarına rağmen** | çalış**tıkları hâlde** |

### Ot va sifatlar bilan ("boʻlishiga qaramay"!)
1. **Toʻgʻridan-toʻgʻri ot:** *Bütün engeller**e rağmen*** (barcha toʻsiqlarga qaramay), *Hastalığın**a rağmen*** (kasalligiga qaramay), *Soğuk hava**ya rağmen*** (sovuq havoga qaramay).
2. **Sifat bilan "olmasına rağmen" / "olduğu hâlde":**
   - *Çok yorgun **olmasına rağmen** geldi.* (Juda charchagan boʻlishiga qaramay keldi.)
   - *Fiyatı pahalı **olduğu hâlde** çok satılıyor.* (Narxi qimmat boʻlsa-da koʻp sotilyapti.)

### Boʻlishsiz shakllar
- *Beni **aramamasına rağmen** ben ona yazdım.* (Menga qoʻngʻiroq qilmaganiga qaramay men unga yozdim — ikkita *ma* yonma-yon!)
- *Davet **edilmediği hâlde** toplantıya geldi.* (Taklif qilinmagan boʻlsa-da majlisga keldi.)

### Yaqin ma'nodagi muhim bogʻlovchilar
- **buna rağmen / buna karşın** — shunga qaramay (mustaqil gap boshida: *Çok zordu. **Buna rağmen** başardık.*)
- **aksi hâlde** — aks holda (*Erken çık, **aksi hâlde** geç kalacağız.*)
- **her şeye rağmen** — hamma narsaga qaramay
- **-sa bile / -sa da** — "...sa ham" (*Çok yorulsam **bile** bitireceğim.*)

### -masına rağmen vs -dığı hâlde — tezkor tanlov jadvali
| Vaziyat | Eng tabiiy qolip | Misol |
|---|---|---|
| Harakat/jarayon qaramay | **-masına rağmen** | *Çok çalış**masına rağmen** dinlenmedi.* |
| Holat/sifat/bilim qaramay | **-dığı hâlde** | *Gerçeği bil**diği hâlde** sustu.* |
| Sof ot bilan | **-(y)a rağmen / karşın** | *Tüm engel**lere karşın** ilerledi.* |

> Diqqat: **rağmen** va **karşın** har doim **joʻnalish kelishigi (-a / -e)** talab qiladi!
> - *Yağmur**a** rağmen* ✅ (*Yağmurdan rağmen* ❌)
> - *Uyarılarım**a** karşın* ✅ (*Uyarılarımda karşın* ❌)
> - *Hâlâ bilmediğim **hâlde*** ✅ (bu yerda kelishik qoʻyilmaydi!).`,
    examples: [
      { tr: 'Şiddetli yağmur yağmasına rağmen dışarıda yürüyüş yaptık.', uz: 'Kuchli yomgʻir yogʻishiga qaramay tashqarida sayr qildik.', noteUz: 'yağ + ma + sı + n + a rağmen' },
      { tr: 'Bütün uyarılarıma rağmen aynı hatayı yeniden tekrarladı.', uz: 'Barcha ogohlantirishlarimga qaramay oʻsha xatoni yana takrorladi.', noteUz: 'Ot + joʻnalish (-a) + rağmen' },
      { tr: 'Çok yorgun olduğum hâlde başladığım kitabı bitirdim.', uz: 'Juda charchagan boʻlsam-da, boshlagan kitobimni tugatdim.', noteUz: 'Sifat + ol + duğ + um hâlde' },
      { tr: 'Ekonomik zorluklara karşın şirket büyümesini sürdürdü.', uz: 'Iqtisodiy qiyinchiliklarga qaramay kompaniya oʻsishini davom ettirdi.', noteUz: '"karşın" — "rağmen" ning sof turkcha rasmiy sinonimi' },
      { tr: 'Planı bu akşam gönder, aksi hâlde onay yarına yetişmez.', uz: 'Rejani bugun kechqurun yubor, aks holda tasdiq ertagacha ulgurmaydi.', noteUz: 'aksi hâlde = aks holda' },
      { tr: 'Bu kadar açıklamaya rağmen konuyu hâlâ yanlış anlıyor.', uz: 'Shuncha tushuntirishga qaramay mavzuni hanuz notoʻgʻri tushunyapti.', noteUz: 'açıklama + y + a rağmen' },
      { tr: 'Bize haber vermemesine rağmen onu kapıda sıcak karşıladık.', uz: 'Bizga xabar bermaganiga qaramay uni eshikda iliq kutib oldik.', noteUz: 'Boʻlishsiz: ver + me + me + si + n + e rağmen' },
      { tr: 'Yaşı genç olduğu hâlde oldukça olgun ve dengeli kararlar alıyor.', uz: 'Yoshi kichik boʻlsa-da, ancha yetuk va vazmin qarorlar qabul qiladi.', noteUz: 'ol + duğ + u hâlde' },
      { tr: 'Proje bütçesi sınırlıydı; buna rağmen hedefe ulaştık.', uz: 'Loyiha byudjeti cheklangan edi; shunga qaramay maqsadga erishdik.', noteUz: 'buna rağmen (nuqta-verguldan keyin)' },
      { tr: 'Çok soğuk olsa bile sabah koşusunu asla aksatmaz.', uz: 'Juda sovuq boʻlsa ham tonggi yugurishni aslo qoldirmaydi.', noteUz: '-sa bile = ...sa ham' },
    ],
  },

  'b2-05': {
    explanationUz: `### Akademik va rasmiy hisobot tili (-mıştır / -miştir / -maktadır)
B2 darajada ilmiy maqola, statistik hisobot, rasmiy bayonot va biznes taqdimotlarda kundalik **-dı / -yor / -acak** oʻrniga **betaraf, tasdiqlangan va qat'iy** qoʻshimchalar qoʻllaniladi.

| Kundalik til | Rasmiy / Akademik til | Ma'no va vazifasi |
|---|---|---|
| *yapıldı / incelendi* | **yapılmıştır / incelenmiştir** | Tasdiqlangan, tugallangan fakt (Fıstıkçı Şahap: **-tır/-tir**!) |
| *artıyor / gösteriyor* | **artmaktadır / göstermektedir** | Hozir ham davom etayotgan jarayon / tendensiya |
| *olacak / sağlanacak* | **olacaktır / sağlanacaktır** | Qat'iy rasmiy reja / ilmiy bashorat |
| *sunmaktır* | **sunmaktır / amaçlamaktadır** | Maqsad / ta'rif ifodasi (*-mak + tır*) |
| *göre* | **...verilerine göre / ...bulguları doğrultusunda** | Dalilga tayanish |

### ENG MUHIM FARQ: "-mıştır" bu yerda "eshitilgan" emas!
- **A2 (kundalik):** *Ali dün gel**miş**.* → "Ali kecha kelibdi" (eshitdim, aniq koʻrmadim).
- **B2 (rasmiy / ilmiy):** *Başvurular değerlendiril**miştir**.* → "Arizalar koʻrib chiqildi / chiqilgan" (**100% tasdiqlangan rasmiy fakt!**).
- **Unutmang:** *-mış* "ş" jarangsiz undoshi bilan tugagani uchun **-dır** emas, **har doim -tır / -tir / -tur / -tür** qoʻshiladi: *yapıl**mıştır***, *seçil**miştir***, *bulun**muştur***, *görül**müştür***.

### Taqdimot va ilmiy hisobot tuzilmasi (4 bosqichli qolip)
1. **Kirish (Giriş):**
   - *Bugünkü sunumumuzda ... konusunu **ele alacağız**.* (Bugungi taqdimotimizda ... mavzusini koʻrib chiqamiz.)
   - *Bu çalışmanın temel amacı ... **ortaya koymaktır**.* (Bu tadqiqotning asosiy maqsadi ... ochib berishdir.)
2. **Usul va manbalar (Yöntem):**
   - *Veriler ... anket yöntemiyle **toplanmıştır**.* (Ma'lumotlar soʻrovnoma usuli bilan toʻplangan.)
   - *Toplam 250 katılımcı ile **görüşülmüştür**.*
3. **Tahlil va ta'kid (Bulgular):**
   - *Grafikten de **anlaşılacağı üzere**...* (Grafikdan ham koʻrinib turganidek...)
   - *Elde edilen bulgular ... **göstermektedir**.* (Olingan dalillar ... koʻrsatmoqda.)
   - *Bu oran geçen yıla göre %15 **artış göstermiştir**.*
4. **Xulosa va taklif (Sonuç):**
   - *Sonuç olarak / Özetle ... **söylenebilir**.* (Xulosa qilib ... aytish mumkin.)
   - *İleriye dönük olarak ... **önerilmektedir**.* (Kelajak uchun ... tavsiya etilmoqda.)

### Akademik soʻz boyligi (B2–C1 kalit soʻzlari)
*bulgu* (dalil/natija), *kapsam* (qamrov), *veri* (ma'lumot), *ölçüt* (mezon), *süreç* (jarayon), *eğilim* (tendensiya), *verimlilik* (samaradorlik), *doğrulamak* (tasdiqlamoq), *vurgulamak* (ta'kidlamoq), *ele almak* (koʻrib chiqmoq).

> Diqqat: **Uslubiy chegara!** Doʻstlar bilan chatda *"Akşam sinemaya gidilecektir"* yoki *"Yemek çok lezzetli olmuştur"* deyish **haddan tashqari rasmiy** va kulgili eshitiladi. **-mıştır / -maktadır** ni faqat **yozma hisobot, yangilik, maqola va rasmiy taqdimotda** ishlating!`,
    examples: [
      { tr: 'Araştırma sonuçları aşağıdaki tabloda ayrıntılı olarak özetlenmiştir.', uz: 'Tadqiqot natijalari quyidagi jadvalda batafsil umumlashtirilgan.', noteUz: 'Majhul + -miştir (rasmiy tugallangan fakt)' },
      { tr: 'Bu yöntem öğrenme verimliliğini önemli ölçüde artırmaktadır.', uz: 'Bu usul oʻrganish samaradorligini sezilarli darajada oshirmoqda.', noteUz: '-maktadır (davomiy ilmiy tendensiya)' },
      { tr: 'Proje kapsamında üç yüz katılımcıyla yüz yüze görüşülmüştür.', uz: 'Loyiha doirasida uch yuz ishtirokchi bilan yuzma-yuz suhbat oʻtkazilgan.', noteUz: 'kapsamında + -müştür' },
      { tr: 'Elde edilen bulgular ilk hipotezi büyük ölçüde doğrulamaktadır.', uz: 'Olingan dalillar dastlabki gipotezani katta darajada tasdiqlamoqda.', noteUz: 'bulgu = natija/dalil; doğrulamak' },
      { tr: 'Çalışmanın temel amacı sürdürülebilir modeller ortaya koymaktır.', uz: 'Tadqiqotning asosiy maqsadi barqaror modellarni ishlab chiqishdir.', noteUz: 'Masdar + -tır (taʼrif qolipi)' },
      { tr: 'Grafikten de anlaşılacağı üzere ihracat oranı %12 artmıştır.', uz: 'Grafikdan ham koʻrinib turganidek, eksport ulushi 12% ga oshgan.', noteUz: 'anlaşılacağı üzere + -mıştır' },
      { tr: 'Bugünkü sunumumuzda dijital dönüşüm sürecini ele alacağız.', uz: 'Bugungi taqdimotimizda raqamli transformatsiya jarayonini koʻrib chiqamiz.', noteUz: 'ele almak = mavzuni koʻrib chiqmoq' },
      { tr: 'Yeni düzenleme gelecek aydan itibaren yürürlüğe girecektir.', uz: 'Yangi tartib kelasi oydan boshlab kuchga kiradi.', noteUz: 'Rasmiy kelajak qatʼiyati: -acaktır' },
      { tr: 'Söz konusu sorun henüz tam olarak çözülememiştir.', uz: 'Tilga olingan muammo hali toʻliq hal etilmagan.', noteUz: 'söz konusu + boʻlishsiz majhul imkoniyat + -miştir' },
      { tr: 'Sonuç olarak, eğitimde niteliğin öncelikli tutulması önerilmektedir.', uz: 'Xulosa qilib aytganda, taʼlimda sifatni ustuvor tutish tavsiya etilmoqda.', noteUz: 'Yakuniy xulosa + önerilmektedir' },
    ],
  },

  'b2-06': {
    explanationUz: `### Amalga oshmagan (xayoliy) shart: -saydı / -seydi ... -(y)ardı / -(y)erdi
Bu qolip ingliz tilidagi ***Third / Second Conditional*** va oʻzbek tilidagi **"...ganida edi, ...ar edi"** shakliga mos keladi. U **oʻtmishda yuz bermagan** yoki **hozir amalga oshishi mumkin boʻlmagan** xayoliy shart va uning ehtimoliy natijasini ifodalaydi.

**Formula:** **(Eğer) + shart fe'li + -saydı / -seydi + shaxs, natija fe'li + -(y)ardı / -(y)erdi / -mazdı / -mezdi + shaxs**

### Toʻliq tuslanish jadvali (*bilmek* → *gelmek / gelmemek*)
| Shaxs | Shart qismi (boʻlishli) | Shart (boʻlishsiz) | Natija (boʻlishli) | Natija (boʻlishsiz) |
|---|---|---|---|---|
| **ben** | bil**seydim** | bil**meseydim** | gel**irdim** | gel**mezdim** |
| **sen** | bil**seydin** | bil**meseydin** | gel**irdin** | gel**mezdin** |
| **o** | bil**seydi** | bil**meseydi** | gel**irdi** | gel**mezdi** |
| **biz** | bil**seydik** | bil**meseydik** | gel**irdik** | gel**mezdik** |
| **siz** | bil**seydiniz** | bil**meseydiniz** | gel**irdiniz** | gel**mezdiniz** |
| **onlar** | bil**selerdi** | bil**meselerdi** | gel**irlerdi** | gel**mezlerdi** |

### Natija qismining 3 xil nozik varianti
1. **Keng zamon hikoyasi (eng keng):** *Daha erken çık**saydık**, treni kaçır**mazdık**.* (...kech qolmasdik.)
2. **Imkoniyat bilan (-abilirdi / -ebilirdi = "qila olardi"):** *Zamanında başla**saydık**, bugün bitir**ebilirdik**.* (...bugun tugata **olardik**.)
3. **Kelajak hikoyasi (-(y)acaktı / -(y)ecekti = "qilmoqchi edi / aniq boʻlardi"):** *Bir dakika geç kal**saydık**, uçak kaç**acaktı**.* (...samolyot uchib ketgan boʻlardi!)

### Ot gaplarda xayoliy shart ("olsaydı / olmasaydı / değilseydi")
- *Yerinde **olsaydım**, bu teklifi kabul ederdim.* (Oʻrningda **boʻlganimda**, bu taklifni qabul qilardim!)
- *Senin desteğin **olmasaydı**, başaramazdım.* (Sening qoʻllab-quvvatlashing **boʻlmaganida**, eplay olmasdim!)
- *Hava bu kadar soğuk **olmasaydı**, yürüyüşe çıkardık.*

### "Keşke" — afsus va pushaymonlik
- *Keşke şemsiyemi al**saydım**!* (Qaniydi soyabonimni olganimda edi!)
- *Keşke ona o kadar sert davran**masaydım**!* (Qaniydi unga shunchalik qattiq muomala qilmaganimda!)
- *Keşke daha önce tanış**saydık**!* (Qaniydi oldinroq tanishganimizda edi!)

### Real shart (B1) vs Xayoliy shart (B2) — 1 soniyada farqlang!
| **Real shart (B1)** — hali imkoniyat bor! | **Xayoliy shart (B2)** — vaqt oʻtdi / xayol! |
|---|---|
| *Vaktim olur**sa** gel**irim**.* (Boʻlsa, kelaman.) | *Vaktim ol**saydı** gel**irdim**.* (Boʻlganida, kelardim.) |
| *Çok çalışır**sa** kazan**ır**.* (Oʻqisa, yutadi.) | *Çok çalış**saydı** kazan**ırdı**.* (Oʻqiganida, yutardi.) |
| *Yağmur yağar**sa** git**meyiz**.* (Yogʻsa, bormaymiz.) | *Yağmur yağ**saydı** git**mezdik**.* (Yogʻganida, bormasdik.) |

> Diqqat: **Olmosh bilan "y"** bogʻlovchisini unutmang: *bil + se + **y** + di + m*. Natija qismida esa boʻlishsizda **"z" tushmaydi**: *gel**mez**dim* ✅ (*gelmemdim* ❌).`,
    examples: [
      { tr: 'Yağmur yağacağını bilseydim yanıma mutlaka şemsiye alırdım.', uz: 'Yomgʻir yogʻishini bilganimda, yonimga albatta soyabon olardim.', noteUz: 'bil + se + y + di + m ... al + ır + dı + m' },
      { tr: 'Evden yarım saat erken çıksaydık trafiğe hiç takılmazdık.', uz: 'Uydan yarim soat ertaroq chiqqanimizda, tirbandlikka umuman tushmasdik.', noteUz: 'Boʻlishsiz natija: takıl + maz + dı + k' },
      { tr: 'Şirket erken dijitalleşseydi krizde çok daha hızlı büyüyebilirdi.', uz: 'Kompaniya ertaroq raqamlashtirilganida, inqirozda ancha tezroq oʻsa olardi.', noteUz: 'Imkoniyat natijasi: büyü + y + ebilir + di' },
      { tr: 'Keşke seni en başından dinleseydim, bu kadar yorulmazdım!', uz: 'Qaniydi seni boshidanoq tinglaganimda, bunchalik charchamasdim!', noteUz: 'keşke + afsus + natija' },
      { tr: 'Doğru önlem zamanında alınsaydı bu sorun hiç yaşanmazdı.', uz: 'Toʻgʻri chora oʻz vaqtida koʻrilganida, bu muammo umuman yuz bermasdi.', noteUz: 'Majhul nisbat + xayoliy shart' },
      { tr: 'Senin yerinde olsaydım bu güzel fırsatı kesinlikle değerlendirirdim.', uz: 'Sening oʻrningda boʻlganimda, bu yaxshi imkoniyatdan albatta foydalanardim.', noteUz: 'Maslahat qolipi: yerinde olsaydım' },
      { tr: 'Ailemin desteği olmasaydı bu başarıya ulaşamazdım.', uz: 'Oilamning qoʻllab-quvvatlashi boʻlmaganida, bu muvaffaqiyatga erisha olmasdim.', noteUz: 'olmasaydı + boʻlishsiz imkoniyat' },
      { tr: 'Biletleri geçen ay alsaydık yarı fiyatına uçacaktık.', uz: 'Chiptalarni oʻtgan oy olganimizda, yarim narxiga uchgan boʻlardik.', noteUz: 'Kelajak hikoyasi natijada: uç + acak + tı + k' },
      { tr: 'Biraz daha dikkatli okusaydın cevabı hemen bulurdun.', uz: 'Biroz diqqatliroq oʻqiganingda, javobni darhol toparding.', noteUz: 'oku + sa + y + dın ... bul + ur + dun' },
      { tr: 'Keşke çocukluk yıllarıma dönüp o güzel günleri tekrar yaşayabilsem!', uz: 'Qaniydi bolalik yillarimga qaytib, oʻsha goʻzal kunlarni yana yashay olsam!', noteUz: 'Hozirgi xayoliy orzu' },
    ],
  },

  'b2-07': {
    explanationUz: `### Rasmiy xat, ariza (Dilekçe) va ish elektron pochtasi tuzilmasi
Universitet, elchixona, vazirlik yoki kompaniyaga yoziladigan har qanday rasmiy xatda **aniq etiket va tuzilma** talab qilinadi. Bu sizning professional madaniyatingizni koʻrsatadi.

| Xat qismi | Rasmiy qoliplar | Oʻzbekcha / Izoh |
|---|---|---|
| **Murojaat (Hitap)** | *Sayın Yetkili,* / *Sayın İlgili,* / *Sayın Prof. Dr. Yılmaz,* / *... Müdürlüğüne,* | Doim **vergul** bilan tugaydi |
| **Kirish (Maqsad)** | *... başvurumla ilgili olarak yazmaktayım.* / *... tarihli yazınıza istinaden...* | *istinaden* = asoslanib |
| **Asosiy qism** | *Aşağıda belirtilen hususlar çerçevesinde...* / *... konusunda bilgi verilmesini talep etmekteyim.* | Aniq va faktlarga tayangan |
| **Ilova (Ek)** | *Gerekli belgeler **ekte** sunulmuştur.* / *EK-1: Özgeçmiş* | *ek* = biriktirilgan hujjat |
| **Hurmatli soʻrov** | *Gereğini **bilgilerinize arz ederim**.* / *Değerlendirilmesini **arz ederim**.* | Yuqoriga / muassasaga |
| **Hamkasb/xodimga** | *Konunun incelenmesini **rica ederim**.* | Teng/quyi darajaga |
| **Yakun (Kapanış)** | *Saygılarımla,* / *İyi çalışmalar dilerim.* / *İlginiz için teşekkür eder, saygılarımı sunarım.* | Tagiga ism-familiya va aloqa |

### "Arz ederim" vs "Rica ederim" — rasmiy ierarxiya qoidasi!
- **Arz ederim** — davlat idorasi, rahbar, ustoz, universitet yoki mijozga murojaatda (*"Gereğini bilgilerinize **arz ederim**."*).
- **Rica ederim** — teng darajadagi hamkasb yoki quyi boʻlimga yoʻllangan topshiriq/soʻrovda (va rahmatga javoban: "Arzimaydi").
- Ikkala tomon ham boʻlsa (rasmiy hamkorlikda): **arz ve rica ederim**.

### Namuna rasmiy e-posta (Boshidan oxirigacha!)
> Sayın Yetkili,
> 15 Aralık 2026 tarihli yazılım mühendisliği ilanınıza istinaden başvuruda bulunmak üzere yazmaktayım. Dört yıllık sektör deneyimimi yansıtan özgeçmişim ve referans mektubum ekte sunulmuştur.
> Başvurumun değerlendirilmesi ve uygun görülmesi hâlinde mülakat sürecine ilişkin bilgilendirme yapılmasını saygılarımla arz ederim.
> İyi çalışmalar dilerim.
> Aziz Karimov | +90 5XX XXX XX XX

### Muhim imlo va uslub qoidalari
- **Siz**, **Sayın**, **Ek** soʻzlari rasmiy murojaatda bosh harf bilan yoziladi.
- Bir gap ichida 2 ta fikrni bogʻlash uchun **-er/-ar + ... dilerim** chiroyli uslub beradi: *İlginiz için **teşekkür eder**, iyi çalışmalar **dilerim**.*
- **Mavzu qatori (Konu)** qisqa va aniq yoziladi: *Yazılım Mühendisliği Pozisyonu Başvurusu — Aziz Karimov*.

> Diqqat: Rasmiy xatda **aslo** *"Selam!"*, *"Hocam bir şey soracaktım"*, *"Acil bakabilir misiniz???"* kabi soʻzlashuv uslubini ishlatmang. Har doim **"Sayın ...,"** bilan boshlab **"Saygılarımla,"** bilan yakunlang.`,
    examples: [
      { tr: 'Sayın Yetkili, burs başvuruma ilişkin tüm belgeler ekte sunulmuştur.', uz: 'Hurmatli masʼul shaxs, stipendiya arizamga oid barcha hujjatlar ilovada taqdim etilgan.', noteUz: 'Murojaat + "ilişkin" + "ekte sunulmuştur"' },
      { tr: '25 Kasım tarihli başvurumuza istinaden güncel durum hakkında bilgi talep etmekteyiz.', uz: '25-noyabr sanasidagi arizamizga asoslanib joriy holat haqida maʼlumot soʻrayapmiz.', noteUz: 'istinaden = asoslanib; talep etmekteyiz' },
      { tr: 'Gereğinin yapılmasını bilgilerinize saygılarımla arz ederim.', uz: 'Tegishli chora koʻrilishini hurmat bilan maʼlumotingizga taqdim etaman.', noteUz: 'Klassik rasmiy ariza yakuni ("arz ederim")' },
      { tr: 'İlginiz ve desteğiniz için teşekkür eder, iyi çalışmalar dilerim.', uz: 'Eʼtiboringiz va qoʻllab-quvvatlashingiz uchun rahmat, yaxshi ishlar tilayman.', noteUz: 'teşekkür eder, ... dilerim (elegent birikma)' },
      { tr: 'Uygun görülmesi hâlinde tarafımıza en kısa sürede dönüş yapılmasını rica ederiz.', uz: 'Maʼqul koʻrilgan taqdirda bizga tez orada javob qaytarilishini soʻraymiz.', noteUz: 'uygun görülmesi hâlinde + rica ederiz' },
      { tr: 'Toplantı tarihinin değiştirilmesi hususunu onayınıza sunarım.', uz: 'Majlis sanasini oʻzgartirish masalasini tasdigʻingizga taqdim etaman.', noteUz: 'husus = masala; onay = tasdiq' },
      { tr: 'Söz konusu faturanın düzeltilerek yeniden gönderilmesi gerekmektedir.', uz: 'Tilga olingan hisob-faktura tuzatilib qayta yuborilishi lozim.', noteUz: 'söz konusu = mazkur/tilga olingan' },
      { tr: 'Vize randevusu talebimin öncelikli olarak değerlendirilmesini arz ederim.', uz: 'Viza uchrashuvi soʻrovim ustuvor tartibda koʻrib chiqilishini soʻrayman.', noteUz: 'ariza (dilekçe) tili' },
      { tr: 'İlerleyen süreçte herhangi bir eksik belge olması durumunda bize ulaşabilirsiniz.', uz: 'Keyingi jarayonda biror hujjat yetishmasa, biz bilan bogʻlanishingiz mumkin.', noteUz: 'Mijozlar bilan professional yozishma' },
      { tr: 'Saygılarımla, Dilnoza Sabirova — Proje Koordinatörü.', uz: 'Hurmat bilan, Dilnoza Sabirova — Loyiha koordinatori.', noteUz: 'Rasmiy imzo qismi' },
    ],
  },

  'b2-08': {
    explanationUz: `### Oʻzaro (İşteş) va Oʻzlik (Dönüşlü) fe'l nisbatlari
B2 darajada fe'lga qoʻshiladigan **bitta harf** harakatning **yoʻnalishini** (oʻzimgami? bir-birimizgami? kimdir tarafidanmi?) aniq koʻrsatadi.

### 1. Oʻzaro nisbat (İşteş Çatı: -(ı)ş / -(i)ş / -(u)ş / -(ü)ş)
Ikki yoki undan koʻp kishining **bir-biriga nisbatan** yoki **birgalikda** bajargan harakatini bildiradi:

| Turi | Misollar (Asl → Oʻzaro) | Oʻzbekcha |
|---|---|---|
| **Bir-biriga (qarshilikli)** | *yaz- → yaz**ış**mak*; *gör- → gör**üş**mek*; *tanı- → tan**ış**mak*; *anla- → anla**ş**mak*; *selamla- → selamla**ş**mak*; *sev- → sev**iş**mek*; *öp- → öp**üş**mek* | yozishmoq, koʻrishmoq, tanishmoq, kelishib olmoq, salomlashmoq |
| **Birgalikda (umumiy)** | *gül- → gül**üş**mek*; *koş- → koş**uş**mak*; *ağla- → ağla**ş**mak*; *bağır- → bağır**ış**mak*; *uç- → uç**uş**mak* | birga kulishmoq, u yoq-bu yoqqa yugurishmoq, baqirishmoq |

*(Oʻzaro fe'llar koʻpincha **"ile"** bilan birga keladi: *arkadaşım**la** buluştum*, *şirket**le** anlaştık*, *müdür**le** görüştüm*.)*

### 2. Oʻzlik nisbat (Dönüşlü Çatı: -(ı)n / -(i)n / -(u)n / -(ü)n / -(ı)l)
Harakat **bajaruvchining oʻziga** qaytadi (ishni birov uchun emas, oʻzi uchun qiladi):
- *giy- → giy**in**mek* (kiyinmoq)
- *yıka- → yıka**n**mak* (yuvinmoq)
- *hazırla- → hazırla**n**mak* (tayyorlanmoq)
- *sev- → sev**in**mek* (quvonmoq)
- *üz- → üz**ül**mek* (xafa boʻlmoq)
- *tara- → tara**n**mak* (sochini taramoq)
- *süsle- → süsle**n**mek* (bezanmoq / yasamoq)
- *savun- → savu**n**mak* (oʻzini himoya qilmoq)

### 3. ENG MUHIM TAQQOSLASH: Majhul vs Oʻzlik (Bir xil qoʻshimcha!)
Ikkalasida ham **-n / -l** bor — ma'noni **ega va mantiq** hal qiladi:

| **Majhul nisbat** (kimdir bajardi!) | **Oʻzlik nisbat** (oʻzi bajardi!) |
|---|---|
| *Oda iyice **temizlendi**.* (Xona oʻzini tozalay olmaydi!) | *Çocuk düğün için **hazırlandı**.* (Bola oʻzi tayyorlandi!) |
| *Çamaşırlar **yıkandı**.* (Kirlar yuvildi.) | *Kardeşim sabah **yıkandı**.* (Ukam ertalab yuvindi.) |
| *Gömlek dolaba **asıldı**.* (Koʻylak ilindi.) | *Çocuk salıncağa **asıldı**.* (Bola argʻimchoqqa osildi.) |
| *Dün çok **üzüldü**... (odam xafa boʻldi)* | *Sınava çok **sevindi**.* (Oʻzi quvondi.) |

### "Tartışmak" va "Görüşmek" soʻzlarining nozik ma'nosi
- **tartışmak** — turk tilida har doim *"janjallashmoq"* emas! Professional nutqda **"muhokama qilmoq / fikr almashmoq"** ma'nosida neytral ishlatiladi (*"Bütçe konusunu sakince tartıştık."*).
- **görüşmek** — *tanishib/rejalab uchrashmoq, gaplashmoq, xayrlashishda "Görüşürüz!"*.

> Diqqat: Koʻp uchraydigan xato — *"birbiriyle **anlaştılar**"* ✅; *"birbirlerini **görüşmek**"* ❌ → **birbirleriyle görüşmek** ✅ (*ile* kelishigi kerak!).`,
    examples: [
      { tr: 'Uzun görüşmelerden sonra iki taraf sonunda anlaşmaya vardı.', uz: 'Uzoq muzokaralardan soʻng ikki tomon nihoyat kelishuvga erishdi.', noteUz: 'Oʻzaro nisbat: gör + üş, anla + ş' },
      { tr: 'Sınav sonucunu görünce hepimiz gerçekten çok sevindik.', uz: 'Imtihon natijasini koʻrib, hammamiz chindan ham juda quvondik.', noteUz: 'Oʻzlik nisbat: sev + in + dik' },
      { tr: 'Yıllar sonra lise arkadaşlarımla yeniden yazışmaya başladık.', uz: 'Yillardan keyin litsey doʻstlarim bilan yana yozishishni boshladik.', noteUz: 'Oʻzaro nisbat: yaz + ış + ma' },
      { tr: 'Sabah erkenden yıkanıp giyindim ve mülakata hazırlandım.', uz: 'Ertalab erta yuvinib kiyindim va suhbatga tayyorlandim.', noteUz: 'Uchta oʻzlik: yıka-n, giy-in, hazırla-n' },
      { tr: 'Öneriyi ekip içinde yapıcı ve sakin bir biçimde tartıştık.', uz: 'Taklifni jamoa ichida konstruktiv va vazmin tarzda muhokama qildik.', noteUz: 'tartışmak = muhokama qilmoq (janjal emas!)' },
      { tr: 'Komşumuzla sokakta karşılaştık ve kısaca selamlaştık.', uz: 'Qoʻshnimiz bilan koʻchada uchrashib qoldik va qisqa salomlashdik.', noteUz: 'karşıla + ş; selamla + ş' },
      { tr: 'Kardeşim bu küçük yanlış anlaşılmaya boşuna çok üzüldü.', uz: 'Ukam bu kichik tushunmovchilikka behuda juda xafa boʻldi.', noteUz: 'Oʻzlik: üz + ül + dü' },
      { tr: 'Fıkrayı duyunca sınıftaki herkes bir anda gülüştü.', uz: 'Latifani eshitgach, sinfdagi hamma birdaniga kulishib yubordi.', noteUz: 'Birgalikda oʻzaro: gül + üş + tü' },
      { tr: 'Kuşlar güneş batarken gökyüzünde neşeyle uçuşuyordu.', uz: 'Qushlar quyosh botayotganda osmonda quvonch bilan uchishardi.', noteUz: 'Birgalikda: uç + uş + uyor + du' },
      { tr: 'İki ülke dışişleri bakanları yarın Ankara’da buluşacak.', uz: 'Ikki davlat tashqi ishlar vazirlari ertaga Anqarada uchrashadi.', noteUz: 'bul + uş + acak (oʻzaro uchrashmoq)' },
    ],
  },

  'b2-09': {
    explanationUz: `### Sabab-oqibatning nozik ma'nosi: sayesinde vs nedeniyle vs yüzünden
Turk tilida "sababli / tufayli" degan bitta umumiy soʻz bilan cheklanilmaydi — **natija ijobiymi, betarafmi yoki salbiymi** ekaniga qarab aniq koʻmakchi tanlanadi. Bu B2–C1 imtihonlarida eng koʻp tekshiriladigan nozik mavzulardan biridir!

| Koʻmakchi | Natija turi | Oʻzbekcha ruhi | Misol |
|---|---|---|---|
| **sayesinde** | **Ijobiy** (yutuq, foyda) | sharofati bilan | *Teknoloji **sayesinde** bilgiye saniyeler içinde ulaşıyoruz.* |
| **nedeniyle / sebebiyle** | **Betaraf / Rasmiy** | sababli / munosabati bilan | *Yoğun kar **nedeniyle** okullar bir gün tatil edildi.* |
| **-dan / -den dolayı** | **Betaraf / Rasmiy** | ...dan tufayli / sababli | *Olumsuz hava şartları**ndan dolayı** uçuş ertelendi.* |
| **yüzünden** | **Salbiy / Ayblov** | kasofatidan / dastidan | *Trafik **yüzünden** uçağı kaçırdım!* |
| **uğruna** | **Oliy maqsad** | yoʻlida / uchun | *Özgürlük **uğruna** mücadele etti.* |

### Grammatik bogʻlanish qoidalari (ot vs fe'l!)
| Koʻmakchi | **Ot** bilan | **Fe'l** bilan (*-ma / -dık*!) |
|---|---|---|
| **sayesinde** | *Sabrınız **sayesinde*** | *Düzenli çalış**man sayesinde*** (*çalıştığın sayesinde* ❌) |
| **nedeniyle** | *Hava kirliliği **nedeniyle*** | *Geç kal**ması nedeniyle*** |
| **yüzünden** | *Gürültü **yüzünden*** | *Dikkatsiz davran**man yüzünden*** |
| **-dan dolayı** | *Hatalar**dan dolayı*** | *Zamanımız ol**madığından dolayı*** |

### "-dıkça / -dikçe / -dukça / -dükçe" — parallel oʻsish ("...gani sari")
Ekologiya va texnologiya mavzularida eng koʻp ishlatiladigan bogʻlovchi:
- *Geri dönüşüm art**tıkça**, doğal kaynaklar daha iyi korunur.* (Qayta ishlash ortgani sari, tabiiy resurslar yaxshiroq saqlanadi.)
- *Türkçe oku**dukça**, dilin mantığını daha iyi kavrarsınız.* (Turkcha oʻqiganingiz sari, til mantiqini yaxshiroq tushunasiz.)
- *Teknoloji geliş**tikçe**, yeni meslekler ortaya çıkıyor.* (Texnologiya rivojlangani sari, yangi kasblar paydo boʻlyapti.)

### Texnologiya, ekologiya va zamonaviy dunyo leksikasi
*yapay zekâ* (sun'iy intellekt), *geri dönüşüm* (qayta ishlash), *sürdürülebilirlik* (barqarorlik), *yenilenebilir enerji* (qayta tiklanadigan energiya), *karbon ayak izi* (uglerod izi), *iklim değişikliği* (iqlim oʻzgarishi), *küresel ısınma* (global isish), *dijital okuryazarlık* (raqamli savodxonlik), *veri güvenliği* (ma'lumotlar xavfsizligi).

> Diqqat: **ENG KOʻP UCHRAYDIGAN XATO:**
> - *Hastalık **sayesinde** sınava giremedim.* ❌ (Salbiy gapda **sayesinde** ISHLATILMAYDI!)
> - *Hastalık **yüzünden / nedeniyle** sınava giremedim.* ✅
> - *Öğretmenimin desteği **yüzünden** sınavı kazandım.* ❌ (Ijobiy gapda **yüzünden** emas!)
> - *Öğretmenimin desteği **sayesinde** sınavı kazandım.* ✅`,
    examples: [
      { tr: 'Bireysel geri bildirim sayesinde öğrencilerin gelişimi çok hızlandı.', uz: 'Individual fikr-mulohaza sharofati bilan talabalarning rivojlanishi ancha tezlashdi.', noteUz: 'Ijobiy natija → sayesinde' },
      { tr: 'Hava kirliliği nedeniyle birçok büyük şehirde acil önlemler artırıldı.', uz: 'Havo ifloslanishi sababli koʻplab yirik shaharlarda shoshilinch choralar kuchaytirildi.', noteUz: 'Betaraf / rasmiy sabab → nedeniyle' },
      { tr: 'Dikkatsizliği yüzünden yıllardır beklediği önemli fırsatı kaçırdı.', uz: 'Eʼtiborsizligi dastidan yillardan beri kutgan muhim imkoniyatni qoʻldan boy berdi.', noteUz: 'Salbiy / tanqid → yüzünden' },
      { tr: 'Olumsuz hava koşullarından dolayı tüm deniz seferleri ertelendi.', uz: 'Noqulay ob-havo sharoitlari sababli barcha dengiz reyslari qoldirildi.', noteUz: 'Chiqish kelishigi + dolayı (-dan dolayı)' },
      { tr: 'Geri dönüşüm arttıkça doğal kaynaklar daha etkili korunmaktadır.', uz: 'Qayta ishlash ortgani sari tabiiy resurslar yanada samarali saqlanmoqda.', noteUz: '-dıkça = ...gani sari (Fıstıkçı Şahap → -tıkça)' },
      { tr: 'Yenilenebilir enerji kullanımı yaygınlaştıkça karbon ayak izi azalacaktır.', uz: 'Qayta tiklanadigan energiyadan foydalanish ommalashgani sari uglerod izi kamayadi.', noteUz: 'Ekologiya konteksti + -tıkça' },
      { tr: 'Düzenli pratik yapman sayesinde artık çok daha akıcı konuşuyorsun.', uz: 'Muntazam mashq qilishing sharofati bilan endi ancha ravon gapiryapsan.', noteUz: 'Feʼl + -ma + egalik + sayesinde' },
      { tr: 'Elektrik kesintisi sebebiyle bugünkü çevrim içi ders yapılamadı.', uz: 'Elektr uzilishi sababli bugungi onlayn dars oʻtkazila olmadi.', noteUz: 'sebebiyle = nedeniyle (rasmiy sinonim)' },
      { tr: 'Yapay zekâ araçlarını doğru kullandığımız sürece verimliliğimiz artar.', uz: 'Sunʼiy intellekt vositalaridan toʻgʻri foydalanganimiz sayin samaradorligimiz oshadi.', noteUz: '-dığı sürece = ...gan muddatda / ...sa' },
      { tr: 'Bilimsel ilerleme uğruna yıllarını laboratuvarda geçirdi.', uz: 'Ilmiy taraqqiyot yoʻlida yillarini laboratoriyada oʻtkazdi.', noteUz: 'uğruna = oliy maqsad yoʻlida' },
    ],
  },

  'b2-10': {
    explanationUz: `### Munozara, dalillash va ishontirish strategiyalari (B2 yakuni)
Professional bahs-munozarada, biznes muzokarasida yoki B2–C1 ogʻzaki imtihonida fikringizni **4 bosqichli mantiqiy strukturada** (Pozitsiya → Dalil → Qarshi fikrni tan olish → Xulosa) qurish tinglovchini ishontirishning eng kuchli usulidir.

| Bosqich | Tayyor turkcha qoliplar | Oʻzbekcha |
|---|---|---|
| **1. Kirish / Pozitsiya** | *Öncelikle şunu belirtmek isterim ki... / Bu konuda benim yaklaşımım şudur:* | Avvalo shuni ta'kidlamoqchimanki... |
| **2. Tartiblash** | *Birinci olarak... / İkinci olarak... / Bununla birlikte...* | Birinchidan... / Ikkinchidan... / Shu bilan birga... |
| **3. Dalil keltirish** | *Verilere dayanarak... / Araştırmalar göstermektedir ki... / Somut bir örnek vermek gerekirse...* | Ma'lumotlarga tayanib... / Aniq misol keltirsak... |
| **4. Qarshi fikrga odobli javob** | *Fikrinizi değerli bulmakla birlikte... / Haklısınız, ancak... / Bir açıdan bakıldığında...* | Fikringizni qadrlagan holda... |
| **5. Muhim omil** | *... faktörünü göz önünde bulundurmalıyız.* / *... noktasını göz ardı etmemeliyiz.* | ... omilini hisobga olishimiz kerak. |
| **6. Yakun / Xulosa** | *Sonuç olarak özetlemek gerekirse... / Tüm bu veriler ışığında...* | Xulosa qilib aytganda... |

### "-makla birlikte" — munozaradagi eng nufuzli qolip!
**"Bir tomonni tan olib, ikkinchi tomonni keltirish"** uchun:
- *Bu öneri **mantıklı olmakla birlikte** uygulanması zaman alacaktır.* (Bu taklif mantiqli **boʻlishi bilan birga**, uni amalga oshirish vaqt oladi.)
- *Fikrinize **katılmakla birlikte** küçük bir ekleme yapmak istiyorum.* (Fikringizga **qoʻshilgan holda**, kichik qoʻshimcha qilmoqchiman.)

### Antonim iboralar juftligi (B2–C1 imtihonlarida koʻp chiqadi!)
- **göz önünde bulundurmak** (hisobga olmoq) ↔ **göz ardı etmek** (e'tibordan chetda qoldirmoq)
- **desteklemek** (qoʻllab-quvvatlamoq) ↔ **karşı çıkmak** (qarshi chiqmoq)
- **avantaj / yarar sağlamak** (ustunlik bermoq) ↔ **dezavantaj / risk oluşturmak** (xatar tugʻdirmoq)
- **uzun vadeli** (uzoq muddatli) ↔ **kısa vadeli** (qisqa muddatli)

### Munozara odobi (Professional Debate Etiquette)
1. **Shaxsga emas, dalilga murojaat qiling:** *"Siz yanılıyorsunuz!"* ❌ → *"Bu konuda elimizdeki veriler biraz farklı bir tablo çiziyor."* ✅
2. **Qarshi fikrni eshitganingizni koʻrsating:** *"Endişenizi anlıyorum, bu nedenle..."*
3. **Mutlaq soʻzlardan qoching:** *"Herkes / Hiç kimse"* oʻrniga *"çoğu kişi / birçok durumda / genellikle"*.

### B2 daraja yakuniy grammatik xarita (31–40-darslar)
- **Fe'l nisbatlari:** Majhul (*-ıl/-in*), Orttirma (*-dır/-t/-ir*), Oʻzaro (*-ış*), Oʻzlik (*-ın/-ıl*).
- **Murakkab gaplar:** Bilvosita nutq (*-dığını söyledi, -ıp ...-madığını sordu*), Qarama-qarshilik (*-masına rağmen, -dığı hâlde*).
- **Uslublar:** Akademik hisobot (*-mıştır, -maktadır*), Xayoliy shart (*-saydı ... -ardı*), Rasmiy yozishma (*arz ederim, ekte*), Sabab nuances (*sayesinde / nedeniyle / yüzünden*).

> Diqqat: **B2 → C1 oʻtish siri:** Har bir fikringizni **"Da'vo + Sabab + Misol + Qarshi fikrga javob"** zanjirida ifodalashni mashq qiling!`,
    examples: [
      { tr: 'Öncelikle şunu belirtmek isterim ki, her iki öneri de oldukça değerlidir.', uz: 'Avvalo shuni taʼkidlamoqchimanki, har ikki taklif ham ancha qimmatlidir.', noteUz: 'Professional munozara kirishi' },
      { tr: 'Verilere dayanarak maliyet faktörünü mutlaka göz önünde bulundurmalıyız.', uz: 'Maʼlumotlarga tayanib xarajat omilini albatta hisobga olishimiz kerak.', noteUz: 'göz önünde bulundurmak = hisobga olmoq' },
      { tr: 'Fikrinize katılmakla birlikte uygulama sürecinin aşamalı planlanmasını öneriyorum.', uz: 'Fikringizga qoʻshilgan holda amalga oshirish jarayonini bosqichma-bosqich rejalashtirishni taklif qilaman.', noteUz: '-makla birlikte = ...gan holda' },
      { tr: 'Somut kanıtlar olmadan bu konuda kesin bir yargıya varmamak gerekir.', uz: 'Aniq dalillarsiz bu masalada qatʼiy xulosaga kelmaslik kerak.', noteUz: 'yargıya varmak = xulosaga kelmoq' },
      { tr: 'Endişenizi anlıyorum; ancak uzun vadeli kazanımları da göz ardı edemeyiz.', uz: 'Xavotiringizni tushunaman; biroq uzoq muddatli yutuqlarni ham eʼtiborsiz qoldira olmaymiz.', noteUz: 'göz ardı etmek = eʼtibordan chetda qoldirmoq' },
      { tr: 'Bu yöntem hızlı olmakla birlikte ek eğitim gerektirmektedir.', uz: 'Bu usul tez boʻlishi bilan birga qoʻshimcha oʻqitishni talab qilmoqda.', noteUz: 'Sifat + olmakla birlikte' },
      { tr: 'Somut bir örnek vermek gerekirse, geçen yılki pilot uygulama büyük başarı getirdi.', uz: 'Aniq misol keltirsak, oʻtgan yilgi sinov loyihasi katta muvaffaqiyat keltirdi.', noteUz: 'Misol keltirish qolipi' },
      { tr: 'Bu konuda elimizdeki veriler biraz farklı bir tablo çizmektedir.', uz: 'Bu masalada qoʻlimizdagi maʼlumotlar biroz boshqacha manzarani koʻrsatmoqda.', noteUz: 'Diplomatik qarshi fikr (shaxsga hujumsiz!)' },
      { tr: 'Kısa vadeli çözümler yerine kalıcı ve sürdürülebilir politikalara odaklanmalıyız.', uz: 'Qisqa muddatli yechimlar oʻrniga doimiy va barqaror siyosatlarga eʼtibor qaratishimiz kerak.', noteUz: 'kısa vadeli vs kalıcı/sürdürülebilir' },
      { tr: 'Sonuç olarak özetlemek gerekirse, dengeli ve katılımcı bir yaklaşım en doğrusu olacaktır.', uz: 'Xulosa qilib aytganda, muvozanatli va ishtirokchi yondashuv eng toʻgʻrisi boʻladi.', noteUz: 'Munozara yakuni qolipi' },
    ],
  },
};
