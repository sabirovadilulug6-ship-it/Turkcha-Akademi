import type { ServerWritingPack } from './types.ts';

export const WRITING_C1: Record<string, ServerWritingPack> = {
  'c1-01': {
    titleUz: 'Turkcha iboralar bilan mulohaza',
    scenarioUz:
      'Kamida ikkita turkcha ibora yoki maqolni (masalan, "gözden düşmek", "kulağına küpe olmak", "damlaya damlaya göl olur") tabiiy kontekstda qoʻllab qisqa esse yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'deyim / atasözü', uz: 'ibora / maqol', match: ['deyim', 'atasözü'] },
      { tr: 'tecrübe', uz: 'tajriba', match: ['tecrübe', 'deneyim', 'ders'] },
      { tr: 'kulağına küpe olmak', uz: 'saboq boʻlmoq', match: ['küpe', 'gözden düş', 'damlaya damlaya', 'sabır'] },
      { tr: 'bağlam', uz: 'kontekst', match: ['bağlam', 'kültür', 'anlam'] },
    ],
    checklistUz: [
      'Kamida 2 ta turgʻun ibora yoki maqolni toʻgʻri kontekstda ishlating',
      'Iboralarning maʼnosini hayotiy misol bilan ochib bering',
      'Ravon va tabiiy C1 uslubini saqlang',
    ],
    modelAnswerTr:
      'Deyimler ve atasözleri, bir dilin kültürel hafızasını en yalın biçimde yansıtan ifadelerdir. Söz gelimi dil öğrenirken her gün düzenli tekrar yapmak “damlaya damlaya göl olur” atasözünün canlı bir kanıtıdır. İlk zamanlarda yaptığım aceleci hatalar ise bana ders olup kulağıma küpe oldu. Bu kalıplaşmış ifadeleri yalnızca sözlükten ezberlemek değil, doğru bağlam içinde kullanabilmek gerçek bir dil hâkimiyetinin göstergesidir.',
    modelAnswerUz:
      'Iboralar va maqollar bir tilning madaniy xotirasini eng sodda va yorqin tarzda aks ettiruvchi ifodalardir. Masalan, til oʻrganishda har kuni muntazam takrorlash “damlaya damlaya göl olur” (toma-toma koʻl boʻlur) maqolining jonli isbotidir. Dastlabki paytlarda qilgan shoshma-shoshar xatolarim esa menga saboq boʻlib qulogʻimga qoʻrgʻoshinday quyildi. Ushbu qoliplashgan ifodalarni faqat lugʻatdan yodlash emas, balki toʻgʻri kontekstda qoʻllay olish haqiqiy til mahoratining koʻrsatkichidir.',
  },
  'c1-02': {
    titleUz: 'Adabiy tasvir va obrazli parcha',
    scenarioUz:
      'Kuz oqshomi, eski koʻcha yoki dengiz boʻyi haqida metafora va nafis sifatlar bilan adabiy mini-esse yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'imge / mecaz', uz: 'obraz / majoz', match: ['gölge', 'ışık', 'sessiz', 'rüzgâr', 'yaprak'] },
      { tr: 'ritim', uz: 'ohang, ritm', match: ['ritim', 'zaman', 'anılar', 'eski'] },
      { tr: 'dingin', uz: 'osoyishta, xotirjam', match: ['dingin', 'solgun', 'hüzün', 'sakin'] },
      { tr: 'anlatım', uz: 'ifoda, bayon', match: ['duygu', 'hayal', 'pencere', 'bakır', 'akşam'] },
    ],
    checklistUz: [
      'Kamida 2 ta obrazli oʻxshatish yoki majoz qoʻllang',
      'Jumlalar ritmi va uygʻunligiga eʼtibor bering',
      'Ortiqcha sunʼiy bezaklardan qochib, soddalik va teranlikni uygʻunlashtiring',
    ],
    modelAnswerTr:
      'Sonbaharın solgun ışığı eski caddenin taş duvarlarına usulca dokunurken şehir sanki derin bir nefes alıyordu. Rüzgârın savurduğu kuru yapraklar, unutulmuş bir mektubun satırları gibi kaldırım boyunca ilerliyordu. Köşedeki küçük çay ocağından yükselen ince buhar, akşam serinliğine sıcak bir hatıra ekliyordu. Böyle dingin anlarda insan, kelimelerden çok sessizliğin fısıldadığı hikâyeleri duyar ve zamanın akışını daha derinden hisseder.',
    modelAnswerUz:
      'Kuzning xira nuri eski koʻchaning tosh devorlariga ohista tegarkan, shahar goʻyo chuqur nafas olayotganday edi. Shamol uchirgan quruq barglar unutilgan maktubning satrlari kabi yoʻlak boʻylab suzardi. Burchakdagi kichik choyxonadan koʻtarilgan ingichka bugʻ oqshom salqinligiga iliq bir xotira qoʻshardi. Bunday sokin lahzalarda inson soʻzlardan koʻra sukut pichirlagan hikoyalarni tinglaydi va vaqt oqimini teranroq his etadi.',
  },
  'c1-03': {
    titleUz: 'Akademik bogʻlovchilar bilan tahliliy paragraf',
    scenarioUz:
      '"oysa", "ne var ki", "bununla birlikte", "nitekim", "dolayısıyla" bogʻlovchilaridan kamida uchtasini ishlatib ilmiy uslubda paragraf yozing.',
    minWords: 50,
    recommendedWords: '50–90 soʻz',
    keyPhrases: [
      { tr: 'nitekim', uz: 'darhaqiqat', match: ['nitekim'] },
      { tr: 'ne var ki', uz: 'biroq', match: ['ne var ki', 'oysa'] },
      { tr: 'bununla birlikte', uz: 'shu bilan birga', match: ['bununla birlikte', 'kaldı ki'] },
      { tr: 'dolayısıyla', uz: 'demak, shu sababli', match: ['dolayısıyla', 'sonuç olarak'] },
    ],
    checklistUz: [
      'Kamida 3 ta akademik bogʻlovchini mantiqiy oʻrinda ishlating',
      'Asosiy tezis, dalil va xulosa tuzilmasini saqlang',
      'Ilmiy va izchil ohangni qoʻllang',
    ],
    modelAnswerTr:
      'Dijitalleşme akademik araştırmalara erişimi büyük ölçüde kolaylaştırmıştır; nitekim araştırmacılar artık dünyanın farklı kütüphanelerindeki kaynaklara saniyeler içinde ulaşabilmektedir. Ne var ki bilgi bolluğu tek başına nitelikli analiz anlamına gelmemektedir. Bununla birlikte, kaynakların eleştirel süzgeçten geçirilmemesi yüzeysel çalışmalara zemin hazırlayabilmektedir. Dolayısıyla çağdaş eğitimin temel görevi yalnızca bilgi aktarmak değil, öğrenciye sağlıklı değerlendirme ölçütü kazandırmaktır.',
    modelAnswerUz:
      'Raqamlashtirish akademik tadqiqotlardan foydalanishni sezilarli darajada osonlashtirdi; darhaqiqat, tadqiqotchilar endi dunyoning turli kutubxonalaridagi manbalarga soniyalar ichida ulana olmoqdalar. Biroq axborot moʻlligi oʻz-oʻzidan sifatli tahlil degani emas. Shu bilan birga, manbalarning tanqidiy elakdan oʻtkazilmasligi yuzaki ishlarga zamin yaratishi mumkin. Demak, zamonaviy taʼlimning asosiy vazifasi shunchaki bilim yetkazish emas, balki talabaga sogʻlom baholash mezonini shakllantirishdir.',
  },
  'c1-04': {
    titleUz: 'Tanqidiy sharh (film, kitob yoki maqola)',
    scenarioUz:
      'Oʻqigan bir kitobingiz yoki koʻrgan filmingizning ham kuchli tomonlarini, ham kamchiliklarini xolis tahlil qiluvchi mini-esse yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'nesnel', uz: 'xolis', match: ['nesnel', 'tarafsız', 'eleştirel'] },
      { tr: 'güçlü yön', uz: 'kuchli jihat', match: ['güçlü yön', 'başarılı', 'etkileyici'] },
      { tr: 'eksik / yetersiz', uz: 'yetishmaydigan / sust', match: ['eksik', 'yetersiz', 'zayıf', 'yüzeysel', 'zedel', 'acele'] },
      { tr: 'tutarlılık', uz: 'izchillik', match: ['tutarlı', 'derinlik', 'kanaat', 'ölçüt'] },
    ],
    checklistUz: [
      'Faqat maqtov yoki faqat qoralashdan qochib, muvozanat saqlang',
      'Asarning kamida 1 ta kuchli va 1 ta kamchilik jihatini asoslang',
      'Xolis yakuniy baho bering',
    ],
    modelAnswerTr:
      'Geçen hafta okuduğum çağdaş romanı nesnel bir bakış açısıyla değerlendirmek gerekir. Eserin en güçlü yönü, karakterlerin iç dünyasını abartıdan uzak ve son derece inandırıcı bir dille yansıtmasıdır. Özellikle yan kahramanların diyalogları metne doğal bir ritim kazandırmıştır. Buna karşın son bölümdeki olay örgüsü aceleye getirilmiş izlenimi uyandırmakta ve anlatının genel tutarlılığını kısmen zedelemektedir. Yine de farklı bir perspektif sunduğu için okunmaya değer bir çalışma olduğu söylenebilir.',
    modelAnswerUz:
      'Oʻtgan hafta oʻqigan zamonaviy romanimni xolis nuqtayi nazardan baholash lozim. Asarning eng kuchli jihati qahramonlarning ichki olamini boʻrttirishlardan xoli va nihoyatda ishonarli tilda aks ettirishidir. Ayniqsa, yordamchi qahramonlarning dialoglari matnga tabiiy ritm baxsh etgan. Bunga qarshi soʻnggi bobdagi voqealar rivoji shoshilinch yakunlangandek taassurot uygʻotadi va bayonning umumiy izchilligiga qisman putur yetkazadi. Shunga qaramay, oʻzgacha rakurs taqdim etgani bois oʻqishga arziydigan asar deyish mumkin.',
  },
  'c1-05': {
    titleUz: 'Rasmiy memorandum yoki diplomatik bayonot',
    scenarioUz:
      'Ikki tashkilot oʻrtasidagi hamkorlik tamoyillari va oʻzaro hurmatni ifodalovchi vazmin, rasmiy bayonot matnini yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'karşılıklı', uz: 'oʻzaro', match: ['karşılıklı', 'ortak'] },
      { tr: 'taahhüt', uz: 'majburiyat', match: ['taahhüt', 'ilke', 'esas', 'kapsam'] },
      { tr: 'uzlaşma', uz: 'murosa, kelishuv', match: ['uzlaş', 'diyalog', 'yapıcı'] },
      { tr: 'memnuniyet', uz: 'mamnuniyat', match: ['memnuniyet', 'temenni', 'vurgula'] },
    ],
    checklistUz: [
      'Xushmuomala va qatʼiy diplomatik ohangni saqlang',
      'Umumiy maqsad va asosiy tamoyillarni aniq bayon qiling',
      'Kelajakdagi hamkorlikka ishonch bildirib yakunlang',
    ],
    modelAnswerTr:
      'Taraflar, gerçekleştirilen görüşme kapsamında karşılıklı saygı ve yapıcı diyalog ilkelerine bağlılıklarını bir kez daha teyit etmişlerdir. Görüşmelerde ortak eğitim ve kültür projelerinin sürdürülebilir biçimde geliştirilmesi yönündeki iyi niyet vurgulanmıştır. Herhangi bir uyuşmazlığın önlenmesi amacıyla uygulama esaslarının açık ve bağlayıcı bir takvime bağlanması hususunda uzlaşmaya varılmıştır. Kurumumuz, önümüzdeki dönemde iş birliğinin yeni alanlara taşınmasından büyük memnuniyet duyacaktır.',
    modelAnswerUz:
      'Tomonlar oʻtkazilgan muzokaralar doirasida oʻzaro hurmat va konstruktiv muloqot tamoyillariga sodiqliklarini yana bir bor tasdiqladilar. Uchrashuvlarda umumiy taʼlim va madaniyat loyihalarini barqaror rivojlantirish borasidagi ezgu niyat taʼkidlandi. Har qanday kelishmovchilikning oldini olish maqsadida ijro qoidalarini aniq va majburiy jadvalga bogʻlash boʻyicha kelishuvga erishildi. Tashkilotimiz kelgusi davrda hamkorlik yangi sohalarga kengayishidan katta mamnuniyat bildiradi.',
  },
  'c1-06': {
    titleUz: 'Qisqa notiqlik nutqi (Motivatsion murojaat)',
    scenarioUz:
      'Til oʻrganayotgan yoshlarga qarata ishonchlilik, mantiq va hissiyot uygʻunligida ilhomlantiruvchi qisqa nutq matnini yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'değerli dinleyiciler', uz: 'hurmatli tinglovchilar', match: ['değerli', 'sevgili', 'arkadaşlar'] },
      { tr: 'adım', uz: 'qadam', match: ['adım', 'yolculuk', 'çaba'] },
      { tr: 'cesaret', uz: 'jasorat', match: ['cesaret', 'inanç', 'azim', 'kararlılık'] },
      { tr: 'gelecek', uz: 'kelajak', match: ['gelecek', 'ufuk', 'dünya', 'kapı'] },
    ],
    checklistUz: [
      'Diqqatni tortuvchi kirish murojaati bilan boshlang',
      'Mantiqiy dalil va hissiy ilhomni birlashtiring',
      'Xotirada qoladigan kuchli yakuniy jumla tuzing',
    ],
    modelAnswerTr:
      'Değerli arkadaşlar, bugün burada sadece yeni kelimeler öğrenmek için değil, kendimize yeni bir dünya kapısı aralamak için bulunuyoruz. Hepimiz başlangıçta hata yapmaktan çekiniriz; ancak unutmayın ki konuşma cesareti, kusursuz gramerden çok daha önce gelir. Her küçük adım, her kurulan cümle sizi hedefinize biraz daha yaklaştırır. Sabırla ve inançla devam ederseniz bu dilin size açacağı ufuklara kendiniz bile şaşıracaksınız. Yolunuz açık olsun!',
    modelAnswerUz:
      'Hurmatli doʻstlar, bugun bu yerda shunchaki yangi soʻzlar oʻrganish uchun emas, oʻzimizga yangi dunyo eshigini ochish uchun yigʻildik. Hammamiz boshida xato qilishdan choʻchiymiz; biroq unutmangki, gapirish jasorati mukammal grammatikadan ancha oldin keladi. Har bir kichik qadam, har bir tuzilgan jumla sizni maqsadingizga biroz yaqinlashtiradi. Sabr va ishonch bilan davom etsangiz, bu til sizga ochadigan ufqlarga oʻzingiz ham hayratda qolasiz. Yoʻlingiz ochiq boʻlsin!',
  },
  'c1-07': {
    titleUz: 'Turk va oʻzbek tillari qiyosiy tahlili',
    scenarioUz:
      'Oʻz tajribangizga tayangan holda turk va oʻzbek tillari oʻrtasidagi oʻxshashlik hamda "soxta muqobillar" (oʻxshash shaklli, farqli maʼnoli soʻzlar) haqida tahliliy matn yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'ortak kök', uz: 'umumiy oʻzak', match: ['ortak', 'kardeş', 'dil ailesi'] },
      { tr: 'benzerlik', uz: 'oʻxshashlik', match: ['benzer', 'yakın'] },
      { tr: 'anlam farkı', uz: 'maʼno farqi', match: ['anlam', 'eş değer', 'yanılt'] },
      { tr: 'aktarım hatası', uz: 'interferensiya xatosi', match: ['hata', 'dikkat', 'karşılaştır'] },
    ],
    checklistUz: [
      'Umumiy xususiyat va kamida 1 ta farqli jihatni koʻrsating',
      'Soxta muqobil xavfini tushuntiring',
      'Qiyosiy oʻrganish foydasini xulosa qiling',
    ],
    modelAnswerTr:
      'Türkçe ile Özbekçe aynı dil ailesine mensup olduğundan ortak kökler ve sondan eklemeli yapı öğrencilere önemli bir başlangıç kolaylığı sağlar. Bununla birlikte, bu yakınlık zaman zaman yanıltıcı aktarım hatalarına yol açabilir. Yazılışı benzer olsa da farklı anlam alanlarına kaymış kelimeler, dikkatli bir çalışma gerektirir. Karşılaştırmalı bir perspektif benimsemek hem bu tuzakları aşmamıza hem de iki kardeş dilin tarihî zenginliğini daha derinlemesine kavramamıza imkân tanır.',
    modelAnswerUz:
      'Turk va oʻzbek tillari bir til oilasiga mansub boʻlgani sababli, umumiy oʻzaklar va agglyutinativ tuzilish oʻrganuvchilarga muhim boshlangʻich qulaylik beradi. Shu bilan birga, bu yaqinlik baʼzan chalgʻituvchi koʻchirish xatolariga olib kelishi mumkin. Yozilishi oʻxshash boʻlsa-da, turli maʼno sohalariga siljigan soʻzlar eʼtiborli yondashuvni talab qiladi. Qiyosiy nuqtayi nazardan yondashish ham bu tuzoqlardan oʻtishga, ham ikki qardosh tilning tarixiy boyligini chuqurroq anglashga imkon yaratadi.',
  },
  'c1-08': {
    titleUz: 'Zamonaviy liderlik haqida esse',
    scenarioUz:
      'Sizningcha, zamonaviy jamoada samarali lider qanday fazilatlarga ega boʻlishi kerak? Fikringizni dalillab yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'liderlik', uz: 'liderlik', match: ['lider', 'yönetici'] },
      { tr: 'psikolojik güven', uz: 'psixologik xavfsizlik', match: ['güven', 'özgürlük', 'hata'] },
      { tr: 'inovasyon', uz: 'innovatsiya', match: ['inovasyon', 'yenilik', 'yaratıcı'] },
      { tr: 'strateji', uz: 'strategiya', match: ['strateji', 'vizyon', 'sürdürülebilir'] },
    ],
    checklistUz: [
      'Eski va zamonaviy boshqaruv yondashuvini qiyoslang',
      'Xatodan qoʻrqmaslik va ishonch muhitining ahamiyatini yoriting',
      'Uzoq muddatli qarash bilan yakunlang',
    ],
    modelAnswerTr:
      'Hızla değişen iş dünyasında katı hiyerarşiye dayalı yönetim anlayışı giderek etkisini yitirmekte, yerini çevik liderliğe bırakmaktadır. Gerçek bir lider çalışanlarına yalnızca talimat vermez; onların fikir üretmesini teşvik eden psikolojik bir güven ortamı oluşturur. Çünkü yenilikçi çözümler ve sürdürülebilir inovasyon çoğu zaman hatadan korkulmayan ekiplerden çıkar. Uzun vadeli bir vizyonla hareket eden liderler, hem kurumun geleceğini güvence altına alır hem de insan kaynağını kalıcı biçimde geliştirir.',
    modelAnswerUz:
      'Tez oʻzgarayotgan ish dunyosida qatʼiy iyerarxiyaga asoslangan boshqaruv qarashi tobora taʼsirini yoʻqotib, oʻrnini moslashuvchan liderlikka boʻshatmoqda. Haqiqiy lider xodimlariga shunchaki buyruq bermaydi; ularning gʻoya yaratishini ragʻbatlantiradigan psixologik xavfsizlik muhitini barpo etadi. Zero, innovatsion yechimlar va barqaror yangiliklar aksariyat hollarda xatodan qoʻrqilmaydigan jamoalardan chiqadi. Uzoq muddatli qarash bilan harakat qiladigan liderlar ham tashkilot kelajagini kafolatlaydi, ham inson salohiyatini barqaror rivojlantiradi.',
  },
  'c1-09': {
    titleUz: 'Ipak yoʻli va mushtarak meros',
    scenarioUz:
      'Samarqand, Buxoro va Anadolu oʻrtasidagi tarixiy ilmiy-madaniy aloqalarning bugungi ahamiyati haqida esse yozing.',
    minWords: 55,
    recommendedWords: '55–95 soʻz',
    keyPhrases: [
      { tr: 'İpek Yolu', uz: 'Ipak yoʻli', match: ['ipek yolu', 'güzergâh'] },
      { tr: 'ortak miras', uz: 'mushtarak meros', match: ['miras', 'birikim', 'kültür'] },
      { tr: 'âlimler', uz: 'olimlar', match: ['âlim', 'bilgin', 'ilim', 'bilim'] },
      { tr: 'sorumluluk', uz: 'masʼuliyat', match: ['sorumluluk', 'köprü', 'gelecek', 'anlayış'] },
    ],
    checklistUz: [
      'Tarixiy aloqalarning savdodan tashqari ilmiy jihatini yoriting',
      'Umumiy shahar yoki allomalardan eslatma kiriting',
      'Bugungi avlod masʼuliyati bilan yakunlang',
    ],
    modelAnswerTr:
      'Tarihi İpek Yolu, yalnızca ticaret mallarının değil, bilimin ve sanatın da taşındığı canlı bir medeniyet köprüsüydü. Semerkant, Buhara ve Anadolu şehirleri arasında gidip gelen âlimler, ortak bir düşünce mirası inşa ettiler. Bu zengin etkileşim sayesinde bir merkezde filizlenen fikirler kısa sürede diğer coğrafyalarda gelişim alanı buldu. Bugün bu mirası yalnızca geçmişe duyulan bir saygıyla anmak yetmez; onu kültürler arası anlayışı güçlendiren çağdaş bir sorumluluk olarak yaşatmak gerekir.',
    modelAnswerUz:
      'Tarixiy Ipak yoʻli nafaqat savdo mollari, balki ilm-fan va sanʼat ham tashilgan jonli sivilizatsiya koʻprigi edi. Samarqand, Buxoro va Anadolu shaharlari oʻrtasida qatnagan olimlar umumiy tafakkur merosini barpo etdilar. Bu boy oʻzaro taʼsir tufayli bir markazda unib chiqqan gʻoyalar qisqa muddatda boshqa hududlarda rivojlanish imkonini topdi. Bugun bu merosni faqat oʻtmishga hurmat bilan eslash yetarli emas; uni madaniyatlararo tushunishni mustahkamlaydigan zamonaviy masʼuliyat sifatida yashatish zarur.',
  },
  'c1-10': {
    titleUz: 'Mening A1–C1 til sayohatim (Yakuniy esse)',
    scenarioUz:
      'Turk tilini oʻrganish jarayoningiz, qiyinchiliklar va kelajakdagi rejalaringiz haqida yakuniy mulohaza essesini yozing.',
    minWords: 60,
    recommendedWords: '60–105 soʻz',
    keyPhrases: [
      { tr: 'yolculuk', uz: 'sayohat', match: ['yolculuk', 'yolculuğ', 'süreç', 'serüven'] },
      { tr: 'nüans', uz: 'nozik maʼno', match: ['nüans', 'ince', 'yetkinlik'] },
      { tr: 'süreklilik', uz: 'uzluksizlik', match: ['sürek', 'düzen', 'sabır', 'disiplin'] },
      { tr: 'pencere', uz: 'oyna, ufq', match: ['pencere', 'dünya', 'kültür', 'ufuk'] },
    ],
    checklistUz: [
      'Boshlangʻich bosqich va bugungi darajangizni taqqoslang',
      'Oʻrganishdagi eng muhim omilni (sabr, amaliyot) taʼkidlang',
      'Umrbod oʻrganish haqidagi taʼsirchan fikr bilan yakunlang',
    ],
    modelAnswerTr:
      'Türkçe öğrenmeye basit bir “Merhaba” ile başladığım gün, bu yolculuğun bana bu kadar zengin bir dünya açacağını tahmin etmiyordum. Zamanla yalnızca dil bilgisi kurallarını değil, kelimelerin arasındaki nüansları, deyimleri ve kültürel derinliği de kavramaya başladım. Elbette zorlandığım anlar oldu; fakat düzenli çalışma ve süreklilik sayesinde her engeli aştım. Bugün biliyorum ki dilde yetkinlik bir sertifikayla sona eren sabit bir durak değildir. Gerçek ustalık, dili dünyayı anlamanın doğal bir penceresine dönüştürüp yaşam boyu öğrenmeye devam etmektir.',
    modelAnswerUz:
      'Turk tilini oʻrganishni oddiy “Merhaba” bilan boshlagan kunimda bu sayohat menga bunchalik boy dunyoni ochishini tasavvur qilmagan edim. Vaqt oʻtishi bilan nafaqat grammatika qoidalarini, balki soʻzlar orasidagi nozik maʼno qirralarini, iboralar va madaniy teranlikni ham anglay boshladim. Albatta, qiynalgan paytlarim boʻldi; biroq muntazam shugʻullanish va uzluksizlik tufayli har bir toʻsiqdan oʻtdim. Bugun bilamanki, tildagi yetuklik bitta sertifikat bilan tugaydigan qoʻzgʻalmas bekat emas. Haqiqiy mahorat tilni dunyoni anglashning tabiiy oynasiga aylantirib, umrbod oʻrganishda davom etishdir.',
  },
};
