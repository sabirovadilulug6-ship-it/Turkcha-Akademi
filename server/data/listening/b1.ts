import type { ListeningPack } from './types.ts';

export const LISTENING_B1: Record<string, ListeningPack> = {
  'b1-01': {
    dialogue: [
      { speaker: 'Kaan', textTr: 'Yarın çok önemli bir sunumum var ama kendimi hiç hazır hissetmiyorum.', textUz: 'Ertaga juda muhim taqdimotim bor, lekin oʻzimni umuman tayyor his qilmayapman.' },
      { speaker: 'Gulnoza', textTr: 'Panik yapmamalısın. Önce derin bir nefes al ve notlarını gözden geçir.', textUz: 'Sarosimaga tushmasliging kerak. Avval chuqur nafas ol va yozuvlaringni koʻrib chiq.' },
      { speaker: 'Kaan', textTr: 'Sence bütün metni ezberlemeli miyim?', textUz: 'Seningcha, butun matnni yodlab olishim kerakmi?' },
      { speaker: 'Gulnoza', textTr: 'Kesinlikle ezberlememelisin. Sadece ana başlıkları aklında tutmalısın.', textUz: 'Aslo yodlab olmasliging kerak. Faqat asosiy sarlavhalarni esda saqlashing lozim.' },
      { speaker: 'Kaan', textTr: 'Peki, prova yapmam gerekir mi?', textUz: 'Xoʻsh, mashq (repetitsiya) qilishim kerak boʻladimi?' },
      { speaker: 'Gulnoza', textTr: 'Evet, aynanın karşısında en az iki kez yüksek sesle okumalısın ve süreyi kontrol etmelisin.', textUz: 'Ha, oyna oldida kamida ikki marta ovoz chiqarib oʻqishing va vaqtni nazorat qilishing kerak.' },
      { speaker: 'Kaan', textTr: 'Çok haklısın. Bu akşam erken uyumalıyım ki yarın dinç olayım.', textUz: 'Juda haqsan. Bugun kechqurun barvaqt uxlashim kerak, shunda ertaga tetik boʻlaman.' },
    ],
    listeningScriptTr:
      'Yabancı dil sınavında başarılı olmak isteyen bir aday, hazırlık sürecini son güne bırakmamalıdır. Öncelikle her gün düzenli olarak dinleme alıştırmaları yapmalı ve yeni kelimeleri bağlam içinde öğrenmelidir. Ayrıca konuşma pratiğinden çekinmemeli, hata yapmaktan korkmadan fikirlerini ifade etmelidir. Sınav sabahı ise ağır yemekler yememeli, sınava vaktinden yarım saat önce ulaşmalıdır.',
    listeningTranslationUz:
      'Chet tili imtihonida muvaffaqiyat qozonmoqchi boʻlgan nomzod tayyorgarlik jarayonini oxirgi kunga qoldirmasligi kerak. Avvalo, har kuni muntazam ravishda tinglash mashqlarini bajarishi va yangi soʻzlarni kontekst ichida oʻrganishi lozim. Shuningdek, gapirish amaliyotidan tortinmasligi, xato qilishdan qoʻrqmasdan fikrlarini ifodalashi zarur. Imtihon tongida esa ogʻir ovqatlar yemasligi, imtihonga vaqtidan yarim soat oldin yetib borishi kerak.',
    listeningQuestion: {
      promptUz: 'Audio tavsiyaga koʻra, nomzod imtihon tongida qachon yetib borishi kerak?',
      options: [
        'Boshlanishidan bir soat keyin',
        'Vaqtidan yarim soat oldin',
        'Boshlanishiga besh daqiqa qolganda',
        'Kechqurun oldindan',
      ],
      correctIndex: 1,
    },
  },
  'b1-02': {
    dialogue: [
      { speaker: 'Aslı', textTr: 'Eğer elinde büyük bir bütçe olsaydı hangi ülkeye giderdin?', textUz: 'Agar qoʻlingda katta mablagʻ boʻlganida, qaysi davlatga borarding?' },
      { speaker: 'Jasur', textTr: 'Fırsatım olsa önce Japonya’yı, sonra da İtalya’yı gezmek isterdim.', textUz: 'Imkoniyatim boʻlsa, avval Yaponiyani, keyin esa Italiyani aylanishni istardim.' },
      { speaker: 'Aslı', textTr: 'Ben olsam önce deniz kenarında küçük bir ev alırdım.', textUz: 'Men boʻlsam, avval dengiz boʻyida kichik uy olardim.' },
      { speaker: 'Jasur', textTr: 'Ne güzel bir hayal! Bu arada yağmur durursa akşam yürüyüşe çıkalım mı?', textUz: 'Qanday goʻzal orzu! Darvoqe, yomgʻir toʻxtasa kechqurun sayrga chiqamizmi?' },
      { speaker: 'Aslı', textTr: 'Olur, ama hava soğursa montumuzu giymeyi unutmayalım.', textUz: 'Boʻladi, lekin havo sovisa kurtkamizni kiyishni unutmaylik.' },
      { speaker: 'Jasur', textTr: 'Anlaştık. Eğer erken bitirirsem sana altı gibi mesaj atarım.', textUz: 'Kelishdik. Agar ertaroq tugatsam, senga oltilar atrofida xabar yuboraman.' },
    ],
    listeningScriptTr:
      'İnsan hayatında kararlar bazen küçük şartlara bağlıdır. Örneğin bir şehirde toplu taşıma gelişirse trafik sorunu büyük ölçüde azalır. İnsanlar özel araç yerine metro veya bisiklet kullanırlarsa hem zaman kazanırlar hem de hava kirliliği önlenir. Eğer belediyeler daha fazla yeşil alan ve yürüyüş yolu açarsa, şehirde yaşamak herkes için çok daha sağlıklı ve keyifli bir hâl alır.',
    listeningTranslationUz:
      'Inson hayotida qarorlar baʼzan kichik shartlarga bogʻliq boʻladi. Masalan, bir shaharda jamoat transporti rivojlansa, tirbandlik muammosi sezilarli darajada kamayadi. Odamlar shaxsiy mashina oʻrniga metro yoki velosipeddan foydalanishsa, ham vaqt yutishadi, ham havo ifloslanishi oldi olinadi. Agar hokimiyatlar koʻproq yashil hudud va piyoda yoʻlaklari ochsa, shaharda yashash hamma uchun ancha sogʻlom va yoqimli tus oladi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, odamlar shaxsiy mashina oʻrniga metro yoki velosiped ishlatsa nima sodir boʻladi?',
      options: [
        'Shahar tirbandligi kuchayadi',
        'Ham vaqt tejaladi, ham havo ifloslanishi oldi olinadi',
        'Jamoat transporti narxi oshadi',
        'Yashil hududlar kamayadi',
      ],
      correctIndex: 1,
    },
  },
  'b1-03': {
    dialogue: [
      { speaker: 'Serkan', textTr: 'Türkçeyi bu kadar akıcı konuşmayı nasıl başardın?', textUz: 'Turk tilida bunchalik ravon gapirishga qanday erishding?' },
      { speaker: 'Nigina', textTr: 'Her gün hiç aksatmadan podcast dinleyerek ve yüksek sesle okuyarak çalıştım.', textUz: 'Har kuni hech qoldirmasdan podkast tinglab va ovoz chiqarib oʻqib shugʻullandim.' },
      { speaker: 'Serkan', textTr: 'Peki yeni bir kelime görünce hemen sözlüğe mi bakıyorsun?', textUz: 'Xoʻsh, yangi soʻz koʻrganda darhol lugʻatga qaraysanmi?' },
      { speaker: 'Nigina', textTr: 'Hayır, önce cümlenin tamamını okuyup anlamını tahmin etmeye çalışıyorum.', textUz: 'Yoʻq, avval gapni toʻliq oʻqib, maʼnosini taxmin qilishga harakat qilaman.' },
      { speaker: 'Serkan', textTr: 'Çok akıllıca bir yöntem! Ben ise ezberleyip çabucak unutuyordum.', textUz: 'Juda aqlli usul ekan! Men esa yodlab olib tezda unutib qoʻyardim.' },
      { speaker: 'Nigina', textTr: 'Anlamadan ezberlemek kalıcı olmuyor. Kendi cümlelerini kurarak öğrenince unutmuyorsun.', textUz: 'Tushunmasdan yodlash mustahkam boʻlmaydi. Oʻz gaplaringni tuzib oʻrgansang unutmayasan.' },
    ],
    listeningScriptTr:
      'Geçen ay yeni bir proje teslim etmemiz gerekiyordu. Ekip olarak sabah erken toplanarak görevleri paylaştık. Kimse şikâyet etmeden kendi sorumluluğunu yerine getirdi. Öğlene doğru verileri kontrol ederken küçük bir hata fark ettik ve zaman kaybetmeden düzelttik. Akşam raporu yöneticiye sununca çok güzel geri bildirim aldık. İş birliği yaparak en zor işleri bile kolayca çözebilirsiniz.',
    listeningTranslationUz:
      'Oʻtgan oyda yangi loyihani topshirishimiz kerak edi. Jamoa boʻlib ertalab barvaqt yigʻilib vazifalarni taqsimladik. Hech kim shikoyat qilmasdan oʻz masʼuliyatini bajardi. Tushga yaqin maʼlumotlarni tekshirayotganimizda kichik xato payqadik va vaqt yoʻqotmasdan tuzatdik. Kechqurun hisobotni rahbarga taqdim etganimizda juda yaxshi fikr-mulohaza oldik. Hamkorlik qilib eng qiyin ishlarni ham osongina hal qila olasiz.',
    listeningQuestion: {
      promptUz: 'Jamoa tushga yaqin maʼlumotlarni tekshirayotganda nimani payqadi?',
      options: [
        'Yangi mijoz qoʻshilganini',
        'Kichik bir xatoni',
        'Byudjet tugaganini',
        'Hisobot yoʻqolganini',
      ],
      correctIndex: 1,
    },
  },
  'b1-04': {
    dialogue: [
      { speaker: 'Derya', textTr: 'Dün bahsettiğin tarihî müzeyi sonunda gezebildim.', textUz: 'Kecha sen aytib oʻtgan tarixiy muzeyni nihoyat aylana oldim.' },
      { speaker: 'Bekzod', textTr: 'Gerçekten mi? En çok hangi bölüm dikkatini çekti?', textUz: 'Rostdanmi? Eng koʻp qaysi boʻlim eʼtiboringni tortdi?' },
      { speaker: 'Derya', textTr: 'Özellikle İpek Yolu’nu anlatan ve eski haritaların sergilendiği salon harikaydı.', textUz: 'Ayniqsa Ipak yoʻlini tasvirlaydigan va eski xaritalar namoyish etilgan zal ajoyib edi.' },
      { speaker: 'Bekzod', textTr: 'Benim de geçen yıl gezdiğim sergiler arasında en beğendiğim oydu.', textUz: 'Mening ham oʻtgan yili koʻrgan koʻrgazmalarim orasida eng yoqqani oʻsha edi.' },
      { speaker: 'Derya', textTr: 'İçeride bilgi veren rehberin anlattığı hikâyeler de çok etkileyiciydi.', textUz: 'Ichkarida maʼlumot berayotgan gidning soʻzlab bergan hikoyalari ham juda taʼsirli edi.' },
      { speaker: 'Bekzod', textTr: 'Tarihi öğrenen bir insan bugünü çok daha iyi anlıyor, değil mi?', textUz: 'Tarixni oʻrgangan inson bugungi kunni ancha yaxshi tushunadi, shunday emasmi?' },
    ],
    listeningScriptTr:
      'İstanbul, iki kıtayı birbirine bağlayan ve binlerce yıllık tarihi barındıran eşsiz bir şehirdir. Boğaz’da vapurla yolculuk yapan turistler, kıyıdaki tarihi yalıları ve modern gökdelenleri aynı anda görebilirler. Geçen hafta ziyaret ettiğim Topkapı Sarayı’nda Osmanlı döneminden kalma porselenler, el yazmaları ve mücevherler sergileniyordu. Şehirde yaşadığım her an bana yeni bir ilham veriyor.',
    listeningTranslationUz:
      'Istanbul ikki qitʼani bir-biriga bogʻlaydigan va minglab yillik tarixni oʻzida saqlaydigan betakror shahardir. Boʻgʻozda kema bilan sayohat qilayotgan sayyohlar sohil boʻyidagi tarixiy qasrlarni va zamonaviy osmonoʻpar binolarni bir vaqtning oʻzida koʻra oladilar. Oʻtgan hafta tashrif buyurgan Toʻpqopi saroyida Usmonli davridan qolgan chinnilar, qoʻlyozmalar va zargarlik buyumlari namoyish etilayotgan edi. Shaharda yashagan har bir lahzam menga yangi ilhom beradi.',
    listeningQuestion: {
      promptUz: 'Toʻpqopi saroyida qanday eksponatlar namoyish etilayotgan edi?',
      options: [
        'Zamonaviy mashinalar va suratlar',
        'Chinnilar, qoʻlyozmalar va zargarlik buyumlari',
        'Faqat qurol-yarogʻlar',
        'Kiyim-kechak va gilamlar',
      ],
      correctIndex: 1,
    },
  },
  'b1-05': {
    dialogue: [
      { speaker: 'Yusuf', textTr: 'Bugün toplantıya neden katılamadın? Her şey yolunda mı?', textUz: 'Bugun yigʻilishga nega qatnasha olmading? Hammasi joyidami?' },
      { speaker: 'Zarina', textTr: 'Sabah metroda arıza çıktı, bu yüzden tam kırk dakika geciktim.', textUz: 'Ertalab metroda nosozlik yuz berdi, shuning uchun roppa-rosa qirq daqiqa kechikdim.' },
      { speaker: 'Yusuf', textTr: 'Anladım. Zaten toplantı oldukça kısa sürdü ancak önemli bir karar alındı.', textUz: 'Tushundim. Shundoq ham yigʻilish ancha qisqa davom etdi, biroq muhim qaror qabul qilindi.' },
      { speaker: 'Zarina', textTr: 'Neymiş o karar? Merak ettim.', textUz: 'Qanday qaror ekan? Qiziqib qoldim.' },
      { speaker: 'Yusuf', textTr: 'Proje süresi uzatıldı çünkü müşterimiz yeni özellikler eklememizi istedi.', textUz: 'Loyiha muddati uzaytirildi, chunki mijozimiz yangi imkoniyatlar qoʻshishimizni soʻradi.' },
      { speaker: 'Zarina', textTr: 'O zaman yarın erkenden ofise geleyim, böylece işleri rahatça planlarız.', textUz: 'Unda ertaga barvaqt ofisga kelay, shu tariqa ishlarni bemalol rejalashtiramiz.' },
    ],
    listeningScriptTr:
      'İnternet üzerinden alışveriş yapmak çok pratiktir; çünkü evden çıkmadan yüzlerce ürünü karşılaştırabilirsiniz. Bu yüzden son yıllarda e-ticaret hızla büyüdü. Ancak her alışverişte dikkatli olmak gerekir. Bazı satıcılar görsellerde farklı bir ürün gösterebilir. Dolayısıyla sipariş vermeden önce kullanıcı yorumlarını okumak ve güvenli ödeme yöntemlerini tercih etmek büyük önem taşır.',
    listeningTranslationUz:
      'Internet orqali xarid qilish juda qulay, chunki uydan chiqmasdan yuzlab mahsulotlarni solishtirish mumkin. Shuning uchun soʻnggi yillarda elektron tijorat tez surʼatda oʻsdi. Biroq har bir xaridda ehtiyotkor boʻlish zarur. Ayrim sotuvchilar suratlarda boshqacha mahsulotni koʻrsatishi mumkin. Binobarin, buyurtma berishdan oldin foydalanuvchi sharhlarini oʻqish va xavfsiz toʻlov usullarini tanlash katta ahamiyatga ega.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, onlayn buyurtma berishdan oldin nima qilish muhim?',
      options: [
        'Eng qimmat mahsulotni tanlash',
        'Foydalanuvchi sharhlarini oʻqish va xavfsiz toʻlovni tanlash',
        'Mahsulotni doʻstiga sovgʻa qilish',
        'Doʻkonga shaxsan telefon qilish',
      ],
      correctIndex: 1,
    },
  },
  'b1-06': {
    dialogue: [
      { speaker: 'İK Uzmanı', textTr: 'Hoş geldiniz Otabek Bey. Bize biraz kendinizden bahseder misiniz?', textUz: 'Xush kelibsiz Otabek. Bizga biroz oʻzingiz haqingizda gapirib berasizmi?' },
      { speaker: 'Otabek', textTr: 'Teşekkür ederim. Beş yıldır yazılım geliştirici olarak çalışıyorum ve ekip yönettim.', textUz: 'Rahmat. Besh yildan beri dasturchi boʻlib ishlayman va jamoani boshqardim.' },
      { speaker: 'İK Uzmanı', textTr: 'Neden bizim şirketimizde çalışmak istiyorsunuz?', textUz: 'Nima uchun bizning kompaniyamizda ishlashni xohlaysiz?' },
      { speaker: 'Otabek', textTr: 'Uluslararası projeleriniz beni çok heyecanlandırıyor ve burada gelişebileceğime inanıyorum.', textUz: 'Xalqaro loyihalaringiz meni juda ilhomlantiradi va bu yerda rivojlana olishimga ishonaman.' },
      { speaker: 'İK Uzmanı', textTr: 'En güçlü yönünüz nedir ve stresli anlarda nasıl davranırsınız?', textUz: 'Eng kuchli jihatlaringiz nima va stressli vaziyatlarda qanday yoʻl tutasiz?' },
      { speaker: 'Otabek', textTr: 'Sakin kalıp öncelikleri belirlerim. Ayrıca ekip içi iletişimim oldukça güçlüdür.', textUz: 'Xotirjam qolib ustuvor vazifalarni belgilayman. Shuningdek, jamoa ichidagi muloqotim ancha kuchli.' },
      { speaker: 'İK Uzmanı', textTr: 'Teşekkürler. İkinci aşama için hafta içi size dönüş yapacağız.', textUz: 'Rahmat. Ikkinchi bosqich uchun hafta ichida sizga javob beramiz.' },
    ],
    listeningScriptTr:
      'Başarılı bir iş görüşmesi için yalnızca iyi bir özgeçmiş yeterli değildir. Adayın görüşme öncesinde şirket hakkında araştırma yapması ve pozisyonun gerekliliklerini incelemesi beklenir. Görüşme sırasında göz teması kurmak, açık ve dürüst cevaplar vermek güven yaratır. Son olarak adayın şirket kültürü veya kariyer olanaklarıyla ilgili akıllıca sorular sorması, işverende olumlu bir izlenim bırakır.',
    listeningTranslationUz:
      'Muvaffakiyatli ish suhbati uchun faqatgina yaxshi rezyume yetarli emas. Nomzoddan suhbatdan oldin kompaniya haqida maʼlumot izlashi va lavozim talablarini oʻrganib chiqishi kutiladi. Suhbat davomida koʻz bilan aloqa oʻrnatish, ochiq va samimiy javob berish ishonch uygʻotadi. Nihoyat, nomzodning kompaniya madaniyati yoki karyera imkoniyatlari haqida oʻrinli savollar berishi ish beruvchida ijobiy taassurot qoldiradi.',
    listeningQuestion: {
      promptUz: 'Audio maslahatga koʻra, ish beruvchida ijobiy taassurot qoldirish uchun suhbat oxirida nima qilish kerak?',
      options: [
        'Darhol ish haqini ikki barobar soʻrash',
        'Kompaniya madaniyati yoki karyera imkoniyatlari haqida oʻrinli savollar berish',
        'Suhbatdan oldin chiqib ketish',
        'Boshqa kompaniyalarni maqtash',
      ],
      correctIndex: 1,
    },
  },
  'b1-07': {
    dialogue: [
      { speaker: 'Merve', textTr: 'Yurt dışına çıkmadan önce bütün belgeleri hazırladın mı?', textUz: 'Chet elga chiqishdan oldin barcha hujjatlarni tayyorladingmi?' },
      { speaker: 'Sanjar', textTr: 'Evet, pasaportumu ve sigortamı dün kontrol ettim. Şimdi sadece uçuş saatini bekliyorum.', textUz: 'Ha, pasportim va sugʻurtamni kecha tekshirdim. Hozir faqat parvoz vaqtini kutyapman.' },
      { speaker: 'Merve', textTr: 'Havaalanına vardıktan sonra bana mutlaka haber ver, olur mu?', textUz: 'Aeroportga yetib borgandan keyin menga albatta xabar ber, xoʻpmi?' },
      { speaker: 'Sanjar', textTr: 'Tabii ki! Uçaktan indikten sonra ilk işim seni aramak olacak.', textUz: 'Albatta! Samolyotdan tushgandan keyin birinchi ishim senga qoʻngʻiroq qilish boʻladi.' },
      { speaker: 'Merve', textTr: 'Bir de bavulunu kapatmadan önce şarj aletini koymayı unutma.', textUz: 'Yana chamadoningni yopishdan oldin zaryadlagichni solishni unutma.' },
      { speaker: 'Sanjar', textTr: 'İyi ki hatırlattın! Şimdi bakayım... Evet, yan cebime koymuşum.', textUz: 'Yaxshiyam eslatding! Hozir qaray... Ha, yon choʻntagimga solib qoʻygan ekanman.' },
    ],
    listeningScriptTr:
      'Yeni bir şehre taşındıktan sonra ilk hafta biraz yorucu geçer. Evdeki eşyaları yerleştirmeden önce elektrik, su ve internet aboneliklerini başlatmak gerekir. Bunları tamamladıktan sonra çevredeki marketleri, eczaneyi ve toplu taşıma duraklarını keşfedebilirsiniz. Birkaç hafta geçtikten sonra komşularla selamlaşmaya ve o şehri gerçekten eviniz gibi hissetmeye başlarsınız.',
    listeningTranslationUz:
      'Yangi shaharga koʻchib oʻtgandan keyin birinchi hafta biroz charchatadigan oʻtadi. Uydagi buyumlarni joylashtirishdan oldin elektr, suv va internet obunalarini yoqish kerak. Bularni tugatgandan keyin atrofdagi doʻkonlar, dorixona va jamoat transporti bekatlarini kashf etishingiz mumkin. Bir necha hafta oʻtgandan soʻng qoʻshnilar bilan salomlashishni va oʻsha shaharni chinakam uyingizdek his qilishni boshlaysiz.',
    listeningQuestion: {
      promptUz: 'Yangi uyga koʻchganda buyumlarni joylashtirishdan OLDIN nima qilish kerak?',
      options: [
        'Qoʻshnilarni mehmonga chaqirish',
        'Elektr, suv va internet obunalarini yoqish',
        'Shahar muzeylarini aylanish',
        'Yangi mebel sotib olish',
      ],
      correctIndex: 1,
    },
  },
  'b1-08': {
    dialogue: [
      { speaker: 'Furkan', textTr: 'Müzik dinlerken ders çalışabiliyor musun? Benim dikkatim hemen dağılıyor.', textUz: 'Musiqa tinglayotganingda dars qila olasanmi? Mening diqqatim darrov boʻlinadi.' },
      { speaker: 'Aziza', textTr: 'Sözsüz müzik dinlerken çok iyi odaklanıyorum ama şarkı sözü olunca zorlanıyorum.', textUz: 'Soʻzsiz musiqa tinglayotganda juda yaxshi diqqatni jamlayman, lekin qoʻshiq matni boʻlsa qiynalaman.' },
      { speaker: 'Furkan', textTr: 'Ben yürüyüş yaparken Türkçe sesli kitap dinlemeyi seviyorum.', textUz: 'Men piyoda sayr qilayotganda turkcha audiokitob tinglashni yaxshi koʻraman.' },
      { speaker: 'Aziza', textTr: 'Harika alışkanlık! Ben de metroda işe giderken haberleri takip ediyorum.', textUz: 'Ajoyib odat! Men ham metroda ishga ketayotganda yangiliklarni kuzatib boraman.' },
      { speaker: 'Furkan', textTr: 'Bu arada yemek pişirirken telefonu kullanma, geçen gün elim yanıyordu.', textUz: 'Darvoqe, ovqat pishirayotganda telefon ishlatma, oʻtgan kuni qoʻlim kuyishiga oz qoldi.' },
      { speaker: 'Aziza', textTr: 'Çok dikkatli olmalıyım gerçekten. Hem güvenli hem verimli olmak lazım.', textUz: 'Haqiqatan ham juda ehtiyot boʻlishim kerak. Ham xavfsiz, ham samarali boʻlish lozim.' },
    ],
    listeningScriptTr:
      'Geçen yaz İzmir’den İstanbul’a dönerken uçakta çok ilginç bir profesörle tanıştım. Yolculuk boyunca kahve içerken dillerin tarihi ve kültürler arası iletişim hakkında konuştuk. İstanbul’da büyürken hiç fark etmediğim birçok detayı onun anlatımıyla yeni öğrendim. İki saatlik uçuş göz açıp kapayıncaya kadar geçti. Bazen en değerli bilgiler kitap okurken değil, insanları dinlerken elde edilir.',
    listeningTranslationUz:
      'Oʻtgan yoz Izmirdan Istanbulga qaytayotganimda samolyotda juda qiziqarli professor bilan tanishdim. Safar davomida qahva ichar ekanmiz, tillar tarixi va madaniyatlararo muloqot haqida suhbatlashdik. Istanbulda ulgʻayar ekanman, hech sezmagan koʻplab tafsilotlarni uning hikoyasidan yangidan oʻrgandim. Ikki soatlik parvoz koʻz ochib yumguncha oʻtib ketdi. Baʼzan eng qimmatli bilimlar kitob oʻqiyotganda emas, odamlarni tinglayotganda olinadi.',
    listeningQuestion: {
      promptUz: 'Qahramon professor bilan qayerda va qachon tanishgan?',
      options: [
        'Istanbuldagi kutubxonada',
        'Izmirdan Istanbulga qaytayotgan samolyotda',
        'Universitetdagi konferensiyada',
        'Qahvaxonada dars qilayotganda',
      ],
      correctIndex: 1,
    },
  },
  'b1-09': {
    dialogue: [
      { speaker: 'Ece', textTr: 'Çocukluğunda yaz tatillerini nasıl geçirirdin?', textUz: 'Bolaligingda yozgi taʼtillarni qanday oʻtkazarding?' },
      { speaker: 'Alisher', textTr: 'Her yaz köydeki dedemin evine giderdik. Bahçeden taze meyve toplardık.', textUz: 'Har yoz qishloqdagi bobomning uyiga borardik. Bogʻdan yangi meva terardik.' },
      { speaker: 'Ece', textTr: 'Ne kadar güzel! Biz de kuzenlerimle akşama kadar sokakta top oynardık.', textUz: 'Qanday chiroyli! Biz ham amakivachchalarim bilan kechgacha koʻchada toʻp oʻynardik.' },
      { speaker: 'Alisher', textTr: 'O zamanlar telefon ve internet yoktu ama hiç sıkılmazdık.', textUz: 'U paytlarda telefon va internet yoʻq edi, lekin umuman zerikmasdik.' },
      { speaker: 'Ece', textTr: 'Akşamları büyükannem bize soba başında eski masallar anlatırdı.', textUz: 'Kechqurunlari buvim bizga pechka yonida eski ertaklar aytib berardilar.' },
      { speaker: 'Alisher', textTr: 'Bazen o sakin ve samimi günleri gerçekten çok özlüyorum.', textUz: 'Baʼzan oʻsha tinch va samimiy kunlarni haqiqatan ham juda sogʻinaman.' },
    ],
    listeningScriptTr:
      'Eski mahalle hayatı bugünkünden oldukça farklıydı. Komşular birbirlerini çok iyi tanır, akşamları kapı önünde toplanıp uzun sohbetler ederlerdi. Çocuklar tablet başında oturmak yerine mahallede saklambaç ve seksek oynardı. Herkes birbirinin ihtiyacına koşar, bayramlarda tüm sokakta aynı sıcaklık hissedilirdi. Günümüzde şehirler büyüdü ancak insanlar hâlâ o samimi dayanışma duygusunu özlüyor.',
    listeningTranslationUz:
      'Eski mahalla hayoti bugungisidan ancha farq qilardi. Qoʻshnilar bir-birini juda yaxshi tanishar, kechqurunlari eshik oldida yigʻilib uzoq suhbatlar qurishardi. Bolalar planshet oldida oʻtirish oʻrniga mahallada bekinmachoq va klassiki oʻynardi. Hamma bir-birining yordamiga shoshilar, bayramlarda butun koʻchada bir xil iliqlik sezilardi. Hozirgi kunda shaharlar kattalashdi, ammo odamlar hanuz oʻsha samimiy birdamlik tuygʻusini sogʻinishadi.',
    listeningQuestion: {
      promptUz: 'Matnga koʻra, eski mahallalarda bolalar planshet oʻrniga nima qilishardi?',
      options: [
        'Kutubxonada kitob oʻqishardi',
        'Mahallada bekinmachoq va klassiki oʻynashardi',
        'Faqat televizor koʻrishardi',
        'Katta savdo markazlariga borishardi',
      ],
      correctIndex: 1,
    },
  },
  'b1-10': {
    dialogue: [
      { speaker: 'Barış', textTr: 'Sence geleneksel kültür mü daha önemli yoksa modern yaşam mı?', textUz: 'Seningcha, anʼanaviy madaniyat muhimroqmi yoki zamonaviy hayotmi?' },
      { speaker: 'Nilufar', textTr: 'Bana göre ikisi birbirini tamamlamalı. Köklerimizi unutmadan ilerlemeliyiz.', textUz: 'Menimcha, ikkalasi bir-birini toʻldirishi kerak. Ildizlarimizni unutmasdan olgʻa intilishimiz lozim.' },
      { speaker: 'Barış', textTr: 'Sana katılıyorum. Örneğin Türk ve Özbek misafirperverliği çok değerli.', textUz: 'Senga qoʻshilaman. Masalan, turk va oʻzbek mehmondoʻstligi juda qadrlidir.' },
      { speaker: 'Nilufar', textTr: 'Kesinlikle! Misafire gösterilen saygı ve paylaşma kültürü iki halkı birbirine bağlıyor.', textUz: 'Albatta! Mehmonga koʻrsatiladigan hurmat va baham koʻrish madaniyati ikki xalqni bir-biriga bogʻlaydi.' },
      { speaker: 'Barış', textTr: 'Ayrıca ortak atasözlerimiz de düşünce yapımızın ne kadar benzediğini gösteriyor.', textUz: 'Shuningdek, mushtarak maqollarimiz ham tafakkur tarzimiz naqadar oʻxshashligini koʻrsatadi.' },
      { speaker: 'Nilufar', textTr: 'Özetle, farklılıklarımıza saygı duyup ortak değerlerimizi yaşatmamız gerekiyor.', textUz: 'Xulosa qilib aytganda, farqlarimizga hurmat koʻrsatib, umumiy qadriyatlarimizni asrashimiz kerak.' },
    ],
    listeningScriptTr:
      'Türkiye’de bir misafire “Hoş geldiniz, sefa getirdiniz” demek, yalnızca kibar bir karşılama değildir; aynı zamanda gönülden bir dostluk ifadesidir. Benim fikrimce kültürleri anlamanın en iyi yolu insanların sofrasına oturmak ve günlük ifadelerini öğrenmektir. “Elinize sağlık” veya “Kolay gelsin” gibi sıcak sözler toplum içinde saygı ve sevgi bağlarını güçlendirmeye devam ediyor.',
    listeningTranslationUz:
      'Turkiyada mehmonga “Xush kelibsiz, safolar keltirdingiz” deyish shunchaki muloyim kutib olish emas; ayni paytda chin dildan doʻstlik ifodasidir. Mening fikrimcha, madaniyatlarni tushunishning eng yaxshi yoʻli odamlarning dasturxoniga oʻtirish va kundalik iboralarini oʻrganishdir. “Qoʻlingiz dard koʻrmasin” yoki “Horma” kabi iliq soʻzlar jamiyat ichida hurmat va mehr rishtalarini mustahkamlashda davom etmoqda.',
    listeningQuestion: {
      promptUz: 'Notiqning fikricha, boshqa madaniyatlarni tushunishning eng yaxshi yoʻli nima?',
      options: [
        'Faqat tarix darsliklarini yodlash',
        'Odamlarning dasturxoniga oʻtirish va kundalik iboralarini oʻrganish',
        'Xalqaro yangiliklarni kuzatish',
        'Faqat yirik mehmonxonalarda qolish',
      ],
      correctIndex: 1,
    },
  },
};
