import type { PRIMARY_SOURCES } from "./primarySources";
import type { SummarySlug } from "./summaryIndex";

interface SummaryLesson {
  opening: string;
  sections: { title: string; paragraphs: string[] }[];
  topicIds: string[];
  tables: { topicId: string; title: string }[];
  questionIds: string[];
  sources: (keyof typeof PRIMARY_SOURCES)[];
}

export const SUMMARY_LESSONS: Record<SummarySlug, SummaryLesson> = {
  "risk-ve-korunma": {
    opening: "Bir taş kesme tezgâhının çevresinde henüz kimse öksürmüyor. Makine yine de toz çıkarıyor. İş sağlığının başlangıç noktası tam burasıdır. Hastayı beklemeden, yapılan işin kimi, hangi yoldan etkileyebileceğini görebiliriz.",
    sections: [
      {
        title: "Tehlikeden riske",
        paragraphs: [
          "Taştaki kristal silika zarar verme potansiyeli taşır. Çalışanın tozu soluma olasılığı ve bunun sonucunda görebileceği zararın ağırlığı ise riski belirler. Aynı taşı kapalı sistemde kesen işçiyle tozu yüzüne doğru savrulan işçinin riski farklıdır. Tezgâhtan kopan bir parça kimseye değmeden geçerse bu bir ramak kala olaydır. Yaralanma olmadığında da kayıt, bir sonraki kazayı önleyecek bilgiyi taşır.",
        ],
      },
      {
        title: "Önlem hangi noktaya etki ediyor?",
        paragraphs: [
          "Tehlikeli işi ortadan kaldırmak en geniş korumayı sağlar. Bu mümkün değilse daha az tehlikeli madde veya yöntem seçilir. Kaynağı kapamak, tozu çıktığı yerde çekmek ve insanları tehlikeden fiziksel olarak ayırmak mühendislik önlemidir. Vardiyayı kısaltmak temas süresini azaltır. Maske yalnız doğru ürünü doğru biçimde kullanan kişiyi korur. Aynı soruda birkaç faydalı seçenek varsa önce kaynağa etki edeni aramak bu yüzden anlamlıdır.",
        ],
      },
      {
        title: "Kurul, temsilci ve ağır tehlike",
        paragraphs: [
          "6331 sayılı Kanun kamu ve özel işyerlerini kapsar. Çırak ve stajyerler de çalışan tanımındadır. Ev hizmetleri ve yanında çalışan olmadan kendi hesabına çalışan kişi kapsam dışında kalan örneklerdir. En az elli çalışanı olan ve altı aydan uzun süren sürekli işlerin yapıldığı işyerinde işveren kurul oluşturur. Çalışan temsilciliği ayrı bir görevdir. Kurulun bulunmadığı işyerinde de temsilci bulunabilir.",
          "Ciddi ve yakın tehlikeyle karşılaşan çalışan kurula, kurul yoksa işverene başvurabilir. Talebi yönünde karar verilirse gerekli tedbir alınana kadar çalışmaktan kaçınabilir ve ücreti korunur. Tehlike önlenemez hâle gelmişse çalışan başvuru sonucunu beklemeden tehlikeli bölgeyi terk edebilir. Yetkili makamın işin tamamını veya bir bölümünü durdurması ise ayrı bir süreçtir.",
        ],
      },
      {
        title: "Bir risk değerlendirmesini okumak",
        paragraphs: [
          "İşveren veya vekili, görevli hekim ve uzman, temsilciler, destek elemanları ve işi bilen çalışanlar aynı tezgâha farklı gözlerle bakar. Ölçüm ve sağlık kayıtları kadar bakım, kaza ve ramak kala kayıtları da önemlidir. Olasılık ile şiddeti çarpan matristen farklı olarak Fine–Kinney yönteminde maruziyet sıklığı ayrıca hesaba girer. Yeni üretim yöntemi, kaza veya önemli bir değişiklik ortaya çıktığında etkilenen bölüm yeniden değerlendirilir. Olağan yenileme üst sınırları az tehlikeliden çok tehlikeliye altı, dört ve iki yıldır.",
        ],
      },
      {
        title: "Bir ramak kala sonrası neden yalnız eğitim yetmez?",
        paragraphs: [
          "Sürekli aynı görüş açısında tehlike yaşanıyorsa sorun çalışanların dikkatiyle sınırlı olmayabilir. Geri görüşü kapatan istifi taşımak veya yaya yolunu araç yolundan ayırmak, her geçişte yeniden doğru karar verilmesine duyulan ihtiyacı azaltır. Önlemin işe yarayıp yaramadığı sahada yeniden gözlenir. Bu, planla–uygula–kontrol et–önlem al döngüsünün somut karşılığıdır.",
        ],
      },
      {
        title: "Kurulda ve iş mahkemesinde zaman nasıl işler?",
        paragraphs: [
          "Kurul kural olarak en az ayda bir toplanır. Kurul kararıyla tehlikeli işyerinde aralık iki, az tehlikelide üç aya çıkabilir. Gündem ve çağrı en az 48 saat önce bildirilir. Toplantı için üye tam sayısının salt çoğunluğu gerekir. Ulusal İSG Konseyi’nin olağan toplantı daveti ise en az 15 gün önce gönderilir. Altı aydan uzun süren asıl işveren–alt işveren ilişkisinde her birinin sayısı elliden azken toplam elliyi geçiyorsa ortak kurul gerekir; koordinasyonu asıl işveren sağlar. İşin durdurulması kararına itirazda işveren için altı iş günü, iş mahkemesinin kararı için de altı iş günü vardır. İtiraz uygulamayı durdurmaz. İşverenin eksiklikleri giderdiğini yazılı olarak bildirmesi üzerine başlayan yedi günlük süre ise talebin işyerinde incelenip sonuçlandırılmasıyla ilgilidir.",
        ],
      },
    ],
    topicIds: ["M01-T01", "M01-T02", "M01-T03", "M01-T04", "M12-T44"],
    tables: [
      { topicId: "M01-T01", title: "Faaliyeti sınıflandırırken güncel Tebliğ’i kullanmak" },
      { topicId: "M12-T44", title: "Bir arıza olmadan önce nasıl incelenir?" },
      { topicId: "M01-T03", title: "Acil durdurmada kimden ne istenir?" },
      { topicId: "M01-T02", title: "Risk Kontrol Hiyerarşisi (En Etkiliden En Az Etkiliye)" },
      { topicId: "M01-T04", title: "Çalışan Temsilcisi Sayı Basamakları (6331 m.20)" },
      { topicId: "M01-T03", title: "Çalışmaktan Kaçınma Hakkı (m.13) ile İşin Durdurulması (m.25) Karşılaştırması" },
      { topicId: "M12-T44", title: "Risk Değerlendirme Yöntemleri Hızlı Karşılaştırması" },
      { topicId: "M01-T02", title: "Fleming’in güvenlik kültürü modelinde ne değişir?" },
      { topicId: "M01-T02", title: "İSG Tarihçesi, Kaza Kuramları, Güvenlik Kültürü ve Eğitim Modelleri" },
      { topicId: "M01-T01", title: "6331 Sayılı Kanun Kapsam ve İstisna Karşılaştırması" },
      { topicId: "M01-T04", title: "Asıl işveren ve alt işveren hangi kurulu oluşturur?" },
      { topicId: "M01-T04", title: "Çalışan temsilcisi ile kurul aynı görevi mi yapar?" },
      { topicId: "M12-T44", title: "Tehlikeyi tanımlarken hangi bilgiler işe yarar?" },
    ],
    questionIds: ["Q001", "Q002", "Q003", "Q004", "Q005", "Q006", "Q007", "Q009", "Q136", "Q348"],
    sources: ["act", "examCutoff", "workplaceBoard", "workerRep", "risk", "hierarchy", "fleming", "fmeaGuide", "class2026", "maslowOriginal", "miningEmergency"],
  },
  "hekimlik-hizmeti": {
    opening: "Sekiz çalışanı olan az tehlikeli bir atölyede hekimlik süresini hesaplayalım. Kişi başına ayda beş dakikadan sekiz kişi için kırk dakika çıkar. Bu rakam o işyerine ayrılan asgari hizmet süresidir. Her muayeneyi beş dakikada bitirme kuralı anlamına gelmez.",
    sections: [
      {
        title: "Çalışan sayısı ile tehlike sınıfını birlikte okumak",
        paragraphs: [
          "Hekim için aylık asgari süre az tehlikeli, tehlikeli ve çok tehlikeli işyerlerinde çalışan başına sırasıyla 5, 10 ve 15 dakikadır. Tam süreli bir hekim gerektiren çalışan sayıları aynı sırayla 2.000, 1.000 ve 750’dir. Örneğin tehlikeli sınıfta 1.080 çalışan varsa önce 1.000 kişi için tam süreli hekim ayrılır. Geriye kalan 80 kişi için ayda 800 dakika ek hizmet hesaplanır. Uzmanın süreleri ve diğer sağlık personelinin görevlendirme koşulları ayrı değerlendirilir.",
        ],
      },
      {
        title: "İşverenin sorumluluğu ve hekimin bağımsızlığı",
        paragraphs: [
          "İşyerinin kendi sağlık ve güvenlik birimi İSGB, yetkili ortak birim OSGB olarak adlandırılır. Hizmeti dışarıdan almak işverenin tedbir alma sorumluluğunu ortadan kaldırmaz. Hekim maruziyeti değerlendirir, önlem önerir ve izler. Onaylı defterdeki tespit ve öneri işverene tebliğ edilmiş sayılır. Defterin bir aslı ve iki sureti vardır. Uygunluk bildiriminde işverenin bilmesi gereken şey, kişinin hangi görevi hangi koşullarda yapabileceğidir. Muayene bulguları ve tanı kişisel sağlık dosyasında korunur.",
        ],
      },
      {
        title: "Periyodik muayenede takvim ve gerekçe",
        paragraphs: [
          "Az tehlikeli bir işyerindeki sağlıklı erişkin için beş yıl, tehlikeli sınıfta üç yıl, çok tehlikelide bir yıl azami aralıktır. Çocuk, genç ve gebe çalışanlarda bu aralık en geç altı aydır. Hekim riske ve çalışanın özelliklerine göre daha erken değerlendirme planlayabilir. İşe giriş, iş değişikliği ve tekrarlanan işten uzaklaşmanın ardından çalışanın talebiyle yapılan muayenenin gerekçeleri farklıdır. İşe dönüşte örneğin bir omuz yaralanmasının tanısı kadar, rafların yüksekliği ve vardiya boyunca kaç kez uzanmak gerektiği önem taşır.",
        ],
      },
      {
        title: "Eğitim ve kayıt iki farklı yükümlülüktür",
        paragraphs: [
          "Çalışan işe fiilen başlamadan önce işine ve işyerine özgü riskleri öğrenir. 2026 düzenlemesinde en az iki saatlik işe başlama eğitimi yüz yüze verilir. Temel eğitimden önce her çalışanın seviyesi belirlenir. Temel eğitim en geç üç ay içinde tamamlanır ve tehlike sınıfına göre 8, 12 veya 16 ders saatidir. Tekrar eğitimi her sınıfta en az sekiz ders saati sürer. İşe ve işyerine özgü riskler ilk eğitimde de tekrarda da en az 2, 3 veya 4 ders saati alır. Az tehlikelide uzaktan, yüz yüze veya karma olabilir; diğer iki sınıfta yüz yüze verilir. Yaptığı iş değişmeden yeni işyerine geçen çalışanın geçerli önceki belgesi kontrol edilir. İşe başlama eğitimi ve işe, işyerine özgü Ek-1/4 eğitimi ayrıca verilir.",
          "Kişisel sağlık dosyası işten ayrıldıktan sonra genel olarak en az on beş yıl saklanır. Asbest gibi özel maruziyetlerde daha uzun saklama hükümleri vardır. Bir soruda süre geçiyorsa önce hangi eğitimin veya hangi kaydın sorulduğunu ayırt etmek gerekir.",
        ],
      },
      {
        title: "Hekim, uzman ve diğer sağlık personelinin süreleri neden ayrılıyor?",
        paragraphs: [
          "Çok tehlikeli sınıfta 50 çalışana ayda 50 × 15 = 750 dakika hekim hizmeti gerekir. Bu hesap 12 saat 30 dakikadır. Diğer sağlık personeli için önce görevlendirme şartlarına bakılır. Tam süreli işyeri hekimi görevlendirilen işyerinde diğer sağlık personeli görevlendirme zorunluluğu yoktur. İşyeri hekimi ile uzman odaları ve ilkyardım odasının metrekaresi de birimin kendi İSGB’si mi, dışarıya hizmet veren OSGB mi olduğuna göre değişir.",
        ],
      },
      {
        title: "Bir rapora itiraz edildiğinde ne olur?",
        paragraphs: [
          "6331 m.15/3 uyarınca rapora itiraz Sağlık Bakanlığının belirlediği hakem hastaneye yapılır ve karar kesindir. M.15/4 uyarınca sağlık gözetiminin maliyetini işveren karşılar. Elli kişiden az çalışanı olan az tehlikeli işyerlerinde Kanunun sağlık raporunu alabilmek için tanıdığı diğer kapılar aile hekimleri, kamu sağlık hizmeti sunucuları ve Çalışan Sağlığı Merkezleridir. Onaylı defter ise kişisel dosyadan farklıdır. Tespitin niteliğine göre işyeri hekimi ve uzman defteri birlikte veya ayrı imzalayabilir.",
        ],
      },
      {
        title: "Birimin yetkisi ve eğitim kurumu",
        paragraphs: [
          "Eğitim belgesi olan işveren, aynı ilde kendine ait az tehlikeli işyerlerinde toplam elliden az çalışanı varsa bu hizmeti birden fazla işyerinde üstlenebilir. Belgeli vekil tam süreli çalıştığı bir işyerinde üstlenebilir. Muayene ve tetkikler bu yetkinin dışındadır.",
          "Ortak sağlık ve güvenlik biriminin yetkisi ile aday yetiştiren eğitim kurumunun şartlarını ayır. Birinin alanı işyerine hizmet vermek, diğerinin alanı eğitim vermektir. Yetkili kurumun başvuru penceresi beş yılın bitiminden önceki son altmış gündür. İşlem bitim tarihinden sonraki üç ayda tamamlanmazsa yetki belgesi iptal edilir. Bir hekimin kendi belgesi için ise başvuru vize tarihinden önce, tamamlama bu tarihten sonraki altmış gün içindedir.",
        ],
      },
    ],
    topicIds: ["M01-T05", "M02-T06", "M02-T07", "M02-T08", "M02-T09"],
    tables: [
      { topicId: "M02-T06", title: "İşyeri hekimliği eğitim kurumunda derslik ve eğitici şartları" },
      { topicId: "M02-T08", title: "OSGB ve eğitim kurumu için yetkilendirme ve vize" },
      { topicId: "M01-T01", title: "Küçük işyerinde hizmeti yürütmek ve hizmet için destek almak" },
      { topicId: "M02-T06", title: "İşyeri Hekimi, İGU ve DSP Süre Karşılaştırması" },
      { topicId: "M01-T05", title: "2 Nisan 2026 Yeni İSG Eğitim Yönetmeliği Özet Tablosu" },
      { topicId: "M01-T05", title: "2025–2026 Güncel Mevzuat Değişiklikleri (1 Eylül 2026 Kesimi)" },
      { topicId: "M02-T06", title: "1219 m.12, 31725 RG Gezici Araç, 32086 RG İş Hijyeni ve İhtar Puanları" },
      { topicId: "M02-T08", title: "İSGB (m.10) ve OSGB (m.12) Asgari Oda Büyüklükleri" },
      { topicId: "M02-T09", title: "İSG Sağlık ve Maruziyet Kayıt Saklama Süreleri" },
      { topicId: "M02-T07", title: "İşyeri Hekiminin Beş Temel Görev Alanı ve 6331 m.8 Yasal Güvenceleri" },
      { topicId: "M02-T07", title: "İş Sağlığı Etiği: ICOH İlkeleri, Etik Karar Süreci ve Yasal Sınırlar" },
      { topicId: "M02-T08", title: "Birimin yeri ve görevlendirmede üç örnek" },
      { topicId: "M02-T09B", title: "Odyometri, Spirometri (SFT) ve Biyolojik İzlem Ayırıcı Tablosu" },
      { topicId: "M02-T09B", title: "Gezici araç veya sabit mekânda tıbbi tetkik" },
      { topicId: "M02-T09B", title: "Gezici iş sağlığı aracında hangi tetkikler yapılabilir?" },
    ],
    questionIds: ["Q010", "Q011", "Q013", "Q014", "Q016", "Q018", "Q020", "Q021", "Q022", "Q048"],
    sources: ["physicianRules", "employerScope", "act", "service", "serviceAmendment", "training", "ethics", "safetyServiceSupport", "serviceChange"],
  },
  "calisma-hukuku": {
    opening: "Sabah sekizde girip akşam beşte çıkan işçi dokuz saatini işyerinde geçirir. Bir saatlik ara dinlenmesini serbestçe kullanmışsa fiilî çalışma sekiz saattir. Çalışma süresi, dinlenme hakkı, ücret ve bildirim süresi aynı takvimden okunur ama farklı soruların yanıtıdır.",
    sections: [
      {
        title: "Süreleri hangi ölçekte sayarız?",
        paragraphs: [
          "Genel haftalık çalışma süresi 45 saat, günlük dağıtımın üst sınırı 11 saattir. Dört saate kadar işte en az 15 dakika, dört saati aşan ve yedi buçuk saate kadar olan işte yarım saat, daha uzun işte bir saat ara dinlenmesi verilir. Gece dönemi en geç 20.00’de başlar, en erken 06.00’da biter ve en çok 11 saat sürer. İşçinin fiilî gece çalışması için genel üst sınır 7,5 saattir. Bazı sektörlerde kanundaki şartlarla istisna uygulanır. Sağlık nedeniyle günlük çalışması ayrıca sınırlanmış işlerde özel düzenlemeye bakılır.",
        ],
      },
      {
        title: "İzin, ihbar ve ücret",
        paragraphs: [
          "Yıllık ücretli izinde kural olarak en az bir yıllık kıdem gerekir. Bir yıldan beş yıl dâhil kıdeme 14, beş yılı aşan ve on beş yıldan az kıdeme 20, on beş yıl ve üzerine 26 gün verilir. On sekiz yaş ve altı ile elli yaş ve üstünde asgari süre 20 gündür. Belirsiz süreli sözleşmede ihbar ise kıdeme göre 2, 4, 6 veya 8 haftadır. Ücret mücbir neden olmadan ödeme gününden başlayarak yirmi gün içinde ödenmezse işçi iş görme borcunu yerine getirmekten kaçınabilir.",
        ],
      },
      {
        title: "Hangi kurum, hangi kural?",
        paragraphs: [
          "Anayasa çalışma koşulları ve dinlenme hakkının temelini kurar. Kanun genel yükümlülüğü, yönetmelik yetkisi içindeki uygulamayı düzenler. Kurum içi talimat üst kurala aykırı olamaz. Anayasa m.93’e göre Meclis bir yasama yılında en çok üç ay tatil yapabilir. Cumhurbaşkanı adayını en az yüz bin seçmenin gösterebilmesi başka bir maddenin, m.101’in konusudur.",
          "Uluslararası Çalışma Örgütünde hükümetler, işverenler ve çalışanlar temsil edilir. ILO 155 ulusal iş sağlığı ve güvenliği politikasını, 161 iş sağlığı hizmetlerini, 187 sürekli iyileştirmeyi destekleyen çerçeveyi konu alır. Tarih sorularında Agricola madencilerin çalışma koşullarıyla, Ramazzini hastaya mesleğini sormasıyla, Percivall Pott baca temizleyicilerindeki skrotum kanseri gözlemiyle hatırlanabilir.",
        ],
      },
      {
        title: "Fazla çalışma ile fazla sürelerle çalışma aynı mı?",
        paragraphs: [
          "Sözleşmede haftalık süre 40 saat olan birinin 44 saat çalıştığını düşünün. Haftalık 45 saati aşmayan dört saat, genel kuralda fazla sürelerle çalışmadır ve saat ücreti yüzde 25 artırılır. 45 saati aşan fazla çalışmada genel artış yüzde 50’dir. İşçi isterse zamlı ücret yerine kanundaki karşılıkla serbest zaman kullanabilir. Yıllık 270 saat, fazla çalışma için üst sınırdır. Sağlık yönünden süresi sınırlı işler ile yer altı maden işlerinde özel hükümler sonucu değiştirebilir.",
        ],
      },
      {
        title: "Bir sözleşmenin bitişinde hangi haklar sürer?",
        paragraphs: [
          "İşe iade sorusunda işverenin aynı işkolundaki işyerlerini birlikte say. İşyerlerinden birinde yirmi, diğerinde on iki kişi varsa otuz işçi eşiği aşılır. Ahlak ve iyi niyet nedeniyle derhâl fesihte olayın öğrenilmesinden itibaren altı iş günü ve olaydan itibaren bir yıl sınırı vardır. İşçi olaydan maddi çıkar sağladıysa bir yıllık sınır uygulanmaz.",
          "İhbar basamakları altı aydan kısa kıdemde iki hafta, altı ay ile bir buçuk yıl arasında dört hafta, bir buçuk ile üç yıl arasında altı hafta, üç yıldan fazla kıdemde sekiz haftadır. Deneme süresi içinde bildirim ve tazminat olmadan fesih mümkün olsa da çalışılmış günlerin ücreti ve diğer haklar saklıdır. Yer altı işlerinde yıllık ücretli izin sürelerine dört gün eklenir. Maden işçisinin izni, haftalık çalışma süresinden farklı bir hesaptır. Anayasa m.90’da temel hak ve özgürlüklere ilişkin usulünce yürürlüğe konmuş uluslararası antlaşma ile kanun aynı konuda çatışırsa antlaşma hükmü esas alınır.",
        ],
      },
      {
        title: "İşin yeri değişirse sorumluluk kime kalır?",
        paragraphs: [
          "İşyeri devrinde çalışanın sözleşmesi ve kıdemi devam eder. Uzaktan çalışmada ise yazılı sözleşme yapılır ve işverenin eğitim, sağlık gözetimi ve güvenli ekipman yükümlülüğü sürer. Vardiya öncesi hazırlığı asıl işçinin ek olarak yaptığını düşünün. Bu iş için teknik bir zorunluluk ya da üretim sürerken sağlık ve güvenlik sakıncası varsa ek görev günde iki saati, bütün çalışma on bir saati aşamaz. Ek görevle diğer fazla çalışmalar birlikte yılda en çok 270 saattir.",
        ],
      },
    ],
    topicIds: ["M03-T10", "M03-T10B", "M03-T11", "M03-T13", "M03-T13B"],
    tables: [
      { topicId: "M03-T10", title: "Hazırlık işi, ara dinlenmesi ve tatil ücretinde ayırıcı hükümler" },
      { topicId: "M03-T13B", title: "Çalışma koşullarından fabrika denetimine" },
      { topicId: "M03-T10", title: "4857’de işin türü ile kanunun kapsamı" },
      { topicId: "M03-T13", title: "ILO sözleşmelerinin konusu, statüsü ve tavsiye kararları" },
      { topicId: "M03-T10", title: "İş başka yerde, başka işveren yanında veya vardiya dışında yapılırsa" },
      { topicId: "M03-T11", title: "Sözleşme belgesi işçiye ne zaman verilir?" },
      { topicId: "M03-T13", title: "Uluslararası Çalışma Konferansı ve mesleki etik" },
      { topicId: "M03-T10", title: "4857 Sayılı İş Kanunu Temel Süreler Özeti" },
      { topicId: "M03-T11", title: "Ücret ödenmediğinde süre hangi günden başlar?" },
      { topicId: "M03-T13B", title: "Anayasal görevleri bir örnekle ayırmak" },
      { topicId: "M03-T13", title: "Temel ILO İSG Sözleşmeleri ve Türkiye Onay Durumu" },
      { topicId: "M03-T10B", title: "Madde 5: Günde 7,5 Saatten Daha Az Çalışılması Gereken İşler" },
      { topicId: "M03-T11", title: "İş Hukuku, Borçlar, Ceza ve Sendika Hukuku Temel Eşikleri" },
      { topicId: "M03-T11", title: "4857 Yıllık İzin, İhbar ve Mazeret İzni Çizelgesi" },
      { topicId: "M03-T11", title: "İş güvencesinde koşul, süre ve başvuru" },
      { topicId: "M03-T13B", title: "Türkiye ve Dünya İSG Tarihi ile Temel Hukuk Kaynakları Özeti" },
      { topicId: "M03-T13B", title: "Temel Hukuk Kavramları ve ISO 45001:2018 İSG Yönetim Sistemi" },
      { topicId: "M03-T13B", title: "Kanun teklifi, bütçe ve kesinhesap" },
      { topicId: "M03-T13B", title: "Cumhurbaşkanlığı seçiminde aday gösterme ve seçilme" },
    ],
    questionIds: ["Q025", "Q026", "Q027", "Q028", "Q031", "Q051", "Q156", "Q161", "Q221", "Q287"],
    sources: ["labour", "familyLeave", "restrictedHours", "constitution", "ratifications", "wageCommission", "iloConference", "remoteWork", "prepWork", "labourConsolidated", "act", "factoryHistory", "pottArchive", "collectiveLaw", "strikeDecision"],
  },
  "kaza-ve-meslek-hastaligi": {
    opening: "İki çalışan aynı fabrikada öksürüyor olabilir. Tanıyı ve işle bağlantıyı göstermek için meslek adından daha fazla bilgi gerekir. Hangi görevde, hangi etkenle, ne kadar süre çalışıldığını ve belirtilerin ne zaman başladığını öğrenmek ilk adımdır.",
    sections: [
      {
        title: "Klinik şüpheden sosyal sigorta kararına",
        paragraphs: [
          "Meslek hastalığı, işin niteliği veya yürütüm koşullarıyla nedensel ilişki taşıyan hastalıktır. Bel ağrısı veya hipertansiyon gibi çok etkenli bir tabloda iş, başka etkenlerle birlikte hastalığa katkıda bulunabilir. Hekimin şüphelenip yetkili sağlık hizmeti sunucusuna sevk etmesi, yetkili sunucunun tanısı ve SGK’nın sigorta yönünden tespiti ayrı aşamalardır. Tek bir laboratuvar sonucuyla bu aşamaların hepsi tamamlanmış olmaz.",
        ],
      },
      {
        title: "Üç iş günü kimin süresi?",
        paragraphs: [
          "İş kazasında işveren SGK’ya kazadan sonraki üç iş günü içinde bildirim yapar. 4/a sigortalısında kolluğa bildirim derhâldir. İşverenin kontrolü dışındaki yerde meydana gelen kazada öğrenme tarihine ilişkin özel hüküm vardır. Meslek hastalığında işverenin üç iş günü, hastalığın kendisine bildirilmesiyle başlar. Sağlık hizmeti sunucusunun kendisine intikal eden iş kazasını, yetkili sunucunun tanı koyduğu meslek hastalığını SGK’ya bildirme süresi ise en geç on gündür.",
        ],
      },
      {
        title: "İki farklı süre ve beş grup",
        paragraphs: [
          "Maruziyet süresi, zararlı etkene iş sırasında ne kadar süreyle maruz kalındığını anlatır. Yükümlülük süresi, bu işten fiilen ayrılma ile hastalığın ortaya çıkması arasında kabul edilen en uzun süredir. Listede grup harfi tek başına süreyi vermez. Aynı etkende bile klinik tablo değişince süre değişebilir. Benzenle ilişkili agranülositoz için üç yıl, lökoz için on yıl örneği bunu gösterir.",
          "Ek-2’de A kimyasal, B mesleki cilt, C pnömokonyoz ve diğer mesleki solunum, D bulaşıcı, E fiziksel etkenlere bağlı hastalıklardır. Bir enfeksiyonun işte bulaşabilmesi listede adıyla bulunduğunu göstermez. Listede yazılı olmayan enfeksiyon için işle bulaşın kesin saptanması ve tanının laboratuvarla kanıtlanması gibi m.19/2 koşulları önemlidir.",
        ],
      },
      {
        title: "Gelir ile aylığı ayırmak",
        paragraphs: [
          "Geçici iş göremezlik ödeneğinde günlük kazanç önceki on iki aydan hesaplanır. Bu dönemde yüz seksen günden az kısa vadeli prim varsa günlük kazanç alt sınırın iki katını geçemez. Kural iş kazası ve meslek hastalığı dâhil dört geçici ödenek hâlinde geçerlidir. İş kazasında ödeneğe hak kazanmak için prim günü şartı aranmaması ayrı bir konudur.",
          "İş kazası ya da meslek hastalığı nedeniyle meslekte kazanma gücü en az yüzde on azalan sigortalıda sürekli iş göremezlik geliri gündeme gelir. Tam kayıpta aylık kazancın yüzde yetmişi esas alınır. Kısmi kayıpta bu tutar iş göremezlik derecesiyle çarpılır. Başkasının sürekli bakımına muhtaç sigortalıda hesap yüzde yüz üzerinden yapılır. Malullük aylığında genel kayıp eşiği yüzde altmıştır. Ölüm aylığında genel prim eşiği 1.800 gündür. Dört a kapsamında borçlanma hariç en az beş yıllık sigortalılık ve 900 prim günü de alternatif koşuldur. İki ayrı arızanın yüzde otuz ve yüzde yirmi oranları basitçe toplanmaz. Balthazard uygulanan bağımsız iki arızada ikinci kayıp, ilkinden kalan yüzde yetmiş üzerinden hesaplanır. Sonuç yüzde kırk dörttür.",
        ],
      },
      {
        title: "İşverenin sağladığı araçta kaza olursa neye bakılır?",
        paragraphs: [
          "5510 m.13’te işverenin sağladığı taşıtla işe gidiş geliş sayılan hâllerdendir. Sadece yolun işe doğru olması, çalışanın kendi otomobilindeki her olayı bu bent kapsamına sokmaz. Görevle başka yere gönderilme gibi diğer kanuni hâller ayrıca incelenir. İş kazası kabulü için önce kanundaki duruma ve bedensel ya da ruhsal zarara bakılır. Kusur oranı ve tazminat başka bir değerlendirmedir.",
        ],
      },
      {
        title: "Klinik iyileşme, işe dönüş ve sigorta aynı güne mi bağlanır?",
        paragraphs: [
          "Bir omuz yaralanmasından sonra ağrı azalmış olabilir. Raflara uzanma ve ağır kaldırma hâlâ güçse görev uyarlanabilir. Kurum Sağlık Kurulunun kayıp oranına ilişkin kararı bundan ayrı verilir. Malullük aylığında olağan sigortalılık şartı en az on yıl ve 1.800 prim günüdür. Başkasının sürekli bakımına muhtaç derecede malul olanlarda on yıl aranmaz, 1.800 gün gerekir. İş kazası ve meslek hastalığı bildirim yükümlülüğünün ihlaline ilişkin idari para cezasını 6331 m.26 uyarınca SGK verir.",
        ],
      },
      {
        title: "Böbrek hasarı ne zaman kronik sayılır?",
        paragraphs: [
          "Kreatininin iki gün içinde 0,3 mg/dL artması akut böbrek hasarının ölçütlerinden biridir. Oysa bir çalışanın eGFR’si 70 olsa bile üç aydır albuminüri saptanıyorsa kronik böbrek hastalığı gündeme gelir. Tübül hasarı riski taşıyan işlerde klinik bulgular ve maruziyet öyküsü birlikte yorumlanır.",
        ],
      },
    ],
    topicIds: ["M03-T12", "M04-T14", "M04-T15"],
    tables: [
      { topicId: "M04-T15", title: "ILO R194 ile Türkiye’nin Ek-2 listesini okumak" },
      { topicId: "M04-T15", title: "Ek-2’de A grubu kodları ve gazlarda süre örnekleri" },
      { topicId: "M03-T12", title: "Bildirim, ölüm geliri ve emzirme ödeneği hangi hakka bağlı?" },
      { topicId: "M03-T12", title: "Üçüncü gün ve yüzde iki hangi sigorta sorusuna aittir?" },
      { topicId: "M03-T12", title: "İş Kazası ve Meslek Hastalığı SGK Bildirim Süreleri" },
      { topicId: "M03-T12", title: "İki ayrı arızada meslekte kazanma gücü kaybı" },
      { topicId: "M04-T15", title: "Ek-2 Meslek Hastalıkları Beş Grup Özeti" },
      { topicId: "M04-T15", title: "Meslek Hastalıkları Listesi’nde süreyi hangi bulgu değiştirir?" },
      { topicId: "M04-T15", title: "Mesleki bulaş ile yasal listedeki yer aynı şey mi?" },
      { topicId: "M04-T14", title: "Meslek Hastalığı Tanı, Tespit ve Süre Kavramları Özeti" },
    ],
    questionIds: ["Q029", "Q030", "Q033", "Q034", "Q035", "Q036", "Q045", "Q166", "Q314", "Q334"],
    sources: ["act", "insurance", "ssiDailyEarnings", "occupationalClaim", "annex", "workCapacity", "sgkDeathBenefit", "sgkSurvivorsPension", "sgkNursingBenefit", "iloDiseases", "akiKdigo", "ckdKdigo", "workingHoursWho", "insuranceConsolidated", "sgkPrim2026"],
  },
  "toz-ve-kanser": {
    opening: "Bir taş işçisinin filminde üst zonlarda küçük nodüller, eski bir yalıtım işçisininkinde ise plevrada plaklar görülüyor. İkisi de yıllarca toz solumuş olabilir. Tanıya yaklaştıran bilgi, tozun bileşimiyle akciğerde bıraktığı izin birlikte okunmasıdır.",
    sections: [
      {
        title: "Silika ve kömür tozu",
        paragraphs: [
          "Kumlama, taş kesme ve kaya delme işlerinde solunabilir kristal silika önemlidir. Silikozda üst zonlarda küçük yuvarlak opasiteler tipiktir. Hiler lenf bezlerinde yumurta kabuğu tarzı kalsifikasyon görülebilir. Silika maruziyeti özellikle silikoz geliştiğinde tüberküloz riskini artırır. Silikozlu çalışanda kilo kaybını ve yeni öksürüğü otomatik olarak eski hastalığa bağlamak bu yüzden sakıncalıdır.",
          "Kömür işçisi pnömokonyozunda da küçük opasiteler görülebilir. Uygun maruziyet öyküsünde büyük opasiteler ilerleyici masif fibrozisi düşündürür. Bir madende kömür çıkarılırken kesilen kayadan silika da gelebilir. Saf demir oksit maruziyetinde sideroz belirgin radyolojik görünümle birlikte az fibrozis yapabilir. Karışık toz maruziyetinde aynı iyi seyir varsayılamaz.",
        ],
      },
      {
        title: "Asbest lifinin üç ayrı izi",
        paragraphs: [
          "Plevral plak geçmiş maruziyetin işareti olabilir. Asbestoz ise akciğer dokusundaki yaygın fibrozistir ve sıklıkla alt zonları tutar. Mezotelyoma plevra veya peritonun malign tümörüdür. Akciğer kanserinde sigara ve asbest birlikte riski belirgin artırır. Mezotelyomanın asbestle ilişkisini açıklamak için sigara öyküsü gerekmez. Türkiye’de asbest için sekiz saatlik zaman ağırlıklı sınır 0,1 lif/cm³’tür. Sınır değer bireysel olarak kanser gelişmeyeceğini göstermez.",
        ],
      },
      {
        title: "Görüntü, maruziyet ve kanıt",
        paragraphs: [
          "ILO sınıflaması grafiyi standart bir dille betimler. Film kalitesi yetersizse güvenilir sınıflama yapılamaz. Küçük yuvarlak opasiteler p, q, r, düzensiz olanlar s, t, u ile kodlanır. Çapı on milimetreyi aşan opasite büyük opasite grubuna girebilir. Film kodu tek başına mesleki nedenin veya maluliyet oranının kanıtı değildir.",
          "IARC’nin Grup 1 tanımı insanlarda kanserojenliği, 2A muhtemel, 2B olası kanserojenliği belirtir. Grup 3 eldeki kanıtla sınıflandırılamamayı anlatır. Benzen ile lösemi, vinil klorür ile karaciğer anjiyosarkomu ve bazı aromatik aminlerle mesane kanseri bu üç ilişkiyi birbirinden ayırmaya yardımcı olur. Sınıf kanıtın gücünü anlatır. Belirli bir işçinin riskini yorumlarken düzey ve süre de gerekir.",
        ],
      },
      {
        title: "Bir sınır değer sorusu neden lifin boyunu da verir?",
        paragraphs: [
          "Havadaki asbest liflerini sayarken yönetmelik, 5 mikrometreden uzun, 3 mikrometreden dar ve boy/en oranı 3’ten büyük lifleri esas alır. Bu ölçüm kuralı ile akciğere ulaşabilecek her parçacığın biyolojik tehlikesi aynı kavram değildir. Fibrozisin gelişiminde tozun niteliği, solunan miktar ve süre birlikte etkilidir. Taş kesme tezgâhında sulu işlem ve etkin toz emişi, hastalık ortaya çıkmadan önce korunma örnekleridir.",
        ],
      },
      {
        title: "Filmde görülen her nodül aynı seyri mi anlatır?",
        paragraphs: [
          "Romatoid artriti olan, pnömokonyozlu bir çalışanda akciğer nodülleri Caplan sendromunu düşündürebilir. Çok yoğun silika maruziyetinden sonra akut silikoz gelişebilir. Bu nedenle yalnız uzun kıdemi olanlarda hastalık aranması yanıltır. Tozla Mücadele Yönetmeliği’nde küresel olmayan liflerle kristal veya amorf toz aynı ölçüyle tanımlanmaz. Kristal veya amorf yapıda solunabilir toz için aerodinamik eşdeğer çap 0,1–5,0 mikrometre olarak verilir.",
        ],
      },
    ],
    topicIds: ["M05-T18", "M05-T19", "M05-T20", "M04-T16"],
    tables: [
      { topicId: "M05-T20", title: "Asbest işlerinde sağlık gözetimi ve sınırlı istisna" },
      { topicId: "M05-T20", title: "Asbest bulunan yapıda söküm öncesi, sırası ve sonrası" },
      { topicId: "M05-T18", title: "ILO Pnömokonyoz Radyografi Kodlama Sistemi" },
      { topicId: "M05-T18", title: "28812 RG Tozla Mücadele: Silika ESD Formülü, Ek-2 Tanı Şeması ve Asbest Kanserleri" },
      { topicId: "M05-T20", title: "Asbest İlişkili Hastalıklar ve Yönetmelik Parametreleri" },
      { topicId: "M05-T19", title: "Koyu görünüm ile ilerleyen fibrozisi ayırmak" },
      { topicId: "M04-T16", title: "Kanserojen Etken, Sektör ve Hedef Organ Eşleştirme Tablosu" },
      { topicId: "M04-T16", title: "Aynı sanayide farklı kanser riskleri" },
      { topicId: "M04-T16", title: "IARC kanıtları nasıl birlikte okur?" },
      { topicId: "M05-T19", title: "Fibrojenik ve Benign Pnömokonyozların Karşılaştırması" },
      { topicId: "M05-T20", title: "Asbest işinde eğitim, bildirim ve ölçüm" },
      { topicId: "M05-T18", title: "Toz tanımında çap, lif sayımında boy ve en" },
    ],
    questionIds: ["Q037", "Q038", "Q039", "Q058", "Q059", "Q060", "Q062", "Q101", "Q218", "Q341"],
    sources: ["dustDefinitions", "iarcTalc", "iarcCobalt", "silica", "asbestosRules", "radiographGuide", "carcinogenList", "iarcPreamble", "asbestosPractical", "gasolineIarc", "firefighterIarc", "cancerSitesIarc", "dustCeramics", "asbestosTraining", "carcinogenAnnex", "ketemScreening"],
  },
  "astim-ve-deri": {
    opening: "Bir fırın çalışanının öksürüğü hafta sonu hafifliyor. İş astımın nedeni olabilir, önceden var olan astımı da ağırlaştırabilir. Belirtilerin işten uzakta azalması araştırmaya yön verir. Tanı için hem hava yollarındaki değişkenliği hem de işle zaman ilişkisini göstermek gerekir.",
    sections: [
      {
        title: "Spirometride ilk soru",
        paragraphs: [
          "FEV₁ ilk saniyede verilen zorlu soluk hacmi, FVC ise zorlu ekspirasyonda çıkarılan toplam hacimdir. Önce manevranın kalitesine bakılır. FEV₁/FVC oranının referans alt sınırının altında bulunması obstrüksiyonu destekler. Oran korunurken FVC düşükse restriksiyon olasılığı vardır. Doğrulama için total akciğer kapasitesi ölçülür. Eksik üfleme de düşük FVC verebilir.",
        ],
      },
      {
        title: "Hangi test hangi soruyu yanıtlar?",
        paragraphs: [
          "Bronkodilatör sonrası düzelme değişken hava akımı kısıtlanmasını destekler. Kişi o gün yakınmasızsa spirometri normal çıkabilir. Özgül olmayan bronş provokasyon testi hava yolu aşırı yanıtlılığını araştırır. Pozitiflik, sorumlunun un mu yoksa temizlik maddesi mi olduğunu söylemez. İş günlerinde ve işten uzak günlerde seri tepe akımı ölçümü, görev ve ilaç saatleriyle birlikte yorumlanır. Seçilmiş olguda özgül inhalasyon provokasyonu uzman merkezde değerlendirilir.",
        ],
      },
      {
        title: "Dört benzer öykü",
        paragraphs: [
          "Pamuk işçisinde hafta tatilinden sonraki ilk iş günü göğüste sıkışma bisinozu düşündürür. Küflü saman veya şeker kamışı posasıyla temastan saatler sonra ateş, öksürük ve nefes darlığı hipersensitivite pnömonisini düşündürür. Şeker kamışıyla ilişkili biçime bagasozis denir. Maruz kalınan antijeni bulmak tedavinin bir parçasıdır. Yoğun organik toz sonrası ateşli toksik sendromda önceden duyarlanma şartı aranmaz. Tek ve yoğun irritan maruziyetinin ardından ilk 24 saatte başlayan ve süren astım tablosunda ise diğer ölçütlerle birlikte reaktif hava yolu disfonksiyon sendromu değerlendirilir.",
        ],
      },
      {
        title: "Deride benzer görünümün farklı nedenleri",
        paragraphs: [
          "Sık el yıkama cildin bariyerini bozarak irritan dermatit yapabilir. Alerjik kontakt dermatitte önceden duyarlanma ve gecikmiş bağışıklık yanıtı söz konusudur. Kromat alerjisi yama testiyle araştırılabilir. Pozitif sonuç, çalışanın o maddeyle gerçekten karşılaşıp karşılaşmadığıyla birlikte yorumlanır. Lateks eldiveni takar takmaz oluşan ürtiker ise farklı, hızlı bir reaksiyondur. Kloraknede komedon ve kistler, mesleki lökodermada pigment kaybı öne çıkar.",
        ],
      },
      {
        title: "Her yama testi pozitifliği mesleki dermatit midir?",
        paragraphs: [
          "Bir çalışanda nikelle yama testi pozitif olabilir. İşte dokunduğu yüzeylerin nikelle ilişkisi, lezyonların yeri ve işten uzakta değişimi ayrıca sorgulanır. Yama testi gecikmiş duyarlanmayı gösterir. Örneğin lateksle dakikalar içinde gelişen hırıltı ve ürtikeri açıklamak için hızlı tip alerjiye yönelik değerlendirme gerekir. Deride yağ çözücüyle tekrarlayan teması önlemek, yalnız oluşmuş egzamayı tedavi etmekten daha kalıcı bir çözüm sağlayabilir.",
        ],
      },
      {
        title: "Spirometri sonucuna güvenmek için neye bakılır?",
        paragraphs: [
          "ATS/ERS 2019 standardında erişkinde en büyük iki FEV₁ arasındaki fark ile en büyük iki FVC arasındaki fark ayrı ayrı değerlendirilir. Her biri en çok 150 mL olmalıdır. Ekspirasyon sonunu değerlendirme yollarından biri, son bir saniyedeki hacim değişiminin en çok 25 mL olduğu platodur. Sabit altı saniye kuralı bu kalite değerlendirmesinin yerini tutmaz. Berilyumla çalışan kişide granülomatöz akciğer hastalığı şüphesi varsa BeLPT berilyuma duyarlanmayı araştırır. Tek başına duyarlanma sonucu kronik berilyum hastalığı tanısı koydurmaz.",
        ],
      },
    ],
    topicIds: ["M02-T09B", "M05-T21", "M04-T17"],
    tables: [
      { topicId: "M02-T09B", title: "İzlem planında sonuçla verilecek kararı eşleştirmek" },
      { topicId: "M05-T21", title: "Organik Toz ve İmmünolojik Mesleki Akciğer Hastalıkları Karşılaştırması" },
      { topicId: "M05-T21", title: "Astımda test hangi soruya yanıt verir?" },
      { topicId: "M04-T17", title: "Mesleki Kontakt ve Fotodermatozların Ayırıcı Özellikleri" },
      { topicId: "M04-T17", title: "Klorakne ile pigment kaybını ayırmak" },
      { topicId: "M04-T17", title: "Güneşe bağlı deri bulgusu mu, mesleki enfeksiyon mu?" },
    ],
    questionIds: ["Q040", "Q041", "Q052", "Q064", "Q065", "Q066", "Q067", "Q102", "Q106", "Q228"],
    sources: ["asthma", "spirometry", "spirometryQuality", "hp", "patch", "pcbSkin"],
  },
  "metaller-ve-izlem": {
    opening: "Akü fabrikasında havadan alınan örnekle çalışanın kanındaki kurşun farklı sorulara yanıt verir. İlki solunum ortamını, ikincisi vücuda alınan miktarın bir göstergesini anlatır. Numunenin türü, alınma zamanı ve ölçülen birim bu nedenle sonucun parçasıdır.",
    sections: [
      {
        title: "Birimleri okumadan sayıları karşılaştırmayalım",
        paragraphs: [
          "Sekiz saatlik zaman ağırlıklı ortalama, vardiya boyunca değişen değerleri sürelerine göre ağırlıklandırır. On beş dakikalık kısa süreli sınır, vardiya ortalamasında kaybolabilecek tepeyi değerlendirmeye yardımcı olur. Biyolojik sınır ise kan veya idrar gibi bir örnek içindir. Havadaki mg/m³ ile kandaki µg/100 mL sayısal büyüklüklerine bakılarak karşılaştırılamaz. İşe girişte alınan sonuç, sonraki değişiklikleri açıklamaya yardımcı olabilir. Bazı çözücüler deriden de emildiğinden yalnız hava ölçümüne dayanarak toplam maruziyetin düşük olduğu söylenemez.",
        ],
      },
      {
        title: "Kurşun, kadmiyum, cıva ve manganez",
        paragraphs: [
          "Akü üretimi veya sökümü öyküsüne karın koliği, kansızlık ve el bileğini kaldırmada güçlük eşlik ediyorsa kurşun düşünülür. Kurşun hem yapımında görevli enzimleri etkiler. Kanda kurşun maruziyeti değerlendirmede temel ölçümdür. Erişkinde vücut yükünün büyük kısmı kemiktedir. Kanda ölçülen değerle yaşam boyu depolanan miktar birbirinin yerine kullanılamaz.",
          "Kadmiyumda böbreğin proksimal tübülü önemlidir. Düşük molekül ağırlıklı proteinlerin idrarla kaybı erken tübüler etkilenmeye işaret edebilir. Uzun süren maruziyet kemik hastalığıyla da ilişkilidir. İtai-itai klasik örnektir. Elementel cıva buharıyla kronik karşılaşmada tremor, davranış değişikliği ve diş eti bulguları; manganezde ise hareketlerde yavaşlama ve parkinsonizm ayırıcı ipuçlarıdır.",
        ],
      },
      {
        title: "Aynı elementin biçimi sonucu değiştirir",
        paragraphs: [
          "İnorganik arsenikte cilt değişiklikleri, periferik nöropati ve uzun dönemde deri, akciğer veya mesane kanseri görülebilir. Deniz ürünü tüketimi toplam idrar arseniğini yükseltebilir. Gerektiğinde tür ayrımı istenir. Arsin gazında ise ağır damar içi hemoliz, koyu idrar ve böbrek hasarı ön plana çıkar. Benzer biçimde altı değerlikli kromda burun ve deride ülser, alerjik dermatit ve solunum yoluyla mesleki kanser riski birlikte düşünülebilir.",
        ],
      },
      {
        title: "Tarama sonucuyla ne değişir?",
        paragraphs: [
          "Yüksek bir değer önce doğru numune, zaman ve yöntemle doğrulanır. Çalışanın görevi, iş dışı kaynaklar ve işyerindeki diğer çalışanlar gözden geçirilir. Belirti veya ciddi etkilenme acil değerlendirme gerektirebilir. Tıbbi gözetimi başlatan mevzuat eşiği, tanı koyan bir laboratuvar değeri ve tedavi kararı üç ayrı karardır. Kurşun tablosundaki sayıları bu ayrımla okumak yanlış seçeneği elemenin en kısa yoludur.",
        ],
      },
      {
        title: "Bir metal dumanı neden grip sanılabilir?",
        paragraphs: [
          "Özellikle çinko oksit dumanına maruziyetten birkaç saat sonra ateş, titreme ve kas ağrısı başlayabilir. İşin bitiminde gelişmesi ve benzer görevden sonra yinelemesi öyküde değerlidir. Her kaynak dumanını geçici metal dumanı ateşi olarak yorumlamak güvenli olmaz. Kadmiyum gibi başka etkenler ağır akciğer hasarı yapabilir. Nefes darlığı veya kötüleşme varsa acil değerlendirme gerekir.",
        ],
      },
      {
        title: "Kan sayımı neden kurşunla ilgili ipucu verir?",
        paragraphs: [
          "Kurşun, hem sentezinde ALA dehidrataz ve ferroşelataz işlevini bozar. Kan ölçümünde yüz mililitre bir desilitredir. Bu yüzden mevzuattaki yüz mililitre başına kırk ve yetmiş mikrogram değerleri, desilitre başına kırk ve yetmiş mikrogramla aynıdır. Bu nedenle anemiye idrarda ALA veya eritrositte çinko protoporfirin artışı eşlik edebilir. Bu göstergelerin başka nedenleri ve farklı zaman seyirleri vardır. Havadaki kurşun düzeyi, kan kurşunu ve organ etkisini gösteren bu testler birbirini tamamlar. Türkiye’deki kimyasal maddeler yönetmeliğinde, haftada 40 saat üzerinden ortalama hava kurşunu 0,075 mg/m³ değerini aşıyorsa tıbbi gözetim gerekir. Kandaki kurşunun 40 µg/100 mL değerini aşması da ayrı bir gözetim koşuludur. 70 µg/100 mL ise bağlayıcı biyolojik sınırdır. Bunlar zehirlenme tedavisine başlama eşikleri değildir.",
        ],
      },
    ],
    topicIds: ["M06-T22", "M06-T23", "M06-T24", "M06-T25"],
    tables: [
      { topicId: "M06-T22", title: "Karbon monoksitte kaynağı doğru seçmek" },
      { topicId: "M06-T22", title: "Kimyasal Maddeler Yönetmeliği Ek-1 Başlıca Sınır Değerleri (32345 RG Güncel)" },
      { topicId: "M06-T22", title: "Genel Toksikoloji Parametreleri, Özel Zehirlenmeler ve Kimyasal Yanıklar" },
      { topicId: "M06-T23", title: "Kurşun (Pb) Mevzuat Sınır Değerleri (28733 RG Ek-1 ve Ek-2)" },
      { topicId: "M06-T24", title: "Ağır Metaller: Sektör, Hedef Organ ve Biyobelirteç Özeti" },
      { topicId: "M06-T25", title: "Arsenikte kimyasal biçim ve izlem süresi" },
      { topicId: "M06-T22", title: "Ek-3 yasak listesi ile IARC sınıflamasını birlikte okumak" },
      { topicId: "M06-T25", title: "Arsenik, Krom VI, Nikel, Fosfor, Talyum ve Kimyasal Yanık Özeti" },
    ],
    questionIds: ["Q068", "Q070", "Q071", "Q072", "Q073", "Q074", "Q075", "Q076", "Q078", "Q103"],
    sources: ["chemicalRules", "lead", "mercuryBei", "cadmiumBei", "cadmium", "arsenic", "arsine", "mercury", "liverWork", "cancerSitesIarc", "chemicalAnnexCurrent", "euChemicalLimits"],
  },
  "cozuculer-gazlar-pestisitler": {
    opening: "“Boya atölyesinde çalışıyor” sözü tek başına bir toksikoloji öyküsü değildir. Ürün, işlem, havalandırma ve yakınmaların zamanı öğrenildiğinde baş dönmesiyle gelen iki çalışanda birbirinden farklı etkiler bulunabilir.",
    sections: [
      {
        title: "Benzen ve tolueni ayıran bulgu",
        paragraphs: [
          "Benzen kemik iliğini etkileyebilir. Birden çok kan hücresi dizisinde düşüş, aplastik anemi ve lösemiyle ilişki önemlidir. Maruziyetin biyolojik izleminde idrarda S-fenilmerkaptürik asit veya trans,trans-mukonik asit kullanılabilir. Toluenin nörolojik etkileri ile gürültüye eşlik eden işitme riski öne çıkar. Toluen için idrar hippürik asidi, özellikle düşük maruziyette beslenmeden etkilendiği için tek başına güvenilir değildir. Ksilenle metilhippürik asit, stirenle mandelik ve fenilglioksilik asit eşleştirilir.",
        ],
      },
      {
        title: "Ayak uçlarından başlayan güçsüzlük",
        paragraphs: [
          "Yapıştırıcılarla çalışan birinde iki ayaktan başlayan uyuşma ve distal güçsüzlük, n-hekzan maruziyetine bağlı uzun sinir liflerinin hasarını düşündürür. İdrardaki 2,5-hekzandion maruziyet göstergelerindendir. Viskoz rayon işinde karbon disülfür hem sinir hem kalp-damar sistemi yönünden önemlidir. Başka bir çözücü olan metilen klorürün vücutta karbon monoksite dönüşebilmesi, işteki kimyasalın adıyla klinik bulgunun neden her zaman ilk bakışta eşleşmediğini açıklar. Suni deri işinde dimetilformamid maruziyeti karaciğer hasarıyla ilişkili olabilir. ALT ve AST yüksekliği hasarı araştırmaya yöneltir. Hangi maddeyle temas edildiğini veya nedenin mesleki olduğunu tek başına göstermez.",
        ],
      },
      {
        title: "Normal görünen oksimetrenin sınırı",
        paragraphs: [
          "Kapalı otoparkta birden fazla çalışanın başı ağrıyorsa karbon monoksit düşünülür. Standart parmak oksimetresi karboksihemoglobini güvenilir biçimde ayıramaz. Normal görünen değer şüpheyi ortadan kaldırmaz. Kan örneğinde ko-oksimetri ve olay öyküsü birlikte kullanılır. Ortamdan uzaklaşma ve oksijen verilmesi ölçülen düzeyi düşürebilir. Maruz kalan çalışanın kliniği ve geçen süre önemlidir. Kapalı alandaki kazazedeye ulaşmak için kurtarıcının korunması da gerekir.",
        ],
      },
      {
        title: "Salgılar ile kas gücü iki ayrı ipucudur",
        paragraphs: [
          "Organofosfat maruziyetinde asetilkolinesterazın baskılanması salgı artışı, miyozis, bronş salgılarında artış ve kas seyirmesi gibi bulgulara yol açabilir. Atropin muskarinik etkileri hedefler. Salgılar azalınca kas güçsüzlüğünün de düzeldiği varsayılamaz. Solunum kaslarının etkilenmesi ayrıca izlenir. Ürün ve temas öyküsü acil ekibe iletilir. Her tarım kimyasalının aynı tabloya veya aynı tedaviye sahip olduğunu varsaymak yanıltır.",
        ],
      },
      {
        title: "Bir gaz solunduğunda hangi organın etkileneceğini ne belirler?",
        paragraphs: [
          "Amonyak gibi suda iyi çözünen irritanlar gözde ve üst hava yolunda erken yanma yapabilir. Azot dioksit gibi daha az çözünenlerde alt solunum yolu hasarı gecikebilir. İlk muayenede az yakınma olması ciddi maruziyeti dışlamaz. Basit boğucu gaz ortam oksijenini azaltırken karbon monoksit kanın oksijen taşımasını ve dokuda kullanımını bozar. Bu mekanizmalar ölçümün neyi yakalayacağını açıklar.",
        ],
      },
      {
        title: "Bir belirteci hatırlamakla sonucu yorumlamak arasındaki fark nedir?",
        paragraphs: [
          "Eritrosit asetilkolinesteraz aktivitesindeki düşüş organofosfat etkisini destekleyebilir. Kişinin maruziyet öncesi değeri varsa değişim daha anlamlı yorumlanır. Aldığı ürünün adı ve klinik tablo önemlidir. Benzen için kullanılan idrar belirtecini toluen sonucuyla karıştırmak da benzer bir hatadır. S-PMA benzenle, iş sonu o-krezol ölçümü toluenle ilişkilidir. İşin bitiminde alınması gereken bir örneği uzun bir izinden sonra almak farklı sonuç verebilir.",
        ],
      },
    ],
    topicIds: ["M07-T26", "M07-T27", "M07-T28", "M07-T29"],
    tables: [
      { topicId: "M07-T26", title: "Organik Solventler ve İdrar Biyolojik İzlem Metabolitleri (BEI)" },
      { topicId: "M07-T27", title: "Alifatik, Klorlu ve Kükürtlü Solventlerin Özgül Klinik Bulguları" },
      { topicId: "M07-T28", title: "Boğucu ve İrritan Gazların Fizyopatolojik Sınıflandırması" },
      { topicId: "M07-T29", title: "Pestisit ve Fümigan Zehirlenmelerinde Mekanizma ve Tedavi Yaklaşımı" },
      { topicId: "M07-T28", title: "Karbon monoksitte iki ölçüm neden farklı konuşur?" },
    ],
    questionIds: ["Q080", "Q081", "Q082", "Q083", "Q084", "Q086", "Q087", "Q089", "Q104", "Q217"],
    sources: ["tolueneBiomonitoring", "solventSampling", "tceBiomonitoring", "pesticideSurveillance", "co", "pesticides", "ototoxicants", "hexane", "asphyxiants", "carcinogenAnnex"],
  },
  "fiziksel-etkenler": {
    opening: "Bir pres atölyesinde üç ölçüm yapılmış. İlki vardiya boyu sesi, ikincisi tek bir darbenin tepesini, üçüncüsü alet sapındaki titreşimi gösteriyor. Sayıları küçükten büyüğe sıralamak yeterli olmaz. Hangi büyüklüğün, hangi süre için ölçüldüğünü bilmek gerekir.",
    sections: [
      {
        title: "Gürültüde 80, 85 ve 87 neyi değiştirir?",
        paragraphs: [
          "Günlük kişisel gürültü maruziyetinde en düşük eylem değeri 80, en yüksek eylem değeri 85, sınır değer 87 dB(A)’dır. Darbeli sesin tepe değerleri sırasıyla 135, 137 ve 140 dB(C)’dir. Eylem değerleriyle karşılaştırırken kulak koruyucusunun azaltımı düşülmez. Sınır değerde çalışanın gerçekten yararlandığı koruma dikkate alınır. Alt eylem değeri aşıldığında koruyucu hazır edilir. Üst eylem değerine ulaşıldığında kullanımı gerekir. Eğitim, koruyucu kullanımının başlayacağı günü beklemez.",
          "Gürültüye bağlı işitme kaybı çoğunlukla iki taraflı, yüksek frekanslarda belirgin sensörinöral kayıptır. Tek bir çentik mesleki nedeni kanıtlamaz. Önceki odyogram, iş dışı gürültü ve ototoksik maddeler incelenir. Toluen veya kurşunun eşlik ettiği bir işi yalnız desibel sonucuyla değerlendirmek eksik kalır. Kulaklıktaki etiket değeri çalışanın kulağındaki gerçek azaltımla aynı olmayabilir. Koruyucunun uyumu ve doğru takılması kontrol edilir.",
        ],
      },
      {
        title: "Aletin ivmesi ile günlük maruziyet",
        paragraphs: [
          "El-kol titreşiminde sekiz saate göre eylem ve sınır 2,5 ve 5 m/s², bütün vücutta 0,5 ve 1,15 m/s²’dir. Sabit bir titreşim düzeyi için günlük eşdeğer değer, ivmenin maruziyet süresinin sekiz saate oranının kareköküyle çarpılmasıyla bulunur. Dört saatlik maruziyette ivme, yarımın kareköküyle çarpılır. Bir vardiyadaki farklı el-kol maruziyetlerinin günlük eşdeğerleri üç ve dört ise birleşik karşılık, kareleri toplamının karekökünden beş metre bölü saniye kare çıkar. Soğukta beyazlaşan parmaklar el-kol titreşimini, iş makinesi koltuğundan iletilen titreşim ve bel yakınması bütün vücut maruziyetini düşündürür.",
        ],
      },
      {
        title: "Isı yükü, basınç ve aydınlatma",
        paragraphs: [
          "Sıcak ve nemli bir ortamda ağır iş yapan kişinin ürettiği ısı artarken terin buharlaşması zorlaşır. WBGT ortamın ısı yükünü değerlendirir. Çalışanın bilinç değişikliği, sendelemesi veya nöbeti ise sıcak çarpması düşündürür ve acil yardım ile hızlı soğutma gerektirir. Dalgıçta basınç hızla azalırken çözünmüş gazın kabarcık oluşturması dekompresyon hastalığının temelidir. Aydınlık düzeyinde kullanılan lüks ise yüzeye düşen lümenin metrekareye bölünmesiyle bulunur. Aynı ışık akısı daha geniş bir yüzeye yayılırsa lüks azalır.",
        ],
      },
      {
        title: "Hangi doz, kimin dozu?",
        paragraphs: [
          "Gray dokunun soğurduğu enerjiyle, sievert radyasyonun biyolojik etkisini dikkate alan doz büyüklükleriyle ilgilidir. Becquerel kaynağın aktivitesidir. Çalışanın dozimetresindeki değer hastanın aldığı doz değildir. Radyasyonda süreyi kısaltma, uzaklığı artırma ve zırhlama korunmanın temelidir. Sınır değeri yorumlarken önce ışınlanan bölgeyi ve geçerli düzenlemeyi belirleriz. Radyoloji ve nükleer tıpta Aralık 2025 değişikliğinden sonra doz sınırı için Nükleer Düzenleme Kurumu kuralları esas alınır. İş hijyeninde de duvarın yanına konan ölçerle, çalışanın solunum bölgesindeki kişisel örnekleyici farklı soruları yanıtlar.",
        ],
      },
      {
        title: "Aynı ses düzeyindeki iki makine neden iki kat desibel vermez?",
        paragraphs: [
          "Desibel logaritmiktir. Çalışanın aynı noktasında ayrı ayrı 85 dB oluşturan iki bağımsız ve benzer kaynağın birlikte düzeyi yaklaşık 88 dB olur. Buna karşılık tek bir ölçümden günlük maruziyeti çıkarmak için farklı görevlerde geçirilen süreler de bilinmelidir. Üst eylem değeri aşılmışsa işitme testi yapılır. Alt eylem değeri aşılır ve risk varsa erken tanı için işitme testi hakkı doğar. Odyometride hava yolu eşiği bozulmuş, kemik yolu görece korunmuşsa dış veya orta kulak kaynaklı iletim kaybı düşünülür. Bu örüntü tipik gürültü hasarından farklıdır.",
        ],
      },
      {
        title: "Güneş altında aynı sıcaklık neden daha ağır gelir?",
        paragraphs: [
          "WBGT hesabında doğrudan güneş yükü varsa doğal yaş hazne sıcaklığının yüzde yetmişi, küre sıcaklığının yüzde yirmisi ve kuru termometre sıcaklığının yüzde onu toplanır. Değerler sırasıyla 24, 40 ve 30 °C ise sonuç 27,8 °C’dir. Güneş yükü yoksa doğal yaş hazne ve küre sıcaklıkları 0,7 ve 0,3 ile ağırlıklandırılır. Çalışma temposu, giysi ve sıcağa alışma son kararı etkiler. Odyometride de test koşulları sonucu değiştirebilir. Mesleki gözetimde kullanılan rehberlerde geçici eşik kaymasını azaltmak için gürültüden uzak bir dinlenme aralığı önerilir; sık kullanılan referans 14 saattir.",
        ],
      },
      {
        title: "Bir ölçüm raporu nasıl okunur?",
        paragraphs: [
          "Sabit bir noktada ölçülen değer, o noktadaki ortamı tarif eder. Vardiya boyunca farklı işlerde çalışan birinin maruziyetini değerlendirmek için kişisel örnekler ve iş süreleri gerekir. Ölçümü yetkili laboratuvar yapar. Sonucu yasal sınırla karşılaştırıp ek önleme işveren karar verir. Yalnız Ek bir dışındaki parametreleri isteyen bir laboratuvar, yeterlik belgesi alırken bunların en az biri için akredite olmalıdır.",
        ],
      },
      {
        title: "Süreyi ölçümden önce mi sonra mı sayıyoruz?",
        paragraphs: [
          "Bir laboratuvar pazartesi ölçüm yapacaksa ölçümü en az üç gün önce bildirir. Ölçüm raporu yayımlandığında sonuçları sisteme girmek için on gün vardır. Bir cihaz değişikliğinde süre otuz gün, TÜRKAK’ın bir metodu askıya alması durumunda on beş gündür. Sürenin başlangıcı, işin planı mı yoksa gerçekleşmiş bir olay mı sorulduğuna göre değişir.",
        ],
      },
    ],
    topicIds: ["M08-T30", "M08-T31", "M08-T32", "M08-T33", "M08-T33B"],
    tables: [
      { topicId: "M08-T33B", title: "İş hijyeni ölçümünün planı, yetkisi ve kaydı" },
      { topicId: "M08-T30", title: "Aynı desibel sayısı hangi ölçüme ait?" },
      { topicId: "M08-T30", title: "Gürültü Yönetmeliği Eylem ve Sınır Değerleri" },
      { topicId: "M08-T31", title: "Titreşim Maruziyet Eylem ve Sınır Değerleri (8 Saatlik)" },
      { topicId: "M08-T32", title: "Fiziksel Ortam Ölçüm Cihazları ve Termal / Basınç Patolojileri" },
      { topicId: "M08-T32", title: "WBGT hesabında termometrelerin payı" },
      { topicId: "M08-T33", title: "Doz sınırları ve 33109 sonrası hizmet kuralları" },
      { topicId: "M08-T33", title: "Doz sınırı ile incelemeyi başlatan düzey" },
      { topicId: "M08-T30", title: "Gürültüye çözücü veya gaz eşlik ediyorsa" },
      { topicId: "M08-T33B", title: "İş Hijyeni Laboratuvarı Belge Süreleri ve Akreditasyon" },
    ],
    questionIds: ["Q091", "Q092", "Q094", "Q095", "Q096", "Q097", "Q099", "Q105", "Q184", "Q241"],
    sources: ["noise", "vibration", "heat", "heatIllness", "radiation", "nuclearMed", "hygieneLab", "hearingFit", "hygieneChange", "labAuthorization", "radiology2025", "nuclearMedicine2025"],
  },
  "mesleki-enfeksiyonlar": {
    opening: "Bir hemşire eline kullanılmış iğne battığını bildiriyor. Görüşmenin amacı hızla üç bilgiyi tamamlamaktır. Nasıl bir temas oldu, kaynak hakkında ne biliniyor ve çalışanın önceki bağışıklığı belgeli mi? Aynı iğne teması hepatit B, hepatit C ve HIV için farklı kararlara götürür.",
    sections: [
      {
        title: "İlk değerlendirme ve üç ayrı yol",
        paragraphs: [
          "Yaralanan bölge su ve sabunla yıkanır, mukozal sıçramada suyla durulanır. Olay gecikmeden bildirilir ve tıbbi değerlendirme başlar. Hepatit B’de aşı serisi, belgelenmiş anti-HBs yanıtı ve kaynak kişinin durumu birlikte değerlendirilir. Belgelenmiş koruyucu yanıtı olan kişiyle aşı yanıtı hiç ölçülmemiş kişiye aynı işlem uygulanmaz.",
          "Hepatit C için rutin temas sonrası koruyucu ilaç önerilmez. Başlangıç değerlendirmesinden sonra izlem gereken kişide 3–6 haftada HCV RNA ve 4–6 ayda antikor temelli son kontrol yapılır. Başlangıç antikoru pozitif kişide izlem yolu RNA sonucuna göre değişir. HIV profilaksisi ise zaman duyarlıdır. Endikasyon varsa en kısa sürede başlanır, olağan üst zaman sınırı 72 saat ve önerilen süre 28 gündür. Uygun test ve tedavi kararları yetkili klinikle birlikte alınır.",
        ],
      },
      {
        title: "İşin adı yerine temas biçimini sormak",
        paragraphs: [
          "Hayvan doğumuna yardım eden kişide ateş ve eklem ağrısı brusellozu; kirli suyla temas sonrası baldır ağrısı ve gözlerde kızarıklık leptospirozu düşündürür. Ormanda çalışan birinde kene temasından sonra genişleyen deri lezyonu Lyme hastalığına işaret edebilir. Histoplazmoz bir mantar hastalığıdır. Coğrafya ve mesleki çevre tanısal olasılığı değiştirir. Tek bir belirti veya yalnızca meslek unvanı etkeni belirlemez.",
        ],
      },
      {
        title: "Solunan etken ve işyerinde korunma",
        paragraphs: [
          "Bulaştırıcı akciğer tüberkülozunda hava yolu önlemleri önemlidir. Uygun izolasyon, havalandırma ve sağlık çalışanına uygunluğu sınanmış solunum koruyucusu birlikte düşünülür. Biyolojik etken yönetmeliğinde risk grubu hastalık oluşturma, çalışanlara tehlike, topluma yayılma ve etkili korunma veya tedavinin varlığıyla ilgilidir. İşyerindeki kişisel risk ise yapılan göreve, temasın niteliğine ve alınmış önlemlere de bağlıdır.",
        ],
      },
      {
        title: "Tetanozda aşıyla immünoglobulinin görevleri",
        paragraphs: [
          "Aşı zaman içinde aktif bağışıklık kazandırır. Tetanoz immünoglobulini gerektiğinde hazır antikor sağlar. Temiz küçük yara ile kirli veya büyük yara için eşikler değişir. Temel serisi tamamlanmış kişide temiz küçük yarada son dozdan en az on yıl, kirli veya büyük yarada en az beş yıl geçmişse rapel gündeme gelir. Eksik veya bilinmeyen seride yara türü immünoglobulin kararını da değiştirir. Kirli veya büyük yarada ağır bağışıklık yetmezliği ve HIV ayrıca değerlendirilir. Metalin pası karar ölçütü değildir. Paslanmamış bir cisim de derin bir delici yara açabilir. Hepatit A ve B için aşı bulunur. Hepatit C’de aşı bulunmaması, temas sonrasındaki test izlemini özellikle önemli kılar.",
        ],
      },
      {
        title: "Aşı kartında yalnızca ilk doz yazıyorsa ne anlaşılır?",
        paragraphs: [
          "Tek doz, tetanoz temel serisinin tamamlandığını göstermez. Daha önce aşılanmamış erişkin sağlık çalışanında üç dozluk Td serisinde ilk iki doz arasında en az bir ay, ikinciden sonra en az altı ay bırakılır. Yaralanma anında kişinin eksik serisi ayrıca tamamlanır. Kuduz riskli bir hayvan temasında ise yara bakımı ve temas kategorisine göre aşı ve gerektiğinde immünoglobulin değerlendirmesi farklı bir algoritmaya aittir.",
        ],
      },
      {
        title: "Pozitif test sonucu hangi tarihe ait?",
        paragraphs: [
          "Hepatit B aşısı anti-HBs yanıtı oluşturur, anti-HBc oluşturmaz. Anti-HBc doğal virüsle karşılaşmayı gösterir. Akut enfeksiyonun pencere döneminde IgM anti-HBc önemli ipucudur. Temastan sonra hepatit B immünoglobulini verilmişse erken ölçülen anti-HBs pasif antikordan gelebilir. Tüberküloz taramasında pozitif IGRA aktif hastalık ile latent enfeksiyonu tek başına ayıramaz; belirtiler, akciğer grafisi ve gerektiğinde ileri inceleme gerekir. Mesleki HIV temasında 2025 ABD kılavuzu son testi temastan 12 hafta sonra antijen/antikor ve nükleik asit testiyle tarif eder. Tedaviye geç başlanması veya doz kaçırılması ara test planını etkiler.",
        ],
      },
    ],
    topicIds: ["M09-T34", "M09-T35", "M09-T36", "M09-T36B"],
    tables: [
      { topicId: "M09-T36", title: "Benzer ateş tablolarında maruziyetin ayırıcı özelliği" },
      { topicId: "M09-T36", title: "Türkiye Ek-2 D grubunda alt başlık ve yükümlülük" },
      { topicId: "M09-T36B", title: "Yaranın görünümü ve tetanoz takvimi" },
      { topicId: "M09-T35", title: "Kan Yoluyla Bulaşan Başlıca Enfeksiyonlarda Temas Sonrası Yönetim" },
      { topicId: "M09-T35", title: "Mesleki temastan sonra test sonucunu nasıl okuruz?" },
      { topicId: "M09-T36", title: "Başlıca Mesleki Zoonozların Sektörel ve Klinik Özeti" },
      { topicId: "M09-T36", title: "İş öyküsü enfeksiyon şüphesini nasıl değiştirir?" },
      { topicId: "M09-T36", title: "Açık alanda çalışan iki kişide farklı enfeksiyonlar" },
      { topicId: "M09-T36B", title: "Yaralanmada tetanoz profilaksisi (temel seri ve son doz)" },
      { topicId: "M09-T34", title: "Biyolojik Etken Risk Grupları (Grup 1–4)" },
      { topicId: "M09-T36B", title: "Tetanozda primer seri, rapel ve yara koruması" },
      { topicId: "M09-T36B", title: "Tıbbi Atık (29959 RG), Gıda Zehirlenmeleri, KETEM ve Hastane Renk Kodları" },
      { topicId: "M09-T36", title: "Türkiye kuduz rehberinde kararı değiştiren bilgiler" },
      { topicId: "M09-T36B", title: "Tıbbi Atıkların Ayrıştırılması ve Depolama Standartları" },
    ],
    questionIds: ["Q111", "Q113", "Q114", "Q115", "Q117", "Q120", "Q185", "Q186", "Q210", "Q391"],
    sources: ["bio", "rabies", "whoRabies", "hbv", "hcv", "hiv", "tb", "vaccination", "tetanus", "annex", "qFever", "foodSample", "foodDiagnosis", "hospitalQuality", "zeroWasteColors"],
  },
  "ergonomi-ve-ruh-sagligi": {
    opening: "Aynı ağırlıktaki iki kutudan birini gövdeye yakın, diğerini kollar açıkken kaldırmayı düşünün. Belin karşılaması gereken moment değişir. Ergonomi, ağırlık kadar erişme mesafesini, kavramayı, tekrarı, dinlenmeyi ve işin nasıl düzenlendiğini inceler.",
    sections: [
      {
        title: "Parmakların dağılımı sinirin yolunu anlatır",
        paragraphs: [
          "Başparmak, işaret ve orta parmakta gece belirginleşen uyuşmada karpal tünelde median sinir basısı düşünülebilir. Serçe parmakta ve yüzük parmağının ona bakan yarısında yakınma ulnar sinir alanına uyar. Dirseğe dayanma kübital tüneli, avuç içinin bileğe yakın bölümüne bası Guyon kanalını düşündürebilir. Başparmak tarafında kavramayla artan ağrı De Quervain’de tendon bölmesini, parmağı açarken takılma ise tetik parmakta fleksör tendon ile A1 makarası ilişkisini akla getirir. Tek bir manevra bütün tanıyı taşımaz.",
        ],
      },
      {
        title: "Ölçü kime göre yapılır?",
        paragraphs: [
          "Kumanda düğmesine kısa erişimli çalışanın da yetişmesi gerekir. Geçiş açıklığında ise geniş omuzlu kişiyi hesaba katarız. Hedefin tek taraftan yüzde doksanını karşılamak ile ortadaki yüzde doksanı içine alan bir aralık hesaplamak farklı işlemlerdir. Normal dağılan bir ölçüde P90 için ortalamaya yaklaşık 1,28 standart sapma eklenir. Ortadaki yüzde doksanın üst ucu ise P95’tir. Tablodaki örneği iki yoldan hesaplayınca fark görülür. Gerçek tasarımda giysi, hareket ve ayarlanabilirlik de önemlidir.",
        ],
      },
      {
        title: "Yoğunluk, karar yetkisi ve ödül",
        paragraphs: [
          "Karasek modelinde yüksek talebe düşük karar serbestisi eşlik ederse iş gerilimi artar. Çaba–ödül modelinde ise kişi çok emek harcarken karşılığında az ücret, takdir veya güvence alır. Birbirine uymayan iki talimat rol çatışmasıdır. Hangi görevin kimde olduğunun bilinmemesi rol belirsizliğidir. Bu koşulları düzeltmek için görev tanımını ve iş dağılımını değiştirmek gerekebilir.",
        ],
      },
      {
        title: "İşe uygunluğu bir tanı adına indirgememek",
        paragraphs: [
          "Kontrolsüz bilinç kaybı riski olan vinç operatörü ile aynı sağlık sorunu bulunan masa başı çalışanın görev riskleri farklıdır. Karar kişinin işlevi, tedavisi, görevin tehlikesi ve olası uyarlamalara dayanır. Geçici kısıtlama ve yeniden değerlendirme tarihi belirlenebilir. Tükenmişlikte duygusal tükenme, duyarsızlaşma ve kişisel başarı duygusunda azalma birlikte incelenir. Tek bir iş anlaşmazlığıyla sistematik psikolojik taciz farklı biçimde değerlendirilir. Çalışanı dinlemek kadar işyerindeki tekrar örüntüsünü ve örgütsel koşulları görmek önemlidir.",
        ],
      },
      {
        title: "Bir ergonomi puanı tanı koydurur mu?",
        paragraphs: [
          "RULA üst ekstremiteyi, REBA tüm vücudun duruşunu değerlendirmede kullanılan gözlemsel yöntemlerdir. NIOSH kaldırma denkleminde kaldırılan gerçek yük, önerilen ağırlık sınırına bölünür. Örneğin 16 kg yük için önerilen sınır 8 kg ise kaldırma indeksi 2’dir. Bu, işin yeniden tasarlanmasına gerek olabileceğini gösterir. Çalışanda bel fıtığı bulunduğunu veya her işçinin aynı ağırlığı güvenle kaldırabileceğini göstermez.",
        ],
      },
      {
        title: "Sürücünün uykululuğu neden yalnız kendisini ilgilendirmez?",
        paragraphs: [
          "Ağır gündüz uykululuğu ve direksiyonda dalma, çalışan kadar yolcular için de risktir. Obstrüktif uyku apnesi şüphesinde uyku değerlendirmesi ve gerektiğinde polisomnografi planlanır. Sürüş görevi için geçici kısıtlama ve yeniden değerlendirme gerekebilir. İşverene verilecek bilgi, kişinin o sırada güvenle yapabileceği iş ve kısıtın takibidir. Çalışanın hastalık öyküsünü ekibe açıklamak bir korunma önlemi değildir.",
        ],
      },
    ],
    topicIds: ["M10-T37", "M10-T38", "M10-T40B", "M06-T25B"],
    tables: [
      { topicId: "M10-T37", title: "Ağrının yeri ve işin hareketi hangi yapıyı düşündürür?" },
      { topicId: "M10-T37", title: "Bir açıklık için 90. yüzdelik nasıl bulunur?" },
      { topicId: "M10-T37", title: "Elde yakınma nerede başlıyor?" },
      { topicId: "M10-T37", title: "Ergonomik Risk Değerlendirme Yöntemleri Özeti" },
      { topicId: "M10-T38", title: "Psikososyal Stres Modelleri ve Klinik Kavramlar Özeti" },
      { topicId: "M10-T40B", title: "İşyerinde Ruh Sağlığı, Bağımlılık ve Sağlığı Geliştirme Özeti" },
      { topicId: "M06-T25B", title: "Sistem Bazlı Mesleki Toksikoloji Eşleştirme Tablosu" },
      { topicId: "M06-T25B", title: "Karaciğer enzimi hangi soruya yanıt vermez?" },
    ],
    questionIds: ["Q121", "Q122", "Q123", "Q124", "Q125", "Q146", "Q180", "Q267", "Q283", "Q372"],
    sources: ["carpalTunnel", "deQuervain", "lifting", "muscular", "harassment", "ethics", "percentiles", "humanDesign", "mskGuide"],
  },
  "ozel-gruplar-ve-beslenme": {
    opening: "Gece vardiyasındaki gebe bir çalışan için yalnızca “çalışabilir” veya “çalışamaz” demek yetersiz kalır. Görevin hangi bölümünde neyle karşılaştığı, gündüze geçiş olanağı ve çalışma süresi birlikte kararı belirler.",
    sections: [
      {
        title: "Gebelikte ve emzirmede çalışma",
        paragraphs: [
          "Gece çalışması sorusunda yönetmeliğin adını okumak sonucu değiştirir. Gebe veya Emziren Kadınlar Yönetmeliği m.8, gebeliği raporla saptanan çalışanın gece çalışmaya zorlanamayacağını söyler. Gece Postaları Yönetmeliği m.9 ise bu dönemde gece postasında çalıştırılmayı yasaklar. Doğumdan sonraki ilk yıl gece çalışması yasaktır. Sonrasında sağlık raporunda sakıncalı bulunan dönem için koruma sürer. Emziren çalışanın gece postasında işyeri hekimi raporuyla altı ay daha çalıştırılmaması ayrıca düzenlenmiştir. Gebe veya emziren çalışanın günlük üst sınırı 7,5 saattir.",
          "4857 kapsamındaki işçide 2026 değişikliği sonrası analık süresi tekil gebelikte doğumdan önce sekiz ve doğumdan sonra on altı haftadır. Çoğul gebelikte doğum öncesine iki hafta eklenir. Erken doğumda kullanılamayan doğum öncesi süre doğum sonrasına aktarılır. Bir yaşından küçük çocuk için günlük toplam bir buçuk saat süt izni çalışma süresinden sayılır. Analık sonrasında haftalık sürenin yarısı kadar ücretsiz izin kullanılırken ayrıca süt izni uygulanmaz. Emzirme odası ve yurt yükümlülüğündeki sayı ise toplam çalışan sayısıyla karıştırılmamalıdır.",
        ],
      },
      {
        title: "Yaş, engellilik ve vardiya",
        paragraphs: [
          "Çocuk veya genç işçinin yapabileceği iş yaşına, eğitim durumuna ve işin niteliğine bağlıdır. Okula devam eden çocuk için ders dönemindeki süreyi yetişkin işçinin haftasıyla karşılaştırmak hatalı olur. Engelli işçi istihdamında aynı işverenin aynı il içindeki işyerleri birlikte değerlendirilir. Elli veya daha fazla işçide özel sektörde yüzde üç, kamuda yüzde dört engelli işçi yükümlülüğü vardır. İşe uygunluk kararında bireyin işlevi ve yapılabilecek düzenleme yine ayrıca incelenir.",
          "Gece vardiyası uyku zamanını ve yemek düzenini değiştirir. Gece ekibinin sağlıklı öğüne ulaşamadığı bir işyerinde yalnız beslenme eğitimi vermek sorunun küçük bir kısmına dokunur. Menü, öğün saati, temiz su, işin enerji yükü ve çalışanların görüşü birlikte ele alınır.",
        ],
      },
      {
        title: "Bir yemekten sonra birkaç kişi hastalanırsa",
        paragraphs: [
          "Yemek yiyenlerin kaçının hastalandığı ile yemeyenlerin kaçının hastalandığı ayrı hesaplanır. Örneğin bir yemeği yiyen 40 kişiden 20’si, yemeyen 60 kişiden 3’ü hastaysa atak oranları yüzde 50 ve yüzde 5’tir. Aradaki fark o yemeği araştırmaya yöneltir. Etkeni tek başına kanıtlamaz. Belirtilerin başlangıcı, ortak menü, soğuk zincir ve yetkili ekiplerin değerlendirmesiyle birlikte anlam kazanır. Yalnızca hasta olanlara ne yediklerini sormak doğru paydayı vermez.",
        ],
      },
      {
        title: "Tarama muayenesinde tek bir yüksek sonuç ne söyler?",
        paragraphs: [
          "Muayenehanede 146/84 mmHg ölçülürse sistolik değer yüksek olduğu için değerlendirme gerekir. Diyastolik değerin aynı anda 90 olması şart değildir. Acil bulgu yoksa uygun teknikle tekrarlanan ya da evde veya ambulatuvar ölçümlerle doğrulama önemlidir. Benzer biçimde belirtisiz erişkinde tek bir yüksek açlık glukozunu kesin tanı saymadan doğrulama yapılır. Sağlık sonucu ile kişinin bir görevde güvenle çalışıp çalışamayacağı ayrı kararlardır.",
        ],
      },
      {
        title: "Yemek ve dinlenme saatleri kimin için düzenleniyor?",
        paragraphs: [
          "Okula gitmeyen ve temel eğitimini tamamlamış çocuk işçide genel sınır günde yedi, haftada otuz beş saattir. On beş yaşını tamamlamış genç işçide günlük süre sekiz, haftalık süre kırk saate kadar çıkabilir. Çocuk ve genç işçilerde 24 saatte kesintisiz en az 14 saat dinlenme ve en az 40 saat kesintisiz hafta tatili önemlidir. Dört saatten yedi buçuk saate kadar işte bir saatlik ara dinlenmesi ortada verilir. En az 20 günlük yıllık izin kural olarak kesintisiz kullandırılır. Çalışanın yararına ve kendi isteğiyle en çok ikiye bölünebilir. Gebe veya emziren çalışanda uyarlama yetmezse ücret kaybı olmadan daha hafif iş ve bu da mümkün değilse isteğe bağlı ücretsiz izin değerlendirilir. Emzirme odasında 100–150 kadın çalışan, çocuk bakım yurdunda 150’den fazla kadın çalışan eşiği vardır. Aynı işverenin belediye ve mücavir alan sınırları içindeki işyerleri birlikte sayılır.",
        ],
      },
      {
        title: "İşyerini çalışana uyarlamak",
        paragraphs: [
          "Engelli istihdamı sorusunda önce genel kotanın mı, korumalı işyeri statüsünün mü sorulduğuna bak. Elli veya daha fazla işçide engelli kotası özel sektörde yüzde üç, kamuda yüzde dörttür. Korumalı işyeri ise ayrı bir statüdür. En az beş uygun engelli çalışan bulunur ve bu çalışanlar toplam işçilerin en az yarısını oluşturur.",
        ],
      },
    ],
    topicIds: ["M10-T39", "M10-T40", "M09-T36C"],
    tables: [
      { topicId: "M09-T36C", title: "Kanlı ishal, ateş ve yüksek riskli gıdalar" },
      { topicId: "M10-T40", title: "İş yükü, besin çeşitliliği ve güvenli yemek" },
      { topicId: "M10-T40", title: "Engelli istihdamında kota, makul düzenleme ve korumalı işyeri" },
      { topicId: "M10-T39", title: "Gece postası, iş değişikliği ve gebelik izlemi" },
      { topicId: "M10-T39", title: "Bir yaşından küçük çocuğu olan işçinin iki ayrı hakkı" },
      { topicId: "M10-T40", title: "Yemekhaneyi değerlendirirken menünün ötesinde" },
      { topicId: "M10-T40", title: "Periyodik muayenede sınır üstü tek ölçüm" },
      { topicId: "M10-T39", title: "Çocuk ve Genç İşçi Çalışma Limitleri (4857 m.71)" },
      { topicId: "M10-T40", title: "Özel Gruplar, Vardiya Ergonomisi ve İş Ağırlığına Göre Kalori Gereksinimi" },
      { topicId: "M09-T36C", title: "İşyeri Yemekhanelerinde Gıda Zehirlenmesi Etkenlerinin Karşılaştırılması" },
    ],
    questionIds: ["Q126", "Q127", "Q128", "Q147", "Q242", "Q243", "Q277", "Q339", "Q371", "Q397"],
    sources: ["pregnant", "familyLeave", "labour", "foodSymptoms", "catering", "nightCancer", "pregnancyAnnex", "nightPosts", "shelteredWork", "tuber", "foodEnergy", "whoFood", "youngWorkerRules", "drinkingWater", "waterReport", "foodSample", "foodDiagnosis"],
  },
  "teknik-guvenlik": {
    opening: "Sarı üçgende ele ve yüzeye damlayan sıvı tehlikeyi haber verir. Kimyasalın ambalajında benzer çizim kırmızı eşkenar dörtgen içindeyse ürün etiketine bakıyoruz. Şekil ve bağlam, aynı çizime benzeyen iki simgenin neden farklı yerlerde bulunduğunu açıklar.",
    sections: [
      {
        title: "İşaret ve donanım",
        paragraphs: [
          "Sarı üçgen uyarır, mavi daire zorunlu davranışı bildirir. Mavi daire yalnız kişisel koruyucu kullanımını göstermez. Yaya yolunu kullanma da zorunlu davranış olabilir. Yeşil kare veya dikdörtgen acil çıkış ya da ilkyardım, kırmızı kare veya dikdörtgen yangınla mücadele ekipmanı için kullanılır. Kırmızı çember ve çapraz çizgi ise yasaklamadır.",
          "Toz filtresi, çözücü buharına karşı kendiliğinden koruma sağlamaz. Filtre ortama oksijen de kazandırmaz. Bu ayrım özellikle tank, kuyu ve benzeri kapalı alanlarda önemlidir. Normal görünen tek bir oksijen ölçümü diğer gaz tehlikelerini, hareketli ekipmanı veya göçük riskini dışlamaz. Uygun giriş düzeni, gözetim ve kurtarma planı gerekir.",
        ],
      },
      {
        title: "Yangın ve acil durum görevlileri",
        paragraphs: [
          "Yangın sınıfı yanan maddeye göre belirlenir. Katılar A, yanıcı sıvılar B, gazlar C, metaller D, pişirme yağları F sınıfına örnektir. Gerilim altındaki elektrik donanımı söndürücü seçimini etkiler; TS EN 2’de ayrıca bir E sınıfı yoktur. Çember üzerinde alev işaretli oksitleyici bir madde başka maddelerin yanmasını şiddetlendirebilir.",
          "Destek elemanı ile sertifikalı ilkyardımcının hesapları ayrıdır. Örneğin çok tehlikeli işyerinde söndürme, kurtarma ve koruma ekiplerinin her biri için her 30 çalışana kadar bir destek elemanı gerekir. Bir sonraki grup için bir kişi daha eklenir. On kişiden az çalışanı olan işyerinde bu görevleri yürütmek üzere bir kişinin görevlendirilmesi yeterli olabilir. İlkyardımcı sayısı ayrı hesaplanır. Çok tehlikeli sınıfta 85 çalışana üç söndürme destek elemanı ve dokuz ilkyardımcı gerekir. Plan ve tatbikatın yenileme süreleri de ayrı yükümlülüklerdir. Maden işyerine özel kuralda plan altı ayda bir yenilenir, tatbikat en geç altı ayda bir yapılır.",
        ],
      },
      {
        title: "Sektör değişince sorulan ayrıntı da değişir",
        paragraphs: [
          "Madende yer altı koşulları, yapı işinde yüksekte çalışma ve düşmeyi önleme, balıkçı gemisinde içeridekinin özel ekipman aramadan kapıyı açabilmesi ayırt edici örneklerdir. Büyük endüstriyel kazalarda kuruluşun kapsamı tehlikeli maddenin niteliği ve miktarıyla ilişkilidir. Normal bir işyerinin acil durum planı ile üst seviyeli kuruluşun güvenlik raporu farklı belgelerdir. Elektrik temasında ise küçük bir cilt izi derin doku hasarını dışlamaz. Önce olay yerinin güvenliği sağlanır.",
        ],
      },
      {
        title: "Yanıcı gaz, oksitleyici gaz ve patlayıcı ortam nasıl ayrılır?",
        paragraphs: [
          "Asetilen yanıcı bir gazdır. Oksijen yanmayı destekleyen oksitleyicidir. Bir gaz tüpü simgesi ise gazın basınç altında olduğunu bildirir. Patlayıcı ortam sınıflamasında gaz ve buhar için 0, 1 ve 2; yanıcı toz için 20, 21 ve 22 kullanılır. Sınıf, tehlikeli atmosferin bulunma sıklığı ve süresiyle ilgilidir. Sıvının parlama noktasıyla kaynama noktasının farklı işlev gördüğü güncel SEA sınıfları da karşılaştırma tablosunda görülebilir.",
        ],
      },
      {
        title: "Etiketten acil çıkışa hangi bilgi taşınır?",
        paragraphs: [
          "Kimyasal etikette H ile başlayan zararlılık ifadelerinin 200’lü grubu fiziksel, 300’lü grubu sağlık, 400’lü grubu çevre tehlikelerine ilişkindir. P ifadeleri ise alınacak önlemleri anlatır. Yangında acil çıkış kapısının dışarı açılması ve kaçışı engelleyecek biçimde kilitli olmaması gerekir. Dinlenme yerinde işin niteliği gerektiriyorsa ondan az çalışan olsa da uygun yer sağlanır. Çok tehlikeli işyerinde 85 çalışan için her acil görev ekibinde en az üç, ilkyardımda ise en az dokuz kişi hesabı çıkar. Sonuçları yukarı yuvarlama sebebi son gruptaki çalışanların da korunmasıdır.",
        ],
      },
      {
        title: "Teknik soruda hangi ölçü ve hangi yönetmelik?",
        paragraphs: [
          "Yangın tahliyesinde önce yapının yeni mi mevcut mu olduğuna bak. Yeni yapıdaki kaçış kapısının asgari net ölçüsü seksene iki yüz santimetredir. Basınçlı kap sorusunda ise yıllık kontrolü, en geç üç yılda bir yapılan veya önemli onarım sonrasındaki dayanım testinden ayır. Üretim standardında değer yoksa bir buçuk katsayısı bu ikinci testte azami basınca uygulanır.",
        ],
      },
    ],
    topicIds: ["M12-T45", "M12-T46", "M12-T47", "M12-T47B"],
    tables: [
      { topicId: "M12-T47B", title: "Yeraltı kömür madeninde tahliye planını okumak" },
      { topicId: "M12-T46", title: "Levhanın şekli ve asgari renk alanı" },
      { topicId: "M12-T45", title: "Yangında çıkış, aydınlatma, söndürücü ve yağmurlama" },
      { topicId: "M12-T46", title: "Koruyucuyu ekipmana, işareti karara göre seçmek" },
      { topicId: "M12-T45", title: "Binada yangın çıktığında güvenli kaçışı sağlayan ayrıntılar" },
      { topicId: "M12-T47B", title: "Büyük kaza öncesi bildirim, hazırlık ve denetim" },
      { topicId: "M12-T47B", title: "Bir ekipmanın imalatı ve işyerindeki kontrolü" },
      { topicId: "M12-T47B", title: "Büyük kaza senaryosu ile raporun güncellenmesi" },
      { topicId: "M12-T45", title: "Acil Durum Destek Elemanı (30-40-50) ve İlkyardımcı (10-15-20) Oranları" },
      { topicId: "M12-T46", title: "Kişisel koruyucuyu maruziyet yoluna göre seçmek" },
      { topicId: "M12-T47", title: "SEA/CLP Alevlenir Sıvılar, ATEX Bölgeleri ve Kapalı Alan / Elektrik Sınırları" },
      { topicId: "M12-T47B", title: "BEKRA kapsamını belirlerken tesis içindeki faaliyete bakmak" },
      { topicId: "M12-T47B", title: "Balıkçı gemisinde kapı, güverte ve hava koşulları" },
      { topicId: "M12-T46", title: "Teknik Güvenlik Standartları: Filtreler, Tüpler, ATEX Kategorisi, Elektrik ve Yapı" },
      { topicId: "M12-T47", title: "Elektrik Güvenliği, Kapalı Alanlar, Kaynak ve El Aletleri Teknik Eşikleri" },
      { topicId: "M12-T47B", title: "Maden İşyerleri Gaz Sınır Değerleri (Ek-3 m.8.5)" },
      { topicId: "M12-T47B", title: "Maden ve Yapı İşleri (Ek-4/Ek-5) ile Yüksekte Çalışma Teknik Standartları" },
      { topicId: "M12-T47B", title: "2026’da yayımlanan iki düzenlemenin yürürlük takvimi" },
      { topicId: "M12-T46", title: "TS EN 14387 Gaz Filtresi Renk Kodları ve EN 149 Partikül Sınıfları" },
      { topicId: "M12-T47", title: "Etikette alev ile çember üstündeki alev" },
    ],
    questionIds: ["Q138", "Q139", "Q141", "Q142", "Q144", "Q151", "Q152", "Q194", "Q273", "Q374"],
    sources: ["risk", "emergency", "signs", "signsAnnex", "liftInspection", "examCutoff", "ghs", "confined", "majorAccidents", "fishing", "equipmentUpdate", "equipmentAnnex", "pressureEquipment", "pressureEquipmentDirective", "simplePressureDirective", "fireBuilding", "machineSafetyUse", "ppeConformity", "equipmentNotice2025", "miningEmergency"],
  },
  "epidemiyoloji-ve-tarama": {
    opening: "Bir taş ocağında bugün 500 çalışanın 40’ında işitme kaybı görülmüş. Bu bilgi, o gün problemin ne kadar yaygın olduğunu anlatır. Bir yılda kaç kişinin ilk kez hastalandığını söyleyebilmek için başlangıçta hastalığı olmayan kişileri ve izlem süresini bilmemiz gerekir.",
    sections: [
      {
        title: "Önce payda",
        paragraphs: [
          "Var olan olguların topluluğa oranı prevalanstır. Örnekte yüzde sekizdir. Belirli süredeki yeni olguları, başlangıçta risk altında olan kişilere bölersek kümülatif insidansı buluruz. Herkes aynı süre izlenmemişse yeni olguların toplam kişi-zamana bölünmesiyle insidans hızı hesaplanabilir. Olgu fatalitesinde ölen olguları bütün olgulara böleriz. Orantılı ölümde o nedenden ölenleri tüm ölümlere, nedene özgü ölüm hızında ise ilgili nüfusa oranlarız. Aynı on ölüm, soruya göre üç ayrı payda gerektirir.",
        ],
      },
      {
        title: "Araştırmanın adı, kişilerin nasıl seçildiğinde gizlidir",
        paragraphs: [
          "Kohortta başlangıç grupları maruziyete göre kurulur. Hastalığın sonra ortaya çıkışı incelenir. Bütün veriler eski kayıtlardan alınmış olsa da bu bir kohort olabilir. Vaka-kontrolde seçim hastalık durumuna göre yapılır ve geçmiş maruziyet karşılaştırılır. Kontroller vakaların çıktığı kaynak topluluğu temsil etmelidir. Kesitsel çalışmada maruziyet ve sağlık durumu aynı dönemde ölçülür. Hasta çalışanların işi bırakmış olması, yalnız bugünkü çalışanlara bakan araştırmada riski olduğundan düşük gösterebilir.",
        ],
      },
      {
        title: "Duyarlılık ve öngörü değeri",
        paragraphs: [
          "Duyarlılık, gerçekten hasta olanlar içinde testi pozitif çıkanların oranıdır. Özgüllük, sağlıklı olanlar içinde negatif çıkanların oranıdır. Pozitif öngörü değeri ise test sonucu pozitif olan grupta gerçekten hastaların payıdır. Yüz kişide 10 hasta bulunsun. Dokuz hasta pozitif ve 90 sağlıklının dokuzu yanlış pozitifse duyarlılık yüzde doksan, pozitif öngörü değeri 9/18 yani yüzde ellidir. Nadir bir hastalıkta pozitif taramanın neden doğrulama gerektirebildiği bu sayılarda görülür.",
        ],
      },
      {
        title: "Sonucu işe yarar hâle getirmek",
        paragraphs: [
          "İki grupta risk yüzde 10 ve yüzde 5 ise risk oranı iki, mutlak fark beş yüzde puanıdır. Güven aralığının genişliği tahminin belirsizliğini gösterir. Bir ilişki tek başına nedensellik kanıtı değildir. Programın başarısında da benzer bir ayrım vardır. Eğitime kaç kişinin katıldığı erişimi, kişinin koruyucuyu doğru takabildiğinin gözlenmesi beceriyi ölçer. Daha az işitme kaybı gelişip gelişmediğini anlamak için zaman içinde sağlık sonuçlarını izlemek gerekir. Kişisel sonuç çalışana, kimliği açığa çıkarmayan toplu bulgular ise çalışanlar ve yönetimle paylaşılır.",
        ],
      },
      {
        title: "Hangi istatistik sorusunda medyan daha açıklayıcıdır?",
        paragraphs: [
          "Beş çalışanın istirahat süreleri 1, 2, 2, 3 ve 32 gün olsun. Aritmetik ortalama 8 gün, sıralı serinin ortasındaki medyan 2 gündür. Uzun tek bir istirahat ortalamayı yukarı çekmiştir. İki grup karşılaştırılırken ölçümün türü, dağılım ve gözlemlerin eşleştirilmiş olup olmadığı test seçimini etkiler. Bir p değeri, gözlenen farkın büyüklüğünü veya klinik önemini tek başına vermez.",
        ],
      },
      {
        title: "Sayıları bir müdahale kararına çevirmek",
        paragraphs: [
          "Bir yıllık hastalanma riski müdahaleyle yüzde ondan yüzde beşe inerse mutlak azalma beş yüzde puanıdır. Aynı koşullarda ve aynı süre içinde bir olguyu önlemek için gereken sayı 1 / 0,05 = 20’dir. Maruz kalanlarda atfedilen pay ise ayrı ölçüdür. Nedensel ilişki varsayımıyla (RR − 1) / RR olarak hesaplanır. Vaka-kontrolde olağan karşılaştırma odds oranıdır. Vakalarda maruz kalan/kalmayan sayıları 30/10, kontrollerde 15/15 ise oran (30 × 15) / (10 × 15) = 3’tür. Bu sonuç hastalığın toplumdaki sıklığını vermez.",
        ],
      },
    ],
    topicIds: ["M11-T41", "M11-T42", "M11-T42B", "M11-T43"],
    tables: [
      { topicId: "M11-T43", title: "Yetişkin eğitiminde bilgi, tutum ve beceriyi görmek" },
      { topicId: "M11-T42B", title: "Yüz olgu, on ölüm ve üç ayrı payda" },
      { topicId: "M11-T41", title: "Eski kayıtlardan iki farklı araştırma yapılabilir" },
      { topicId: "M11-T41", title: "Bradford Hill Nedensellik, Tarama Yanlılıkları, Korelasyon ve Kaza Ağırlık Notu" },
      { topicId: "M11-T42", title: "Tarama ölçütleri, atfedilen pay ve kaza istatistikleri" },
      { topicId: "M11-T42B", title: "İstatistiksel Test Seçim Kılavuzu" },
      { topicId: "M11-T43", title: "Koruyucu Hekimlik Düzeyleri ve İş Sağlığı Uygulama Örnekleri" },
      { topicId: "M11-T41", title: "Analitik Epidemiyolojik Araştırma Desenleri Karşılaştırması" },
      { topicId: "M11-T41", title: "Bir epidemiyoloji sorusunda yanlılığı tanımak" },
      { topicId: "M11-T42B", title: "Perinatal dönem ile uluslararası göstergeyi ayırmak" },
    ],
    questionIds: ["Q129", "Q130", "Q131", "Q132", "Q134", "Q148", "Q252", "Q257", "Q269", "Q399"],
    sources: ["epi", "screening", "personTime", "promotion", "ottawa", "mortalityMeasures", "percentiles"],
  },
  "aciller-ve-sektorel-kararlar": {
    opening: "Bir sağlık kuruluşunda aynı gün boya işi yapılan bir bölümden koku bildiriliyor, temizlik çalışanının elinde kızarıklık görülüyor ve yemekhanede bir çalışan yere yığılıyor. Üç işin de aynı işverene ait olması aynı önceliği ve aynı sağlık testini gerektirmez. Önce acil olanı tanımak, ardından her görev için uygun korunmayı seçmek gerekir.",
    sections: [
      {
        title: "Bilinç ve solunum ilk kararı değiştirir",
        paragraphs: [
          "Olay yeri güvenliyse yanıtsız erişkin için 112 hemen aranır. Bağlantı kurulurken solunuma bakılır. Solunum yoksa veya yalnızca düzensiz, zorlanmalı iç çekmeler varsa temel yaşam desteğine başlanır. Başka biri varsa otomatik eksternal defibrilatörü getirmesi istenir. Eğitimli kurtarıcı için erişkinde göğüs basısı hızı dakikada 100–120, derinliği yaklaşık 5–6 cm’dir. Soluk verebilen eğitimli kurtarıcıda oran 30 basıya 2 soluktur. Normal soluyan yanıtsız kişide hava yolunun korunması ve solunumun izlenmesi ön plana çıkar.",
        ],
      },
      {
        title: "Ağır alerji mi, sınırlı deri bulgusu mu?",
        paragraphs: [
          "Tek başına kaşıntı ile hızla gelişen solunum sıkıntısı veya dolaşım bozukluğu aynı ağırlıkta değildir. Maruziyet sonrası anafilaksi düşünülen kişide acil yardım çağrılır. Kas içine adrenalin birinci basamak tedavidir. Antihistaminik verilmesi bunu geciktirmemelidir. Kimyasal göz temasında gecikmeden uygun sıvıyla yıkama ve acil değerlendirme gerekir. Ciddi kanamada ilk önlem doğrudan basıdır. Hayatı tehdit eden uzuv kanamasında gerekli olduğunda turnike uygulanır ve uygulama zamanı kaydedilir.",
        ],
      },
      {
        title: "Bir hastanede üç ayrı maruziyet",
        paragraphs: [
          "Kemoterapi ilacı hazırlayan çalışan için ilaç maruziyetini önleyecek uygun sistem, kesici aletle çalışan için yaralanmayı önleyecek uygulamalar, elleri sürekli ıslak kalan çalışan için ise deri bariyerinin korunması gerekir. İlk çalışanın görevi için doğru olan koruyucu diğer ikisinin riskini ortadan kaldırmaz. Gebelikte veya üreme sağlığıyla ilgili yakınmada çözücüler, kurşun, bazı pestisitler ve sitotoksik ilaçlar iş öyküsünde ayrıca sorulur. İyi bilinen örneklerden DBCP erkeklerde sperm yapımını etkileyebilir.",
        ],
      },
      {
        title: "Hekimlik kararı işyerine nasıl döner?",
        paragraphs: [
          "İş kazasından sonra tedavi, yasal bildirim ve tekrarın önlenmesi ayrı sorumluluklardır. Yaralı iyileşince olay incelemesi bitmiş sayılmaz. İşin nasıl tasarlandığına, ekipmanın durumuna, eğitim ve gözetimin gerçekten işe yarayıp yaramadığına bakılır. Bir çalışanın korunma ihtiyacı saptandığında aynı işi yapan diğer çalışanlar da düşünülür. Son olarak işyerine gidecek bilgi seçilir. Örneğin “dört hafta baş üstü kaldırmadan kaçınmalı, sonra yeniden değerlendirilmeli” ifadesi, kişisel tanı ayrıntılarını paylaşmadan görevi güvenle düzenlemeye yardım eder. Delici yarada pas görünmemesi tetanoz riskini ortadan kaldırmaz. Yara özellikleri ve aşı kaydı yeniden değerlendirilir.",
        ],
      },
      {
        title: "Hangi durumda aynı bölümde çalışanları da değerlendiririz?",
        paragraphs: [
          "Bir çalışanda işle ilişkili astım şüphesi doğduğunda yalnız kişinin tedaviye yanıtını değil, aynı işi yapanların maruziyetini de araştırırız. Etkin korunma genellikle işi veya kullanılan maddeyi değiştirir. Benzer şekilde aynı ortamda birkaç kişinin baş ağrısı ve bulantı bildirmesi karbon monoksit gibi ortak etkenleri akla getirir. Bireysel olguyu doğru değerlendirmek ile yeni olguları önlemek birbirini tamamlar.",
        ],
      },
      {
        title: "Kan kahverengiyse hangi soruyu sorarız?",
        paragraphs: [
          "Anilin ya da nitrobenzenle karşılaşma sonrası oksijenle beklenen düzelmeyi göstermeyen siyanoz, methemoglobinemiyi düşündürür. Ko-oksimetri methemoglobini ölçer. Tedaviye karar veren ekip metilen mavisi değerlendirmesinde G6PD eksikliği ve ilaç etkileşimlerini dikkate alır. Genel ilkyardımda yutulan bir maddeyi çıkarmak için kazazedeyi kusturmak aspirasyona ve yeniden doku hasarına yol açabilir. Hava yolu kısmen tıkalı bir kişide etkili öksürük sürüyorsa öksürmesi desteklenir; öksürüğün etkisizleşmesi ve bilinç değişikliği yaklaşımı değiştirir.",
        ],
      },
    ],
    topicIds: ["M12-T47C", "M06-T25C", "M04-T17B"],
    tables: [
      { topicId: "M12-T45", title: "Taşınabilir otomatik şok cihazı ve OED-Net" },
      { topicId: "M12-T47C", title: "Solunum yolu tıkanıklığı, çocukta yaşam desteği ve yaralanma" },
      { topicId: "M04-T17B", title: "Kalp veya damar bulgusunda dört ayrı değerlendirme" },
      { topicId: "M12-T47C", title: "Isı ve soğukta önceliği hangi bulgu değiştirir?" },
      { topicId: "M12-T47C", title: "Erişkin Yanık Yüzeyi — Wallace Dokuzlar Kuralı" },
      { topicId: "M06-T25C", title: "Sektörlere Göre Başlıca Risk Etkenleri ve Öncelikli Periyodik Tetkikler" },
      { topicId: "M04-T17B", title: "Kalp-damar etkisini iş öyküsünden ayırmak" },
      { topicId: "M12-T47C", title: "START Triyaj Renkleri, Yanık Dereceleri ve Revir Acilleri (114 UZEM · FAST)" },
      { topicId: "M04-T17B", title: "Hematoloji, Kardiyovasküler ve Üreme Sistemi Mesleki Etkenleri" },
    ],
    questionIds: ["Q140", "Q169", "Q170", "Q172", "Q196", "Q198", "Q199", "Q200", "Q249", "Q275"],
    sources: ["resuscitation", "firstAid", "anaphylaxis", "ocularBurn", "dbcp", "methemoglobin", "occupationalOncology", "coldInjury", "cardiac", "hypertension", "standingRisk", "childLifeSupport", "injuryFirstAid", "firstAidOriginal", "bekraDrills", "equipmentNotice2025", "aedRules"],
  },
};
