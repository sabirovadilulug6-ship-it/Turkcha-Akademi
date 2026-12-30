import type { SpeakingTaskTranslation } from './types';

export const SPEAKING_AZ: Record<string, SpeakingTaskTranslation> = {
  'a1-03': {
    titleUz: 'Peşə və xarakteri təsvir edin',
    scenarioUz: 'Qonşunuz və ya dostunuz haqqında sadə cümlələrlə danışın.',
    phrases: [
      { uz: 'Qonşum Murad bəy çox gülərüz bir müəllimdir.', tipUz: '“güler yüzlü” ifadəsindəki “ü” səsini dodaqlarınızı yumrulayaraq deyin.' },
      { uz: 'Ən yaxın dostum xəstəxanada həkimdir.', tipUz: '“hastanede” sözündə “h” hərfini yüngül tələffüz edin.' },
      { uz: 'O, çox çalışqan və yardımsevər insandır.', tipUz: '“çalışkan”dakı “ı” səsini qalın və aydın çıxarın.' },
    ],
    roleplaySpeaker: 'Ayşe',
    roleplayPromptUz: 'Sənin qonşun və ya ən yaxın dostun nə işlə məşğuldur?',
    suggestedReplies: [
      'Dostum mühəndisdir, o çox çalışqan insandır.',
      'Qonşum bir məktəbdə türk dili müəllimidir.',
    ],
  },
  'a1-04': {
    titleUz: 'Saatları və gündəlik rejiminizi deyin',
    scenarioUz: 'Hər gün oyanma və iş/dərs saatlarınızı təbii sürətdə türk dilində deyin.',
    phrases: [
      { uz: 'Mən hər gün saat yeddidə oyanıram.', tipUz: '“saat” sözündə iki “a” səsini bir az uzadın.' },
      { uz: 'Dərslərimiz saat doqquz yarımda başlayır.', tipUz: '“buçukta” sözündə “ç” və “t” səslərini aydın ayırın.' },
      { uz: 'Axşam saat altıda evə qayıdıb dincəlirəm.', tipUz: '“dinleniyorum”da vurğu “-yor” şəkilçisindən dərhal əvvəl eşidilir.' },
    ],
    roleplaySpeaker: 'Burak',
    roleplayPromptUz: 'Saat neçədə oyanırsan və işin ya da dərsin neçədə başlayır?',
    suggestedReplies: [
      'Saat yeddidə oyanıram, dərsim doqquzda başlayır.',
      'Erkən oyanıram və saat səkkizdə məktəbə gedirəm.',
    ],
  },
  'a1-05': {
    titleUz: 'Ailəniz haqqında danışın',
    scenarioUz: 'Ailə üzvlərinizi mənsubiyyət şəkilçiləri ilə səmimi tonla təqdim edin.',
    phrases: [
      { uz: 'Mənim ailəm dörd nəfərlikdir və çox xoşbəxtik.', tipUz: '“kişilik” sözündəki “ş” yumşaq və aydın çıxsın.' },
      { uz: 'Anam həkim, atam isə bir zavodda mühəndisdir.', tipUz: '“mühendis” sözündə “ü” və “e” səslərini axıcı deyin.' },
      { uz: 'Axşamlar ailəmlə birlikdə yemək yeyirik.', tipUz: '“yiyoruz” sözünü “yiyo-ruz” kimi yumşaq tələffüz edin.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'Ailən neçə nəfərlikdir? Bacı və ya qardaşın varmı?',
    suggestedReplies: [
      'Ailəm dörd nəfərlikdir. Bir kiçik qardaşım var.',
      'Beş nəfərlik ailəyik, iki böyük bacım var.',
    ],
  },
  'a1-06': {
    titleUz: 'Sevdiyiniz məşğuliyyətlər',
    scenarioUz: 'Boş vaxtlarınızda nələri sevdiyinizi və nəyi sevmədiyinizi deyin.',
    phrases: [
      { uz: 'Boş vaxtlarımda parkda gəzməyi çox sevirəm.', tipUz: '“yürümeyi” sözünü bir nəfəsdə axıcı oxuyun.' },
      { uz: 'Musiqi dinləməyi sevirəm, amma çox səs-küyü sevmirəm.', tipUz: '“sevmiyorum”da inkar vurğusu “sev” hecasındadır.' },
      { uz: 'Həftə sonu dostlarımla kitab oxuyuruq.', tipUz: '“okuyoruz” sözünü uzatmadan təbii sürətdə deyin.' },
    ],
    roleplaySpeaker: 'Can',
    roleplayPromptUz: 'Boş vaxtlarında nələr etməyi sevirsən?',
    suggestedReplies: [
      'Kitab oxumağı və parkda gəzməyi çox sevirəm.',
      'Dostlarımla idman etməyi və musiqi dinləməyi sevirəm.',
    ],
  },
  'a1-07': {
    titleUz: 'Məhəllənizi təsvir edin',
    scenarioUz: 'Evinizin ətrafında hansı yerlərin olduğunu dostunuza izah edin.',
    phrases: [
      { uz: 'Evimizin yanında kiçik və təmiz bir çörəkxana var.', tipUz: '“fırın” sözündəki iki “ı” səsini eyni qalınlıqda oxuyun.' },
      { uz: 'Marketin düz qarşısında böyük bir park yerləşir.', tipUz: '“karşısında” sözündə “ş” və “s” səslərini aydın ayırın.' },
      { uz: 'Bizim məhəlləmiz çox sakit və təhlükəsizdir.', tipUz: '“güvenli”dəki “ü” səsini yumşaq deyin.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Evinin yaxınlığında market və ya park varmı?',
    suggestedReplies: [
      'Bəli, evimizin yanında market, qarşısında isə park var.',
      'Məhəlləmizdə aptek, çörəkxana və gözəl bir kafe var.',
    ],
  },
  'a1-08': {
    titleUz: 'Turistə yol göstərin',
    scenarioUz: 'Küçədə bir turist sizdən dayanacaq və ya muzey yolunu soruşdu. Aydın və nəzakətlə izah edin.',
    phrases: [
      { uz: 'Buradan düz gedin və ikinci küçədən sağa dönün.', tipUz: '“sağa” sözündəki “ğ” oxunmur, “a” səsini uzadır.' },
      { uz: 'Təxminən beş dəqiqə piyada gedin, stansiya solunuzdadır.', tipUz: '“solunuzda” sözünü axıcı və sakit deyin.' },
      { uz: 'Bağışlayın, metroya necə gedə bilərəm?', tipUz: '“gidebilirim” sözündə vurğu “-li-” hecasından əvvəl gəlir.' },
    ],
    roleplaySpeaker: 'Mehmet (Turist)',
    roleplayPromptUz: 'Bağışlayın, ən yaxın avtobus dayanacağı haradadır?',
    suggestedReplies: [
      'Düz gedin, aptekdən sola dönün. Dayanacaq qarşınızdadır.',
      'Çox yaxındır! Üç dəqiqə piyada gedin, dərhal sağda.',
    ],
  },
  'a1-09': {
    titleUz: 'Hava durumu və fəsil haqqında danışın',
    scenarioUz: 'Bugünkü hava və sevdiyiniz fəsil barədə söhbət edin.',
    phrases: [
      { uz: 'Bu gün hava çox günəşli və ilıqdır.', tipUz: '“ılık” sözünü yüngül “ı” səsi ilə düzgün tələffüz edin.' },
      { uz: 'Ən sevdiyim fəsil yazdır, hər yer yaşıllaşır.', tipUz: '“ilkbahar” sözündəki “h” səsini aydın çıxarın.' },
      { uz: 'Qışda hava soyuqdur, amma qar yağması çox gözəldir.', tipUz: '“yağışı” sözündə “ğ” əvvəlki saiti yumşaq uzadır.' },
    ],
    roleplaySpeaker: 'Elif',
    roleplayPromptUz: 'Ən sevdiyin fəsil hansıdır və bu gün hava necədir?',
    suggestedReplies: [
      'Ən sevdiyim fəsil yazdır. Bu gün hava çox gözəldir.',
      'Yayı sevirəm, çünki günəşli və isti havalar xoşuma gəlir.',
    ],
  },
  'a1-10': {
    titleUz: 'Bazarda alış-veriş edin',
    scenarioUz: 'Satıcıdan tərəvəz və meyvə istəyib qiymətini öyrənin.',
    phrases: [
      { uz: 'İki kilo təzə pomidor və bir kilo alma, zəhmət olmasa.', tipUz: '“lütfen” sözünü həmişə nəzakətli tonla deyin.' },
      { uz: 'Bağışlayın, bu pendirin qiyməti nə qədərdir?', tipUz: '“ne kadar?” sualında səs tonu sonda yüngül enir.' },
      { uz: 'Hamısı cəmi neçə lirə edir?', tipUz: '“toplam” sözünü aydın vurğu ilə deyin.' },
    ],
    roleplaySpeaker: 'Ali (Satıcı)',
    roleplayPromptUz: 'Xoş gəlmisiniz! Bu gün tərəvəzlər çox təzədir. Nə almaq istəyirsiniz?',
    suggestedReplies: [
      'Bir kilo pomidor və yarım kilo pendir ala bilərəmmi?',
      'İki çörək və təzə alma istəyirəm. Qiyməti nə qədərdir?',
    ],
  },
  'a2-01': {
    titleUz: 'Səyahətinizdən danışın',
    scenarioUz: 'Keçmiş zaman felləri ilə son səyahətinizin təəssüratlarını dostunuza danışın.',
    phrases: [
      { uz: 'Keçən həftə ailəmlə birlikdə tarixi bir şəhərə getdik.', tipUz: '“gittik” sözündə qoşa “t” səsini aydın tələffüz edin.' },
      { uz: 'Qədim bazarı gəzdik və çox ləzzətli yeməklər yedik.', tipUz: '“çarşıyı” sözündəki “ı” səsləri eyni qalınlıqda oxunur.' },
      { uz: 'Bu səyahəti doğrudan çox bəyəndim, möhtəşəm idi.', tipUz: '“beğendim” sözündə “ğ” əvvəlki “e” səsini uzadır.' },
    ],
    roleplaySpeaker: 'Murat',
    roleplayPromptUz: 'Keçən həftə sonu hara getdin, necə keçdi?',
    suggestedReplies: [
      'Bursaya getdim. Tarixi yerləri gəzdim və çox bəyəndim.',
      'Dostlarımla piknikə getdik, hava çox gözəl idi.',
    ],
  },
  'a2-02': {
    titleUz: 'Gələcək planlarınız haqqında',
    scenarioUz: 'Gələn il planlarınızı gələcək zaman (-acak/-ecek) ilə inamlı tonla deyin.',
    phrases: [
      { uz: 'Gələn il türk dilimi daha yaxşı inkişaf etdirəcəyəm.', tipUz: 'Canlı danışıqda “geliştireceğim” axıcı şəkildə “geliştireceim” kimi eşidilir.' },
      { uz: 'Həftədə üç gün müntəzəm idman edəcəyəm.', tipUz: '“yapacağım”da “ğ” yumşaq oxunur, keçid axıcı olur.' },
      { uz: 'Yay tətilində yeni bir ölkə görmək istəyirəm.', tipUz: '“ülke”dəki “ü” səsini yumşaq deyin.' },
    ],
    roleplaySpeaker: 'Leyla',
    roleplayPromptUz: 'Yeni ildə ən böyük hədəfin nə olacaq?',
    suggestedReplies: [
      'Türk dilində səlis danışacağam və yeni kitablar oxuyacağam.',
      'Daha müntəzəm idman edəcəyəm və sağlamlığıma diqqət edəcəyəm.',
    ],
  },
  'a2-03': {
    titleUz: 'Kafedə sifariş verin',
    scenarioUz: 'İstanbuldakı şirin kafedə ofisianta nəzakətlə sifariş verin.',
    phrases: [
      { uz: 'Salam, menyuya baxa bilərəmmi, zəhmət olmasa?', tipUz: '“görebilir miyim” birləşməsini tək tonla axıcı deyin.' },
      { uz: 'Orta şəkərli bir türk qəhvəsi ala bilərəmmi?', tipUz: '“şekerli” sözündə vurğu son hecadadır.' },
      { uz: 'Təşəkkür edirəm, hesabı kartla ödəyə bilərəmmi?', tipUz: '“ödeyebilir” sözünü tələsmədən, aydın hecalarla deyin.' },
    ],
    roleplaySpeaker: 'Kerem (Ofisiant)',
    roleplayPromptUz: 'Xoş gəlmisiniz! İçki olaraq nə seçirsiniz?',
    suggestedReplies: [
      'Bir stəkan çay və bir dilim tort ala bilərəmmi, zəhmət olmasa?',
      'Orta şəkərli türk qəhvəsi və bir şüşə su istəyirəm.',
    ],
  },
  'a2-04': {
    titleUz: 'Ad gününə dəvət edin',
    scenarioUz: 'Dostunuza zəng edib sürpriz ad günü məclisinə dəvət edin.',
    phrases: [
      { uz: 'Şənbə axşamı Elif üçün sürpriz məclis təşkil edirik.', tipUz: '“sürpriz” sözünü “sür-priz” şəklində aydın tələffüz edin.' },
      { uz: 'Sən də qatıla bilsən, hamımız çox sevinərik.', tipUz: '“katılabilirsen” sözündə vurğu “-li-” hissəsindən əvvəldir.' },
      { uz: 'Saat yeddidə bizim evdə görüşürük, əsla unutma!', tipUz: '“sakın unutma!” ifadəsini səmimi və şən tonla deyin.' },
    ],
    roleplaySpeaker: 'Ece',
    roleplayPromptUz: 'Şənbə axşamı məclis saat neçədə başlayır, mən nə gətirim?',
    suggestedReplies: [
      'Saat yeddidə başlayır. Heç nə gətirməyə ehtiyac yoxdur, gəlməyin kifayətdir!',
      'Axşam yeddidə görüşürük, kiçik bir gül ala bilərsən.',
    ],
  },
  'a2-05': {
    titleUz: 'Müqayisə aparın',
    scenarioUz: 'Şəhərdaxili nəqliyyatı və ya həyat tərzini “daha / en” ilə müqayisə edin.',
    phrases: [
      { uz: 'Qısa məsafələrdə velosiped avtomobildən daha sağlamdır.', tipUz: '“sağlıklı”dakı “ğ” əvvəlki “a”nı uzadır, “ı” isə qalın oxunur.' },
      { uz: 'Metro tıxac saatlarında ən sürətli nəqliyyat vasitəsidir.', tipUz: '“en hızlı” ifadəsində vurğunu “en” sözünə verin.' },
      { uz: 'Yağışlı günlərdə avtobus daha rahat olur.', tipUz: '“yağmurlu” sözünü “yaa-mur-lu” kimi yumşaq deyin.' },
    ],
    roleplaySpeaker: 'Okan',
    roleplayPromptUz: 'Səncə şəhərdə velosiped, yoxsa avtomobil daha yaxşıdır?',
    suggestedReplies: [
      'Məncə velosiped daha sağlam və daha qənaətcildir.',
      'Uzaq yollar üçün avtomobil daha rahatdır, amma qısa yolda velosiped ən yaxşısıdır.',
    ],
  },
  'a2-06': {
    titleUz: 'Ətraf mühit barədə tövsiyə verin',
    scenarioUz: 'Təbiəti qorumaq üçün “-malı/-meli” vaciblik şəkli ilə çağırış edin.',
    phrases: [
      { uz: 'Ətraf mühitimizi təmiz saxlamalı və zibil atmamalıyıq.', tipUz: '“atmamalıyız” sözündə inkar vurğusu “at” hecasındadır.' },
      { uz: 'Evdə su və elektrik enerjisinə qənaət etməliyik.', tipUz: '“tasarrufu” sözündə qoşa “r” səsini aydın deyin.' },
      { uz: 'Həftə sonu parkda birlikdə fidan əkməliyik.', tipUz: '“dikmeliyiz” sözünü canlı və ruhlandırıcı deyin.' },
    ],
    roleplaySpeaker: 'Merve',
    roleplayPromptUz: 'Təbiəti qorumaq üçün gündəlik həyatda nələr etməliyik?',
    suggestedReplies: [
      'Təkrar emala diqqət etməli və suyu boş yerə xərcləməməliyik.',
      'Daha az plastik işlətməli və ağac əkməliyik.',
    ],
  },
  'a2-07': {
    titleUz: 'Aptekdə məsləhət istəyin',
    scenarioUz: 'Həkim və ya əczaçıya şikayətinizi sadə cümlələrlə izah edin.',
    phrases: [
      { uz: 'İki gündür başım və boğazım ağrıyır.', tipUz: '“boğazım” və “ağrıyor” sözlərində “ğ” əvvəlki saiti uzadır.' },
      { uz: 'Bu dərmanı yeməkdən əvvəl, yoxsa sonra qəbul etməliyəm?', tipUz: 'Sual vurğusunu “önce mi” və “sonra mı” üzərinə bərabər bölün.' },
      { uz: 'Köməyiniz üçün çox təşəkkür edirəm, xoş günlər.', tipUz: '“teşekkür ederim” birləşməsini axıcı və sakit deyin.' },
    ],
    roleplaySpeaker: 'Selçuk (Əczaçı)',
    roleplayPromptUz: 'Keçmiş olsun! Şikayətiniz nədir, hərarətiniz varmı?',
    suggestedReplies: [
      'Boğazım ağrıyır və bir az öskürəyim var, amma hərarətim yoxdur.',
      'Başım ağrıyır, uyğun bir dərman tövsiyə edə bilərsinizmi?',
    ],
  },
  'a2-08': {
    titleUz: 'Səhər vərdişlərinizi deyin',
    scenarioUz: 'Geniş zaman (-r/-ar/-er) ilə adi səhər rejiminizi danışın.',
    phrases: [
      { uz: 'Adətən saat altıda oyanıram və su içirəm.', tipUz: '“genellikle” sözündə qoşa “l” aydın eşidilir.' },
      { uz: 'Səhər yeməyindən əvvəl on dəqiqə idman edirəm.', tipUz: '“kahvaltıdan” sözünü “kah-val-tı-dan” kimi aydın deyin.' },
      { uz: 'Müntəzəm yuxu sayəsində gün boyu gümrah qalıram.', tipUz: '“sayesinde” sözündə vurğu “-sin-” hecasından əvvəl gəlir.' },
    ],
    roleplaySpeaker: 'Sinem',
    roleplayPromptUz: 'Sənin səhər rejimin necədir? Adətən neçədə qalxırsan?',
    suggestedReplies: [
      'Saat altıda oyanıram, bir az gəzirəm və kitab oxuyuram.',
      'Yeddidə qalxıram, səhər yeməyi yeyirəm və dərhal işə gedirəm.',
    ],
  },
  'a2-09': {
    titleUz: 'Oteldə otaq rezervasiya edin',
    scenarioUz: 'Resepsion əməkdaşı ilə otaq növü və səhər yeməyi haqqında danışın.',
    phrases: [
      { uz: 'İki nəfər üçün üç gecəlik rezervasiya etdirmək istəyirəm.', tipUz: '“rezervasyon” sözündə vurğu son hecadadır.' },
      { uz: 'Səhər yeməyi qiymətə daxildirmi, saat neçədə başlayır?', tipUz: '“dahil mi” ifadəsindəki “h” səsini yumşaq deyin.' },
      { uz: 'Dəniz mənzərəli sakit bir otaq xahiş edə bilərəmmi?', tipUz: '“manzaralı” sözündəki “ı” saitini qalın tələffüz edin.' },
    ],
    roleplaySpeaker: 'Hakan (Resepsion)',
    roleplayPromptUz: 'Xoş gəlmisiniz! Neçə gecə qalacaqsınız?',
    suggestedReplies: [
      'Üç gecə qalacağıq. Səhər yeməyi daxildirmi?',
      'İki gecə üçün sakit bir otaq istəyirəm, zəhmət olmasa.',
    ],
  },
  'a2-10': {
    titleUz: 'Klubda özünüzü təqdim edin',
    scenarioUz: 'Fotoqrafiya və ya dil klubunun ilk görüşündə maraqlarınızı danışın.',
    phrases: [
      { uz: 'Uzun müddətdir təbiət şəkilləri çəkməyə maraq göstərirəm.', tipUz: '“fotoğrafları” sözündəki “ğ” yumşaq oxunub “o”nu uzadır.' },
      { uz: 'Klubun həftə sonu tədbirlərinə qatılmaq istəyirəm.', tipUz: '“etkinliklerine” sözünü tələsmədən hecalayaraq deyin.' },
      { uz: 'Yeni bacarıqlar öyrənmək üçün çox həyəcanlıyam.', tipUz: '“heyecanlıyım”dakı “c” səsini aydın çıxarın.' },
    ],
    roleplaySpeaker: 'Selin',
    roleplayPromptUz: 'Klubumuza xoş gəlmisən! Ən çox hansı növ fotoları sevirsən?',
    suggestedReplies: [
      'Ən çox təbiət və qədim şəhər mənzərələrini çəkməyi sevirəm.',
      'İnsan portretlərini və gün batımı fotolarını çox bəyənirəm.',
    ],
  },
  'b1-01': {
    titleUz: 'Vaxtın idarə edilməsi üzrə tövsiyə verin',
    scenarioUz: 'İş və dərsə çatdıra bilməyən dostunuza şifahi tövsiyə verin.',
    phrases: [
      { uz: 'Əvvəlcə ən vacib işləri müəyyənləşdirib plan qurmalısan.', tipUz: '“öncelikle” sözündəki “ö” yumru və aydın çıxsın.' },
      { uz: 'Qısa fasilələr vermək diqqəti və səmərəliliyi artırır.', tipUz: '“verimliliği” sözündə son “ğ” əvvəlki “i”ni yüngül uzadır.' },
      { uz: 'Günün sonunda gördüklərini nəzərdən keçirmək çox faydalıdır.', tipUz: '“gözden geçirmek” ifadəsini təbii şəkildə fasiləsiz deyin.' },
    ],
    roleplaySpeaker: 'Tarık',
    roleplayPromptUz: 'Heç nəyə çatdıra bilmirəm, vaxtımı necə daha yaxşı planlaya bilərəm?',
    suggestedReplies: [
      'Hər səhər qısa siyahı tut və ən vacib işdən başla.',
      'İşləyərkən telefonunu uzaq tut və hər 45 dəqiqədən bir fasilə ver.',
    ],
  },
  'b1-02': {
    titleUz: 'Xəyalınızdakı şəhərdən danışın',
    scenarioUz: 'Şərt şəkli (-sa/-se) vasitəsilə şəhərinizi necə yaxşılaşdıracağınızı izah edin.',
    phrases: [
      { uz: 'Şəhərimizdə daha çox park olsaydı, hava çox təmiz olardı.', tipUz: '“olsaydı” sözündən sonra qısa nəfəs fasiləsi edin.' },
      { uz: 'Velosiped yolları genişlənsə, tıxac problemi xeyli azalardı.', tipUz: '“büyük ölçüde” ifadəsini aydın və ölçülü deyin.' },
      { uz: 'Kaş hər məhəllədə pulsuz kitabxana açılsa.', tipUz: '“keşke” sözündə arzu tonunu bir az daha ifadəli verin.' },
    ],
    roleplaySpeaker: 'Nazlı',
    roleplayPromptUz: 'Şəhərində tək bir şeyi dəyişmək şansın olsaydı, nəyi dəyişərdin?',
    suggestedReplies: [
      'Daha çox yaşıl sahə və təhlükəsiz velosiped yolu yaradardım.',
      'İctimai nəqliyyatı gücləndirib şəhər mərkəzindəki tıxacı azaldardım.',
    ],
  },
  'b1-03': {
    titleUz: 'Bir yaxşılıq hekayəsi danışın',
    scenarioUz: 'Gördüyünüz və ya eşitdiyiniz səmimi bir hadisəni nəqli keçmiş zaman (-mış) ilə danışın.',
    phrases: [
      { uz: 'Yağışlı bir axşamda gənc tələbə yaşlı adama kömək edibmiş.', tipUz: '“-miş” nəql tonunda cümlənin sonunu sakit bitirin.' },
      { uz: 'O hadisədən sonra hamının üzündə isti bir təbəssüm yarandı.', tipUz: '“gülümseme” sözünü axıcı və yumşaq deyin.' },
      { uz: 'Kiçik bir yaxşılıq belə insanın həyatını gözəlləşdirə bilər.', tipUz: '“güzelleştirebilir” sözünü ritmik hecalayaraq oxuyun.' },
    ],
    roleplaySpeaker: 'Yusuf',
    roleplayPromptUz: 'Yaxınlarda səni sevindirən kiçik bir yaxşılıq gördünmü?',
    suggestedReplies: [
      'Bəli, avtobusda bir gənc yaşlı xalaya dərhal yer verdi.',
      'Bir kafe işçisi yağışda qalan birinə çətirini müvəqqəti verdi.',
    ],
  },
  'b1-04': {
    titleUz: 'Səyahət xatirənizi bölüşün',
    scenarioUz: 'Gəmi, qatar və ya dağ səfərinizdən canlı və təsirli danışın.',
    phrases: [
      { uz: 'Gəmi ilə Boğazı keçmək mənim üçün unudulmaz təcrübə idi.', tipUz: '“Boğaz’ı” sözünü yumşaq “ğ” ilə axıcı oxuyun.' },
      { uz: 'Gün batanda şəhərin işıqları suda əks olunurdu.', tipUz: '“yansıyordu” sözündə vurğu “-sı-” hecasındadır.' },
      { uz: 'Bu dinc səyahət bütün yorğunluğumu apardı.', tipUz: '“yorgunluğumu”da “ğ” saiti uzadıb yumşaldır.' },
    ],
    roleplaySpeaker: 'Derya',
    roleplayPromptUz: 'Ən unudulmaz səyahətin hansı idi? Niyə bu qədər sevdin?',
    suggestedReplies: [
      'Gəmi səyahəti idi, çünki dəniz mənzərəsi və çay möhtəşəm idi.',
      'Dağlara etdiyimiz qatar səyahəti çox sakit və xoş idi.',
    ],
  },
  'b1-05': {
    titleUz: 'Onlayn və əyani təhsili müzakirə edin',
    scenarioUz: 'İki təhsil üsulunun müsbət və mənfi cəhətlərini tarazlı izah edin.',
    phrases: [
      { uz: 'Məsafədən təhsil vaxt qazandırır və böyük çeviklik verir.', tipUz: '“sağlıyor”dakı “ğ” yüngül oxunur.' },
      { uz: 'Lakin əyani ünsiyyətdə sinfin enerjisi daha güclü olur.', tipUz: '“ancak” sözündən sonra qısa fasilə edin.' },
      { uz: 'Məncə ən yaxşı həll iki üsulu tarazlı şəkildə birləşdirməkdir.', tipUz: '“birleştirmektir” sözünü tələsmədən aydın deyin.' },
    ],
    roleplaySpeaker: 'Kaan',
    roleplayPromptUz: 'Sənin üçün məsafədən təhsil, yoxsa sinifdə təhsil daha səmərəlidir?',
    suggestedReplies: [
      'Məncə hibrid sistem ən yaxşısıdır; həm çevik, həm də ünsiyyətlidir.',
      'Əyani dərsə üstünlük verirəm, çünki diqqətim daha yaxşı toplanır.',
    ],
  },
  'b1-06': {
    titleUz: 'İş müsahibəsində özünüzü təqdim edin',
    scenarioUz: 'İş və ya təcrübə müsahibəsində təcrübənizi və güclü tərəflərinizi inamla izah edin.',
    phrases: [
      { uz: 'Komanda işinə uyğun və məsuliyyətli bir insanam.', tipUz: '“sorumluluk” sözündə son “k” aydın tələffüz edilsin.' },
      { uz: 'Əvvəlki təcrübəmdə ünsiyyət bacarıqlarımı əhəmiyyətli dərəcədə inkişaf etdirdim.', tipUz: '“geliştirdim” sözündə qətiyyətli və sakit ton saxlayın.' },
      { uz: 'Yeni vəzifələr götürmək və öyrənməyə davam etmək istəyirəm.', tipUz: '“üstlenmek” sözünü aydın hecalarla deyin.' },
    ],
    roleplaySpeaker: 'Aylin (HR mütəxəssisi)',
    roleplayPromptUz: 'Bizə özünüzdən və ən güclü xüsusiyyətinizdən qısaca danışa bilərsinizmi?',
    suggestedReplies: [
      'İntizamlıyam, tez öyrənirəm və komanda daxilində ahəngdar işləyirəm.',
      'Məsuliyyət götürməkdən çəkinmirəm və vaxtımı yaxşı planlayıram.',
    ],
  },
  'b1-07': {
    titleUz: 'Səfərqabağı plan qurun',
    scenarioUz: 'Səyahətə çıxacaq dostunuzla sənədlər və hazırlıq haqqında danışın.',
    phrases: [
      { uz: 'Yola çıxmazdan əvvəl pasport və biletini mütləq yoxla.', tipUz: '“kontrol” sözündə vurğu son hecadadır.' },
      { uz: 'Hava şəraitinə uyğun rahat ayaqqabı və geyim götürməyini tövsiyə edirəm.', tipUz: '“öneririm” sözünü isti, dostcasına tonla deyin.' },
      { uz: 'Vacib əşyalarını əl çantanda saxlasan, daha təhlükəsiz olar.', tipUz: '“güvende” sözünü sakit və inamlı tələffüz edin.' },
    ],
    roleplaySpeaker: 'Onur',
    roleplayPromptUz: 'İlk dəfə xaricə çıxıram, özümlə mütləq nə götürməliyəm?',
    suggestedReplies: [
      'Pasport, səyahət sığortası və şarj cihazını əl çantana qoy.',
      'Sənədlərini yoxla və hava şəraitinə uyğun geyimlər seç.',
    ],
  },
  'b1-08': {
    titleUz: 'Sükut və istirahət haqqında',
    scenarioUz: 'Feli bağlamalar (-arak/-erek) ilə stresdən azad olma üsullarınızı izah edin.',
    phrases: [
      { uz: 'Axşamlar telefonumu söndürərək bir az sakitcə dincəlirəm.', tipUz: '“kapatarak” sözünü bir nəfəsdə axıcı oxuyun.' },
      { uz: 'Dərin nəfəs alaraq zehnimi sakitləşdirməyə çalışıram.', tipUz: '“sakinleştirmeye” sözündə hecaları aydın ayırın.' },
      { uz: 'Səs-küydən uzaqlaşmaq insana təzə enerji verir.', tipUz: '“gürültüden”dəki “ü” səslərini yumrulayaraq deyin.' },
    ],
    roleplaySpeaker: 'Gizem',
    roleplayPromptUz: 'Gərgin bir günün sonunda necə dincəlirsən?',
    suggestedReplies: [
      'Sakit bir guşədə çay içib kitab oxuyaraq dincəlirəm.',
      'Telefonumu kənara qoyub açıq havada qısa gəzinti edirəm.',
    ],
  },
  'b1-09': {
    titleUz: 'Dəyərli bir xatirənizi danışın',
    scenarioUz: 'Uşaqlığınıza aid köhnə bir əşyadan və ya ailə xatirəsindən səmimiyyətlə danışın.',
    phrases: [
      { uz: 'Babamın köhnə radiosunu görəndə uşaqlığımı xatırlayıram.', tipUz: '“hatırlıyorum” sözünü “ha-tır-lı-yo-rum” kimi axıcı deyin.' },
      { uz: 'Axşamlar ailəliklə oturub isti hekayələr dinləyərdik.', tipUz: '“hikâyeler” sözündəki “â” yüngül uzadılaraq yumşaq oxunur.' },
      { uz: 'Bu kiçik xatirə mənim üçün hələ də çox dəyərlidir.', tipUz: '“hâlâ” sözündəki uzun saitlərə diqqət edin.' },
    ],
    roleplaySpeaker: 'Selma',
    roleplayPromptUz: 'Uşaqlığından saxladığın xüsusi bir əşya və ya xatirə varmı?',
    suggestedReplies: [
      'Bəli, babamın köhnə bir kitabı var, onu çox sevirəm.',
      'Ailə fotoalbomumuz mənim üçün ən dəyərli xatirədir.',
    ],
  },
  'b1-10': {
    titleUz: 'Qonaqpərvərlik haqqında düşüncəniz',
    scenarioUz: 'Özbək və türk mədəniyyətlərindəki ortaq dəyərlərdən inamla danışın.',
    phrases: [
      { uz: 'Qonaqpərvərlik mədəniyyətimizin ən gözəl ortaq dəyəridir.', tipUz: '“misafirperverlik” sözünü sakit və aydın tələffüz edin.' },
      { uz: 'Evə gələn qonaq daim gülərüzlə və ehtiramla qarşılanır.', tipUz: '“karşılanır” sözündə vurğu son hecadadır.' },
      { uz: 'Təzə çay süfrəsindəki söhbətlər dostluğu möhkəmləndirir.', tipUz: '“güçlendirir”dəki “ü” və “ç” səslərini aydın çıxarın.' },
    ],
    roleplaySpeaker: 'Ahmet',
    roleplayPromptUz: 'Türk və özbək mədəniyyətlərində ən sevdiyin ortaq ənənə hansıdır?',
    suggestedReplies: [
      'Qonaqpərvərlik və çay süfrəsində isti söhbət etməyi çox sevirəm.',
      'Böyüklərə hörmət və zəngin süfrə ənənəsi məncə çox dəyərlidir.',
    ],
  },
  'b2-01': {
    titleUz: 'Rəsmi xəbər çatdırma (Məchul növ)',
    scenarioUz: 'Tarixi bir binanın və ya mədəniyyət mərkəzinin açılışını diktor tonunda aydın və rəsmi çatdırın.',
    phrases: [
      { uz: 'Tarixi karvansara üçillik bərpadan sonra yenidən açıldı.', tipUz: '“restorasyonun” sözünü axıcı və rəsmi tonla tələffüz edin.' },
      { uz: 'Layihə mədəniyyət nazirliyi və universitet tərəfindən birgə icra edildi.', tipUz: '“ortaklaşa yürütüldü” hissəsində “ü” səslərini bərabər yumşaqlıqda deyin.' },
      { uz: 'Binanın yuxarı mərtəbələri tədqiqat kitabxanası kimi istifadə olunacaq.', tipUz: '“kullanılacak” sözündə qoşa “l” aydın eşidilsin.' },
    ],
    roleplaySpeaker: 'Hakan (Müxbir)',
    roleplayPromptUz: 'Bərpa işləri necə aparıldı və bina necə istifadə olunacaq?',
    suggestedReplies: [
      'İşlər mütəxəssis komandalar tərəfindən aparıldı; bina artıq kitabxana kimi istifadə olunacaq.',
      'Divarlar diqqətlə təmir edildi və hər həftə pulsuz görüşlər keçiriləcək.',
    ],
  },
  'b2-02': {
    titleUz: 'Tədbir təşkilatçısı kimi hesabat verin',
    scenarioUz: 'İcbar növ felləri ilə konfrans hazırlıqlarını rəhbərinizə şifahi olaraq çatdırın.',
    phrases: [
      { uz: 'Texniki heyətə zalın səs və görüntü sistemlərini yoxlatdırdıq.', tipUz: '“ettirdik” sözündə qoşa “t” səsini aydın ayırın.' },
      { uz: 'Natiqlərin otel rezervasiyalarını köməkçimizə etdirdik.', tipUz: '“rezervasyonlarını” sözünü tələsmədən ritmik deyin.' },
      { uz: 'Tədbirin sonunda iştirakçılara qısa sorğu doldurtduracağıq.', tipUz: '“doldurtacağız” sözündə “ğ” yumşaq oxunur.' },
    ],
    roleplaySpeaker: 'Murat (Direktor)',
    roleplayPromptUz: 'Konfransdan əvvəl dəvətnamələr və texniki yoxlamalar hazırdırmı?',
    suggestedReplies: [
      'Bəli, dəvətnamələri dizayn qrupuna hazırlatdıq, səs sistemini də yoxlatdırdıq.',
      'Bütün hazırlıqlar tamamlandı; tərcüməçilərlə də razılaşma bağlandı.',
    ],
  },
  'b2-03': {
    titleUz: 'Mətbuat açıqlamasını çatdırın',
    scenarioUz: 'Vacib bir xəbəri vasitəli nitqlə (-dığını belirtti / -acağını açıkladı) ötürün.',
    phrases: [
      { uz: 'Mer yay aylarına qədər elektrikli avtobusların işə düşəcəyini elan etdi.', tipUz: '“başlayacağını” sözünü bir nəfəsdə axıcı oxuyun.' },
      { uz: 'Büdcənin böyük hissəsinin qrantlardan qarşılanacağını qeyd etdi.', tipUz: '“karşılanacağını” sözündə “ş” və “ğ” səslərinə diqqət edin.' },
      { uz: 'Vətəndaşların təkliflərini onlayn platformadan bölüşə biləcəyini xatırlatdı.', tipUz: '“çevrim içi” ifadəsini aydın vurğu ilə deyin.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'İclasda şəhər meri tıxac problemi barədə nə dedi?',
    suggestedReplies: [
      'Velosiped yollarının genişləndiriləcəyini və ağıllı işıqforların quraşdırılacağını dedi.',
      'Yeni elektrikli avtobus xətlərinin açılacağını qeyd etdi.',
    ],
  },
  'b2-04': {
    titleUz: 'Qarşıt dəlillərlə fikir bildirin',
    scenarioUz: 'Ətraf mühit və şəhər həyatı barədə “rağmen / hâlde” bağlayıcıları ilə axıcı danışın.',
    phrases: [
      { uz: 'Əhali sürətlə artsa da, yaşıl sahələri qorumalıyıq.', tipUz: '“rağmen” sözündə “ğ” əvvəlki “a”nı uzadır.' },
      { uz: 'İctimai nəqliyyat inkişaf etsə də, bir çox insan şəxsi avtomobil işlədir.', tipUz: '“hâlde” sözündəki “â” yüngül uzadılaraq oxunur.' },
      { uz: 'Yüksək xərclərə baxmayaraq təmiz enerji uzunmüddətli perspektivdə qazandırır.', tipUz: '“karşın” və “kazandırır” sözlərini qətiyyətli tonla deyin.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Səncə şəhərlərdə təkrar emal vərdişi niyə yavaş inkişaf edir?',
    suggestedReplies: [
      'İnfrastruktur qurulsa da, ictimai şüur hələ yetərli deyil.',
      'İnsanlar əhəmiyyətini bilsələr də, gündəlik vərdişlərini dəyişməkdə çətinlik çəkirlər.',
    ],
  },
  'b2-05': {
    titleUz: 'Akademik təqdimat edin',
    scenarioUz: 'Kiçik bir tədqiqatın nəticələrini dinləyicilərə axıcı və inamlı təqdim edin.',
    phrases: [
      { uz: 'Bu tədqiqatda iki fərqli öyrənmə üsulunu müqayisə etdik.', tipUz: '“karşılaştırdık” sözündə vurğunu tarazlı saxlayın.' },
      { uz: 'Əldə olunan məlumatlar əllə qeyd götürməyin yaddaşı gücləndirdiyini göstərdi.', tipUz: '“güçlendirdiğini” sözünü ritmik və axıcı tələffüz edin.' },
      { uz: 'Nəticə etibarilə hər iki üsuldan tarazlı istifadə etməyinizi tövsiyə edirik.', tipUz: '“sonuç olarak”dan sonra qısa nəfəs fasiləsi edin.' },
    ],
    roleplaySpeaker: 'Professor Kaan',
    roleplayPromptUz: 'Tədqiqatınızdan çıxardığınız ən əsas nəticə nədir?',
    suggestedReplies: [
      'Məlumatın ümumiləşdirilərək yazılması anlayışların daha qalıcı olmasını təmin edir.',
      'Klassik qeyd götürmə ilə rəqəmsal təkrarı birlikdə tətbiq etmək ən yüksək səmərə verir.',
    ],
  },
  'b2-06': {
    titleUz: 'Fərziyyəli şərtlə təcrübəni təhlil edin',
    scenarioUz: '“Əgər ... etsəydim” quruluşu ilə keçmişdəki bir qərarı təhlil edin.',
    phrases: [
      { uz: 'Bazar araşdırmasını daha diqqətli aparsaydıq, lazımsız xərc etməzdik.', tipUz: '“yapsaydık” ilə “yapmazdık” arasında məntiqi fasilə verin.' },
      { uz: 'Erkən mərhələdə məsləhətçi ilə işləsəydim, proses daha sürətli gedərdi.', tipUz: '“danışmanla” sözündəki “ş” və “n” səslərini aydın deyin.' },
      { uz: 'Hər yanlış qərar mənə gələcək üçün dəyərli təcrübə qazandırdı.', tipUz: '“kazandırdı” sözünü inamlı və sakit tonla bitirin.' },
    ],
    roleplaySpeaker: 'Kerem',
    roleplayPromptUz: 'İlk layihənizə bu gün yenidən başlasaydınız, nəyi fərqli edərdiniz?',
    suggestedReplies: [
      'Daha kiçik addımla başlayıb ideyamı əvvəlcə sahədə sınayardım.',
      'Təcrübəli mentor tapıb büdcəmi daha diqqətli planlayardım.',
    ],
  },
  'b2-07': {
    titleUz: 'Rəsmi əməkdaşlıq danışıqları',
    scenarioUz: 'Xarici tərəfdaşla telefon və ya onlayn görüşdə təklif irəli sürün.',
    phrases: [
      { uz: 'Qurumunuzla qarşıdakı dövrdə ortaq layihə həyata keçirmək arzusundayıq.', tipUz: '“arzu ediyoruz” ifadəsini nəzakətli və ölçülü tonla deyin.' },
      { uz: 'Tədbir çərçivəsində qurumunuza xüsusi təqdimat stendi ayrılacaqdır.', tipUz: '“tahsis edilecektir” rəsmi birləşməsini açıq tələffüz edin.' },
      { uz: 'Uyğun olduğunuz tarixdə təfərrüatları dəyərləndirməkdən məmnunluq duyarıq.', tipUz: '“memnuniyet” sözünü yumşaq və rəsmi tonla deyin.' },
    ],
    roleplaySpeaker: 'Elif Hanım (Tərəfdaş)',
    roleplayPromptUz: 'Təklifiniz maraqlı görünür. Layihə proqramını nə vaxt paylaşa bilərsiniz?',
    suggestedReplies: [
      'Ətraflı proqramı və büdcə planını bu gün e-poçtla göndərə bilərik.',
      'Həftə ərzində sizə çatdırıb ardınca onlayn görüş planlayaq.',
    ],
  },
  'b2-08': {
    titleUz: 'Komanda iclasında fikir mübadiləsi',
    scenarioUz: 'Həmkarlarınızla konstruktiv ünsiyyət və əməkdaşlıq barədə danışın.',
    phrases: [
      { uz: 'Müntəzəm iclaslarda fikir mübadiləsi aparmaq həlləri sürətləndirir.', tipUz: '“alışverişinde” sözündə “ş” səslərini bərabər aydınlıqda deyin.' },
      { uz: 'Komanda üzvlərinin bir-birinə güvənməsi layihənin əsas dayağıdır.', tipUz: '“güvenmesi” sözündə “ü” yumşaq tələffüz edilir.' },
      { uz: 'Konstruktiv tənqidlər hamımızın daha yaxşı nəticə almasını təmin edir.', tipUz: '“yapıcı”dakı “ı” səsini qalın və aydın deyin.' },
    ],
    roleplaySpeaker: 'Caner',
    roleplayPromptUz: 'Komanda daxilindəki ünsiyyət problemlərini necə həll edə bilərik?',
    suggestedReplies: [
      'Həftəlik qısa iclaslar keçirib hər kəsin fikrini diqqətlə dinləməliyik.',
      'Məsuliyyətləri açıq paylaşsaq, anlaşılmazlıqlar xeyli azalar.',
    ],
  },
  'b2-09': {
    titleUz: 'Rəqəmsal media barədə məlumatlandırın',
    scenarioUz: 'Gənclərə etibarlı mənbələri yoxlamağı və şüurlu istehlakı izah edin.',
    phrases: [
      { uz: 'Hər hansı xəbəri paylaşmazdan əvvəl etibarlı mənbələrdən təsdiqləməliyik.', tipUz: '“teyit” sözünü aydın iki hecada “te-yit” kimi deyin.' },
      { uz: 'Aldadıcı paylaşımlar cəmiyyətin etimadını ciddi zədələyə bilər.', tipUz: '“zedeleyebilir” sözünü tələsmədən axıcı tələffüz edin.' },
      { uz: 'Davamlı gələcək üçün şüurlu istehlak vərdişi qazanmalıyıq.', tipUz: '“sürdürülebilir” sözündəki üç “ü” səsini də yumrulayaraq deyin.' },
    ],
    roleplaySpeaker: 'Buse',
    roleplayPromptUz: 'Sosial mediadakı yanlış məlumatların qarşısını necə ala bilərik?',
    suggestedReplies: [
      'Təkcə başlığa deyil, mənbəyə də baxıb elmi məlumatlara güvənməliyik.',
      'Əmin olmadığımız xəbərləri paylaşmamaq ən sadə və təsirli addımdır.',
    ],
  },
  'b2-10': {
    titleUz: 'Müzakirədə dəlil gətirin',
    scenarioUz: 'Əks fikrə sakit, hörmətli və məntiqli dəlillərlə cavab verin.',
    phrases: [
      { uz: 'Fikrinizə hörmət edirəm; lakin məlumatlar fərqli mənzərə göstərir.', tipUz: '“ancak” sözündə qısa vurğu və fasilə edin.' },
      { uz: 'Konkret nümunələr nitqin inandırma gücünü əhəmiyyətli dərəcədə artırır.', tipUz: '“ikna gücünü” ifadəsini ölçülü və qətiyyətli deyin.' },
      { uz: 'Əsl məqsədimiz rəqibi məğlub etmək deyil, ortaq həllə yaxınlaşmaqdır.', tipUz: '“yaklaşmaktır” sözünü inamlı tonla bitirin.' },
    ],
    roleplaySpeaker: 'Eren',
    roleplayPromptUz: 'Müzakirə zamanı qarşı tərəfin fikri ilə razılaşmadıqda necə reaksiya verirsən?',
    suggestedReplies: [
      'Sözünü kəsmədən dinləyir, ardınca məntiqli dəlillərlə öz fikrimi izah edirəm.',
      'Emosional reaksiya əvəzinə konkret nümunələr və hörmətli dil işlədirəm.',
    ],
  },
  'c1-01': {
    titleUz: 'Deyimlərlə canlı nitq',
    scenarioUz: 'Türk deyimlərini və atalar sözlərini təbii tonlama və fasilələrlə nitqinizdə işlədin.',
    phrases: [
      { uz: 'Tələsik verilən o qərar hamımıza dərs olub qulağımıza sırğa oldu.', tipUz: '“kulağımıza küpe oldu” ifadəsini bölmədən tək bütöv kimi deyin.' },
      { uz: 'Deyimlər və atalar sözləri bir xalqın əsrlik həyat təcrübəsini daşıyır.', tipUz: '“asırlık” sözündə “ı” səsini qalın və aydın deyin.' },
      { uz: 'Müntəzəm əməyin gücü “dama-dama göl olar” sözündə gizlidir.', tipUz: 'Atalar sözündən əvvəl qısa fasilə verərək onu önə çıxarın.' },
    ],
    roleplaySpeaker: 'Ayla Hoca',
    roleplayPromptUz: 'Gündəlik həyatda ən sevdiyin türk deyimi və ya atalar sözü hansıdır?',
    suggestedReplies: [
      'Ən sevdiyim söz “damlaya damlaya göl olur”; çünki səbrin dəyərini xatırladır.',
      '“Kulağına küpe olmak” deyimini çox sevirəm, təcrübənin önəmini gözəl ifadə edir.',
    ],
  },
  'c1-02': {
    titleUz: 'Ədəbi və təsirli oxu',
    scenarioUz: 'Şeir ritminə və səs tonuna diqqət edərək obrazlı cümlələri təsirli səsləndirin.',
    phrases: [
      { uz: 'Payızın solğun işığı köhnə küçənin daş divarlarına yavaşca toxunurdu.', tipUz: 'Tonlamanı sakit və yumşaq saxlayaraq “usulca” sözünü nəzakətlə deyin.' },
      { uz: 'Seçilən tək bir məcaz səhifələrlə izahdan daha güclü hiss oyadır.', tipUz: '“uyandırır” sözünü zərif və ölçülü bitirin.' },
      { uz: 'Əsl üslub ustalığı sadəliklə dərinlik arasındakı tarazlığı qorumaqdır.', tipUz: '“sadelik” və “derinlik” sözlərinə bərabər ritmik vurğu verin.' },
    ],
    roleplaySpeaker: 'Kemal',
    roleplayPromptUz: 'Səncə ədəbi mətni unudulmaz edən ən vacib xüsusiyyət nədir?',
    suggestedReplies: [
      'Süni bəzəkdən uzaq, dərin amma sadə dil və güclü obrazlardır.',
      'Oxucuya sözlər arasında öz xəyal dünyasını qurmaq imkanı açmasıdır.',
    ],
  },
  'c1-03': {
    titleUz: 'Akademik seminar çıxışı',
    scenarioUz: 'Yüksək səviyyəli bağlayıcılarla (“nitekim”, “ne var ki”, “dolayısıyla”) elmi fikrinizi təqdim edin.',
    phrases: [
      { uz: 'Doğrudan da, əldə edilən nəticələr ilkin fərziyyəmizi açıq təsdiqləyir.', tipUz: '“nitekim” sözündən sonra məntiqli fasilə edin.' },
      { uz: 'Lakin təkcə kəmiyyət məlumatları mürəkkəb prosesləri izah etməyə yetmir.', tipUz: '“niceliksel” sözünü tələsmədən aydın vurğu ilə deyin.' },
      { uz: 'Ona görə də fənlərarası yanaşma mənimsəmək qaçılmaz hala gəlib.', tipUz: '“kaçınılmaz” sözündəki “ı” səslərini eyni qalınlıqda deyin.' },
    ],
    roleplaySpeaker: 'Dos. Dr. Selim',
    roleplayPromptUz: 'Akademik məqalədə bağlayıcıların rolunu necə dəyərləndirirsiniz?',
    suggestedReplies: [
      'Arqumentlər arasında məntiqi körpü qurub mətnin inandırma gücünü artırırlar.',
      'Oxucunun fikrin istiqamətini asan izləməsini təmin edən memarlıq ünsürləridir.',
    ],
  },
  'c1-04': {
    titleUz: 'Obyektiv tənqidi rəy bildirin',
    scenarioUz: 'Bir əsər və ya ideya haqqında ədalətli, dəlilə əsaslanan şifahi dəyərləndirmə edin.',
    phrases: [
      { uz: 'Sağlam tənqid həm güclü tərəfləri, həm də çatışmazlıqları ədalətlə göstərir.', tipUz: '“hakkaniyetle” sözündə qoşa “k” aydın eşidilsin.' },
      { uz: 'Ön mühakimələrdən uzaqlaşmadan obyektiv qiymətə çatmaq mümkün deyil.', tipUz: '“sıyrılmadan” sözündəki “ı” səslərini axıcı deyin.' },
      { uz: 'Şişirdilmiş təriflər qədər əsassız ittihamlar da fikir müzakirəsini zəiflədir.', tipUz: 'Cümləni sakit və tarazlı tonla tamamlayın.' },
    ],
    roleplaySpeaker: 'Nihan',
    roleplayPromptUz: 'Konstruktiv tənqidi dağıdıcı tənqiddən ayıran əsas xətt nədir?',
    suggestedReplies: [
      'Konstruktiv tənqid şəxsə deyil əsərə yönəlir və konkret əsaslara söykənir.',
      'İnkişaf üçün yol göstərir; hazır hökm vermək əvəzinə düşünməyə dəvət edir.',
    ],
  },
  'c1-05': {
    titleUz: 'Diplomatik üslubda danışın',
    scenarioUz: 'Həssas danışıqlarda əsas prinsiplərdən geri çəkilmədən ölçülü və nəzakətli bəyanat verin.',
    phrases: [
      { uz: 'Qarşılıqlı hörmət çərçivəsində konstruktiv razılaşmaya gəlməyi arzulayırıq.', tipUz: '“temenni” sözündə qoşa “n” səsini yumşaq deyin.' },
      { uz: 'Əsas prinsiplərdən güzəştə getmədən çevik həllər tapmaq mümkündür.', tipUz: '“ödün vermeden” ifadəsini ölçülü və qətiyyətli tələffüz edin.' },
      { uz: 'Bu maddə tərəflər üçün aydın və məcburi xarakter daşıyır.', tipUz: '“bağlayıcı”dakı “ğ” əvvəlki “a”nı yüngül uzadır.' },
    ],
    roleplaySpeaker: 'Diplomat Murad bəy',
    roleplayPromptUz: 'Danışıqlarda həssas mövzuda qarşı tərəfi incitmədən necə etiraz edərsiniz?',
    suggestedReplies: [
      'Əvvəlcə ortaq nöqtələri vurğulayar, sonra tərəddüdlərimizi ölçülü dillə ifadə edərəm.',
      'Nəzakət qaydalarını qoruyub prinsiplərimizdən sapmadan alternativ təklif verərəm.',
    ],
  },
  'c1-06': {
    titleUz: 'Kürsüdə natiqlik məşqi',
    scenarioUz: 'Fasilə, vurğu və səs tonundan istifadə edərək dinləyiciləri ruhlandıran çıxış edin.',
    phrases: [
      { uz: 'Unudulmaz çıxışlar əzbərlənmiş cümlələrdən deyil, həqiqi səmimiyyətdən doğur.', tipUz: '“değil” sözündən sonra yarım saniyəlik strateji fasilə edin.' },
      { uz: 'Möhkəm məntiq zehni inandırır, doğru hekayə isə qəlbə toxunur.', tipUz: '“kalbe dokunur” ifadəsini daha isti və sakit tonla deyin.' },
      { uz: 'Strateji fasilələr vacib mesajların yaddaşda qalmasını təmin edir.', tipUz: '“bellekte” sözündə qoşa “l” aydın eşidilsin.' },
    ],
    roleplaySpeaker: 'Eda',
    roleplayPromptUz: 'İctimaiyyət qarşısında danışarkən həyəcanı idarə etmək üçün nə tövsiyə edirsən?',
    suggestedReplies: [
      'Dərin nəfəs alıb ilk cümləni yavaş və sakit demək çox kömək edir.',
      'Qüsursuz olmağa deyil, dinləyici ilə səmimi əlaqə qurmağa fokuslanıram.',
    ],
  },
  'c1-07': {
    titleUz: 'Müqayisəli dilçilik söhbəti',
    scenarioUz: 'Türk və özbək dillərinin yaxınlığı və “yalançı ekvivalentlər” üzrə ekspert kimi danışın.',
    phrases: [
      { uz: 'Türk və özbək dilləri iltisaqi quruluşları ilə ortaq mənşəyə malikdir.', tipUz: '“sondan eklemeli” ifadəsini aydın və elmi tonla deyin.' },
      { uz: 'Yalançı ekvivalent sözlər diqqət edilməsə köçürmə səhvlərinə yol aça bilər.', tipUz: '“eş değer” birləşməsində “ğ” yumşaq uzadılır.' },
      { uz: 'Müqayisəli yanaşma iki qardaş dilin incəliklərini daha aydın göstərir.', tipUz: '“görünür kılar” sözlərini qətiyyətli və axıcı deyin.' },
    ],
    roleplaySpeaker: 'Dr. Timur',
    roleplayPromptUz: 'Özbək tələbə türk dilini öyrənərkən ən çox nəyə diqqət etməlidir?',
    suggestedReplies: [
      'Oxşar görünən, lakin mənası fərqlənmiş yalançı ekvivalentlərə diqqət etməlidir.',
      'Səs ahəngini və təbii İstanbul türkcəsi vurğusunu bol dinləyərək möhkəmləndirməlidir.',
    ],
  },
  'c1-08': {
    titleUz: 'Liderlik və innovasiya müzakirəsi',
    scenarioUz: 'Müasir idarəetmə, etimad mühiti və innovasiya haqqında lider kimi fikir bildirin.',
    phrases: [
      { uz: 'Çevik liderlik əməkdaşlara təkcə tapşırıq deyil, etimad və müstəqillik də verir.', tipUz: '“özerklik” sözündəki “ö” və “k” səslərini aydın çıxarın.' },
      { uz: 'Yenilikçi sıçrayışlar səhvdən qorxulmayan komandalarda cücərir.', tipUz: '“çığır açan” ifadəsindəki “ğ” və “ı” səslərinə diqqət edin.' },
      { uz: 'Uzunmüddətli strategiyalar qısamüddətli qazancdan daha qalıcıdır.', tipUz: '“uzun soluklu” ifadəsini axıcı və vüqarlı deyin.' },
    ],
    roleplaySpeaker: 'Sarp (İnvestor)',
    roleplayPromptUz: 'İnnovativ bir komandanı idarə edərkən liderin ən böyük prioriteti nə olmalıdır?',
    suggestedReplies: [
      'Fikirlərin sərbəst paylaşıldığı psixoloji təhlükəsizlik mühiti yaratmaqdır.',
      'Qısamüddətli təzyiq əvəzinə komandaya aydın baxış və sınaq sahəsi verməkdir.',
    ],
  },
  'c1-09': {
    titleUz: 'Mədəni irs haqqında təqdimat',
    scenarioUz: 'İpək Yolu alimləri və ortaq fikir irsi haqqında qürurla və axıcılıqla danışın.',
    phrases: [
      { uz: 'Tarixi İpək Yolu ticarətlə yanaşı elm və sənətin də axdığı canlı körpü idi.', tipUz: '“İpek Yolu” və “köprüydü” sözlərini aydın və səmimi deyin.' },
      { uz: 'Səmərqənd, Buxara və Anadolu şəhərləri ortaq intellektual irs yaratdı.', tipUz: '“entelektüel” sözünü tələsmədən hecalayaraq deyin.' },
      { uz: 'Bu irsi yaşatmaq mədəniyyətlərarası anlaşmanı gücləndirən müasir məsuliyyətdir.', tipUz: '“sorumluluktur” sözünə qətiyyətli və vüqarlı yekun verin.' },
    ],
    roleplaySpeaker: 'Moderator',
    roleplayPromptUz: 'Ortaq fikir irsimiz bugünkü gənclərə necə ilham verə bilər?',
    suggestedReplies: [
      'Elmin sərhəd tanımadığını və əməkdaşlığın böyük əsərlər yaratdığını göstərir.',
      'Müxtəlif mədəniyyətlərə açıqlıq və ortaq dəyərlərə hörmət şüurunu gücləndirir.',
    ],
  },
  'c1-10': {
    titleUz: 'Final ustalıq çıxışı (A1–C1)',
    scenarioUz: 'Kursun sonunda dil yolçuluğunuzu yekunlaşdırın və gələcək hədəfinizi inamla elan edin.',
    phrases: [
      { uz: 'Sadə bir salamla başlayan bu yolçuluq mənə yepyeni pəncərə açdı.', tipUz: '“yepyeni” sözündəki gücləndirici vurğunu aydın verin.' },
      { uz: 'Artıq təkcə məlumat ötürmürəm, nüansları və mədəni incəlikləri də sezə bilirəm.', tipUz: '“nüansları” və “incelikleri” sözlərini aydın deyin.' },
      { uz: 'Dildə əsl ustalıq ömürboyu maraq və davamlılıqla davam edir.', tipUz: 'Son cümləni inamlı və təntənəli tonla tamamlayın.' },
    ],
    roleplaySpeaker: 'Akademiya Direktoru',
    roleplayPromptUz: 'C1 səviyyəsinə çatan biri kimi yeni başlayanlara tək bir nəsihət versəniz, nə deyərdiniz?',
    suggestedReplies: [
      'Səhv etməkdən qorxmadan hər gün kiçik də olsa müntəzəm danışıq məşqi edin.',
      'Dilə təkcə dərs kimi deyil, yeni mədəniyyət və dostluq körpüsü kimi baxın.',
    ],
  },
};
