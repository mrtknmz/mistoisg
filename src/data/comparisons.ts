import { ComparisonItem } from "@/types/study";

export const COMPARISONS: ComparisonItem[] = [
  {
    id: "cmp-01",
    slug: "sureler-135-246-123",
    title: "Periyodik Muayene (1-3-5) / Risk ve Acil Durum (2-4-6) / Eğitim (1-2-3)",
    summary:
      "Mevzuatta en sık birbirine karıştırılan üç yasal yenileme periyodunun çok tehlikeli sınıftan az tehlikeli sınıfa doğru karşılaştırmalı dökümü.",
    category: "mevzuat",
    relatedTopicIds: ["M01-T05", "M02-T09", "M12-T44", "M12-T45"],
    columns: ["Yükümlülük", "Çok Tehlikeli", "Tehlikeli", "Az Tehlikeli"],
    rows: [
      ["Periyodik Sağlık Muayenesi (Özel gruplar: 6 ay)", "1 yılda bir", "3 yılda bir", "5 yılda bir"],
      ["Risk Değerlendirmesi Yenileme", "2 yılda bir", "4 yılda bir", "6 yılda bir"],
      ["Acil Durum Planı Yenileme", "2 yılda bir (maden için Ek-1/15: 6 ayda bir)", "4 yılda bir", "6 yılda bir"],
      ["İSG Temel Eğitim / Tekrar (2026)", "1 yılda bir (temel 16 / tekrar ≥8 sa)", "2 yılda bir (temel 12 / tekrar ≥8 sa)", "3 yılda bir (temel 8 / tekrar ≥8 sa)"],
      ["İSG Kurulu Olağan Toplantı", "Her ay (uzatılamaz)", "Kurul kararıyla 2 ay", "Kurul kararıyla 3 ay"],
    ],
    examTrap:
      "Çocuk, genç ve gebe çalışanların periyodik muayenesi tehlike sınıfına bakılmaksızın en geç 6 ayda bir yenilenir; gece çalışanları ise işe başlamadan önce rapor alır ve tehlike sınıfı üst sınırlarını aşmamak üzere hekimce belirlenen düzenli aralıklarla izlenir (4857 m.69/4'teki eski 2 yıl fıkrası 6331 m.37 ile mülga edilmiştir). Acil durum tatbikatı tüm sınıflarda yılda en az bir kez, maden işyerlerinde 6 ayda bir yapılır; ayrıca Maden İşyerlerinde İSG Yönetmeliği Ek-1 uyarınca madenlerde acil durum planları da 6 ayda bir yenilenir.",
    mnemonic: "Muayene tek sayılarla (1-3-5), risk değerlendirmesi ve acil durum planı çift sayılarla (2-4-6), temel eğitim ise ardışık sayılarla (1-2-3) ilerler.",
  },
  {
    id: "cmp-02",
    slug: "iyh-igu-dsp-sureleri",
    title: "İşyeri Hekimi (5-10-15) / İGU (10-20-40) / DSP (10-15-20)",
    summary:
      "Çalışan başına aylık asgari görevlendirme süreleri ve tam süreli personel eşiklerinin üç İSG profesyoneli arasındaki karşılaştırması.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T06"],
    columns: ["Tehlike Sınıfı", "İşyeri Hekimi", "İş Güvenliği Uzmanı", "Diğer Sağlık Personeli (DSP)"],
    rows: [
      ["Az Tehlikeli", "5 dk · 2000 çalışanda 1 tam gün", "10 dk · 1000 çalışanda 1 tam gün", "Zorunlu değil"],
      ["Tehlikeli", "10 dk · 1000 çalışanda 1 tam gün", "20 dk · 500 çalışanda 1 tam gün", "Zorunlu değil"],
      ["Çok Tehlikeli", "15 dk · 750 çalışanda 1 tam gün", "40 dk · 250 çalışanda 1 tam gün", "10-49: 10 dk · 50-249: 15 dk · 250+: 20 dk"],
    ],
    examTrap:
      "Çok tehlikeli sınıfta yer alan bir işyerinde tam süreli işyeri hekimi görevlendirilmesi hâlinde, diğer sağlık personeli (DSP) görevlendirme zorunluluğu ortadan kalkar.",
    mnemonic: "Hekim dakikası 5-10-15 şeklinde artar; tam gün çalışan eşiği (2000-1000-750) aynı sınıftaki İGU eşiğinin sırasıyla 2, 2 ve 3 katıdır.",
  },
  {
    id: "cmp-03",
    slug: "kayit-saklama-15-vs-40-yil",
    title: "Kayıt Saklama Süreleri: 15 Yıl ve 40 Yıl Ayrımı",
    summary:
      "Kişisel sağlık dosyaları ile maruziyet kayıtlarının hangi koşullarda 15 yıl, hangi koşullarda 40 yıl muhafaza edildiği ve işyerinin kapanması hâlinde teslim makamı.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T09", "M05-T20", "M09-T34"],
    columns: ["Dosya veya Maruziyet Türü", "Asgari Saklama Süresi", "Başlangıç Tarihi"],
    rows: [
      ["Standart Kişisel Sağlık Dosyası", "En az 15 yıl", "Çalışanın işten ayrılma tarihinden itibaren"],
      ["Toz Maruziyet Kayıtları", "En az 15 yıl (yükümlülük daha uzunsa o süre)", "İşten ayrılma tarihinden itibaren"],
      ["Biyolojik Etken Listesi (Grup 3-4 standart)", "En az 15 yıl", "Maruziyetin sona ermesinden itibaren"],
      ["Asbest Sağlık ve Maruziyet Kayıtları", "En az 40 yıl", "Maruziyetin sona ermesinden itibaren"],
      ["Kanserojen ve Mutajen Kayıtları", "En az 40 yıl", "Maruziyetin sona ermesinden itibaren"],
      ["Kalıcı, gizli veya uzun kuluçkalı Biyolojik Etken", "En az 40 yıl", "Bilinen son maruziyetten itibaren"],
    ],
    examTrap:
      "İşyerinin faaliyetine son vermesi durumunda asbest ile kanserojen-mutajen kayıtları Sosyal Güvenlik Kurumu (SGK) İl Müdürlüğüne (28730 RG m.17/2 ve 28539 RG m.17/1-ç), biyolojik etkenlere maruziyet listesi ve tıbbi kayıtları ise Çalışma ve İş Kurumu İl Müdürlüğüne (28678 RG m.9/3) teslim edilir.",
    mnemonic: "Uzun latent dönemli üç başlık (asbest, kanserojen-mutajen maddeler ve kalıcı veya gizli biyolojik etkenler) 40 yıl, diğer standart sağlık ve maruziyet kayıtları ise 15 yıl saklanır.",
  },
  {
    id: "cmp-04",
    slug: "silikozis-vs-asbestozis-vs-bisinozis-vs-berilyozis",
    title: "Silikozis / Asbestozis / Bisinozis / Berilyozis",
    summary:
      "Başlıca mesleki akciğer hastalıklarının radyolojik tutulum bölgesi, ILO opasite kodu, solunum fonksiyon testi paterni ve ayırt edici klinik özellikleri.",
    category: "saglik",
    relatedTopicIds: ["M05-T18", "M05-T19", "M05-T20", "M05-T21"],
    columns: ["Hastalık", "Akciğer Zonu ve ILO Kodu", "SFT Paterni", "Ayırt Edici Klinik Özellik"],
    rows: [
      ["Silikozis", "Üst zon · Yuvarlak opasiteler (p, q, r)", "Restriktif", "Hiler yumurta kabuğu kalsifikasyonu ve artmış tüberküloz riski"],
      ["Asbestozis", "Alt zon · Düzensiz opasiteler (s, t, u)", "Restriktif", "Kalsifiye plevral plak, ferrujinöz cisimcik ve mezotelyoma riski"],
      ["Bisinozis", "Akciğer grafisi genellikle normal", "Obstrüktif", "Pamuk tozu maruziyeti ve pazartesi sabahı göğüste sıkışma hissi"],
      ["Berilyozis", "Bilateral hiler LAP ve parankimal nodüller", "Restriktif", "Sarkoidozu taklit eden non-kazeifiye granülom ve pozitif BeLPT"],
    ],
    examTrap:
      "Asbest maruziyetine bağlı plevral mezotelyoma gelişimi sigara kullanımından bağımsızdır; buna karşılık asbeste bağlı akciğer kanseri riski sigara ile çarpımsal (sinerjik) biçimde artar.",
    mnemonic: "Silikozis üst zon ve yuvarlak opasitelerle (p, q, r), asbestozis ise alt zon ve düzensiz opasitelerle (s, t, u) seyreder.",
  },
  {
    id: "cmp-05",
    slug: "kursun-civa-kadmiyum-manganez",
    title: "Kurşun / Cıva / Kadmiyum / Manganez",
    summary:
      "Klinik vaka değerlendirmelerinde en sık karşılaşılan dört ağır metalin karakteristik iş kolları, hedef organları ve tanısal biyobelirteçleri.",
    category: "saglik",
    relatedTopicIds: ["M06-T23", "M06-T24"],
    columns: ["Metal", "Başlıca İş Kolları", "Temel Klinik Bulgular", "Özgül Biyobelirteç ve Tanı"],
    rows: [
      ["Kurşun (Pb)", "Akü üretimi, hurda eritme, boya", "Burton diş eti çizgisi, düşük bilek, kurşun koliği", "Kan Pb (70/40 µg/100 mL), idrar ALA artışı, ZPP artışı, bazofilik noktalanma"],
      ["Cıva (Hg)", "Klor-alkali, amalgam, şapka yapımı", "Eretizm, intansiyonel tremor, gingivostomatit", "İdrar Hg (elementel ve inorganik), tam kan Hg (organik / Minamata)"],
      ["Kadmiyum (Cd)", "Ni-Cd pil, elektrokaplama, lehim", "Proksimal tübül hasarı, amfizem, Itai-Itai, anosmi", "İdrar β₂-mikroglobulin ve RBP artışı"],
      ["Manganez (Mn)", "Kaynakçılık, ferromanganez ve çelik", "Levodopaya dirençli parkinsonizm, horoz yürüyüşü", "Beyin MR T1 sekansında globus pallidusta simetrik hiperintensite"],
    ],
    examTrap:
      "Kurşun esasen radial sinir tutulumuna bağlı motor nöropati (düşük bilek) oluştururken, arsenik ve n-hekzan eldiven-çorap dağılımlı duyusal-motor polinöropati tablosu ile seyreder.",
  },
  {
    id: "cmp-06",
    slug: "solvent-biyobelirtecleri",
    title: "Benzen / Toluen / Ksilen / Stiren / n-Hekzan / CS₂",
    summary:
      "Başlıca organik çözücülerin biyolojik izlemde kullanılan özgül idrar metabolitleri (BEI) ve ayırt edici hedef organ etkileri.",
    category: "saglik",
    relatedTopicIds: ["M07-T26", "M07-T27"],
    columns: ["Çözücü", "Özgül İdrar Metaboliti", "Ayırt Edici Klinik Tablo"],
    rows: [
      ["Benzen", "t,t-Mukonik asit ve S-PMA", "Aplastik anemi, pansitopeni ve AML (1 ppm sınır değer)"],
      ["Toluen", "o-Krezol ve idrarda değişmemiş toluen (hippurik asit beslenmeden etkilendiği için düşük maruziyette özgül değildir)", "Lösemi oluşturmaz; SSS depresyonu ve ototoksisite"],
      ["Ksilen", "Metilhippurik asit", "Patoloji laboratuvarı maruziyeti, SSS depresyonu"],
      ["Stiren", "Mandelik asit ve fenilglioksilik asit", "Fiberglas üretimi, renkli görme bozukluğu ve işitme kaybı"],
      ["n-Hekzan", "2,5-Hekzandion", "Ayakkabı yapıştırıcısı maruziyetinde distal aksonal polinöropati"],
      ["Karbon Disülfür (CS₂)", "TTCA (2-tiyotiyazolidin-4-karboksilik asit)", "Viskoz rayon sektöründe erken koroner ateroskleroz ve psikoz"],
    ],
    examTrap:
      "Boya sökücülerde kullanılan metilen klorür (diklorometan), karaciğerde metabolize olarak karbon monoksite dönüşür ve kanda karboksihemoglobin (HbCO) düzeyini yükseltir.",
  },
  {
    id: "cmp-07",
    slug: "gurultu-vs-titresim-limitleri",
    title: "Gürültü (80-85-87 dB) ve Titreşim (2,5/5 ile 0,5/1,15 m/s²) Sınırları",
    summary:
      "Fiziksel etmenlerde yasal eylem ve sınır değerleri ile kişisel koruyucu donanımın hesaba katıldığı tek yasal istisna.",
    category: "saglik",
    relatedTopicIds: ["M08-T30", "M08-T31"],
    columns: ["Fiziksel Etken", "Maruziyet Eylem Değeri", "Maruziyet Sınır Değeri", "KKD ve Klinik Değerlendirme"],
    rows: [
      ["Gürültü (Günlük LEX,8s)", "Alt: 80 dB(A) · Üst: 85 dB(A)", "87 dB(A)", "Koruyucu kullanımı ≥85 dB(A), zorunlu işitme testi >85 dB(A). Çentik sıklıkla 3–6 kHz’dedir."],
      ["Gürültü (Tepe Ppeak)", "Alt: 135 dB(C) · Üst: 137 dB(C)", "140 dB(C)", "Günlük ortalamadan ayrı değerlendirilir. Koruyucunun etkisi tepe sınırıyla karşılaştırmada da hesaba katılır."],
      ["El-Kol Titreşimi", "2,5 m/s²", "5 m/s²", "El-kol titreşiminde beyaz parmak ve duyu kaybı araştırılır. Lunatum nekrozunun adı Kienböck’tür. Görüntü tek başına etiyolojiyi belirlemez."],
      ["Tüm Vücut Titreşimi", "0,5 m/s²", "1,15 m/s²", "L4-L5 ve L5-S1 düzeyinde lomber disk hernisi"],
    ],
    examTrap:
      "Gürültüde 80 dB(A) ve 85 dB(A) eylem değerleri değerlendirilirken kulak koruyucuların zayıflatma etkisi hesaba katılmaz; KKD etkisi yalnızca 87 dB(A) maruziyet sınır değerinde dikkate alınır.",
  },
  {
    id: "cmp-08",
    slug: "is-kazasi-vs-meslek-hastaligi-bildirim",
    title: "İş Kazası ve Meslek Hastalığı SGK Bildirim Süreleri",
    summary:
      "İşveren, sağlık hizmeti sunucusu ve kolluk kuvvetlerine yönelik yasal bildirim sürelerindeki 'iş günü' ile 'takvim günü' ayrımı.",
    category: "hukuk",
    relatedTopicIds: ["M03-T12", "M04-T14"],
    columns: ["Bildirim Yükümlüsü", "İş Kazası", "Meslek Hastalığı"],
    rows: [
      ["İşveren → SGK", "Kazadan sonraki 3 iş günü içinde", "Öğrendiği günden itibaren 3 iş günü içinde"],
      ["İşveren → Kolluk (Polis/Jandarma)", "Derhâl bildirilir", "Kolluk bildirimi bulunmaz"],
      ["Sağlık Hizmeti Sunucusu → SGK", "En geç 10 gün içinde", "Yetkili hastane tanıyı en geç 10 gün içinde bildirir"],
    ],
    examTrap:
      "İşveren için öngörülen süre 3 'iş günü' iken, sağlık hizmeti sunucuları ve yetkili hastaneler için belirlenen 10 günlük süre iş günü değil, takvim günü üzerinden işler.",
  },
  {
    id: "cmp-09",
    slug: "cocuk-isci-vs-genc-isci",
    title: "Çocuk İşçi (14-15) / Genç İşçi (15-18) / Okula Devam Eden Çocuk",
    summary:
      "4857 sayılı İş Kanunu m.71 kapsamında çalışma süreleri, zorunlu dinlenme aralıkları ve ortak çalışma yasakları.",
    category: "mevzuat",
    relatedTopicIds: ["M10-T39"],
    columns: ["Ölçüt", "Okula Devam Eden Çocuk", "Çocuk İşçi (14-15 yaş)", "Genç İşçi (15-18 yaş)"],
    rows: [
      ["Günlük Azami Çalışma", "2 saat (ders döneminde; okul kapalıyken 7 saat)", "7 saat", "8 saat"],
      ["Haftalık Azami Çalışma", "10 saat (ders döneminde; okul kapalıyken 35 saat)", "35 saat", "40 saat"],
      ["Kesintisiz Günlük / Haftalık Dinlenme", "14 saat / 40 saat", "14 saat / 40 saat", "14 saat / 40 saat"],
      ["Periyodik Muayene ve Yıllık İzin", "6 ayda bir · En az 20 gün", "6 ayda bir · En az 20 gün", "6 ayda bir · En az 20 gün"],
    ],
    examTrap:
      "Üç grupta da gece çalışması ve fazla çalışma yasaktır. Çocuk ve genç işçilerde ara dinlenmesi yetişkinlerden farklı olarak 25425 RG m.6 uyarınca 2 saatten fazla 4 saatten az süren işlerde 30 dakika, 4 saatten 7,5 saate kadar olan işlerde (çalışma süresinin ortasında) 1 saat olarak uygulanır.",
  },
  {
    id: "cmp-10",
    slug: "vaka-kontrol-vs-kohort-vs-kesitsel",
    title: "Vaka-Kontrol (OR) / Kohort (RR) / Kesitsel (Prevalans)",
    summary:
      "Analitik ve tanımlayıcı epidemiyolojik araştırmaların inceleme yönü, hesaplanan risk ölçütleri ve tipik taraf tutma (bias) kaynakları.",
    category: "saglik",
    relatedTopicIds: ["M11-T41", "M11-T42"],
    columns: ["Özellik", "Kesitsel Araştırma", "Vaka-Kontrol Araştırması", "Kohort Araştırması"],
    rows: [
      ["İnceleme Yönü", "Aynı zaman kesitinde eş zamanlı", "Hastalıktan geçmiş maruziyete (geriye dönük)", "Maruziyetten hastalığa (nedenden sonuca)"],
      ["Hesaplanan Temel Ölçüt", "Prevalans", "Odds Ratio (OR - Tahmini Rölatif Risk)", "İnsidans, Rölatif Risk (RR) ve Atfedilen Risk (AR)"],
      ["En Uygun Kullanım", "Hızlı tarama ve hastalık yükü tespiti", "Nadir ve uzun latent dönemli hastalıklar", "Nadir maruziyetler ve güçlü nedensellik kanıtı"],
      ["Başlıca Bias Türü", "Sağkalım (Neyman) biası", "Hatırlama (Recall) biası", "İzlemden düşme ve Sağlıklı İşçi Etkisi (HWE)"],
    ],
    examTrap:
      "Vaka-kontrol araştırmalarında popülasyondaki gerçek insidans bilinmediği için doğrudan insidans ve rölatif risk hesaplanamaz; bunun yerine tahmini rölatif risk olan Odds Ratio (OR) kullanılır.",
  },
  {
    id: "cmp-11",
    slug: "isgb-vs-osgb-metrekare",
    title: "İSGB ve OSGB Fiziksel Alan (Metrekare) Standartları",
    summary:
      "İşyeri Sağlık ve Güvenlik Birimi (İSGB) ile Ortak Sağlık ve Güvenlik Birimi (OSGB) için yönetmelikte tanımlanan asgari oda genişlikleri.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T08"],
    columns: ["Birim Odası", "İSGB (İşyeri İçi Birim)", "OSGB (Ortak Hizmet Birimi)"],
    rows: [
      ["İşyeri Hekimi Muayene Odası", "En az 8 m² (Ayrı oda — m.10)", "En az 10 m² (Ayrı oda — m.12)"],
      ["İlkyardım ve Acil Müdahale Odası", "En az 12 m² (Ayrı oda — m.10)", "En az 15 m² (Ayrı oda — m.12)"],
      ["İş Güvenliği Uzmanı Odası", "En az 8 m²", "En az 10 m²"],
      ["Bekleme Yeri", "Uygun büyüklükte", "En az 12 m² (ayrıca arşiv ve WC)"],
    ],
    examTrap:
      "28512 RG İSG Hizmetleri Yönetmeliği m.10 uyarınca İSGB'de ayrı ayrı en az 8 m² İGU odası, en az 8 m² muayene odası ve en az 12 m² ilkyardım-acil müdahale odası bulunur (tam süreli zorunluluğu olmayan 50+ çalışanlı yerde m.11 gereği her biri ≥8 m² toplam 2 oda ayrılır). OSGB'de ise (m.12) muayene ve İGU odaları ≥10 m², ilkyardım odası ≥15 m², bekleme yeri ≥12 m² olmalıdır.",
  },
  {
    id: "cmp-12",
    slug: "destek-elemani-304050-vs-ilkyardimci-101520",
    title: "Destek Elemanı (30-40-50) ve İlkyardımcı (10-15-20) Oranları",
    summary:
      "Acil Durumlar Hakkında Yönetmelik kapsamındaki destek elemanları ile İlkyardım Yönetmeliği kapsamındaki sertifikalı ilkyardımcı sayılarının ayrımı.",
    category: "mevzuat",
    relatedTopicIds: ["M12-T45"],
    columns: ["Tehlike Sınıfı", "Destek Elemanı (Her Ekip İçin Ayrı)", "Sertifikalı İlkyardımcı"],
    rows: [
      ["Çok Tehlikeli", "Her 30 çalışana kadar 1 kişi", "Her 10 çalışana kadar 1 kişi"],
      ["Tehlikeli", "Her 40 çalışana kadar 1 kişi", "Her 15 çalışana kadar 1 kişi"],
      ["Az Tehlikeli", "Her 50 çalışana kadar 1 kişi", "Her 20 çalışan için 1 kişi"],
    ],
    examTrap:
      "Söndürme, kurtarma ve koruma ekiplerinin her biri için ayrı ayrı 30-40-50 kuralı uygulanır; ilkyardım ekibi ise bu orana değil, İlkyardım Yönetmeliğindeki 10-15-20 oranına tabidir.",
  },
  {
    id: "cmp-13",
    slug: "basit-vs-kimyasal-bogucu-vs-irritan-gazlar",
    title: "Basit Boğucular / Kimyasal Boğucular / İrritan Gazlar",
    summary:
      "Endüstriyel gaz zehirlenmelerinde fizyopatolojik mekanizmalar ve irritan gazlarda suda çözünürlüğün klinik başlangıç süresine etkisi.",
    category: "saglik",
    relatedTopicIds: ["M07-T28"],
    columns: ["Gaz Grubu", "Örnek Gazlar", "Fizyopatoloji ve Klinik Seyir"],
    rows: [
      ["Basit boğucular", "N₂, CH₄, Ar, He", "Ortam oksijeninin yerini alırlar. Yüksek CO₂ ayrıca hiperkapni oluşturabilir."],
      ["Kimyasal Boğucular", "CO, H₂S, HCN", "CO: HbCO oluşumu (eğriyi sola kaydırır) · H₂S ve HCN: Sitokrom oksidaz blokajı"],
      ["Yüksek Çözünürlüklü İrritan", "NH₃, SO₂, HCl, Formaldehit", "Hızla çözünerek anında göz ve üst solunum yollarında şiddetli yanma yapar"],
      ["Düşük Çözünürlüklü İrritan", "NO₂ (Silo), Fosgen, Ozon", "Üst yolda belirgin uyarı vermeden alveole iner; 6-24 saat sonra gecikmeli akciğer ödemi yapar"],
    ],
    examTrap:
      "Karbon monoksit zehirlenmesinde standart pulse oksimetre HbCO ile oksihemoglobini ayırt edemediğinden yanlışlıkla normal değer verebilir. Hidrojen sülfür ise yüksek konsantrasyonlarda koku sinirini felç ederek (olfaktör paralizi) çalışanın gazı fark etmesini engeller.",
  },
  {
    id: "cmp-14",
    slug: "biyolojik-etken-4-grup",
    title: "Biyolojik Etken Risk Grupları: Grup 1, Grup 2, Grup 3 ve Grup 4",
    summary:
      "Biyolojik Etkenlere Maruziyet Risklerinin Önlenmesi Hakkında Yönetmelik'teki dört risk grubunun bulaşma, ağırlık ve tedavi ölçütlerine göre sınıflandırması.",
    category: "saglik",
    relatedTopicIds: ["M09-T34"],
    columns: ["Grup", "Hastalık Şiddeti", "Topluma Yayılma Riski", "Etkili Korunma veya Tedavi", "Başlıca Örnekler"],
    rows: [
      ["Grup 1", "İnsanda hastalık olasılığı yok", "Yok", "Gerekmez", "Saprofit mikroorganizmalar (ön bildirim gerekmez)"],
      ["Grup 2", "Hafif-orta hastalık yapabilir", "Olası değil", "Genellikle mevcut", "Tetanoz, Legionella (30 gün önce ön bildirim)"],
      ["Grup 3", "Ağır hastalığa yol açabilir", "Bulunabilir", "Genellikle mevcut", "Tüberküloz, HBV, HCV, HIV, Şarbon, Brusella"],
      ["Grup 4", "Ağır hastalık ve çalışan için ciddi tehlike", "Yüksek", "m.5 tanımında yok", "Ebola, Marburg, Lassa, KKKA virüsleri"],
    ],
    examTrap:
      "Tüberküloz, şarbon, hepatit B ve HIV çoğu zaman yanlışlıkla Grup 4 olarak düşünülür; oysa etkili tanı, tedavi veya korunma yöntemleri bulunduğu için bu etkenler Grup 3 sınıfındadır. Ek-III’te çiçek etkeni de Grup 4’te yer alır. Yanındaki V işareti etkili aşının bulunduğunu gösterir.",
  },
  {
    id: "cmp-15",
    slug: "irritan-vs-alerjik-kontakt-dermatit",
    title: "İrritan ve alerjik kontakt dermatit",
    summary:
      "Mesleki cilt hastalıklarının iki temel alt grubunun immünolojik mekanizma, doz ilişkisi ve yama testi yönünden karşılaştırması.",
    category: "saglik",
    relatedTopicIds: ["M04-T17"],
    columns: ["Özellik", "İrritan Kontakt Dermatit (İKD)", "Alerjik Kontakt Dermatit (AKD)"],
    rows: [
      ["İş öyküsünde ilk ipucu", "Sık el yıkama, deterjan, sürtünme veya uzun süre ıslak çalışma", "Belirli bir maddeye yeniden temastan sonra gecikmiş alevlenme"],
      ["Fizyopatolojik Mekanizma", "Doğrudan toksik epidermal hasar (non-immün)", "Tip IV gecikmiş hücresel aşırı duyarlılık"],
      ["Doz ve Duyarlanma", "Yeterli konsantrasyon ve sürede herkeste gelişebilir", "Önceden duyarlanmış kişide çok düşük dozda bile alevlenir"],
      ["Yama (Patch) Testi", "İrritan dermatiti doğrulayan bir yama testi yoktur. Mesleki ve kişisel temaslar değerlendirilir.", "Pozitif yanıt o alerjene duyarlılığı gösterebilir. İşte gerçekten temas olup olmadığı ve klinik uyum ayrıca araştırılır."],
    ],
    examTrap:
      "Eldiven giyince dakikalar içinde ürtiker veya hırıltı gelişmesi doğal lateks proteinine karşı ani tip alerjiyi düşündürür. Kauçuk katkıları gecikmiş kontakt dermatit yapabilir. Yama testi gecikmiş temas alerjisi için kullanılır.",
  },
  {
    id: "cmp-16",
    slug: "2013-vs-2026-isg-egitim-yonetmeligi",
    title: "2013 Yönetmeliği ve 2 Nisan 2026 Yeni İSG Eğitim Yönetmeliği",
    summary:
      "2 Nisan 2026 tarihli ve 33212 sayılı Resmî Gazete'de yayımlanan yeni yönetmelikle getirilen temel uygulama değişiklikleri.",
    category: "mevzuat",
    relatedTopicIds: ["M01-T05"],
    columns: ["Düzenleme Başlığı", "2013 yönetmeliğinin 2018 değişikliği sonrası", "2 Nisan 2026 yönetmeliği"],
    rows: [
      ["İşe başlama eğitimi", "İşten önce uygulamalı ve en az 2 saat", "İşten önce yüz yüze, uygulamalı ve en az 2 saat"],
      ["Temel eğitim süresine katılması", "İşe başlama süresi ayrı tutulur", "İşe başlama süresi ayrı tutulur"],
      ["Temel eğitimin tamamlanması", "En kısa sürede", "En kısa sürede ve en geç 3 ay içinde"],
      ["Ölçme ve düzenli tekrar", "Ölçme ve değerlendirme yapılır · Tekrar 3, 2 veya 1 yılda bir", "60 puan başarı eşiği ve 2 ek hak · Tekrar her sınıfta en az 8 ders saati"],
      ["İşe ve işyerine özgü riskler", "İşyerine özgü eğitim yükümlülüğü", "Ek-1 dördüncü başlık · En az 2, 3 veya 4 ders saati · Tehlikeli sınıflarda yüz yüze"],
    ],
    examTrap:
      "En az iki saatlik işe başlama eğitimi 2018 değişikliğinde de vardı. 2026 yönetmeliğiyle temel eğitimin tamamlanması için üç aylık üst sınır ve 60 puanlık başarı eşiği getirildi.",
  },
  {
    id: "cmp-17",
    slug: "ihtar-puanlari-100-200-300",
    title: "İhtar Puanları ve Belge Askıya Alma: İYH (100) / Eğitim Kurumu (200) / OSGB (300)",
    summary:
      "Bakanlık denetimlerinde kişisel ve kurumsal İSG yetki belgelerinin 6 ay süreyle askıya alınmasına yol açan ihtar puanı eşikleri ve itiraz süreleri.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T06", "M02-T08"],
    columns: ["Belge Sahibi", "Askıya Alma Eşiği", "Askı Süresi", "İtiraz ve Vize Kuralı"],
    rows: [
      ["İşyeri Hekimi / İGU / DSP", "100 ihtar puanı", "6 ay askı. Belgeyle verilen yetkiler kullanılamaz.", "Tebliğden itibaren 10 iş günü içinde itiraz hakkı"],
      ["Yetkilendirilmiş Eğitim Kurumu", "200 ihtar puanı", "6 ay askı (iptale gidebilir)", "5 yıllık vizede üzerinden ≥1 yıl geçmiş puanlar silinir (son 1 yıl devreder)"],
      ["OSGB (Ortak Sağlık Güvenlik Birimi)", "300 ihtar puanı", "6 ay askı (iptale gidebilir)", "İhtar puanına tebliğden itibaren 10 iş günü içinde itiraz edilir. Beş yıllık vizeyi tamamlayınca üzerinden en az bir yıl geçen puanlar silinir."],
    ],
    examTrap:
      "İhtar puanı birikiminde belgeye göre 100, 200 ve 300 puan eşikleri uygulanır. 6331 m.8/2’de gerekli bildirimi yapmayan işyeri hekimi veya iş güvenliği uzmanının kişisel belgesi ilkinde üç ay, tekrarında altı ay; 7538 sayılı Kanun m.20 uyarınca OSGB yetki belgesi ise ilkinde altı ay, tekrarında bir yıl askıya alınır.",
    mnemonic: "Kişisel belgelerde 100, eğitim kurumlarında 200 ve OSGB'lerde 300 puan eşiği her basamakta 100 puan artarak sıralanır.",
  },
  {
    id: "cmp-18",
    slug: "isg-tarihi-osmanli-cumhuriyet",
    title: "İSG Tarihi: Dilaver Paşa (1865) / Maadin (1869) / 151 (1921) / 1593 (1930)",
    summary:
      "Türkiye İSG tarihinin dört temel düzenlemesi ve dünya iş sağlığı öncülerinin (Ramazzini, Paracelsus, Pott) ayırt edici katkıları.",
    category: "genel-isg",
    relatedTopicIds: ["M03-T13B"],
    columns: ["Düzenleme ve Yılı", "Temel Kapsam ve Yenilik", "Ayırt Edici Tarihsel Özellik"],
    rows: [
      ["Dilaver Paşa Nizamnamesi (1865)", "Ereğli kömür havzası · 10 saat çalışma · hekim", "İlk yazılı İSG belgesi; tazminat hükmü içermez ve padişah onayından geçmemiştir"],
      ["Maadin Nizamnamesi (1869)", "Zorunlu çalışma kaldırıldı · hekim ve eczane zorunlu", "İş kazalarında ilk kez tazminat ve işverene para cezası getirdi"],
      ["151 Sayılı Kanun (1921)", "Ereğli Havza-i Fahmiye · 8 saat çalışma · ihtiyat sandığı", "TBMM tarafından kabul edilen ilk iş sağlığı ve güvenliği kanunu"],
      ["1593 Umumi Hıfzıssıhha (1930)", "Madde 180: 50 ve üzeri işçiye işyeri hekimi", "İşyeri hekimi bulundurma zorunluluğunu getiren ilk kanun"],
    ],
    examTrap:
      "Bernardino Ramazzini (1700, De Morbis Artificum Diatriba) 'İş Sağlığının Babası', Paracelsus ise doz-yanıt ilkesiyle 'Modern Toksikolojinin Babası' olarak anılır; iki öncü farklı tarihsel katkılarla tanımlanır.",
    mnemonic: "1865 Dilaver Paşa ilk yazılı metin (onaysız ve tazminatsız), 1869 Maadin ilk tazminat düzenlemesi, 1930 Umumi Hıfzıssıhha ise 50+ işçiye hekim zorunluluğudur.",
  },
  {
    id: "cmp-19",
    slug: "tetanoz-profilaksisi-temiz-vs-kirli-yara",
    title: "Tetanoz profilaksisi: temiz ve küçük yara ile kirli veya büyük yara",
    summary:
      "İşyeri revirinde karşılaşılan yaralanmalarda önceki aşı dozu ve son dozdan bu yana geçen süreye göre Td aşısı ile TIG uygulama karar matrisi.",
    category: "saglik",
    relatedTopicIds: ["M09-T36B"],
    columns: ["Aşı öyküsü", "Temiz ve küçük yara", "Kirli veya büyük yara"],
    rows: [
      ["3 dozdan az veya bilinmiyor", "Yalnızca Td aşısı (TIG gerekmez)", "Td aşısı ve TIG (farklı anatomik bölgelerden)"],
      ["Temel seri tam, son doz 5 yıldan yeni", "Aşı gerekmez", "Aşı gerekmez"],
      ["Temel seri tam, son dozdan en az 5, 10 yıldan az", "Aşı gerekmez", "Rapel aşı"],
      ["Temel seri tam, son dozdan en az 10 yıl", "Rapel aşı", "Rapel aşı"],
      ["HIV veya ağır bağışıklık yetmezliği (CDC)", "Aşı öyküsüne göre aşı", "Aşı öyküsüne göre aşı ve TIG"],
    ],
    examTrap:
      "Bağışıklık yetmezliği bulunmayan, temel serisi tam ve son dozu 7 yıl önce yapılmış bir çalışanın kirli yarasında rapel yapılır. Kirli veya büyük yarada eksik aşı öyküsü, HIV veya ağır bağışıklık yetmezliği TIG kararını değiştirir.",
    mnemonic: "Temel seri tam ise temiz ve küçük yarada 10 yıl, kirli veya büyük yarada 5 yıl rapel eşiğidir.",
  },
  {
    id: "cmp-20",
    slug: "tibbi-atik-renkleri-ve-depolama",
    title: "Tıbbi atık kapları ve geçici depolama süresi",
    summary:
      "İşyeri reviri, İSGB ve sağlık kuruluşlarında atıkların kaynağında ayrıştırılması, doluluk üst sınırı ve geçici depolama standartları.",
    category: "mevzuat",
    relatedTopicIds: ["M09-T36B"],
    columns: ["Renk ve Toplama Kabı", "Atık Türü", "Yönetmelik Standardı"],
    rows: [
      ["Kırmızı torba", "Enfeksiyon yapıcı atık", "Çift kat 100 mikron, en az 10 kg taşıma kapasitesi, en fazla 3/4 doluluk"],
      ["Ayrı kırmızı plastik kap", "Patolojik atık", "Dayanıklı, sızdırmaz ve biyotehlike ibareli"],
      ["İşaretli dayanıklı kutu", "Kesici-delici atık", "Sızdırmaz ve delinmeye dayanıklı. En fazla 3/4 doldurulur ve kapatılarak kırmızı torbaya alınır."],
      ["Geçici depolama", "Bekletme üst süresi", "En fazla 48 saat. Depo +4 °C ve kapasite yeterliyse en fazla bir hafta."],
    ],
    examTrap:
      "Kırmızı tıbbi atık torbası en az 10 kg taşıyabilmelidir. Kesici-delici kutusunun dayanımı ve işaretleri yönetmelikte belirlenir.",
    mnemonic: "En fazla 3/4 doluluk, en fazla 48 saat bekleme. Depo +4 °C ve kapasite uygunsa en fazla bir hafta.",
  },
  {
    id: "cmp-21",
    slug: "maden-gaz-sinirlari-ve-yapi-korkuluk",
    title: "Maden Gaz Sınırları (Ek-3) ve Yapı İşleri Ön Bildirim / Korkuluk Ölçüleri",
    summary:
      "Maden ve inşaat iş kollarındaki teknik güvenlik sorularında en sık sorgulanan gaz eşikleri ve düşmeden korunma ölçüleri.",
    category: "teknik",
    relatedTopicIds: ["M12-T47B"],
    columns: ["Alan ve Parametre", "Yasal Sınır Değer", "Kritik Detay ve İstisna"],
    rows: [
      ["Maden Oksijen (O₂)", "En az %19", "%19 altında gerekli önlemlerle tehlikeyi giderme ve kurtarma dışında çalışma yasağı"],
      ["Maden Metan (CH₄)", "Çalışma yasağı >%2", "Ayak/yol sınırı %1,5, dönüş yolu %1. Genel havada %1,5 aşılırsa M1 hariç elektrik kesilir."],
      ["Maden CO / CO₂ / H₂S", "CO >50 ppm veya CO₂ >%0,5: önleyici müdahale ve kurtarma dışında çalışma yok. H₂S: 8 saat için en çok 20 ppm.", "Ek-1/15: Plan 6 ayda bir yenilenir. Tatbikat en geç 6 ayda bir yapılır."],
      ["Yapı İşleri Ön Bildirimi", ">30 iş günü ve >20 çalışan veya >500 yevmiye", "İşe başlamadan önce Çalışma İl Müdürlüğüne (Ek-3) bildirilir"],
      ["Yapı Korkuluk Ölçüleri", "Ana ≥100 cm · Topuk ≥15 cm · Boşluk ≤47 cm", "Açıkta >150 cm ve tüm temel/kanal kazılarında altını oymak yasaktır; şev/iksa uygulanır"],
    ],
    examTrap:
      "Maden Yönetmeliği Ek-3 m.8.5, yüzde 19 altındaki oksijen için çalışma yasağını ve istisnalarını düzenler. OSHA'nın izinli kapalı alan standardı oksijenin yüzde 19,5 altına veya 23,5 üstüne çıkmasını tehlikeli atmosfer ölçütü sayar.",
    mnemonic: "Korkuluk ölçüleri 100 - 15 - 47 cm; madende metan basamakları ise %1 - %1,5 - %2 şeklinde ilerler.",
  },
  {
    id: "cmp-22",
    slug: "ilkyardim-triyaj-dokuzlar-ve-kusturma",
    title: "İlkyardım: START Triyaj Renkleri, Dokuzlar Kuralı ve Kusturma Yasağı",
    summary:
      "Çoklu yaralanmalarda triyaj önceliği, yanık yüzey alanı hesabı ve zehirlenme ile kanama ilkyardımının temel klinik ilkeleri.",
    category: "saglik",
    relatedTopicIds: ["M12-T47C"],
    columns: ["İlkyardım Başlığı", "Doğru Uygulama ve Değer", "Kontrendikasyon ve Kritik Ayrım"],
    rows: [
      ["START Triyaj Renkleri", "Kırmızı (1. Acil) · Sarı (2. Ciddi) · Yeşil (3. Hafif) · Siyah (Ölü)", "Kendi başına yürüyebilen yaralı daima yeşil kodla sınıflanır"],
      ["Dokuzlar Kuralı (Erişkin)", "Baş %9 · Kol %9 · Gövde ön/arka %18 · Bacak %18 · Perine %1", "3. derece yanık sinir uçları tahrip olduğu için ağrısızdır"],
      ["Kimyasal Yanık", "Toz ise önce fırçalanır → Giysi çıkarılır → 15-20 dk bol suyla yıkanır", "Asit üzerine baz dökülmez; 2. derece yanık bülleri patlatılmaz"],
      ["Ağızdan Zehirlenme", "112 ve 114 UZEM aranır; maddenin ambalajı veya GBF saklanır", "Korozif (asit/baz), petrol türevi ve bilinç kapalı olguda kusturma yasaktır"],
      ["Turnike ve hava yolu tıkanması", "Basıyla durmayan yaşamsal uzuv kanaması: Turnike, zaman kaydı ve sağlık ekibine devir", "Etkili öksürüğü olan kişi öksürmeye teşvik edilir. Ağır tıkanmada sırt vuruşu ve karına bası uygulanır."],
    ],
    examTrap:
      "Öksürebilen ve nefes alabilen kısmi hava yolu tıkanması olgularında sırta vurmak veya Heimlich manevrası uygulamak yabancı cismin daha derine ilerleyerek tam tıkanmaya dönüşmesine yol açabilir; bu durumda kişi yalnızca öksürmeye teşvik edilir.",
    mnemonic: "Erişkin Dokuzlar Kuralı: Baş (%9) + İki kol (%18) + Gövde ön-arka (%36) + İki bacak (%36) + Perine (%1) = %100.",
  },
  {
    id: "cmp-23",
    slug: "gunde-7-5-saat-ve-daha-az-calisilan-isler",
    title: "Sağlık Kuralları Bakımından 7,5 Saat ve Daha Az Çalışılan İşler",
    summary:
      "16 Temmuz 2013 tarihli Yönetmeliğin 4. maddesi (7,5 saat) ve 5. maddesindeki (7, 6, 5, 4, 3 ve ½ saat) günlük azami çalışma süreleri.",
    category: "mevzuat",
    relatedTopicIds: ["M03-T10B"],
    columns: ["İş veya Çalışma Ortamı", "Günlük Azami Süre", "İlgili Kısıtlama ve Kural"],
    rows: [
      ["Kurşun, cam, çimento, döküm, >85 dB, radyasyon, tozlu işler", "En çok 7,5 saat (m.4)", "Fazla çalışma ve aynı gün başka işte çalışma yasaktır"],
      ["Cıva izabe · Karbon sülfür · OP/Karbamat insektisit", "En çok 6 saat (m.5)", "Üçlü kimyasal grup: Cıva, CS₂ ve insektisit işleri 6 saatle sınırlıdır"],
      ["Kurşun izabe fırını teksif odası kuru toz kaldırma", "En çok 4 saat (m.5)", "Kimyasal işler içindeki en kısa günlük çalışma süresidir"],
      ["Su altı basınçlı hava (20-25 / 25-30 / 30-35 / 35-40 m)", "7 / 6 / 5 / 4 saat", "İniş, çıkış ve geçiş dâhildir; her 5 metrede süre 1 saat kısalır"],
      ["Dalgıçlar (18 m'ye kadar / 40 m'ye kadar)", "3 saat / ½ saat (30 dk)", "Çalışma başlamadan Çalışma İl Müdürlüğüne yazılı bildirim yapılır"],
    ],
    examTrap:
      "Bu yönetmelik kapsamına giren işlerde çalışanın yazılı onayı bulunsa dahi fazla çalışma yaptırılamaz ve çalışan aynı gün içinde başka bir işte çalıştırılamaz.",
    mnemonic: "Kurşun teksif odası 4 saat, Cıva/CS₂/İnsektisit 6 saat, su altı basınçlı hava (20-25-30-35-40 m) ise 7-6-5-4 saat kuralına uyar.",
  },
  {
    id: "cmp-24",
    slug: "kimyasal-ek3-yasaklar-ve-ek1-sinirlar",
    title: "Kimyasal Maddeler Ek-3 (Yasaklı 4 Madde) ve Ek-1 Sık Sorulan TWA/STEL Değerleri",
    summary:
      "Kimyasal Maddelerle Çalışmalarda Sağlık ve Güvenlik Önlemleri Yönetmeliği'ndeki dört yasaklı kimyasal (üç aromatik amin ve bir aromatik nitro bileşiği) ile Ek-1 mesleki maruziyet sınırları.",
    category: "mevzuat",
    relatedTopicIds: ["M06-T22"],
    columns: ["Madde veya Grup", "Yasal Sınır veya Yasak Kuralı", "Önemli Mevzuat Ayrıntısı"],
    rows: [
      ["Ek-3’te sayılan dört madde (%0,1)", "2-naftilamin, 4-aminodifenil, Benzidin, 4-nitrodifenil", "Yalnızca 3 istisnada tam kapalı sistem ve Bakanlık izniyle kullanılabilir"],
      ["Klor (Cl₂)", "TWA tanımlı değil · STEL 0,5 ppm (1,5 mg/m³)", "Yalnızca 15 dakikalık kısa süreli sınır değer belirlenmiştir"],
      ["Hidrojen Sülfür (H₂S)", "TWA 5 ppm · STEL 10 ppm", "Maden Yönetmeliği Ek-3'te 8 saatlik üst sınır 20 ppm'dir"],
      ["Amonyak (NH₃)", "TWA 20 ppm · STEL 50 ppm", "Kütle karşılığı 14 mg/m³ (TWA) ve 36 mg/m³ (STEL)"],
      ["Toluen ve Ksilen", "TWA 50 ppm · STEL 100 ppm", "Her iki çözücü de cilt emilimi açısından 'Deri' işareti taşır"],
      ["Karbon Monoksit (CO) · AB ve maden", "AB 2017/164 gösterge değerleri 20/100 ppm", "Yeraltı madeninde Ek-3 çalışma sınırı 50 ppm. Türkiye Kimyasal Maddeler Yönetmeliği Ek-1’de ayrı CO satırı yoktur."],
      ["n-Hekzan / İnorganik Cıva / Aseton", "20 ppm / 0,02 mg/m³ / 500 ppm", "Karbon dioksit (CO₂) Ek-1 TWA sınırı 5000 ppm (9000 mg/m³)"],
    ],
    examTrap: "H₂S için Kimyasal Maddeler Ek-1’de 8 saatlik TWA 5 ppm ve STEL 10 ppm’dir. Maden Ek-3’te 8 saatlik sınır 20 ppm’dir. CO’da AB’nin 20/100 ppm değerleri ile madendeki 50 ppm çalışma sınırı ayrı kaynaklardan gelir. Klor için Ek-1’de yalnız 0,5 ppm STEL vardır.",
  },
  {
    id: "cmp-25",
    slug: "ndk-radyasyon-kosul-a-b-ve-alanlar",
    title: "NDK Radyasyon: Çalışma Koşulu A/B ve Denetimli/Gözetimli Alanlar",
    summary:
      "Nükleer Düzenleme Kurumu (NDK) mevzuatına göre radyasyon çalışanlarının sınıflandırılması, alan tanımları ve kişisel dozimetre yükümlülüğü.",
    category: "mevzuat",
    relatedTopicIds: ["M08-T33"],
    columns: ["Sınıf veya Alan", "Yıllık Etkin Doz Eşiği", "Temel Korunma Yükümlülüğü"],
    rows: [
      ["Çalışma Koşulu A", "Yıllık etkin doz >6 mSv veya ilgili göz merceği, cilt, el ya da ayak eşdeğer doz sınırının onda üçünün aşılabilmesi", "Kişisel dozimetre kullanımı zorunlu ve sıkı tıbbi gözetim"],
      ["Çalışma Koşulu B", "Çalışma Koşulu A’daki etkin ve eşdeğer doz ölçütlerinin aşılması beklenmez", "Çalışma Koşulu A değerlerini aşma olasılığı bulunmayan çalışma"],
      ["Denetimli Alan", "> 6 mSv/yıl (3/10 aşılma riski)", "Özel giriş-çıkış kuralları ve radyasyon güvenlik denetimi"],
      ["Gözetimli Alan", "1 - 6 mSv/yıl (1/20 ile 3/10 arası)", "Çevresel radyasyon izlemi zorunludur"],
    ],
    examTrap: "Çalışma Koşulu A için düşük etkin doz tek başına yeterli bilgi vermez. İlgili doku için sınırın onda üçünü aşabilme olasılığı da değerlendirilir. Denetimli ve gözetimli alanın sınıflaması mekâna aittir.",
    mnemonic: "Önce sorunun çalışanı mı, mekânı mı anlattığını belirle. Sonra etkin doza mı, organın eşdeğer dozuna mı bakıldığını kontrol et.",
  },
  {
    id: "cmp-26",
    slug: "4857-mazeret-yarim-calisma-telafi-arabuluculuk",
    title: "4857 İzinleri (Ek m.2 / Yarım Çalışma / Telafi) ve 7036 Arabuluculuk İstisnası",
    summary:
      "İş hukukunda güncel izin süreleri, telafi çalışmasının sınırları ve iş kazası davalarındaki arabuluculuk istisnası.",
    category: "hukuk",
    relatedTopicIds: ["M03-T10", "M03-T11", "M03-T12"],
    columns: ["Yasal Düzenleme", "Süre veya Uygulama Kuralı", "Önemli İstisna ve Ayrıntı"],
    rows: [
      ["Ek m.2 İzinleri (7578 · 1 Mayıs 2026)", "Evlenme/evlat edinme/yakın ölümü: 3 gün · Babalık: 10 gün (eski 5 gün)", "Engelli/süreğen hasta çocuk tedavisi: yılda 10 güne kadar ücretli izin"],
      ["Analık, Koruyucu Aile & Yarım Çalışma (m.74 · 7578)", "Analık: 8+16=24 hf (çoğul 26 hf), doğum öncesi son 2 hf · Yarım: 60/120/180 gün", "Koruyucu aile (m.74): 10 gün ücretsiz (memurda 657 m.104 ücretli) · Çoğul yarım +30 gün, engelli 360 gün"],
      ["Telafi (m.64), KEP (7555) & Turizm Tatili (7553)", "Telafi: 4 ay içinde, günde ≤3 sa · m.109 KEP: yazılı onay · 7553 turizm tatili: 4 gün içinde", "Telafi tatilde yasaktır · Fesih bildirimleri yazılı yapılır · 7553 konaklama tesisinde yazılı onayla 4 gün içinde hafta tatili"],
      ["7036 m.3/3 Arabuluculuk", "Kıdem, ihbar ve ücret alacakları: Zorunlu | İş kazası ve MH davaları: Zorunlu değil", "İşverene karşı sözleşmeye dayalı tazminatta TBK m.146 genel süreyi on yıl olarak düzenler. Hukuki dayanak ve sürenin başlangıcı ayrıca incelenir."],
      ["Gebe m.7 Risk Hiyerarşisi", "1) Koşul değişikliği → 2) Hafif iş (ücret kesilmez) → 3) İsteğiyle ücretsiz izin", "4857 m.72 gereği her yaştaki kadın yeraltında çalıştırılamaz"],
    ],
    examTrap:
      "Telafi çalışması süresi geçmiş düzenlemedeki gibi 2 ay değil, güncel mevzuatta 4 aydır. Ayrıca iş kazası ve meslek hastalığından doğan maddi-manevi tazminat, tespit ve rücu davalarında arabuluculuk dava şartı aranmaz.",
  },
  {
    id: "cmp-27",
    slug: "odyometri-ve-spirometri-patern-ayirimi",
    title: "Odyometri (GBİK / İletim / Presbiakuzi) ve Spirometri (Obstrüktif / Restriktif)",
    summary:
      "Periyodik sağlık gözetiminde işyeri hekiminin en sık değerlendirdiği iki fonksiyonel tetkikin ayırıcı tanı ölçütleri.",
    category: "saglik",
    relatedTopicIds: ["M02-T09B", "M05-T21", "M08-T30"],
    columns: ["Tetkik ve Klinik Tablo", "Tipik Ölçüm Bulgusu", "Ayırt Edici Yorumlama Ölçütü"],
    rows: [
      ["Gürültüye Bağlı İşitme Kaybı (GBİK)", "Belirgin hava-kemik aralığı beklenmez. Çentik sıklıkla 3–6 kHz bandındadır.", "8000 Hz başlangıçta göreceli korunur; bilateral simetriktir"],
      ["Presbiakuzi (Yaşa Bağlı Kayıp)", "Hava ve kemik eşikleri birlikte etkilenir. Yüksek frekanslara doğru kademeli kayıp sık görülür.", "Çentik yerine yüksek frekanslara doğru kesintisiz iniş görülür"],
      ["İletim Tipi İşitme Kaybı", "KY normal, HY düşük (Hava-Kemik aralığı >15 dB)", "Buşon, otit ve otoskleroz (2000 Hz'de Carhart çentiği)"],
      ["Obstrüktif SFT paterni", "FEV₁/FVC referans alt sınırının altında", "KOAH için GOLD, uygun klinik tabloda bronkodilatör sonrası 0,70 eşiğini kullanır."],
      ["Restriktif SFT paterni", "TLC referans alt sınırının altında", "Düşük FVC ile korunmuş FEV₁/FVC restriksiyonu düşündürür. Akciğer hacmi ölçümüyle doğrulanır."],
    ],
    examTrap:
      "ATS/ERS spirometri kabul edilebilirlik ölçütüne göre en az 3 kabul edilebilir eğri elde edilmeli, en iyi iki FVC ve FEV₁ ölçümü arasındaki fark ≤150 mL olmalı ve klasik 2005 standardında ≥6 sn ekspiryum süresi aranmalıdır (2019 güncellemesi sabit 6 sn şartını kaldırarak 1 sn'de ≤0,025 L plato veya ≥15 sn zorlu ekspiryumla EOFE ölçütünü benimsemiştir). ILO akciğer grafisinde Kalite 4 filmler okunamaz kabul edilip yenilenir.",
  },
  {
    id: "cmp-28",
    slug: "biyoistatistik-tip1-tip2-ve-test-secimi",
    title: "Biyoistatistik: Tip I (α) ve Tip II (β) Hata ile Hipotez Testi Seçimi",
    summary:
      "Biyoistatistik sorularında istatistiksel hata türleri, araştırma gücü ve veri yapısına göre parametrik ile non-parametrik test eşleştirmesi.",
    category: "saglik",
    relatedTopicIds: ["M11-T42B"],
    columns: ["Kavram veya Araştırma Tasarımı", "Parametrik Test veya Tanım", "Non-Parametrik Karşılık veya İlişki"],
    rows: [
      ["Tip I Hata (α) ve Tip II Hata (β)", "Doğru H₀’ı reddetmek Tip I hatadır. α bu hatanın önceden belirlenen olasılığıdır.", "β: Yanlış H₀ hipotezinin reddedilememesi (Yalancı Negatif) · Güç = 1 − β"],
      ["Merkezi Eğilim Ölçütü", "Normal dağılım: Ortalama ± SD (±1/2/3 SD: %68 / %95 / %99,7)", "Çarpık veya uç değerli dağılım: Medyan ve çeyrekler arası aralık (IQR)"],
      ["2 Bağımsız Grup Karşılaştırması", "Student (Bağımsız) t-Testi", "Mann-Whitney U Testi"],
      ["2 Bağımlı Grup (Önce-Sonra)", "Eşleştirilmiş (Paired) t-Testi", "Wilcoxon İşaretli Sıralar Testi"],
      ["3 ve Üzeri Grup / Kategorik Veri", "Tek Yönlü ANOVA / Pearson r korelasyonu", "Kruskal-Wallis / Kategorik (nitel) veri: Ki-Kare (χ²)"],
    ],
    examTrap:
      "Nitel (kategorik) değişkenlerin karşılaştırılmasında t-testi değil Ki-Kare (χ²) testi seçilir. Aynı işçi grubunda maruziyet öncesi ve sonrası alınan non-parametrik ölçümlerde ise Mann-Whitney U değil, Wilcoxon İşaretli Sıralar Testi kullanılır.",
  },
  {
    id: "cmp-29",
    slug: "gida-zehirlenmeleri-kulucka-ve-klinik",
    title: "İşyeri Yemekhanesinde Gıda Zehirlenmeleri: Kuluçka, Mekanizma ve Şahit Numune",
    summary:
      "Toplu beslenme salgınlarında etken mikroorganizmanın kuluçka süresi, baskın klinik tablosu ve yemekhane şahit numune kurallarına göre ayrımı.",
    category: "saglik",
    relatedTopicIds: ["M09-T36C"],
    columns: ["Etken Mikroorganizma", "Kuluçka Süresi", "Riskli Gıda ve Mekanizma", "Baskın Klinik Tablo"],
    rows: [
      ["Staphylococcus aureus", "30 dakika–8 saat", "Sütlü tatlı, kremalı pasta, et · Isıya dayanıklı enterotoksin", "Ani şiddetli bulantı ve kusma, genellikle ateşsiz"],
      ["Bacillus cereus (Emetik / Diyareik)", "Emetik 1–6 saat, diyareik 6–24 saat", "Oda ısısında bekleyen pilav ve makarna (emetik); et/sos (diyareik)", "Emetik formda ani kusma; diyareik formda karın krampı ve sulu ishal"],
      ["Clostridium perfringens", "6–24 saat", "Büyük kazanlarda yavaş soğuyan et ve soslu yemekler", "Şiddetli abdominal kramp ve sulu ishal, genellikle ateş ve kusma az"],
      ["Salmonella türleri", "6 saat–6 gün (nontifoidal Salmonella)", "Az pişmiş tavuk, yumurta, mayonez · Canlı bakteri enfeksiyonu", "Yüksek ateş, karın ağrısı ve sulu-mukuslu ishal"],
      ["Clostridium botulinum", "Çoğunlukla 12–36 saat", "Şişmiş konserve, vakumlu gıda · Nörotoksin (ACh salınım blokajı)", "Çift görme, pitoz, yutma güçlüğü ve simetrik inen gevşek felç"],
    ],
    examTrap:
      "Aynı sofrada farklı yemekler birlikte tüketilir. Kuluçka süresi veya tek bir gıda öyküsü etkeni kesinleştirmez. Her yemek çeşidinden uygun koşullarda 72 saat saklanan örnek, çalışanların tüketim öyküsüyle birlikte incelenir.",
    mnemonic: "Erken kusmada stafilokok ve emetik B. cereus birlikte akla gelir. Etli yemekten sonra kramplı ishal C. perfringens’i, ishalle birlikte ateş Salmonella’yı düşündürür. Çift görme ve inen güçsüzlük acil botulizm değerlendirmesi gerektirir.",
  },
  {
    id: "cmp-30",
    slug: "normlar-hiyerarsisi-ve-anayasa-m90",
    title: "Normlar Hiyerarşisi ve Anayasa m.90/son (Uluslararası İSG Sözleşmeleri)",
    summary:
      "Türk hukuk sisteminde iş sağlığı ve güvenliği kurallarının üstünlük sırası ile ILO sözleşmelerinin iç hukuk kanunlarıyla çatışması hâlindeki kural.",
    category: "hukuk",
    relatedTopicIds: ["M03-T13", "M03-T13B"],
    columns: ["Hukuk Normu Basamağı", "Çıkaran Organ", "İSG Uygulama Örneği ve Öncelik Kuralı"],
    rows: [
      ["1. Anayasa (1982)", "Kurucu İktidar / TBMM", "m.50 (çalışma şartları ve dinlenme), m.56 (sağlık), m.90/son (üstünlük kuralı)"],
      ["2. Temel Haklara İlişkin Uluslararası Antlaşmalar", "TBMM onayıyla yürürlüğe girer", "ILO 155, 161, 187 · Kanunlarla çatışırsa uluslararası antlaşma hükümleri esas alınır"],
      ["3. Kanunlar (ve OHAL CBK) · Altında Olağan CBK", "TBMM / Cumhurbaşkanı", "6331, 4857, 5510, 6098 TBK · Anayasa m.104/17 gereği olağan CBK ile kanun çatışırsa kanun esas alınır"],
      ["4. Yönetmelikler", "Cumhurbaşkanı, Bakanlıklar, Kamu Tüzel Kişileri", "İYH Yönetmeliği, Risk Değerlendirmesi, 2 Nisan 2026 Eğitim Yönetmeliği"],
      ["5. Tebliğ, Genelge ve Yönerge", "İlgili Bakanlık ve Kurumlar", "İşyeri Tehlike Sınıfları Tebliği (NACE), İSG-KATİP genelgeleri"],
    ],
    examTrap:
      "1982 Anayasası m.90/son uyarınca usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin uluslararası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi hâlinde uluslararası antlaşma esas alınır; m.104/17 gereği olağan Cumhurbaşkanlığı Kararnamesi ile kanun çatıştığında ise kanun hükümleri uygulanır.",
    mnemonic: "Antlaşmalar kanun hükmündedir. Aynı konuda temel hak antlaşması ile kanun çatışırsa antlaşma uygulanır. Olağan Cumhurbaşkanlığı Kararnamesi ile kanun çatışırsa kanun uygulanır.",
  },
  {
    id: "cmp-31",
    slug: "gaz-filtresi-ts-en-14387-ve-tup-renkleri-ts-en-1089-3",
    title: "Solunum Filtre Renkleri (TS EN 14387 & EN 149) ve Gaz Tüpü Omuz Renkleri (TS EN 1089-3)",
    summary:
      "Solunum koruyucu gaz/partikül filtre renk kodları ile taşınabilir basınçlı gaz tüplerinin güncel omuz renk standartlarının toplu karşılaştırması.",
    category: "teknik",
    relatedTopicIds: ["M12-T46", "M12-T47B"],
    columns: ["Standart ve Kod", "Renk Bandı / Omuz Rengi", "Koruma Alanı veya Gaz Türü"],
    rows: [
      ["TS EN 14387: A / AX", "Kahverengi", "A: Organik gaz/buhar (>65 °C) · AX: ≤65 °C organik buhar (tek kullanımlık)"],
      ["TS EN 14387: B / E / K", "B: Gri · E: Sarı · K: Yeşil", "B: İnorganik (CO hariç) · E: SO₂ ve asit gazları · K: Amonyak (NH₃)"],
      ["EN 143 / EN 149: P & FFP", "Beyaz (Partikül)", "FFP1 ≥%80 · FFP2 ≥%94 · FFP3 ≥%99 partikül tutma verimi"],
      ["TS EN 1089-3: Oksijen & Asetilen", "O₂: Beyaz · Asetilen: Kestane", "Oksijen eski standartta maviydi; güncel standartta beyaz omuzludur"],
      ["TS EN 1089-3: Azot, Argon, Yanıcı", "N₂: Siyah · Ar: Koyu Yeşil · Yanıcı: Kırmızı", "Yeni standarda uygun tüplerin omzunda karşılıklı iki adet 'N' harfi yer alır"],
    ],
    examTrap:
      "TS EN 14387 B sınıfı (gri) filtre karbon monoksit dışındaki inorganik gazlar içindir; karbon monoksit standart B filtresiyle tutulmaz. TS EN 1089-3'te ise eski alışkanlıkla karıştırılan oksijen artık mavi değil beyaz, azot ise yeşil değil siyah omuz rengiyle boyanır.",
    mnemonic: "Filtrelerde A-Kahverengi, B-Gri, E-Sarı, K-Yeşil, P-Beyaz; FFP verimleri 80-94-99; güncel tüplerde Oksijen Beyaz, Azot Siyah, Asetilen Kestane.",
  },
  {
    id: "cmp-32",
    slug: "5510-gecici-is-goremezlik-4857-deneme-ve-2026-yenilikleri",
    title: "5510 Geçici İş Göremezlik (1/2 - 2/3), 4857 Deneme/Fazla Süre ve 2026 Güncel Yönetmelikler",
    summary:
      "Sosyal güvenlik ödenek oranları, iş hukukundaki deneme ile fazla sürelerle çalışma ayrımları ve Ocak–Nisan 2026 yeni İSG yönetmelik hükümleri.",
    category: "mevzuat",
    relatedTopicIds: ["M01-T04", "M01-T05", "M03-T10", "M03-T12"],
    columns: ["Yasal Başlık", "Temel Kural / Oran", "Önemli Karşılaştırma ve Ayrım"],
    rows: [
      ["5510 Geçici İş Göremezlik", "Yatarak: 1/2 · Ayakta: 2/3 günlük kazanç", "İş kazası ve MH'de 1. günden itibaren (normal hastalıkta 3. günden)"],
      ["4857 Deneme Süresi (m.15)", "Bireysel en çok 2 ay · TİS ile en çok 4 ay", "Süre içinde ihbarsız ve tazminatsız fesih yapılabilir"],
      ["Fazla Çalışma vs. Fazla Süre", "Fazla çalışma (>45 sa): %50 zamlı (1,5 sa)", "Fazla sürelerle çalışma (<45 sa sözleşme, 45'e kadar): %25 zamlı (1 sa 15 dk)"],
      ["21 Ocak 2026 Ulusal İSG Konseyi", "Yılda en az 1 defa olağan toplantı", "Eski yılda 2 defa kuralı değişti; Başkan veya 1/3 üyeyle olağanüstü"],
      ["2 Nisan 2026 Eğitim Yönetmeliği", "Sınav barajı 60 puan (2 ek hak) · Tekrar ≥8 sa", "İşe başlama ≥2 sa yüz yüze (temel eğitime dâhil değil) · Ders saati 45+15 dk"],
    ],
    examTrap:
      "Normal hastalık raporlarında SGK ilk iki gün için ödeme yapmazken, iş kazası ve meslek hastalığında geçici iş göremezlik ödeneği raporun birinci gününden başlar. 21 Ocak 2026 tarihli Ulusal İSG Konseyi Yönetmeliği ile olağan toplantı sıklığı yılda ikiden yılda en az bire indirilmiştir.",
    mnemonic: "Yatarak 1/2, ayakta 2/3; deneme 2-4 ay; fazla süre %25, fazla çalışma %50; 2026 eğitim sınavı 60 puan ve tekrar asgari 8 saat.",
  },
  {
    id: "cmp-33",
    slug: "kaza-piramitleri-heinrich-frank-bird-ve-reason",
    title: "Kaza Kuramları: Heinrich (1:29:300), Frank Bird (1:10:30:600) ve James Reason Modeli",
    summary:
      "İş güvenliği kültüründe kaza piramitleri, Domino Teorisi ve sistem yaklaşımını temsil eden İsviçre Peyniri Modelinin karşılaştırması.",
    category: "genel-isg",
    relatedTopicIds: ["M01-T02"],
    columns: ["Model ve Kuramcı", "Temel Oran veya Yapı", "Önleme Odak Noktası"],
    rows: [
      ["Heinrich Kaza Piramidi (1931)", "1 ağır/ölümlü : 29 hafif : 300 ramak kala", "Heinrich’in tarihsel sınıflamasında %88 davranış, %10 koşul, %2 önlenemez olarak bildirilmiştir. Bu oranlar günümüzde bir işyerinin kusur dağılımı veya kaza tahmini olarak kullanılamaz."],
      ["Heinrich Domino Teorisi", "5 domino taşı (3. taş: güvensiz hareket/durum)", "Üçüncü taş çıkarıldığında kaza ve yaralanma zinciri kırılır"],
      ["Frank Bird Piramidi (1969)", "1 ciddi : 10 hafif : 30 maddi hasarlı : 600 ramak kala", "Maddi hasarlı kazaları (30) piramide ekleyen geniş veri modeli"],
      ["James Reason İsviçre Peyniri", "Çoklu savunma katmanlarındaki hizalanan delikler", "Aktif insan hataları ile gizli (latent) yönetsel/sistem açıkları"],
    ],
    examTrap:
      "Heinrich piramidi üç basamaklı (1:29:300) olup maddi hasarlı olayları ayrıca saymaz; dört basamaklı ve 30 maddi hasarlı olayı içeren piramit Frank Bird'e (1:10:30:600) aittir.",
    mnemonic: "Heinrich 1-29-300 (üçlü) · Frank Bird 1-10-30-600 (dörtlü, maddi hasarlı ekli) · James Reason İsviçre Peyniri (aktif + gizli sistem açıkları).",
  },
  {
    id: "cmp-34",
    slug: "ilo-onayli-onaysiz-sozlesmeler-ve-iyh-belge-yollari",
    title: "ILO Sözleşmeleri (Onaylı vs. Onaysız) ve İYH Yönetmeliği m.8 Belge Alma Yolları",
    summary:
      "Türkiye'nin onayladığı ve henüz onaylamadığı temel ILO İSG sözleşmeleri ile hekimlerin İşyeri Hekimliği Belgesi alma koşullarının ayrımı.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T06", "M03-T13"],
    columns: ["Başlık", "Kapsam veya Koşul", "Kritik Ayrım"],
    rows: [
      ["Türkiye'nin Onayladığı ILO'lar", "81, 115, 119, 127, 138, 155, 161, 167, 176, 182, 187", "ILO 155 ve 187 Haziran 2022'de Temel Sözleşmelere alındı (10/10 onaylı)"],
      ["Henüz Onaylanmayan ILO'lar", "ILO 1 (Çalışma Saatleri), ILO 162 (Asbest), ILO 170 (Kimyasal), ILO 190 (Şiddet)", "Türkiye tarafından henüz onaylanmamış başlıca ILO sözleşmeleri"],
      ["İYH Belgesi: Standart Yol", "220 saat eğitim (180 teorik + 40 staj) + İSGGM sınavı (70)", "Belge vize süresi 5 yıldır; vizede yeniden sınav yapılmaz"],
      ["İYH Belgesi: Bilim Uzmanlığı", "İş sağlığı / İSG yüksek lisansı", "Eğitimden muaf tutulur ancak merkezi sınava girer"],
      ["İYH Belgesi: Sınavsız Doğrudan", "Doktora · İş ve meslek hastalıkları yan dalı · ≥8 yıl teftiş/İSGGM", "Teftiş ve İSGGM fiili çalışma süresi 5 yıl değil, en az 8 yıldır"],
    ],
    examTrap:
      "İş sağlığı yüksek lisansı (bilim uzmanlığı) sınavsız belge hakkı vermez, yalnızca 220 saatlik eğitimden muafiyet sağlar. Teftiş ve İSGGM hizmetiyle sınavsız belge için aranan süre de 5 yıl değil en az 8 yıldır.",
    mnemonic: "Onaysız dört ILO: 1 (Çalışma Saatleri), 162 (Asbest), 170 (Kimyasal), 190 (Şiddet) · İYH sınavsız: Doktora, Yan Dal ve en az 8 yıl Teftiş/İSGGM.",
  },
  {
    id: "cmp-35",
    slug: "4857-saglik-feshi-5510-malulluk-osgb-ve-ac-dc-elektrik",
    title: "4857 Sağlık Feshi (m.24–25), 5510 Malullük/Evlenme, OSGB Yetki Alanı ve AC vs. DC",
    summary:
      "Sağlık sebebiyle derhâl fesih süreleri, malullükte bakıma muhtaç istisnası, OSGB sınır komşusu il kuralı, farklı dB toplama ve 50 Hz AC elektrik ayrımı.",
    category: "mevzuat",
    relatedTopicIds: ["M01-T03", "M02-T08", "M03-T11", "M03-T12", "M08-T30", "M12-T47"],
    columns: ["Konu Başlığı", "Temel Kural / Eşik", "Önemli İstisna ve Klinik/Hukuki Ayrım"],
    rows: [
      ["4857 m.25/I Sağlık Feshi", "İşçi için m.24/I. İşveren için m.25/I-a’da özel nedenlere bağlı devamsızlık için ölçüt, ardı ardına 3 iş günü veya bir ayda 5 iş gününden fazla sürmedir.", "M.25/I-b’de tedavi edilemeyecek hastalık ile çalışmanın sakıncalı oluşu birlikte kurulca saptanır. Diğer sağlık devamsızlıklarında bildirim süresi + 6 hafta ölçütü vardır."],
      ["5510 m.26 Malullük & m.37 Evlenme", "≥%60 kayıp + 10 yıl + 1800 gün · Evlenme: 24 katı (kız çocuk)", "Başkasının sürekli bakımına muhtaçsa 10 yıl şartı kalkar, 1800 gün yeter"],
      ["OSGB Yetki Alanı & 6331 m.26 İPC", "OSGB kural olarak kendi ili ve sınır komşusu illerde hizmet verir. Beş yılda bir vize gerekir. 6331 m.14 bildirim ihlalinin cezası SGK yetkisindedir.", "Başka bir ildeki olağan işyeri için şube gerekir. Birkaç ilde yürütülen yol, raylı sistem veya nakil hattı işinde OSGB’nin işin yapıldığı illerden birinde yetkili olması yeterlidir."],
      ["Gürültü dB Fark Toplaması", "0–1 dB: +3 · 2–3 dB: +2 · 4–9 dB: +1 · ≥10 dB: +0 dB", "Ekleme daima yüksek olan kaynağa yapılır (90 + 80 = 90 dB)"],
      ["Elektrik yaralanması ve statik kas yükü", "Şebeke frekansındaki alternatif akım el kaslarında istemsiz, sürdürülen kasılma yapabilir. Yüksek gerilimde küçük bir cilt izine derin doku hasarı eşlik edebilir.", "Aynı gerilimle temas eden iki kişide süre ve akım yolu değişebilir. Statik kas çalışmasında ise sürdürülen kasılma yerel kan akımını azaltabilir."],
    ],
    examTrap:
      "Başkasının sürekli bakımına muhtaç malulde 10 yıllık sigortalılık şartı aranmaz, 1.800 gün prim gerekir. Elektrik yaralanmasında temas süresi ve akımın göğüsten geçip geçmediği, ciltteki izin büyüklüğünden daha fazla bilgi verebilir.",
    mnemonic: "Sağlık feshi: İhbar + 6 hafta · Malullük: %60 / 10 yıl / 1800 gün · Evlenme: 24 kat · dB farkı: 0–1(+3), 2–3(+2), 4–9(+1), ≥10(0).",
  },
  {
    id: "cmp-36",
    slug: "6331-m8-bildirim-alkali-goz-yanigi-iso45001-ve-temmuz-2026",
    title: "6331 m.8/2 Hekim Güvencesi, Alkali vs. Asit Göz Yanığı, ISO 45001 ve 21 Temmuz 2026",
    summary:
      "Hayati tehlike bildiriminin hekim güvencesi ve askı süreleri, alkali ile asit göz yanığı farkı, canlı aşı sınırları, WHO hastalık ayrımı ve 2026 yaz mevzuat yenilikleri.",
    category: "mevzuat",
    relatedTopicIds: ["M01-T04", "M01-T05", "M02-T07", "M04-T14", "M09-T35", "M12-T47B", "M12-T47C"],
    columns: ["Konu Başlığı", "Temel Kural / Mekanizma", "Kritik Ayrım ve Yasal/Klinik Sonuç"],
    rows: [
      ["6331 m.8/2 Bildirim & Güvence", "Bildirmeme: İYH/İGU 3/6 ay, OSGB 6 ay/1 yıl (7538 m.20) · Bildirim feshi: ≥1 yıllık ücret tazminat", "Kötü niyetle gerçek dışı bildirim mahkemece saptanırsa belge 6 ay askıya alınır"],
      ["Temsilci Nitelikleri & 3 Posta", "Tam süreli daimi, ≥3 yıl deneyim, ≥ortaokul · Sürekli iş: En az 3 posta", "Sendika temsilcisinde şart aranmaz · Posta değişiminde ≥11 saat dinlenme"],
      ["WHO Meslek vs. İşle İlgili", "Meslek hastalığı: Tek özgül işyeri etkeni (silikozis, kurşun)", "İşle ilgili: Multifaktöriyel (HT, KAH, KOAH, bel ağrısı); iş seyri ağırlaştırır"],
      ["Kimyasal göz yanıkları", "Alkali: derine ilerleyebilen likefaksiyon nekrozu · çoğu asit: koagülasyon nekrozu", "Hemen su veya uygun izotonik sıvıyla irrigasyon. Klinik olarak fizyolojik pH kararlı olana kadar devam edilir."],
      ["Aşı Soğuk Zincir & Canlı Aşı", "Soğuk zincir: +2 °C ile +8 °C (HBV/Td donmaya hassas)", "Gebe ve ağır immün süpresede canlı aşılar (KKK, suçiçeği, BCG) kontrendikedir"],
      ["33316 RG, yedek fan ve güç", "Grizulu ocaklarda yedek fan test ve kaydı en geç ayda bir", "Yeraltı kömürde ana ve yedek fanın otomatik yedek güç bağlantısına ilişkin yeni durdurma bendi 30 Haziran 2027'de yürürlüğe girer."],
    ],
    examTrap:
      "Kimyasal göz temasında ilk işlem hemen irrigasyondur. Fizyolojik pH'ın kararlı olması ve kalan parçacıklar klinik değerlendirmeyle kontrol edilir.",
    mnemonic: "Alkali göz teması: hemen irrigasyon ve pH izlemi. Grizulu ocak: yedek fanı en geç ayda bir test.",
  },
  {
    id: "cmp-37",
    slug: "ssiy-istirahat-2-10-40-gun-250m-kres-hp-odts-ve-ulnar-bursit",
    title: "SSİY İstirahat Sınırları (2–10–40 Gün), 250 m Kreş, Ek-2 Süreleri, HP vs. ODTS ve Ulnar/Bursit",
    summary:
      "İşyeri hekimi ve tek hekim istirahat raporu gün sınırları, 250 metre emzirme odası/kreş taşıt kuralı, Ek-2 yükümlülük süreleri, HP ile ODTS farkı ve ulnar sinir/bursit ayrımı.",
    category: "saglik",
    relatedTopicIds: ["M02-T09", "M03-T12", "M04-T15", "M05-T21", "M06-T22", "M10-T37", "M10-T39"],
    columns: ["Konu Başlığı", "Temel Kural / Klinik Tablo", "Ayırt Edici Ayrıntı ve İstisna"],
    rows: [
      ["SSİY m.39 İstirahat Raporu", "İşyeri hekimi: En fazla 2 gün · Diğer tek hekim: 10 gün (kontrolle 20)", "Bir takvim yılında tek hekim toplamı en fazla 40 gün (aşımı Sağlık Kurulu)"],
      ["250 m Emzirme Odası / Kreş", "100–150 kadın: ≤250 m emzirme odası · >150 kadın: Yurt/kreş", "Yurt >250 m ise işveren taşıt sağlar; velayetli/eşi ölmüş erkek de sayıya girer"],
      ["Ek-2 Yükümlülük Süreleri", "Akut/kronik kurşun 1 ay/3 yıl. Akut/kronik anorganik cıva 15 gün/1 yıl. Benzen agranülositozu 3 yıl, lökozları 10 yıl.", "Silikoz ve asbestoz 10 yıl, sideroz 5 yıl. Bisinoz ilk iş günü tablosunda 15 gün, kronik obstrüktif tabloda 3 yıl. Akut dekompresyon 3 gün, geç kemik nekrozu 10 yıl."],
      ["HP vs. ODTS & Biyotransformasyon", "Hipersensitivite pnömonisi: maruziyet öyküsü ve tomografi bulguları birlikte değerlendirilir. Bazı olgularda fibrozis gelişir.", "Organik toz toksik sendromu: önceden duyarlanma gerekmez. Yoğun maruziyetten sonra grip benzeri tablo görülür, grafi çoğu zaman olağandır."],
      ["Ulnar Sinir & Mesleki Bursitler", "Kübital Tünel (dirsek) & Guyon Kanalı (bilek): 4–5. parmak uyuşması", "Prepatellar bursit: Madenci/fayansçı (Beat Knee) · Olekranon: Beat Elbow"],
    ],
    examTrap:
      "İşyeri hekiminin ayaktan tedavide bir defada düzenleyebileceği istirahat raporu 10 gün değil, en fazla 2 gündür. Ayrıca 6331 m.15/1'de iş kazası veya sağlık kaynaklı tekrarlanan uzaklaşma sonrası işe dönüş muayenesi çalışanın 'talep etmesi hâlinde' yapılır.",
    mnemonic: "Rapor: İYH 2 gün · Tek hekim 10–20–40 gün · Oda/Kreş: 250 m · Faz I = Aktivasyon (CYP450), Faz II = Konjugasyon (atılım).",
  },
  {
    id: "cmp-38",
    slug: "alevlenir-sivilar-atex-bolgeleri-ve-ek9-el-isaretleri",
    title: "Alevlenir Sıvılar (SEA/CLP · 32345 RG), ATEX Zone ve Ek-9 El İşaretleri",
    summary:
      "20 Ekim 2023 (32345 RG) değişikliğiyle güncellenen SEA/CLP Ek-1 Bölüm 2.6 alevlenir sıvı kategorileri, ATEX gaz/toz bölgeleri ve Güvenlik İşaretleri Ek-9 el işaretleri.",
    category: "teknik",
    relatedTopicIds: ["M12-T46", "M12-T47"],
    columns: ["Kavram / Sınıf", "Teknik Sınır veya Hareket", "Yönetmelik ve Saha Anlamı"],
    rows: [
      ["Alevlenir Sıvı Kat 1 / Kat 2 (SEA/CLP)", "Kat 1: Parlama <23 °C & kaynama ≤35 °C (H224) · Kat 2: <23 °C & >35 °C (H225)", "32345 RG (20.10.2023) eski 2013 m.4 tanımlarını (<0/≤35, <21 °C) kaldırdı"],
      ["Alevlenir Sıvı Kat 3 (SEA/CLP)", "Parlama noktası ≥23 °C ve ≤60 °C (H226)", "Eski 2013 m.4'teki 21–55 °C tanımının yerini aldı"],
      ["ATEX Gaz/Buhar vs. Toz", "Gaz: Zone 0, 1, 2 · Toz: Zone 20, 21, 22", "Sürekli (0/20), ara sıra (1/21), beklenmeyen kısa süreli (2/22)"],
      ["Ek-9 Başlat vs. Dur", "Başlat: İki kol yatay açık · Dur: Sağ kol yukarı", "Her iki harekette de avuç içleri öne bakar"],
      ["Ek-9 Acil Dur (Kes) vs. Tamam", "Acil Dur: İki kol yukarı · Tamam: Eller göğüste kenetli", "Acil tahliye sesli sinyali (Ek-7) mutlaka sürekli sestir"],
    ],
    examTrap:
      "20 Ekim 2023 tarihli (32345 RG) değişiklikle Kimyasal Maddeler Yönetmeliği'ndeki eski m.4 tanımları (<0/≤35, <21, 21–55 °C) mülga edilmiş ve SEA/CLP Ek-1 Bölüm 2.6 kategorilerine (Kat 1: <23 & ≤35 °C; Kat 2: <23 & >35 °C; Kat 3: ≥23 °C ve ≤60 °C) geçilmiştir. El işaretlerinde tek (sağ) kol yukarı 'Dur', iki kol birden yukarı ise 'Acil Dur / Kes' komutudur.",
    mnemonic: "SEA/CLP Alevlenir Sıvı: 23 °C ve 35 °C (Kat 1/2), ≥23 °C ve ≤60 °C (Kat 3) · El: 1 kol yukarı = Dur, 2 kol yukarı = Acil Dur.",
  },
  {
    id: "cmp-39",
    slug: "is-ekipmanlari-periyodik-kontrol-katsayilar-ve-iyh-erecete",
    title: "İş Ekipmanları Süreleri (6 Ay–1 Yıl–LPG 10. Yıl), Kaldırma Katsayıları ve İYH E-Reçete Yetkisi",
    summary:
      "Yapı iskeleleri, sabit LPG tankları, katodik koruma, basınçlı kap ve kaldırma araçlarının test katsayıları ile işyeri hekiminin SGK SUT e-reçete sınırları.",
    category: "mevzuat",
    relatedTopicIds: ["M02-T07", "M12-T47B"],
    columns: ["Konu / Ekipman", "Periyot veya Katsayı", "Uygulama Esası ve İstisna"],
    rows: [
      ["Yapı İskeleleri", "Azami 6 ay", "Standart 1 yıllık genel ekipman periyodunun en sık sorulan kısa istisnası"],
      ["Sabit LPG Tankları, Katodik Koruma & Tüpler (33116 RG)", "Sabit LPG tankı: yazılı plan ve 10. yılda yeniden değerlendirme · Katodik koruma: 1 yıl · ADR/RID/IMDG tüpleri muaf", "Ek III Tablo 1’de taşınabilir tüpler için ayrı bir üç yıl satırı yoktur. LPG tankı emniyet valfinin test süresini ilgili standart belirler. Kontrolden en geç 1 gün önce İSG-KATİP sözleşmesi yapılır, OSGB kontrol yapamaz."],
      ["Basınçlı Kap Hidrostatik Test", "Yıllık test işletme basıncında, belirlenmemişse azami basınçta", "En geç 3 yılda bir veya önemli onarımdan sonra standart, değer yoksa azami basınç × 1,5"],
      ["Kaldırma Araçları Yük Deneyi", "Statik: 1,25 (manuel 1,5) · Dinamik: 1,1", "Statik deneyde yük havada bekletilir; dinamik deneyde tüm hareketler test edilir"],
      ["İYH E-Reçete & SUT Yetkisi", "Yalnızca kendi İSG-KATİP çalışanına e-reçete", "İlk kronik ilaç raporu çıkaramaz; geçerli uzman raporunun devam reçetesini SUT sınırında yazar"],
    ],
    examTrap:
      "Basınçlı kaplarda yıllık hidrostatik test işletme (yoksa azami) basıncıyla, en geç 3 yılda bir veya önemli onarım sonrası test ise standartta değer yoksa azami basıncın 1,5 katıyla yapılır; motorlu kaldırma araçlarında statik deney katsayısı 1,25 (elle işletilenlerde 1,5), dinamik deney katsayısı ise 1,1'dir. İşyeri hekimi dışarıdan gelen hastalara veya ilk kronik ilaç raporu düzenleyerek SGK reçetesi yazamaz.",
    mnemonic: "İskelede 6 ay. Sabit LPG’de yazılı plandaki muayeneler ve 10. yılda yeniden değerlendirme. Basınç testinde süre ve uygulanacak basınç testin türüne göre birlikte okunur.",
  },
  {
    id: "cmp-40",
    slug: "neonatal-postneonatal-wilson-jungner-ve-bal-kontrendikasyon",
    title: "Neonatal/Postneonatal Ölüm, Wilson-Jungner Kriterleri, Ek-2 Kanserojen ve BAL Kontrendikasyonu",
    summary:
      "Bebek ölüm alt dönemleri, toplu tarama etik-bilimsel ilkeleri, güncel Kanserojen Yönetmeliği Ek-2 tablosu ve ağır metal şelasyonunda BAL kısıtlamaları.",
    category: "saglik",
    relatedTopicIds: ["M04-T16", "M06-T24", "M11-T42B", "M11-T43"],
    columns: ["Kavram", "Doğru Tanım / Güncel Değer", "Ayırıcı Klinik veya Mevzuat Notu"],
    rows: [
      ["Neonatal vs. Postneonatal (WHO)", "Neonatal: 0–27 gün (erken 0–6, geç 7–27) · Postneonatal: 28–364 gün", "ICD’de perinatal dönem 22. tamamlanmış haftada başlar. DSÖ uluslararası perinatal ölüm göstergesinde ≥28 haftalık ölü doğumlar ve 0–6 günlük ölümler toplam doğumlara oranlanır."],
      ["Wilson ve Jungner Kriterleri", "Önemli sorun, latent evre, kabul edilebilir test, etkili tedavi", "Erken tanı sonrası etkili tedavi yoksa toplu tarama programı uygulanmaz"],
      ["Kanserojen Yönetmeliği Ek-2", "Benzen 1 ppm · VCM 3 ppm · Sert ağaç tozu 5,0 mg/m³", "2013 (28730 RG) güncel yönetmelikte Ek-2'dir (eski 2003 yönetmeliğinde Ek-3 idi)"],
      ["BAL (Dimerkaprol) Kontrendikasyonu", "Kronik kadmiyum ve organik metil cıva zehirlenmesi", "Kadmiyumda nefrotoksisiteyi, metil cıvada ise beyne geçişi artırır"],
      ["Etilen Glikol vs. Metanol", "Etilen glikol: Kalsiyum oksalat kristali + ABY · Metanol: Optik nöropati", "Her ikisinde de alkol dehidrogenaz blokajı için fomepizol (veya etanol) kullanılır"],
    ],
    examTrap:
      "Kanserojen veya Mutajen Maddeler Yönetmeliği'nin güncel 2013 metninde bağlayıcı sınır değerler Ek-2 tablosundadır (eski 2003 metnindeki Ek-3 yerine bu güncel tablo esas alınır). Şelasyonda BAL (dimerkaprol) kronik kadmiyum ve organik cıvada kontrendikedir.",
    mnemonic: "Bebek 0–364 gün · Neonatal 0–27 (erken 0–6), Postneonatal 28–364 · BAL yasak: Kadmiyum ve Metil Cıva · Kanserojen sınırlar: Ek-2 (1-3-5).",
  },
];
