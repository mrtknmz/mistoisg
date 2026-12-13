import { Topic } from "@/types/study";

export const TOPICS_PART_2: Topic[] = [
  // ===================== Bölüm 05 =====================
  {
    id: "M05-T18",
    chapterId: "ch-05",
    title: "Tozla Mücadele Yönetmeliği ve ILO Pnömokonyoz Okuması",
    subtitle: "Toz sınırları, akciğer grafisinde küçük opasiteler ve sevk kararı",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Tozun bileşimi ve solunabilir miktarı maruziyeti belirler. Akciğer grafisinde ILO sınıflaması görülen değişiklikleri ortak bir dille tarif eder. Meslek hastalığı tanısı için çalışma öyküsü ve klinik değerlendirme de gerekir.",
    paragraphs: [
      "Solunan bir tozun bronşlara ya da alveollere ulaşma olasılığı aerodinamik çapıyla değişir. Boyut aralıkları akciğerde kesin bir sınır çizgisi oluşturmaz. Tozla Mücadele Yönetmeliği solunabilir toz tanımında kristal veya amorf parçacıklar için 0,1–5 mikrometre aralığını verir. Aynı tanım belli en ve boy özelliklerini taşıyan lifleri de kapsar. Lifsi tozun ayrı tanımı ve havadaki asbest liflerinin sayım kuralı için boy, en ve boyun ene oranı birlikte okunur. Sağlık etkisinde bileşim de belirleyicidir. Kristal silika fibrozis yapabilir, un tozu duyarlanmaya yol açabilir. Uranyum içeren mineral tozları radyoaktif olabilir. Madende karşılaşılabilen radon ise bir gazdır.",
      "Yönetmelik Ek-1'de kristal silika (kuvars) içeren tozlar için 8 saatlik TWA sınır değer formülle tanımlanmıştır: solunabilir kuvars için 10 / (%SiO₂ + 2) mg/m³, toplam kuvars için 30 / (%SiO₂ + 2) mg/m³ uygulanır. Ek-1 kristobalit ve tridimit için, formülle bulunan kuvars değerinin yarısını verir. Solunabilir toz soruluyorsa yarısı alınacak değer solunabilir kuvars formülünden gelir. Örneğin %8 serbest silika içeren solunabilir tozda sınır değer 10 / (8 + 2) = 1,0 mg/m³ olur; saf solunabilir kuvars 0,1 mg/m³, kristobalit ve tridimit 0,05 mg/m³ düzeyindedir. İnert (nüsans) tozlarda sınır değer solunabilir kısımda 5 mg/m³, toplam tozda 15 mg/m³'tür. Toz ölçüm periyotları sabit bir süreye bağlı olmayıp risk değerlendirmesine göre belirlenir ve kayıtlar en az 15 yıl (yükümlülük süresi daha uzunsa o süre boyunca) saklanır. İSGGM başkanlığındaki Tozla Mücadele Komisyonu ise yılda en az 2 defa olağan toplanır (28812 RG m.7).",
      "Asbest veya kuvars içerebilen tozlu işlerde standart akciğer grafileri ILO sınıflamasına göre değerlendirilir. Yönetmelikte okuyucu, bu konuda eğitim almış hekimdir. Uygulama Tebliği’ne göre pnömokonyoz değerlendirmesini en az iki okuyucu bağımsız yapar. Görüşleri ayrılırsa grafiyi birlikte değerlendirip işverene nihai sonucu yazılı bildirirler. Diğer tozlarda işyeri hekimi tozun niteliğine göre grafiyi değerlendirir ve gerekirse okuyucuya gönderir. ILO teknik kalite derecesi 4 olan bir grafi sınıflandırmaya elverişsizdir. Önce teknik kusur giderilerek çekim yenilenir.",
      "Küçük yuvarlak opasiteler çaplarına göre p, q, r harfleriyle, düzensiz opasiteler genişliklerine göre s, t, u harfleriyle gösterilir. Yaklaşık boyut sınırları 1,5, 3 ve 10 milimetredir. Büyük opasitede en uzun boyut 10 milimetreyi aşar. Tek opasitenin en uzun boyutu veya birden fazlasının en uzun boyutları toplamı 50 milimetreye kadarsa A yazılır. Bu sınır aşılırsa birleşik alan sağ üst akciğer zonuyla karşılaştırılır. Alan bu zonu aşmıyorsa B, aşıyorsa C yazılır. Küçük opasitelerin yoğunluğu için 0/− ile 3/+ arasında on iki alt basamak bulunur. Örneğin 0/1 ile 1/0 birbirine yakın görünümlerdir. İlk sayı seçilen ana kategoriyi, ikincisi değerlendirilen alternatif kategoriyi gösterir.",
    ],
    keyPoints: [
      "Yönetmelikte kristal veya amorf solunabilir toz için aerodinamik eşdeğer çap 0,1–5 mikrometredir. Solunabilir toz bendindeki lifler, ayrı lifsi toz tanımı ve asbest lif sayımı aynı ifadeyle tanımlanmaz. Ölçüm sorusunda hangi hükmün sorulduğuna bakılır.",
      "Kristal silika sınır değeri 10 / (%SiO₂ + 2) mg/m³ (saf kuvars yaklaşık 0,1, kristobalit ve tridimit yaklaşık 0,05 mg/m³); inert tozlar solunabilir 5 mg/m³, toplam 15 mg/m³'tür.",
      "Tozla Mücadele Komisyonu yılda 2 defa olağan toplanır (28812 RG m.7); toz ölçüm periyotları risk değerlendirmesine göre belirlenir ve kayıtlar en az 15 yıl saklanır.",
      "Küçük yuvarlak opasitelerde p, q ve r çapı, düzensiz opasitelerde s, t ve u genişliği gösterir. Büyük opasiteler A, B veya C olarak kodlanır. Bu harfler etkenin adını vermez.",
      "Kategori 0 ve normal SFT için aralıklı muayene sürer; Kategori 0 ancak patolojik SFT varsa 2. basamak göğüs hastalıklarına, Kategori 1/0 ve üzerinde ise SGK il müdürlüğü aracılığıyla yetkili hastaneye sevk edilir.",
    ],
    tables: [
      {
        title: "ILO Pnömokonyoz Radyografi Kodlama Sistemi",
        headers: ["Özellik", "Kodlar", "Boyut ve Klinik Karşılığı"],
        rows: [
          ["Küçük Yuvarlak Opasite", "p, q, r", "Çap yaklaşık 1,5 mm’ye kadar p, bunun üzerinde 3 mm’ye kadar q, 3 mm’nin üzerinde 10 mm’ye kadar r"],
          ["Küçük Düzensiz Opasite", "s, t, u", "Genişlik yaklaşık 1,5 mm’ye kadar s, bunun üzerinde 3 mm’ye kadar t, 3 mm’nin üzerinde 10 mm’ye kadar u"],
          ["Büyük Opasite (PMF)", "A, B, C", "En uzun boyut 10 mm’yi aşar. A için tek veya toplam boyut 50 mm’ye kadardır. B ve C ayrımı birleşik alanın sağ üst zonu aşıp aşmadığına göre yapılır."],
          ["Profüzyon Kategorisi", "0, 1, 2, 3", "Kategori 0 + normal SFT aralıklı izlem; Kategori 0 + patolojik SFT 2. basamak göğüs sevki; Kategori 1 ve üzeri yetkili hastaneye sevk gerektirir."],
        ],
      },
      {
        title: "Toz tanımında çap, lif sayımında boy ve en",
        headers: ["Hangi hüküm?", "Ölçüt", "Örnek"],
        rows: [
          ["Tozla Mücadele Yönetmeliği m.4/i · solunabilir toz", "Kristal veya amorf tozda aerodinamik eşdeğer çap 0,1–5,0 µm. Liflerde çap <3 µm ve boy çapın en az 3 katı.", "Liflerin bu bentte tarif edilmesi için ayrıca 5 µm’den uzun olma koşulu yazılmaz."],
          ["Aynı Yönetmelik m.4/g · lifsi tozlar", "Boy >5 µm, en <3 µm ve boy/en >3.", "Boyu 8 µm ve eni 2 µm olan bir parçacık üç boyut koşulunu da karşılar."],
          ["Asbest Yönetmeliği m.10/2 · sayılan lif", "Havadaki asbest ölçümünde boy >5 µm, en <3 µm, boy/en >3.", "4 µm uzunluk ve 1 µm en bu sayımın boy koşulunu karşılamaz. Bu, maruziyetin sağlık açısından güvenli olduğunu göstermez."],
        ],
      },
      {
        title: "28812 RG Tozla Mücadele: Silika ESD Formülü, Ek-2 Tanı Şeması ve Asbest Kanserleri",
        headers: ["Parametre / Hüküm", "Kesin Kural ve Sayısal Değer"],
        rows: [
          ["Kuvars ve Kömür Tozu Sınır Değerleri (Ek-1)", "Kuvars (kristal silika) solunabilir tozda ESD = 10 / (%SiO₂ + 2) mg/m³ (toplam toz 30 / [%SiO₂ + 2]); kristobalit ve tridimitte ölçülen fraksiyon için formülle hesaplanan kuvars değerinin yarısı alınır. Saf maddelerin solunabilir sınırları kuvarsta yaklaşık 0,1, kristobalit ve tridimitte 0,05 mg/m³. %5 eşiği kömür tozuna özgüdür: %5 ve altı SiO₂ içeren kömür tozunda solunabilir ESD 2,4 mg/m³, %5’ten fazla SiO₂ içeren kömür tozunda 10 / (%SiO₂ + 2) mg/m³’tür."],
          ["Diğer Ek-1 Toz Sınırları, İnert Toz Tanımı (m.4/d) ve Solunabilir Kesim", "28812 RG m.4/d uyarınca solunumla akciğerlere ulaşmasına karşın akciğerde yapısal ve fonksiyonel bozukluk yapmayan toz inert tozdur (solunabilir toz tanımıyla karıştırılmaz); inert tozda solunabilir kesim 5, toplam toz 15 mg/m³’tür. Ek-1’de bu iki değer “İnert veya İstenmeyen Toz” başlığı altında ayrı ayrı yazılıdır. Taş, fırın cürufu ve sentetik cam yünü için Ek-1’de 3 lif/cm³ ve 5 mg/m³ satırları bulunur. 80 / (%SiO₂ + 2) formülü, doğal diatomalı toprak içeren amorf yapı satırına aittir. Talk için kendi satırı, asbestli talkta ise asbest sınırı esas alınır. (Meslek hastalıkları listesinde E grubu fiziksel etkenlerdir, psikolojik değildir.) Sonucu karşılaştırmadan önce toz türünü ve ölçüm fraksiyonunu eşleştir."],
          ["ILO Opasite Dışı Semboller, Film & Komisyon (m.6–11)", "Asbest ve kuvars içeren tozlarda grafiyi en az iki okuyucu bağımsız değerlendirir. Farklı sonuçları birlikte değerlendirir ve nihai sonucu işverene yazılı iletirler. ILO kodunda es yumurta kabuğu kalsifikasyonu, ax küçük opasitelerin birleşmesi, ca mezotelyoma dışı toraks malignitesi, hi kalsifiye olmayan hiler veya mediastinal lenf düğümü büyümesi, cv kavite, em amfizem, px pnömotoraks ve tb tüberküloz işaretidir. Yönetmelik m.7’de Komisyon üyelerinin görev süresi 3 yıl, olağan toplantı sayısı yılda 2’dir."],
          ["Ek-2 Pnömokonyoz Tanı Şeması Sevk Yolları", "Tozla Mücadele Yönetmeliği m.12’de kategori 0 için aralıklı takip, kategori 1 ve üzeri için SGK tarafından yetkilendirilmiş kuruluşa sevk öngörülür. Ek-2 akışında grafi kategori 0 olsa bile işlev bozukluğu varsa göğüs hastalıkları değerlendirmesi gerekir. Çalışan m.14 uyarınca kendi kayıt örneğini alabilir."],
          ["27021 RG m.20 & m.17/2 (Pnömokonyoz Süreleri)", "Genel kural, pnömokonyozun meslek hastalığı sayılması için tozlu işte en az 3 yıldır. Kısa sürede ağır olgu ortaya çıkarsa ve koşullar doğrulanırsa Sosyal Sigorta Yüksek Sağlık Kurulu üç yılı indirebilir. Ek-2’deki yükümlülük süresinin aşılması ise ayrı ölçütlerle m.17 uyarınca Kurulda değerlendirilir."],
          ["Asbestin Kanıtlanmış 4 Kanseri (IARC Grup 1)", "Tüm asbest türleri insanda 4 kanser için yeterli kanıta sahiptir: akciğer kanseri, mezotelyoma (plevra/periton), larinks kanseri ve over kanseri."],
        ],
      },
    ],
    callouts: [
      {
        kind: "exam-tip",
        title: "Silika Formülü Hesaplama Pratiği ve ILO Sevk Sınırı",
        body: "Yüzde serbest silika verildiğinde solunabilir sınır değer 10 / (%SiO₂ + 2) formülüyle bulunur: örneğin %18 serbest silikada 10 / (18 + 2) = 0,5 mg/m³'tür (kristobalit veya tridimit için sonucun yarısı alınır). ILO değerlendirmesinde Kategori 0 ve normal SFT aralıklı izlemde kalır; Kategori 0 ile birlikte patolojik SFT 2. basamak göğüs kliniğine, Kategori 1 (1/0) ve üzeri ise yetkili meslek hastalıkları hastanesine sevk edilir.",
      },
    ],
    goals: [
      { id: "M05-T18-G1", title: "Solunabilir toz boyutunu ve kristal silika formülünü hesaplamak" },
      { id: "M05-T18-G2", title: "ILO p/q/r, s/t/u, A/B/C ve kategori sevk kuralını bilmek" },
    ],
  },
  {
    id: "M05-T19",
    chapterId: "ch-05",
    title: "Silikozis ve Kömür İşçisi Pnömokonyozu (KİP)",
    subtitle: "Üst zon tutulumu, yumurta kabuğu kalsifikasyon, silikotüberküloz ve Caplan sendromu",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Silikoziste izlem, tozlu işten ayrılışla bitmez. Silika maruziyeti akciğer fibrozisinin yanı sıra tüberküloz riskini artırır. Özellikle yeni ateş, kilo kaybı veya radyografide yeni bir boşluk görüldüğünde değişikliği yalnız eski toz hastalığıyla açıklamak yeterli olmaz.",
    paragraphs: [
      "Silikozis, kuvars, tridimit ve kristobalit gibi serbest kristal silika tozlarının solunmasıyla gelişen en ağır fibrojenik pnömokonyoz tablosudur. Alveoler makrofajlar tarafından fagosite edilen silika kristalleri sitotoksik etkiyle hücre lizisine ve kalıcı fibrotik sitokin salınımına yol açar; bu nedenle maruziyet tamamen sonlansa dahi akciğerdeki fibrozis süreci ilerlemeye devam edebilir. Başlıca riskli iş kolları arasında ülkemizde yasaklanmış olan kot kumlama işlerinin yanı sıra tünel ve maden kazısı, taş ocakları, seramik ve porselen üretimi, cam sanayii, dökümhaneler ve diş teknisyenliği yer alır.",
      "Hastalığın seyri maruziyetin yoğunluğu ve süresine göre üç klinik formda ortaya çıkar. En sık karşılaşılan kronik silikozis, düşük veya orta düzeyde 10–20 yıllık maruziyetin ardından gelişir. Akselere (hızlandırılmış) silikozis 5–10 yıl süren yüksek yoğunluklu maruziyetlerde daha hızlı ilerleyen nodüler tutulumla seyreder. Akut silikozis ise birkaç ay ile 2 yıl arasında çok yoğun kristal silika solunması sonucu ortaya çıkar; alveollerin proteinöz sıvıyla dolduğu alveoler proteinozis benzeri bir tablo oluşturur ve hızla gelişen solunum yetmezliği nedeniyle ölümcül seyredebilir.",
      "Radyolojik değerlendirmede silikozisi ayırt ettiren temel bulgular, akciğerin özellikle üst zonlarında yerleşen küçük yuvarlak nodüller (p, q, r) ile hiler lenf nodlarının periferinde izlenen yumurta kabuğu (eggshell) kalsifikasyonudur. Silika partikülleri alveoler makrofajların antimikrobiyal savunmasını bozduğu için, silikozisli çalışanlarda aktif tüberküloz (silikotüberküloz) gelişme olasılığı belirgin ölçüde yükselir. Ayrıca kristal silika, IARC tarafından Grup 1 kanserojen olarak sınıflandırılmakta olup akciğer kanseri, romatoid artrit ve sistemik skleroz (silikozis ile skleroderma birlikteliği: Erasmus sendromu) riskini de artırmaktadır.",
      "Kömür madeninde toz öyküsü alınırken kömürün türü kadar hangi kayanın kesildiği, solunabilir silika miktarı ve maruziyetin süresi de sorulur. Basit kömür işçisi pnömokonyozunda küçük opasiteler, ilerlemiş hastalıkta bir santimetreyi aşan büyük opasiteler görülebilir. Bu ikinci tablo progresif masif fibrozisi düşündürür. Romatoid artritle birlikte çok sayıda akciğer nodülü varsa Caplan sendromu akla gelir. Başka tozlar farklı görünümler oluşturur. Saf demir oksit birikimine bağlı siderozda grafi yoğun görünürken solunum işlevi korunabilir. Aynı kaynakçı silikaya da maruz kalmışsa karma toz hastalığı ve fibrozis olasılığı araştırılır. Grafideki gölgelerin yoğunluğu tek başına işlev kaybının derecesini vermez.",
    ],
    keyPoints: [
      "Silikozis ağırlıklı olarak akciğer üst zonlarını tutar, p, q veya r tipi küçük yuvarlak opasiteler ve hiler lenf nodlarında yumurta kabuğu kalsifikasyonu ile seyreder (Ek-2 C.1 yükümlülük süresi 10 yıl).",
      "Alveoler makrofaj işlevinin bozulması nedeniyle silikozisin en ciddi enfeksiyon komplikasyonu tüberkülozdur (silikotüberküloz).",
      "Akut silikozis kısa süreli yoğun maruziyette (örneğin kot kumlama) ortaya çıkar ve alveoler proteinozis benzeri ağır bir klinik tablo oluşturur.",
      "Caplan sendromu, KİP veya silikozis zemininde romatoid artrit ile birlikte akciğerde multipl büyük nodüllerin görülmesidir; talkozis, kaolinozis ve mikatozis başlıca silikat pnömokonyozlarıdır.",
      "Saf demir oksit, kalay oksit ve çözünürlüğü düşük baryum sülfat, klasik olarak az fibrozis yapan veya yapmayan toz birikimlerine örnektir. Ağır yakınma, işlev kaybı veya fibrozis varsa karma maruziyet ve diğer hastalıklar yeniden araştırılır.",
    ],
    tables: [
      {
        title: "Fibrojenik ve Benign Pnömokonyozların Karşılaştırması",
        headers: ["Pnömokonyoz Türü", "Etken Toz", "Radyolojik ve Klinik Özellik", "Özgül Komplikasyon ve SFT"],
        rows: [
          ["Kronik Silikozis", "Serbest kristal silika (SiO₂)", "Üst zon yuvarlak opasiteler (p, q, r) ve yumurta kabuğu hiler kalsifikasyon", "Silikotüberküloz, PMF, akciğer kanseri (IARC Grup 1); sistemik skleroz/skleroderma eşliğinde Erasmus sendromu"],
          ["Akut Silikozis ve Yapay Taş Tezgâhı", "Çok yoğun solunabilir kristal silika maruziyeti. Örneğin yapay taş kesimi ve kumlama.", "Aylar ile birkaç yıl içinde alveoler proteinozisi andıran görünüm gelişebilir.", "Ağır solunum yetmezliği ve hızlı ilerleme görülebilir."],
          ["Kömür İşçisi Pnömokonyozu (Antrasit / Taş Kömürü)", "Kömür madeni tozu. Tozun bileşimi, kristal silika miktarı ve birikimli maruziyet riski etkiler.", "Sıklıkla üst zonlarda küçük opasiteler. En uzun çapı 1 cm’yi aşan büyük opasiteler komplike formu düşündürür.", "Romatoid artrit ve çoklu akciğer nodülleri birlikteyse Caplan sendromu akla gelir."],
          ["Alüminozis (Shaver Hastalığı)", "Alüminozis ince alüminyum tozuna bağlı hastalıktır. Shaver hastalığı boksit işleme ve aşındırıcı üretimindeki karma toz/duman maruziyetiyle tanımlanan tablodur.", "Benign pnömokonyozlardan farklı olarak hızlı ilerleyen interstisyel fibrozis ve amfizematöz büller gelişir.", "Kötü prognoz, tekrarlayan spontan pnömotoraks ve ağır solunum yetmezliği tipiktir."],
          ["Talkozis · Kaolinozis · Benign Pnömokonyozlar", "Talk / kaolin (silikatlar) · Demir oksit (siderozis) / kalay oksit (stannozis) / baryum sülfat (baritozis)", "Talkozis ve kaolinoziste fibrotik nodüller görülebilir (asbestli talkta asbest riski); saf siderozis/stannozis/baritoziste yoğun radyoopak birikime karşın fibrozis çok azdır.", "Saf benign formlarda solunum işlevi çoğu kez korunur; eşlik eden silika maruziyeti ayrıca değerlendirilir."],
        ],
      },
      {
        title: "Koyu görünüm ile ilerleyen fibrozisi ayırmak",
        headers: ["Maruziyet", "Klinik yorum"],
        rows: [
          ["Demir oksit dumanı", "Saf siderozda yoğun radyoopak gölgelerle birlikte solunum işlevi korunabilir. Öksürük veya işlev kaybı varsa eşlik eden silika, diğer dumanlar ve başka hastalıklar araştırılır."],
          ["Doğal grafit", "Doğal grafit tozuna yoğun maruziyet pnömokonyoz yapabilir. Eşlik eden kristal silika fibrozis ve ağır hastalık riskini artırabilir."],
          ["Talk ve diğer silikatlar", "Tozun mineral bileşimi ve eşlik eden lifler önemlidir. Ek-2 C-1/c’de akut silikatoz için 1 ay, kronik silikatoz için 10 yıl yazılıdır."],
          ["Kömür ve kaya kesimi", "Aynı madende işler farklı miktarlarda kömür ve silika tozu oluşturabilir. Risk, yalnızca madenin adıyla sıralanamaz. Maruziyet ölçümü ve iş geçmişi gerekir."],
        ],
      },
      {
        title: "Röntgende görülen toz gölgesi neyi kanıtlar?",
        headers: ["Madde", "İş öyküsü ve bulguyu birlikte okuma"],
        rows: [
          ["Grafit ve talk", "Her ikisiyle de pnömokonyoz gelişebilir. Kristal silika veya başka liflerin eşlik etmesi riski ve beklenen tabloyu değiştirir."],
          ["Baryum sülfat", "Baritozda radyoopak gölgeler oluşabilir. Belirgin grafi bulgusu tek başına ileri fibrozis veya aynı ağırlıkta solunum işlev kaybı anlamına gelmez."],
          ["Kömür, silika ve fibrojenik potansiyel", "Parçacığın solunum yolunda nereye ulaştığı kadar mineral yapısı, maruziyetin yoğunluğu ve süresi önemlidir. Büyük geometrik çap her koşulda daha büyük akciğer tehlikesi göstermez."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Klinik Değerlendirme Örneği",
        body: "14 yıl boyunca seramik ve taş kırma tesisinde çalışmış 48 yaşında erkek işçide efor dispnesi gelişiyor. PA akciğer grafisinde bilateral üst zonlarda q tipi yuvarlak nodüller ve hiler lenf nodlarında yumurta kabuğu kalsifikasyonu saptanıyor. Bu radyolojik ve mesleki öykü öncelikle kronik silikozisi düşündürür; hastanın eş zamanlı olarak tüberküloz açısından taranması klinik açıdan zorunludur.",
      },
    ],
    goals: [
      { id: "M05-T19-G1", title: "Silikozisin radyolojik bulgularını ve tüberküloz ilişkisini tanımak" },
      { id: "M05-T19-G2", title: "Caplan sendromu ve benign pnömokonyozları ayırt etmek" },
    ],
  },
  {
    id: "M05-T20",
    chapterId: "ch-05",
    title: "Asbestozis, Plevral Hastalıklar ve Mezotelyoma",
    subtitle: "0,1 lif/cm³, alt zon lineer opasiteler (s, t, u), ferrujinöz cisimcik ve 40 yıl kayıt",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Asbest akciğer dokusunu ve akciğer zarını farklı biçimlerde etkileyebilir. Plevral plak geçmiş teması düşündürür. Asbestozis akciğer dokusundaki fibrozistir. Mezotelyoma ile akciğer kanserinde ise maruziyet ve sigara öyküsünün anlamı farklıdır.",
    paragraphs: [
      "Asbest, ısıya ve kimyasallara dayanıklı lifsi silikat minerallerinin genel adıdır ve mineralojik olarak iki ana grupta incelenir. Serpantin grubunda yer alan krizotil (beyaz asbest) geçmişte endüstride %90'ın üzerinde kullanım oranına sahip olmuştur. Amfibol grubunu ise krosidolit (mavi asbest, en yüksek mezotelyoma riski taşıyan tür), amozit (kahverengi asbest), tremolit, antofilit ve aktinolit oluşturur. Günümüzde başlıca maruziyet alanları gemi sökümü, eski binaların yıkım ve tadilatı, yalıtım ve izolasyon işleri, eski fren-debriyaj balataları ile eternit olarak bilinen asbestli çimento boru ve levhaların sökümüdür.",
      "Asbestle Çalışmalarda Sağlık ve Güvenlik Önlemleri Hakkında Yönetmelik uyarınca ülkemizde asbestin her türlü üretimi, kullanımı ve satışı yasaklanmıştır; yalnızca mevcut yapılarda bulunan asbestin söküm, yıkım, tamir ve bakım işlerine izin verilir. Çalışma ortamındaki havada asbest lif konsantrasyonu 8 saatlik TWA olarak 0,1 lif/cm³ sınır değerini aşamaz; lif sayımında uzunluğu 5 µm'den büyük, çapı 3 µm'den küçük ve boy/çap oranı 3'ten büyük olan lifler esas alınır (28539 RG m.10). Söküm faaliyetleri yalnızca Asbest Söküm Uzmanı nezaretinde ve Asbest Söküm Çalışanı sertifikasına sahip personelce yürütülür; işe başlamadan önce Çalışma ve İş Kurumu İl Müdürlüğüne iş planı ile bildirim yapılır. Yönetmeliğin 16. maddesi gereği asbest çalışanlarının sağlık değerlendirmeleri ve akciğer radyografileri risk değerlendirmesine göre işyeri hekimi tarafından tekrarlanır ve bu aralık hiçbir biçimde 2 yılı aşamaz (eski 2003 yönetmeliğindeki 3 yıllık süre yürürlükten kalkmıştır).",
      "Asbestozisin radyolojik yerleşimi silikozisin tam tersidir: parankimal fibrozis ağırlıklı olarak akciğerin alt zonlarını ve bazallerini tutar, ILO kodlamasında s, t ve u harfleriyle gösterilen küçük düzensiz (çizgisel) opasiteler oluşturur ve kalp sınırlarının seçilemez hâle geldiği tüylü kalp (shaggy heart) görünümüne yol açar. Balgam veya BAL incelemesinde demir-protein kılıfıyla sarılmış asbest liflerine asbest ya da ferrujinöz cisimcik adı verilir; bu bulgu maruziyetin göstergesidir ancak tek başına asbestozis tanısı koydurmaz. Asbest maruziyetinde radyografide en sık saptanan bulgu ise genellikle bilateral, diyafragmatik yerleşimli ve kalsifiye paryetal plevral plaklardır.",
      "Asbestin yol açtığı iki temel malignite arasındaki fark klinik değerlendirmede yol göstericidir. Akciğer kanseri, asbeste maruz kalanlarda sayıca en sık gelişen kanser türüdür ve tütün dumanı ile çarpımsal (sinerjik) bir risk artışı gösterir. Malign plevral veya peritoneal mezotelyoma ise asbest maruziyetine en özgül tümördür; genellikle 20–40 yıl gibi uzun bir latent dönemden sonra, görece çok düşük maruziyetlerde dahi ortaya çıkabilir ve sigara kullanımından bağımsızdır. Asbest dışı lifsi mineraller içinde özellikle ülkemizde Kapadokya yöresinde (Tuzköy, Karain) görülen ve IARC Grup 1 kesin kanserojen sınıfında yer alan zeolit lifi eriyonit, asbestten dahi güçlü biçimde endemik plevral mezotelyomaya yol açar. Uzun latent dönem nedeniyle asbestle çalışanlara ait sağlık kayıtları maruziyetin bitiminden itibaren en az 40 yıl boyunca saklanır; işyerinin kapanması hâlinde bu kayıtlar SGK İl Müdürlüğüne devredilir (28539 RG m.17/1-ç).",
    ],
    keyPoints: [
      "Asbest için 8 saatlik mesleki maruziyet sınır değeri 0,1 lif/cm³'tür ve söküm işleri yalnızca sertifikalı çalışanlar ile Asbest Söküm Uzmanı gözetiminde yürütülür.",
      "Yönetmelik Madde 16 gereği periyodik sağlık değerlendirmesi ve akciğer grafisi aralığı 2 yılı aşamaz; Ek-2 C.1 yükümlülük süresi 10 yıl olup sağlık kayıtları maruziyet bitiminden itibaren en az 40 yıl saklanır.",
      "Silikozis üst zonlarda yuvarlak opasiteler ve yumurta kabuğu kalsifikasyonu yaparken, asbestozis alt zonlarda düzensiz opasiteler (s, t, u) ve kalsifiye plevral plaklarla seyreder.",
      "Malign mezotelyoma en çok krosidolit (mavi asbest) ile ilişkili, asbeste en özgül tümördür ve sigaradan bağımsız olarak gelişir.",
      "Akciğer kanseri asbest maruziyetinde sayıca en sık görülen malignitedir ve sigara ile sinerjik etkileşim gösterir.",
    ],
    tables: [
      {
        title: "Asbest işlerinde sağlık gözetimi ve sınırlı istisna",
        headers: ["Yönetmelik hükmü", "Ne değiştirir?"],
        rows: [
          ["m.6/3 · Dar uygulama", "Risk değerlendirmesi 0,1 lif/cm³ sınırının altında olduğunu gösteriyorsa ve iş maddede sayılan sınırlı gruba giriyorsa m.9, 16 ve 17 uygulanmayabilir. Kolay kırılmayan malzemede geçici kısa bakım ve yalnız örnek alma, listedeki örneklerdir."],
          ["m.16 ve Ek-I · Gözetim", "İşe ilk başlayanın sağlık durumu ve özellikle solunum sistemi değerlendirilir. Akciğer grafisi tekrar aralığı iki yılı aşmaz. Maruziyet bitince hekim, sağlık gözetiminin sürdürülmesi gereken süreyi belirleyebilir."],
          ["m.17 · Kayıt", "Kayıtlar maruziyetin bitiminden sonra en az 40 yıl tutulur. İşyeri kapanırsa kayıtlar SGK il müdürlüğüne teslim edilir."],
        ],
        caption: "Düşük ölçüm tek başına tüm söküm işlerini bildirim ve sağlık gözetimi dışında bırakmaz.",
      },
      {
        title: "Asbest bulunan yapıda söküm öncesi, sırası ve sonrası",
        headers: ["Durum", "Kural ve ayırıcı ayrıntı"],
        rows: [
          ["M.4–5, tanım ve yasak", "Krizotil, amozit, krosidolit, tremolit, aktinolit ve antofilit yönetmelikte sayılır. M.5 asbestin çıkarılmasını, işlenmesini, satışını ve ithalatını, asbestli ürünlerin ithalatını, satışını, üretimini ve işlenmesini yasaklar. Var olan asbestin güvenli uzaklaştırılması özel kurallara tabidir."],
          ["M.6–9, değerlendirme ve bildirim", "Söküm öncesi malzemenin niteliği ve olası maruziyet değerlendirilir. İşveren, iş planıyla birlikte işyerinin bağlı olduğu Çalışma ve İş Kurumu İl Müdürlüğüne işe başlamadan önce bildirim yapar. Söküm çalışanı ilgili eğitimi alır, çalışma söküm uzmanı gözetiminde yürütülür."],
          ["M.6/3, sınırlı istisna", "Düzensiz ve düşük yoğunluklu maruziyet tek başına yeterli değildir. Risk değerlendirmesi sınırın aşılmadığını göstermeli ve yapılan iş fıkrada sayılan faaliyetlerden olmalıdır. Bu durumda yalnız fıkranın açıkça saydığı hükümler uygulanmayabilir."],
          ["M.10–12, kişisel maruziyet", "8 saatlik zaman ağırlıklı sınır 0,1 lif/cm³. Sayılan lifin boyu 5 µm’den büyük, eni 3 µm’den küçük, boy/en oranı 3’ten büyük. Ölçüm yetkili ve akredite laboratuvarca yapılır. Aşımda neden bulunup önlem alınmadan etkilenmiş alanda iş sürdürülmez."],
          ["M.16–17, gözetim ve belge", "İşe başlamadan önce akciğer grafisi ve klinik değerlendirme yapılır. Hekim, risk değerlendirmesi ve ölçüm sonuçlarına göre gerekli sağlık gözetimini planlar. Akciğer grafisinin tekrar aralığı 2 yılı aşmaz. Asbest maruziyet kayıtları maruziyetin sonundan en az 40 yıl saklanır."],
        ],
        caption: "İşe başlamadan bildirim ile maruziyet bittikten sonra saklama süresini aynı takvimden başlatma.",
      },
      {
        title: "Asbest İlişkili Hastalıklar ve Yönetmelik Parametreleri",
        headers: ["Klinik Tablo veya Parametre", "Temel Özellik ve İlişkili Faktör"],
        rows: [
          ["Benign Plevral Bulgular (4 Tablo)", "Paryetal kalsifiye plevral plak (en sık bulgu, diyafragmatik), benign asbest plevral efüzyonu, diffüz plevral kalınlaşma ve yuvarlak atelektazi"],
          ["Asbestozis", "Alt zonlarda s, t, u tipi düzensiz çizgisel opasiteler, tüylü kalp görünümü ve restriktif SFT"],
          ["Akciğer Karsinomu", "Asbest ve sigara birlikte olduğunda akciğer kanseri riski belirgin artar. Riskin büyüklüğü maruziyet öyküsüne göre değişir."],
          ["Malign Mezotelyoma & Eriyonit (Kapadokya)", "Asbeste en özgül malignitedir (en çok krosidolit); 20–40 yıl latent süreli olup sigaradan bağımsızdır. Asbest dışı lifsi zeolit minerali olan eriyonit (Kapadokya volkanik tüfü, IARC Grup 1) de endemik plevral mezotelyomaya yol açar."],
          ["Mevzuat Sınırları", "TWA 0,1 lif/cm³; en geç 2 yılda bir muayene ve akciğer grafisi; maruziyet sonrası 40 yıl kayıt saklama"],
        ],
      },
      {
        title: "Asbest işinde eğitim, bildirim ve ölçüm",
        headers: ["Sorumluluk", "Uygulama"],
        rows: [
          ["Uzmanın ve çalışanın eğitimi · m.19", "İSGÜM söküm uzmanına 5 günlük eğitim verir. Uzman sınav sonunda belge alır ve beş yılda bir 6 saatlik yenileme eğitimine katılır. Söküm çalışanı kendi görevine uygun eğitim alır. Söküm, belge sahibi uzmanın gözetiminde yürütülür."],
          ["İşe başlamadan önce bildirim ve iş bitim belgesi · m.9", "İşveren iş planını ve gerekli belgeleri içeren bildirimi Çalışma ve İş Kurumu il müdürlüğüne işe başlamadan önce verir (7 gün gibi sabit ön süre yoktur). Söküm bitince yetkili laboratuvar ölçümüyle maruziyet riski kalmadığını gösteren iş bitim raporu İl Müdürlüğüne teslim edilir."],
          ["Sınır değer, ölçüm ve saha kontrolü · m.10–13", "Sekiz saatlik zaman ağırlıklı sınır 0,1 lif/cm³’tür. Kişisel örnek ve lif sayımı yetkili laboratuvarca yürütülür. Havaya yeniden lif karışmasını önleyen yöntem ve uygun mahfaza, solunum ve cilt korumasıyla birlikte planlanır. Tıbbi gözetim ekindeki liste ile IARC’nin kanser kanıtı sınıflaması farklı soruları yanıtlar."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Tersane Söküm İşçisinde Plevral Plak ve Alt Zon Fibrozisi",
        body: "Gemi söküm tersanesinde yirmi yıl önce izolasyon sökümü yapmış 58 yaşındaki bir çalışanın akciğer grafisinde her iki bazalde t tipi düzensiz çizgisel opasiteler ve diyafragma kubbesi üzerinde kalsifiye plevral plaklar saptanıyor. Balgamda ferrujinöz cisimcik görülmesi geçmiş asbest maruziyetini doğrular; SFT'de restriktif patern ve DLCO düşüklüğü ile birlikte tablo asbestozis olarak değerlendirilir.",
      },
    ],
    goals: [
      { id: "M05-T20-G1", title: "Asbest yönetmeliği sınır değerini (0,1 lif/cm³) ve söküm kurallarını bilmek" },
      { id: "M05-T20-G2", title: "Asbestozis, plevral plak, mezotelyoma ve akciğer kanseri farklarını ayırt etmek" },
    ],
  },
  {
    id: "M05-T21",
    chapterId: "ch-05",
    title: "Bisinozis, Mesleki Astım, Hipersensitivite Pnömonisi ve Berilyozis",
    subtitle: "Pazartesi sabahı sendromu, izosiyanatlar, çiftçi akciğeri, sarkoidoz taklidi ve SFT",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Vardiya içinde göğsü sıkışan bir tekstil işçisiyle küflü samanla çalıştıktan saatler sonra ateşi çıkan bir çiftçinin öyküsü farklı tanılara götürür. Başlangıç zamanı, etkenden uzaklaşınca ne olduğu ve solunum testlerinin örüntüsü, tek başına iş unvanından daha çok bilgi verir.",
    paragraphs: [
      "Bisinozis, ham pamuk, keten ve kenevir tozlarına maruz kalan tekstil ve çırçır işçilerinde gelişen, bitkisel tozlarla taşınan gram-negatif bakteri endotoksinlerinin tetiklediği bir hava yolu hastalığıdır. Klinik öyküdeki en ayırt edici özellik, hafta sonu tatilinden dönülüp çalışmaya başlanan ilk günün ilk saatlerinde ortaya çıkan göğüste sıkışma, hırıltı, öksürük ve FEV₁ düşüşüdür. Schilling sınıflamasına göre Evre 0 semptomsuz, Evre ½ ilk iş gününde ara sıra sıkışma, Evre 1 her Pazartesi sıkışma, Evre 2 Pazartesi ve haftanın diğer günlerinde sıkışma, Evre 3 ise Evre 2 bulgularına eklenen kalıcı solunum fonksiyon kaybı (KOAH) olarak evrelenir.",
      "Fırında çalışan bir kişide izin günlerinde düzelen hışıltı, astımın işle ilişkisini araştırmak için iyi bir başlangıçtır. Un, lateks ve bazı enzimler duyarlanma oluşturabilir. Boya ve poliüretan işlerinde diizosiyanatlar, lehim işlerinde kolofoni de önemlidir. Önce değişken hava akımı kısıtlanması araştırılır. Spirometri normalse ve şüphe sürüyorsa özgül olmayan bronş provokasyon testi hava yolu aşırı yanıtlılığını gösterebilir. Bu test pozitif çıksa bile işyerindeki sorumlu maddeyi söylemez. İşte ve işten uzakta ölçülen seri tepe akımları görev ve ilaç günlüğüyle karşılaştırılır. Daha önce astımı olmayan birinde tek yoğun irritan temastan sonraki ilk gün başlayan ve en az üç ay süren astım benzeri tabloda, diğer ölçütler ve nedenler de değerlendirilerek reaktif hava yolu disfonksiyon sendromu düşünülür.",
      "Küflü samanla çalışan çiftçide veya kuşlarla yakın teması olan kişide maruziyetten saatler sonra ateş, öksürük ve nefes darlığı hipersensitivite pnömonisini düşündürebilir. Küflü şeker kamışı posasıyla ilişkili biçimine bagasozis, mantar meşesi kabuğuyla ilişkili biçimine suberozis denir. Tanıda ayrıntılı maruziyet öyküsü, yüksek çözünürlüklü tomografi ve gerektiğinde diğer göğüs hastalıkları incelemeleri birlikte değerlendirilir. Antijene özgü IgG, geçmiş temas lehine olabilir ve tek başına hastalığı doğrulamaz. Yoğun organik tozdan sonra gelişen organik toz toksik sendromu ise önceden duyarlanma gerektirmez. Grafi çoğu zaman olağandır. Devam eden yakınma veya anormal görüntü başka nedenlerin de araştırılmasını gerektirir.",
      "Berilyum tozu veya dumanına havacılık, nükleer teknoloji, elektronik ve alaşım işlemede rastlanır. Kronik berilyum hastalığında akciğerdeki kazeifiye olmayan granülomlar sarkoidozu düşündürebilir. Meslek öyküsü bu noktada tanıyı değiştirir. Berilyum lenfosit proliferasyon testi, yani BeLPT, berilyuma duyarlanmayı gösterir. Duyarlanma ile birlikte akciğerde granülomatöz inflamasyon kanıtı kronik berilyum hastalığı tanısını destekler.",
      "Klinik pratikte ayırıcı tanıya giren üç özel mesleki akciğer tablosu daha vardır. Tungsten karbür ve kobalt tozlarına maruz kalan taşlama ve kesici alet çalışanlarında Sert Metal Akciğer Hastalığı (histopatolojide karakteristik dev hücreli interstisyel pnömoni) gelişebilir ve tungsten karbürlü kobalt IARC Grup 2A sınıfındadır. Yapay tereyağı aroması üretiminde ve mikrodalga patlamış mısır tesislerinde solunan diasetil buharı, küçük hava yollarında geri dönüşsüz daralma ve obstrüksiyon yapan bronşiyolitis obliteransa (patlamış mısır işçisi akciğeri / popcorn lung) yol açar. Floropolimerlerin, özellikle teflonun (PTFE) yüksek sıcaklıklarda pirolizi sonucu açığa çıkan dumanların solunması ise metal dumanı ateşine benzeyen, akut ateş ve titremeyle seyreden polimer dumanı ateşini oluşturur.",
    ],
    keyPoints: [
      "Bisinozis, ham pamuk, keten ve kenevir tozlarındaki endotoksinlere bağlı olarak Pazartesi sabahı göğüste sıkışma ve FEV₁ düşüşüyle seyreder (Schilling Evre 0, ½, 1, 2, 3).",
      "Duyarlandırıcıya bağlı mesleki astımda bir gecikme dönemi olabilir. Daha önce var olan astımın işte kötüleşmesi ayrı bir durumdur. Metakolin yanıtı astım olasılığını değerlendirir, mesleki nedeni tek başına belirlemez.",
      "Çiftçi akciğerinde küflü organik malzemeyle temas önemlidir. Restriksiyon ve düşük difüzyon kapasitesi görülebilir. Özgül IgG, o antijenle temasın ipucudur. Tanı öykü, görüntüleme ve gerektiğinde ileri incelemelerle konur.",
      "Kan testi metale karşı duyarlanmayı gösterebilir. Kronik berilyum hastalığı için akciğerde granülom oluşumu da araştırılır. Duyarlanma saptanan herkeste akciğer hastalığı bulunmaz.",
      "Sert metal (kobalt ve tungsten karbür) dev hücreli interstisyel pnömoniye, yapay tereyağı aroması diasetil geri dönüşsüz bronşiyolitis obliteransa (popcorn lung), aşırı ısınmış teflon (PTFE) ise polimer dumanı ateşine neden olur.",
      "Rutin SFT'de FEV₁/FVC referans alt sınırın altındaysa obstrüksiyon vardır. FVC düşük ve oran korunmuşsa restriksiyon olasılığı akciğer hacimleriyle araştırılır.",
    ],
    tables: [
      {
        title: "Organik Toz ve İmmünolojik Mesleki Akciğer Hastalıkları Karşılaştırması",
        headers: ["Hastalık", "Başlıca Etken ve Sektör", "SFT Paterni ve Mekanizma", "Ayırt Edici Klinik / Tanısal Özellik"],
        rows: [
          ["Bisinozis", "Ham pamuk, keten, kenevir (endotoksin)", "Obstrüktif (vardiya sonunda FEV₁ >100 mL veya >%10 düşüş)", "Tatil dönüşü ilk iş gününde göğüste sıkışma (Schilling 0–3). Ek-2’de ilk iş günü tablosu 15 gün, kronik obstrüktif biçim 3 yıl."],
          ["Mesleki Astım & İşle İlgili KOAH", "Un ve enzimler, ayrıca diizosiyanatlar gibi düşük molekül ağırlıklı maddeler mesleki astıma yol açabilir. Toz, gaz, duman ve buhar KOAH riskini artırabilir.", "Astımda zamanla değişen hava akımı kısıtlılığı, KOAH’ta ise kalıcı kısıtlılık beklenir. Tütün öyküsü iş maruziyetinin rolünü dışlamaz.", "İş günlerinde ve işten uzakta, gün içinde tekrarlanan ve birkaç haftaya yayılan tepe akımı kaydı iş bağlantısını değerlendirmeye yardım eder."],
          ["Hipersensitivite Pnömonisi", "Küflü saman, kuş antijenleri, mantar kompostu, kontamine metal işleme sıvısı gibi maruziyetler.", "Restriksiyon ve düşük DLCO görülebilir. Normal veya obstrüktif sonuç hastalığı tek başına dışlamaz.", "Yoğun temastan saatler sonra ateş ve nefes darlığı olabilir. Fibrotik biçim yavaş ilerleyebilir."],
          ["Organik Toz Toksik Sendromu", "Küflü tahıl veya silo tozuna tek yoğun maruziyet", "Non-immün endotoksin reaksiyonu", "Yoğun temastan saatler sonra ateş ve kas ağrısı olabilir. Grafi çoğu kez olağandır."],
          ["Kronik Berilyozis (CBD)", "Berilyum alaşımı (uzay, elektronik, diş)", "Kazeifiye olmayan granülomlar", "Berilyuma duyarlanma (BeLPT) ve akciğerde granülomatöz inflamasyon (sarkoidoz taklidi)"],
          ["Sert Metal, Diasetil & Polimer Dumanı Ateşi", "Kobalt/tungsten karbür · Yapay tereyağı aroması (diasetil) · Aşırı ısınmış teflon (PTFE)", "Sert metal: dev hücreli interstisyel pnömoni · Diasetil: geri dönüşsüz bronşiyolitis obliterans (popcorn lung) · PTFE pirolizi: polimer dumanı ateşi", "Sert metal (kobalt+WC) IARC Grup 2A; PTFE polimer dumanı ateşi atölyede sigara kontaminasyonuyla tetiklenir ve 24–48 saatte düzelir."],
        ],
      },
      {
        title: "Astımda test hangi soruya yanıt verir?",
        headers: ["Bulgu veya test", "Ne öğreniriz?"],
        rows: [
          ["Spirometri ve bronkodilatör yanıtı", "Değişken hava akımı kısıtlanmasını araştırır. Şikâyetsiz bir günde normal sonuç astım olasılığını bitirmez."],
          ["Özgül olmayan bronş provokasyonu", "Gerekli görülen hastada hava yolu aşırı yanıtlılığını gösterir. Pozitif metakolin testi, sorumlu işyeri ajanını veya alınan dozu belirlemez."],
          ["İş ve izin günlerinde seri PEF", "İş sırasındaki değişim ile işten uzaklaşınca düzelme karşılaştırılır. Çalışma saatleri, görevler ve kullanılan ilaçlar birlikte kaydedilir."],
          ["Özgül inhalasyon provokasyonu", "Seçilmiş olgularda uzman merkez, şüphe edilen etkenin astımla ilişkisini araştırabilir. Çalışanı işyerinde kontrolsüz biçimde yeniden maruz bırakmak tanı yöntemi değildir."],
        ],
      },
      {
        title: "Kuş bakıcısında nefes darlığı neden işten uzakta da sürebilir?",
        headers: ["Hekimin sorusu", "Hipersensitivite pnömonisinde yorum"],
        rows: [
          ["Evde ve işte aynı antijen var mı?", "Kuşlarla temas hem işte hem evde sürebilir. Antijenin kaynağını belirleyip maruziyeti sonlandırmak tedavinin temelidir. Yalnız hafta sonundaki değişime bakmak teması gözden kaçırabilir."],
          ["Bütün hastalar aynı ilaçla iyileşir mi?", "Hastalık fibrozisle seyredebilir. Akciğer işlevi, görüntüleme, klinik gidiş ve antijenden uzaklaşmaya yanıt tedavi kararını belirler. Bütün hastalığı ortadan kaldıran tek bir özgül ilaç yoktur."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Pazartesi Sabahı Göğüste Sıkışma: Bisinozis Evrelemesi",
        body: "Pamuk ipliği fabrikasının hallaç ve tarak bölümünde 6 yıldır çalışan bir işçi, hafta sonu tatilinden döndüğü Pazartesi sabahları işe başladıktan birkaç saat sonra göğsünde baskı ve nefes darlığı başladığını, Çarşamba gününden itibaren şikâyetlerinin hafiflediğini belirtiyor. Vardiya başı ve sonu spirometride FEV₁ değerinde %15 düşüş saptanması Schilling sınıflamasına göre Evre 1 bisinozis ile uyumludur.",
      },
    ],
    goals: [
      { id: "M05-T21-G1", title: "Bisinozis, mesleki astım/RADS, HP ve berilyozis klinik vakalarını ayırmak" },
      { id: "M05-T21-G2", title: "SFT'de obstrüktif ve restriktif paternleri yorumlamak" },
    ],
  },

  // ===================== Bölüm 06 =====================
  {
    id: "M06-T22",
    chapterId: "ch-06",
    title: "Mesleki Toksikoloji İlkeleri, Maruziyet Limitleri ve Biyolojik İzlem",
    subtitle: "LD₅₀, NOAEL/LOAEL, TWA–STEL–Ceiling, IDLH, TLV/PEL/REL/MAK ve BEI kavramları",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Yüksek",
    summary:
      "Havadaki ölçüm hangi zaman aralığında ne kadar madde solunabileceğini, biyolojik izlem ise seçilen belirtece göre vücuda alınan maddeyi, metabolitini veya biyolojik etkisini anlamaya yardım eder. Sonuçları yorumlarken ölçümün birimi, zamanı ve dayandığı sınır birlikte okunur.",
    paragraphs: [
      "İşyerlerindeki kimyasal maddelerin vücuda en sık ve klinik açıdan en tehlikeli giriş yolu solunum sistemidir; geniş alveoler yüzey nedeniyle maddeler karaciğer ilk geçiş etkisine uğramadan doğrudan sistemik dolaşıma geçer. İkinci önemli giriş yolu benzen, toluen, anilin ve organofosfatlar gibi lipofilik bileşikler için deridir ('Deri' uyarılı maddeler). Sindirim yoluyla emilim ise el yıkamadan yemek yeme veya sigara içme gibi hijyen eksiklikleriyle, özellikle kurşun maruziyetinde önem kazanır. Vücuda giren lipofilik kimyasallar karaciğerde iki aşamada metabolize olur: Faz I tepkimeleri (Sitokrom P450 oksidasyon/redüksiyon/hidroliz) bazen daha toksik ara ürünler oluşturur (biyolojik aktivasyon; benzen ve n-hekzan gibi), Faz II konjugasyon tepkimeleri (glukuronidasyon, sülfatasyon, glutatyon) ise suda çözünürlüğü artırarak böbrekten atılımı kolaylaştırır.",
      "Toksikolojide doz-yanıt ilişkisini tanımlayan temel ölçütlerden LD₅₀ (medyan letal doz) deney hayvanlarının %50'sinde ölüme yol açan dozu, LC₅₀ (medyan letal konsantrasyon) ise gaz ve buharlarda solunum havasında %50 ölüme yol açan derişimi ifade eder; LD₅₀ veya LC₅₀ değeri küçüldükçe maddenin akut toksisitesi artar. NOAEL gözlenen herhangi bir yan etkinin ortaya çıkmadığı en yüksek dozu, LOAEL yan etkinin gözlenebildiği en düşük dozu, BMD (Benchmark Dose) ise istatistiksel referans dozu tanımlar ve insan maruziyet sınırları belirlenirken bunlara Belirsizlik Faktörü (UF) uygulanır. Kimyasal etkileşimlerde etkilerin toplanması aditif etki (2 + 3 = 5), toplam etkinin katlanması sinerjik etki (2 + 3 = 10; asbest + sigara), tek başına zararsız bir maddenin diğerini ağırlaştırması potansiyalizasyon (0 + 2 = 8; izopropanol + CCl₄), bir maddenin diğerini azaltması ise antagonist etki (antidot) adını alır.",
      "Sekiz saatlik zaman ağırlıklı ortalama (TWA) ile on beş dakikalık kısa süreli sınır (STEL) farklı sorulara yanıt verir. Vardiya ortalamasının düşük çıkması kısa bir işte yüksek maruziyeti dışlamaz. Tavan değer, belirlenen ölçüm yöntemine göre çalışma sırasında aşılmaması gereken düzeydir. NIOSH’un IDLH kavramı yaşamı tehdit eden, geri dönüşsüz sağlık etkisi yaratabilen veya kaçışı güçleştiren ortamı tanımlar. Çalışana güvenli bir bekleme süresi vermez. OSHA’nın PEL değerleri ABD’de düzenleyici sınırlar, NIOSH’un REL değerleri önerilerdir. ACGIH mesleki maruziyet için TLV, biyolojik izlem için BEI yayımlar. Türkiye’de yasal karşılaştırma ilgili ulusal mevzuatın ekine göre yapılır.",
      "Biyolojik izlem (BEI / Biyolojik Sınır Değer), kan, idrar veya soluk havasında kimyasalın kendisini, özgül metabolitini ya da biyolojik etkisini (kan Pb, ALA, ZPP, eritrosit AChE gibi) ölçmeye dayanır. Ortam havası ölçümlerine göre en büyük üstünlüğü, solunumun yanı sıra deri ve sindirim yoluyla emilimi, kişisel hijyen alışkanlıklarını ve KKD etkinliğini de yansıtarak gerçek iç dozu göstermesidir.",
      "Kimyasal Maddeler Yönetmeliği’nin üçüncü ekinde dört madde sayılır. Bunlar iki naftilamin ve tuzları, dört aminodifenil ve tuzları, benzidin ve tuzları ile dört nitrodifenildir. Ek tablosundaki ortak değer ağırlıkça yüzde sıfır virgül birdir. On birinci madde yasak için belirtilen orandan fazla bulunma ifadesini kullanır. Ek ise başka bir maddede veya atıkta derişim sınırın altındaysa yasağın uygulanmayacağını söyler. Tam sınırdaki bir örnek için iki metnin sözlerini ayırmak gerekir. Bilimsel araştırma ve deney, yan üründen veya atıktan ayırma ve teknoloji gereği zorunlu ara madde kullanımı için Bakanlık izni gerekir. Bu işlerde de tam kapalı sistem, mümkün olan en az miktar ve çalışan maruziyetinin önlenmesi şarttır.",
      "Kimyasal Maddeler Yönetmeliğinin birinci ekinde klor için yalnızca kısa süreli sınır verilir. Hidrojen sülfürde sekiz saatlik ortalama ile kısa süreli sınır ikisi de vardır. Maden yönetmeliğinde, yeraltında aynı gaz için işe özgü ayrı bir değer görürüz. Karbon monoksitte de kaynak önemlidir. Bir Avrupa Birliği direktifinde okuduğun yirmi ve yüz ppm değerleri, maden mevzuatındaki elli ppm ile aynı durumu tarif etmez. Mangan satırında ise Türkçe resmî tablonun kullandığı fraksiyon adlarını, ölçüm standardındaki terimlerle birlikte kontrol etmek gerekir.",
    ],
    keyPoints: [
      "LD₅₀ değeri küçüldükçe akut toksisite artar; NOAEL yan etkinin gözlenmediği en yüksek, LOAEL yan etkinin gözlendiği en düşük dozdur.",
      "Ortalama maruziyet, kısa süreli sınır ve tavan değer aynı ölçümle her zaman değerlendirilemez. IDLH yaşam veya sağlık için ani tehlikeyi ve güvenli kaçışın engellenmesi olasılığını ifade eder.",
      "Biyolojik izlem (BEI), solunum, deri ve sindirim yollarının tamamından alınan toplam iç maruziyeti ve KKD etkinliğini birlikte yansıtır.",
      "Dört madde için ortak limit ağırlıkça yüzde sıfır virgül birdir. Ek tabloda derişim istisnası sınırın altındaki karışım veya atık içindir. Ana maddenin yasak hükmünde sınırın aşılması ifadesi kullanılır. Ek listesine girmek tek başına bir maddenin kanserojenlik sınıfını göstermez.",
      "Ek-1’de klorun STEL’i 0,5 ppm, H₂S’in TWA/STEL’i 5/10 ppm, amonyağın 20/50 ppm ve toluen ile ksilenin 50/100 ppm’dir. CO’nun 20/100 ppm değerleri AB 2017/164, yeraltı madenindeki 50 ppm koşulu Maden Yönetmeliği Ek-3 kaynaklıdır.",
      "Potansiyalizasyon, tek başına toksik olmayan bir maddenin diğerinin zararlılığını katlamasıdır (örneğin izopropanol ve karbon tetraklorür).",
    ],
    tables: [
      {
        title: "Karbon monoksitte kaynağı doğru seçmek",
        headers: ["Kaynak", "Sınır ve uygulama alanı"],
        rows: [
          ["AB 2017/164", "CO için gösterge değer TWA 20 ppm (23 mg/m³), kısa süreli değer 100 ppm (117 mg/m³)."],
          ["Maden Yönetmeliği Ek-3 m.8.5", "Yeraltında 50 ppm üzerindeki CO düzeyi için çalışma kısıtı. Bu sayıyı başka işlerdeki TWA veya STEL ile eşitleme."],
          ["Türkiye Kimyasal Maddeler Yönetmeliği Ek-1", "2023 değişikliği işlenmiş ulusal tabloda CO için ayrı satır bulunmaz. CO₂ ayrı maddedir ve TWA değeri 5.000 ppm’dir."],
        ],
      },
      {
        title: "Kimyasal Maddeler Yönetmeliği Ek-1 Başlıca Sınır Değerleri (32345 RG Güncel)",
        headers: ["Madde", "TWA (8 saat)", "STEL (15 dk)", "Uygulama Notu"],
        rows: [
          ["Klor (Cl₂)", "Tanımlı değil", "0,5 ppm (1,5 mg/m³)", "Yalnızca STEL tanımlıdır"],
          ["Hidrojen Sülfür (H₂S)", "5 ppm (7 mg/m³)", "10 ppm (14 mg/m³)", "Maden Ek-3 üst sınırı 20 ppm"],
          ["Susuz amonyak (NH₃)", "20 ppm (14 mg/m³)", "50 ppm (36 mg/m³)", "Suda yüksek çözünürlüklü irritan. Ek-1’in bu satırında Deri işareti yoktur."],
          ["Toluen", "50 ppm (192 mg/m³)", "100 ppm (384 mg/m³)", "Deri uyarılı"],
          ["Ksilen", "50 ppm (221 mg/m³)", "100 ppm (442 mg/m³)", "Deri uyarılı"],
          ["n-Hekzan", "20 ppm (72 mg/m³)", "Tanımlı değil", "2,5-hekzandion polinöropatisi"],
          ["Cıva ve iki değerlikli inorganik cıva bileşikleri", "0,02 mg/m³ (Hg olarak)", "Tanımlı değil", "32345 RG Ek-1 satırında ppm ve Deri işareti bulunmaz. Ek-1’deki ayrı cıva buharı satırı ile karıştırma."],
          ["Ek-1 Birim Tanımı (20 °C · 101,3 kPa) & Deri Geçişi", "mg/m³ (20 °C ve 101,3 kPa)", "ppm = mL/m³", "Çizgi (—) değer tanımlanmadığını gösterir, risksizlik değildir. Deri işareti, deri yoluyla emilimin toplam maruziyete önemli katkısını gösterir. Örnekler arasında anilin, toluen, ksilen ve dimetilformamid vardır."],
          ["Aseton ve CO₂", "500 ppm / 5000 ppm", "Tanımlı değil", "CO₂ oksijeni azaltabilir ve yüksek derişimde doğrudan hiperkapniye yol açabilir."],
          ["Nitrobenzen vs. Nitrik Asit (Deri İşareti Ayrımı)", "Nitrobenzen: 0,2 ppm (1 mg/m³) · Nitrik asit: TWA yok", "Nitrik asit STEL: 1 ppm (2,6 mg/m³)", "Nitrobenzende ‘Deri’ uyarısı vardır (methemoglobinemi); nitrik asitte ‘Deri’ uyarısı yoktur"],
          ["Kükürt dioksit (SO₂)", "0,5 ppm (1,3 mg/m³)", "1 ppm (2,7 mg/m³)", "32345 RG Ek-1’de sülfür dioksit adıyla geçer."],
          ["Azot dioksit (NO₂)", "0,5 ppm (0,96 mg/m³)", "1 ppm (1,91 mg/m³)", "32345 RG Ek-1’de nitrojen dioksit adıyla geçer. Deri işareti yoktur."],
          ["Hidrojen klorür (HCl)", "5 ppm (8 mg/m³)", "10 ppm (15 mg/m³)", "Kuvvetli irritan."],
          ["Hidrojen florür (HF)", "1,8 ppm (1,5 mg/m³)", "3 ppm (2,5 mg/m³)", "İrritan ve sistemik toksisite riski olan etken."],
          ["Fosgen", "0,02 ppm (0,08 mg/m³)", "0,1 ppm (0,4 mg/m³)", "Gecikmeli akciğer ödemiyle ilişkilidir."],
          ["Hidrojen siyanür (HCN, siyanür olarak)", "0,9 ppm (1 mg/m³)", "4,5 ppm (5 mg/m³)", "Deri uyarılı."],
          ["Sodyum ve potasyum siyanit (siyanit formunda)", "1 mg/m³", "5 mg/m³", "Her iki satırda Deri işareti vardır. Aşağıda yer alan ayrı sodyum siyanür satırının notasyonu bu satırlara taşınmaz."],
          ["Metanol", "200 ppm (260 mg/m³)", "Tanımlı değil", "Deri uyarısı"],
          ["Karbon disülfür (CS₂)", "5 ppm (15 mg/m³)", "Tanımlı değil", "Deri uyarısı"],
          ["Fenol", "2 ppm (8 mg/m³)", "4 ppm (16 mg/m³)", "Deri uyarısı"],
          ["Etilen glikol", "20 ppm (52 mg/m³)", "40 ppm (104 mg/m³)", "Deri uyarısı"],
          ["Kloroform", "2 ppm (10 mg/m³)", "Tanımlı değil", "Deri uyarısı"],
          ["Karbon tetraklorür (CCl₄)", "1 ppm (6,4 mg/m³)", "5 ppm (32 mg/m³)", "Deri uyarısı"],
          ["Mangan ve inorganik mangan bileşikleri (Ek-1)", "Mangan olarak 0,2 mg/m³ “solunabilir oran”, 0,05 mg/m³ “teneffüs edilebilen oran”", "Tanımlı değil", "AB 2017/164’te aynı değerler sırasıyla inhalable ve respirable olarak adlandırılır. Soruda hangi kaynağın sorulduğuna bakılır."],
        ],
      },
      {
        title: "Ek-3 yasak listesi ile IARC sınıflamasını birlikte okumak",
        headers: ["Maddeler", "Bu bilgiden hangi sonuç çıkar?"],
        rows: [
          ["2-naftilamin ve tuzları, 4-aminodifenil ve tuzları, benzidin ve tuzları", "İlk üç satır tuzları da sayar. Ana bileşikler mesleki mesane kanseriyle ilişkilendirilen aromatik aminlerdir."],
          ["4-nitrodifenil (4-nitrobifenil, CAS 92-93-3)", "Dördüncü satırda tuzlar ayrıca yazmaz. IARC değerlendirmesinde Grup 3’tedir. Yasal yasak listesindeki yeri sürer."],
          ["Ağırlıkça %0,1", "M.11/1-a yasak hükmünde oranın aşılmasını anlatır. Ek-3 başka bir madde veya atıktaki derişim için istisnayı limitin altında tanımlar. Tam eşitlikte alt sınır istisnasına dayanılmaz."],
          ["İzinli üç çalışma · m.11/1-b", "Bilimsel araştırma ve deney, yan üründen veya atıktan ayırma, teknoloji gereği zorunlu ara madde kullanımı. Bakanlık izni, tam kapalı sistem, en az miktar ve maruziyetin önlenmesi birlikte aranır."],
        ],
      },
      {
        title: "Tehlikeli kimyasalla ilgili acil durumda sorumluluk",
        headers: ["Durum", "Kimyasal Maddeler Yönetmeliği m.8"],
        rows: [
          ["Çalışanların bulunduğu bölümde acil durum", "İşveren olumsuz etkileri azaltacak tedbirleri hemen alır ve çalışanları haberdar eder. Tehlikeli kimyasal bilgileri ile müdahale ve tahliye prosedürleri hazır tutulur."],
          ["Etkilenen alanda zorunlu çalışma", "Giriş, görevli çalışanlar ve olay yerine gelen dış müdahale ekipleriyle sınırlandırılır. Uygun kişisel koruyucu donanım ve özel güvenlik ekipmanı sağlanır. Korumasız kişilerin etkilenen alana girmesine izin verilmez."],
        ],
      },
      {
        title: "Baskın maruziyet yolunu meslek adı belirler mi?",
        headers: ["Çalışma koşulu", "Hangi bilgiyi ararız?"],
        rows: [
          ["Havaya yayılan toz veya buhar", "Solunum önemli bir mesleki giriş yoludur. Etkenin fiziksel biçimi, çalışma şekli ve çalışanın konumuna göre kişisel maruziyet araştırılır."],
          ["Sıvı çözücüyle temas", "Bazı maddeler sağlam deriden de emilebilir. Bir hava ölçümü çalışan üzerindeki toplam dozu tek başına göstermez. Ürün içeriği, sıçrama ve temas süresi araştırılır."],
          ["Kirli elle yemek yeme", "Ağız yoluyla alım da mümkündür. El hijyeni, çalışma ve yemek alanlarının ayrılmasıyla kaynak kontrolü birlikte düşünülür. Bütün kimyasallarda ve bütün görevlerde aynı yolun baskın olduğu varsayılamaz."],
        ],
      },
      {
        title: "Genel Toksikoloji Parametreleri, Özel Zehirlenmeler ve Kimyasal Yanıklar",
        headers: ["Konu / Etken", "Temel Mekanizma, Eşik veya Antidot"],
        rows: [
          ["28733 RG m.6, m.12 & KKDİK (30105 Mük. RG)", "28733 RG m.6/4 uyarınca risk değerlendirmesi yapılıp önlem alınmadan yeni kimyasal faaliyete başlanamaz; periyodik yenileme 28512 RG’deki 2/4/6 yıl esaslarına tabidir. Eski Ek-4 sıvı O₂/Ar/N₂ tank mesafe cetveli 20 Ekim 2023 (32345 RG) ile yürürlükten kalkmıştır; işyeri kapanınca kimyasal kayıtları SGK İl Müdürlüğüne teslim edilir (m.12). KKDİK Ek-2 uyarınca 16 başlıklı Türkçe GBF zorunludur (Bölüm 2 Zararlılık, Bölüm 3 Bileşim); P ifadeleri P100 genel, P200 önleme, P300 müdahale, P400 depolama, P500 bertaraftır; NFPA 704 elması mavi sağlık, kırmızı yanıcılık, sarı reaktiflik, beyaz özel tehlikedir."],
          ["STEL Kuralı, Doz Ölçütleri & Temel Toksikoloji", "Ek-1’de TWA (Türkçe ZAOD) 8 saat, STEL 15 dakika, CEILING çalışma sırasında hiçbir anda aşılmaması gereken tavandır; MAK (müsaade edilen azami konsantrasyon) ve ACGIH TLV-TWA/STEL/C (Skin/SEN işaretleri) kaynaklarda yer alır. LD₅₀ (oral/dermal) ve LC₅₀ (inhalasyon) deney grubunun yarısında ölüme yol açan düzeylerdir (küçüldükçe akut toksisite artar). NOAEL olumsuz etki görülmeyen en yüksek, LOAEL görülen en düşük düzeydir; BMD (belirli düzeyde yanıt için modelden kestirilen doz), UF (belirsizlik faktörü), ADI ve RfD risk değerlendirmesinde kullanılır. Faz I (CYP450 oksidasyon/indirgeme/hidroliz) ve Faz II (konjugasyon) metabolizmayı, biyolojik yarı ömür (t₁/₂) atılım hızını belirler. Etkileşimler: aditif (2+3=5), sinerjistik (temsili 2+3=10), potansiyalizasyon (temsili 0+2=8), antagonizma; biyobirikim organizmada, biyobüyütme besin zinciri boyunca olur."],
          ["Çamaşır Suyu Karışımı & Kimyasal Yanıklar", "Çamaşır suyu (NaOCl) ile tuz ruhu (HCl) karışınca klor (Cl₂), amonyakla karışınca kloramin gazı çıkar; temizlik ürünleri karıştırılmaz. Kimyasal sıçramada kurtarıcı korunması ve GBF ilk yardım bilgisi esastır. Hidroflorik asit (HF) derin doku hasarı, hipokalsemi ve aritmi yapabildiğinden acil bol yıkama sonrası topikal/sistemik kalsiyum glukonat uygulanır. Fenol (karbolik asit) yanığında polietilen glikol (PEG 300/400) ile dekontaminasyon yapılır."],
          ["Metanol & Etilen Glikol Zehirlenmesi", "Metanol formik aside dönüşerek optik nöropati/körlük ve yüksek anyon açıklı metabolik asidoz; etilen glikol oksalik aside dönüşerek kalsiyum oksalat kristalleri ve akut böbrek yetmezliği yapar. Özgül antidot: fomepizol (alkol dehidrogenaz inhibitörü; yoksa etanol)."],
          ["Talyum · Organik Metil Cıva · Kurşun Şelasyonu", "Talyumda sindirim belirtileri, ağrılı nöropati ve geç dönemde saç dökülmesi birlikte görülür; özgül tedavisi Prusya mavisidir. Metil cıvada görme alanı daralması, denge ve konuşma bozukluğu tipiktir. Ağır kurşun ensefalopatisinde şelasyon seçimi klinik toksikoloji değerlendirmesine dayanır; tek başına CaNa₂-EDTA beyne kurşun geçişini artırabileceğinden önce BAL (dimerkaprol), ardından CaNa₂-EDTA sırası gözetilir."],
          ["Yeşil Tütün Hastalığı (Green Tobacco Sickness)", "Islak tütün yaprağına temasla nikotin deriden emilebilir. Baş ağrısı, baş dönmesi, bulantı ve kusma sık ipuçlarıdır. Nabız ve kan basıncı değişebilir. Pestisit teması ve sıcakta çalışma da öyküde sorgulanır."],
        ],
      },
    ],
    callouts: [
      {
        kind: "exam-tip",
        title: "Aynı listede bulunan maddeler aynı kanserojenlik sınıfında mı?",
        body: "Benzidin, iki naftilamin ve dört aminodifenil mesleki mesane kanseriyle ilişkilendirilen aromatik aminlerdir. Dört nitrodifenil de yönetmeliğin yasak listesinde yer alır. Ancak farklı bir bileşiktir. Uluslararası Kanser Araştırmaları Ajansının değerlendirmesinde insan için kanserojenliği sınıflandırılamayan üçüncü grupta yer alır. Bu ayrım işyerindeki yasal korunma yükümlülüğünü ortadan kaldırmaz.",
      },
    ],
    goals: [
      { id: "M06-T22-G1", title: "TWA, STEL, Ceiling, IDLH ve BEI kavramlarını ayırt etmek" },
      { id: "M06-T22-G2", title: "LD₅₀, NOAEL/LOAEL ve toksikolojik etkileşim türlerini yorumlamak" },
    ],
  },
  {
    id: "M06-T23",
    chapterId: "ch-06",
    title: "Kurşun (Pb) Zehirlenmesi: Klinik, Sınır Değerler ve Biyolojik İzlem",
    subtitle: "70 / 40 µg/100 mL kan, 0,15 / 0,075 mg/m³, Burton çizgisi, düşük bilek, bazofilik noktalanma",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Kurşun için Türkiye'deki iş sağlığı mevzuatında üç ayrı değer kullanılır. Bağlayıcı biyolojik sınır 100 mililitre kanda 70 mikrogramdır. Tıbbi gözetim, 100 mililitre kanda 40 mikrogram aşıldığında veya 40 saatlik haftalık ortalama hava düzeyi metreküpte 0,075 miligramı aştığında gerekir. Zehirlenmenin klinik değerlendirmesi hastanın öyküsü, bulguları ve venöz kan kurşun düzeyiyle yapılır.",
    paragraphs: [
      "Kurşun (Pb), işyeri hekimliği pratiğinde en iyi tanımlanmış ağır metal zehirlenmelerinden biridir. Akü imalatı ve geri dönüşümü, hurda metal eritme, radyatör tamiri, seramik sırlama, cam sanayii, eski boyaların kazınması ile mühimmat ve poligon işleri başlıca maruziyet alanlarıdır. Vücuda solunum ve kontamine eller aracılığıyla sindirim yolundan alınan kurşunun %90'ından fazlası kemik dokusunda depolanır; kemikteki yarı ömrü 20–30 yıla ulaşır ve gebelik veya osteoporoz gibi kemik yıkımının arttığı dönemlerde yeniden kana serbestleşebilir.",
      "Kimyasal Maddeler Yönetmeliği'nde havadaki kurşunun 8 saatlik zaman ağırlıklı ortalama sınırı 0,15 mg/m³'tür. Ek-2 uyarınca haftada 40 saatlik ortalama hava düzeyi 0,075 mg/m³'ü aşarsa tıbbi gözetim gerekir. Herhangi bir çalışanın kan kurşunu 40 µg/100 mL'yi aştığında da bu yükümlülük doğar. Bağlayıcı biyolojik sınır 70 µg/100 mL'dir. İzlem planında tehlike sınıfı, maruziyet öyküsü ve seri ölçümler değerlendirilir. Gebelikte bu sınırları fetüs için güvenli düzey gibi yorumlayamayız. Kurşunun kaynağı belirlenir, maruziyet önlenir ve tıbbi değerlendirme yapılır.",
      "Kurşunun hematolojik toksisitesi, hem sentez yolağındaki iki kritik enzimin inhibisyonuna dayanır. ALA dehidrataz (ALA-D) inhibisyonu kan ve idrarda delta-aminolevülinik asit (ALA) düzeylerini yükseltirken, ferroşelataz inhibisyonu protoporfirin halkasına demir bağlanmasını engelleyerek eritrositlerde çinko protoporfirin (ZPP) ve serbest eritrosit protoporfirini (FEP) birikimine yol açar. Bunun klinik yansıması sekonder sideroblastik (hipokrom mikrositer) anemi ile periferik yaymada eritrosit içi ribozomal RNA kalıntılarına bağlı karakteristik bazofilik noktalanma görünümüdür.",
      "Kurşun zehirlenmesi, akü işçisinde karın ağrısı, kabızlık ve el bileğini kaldıramama gibi ilk bakışta ayrı görünen yakınmaları bir araya getirebilir. Diş eti kenarında mavi-siyah Burton çizgisi görülebilir. Periferik motor nöropati düşük bileğe yol açabilir. Ağır zehirlenmede ensefalopati, kronik maruziyette böbrek hasarı, hipertansiyon ve ürik asit atılımı bozulduğunda satürnin gut görülebilir.",
      "İlk adım maruziyeti sonlandırmaktır. Dünya Sağlık Örgütü, venöz kan kurşunu 5 µg/dL veya üzerindeyse kaynağın aranmasını ve maruziyeti azaltacak adımlar atılmasını önerir. Bu, erken müdahale eşiğidir. Şelasyon kararı klinik bulgulara, kan düzeyine, yaşa ve gebelik durumuna göre verilir. Kurşun ensefalopatisi acil hastane değerlendirmesi ve parenteral şelasyon gerektirir. Kalsiyum disodyum edetat tek başına ya da klinik duruma göre dimerkaprol veya suksimerle birlikte kullanılabilir.",
    ],
    keyPoints: [
      "Kurşunun havadaki 8 saatlik TWA sınır değeri 0,15 mg/m³ (28733 RG Ek-1), tıbbi gözetim başlatma eşiği ise haftalık 40 saatlik ortalamada 0,075 mg/m³'ün veya kanda 40 µg/100 mL'nin üzeridir (28733 RG Ek-2).",
      "Kan kurşunu gözetim eşiği ile bağlayıcı biyolojik sınır farklıdır. Gebe bir çalışanda maruziyetin kaynağı ve güvenli görev hemen değerlendirilir. İşyerine ait sayısal sınırın altında sonuç almak fetüsün güvende olduğunu kanıtlamaz.",
      "Kurşun, hem sentezinde ALA-dehidratazı inhibe ederek idrar ve kanda ALA artışına, ferroşelatazı inhibe ederek eritrositlerde ZPP ve FEP artışına ve sideroblastik anemiye yol açar.",
      "Klinik değerlendirmede Burton çizgisi, kurşun koliği, radial sinir tutulumuna bağlı düşük bilek ve periferik yaymada bazofilik noktalanma bir arada yol göstericidir.",
      "Kurşunda mevzuatın gözetim eşikleri, Dünya Sağlık Örgütünün erken müdahale eşiği ve şelasyon endikasyonu farklı kararlar içindir. Ensefalopatide hastanede acil parenteral şelasyon değerlendirilir.",
    ],
    tables: [
      {
        title: "Kurşun (Pb) Mevzuat Sınır Değerleri (28733 RG Ek-1 ve Ek-2)",
        headers: ["Parametre", "Değer", "Hukuki Anlamı"],
        rows: [
          ["Havadaki Sınır Değer (TWA · Ek-1)", "0,15 mg/m³", "8 saatlik mesleki maruziyet üst sınırı (28733 RG Ek-1)"],
          ["Tıbbi Gözetim (Hava Eşiği · Ek-2)", "0,075 mg/m³ üzeri", "Haftalık 40 saatlik TWA bu düzeyi aşarsa tıbbi gözetim başlar (28733 RG Ek-2)"],
          ["Tıbbi Gözetim (Kan Eşiği · Ek-2)", "40 µg / 100 mL kan üzeri", "Herhangi bir çalışanda 40 µg/dL aşıldığında tıbbi gözetim başlar (28733 RG Ek-2)."],
          ["Bağlayıcı biyolojik sınır (Ek-2)", "70 µg / 100 mL kan", "Bağlayıcı biyolojik sınır. 100 mL bir desilitre olduğundan 70 µg/dL ile aynı değerdir (28733 RG Ek-2)."],
          ["Klinik kaynak araştırması (DSÖ)", "En az 5 µg/dL venöz kan", "Maruziyet kaynağını belirleme ve maruziyeti azaltma"],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Akü Geri Dönüşüm Tesisi Revir Vakası",
        body: "Bir akü geri dönüşüm işçisi karın ağrısı, kabızlık ve düşük bilekle başvuruyor. Periferik yaymada bazofilik noktalanma görülüyor ve venöz kan kurşunu 76 µg/dL ölçülüyor. Mesleki öykü, belirtiler ve ölçüm birlikte kurşun zehirlenmesini düşündürür. Maruziyet sonlandırılır. Çalışan acil klinik değerlendirmeye ve meslek hastalığı yönünden yetkili sağlık hizmeti sunucusuna yönlendirilir. Şelasyon kararı değerlendirmeden sonra verilir.",
      },
    ],
    goals: [
      { id: "M06-T23-G1", title: "Kurşunun 0,15 / 0,075 ve 70 / 40 sınır değerlerini hatasız bilmek" },
      { id: "M06-T23-G2", title: "Kurşun zehirlenmesinin klinik, hematolojik ve şelasyon özelliklerini tanımak" },
    ],
  },
  {
    id: "M06-T24",
    chapterId: "ch-06",
    title: "Cıva, Kadmiyum ve Manganez Zehirlenmeleri",
    subtitle: "Eretizm/tremor (Hg), Itai-Itai/β₂-mikroglobulin (Cd) ve Parkinsonizm (Mn)",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Cıva, kadmiyum ve manganez maruziyetini ayırırken işin yanında hedef organa bakılır. Cıva buharında tremor ve davranış değişikliği, kadmiyumda böbreğin proksimal tübülünde hasar, manganezde hareketlerde yavaşlama öne çıkabilir. Her bulgunun başka nedenleri de değerlendirilir.",
    paragraphs: [
      "Cıva (Hg), kimyasal formuna göre farklı organ tutulumları sergiler. Sıvı metal hâlindeki elementel cıva klor-alkali tesisleri, termometre üretimi, diş hekimliği amalgamları ve altın madenciliğinde karşımıza çıkar; oda sıcaklığında buharlaşarak solunum yoluyla hızla emilir ve kan-beyin bariyerini geçer. İnorganik cıva tuzları öncelikle akut böbrek proksimal tübül nekrozuna neden olurken, balık ve tarım ilaçları üzerinden alınan organik cıva (metil cıva) görme alanı daralması, ataksi ve ağır teratojenite ile giden Minamata hastalığına yol açar. Kronik elementel cıva zehirlenmesi klasik üçlü bulguyla tanınır: aşırı utangaçlık, sinirlilik, uykusuzluk ve kişilik değişikliği ile seyreden eretizm (Deli Şapkacı / Mad Hatter sendromu), ince el yazısını bozan intansiyonel tremor ile gingivostomatit ve aşırı salivasyon. Şelasyonda DMPS, DMSA ve BAL kullanılır; ancak metil cıva zehirlenmesinde BAL cıvanın beyne dağılımını artırdığı için kontrendikedir.",
      "Kadmiyum maruziyetini nikel-kadmiyum pil, kaplama, pigment ve lehim işlerinde düşün. Yoğun duman solunursa ilk yakınmalar ateş ve öksürükle başlayabilir. Saatler sonra kimyasal pnömonit ve akciğer ödemi gelişebildiği için bunu basit metal dumanı ateşi gibi değerlendirmek sakıncalıdır. Uzun süreli maruziyette proksimal böbrek tübülü küçük proteinleri geri emmekte zorlanır. İdrarda beta iki mikroglobulin ve retinol bağlayıcı protein artışı bu hasarı düşündürür. Bu bulguların başka nedenleri de vardır. Böbrek ve kemik hasarının birlikte görüldüğü klasik örnek Itai-Itai hastalığıdır. Uluslararası Kanser Araştırma Ajansı kadmiyumu Grup 1’de sınıflandırır. Akciğer kanseri için insan kanıtı yeterli, prostat ve böbrek kanseri için sınırlıdır. Kadmiyum zehirlenmesinde dimerkaprol böbrek hasarını artırabilir.",
      "Manganez (Mn), özellikle kaynakçılıkta elektrot dumanı yoluyla, çelik ve ferromanganez alaşım üretiminde ve pil sanayisinde solunur. Santral sinir sisteminde özellikle bazal ganglionlardaki globus pallidusta birikerek (beyin MR T1 sekansında hiperintensite) manganizm tablosuna yol açar. Hastalık başlangıçta psikomotor huzursuzluk ve psikiyatrik belirtilerle (manganese madness) başlayıp zamanla maske yüz, rijidite, bradikinezi ve karakteristik horoz yürüyüşü (cock-walk) içeren parkinsonizm tablosuna ilerler. İdiyopatik Parkinson hastalığından temel ayrımı, bulguların genellikle simetrik olması ve levodopa tedavisine yanıt vermemesi ya da çok zayıf yanıt göstermesidir.",
      "Ağır metal dumanlarına bağlı akut tablolar içinde metal dumanı ateşi ayrı bir klinik yere sahiptir. En sık galvanizli çelik kaynağında açığa çıkan çinko oksit (ZnO) ve bakır dumanının solunmasıyla tetiklenir; çalışma gününün akşamında ateş, titreme, kas ağrısı ve kırgınlık gibi grip benzeri yakınmalarla başlar (Pazartesi ateşi olarak da anılır), kalıcı akciğer hasarı bırakmaksızın 24–48 saat içinde kendiliğinden geriler.",
    ],
    keyPoints: [
      "Kronik elementel cıva zehirlenmesinin klasik üçlüsü eretizm (Deli Şapkacı sendromu), intansiyonel tremor ve gingivostomatittir; organik cıva ise Minamata hastalığına yol açar.",
      "Kadmiyum proksimal tübül hasarıyla idrarda β₂-mikroglobulin artışına, amfizeme, osteomalaziye (Itai-Itai hastalığı) ve anosmiye neden olur; kronik kadmiyum ve organik cıva zehirlenmelerinde BAL (dimerkaprol) kontrendikedir.",
      "Kaynakçılarda görülen manganez birikimi globus pallidusu etkileyerek horoz yürüyüşüyle seyreden ve levodopaya dirençli parkinsonizm oluşturur.",
      "Metal dumanı ateşi en sık çinko oksit (galvaniz kaynağı) ve bakır dumanıyla akşam saatlerinde gelişir ve 24–48 saat içinde kendiliğinden düzelir.",
    ],
    tables: [
      {
        title: "Ağır Metaller: Sektör, Hedef Organ ve Biyobelirteç Özeti",
        headers: ["Metal", "Klasik Sektör", "Ana Hedef Organ ve Klinik", "Tanı ve Biyobelirteç"],
        rows: [
          ["Kurşun (Pb)", "Akü, hurda eritme, boya", "Kemik iliği, PSS, GİS (Burton çizgisi, düşük bilek)", "Kan Pb, ZPP, idrar ALA, bazofilik noktalanma"],
          ["Cıva (Hg)", "Klor-alkali, amalgam, şapka", "SSS (eretizm, tremor), diş eti, böbrek", "Elementel ve inorganik cıvada idrar Hg. CDC’nin aktardığı ACGIH BEI 20 µg/g kreatinindir. Metil cıvada tam kan Hg kullanılır."],
          ["Kadmiyum (Cd)", "Ni-Cd pil, kaplama, lehim", "Böbrek tübülü, akciğer (amfizem), kemik", "Tübül hasarı için idrar β₂-mikroglobulin, maruziyet için idrar ve kan Cd. ATSDR tablosundaki ACGIH değerleri sırasıyla 5 µg/g kreatinin ve 5 µg/L’dir."],
          ["Manganez (Mn)", "Kaynak, çelik ve ferromanganez", "Bazal ganglion (parkinsonizm, manganizm)", "Beyin MR (T1 globus pallidus hiperintensitesi)"],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Şelasyon Kontrendikasyonları ve İdrar β₂-Mikroglobulin İzlemi",
        body: "Nikel-kadmiyum pil üretiminde 12 yıldır çalışan bir işçinin periyodik tetkiklerinde düşük moleküler ağırlıklı proteinüri ve idrarda β₂-mikroglobulin artışı saptanıyor. Tablo kadmiyuma bağlı erken proksimal tübül hasarını gösterir; tedavide maruziyetten uzaklaştırma esastır ve BAL (dimerkaprol) kadmiyum-BAL kompleksini böbreğe taşıyarak akut tübüler nekrozu ağırlaştırdığı için kontrendikedir.",
      },
    ],
    goals: [
      { id: "M06-T24-G1", title: "Cıva, kadmiyum ve manganez klinik vakalarını ayırt etmek" },
      { id: "M06-T24-G2", title: "β₂-mikroglobulin, eretizm ve levodopa dirençli parkinsonizmi eşleştirmek" },
    ],
  },
  {
    id: "M06-T25",
    chapterId: "ch-06",
    title: "Arsenik, Krom VI, Nikel, Alüminyum ve Fosfor Toksisitesi",
    subtitle: "Mees çizgileri, nazal septum perforasyonu, Shaver hastalığı ve fosfor çenesi (Phossy jaw)",
    category: "saglik",
    readingMinutes: 5,
    examYield: "Yüksek",
    summary:
      "Arsenik, arsin ve krom farklı klinik sorular doğurur. Uzun süreli inorganik arsenik maruziyetinde deri ve sinir sistemi, arsin gazı maruziyetinde akut hemoliz, altı değerlikli kromla çalışmada ise deri ve solunum yolları öncelikle değerlendirilir.",
    paragraphs: [
      "İzabe işlerinde ve bazı eski ahşap koruyucularla çalışırken inorganik arseniğe maruz kalınabilir. Uzun süreli maruziyette avuç ve ayak tabanında kalınlaşma, gövdede benekli renk değişikliği, tırnaklarda Mees çizgileri ve periferik nöropati görülebilir. İnorganik arsenik deri, akciğer ve mesane kanserleriyle ilişkilidir. İdrarda toplam arsenik yüksek bulunduğunda yakın zamanda deniz ürünü tüketimi sorulur. Tür tayini, ölçümün hangi arsenik bileşiklerinden kaynaklandığını anlamaya yardım eder. Arsin gazının tablosu farklıdır. Damar içi hemoliz koyu renkli idrar, kansızlık, sarılık ve akut böbrek hasarına yol açabilir. Arsin için özgül antidot yoktur. Şelasyon önerilmez. Hastanede hemoliz ve böbrek işlevi izlenir, gerektiğinde kan ve böbrek desteği sağlanır.",
      "Krom (Cr) toksisitesi değerliğine göre köklü biçimde farklılaşır. Üç değerlikli krom (Cr III) düşük toksisiteli iken, elektrokaplama, paslanmaz çelik kaynağı, deri tabaklama ve çimento işlerinde karşılaşılan altı değerlikli krom (Cr VI — kromatlar) güçlü bir oksidan, duyarlayıcı alerjen ve IARC Grup 1 kanserojendir. Krom VI buharı ve tozları burun mukozasında ağrısız nazal septum perforasyonuna, deride zımba deliği görünümlü derin krom ülserlerine (chrome holes), çimento işçilerinde alerjik kontakt dermatite ve uzun vadede akciğer kanserine neden olur.",
      "Nikel (Ni), elektrokaplama ve paslanmaz çelik işlerinde alerjik kontakt dermatitin en yaygın mesleki etkenlerinden biridir. Gaz hâlindeki nikel karbonil (Ni(CO)₄) solunduğunda başlangıçtaki baş ağrısı ve bulantıyı izleyen 12–36 saat içinde ölümcül gecikmeli kimyasal pnömonit ve akciğer ödemi oluşturabilir (şelasyonunda sodyum dietilditiyokarbamat kullanılır); nikel rafinerisi çalışanlarında ise nazal sinüs ve akciğer kanseri (IARC Grup 1) görülme sıklığı artar. Kibrit ve kimya sanayisinde kullanılan beyaz veya sarı fosfor çene kemiğinde kronik osteonekroza (Phossy jaw) yol açarken, yüksek düzeyde alüminyum tozu maruziyeti akciğer fibrozisiyle seyreden Shaver hastalığına ve alüminyum ergitme tesislerinde potroom astımına neden olur. Elektronik ve cam sanayii ile eski kemirgen ilaçlarında karşılaşılan talyum (Tl) zehirlenmesinde ise ayak tabanlarında şiddetli yanmayla seyreden ağrılı periferik nöropati, maruziyetten 1–3 hafta sonra ortaya çıkan yaygın saç dökülmesi (alopesi) ve tırnaklarda Mees çizgileri görülür; talyumun özgül şelasyon tedavisi oral Prusya mavisidir (ferrik ferrosiyanür).",
      "Endüstriyel kimyasal yanıklarda özgül dekontaminasyon gerektiren iki madde işyeri hekimliğinde ayrı bir yer tutar. Cam aşındırma, pas giderme ve yarı iletken üretiminde kullanılan hidroflorik asit (HF), deriden hızla derin dokulara nüfuz ederek serbest flor iyonlarıyla dokudaki kalsiyum ve magnezyumu bağlar; bunun sonucunda şiddetli derin doku nekrozu, hayatı tehdit eden hipokalsemi, hipomagnezemi ve ventriküler aritmiler gelişebilir. Bu nedenle hidroflorik asit temasının özgül tedavisi, bol suyla yıkamayı takiben topikal kalsiyum glukonat jeli uygulanması ve sistemik bulgularda intravenöz kalsiyum glukonat verilmesidir. Fenol (karbolik asit) kaynaklı deri yanıklarında ise ilk su yıkamasının ardından fenolün ciltten uzaklaştırılması ve sistemik emiliminin azaltılması amacıyla polietilen glikol (PEG 300 veya PEG 400) ile dekontaminasyon uygulanır.",
    ],
    keyPoints: [
      "Kronik arsenik zehirlenmesi tırnaklarda Mees çizgileri, palmoplantar hiperkeratoz, eldiven-çorap nöropatisi ve cilt, akciğer ile mesane kanseriyle ilişkilidir.",
      "Arsin gazı (AsH₃) akut masif intravasküler hemoliz, hemoglobinüri, sarılık ve akut böbrek yetmezliği tablosu oluşturur.",
      "Altı değerlikli krom (Cr VI) ağrısız nazal septum perforasyonu, krom ülseri, çimento kontakt dermatiti ve akciğer kanserine yol açar.",
      "Nikel alerjik kontakt dermatitin önde gelen etkenidir ve rafineri çalışanlarında nazal sinüs ile akciğer kanseri riskini artırır.",
      "Beyaz fosfor çene kemiğinde osteonekroza (Phossy jaw), alüminyum tozu ise Shaver hastalığına ve potroom astımına neden olur.",
      "Hidroflorik asit (HF) yanıklarında flor iyonlarının kalsiyumu bağlamasına bağlı hipokalsemi ve derin nekroza karşı kalsiyum glukonat jeli (sistemikte İV), fenol yanıklarında ise polietilen glikol (PEG) dekontaminasyonu uygulanır.",
    ],
    tables: [
      {
        title: "Arsenik, Krom VI, Nikel, Fosfor, Talyum ve Kimyasal Yanık Özeti",
        headers: ["Etken", "Sektör ve Maruziyet", "Karakteristik Klinik Bulgular ve Özgül Müdahale"],
        rows: [
          ["Arsenik (As) ve Arsin (AsH₃)", "İzabe, yarı iletken, ahşap koruma", "Kronik As: Mees çizgileri, palmoplantar hiperkeratoz; Arsin: akut intravasküler hemoliz"],
          ["Krom VI (Kromatlar)", "Elektrokaplama, çimento, paslanmaz çelik", "Ağrısız nazal septum perforasyonu, krom ülseri, alerjik kontakt dermatit, akciğer kanseri"],
          ["Nikel (Ni), Nikel Karbonil & Beyaz Fosfor", "Kaplama, rafineri, Mond prosesi / Kibrit, kimya, kuyumculuk", "Nikel bileşikleri (IARC Grup 1): nazal sinüs/akciğer kanseri ve en sık kontakt alerji; nikel karbonil (Ni(CO)₄) 12–36 saat sonra gecikmeli akciğer ödemi yapar. Beyaz fosfor: mandibula osteonekrozu (Phossy jaw). Kuyumculuk ve diş teknisyenliğinde silika, cıva, siyanür ve kadmiyum lehim maruziyeti birlikte sorgulanır."],
          ["Alüminyum (Al) ve Talyum (Tl)", "Boksit-aşındırıcı / Cam ve elektronik", "Alüminyum: Shaver akciğer fibrozisi; Talyum: ağrılı nöropati + alopesi + Mees çizgileri"],
          ["Hidroflorik Asit (HF) ve Fenol", "Cam aşındırma / Plastik ve dezenfektan", "HF: hipokalsemi ve derin nekroz (kalsiyum glukonat jeli); Fenol: PEG 300/400 ile yıkama"],
        ],
      },
      {
        title: "Arsenikte kimyasal biçim ve izlem süresi",
        headers: ["Öykü veya bulgu", "Klinik anlamı"],
        rows: [
          ["Kronik inorganik arsenik maruziyeti", "Deri değişikliklerine nöropati ve kalp-damar etkileri eşlik edebilir. Uzun dönem kanser ilişkisinde deri, akciğer ve mesane öne çıkar. Her bulgunun aynı gün ortaya çıkması beklenmez."],
          ["Maruziyet sonrası birden fazla kan hücresi dizisi düşük", "İnorganik arsenik kemik iliğini baskılayabilir. Kan sayımı, klinik bulgular ve maruziyet öyküsü birlikte değerlendirilir. Tek başına kansızlık özgül bir tanı koydurmaz."],
          ["Arsin gazıyla karşılaşma sonrası koyu idrar", "Akut damar içi hemoliz ve buna bağlı böbrek hasarı düşünülür. Bu tablo kronik inorganik arsenik maruziyetinde görülen deri lezyonlarından farklıdır ve acil değerlendirme gerektirir."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Elektrokaplama İşçisinde Nazal Septum Perforasyonu ve Krom Ülseri",
        body: "Krom kaplama banyosunda 7 yıldır çalışan bir işçinin periyodik muayenesinde el sırtında zımba ile delinmiş görünümde ağrısız derin ülserler (chrome holes) ve rinoskopide kıkırdak nazal septumda ağrısız perforasyon saptanıyor. Bu bulgular altı değerlikli krom (Cr VI) aerosol maruziyetinin karakteristik klinik tablosunu oluşturur.",
      },
    ],
    goals: [
      { id: "M06-T25-G1", title: "Arsenik, arsin ve krom maruziyetinde ayırıcı bulguları tanımak" },
      { id: "M06-T25-G2", title: "Nikel, fosfor ve alüminyum toksisitelerini ayırt etmek" },
    ],
  },
  {
    id: "M06-T25B",
    chapterId: "ch-06",
    title: "Mesleki Sinir Sistemi, Göz/KBB, Böbrek/Karaciğer ve İşe Uygunluk",
    subtitle: "Ressam sendromu, OPIDN, metanol körlüğü, mesleki katarakt, ototoksisite ve kronik hastalık kısıtlamaları",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "İki ayakta ilerleyen uyuşma, görme bozukluğu ve gündüz uykululuğu aynı uygunluk kararına yol açmaz. Hekim belirtinin nedenini araştırır ve kişinin yaptığı işte hangi işlevin gerektiğini belirler. Görev kısıtlaması gerekiyorsa kapsamı ve yeniden değerlendirme tarihi birlikte yazılır.",
    paragraphs: [
      "Mesleki sinir sistemi hastalıkları santral veya periferik düzeyde ortaya çıkabilir. Uzun yıllar boya, vernik ve organik solvent buharlarına maruz kalan çalışanlarda bellek kaybı, dikkat güçlüğü, depresyon ve kişilik değişiklikleriyle seyreden kronik toksik ensefalopati (Ressam Sendromu) gelişir. 1985 Raleigh uluslararası solvent sınıflaması bu tabloyu dört evrede tanımlar: Tip 1 (maruziyet kesilince düzelen semptomlar), Tip 2A (kalıcı kişilik ve duygu durum değişikliği), Tip 2B (bilişsel işlev kaybı) ve Tip 3 (geri dönüşsüz demans; WHO 1985 sınıflaması ise 2A/2B ayrımı olmadan üç kategori kullanır). Erken nörotoksisite taramasında Lanthony D-15d testiyle saptanan kazanılmış mavi-sarı (tritan) renkli görme bozukluğu yol göstericidir.",
      "Periferik nöropatilerde tutulum paterni ayırıcı tanının anahtarıdır. Kurşun ağırlıklı olarak saf motor lifleri etkileyip radial sinir üzerinden düşük bilek oluştururken; n-hekzan, metil n-bütil keton (MnBK), arsenik, ellerde soyulma da yapan akrilamid ve karbon disülfür duyusal-motor eldiven-çorap polinöropatisine yol açar. Organofosfatlar akut kolinerjik krizden 24–96 saat sonra proksimal kaslar, boyun fleksörleri ve solunum kaslarında atropine dirençli felçle seyreden İntermediate Sendroma, 1–3 hafta sonra ise NTE inhibisyonuyla Organofosfat İlişkili Gecikmiş Polinöropatiye (OPIDN) neden olabilir. Trikloroetilen (TCE) ise V. kraniyal siniri seçici etkileyerek yüzde uyuşmayla giden trigeminal nöropati oluşturur.",
      "Mesleki göz ve KBB hastalıkları içinde metanol (odun ruhu) zehirlenmesi acil tanınması gereken bir tablodur. Boya, solvent ve kaçak içki maruziyetinde alınan metanol, karaciğerde alkol dehidrogenaz enzimiyle formik aside dönüşür; bu metabolit yüksek anyon açıklı metabolik asidoza ve retina ile optik sinirde hasara yol açarak kalıcı körlük oluşturur. Tedavide alkol dehidrogenazı bloke eden fomepizol (veya etanol), formik asit yıkımını hızlandıran folinik asit ve hemodiyaliz uygulanır. Mesleki katarakt gelişiminde cam üfleyiciler ile dökümcülerde görülen kızılötesi (IR) ışınlar, iyonizan radyasyon, mikrodalga, trinitrotoluen (TNT), naftalin ve dinitrofenol sorumludur. İç kulak düzeyinde ise toluen, stiren, ksilen, karbon disülfür (CS₂), karbon monoksit (CO), kurşun ve cıva ototoksik etki göstererek işyeri gürültüsüyle sinerjik sensörinöral işitme kaybına yol açar.",
      "Böbrek ve karaciğer, kimyasal maddelerin metabolize edildiği ve atıldığı başlıca hedef organlardır. Mesleki nefrotoksik ajanlar arasında proksimal tübül hasarı ve β₂-mikroglobulinüri yapan kadmiyum, kronik interstisyel nefrit ve satürnin guta yol açan kurşun, membranöz glomerülonefrit ve nefrotik sendrom oluşturan cıva, hemoglobinürik ABY oluşturan arsin ve halojenli solventler yer alır. Antifriz ve soğutma sıvılarındaki etilen glikol, karaciğerde alkol dehidrogenazla glikolik ve oksalik aside dönüşerek metabolik asidoz ve kalsiyum oksalat kristallerine bağlı akut böbrek yetmezliği (ABY) oluşturur; antidotu fomepizol veya etanol olup kofaktör olarak tiamin ve piridoksin eklenir. Hepatotoksisitede ise sentrilobüler nekroz yapan karbon tetraklorür (CCl₄), alkolle antabus benzeri yüz kızarması yapan dimetilformamid (DMF), karaciğer anjiyosarkomu oluşturan vinil klorür, TNT, kloroform ve aflatoksin öne çıkar.",
      "İşyeri hekiminin günlük pratiğinde kronik hastalığı bulunan çalışanlar için vereceği işe uygunluk kararları hem çalışanın hem de çalışma arkadaşlarının güvenliğini doğrudan belirler. Aktif veya kontrolsüz epilepsisi olan bireyler yüksekte çalışma, ağır veya kesici makine operatörlüğü, vinç-forklift kullanımı ve ticari sürücülük gibi bilinç kaybının ağır sonuçlar doğuracağı işlerde çalıştırılamaz. Tedavi edilmemiş ağır Obstrüktif Uyku Apnesi Sendromu (OSAS) olan çalışanlar gündüz aşırı uykululuk nedeniyle ticari araç, iş makinesi ve gece vardiyası açısından yüksek kaza riski taşır; bu görevlere dönüş için etkili CPAP tedavisinin sağlanması gerekir. Sık hipoglisemi atağı yaşayan insüline bağımlı diyabetli çalışanların da tek başına yüksekte çalışmaktan kaçınması ve gece vardiyası yerine düzenli gündüz vardiyasında izlenmesi klinik açıdan doğru yaklaşımdır.",
    ],
    keyPoints: [
      "Kronik organik solvent maruziyeti Ressam Sendromu (1985 Raleigh Tip 1, 2A, 2B, 3) yaparken, organofosfatlar akut krizden 1–3 hafta sonra OPIDN adı verilen gecikmiş polinöropati oluşturur.",
      "Metanol karaciğerde formik aside dönüşerek metabolik asidoz ve kalıcı optik nöropati (körlük) yapar; özgül antidotu fomepizol veya etanoldür.",
      "Trikloroetilen beşinci kraniyal siniri etkileyerek trigeminal nöropatiye yol açabilir. Alkolle yüz kızarması yapabilir, IARC Grup 1’de yer alır ve böbrek kanseriyle ilişkilidir. İdrarda trikloroasetik asit maruziyet izlemi için kullanılır. Akrilamidde periferik nöropatiye ellerde soyulma eşlik edebilir.",
      "Kızılötesi ışın (IR), iyonizan radyasyon, TNT ve naftalin mesleki katarakt etkenleridir; toluen, stiren, ksilen, CS₂, CO, Pb ve Hg ise gürültüyle sinerjik ototoksisite gösterir.",
      "Dimetilformamid (DMF) hepatotoksisite ve alkolle antabus benzeri kızarma yaparken, etilen glikol kalsiyum oksalat nefropatisi ile akut böbrek yetmezliğine neden olur.",
      "Kontrolsüz epilepsi ve tedavi edilmemiş ağır OSAS, yüksekte çalışma, ağır makine kullanımı ve ticari sürücülükte işe uygunluk kısıtlaması gerektirir.",
    ],
    tables: [
      {
        title: "Sistem Bazlı Mesleki Toksikoloji Eşleştirme Tablosu",
        headers: ["Hedef Organ veya Sistem", "Klasik Mesleki Etkenler", "Karakteristik Klinik ve Antidot"],
        rows: [
          ["Optik Sinir (Göz)", "Metanol, CS₂, Kurşun", "Metanolde formik asit körlüğü; antidot fomepizol veya etanol"],
          ["Lens (Katarakt)", "Kızılötesi (IR), İyonizan, TNT, Naftalin", "Cam üfleyici ve dökümcülerde posterior subkapsüler katarakt"],
          ["İç Kulak (Ototoksik)", "Toluen, stiren, ksilen, karbon disülfür, CO, kurşun, cıva", "Etkene ve doza göre işitme etkilenebilir. Kimyasal maruziyetle gürültü birlikteyse risk artabilir. Kimyasala dirençli eldiven veya kulak koruyucu, iki riski birden çözmez."],
          ["Karaciğer", "CCl₄, DMF, Vinil klorür, Kloroform, TNT", "Sentrilobüler nekroz, toksik hepatit, karaciğer anjiyosarkomu"],
          ["Böbrek", "Kadmiyum, Kurşun, Cıva, Etilen glikol", "Cd: tübül (β₂-mikroglobulin); Hg: nefrotik sendrom; Pb: kronik nefrit"],
          ["Özgül Nörotoksinler, Ressam Sendromu & Pestisit Ayrımı", "n-Hekzan, MnBK, organik solventler · DDT ve siklodienler", "Kronik organik solvent maruziyeti Ressam Sendromu (1985 Raleigh/WHO Tip 1, 2A, 2B, 3 geri dönüşsüz demans) ve Lanthony D-15d ile saptanan kazanılmış mavi-sarı (tritan) renk görme kaybına yol açar. n-Hekzan ve MnBK’nin 2,5-hekzandion metaboliti distal akson hasarıyla ilişkilidir. DDT sodyum kanalını, bazı siklodienler GABA klor iletimini etkiler; organofosfatlar 24–96 saatte İntermediate Sendrom ve 1–3 haftada gecikmiş nöropati (OPIDN) yapabilir."],
        ],
      },
      {
        title: "Karaciğer enzimi hangi soruya yanıt vermez?",
        headers: ["Bulgular", "İşle bağlantı nasıl araştırılır?"],
        rows: [
          ["Boya bölümünde ALT ve AST yüksek", "Bu testler hücre hasarına işaret edebilir. Tek başına belirli bir çözücüyü veya işten kaynaklanan bir hastalığı tanımlamaz. İlaç, alkol, viral ve metabolik nedenler de değerlendirilir."],
          ["Yeni göreve geçiş ve yakınmalar aynı döneme rastlıyor", "Ürün bileşimi, deri ve solunum teması, zaman çizelgesi, önceki sonuçlar ve aynı işteki diğer çalışanların durumu birlikte okunur. İşten uzaklaşınca düşüş destekleyici olabilir. Tanı amacıyla yeniden maruz bırakılmaz."],
          ["Maruziyet belirteci ile organ etkisi", "Uygun zamanda ölçülen özgül metabolit bir kimyasalla teması destekleyebilir. Bu sonuç tek başına karaciğer hasarının nedenini, derecesini veya gelecekteki gidişini belirlemez."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Kronik Hastalıkta İşe Uygunluk Kararı",
        body: "42 yaşında ağır vasıta şoförü, periyodik muayenede obez (VKİ 36), yüksek sesle horlama, tanıklı apne ve direksiyon başında uyuklama öyküsü veriyor. İşyeri hekimi bu çalışanı polisomnografi (uyku laboratuvarı) değerlendirmesi tamamlanıp etkili CPAP tedavisi belgelenene kadar ticari araç kullanımından geçici olarak kısıtlamalıdır.",
      },
    ],
    goals: [
      { id: "M06-T25B-G1", title: "Metanol, trikloroetilen, OPIDN, DMF ve mesleki katarakt/ototoksisite etkenlerini bilmek" },
      { id: "M06-T25B-G2", title: "Epilepsi, OSAS ve diyabetli çalışanlarda işe uygunluk kararlarını doğru vermek" },
    ],
  },
  {
    id: "M06-T25C",
    chapterId: "ch-06",
    title: "Sektör Bazlı İşyeri Hekimliği Risk ve Vaka Matrisi",
    subtitle: "Kaynakçılık, sağlık sektörü, tarım, döküm, maden ve inşaatta etken, klinik tablo ve tetkik ilişkisi",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Hastanedeki bir hemşirenin ve metal atölyesindeki bir ustanın riskleri, aynı işkolundaki çalışma arkadaşlarından da farklı olabilir. Hangi görevi, hangi malzemeyle, ne kadar süreyle yaptığı sorulduğunda doğru sağlık gözetimini planlamak mümkün olur.",
    paragraphs: [
      "İşyeri hekimliğinde tanısal akıl yürütme her zaman ayrıntılı bir meslek öyküsüyle başlar. Çalışanın hangi sektörde, hangi işlem basamağında ve hangi ham maddelerle çalıştığını bilmek, olası toksikolojik, enfeksiyöz ve fiziksel etkenleri hızla daraltmayı sağlar ve klinik bulguları doğrudan çalışma ortamıyla ilişkilendirir.",
      "Kaynakçılık ve metal işlerinde tehlike profili kullanılan metal ve yöntemle doğrudan ilişkilidir. Galvanizli çelik kaynağında açığa çıkan çinko oksit (ZnO) dumanı akşam saatlerinde ateş ve titremeyle seyreden ve 24–48 saatte kendiliğinden düzelen metal dumanı ateşine yol açar. Elektrot ve ferromanganez kaynağında solunan manganez (Mn) globus pallidus birikimiyle levodopa dirençli parkinsonizm yaparken, paslanmaz çelik kaynağındaki altı değerlikli krom (Cr VI) ve nikel mesleki astım, nazal septum perforasyonu ve akciğer kanseri riski taşır. TIG ve MIG ark kaynaklarında oluşan ozon (O₃) ve azot dioksit (NO₂) gecikmeli akciğer ödemine neden olabilir; kaynak yapılan alanın yakınında trikloroetilen gibi klorlu solvent bulunuyorsa yüksek ısı etkisiyle yüksek toksisiteli fosgen (COCl₂) gazı açığa çıkar. Demir oksit tozunun birikimi fibrozis yapmayan benign siderozis tablosu oluştururken, optik radyasyon açısından ultraviyole (UV) ışınlar akut fotokeratite (kaynakçı gözü), kızılötesi (IR) ışınlar ise katarakta yol açar.",
      "Sağlık sektörü çalışanları biyolojik, kimyasal, fiziksel ve psikososyal etkenlere eş zamanlı maruz kalır. İğne batmasında kaynak, temas türü ve çalışanın HBV aşı yanıtı birlikte değerlendirilir. Bulaştırıcı tüberkülozda hava yolu izolasyonu ve uygun solunum koruyucusu kullanılır. İnfluenza, KKK ve suçiçeği bağışıklaması çalışanın riskine göre izlenir.",
      "Hastanede henüz tanı konmadan iş öyküsü ipucu verebilir. Lateks proteinlerine duyarlı çalışanda eldiven giydikten kısa süre sonra ürtiker veya solunum yakınması görülebilir. Günler içinde gelişen alerjik el egzamasında kauçuk katkı maddeleri de akla gelir. Endoskop dezenfeksiyonunda kullanılan glutaraldehit mesleki astıma yol açabilir. Kemoterapide manuel hazırlama için Sınıf II Tip B2 kabin, uygun tesislerde yarı veya tam otomatik sistem kullanılır. Hasta transferi, gece çalışması, atık anestezik gazlar ve iyonizan radyasyon için riskler görev bazında ayrıca değerlendirilir.",
      "Tarım çalışanında yakınmalar hem günün işiyle hem mevsimle ilişkilendirilebilir. İlaçlama ardından artan salgılar ve kas seyirmesi kolinerjik zehirlenmeyi düşündürür. Yoğun organik tozdan birkaç saat sonra ateş ve öksürük, hayvan teması sonrasında ise ateşle birlikte eklem yakınmaları görülebilir. Çalışma alanı güvenli değilse ikinci bir çalışan yardıma girmek yerine dışarıdan acil yardım çağırır. Hangi ürünle, hangi görev sırasında temas edildiği ve iş arkadaşlarında benzer bulgu olup olmadığı sağlık ekibine iletilir.",
      "Bir şantiyede çimentoyla çalışan işçinin elindeki egzama, eski yalıtımı sökenin akciğer riski ve pnömatik kırıcı kullananın parmak uyuşması farklı değerlendirmeler gerektirir. Dökümhanede silika, yanma gazları ve ısı yükü bir arada bulunabilir. Yüksekten düşmeyi engelleyen korkulukla bir yaralanmadan sonra yapılacak sağlık değerlendirmesi de ayrı koruma basamaklarıdır. Delici bir yarada tetanoz kararını yaranın özellikleri, kirlenmesi ve aşı öyküsü belirler. Metalin paslı görünmesi tek başına koruma ihtiyacını göstermez.",
    ],
    keyPoints: [
      "Kaynakçılıkta ZnO metal dumanı ateşine, Mn parkinsonizme, Cr VI astım ve kansere, UV fotokeratite, demir oksit benign siderozise, klorlu solvent yakınında kaynak ise fosgen oluşumuna yol açar.",
      "Sağlık çalışanında iğne batması hızla bildirilir. HBV için aşı yanıtı, HCV için test izlemi ve HIV için profilaksi gereksinimi değerlendirilir. Sitotoksik ilaç hazırlanırken uygun biyolojik güvenlik kabini kullanılır.",
      "Tarımda iş öyküsü kullanılan ürünün adını, yapılan görevi ve belirtilerin başlama zamanını içerir. Pestisit maruziyeti, organik toz hastalıkları ve zoonozlar farklı değerlendirmeler gerektirir.",
      "Şantiyede kromatla dermatit, kırıcıyla titreşim, eski yalıtımla asbest maruziyeti arasında bağ kurulabilir. Delici yarada tetanoz koruması için yara türü ve aşı geçmişi araştırılır.",
      "Gemi sökümü asbest ve mezotelyoma ile, ayakkabı atölyeleri benzen (AML) ve n-hekzan (2,5-hekzandion nöropatisi) ile, PVC üretimi ise vinil klorür ve karaciğer anjiyosarkomu ile ilişkilidir.",
    ],
    tables: [
      {
        title: "Sektörlere Göre Başlıca Risk Etkenleri ve Öncelikli Periyodik Tetkikler",
        headers: ["Sektör ve Meslek", "Başlıca Risk Etkenleri", "Öncelikli Periyodik Tetkikler"],
        rows: [
          ["Akü ve Hurda Eritme", "Kurşun (Pb), asit buharı", "Kan Pb (70/40), hemogram, ZPP ve ALA, böbrek fonksiyon testleri"],
          ["Kaynakçılık", "Mn, Cr VI, ZnO, O₃, UV/IR, Fe", "SFT, PA akciğer grafisi, nörolojik muayene, göz ve odyometri"],
          ["Gemi Söküm ve İzolasyon", "Asbest (0,1 lif/cm³), gürültü", "PA akciğer grafisi (en geç 2 yılda bir, ILO), SFT (restriktif/DLCO)"],
          ["Ayakkabı, Boya ve Matbaa", "Benzen, toluen, n-hekzan", "Hemogram ve idrar t,t-MA / S-PMA (benzen), idrar o-krezol veya toluen (toluen), idrar 2,5-hekzandion ve nörolojik muayene (n-hekzan)"],
          ["Sağlık ve Hastane", "HBV, HCV, HIV, TB, radyasyon, lateks", "Anti-HBs, kişisel dozimetre (Koşul A), PPD ve akciğer grafisi, aşılama"],
          ["Tarım ve Sera", "Organofosfat, zoonozlar, UV, sıcak", "Eritrosit AChE, zoonoz taraması, tetanoz aşı durumu"],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Kaynak Atölyesinde Klorlu Solvent ve Fosgen Oluşumu",
        body: "Metal parçaların trikloroetilen ile yağdan arındırıldığı bir tezgâhın hemen yanında TIG ark kaynağı yapan bir ustada birkaç saat sonra nefes darlığı ve öksürük gelişiyor. Ark kaynağının yaydığı yüksek ısı ve UV ışınları, ortamdaki klorlu hidrokarbon buharlarını parçalayarak suda düşük çözünürlüklü fosgen (COCl₂) gazına dönüştürür; bu nedenle hasta gecikmeli non-kardiyojenik akciğer ödemi açısından en az 24 saat gözlem altında tutulur.",
      },
    ],
    goals: [
      { id: "M06-T25C-G1", title: "Kaynak, sağlık, tarım, inşaat ve ayakkabı sektörlerinde ilk akla gelen etkenleri eşleştirmek" },
      { id: "M06-T25C-G2", title: "Her sektör için işyeri hekiminin isteyeceği öncelikli periyodik tetkikleri seçmek" },
    ],
  },

  // ===================== Bölüm 07 =====================
  {
    id: "M07-T26",
    chapterId: "ch-07",
    title: "Aromatik Hidrokarbonlar: Benzen, Toluen, Ksilen ve Stiren",
    subtitle: "Benzenin kemik iliğine etkisi, aromatik çözücülerin sinir sistemi etkileri ve biyolojik izlem",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Aromatik çözücüler aynı işte kullanılabilir, fakat hedef organları ve biyolojik izlem belirteçleri farklıdır. Benzende kemik iliği etkileri, toluen ve stirende sinir sistemi ile işitme üzerindeki etkiler özellikle sorgulanır.",
    paragraphs: [
      "Benzen (C₆H₆), petrokimya, akaryakıt, boya, vernik, ayakkabı yapıştırıcısı ve matbaa sektörlerinde karşılaşılan en tehlikeli aromatik hidrokarbondur. Ülkemizde Kanserojen veya Mutajen Maddelerle Çalışmalarda Sağlık ve Güvenlik Önlemleri Hakkında Yönetmelik gereği mesleki maruziyet sınır değeri 1 ppm (3,25 mg/m³) olarak belirlenmiştir ve solunumun yanı sıra deri yoluyla da emilir. Akut yüksek maruziyette santral sinir sistemi depresyonu oluştururken, kronik maruziyette kemik iliği kök hücrelerine zarar vererek lökopeni, trombositopeni ve anemiyle başlayan pansitopeni, aplastik anemi ve akut miyeloid lösemi (AML) tablosuna yol açar (IARC Grup 1). Biyolojik izlemde idrarda trans,trans-mukonik asit (t,t-MA) ve S-fenilmerkaptürik asit (S-PMA) ölçülür; geçmişte kullanılan idrar fenol testi diyet ve ilaçlardan etkilendiği için artık tercih edilmemektedir.",
      "Toluen boya, yapıştırıcı ve tinerlerde bulunur. Solventle çalışan birinde bellek ve dikkat yakınması varsa ürünlerin içeriği, maruziyet süresi ve alkol ya da ilaç gibi başka nedenler birlikte sorgulanır. Benzenin belirgin kemik iliği toksisitesine karşılık toluende sinir sistemi etkileri öne çıkar. Gürültüyle birlikte maruziyet işitme riskini artırabilir. Biyolojik izlemde hangi örneğin ne zaman alınacağı seçilen belirtece bağlıdır. İdrarda hippürik asit tarihsel olarak kullanılmıştır. Beslenmeyle alınan benzoatlar da bu sonucu yükseltebildiği için düşük düzeyli toluen maruziyetini güvenilir biçimde ayırt ettirmez. Uygun protokolde idrarda değişmemiş toluen veya o-krezol gibi daha özgül belirteçler seçilebilir.",
      "Ksilen (dimetilbenzen) özellikle histoloji ve patoloji laboratuvarları ile boya sanayisinde yaygın olarak kullanılır; santral sinir sistemi depresyonu, göz ve solunum yolu mukozalarında irritasyon ve ototoksisite yapar, idrarda metilhippurik asit ölçümüyle izlenir. Fiberglas, tekne ve plastik imalatında karşılaşılan stiren ise (IARC Grup 2A — insanda muhtemelen kanserojen) santral sinir sistemi depresyonu, renkli görme bozukluğu ve gürültüyle sinerjik işitme kaybı oluşturur; biyolojik izlemde idrarda mandelik asit ve fenilglioksilik asit düzeylerine bakılır.",
      "Bir boya atölyesinde gürültüyle birlikte toluen, ksilen veya stiren maruziyeti varsa işitme riski bütün olarak değerlendirilir. Ototoksisite, gürültü tek başına mevzuat sınırını aşmasa da önem taşıyabilir. Odyometri planı birleşik risk ve ölçüm sonuçlarına göre yapılır. Biyolojik izlemde örnek alma zamanı, seçilen göstergeye ve izlem protokolüne göre belirlenir. Toluen için hippurik asit düşük maruziyetlerde yeterince özgül değildir. Eldiven malzemesi, ürünün güvenlik bilgi formu ve geçirgenlik süresine göre seçilir. Anilin ve nitrobenzen maruziyetinde oksijenle düzelmeyen siyanoz ve çikolata kahverengisi kan methemoglobinemiyi düşündürür. Tedavi kararı ölçüm, klinik bulgular ve glukoz-6-fosfat dehidrogenaz eksikliği gibi etkenlerle birlikte değerlendirilir.",
    ],
    keyPoints: [
      "Benzenin yasal sınır değeri 1 ppm (3,25 mg/m³) olup kronik maruziyette aplastik anemi ve AML oluşturur; idrarda t,t-mukonik asit ve S-PMA ile izlenir.",
      "Toluen özellikle sinir sistemini etkiler. Gürültüyle birlikte maruziyet işitme açısından önemlidir. Düşük maruziyette idrarda hippürik asit tek başına güvenilir bir ölçüt değildir.",
      "Ksilen maruziyeti idrarda metilhippurik asit, stiren maruziyeti ise idrarda mandelik asit ve fenilglioksilik asit ölçümleriyle takip edilir.",
      "Toluen, stiren, ksilen ve karbon disülfür, işyeri gürültüsü ile sinerjik etkileşime girerek sensörinöral işitme kaybı riskini artırır.",
    ],
    tables: [
      {
        title: "Organik Solventler ve İdrar Biyolojik İzlem Metabolitleri (BEI)",
        headers: ["Solvent", "Ana Klinik ve Hedef Organ", "İdrar Biyobelirteci", "Örnek zamanı"],
        rows: [
          ["Benzen", "Aplastik anemi, AML (IARC Grup 1)", "t,t-Mukonik asit (t,t-MA) ve S-PMA", "Vardiya sonunda. Sigara ve arka plan maruziyeti dikkate alınır."],
          ["Toluen", "SSS depresyonu, ototoksisite; ağır kronik maruziyette lökoensefalopati ve distal renal tübüler asidoz (kemik iliği toksisitesi ve AML benzendedir).", "İdrarda değişmemiş toluen veya o-krezol. Hippürik asidin düşük maruziyette özgüllüğü yetersizdir.", "İdrar örneği vardiya sonunda alınır."],
          ["Ksilen", "SSS depresyonu, mukozal irritasyon", "Metilhippürik asit", "Vardiya sonunda."],
          ["Stiren", "SSS, renkli görme, ototoksisite", "Mandelik asit ve fenilglioksilik asit", "Vardiya sonunda."],
          ["n-Hekzan", "Distal aksonal polinöropati", "2,5-Hekzandion", "ACGIH için vardiya sonunda. Haftalık maruziyet değerlendirmesinde hafta sonu vardiya örneği de kullanılır."],
          ["Karbon disülfür (CS₂)", "Ateroskleroz, psikoz, polinöropati", "2-Tiyotiyazolidin-4-karboksilik asit (TTCA)", "Vardiya sonunda."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Ayakkabı Atölyesinde Pansitopeni ve Benzen-Toluen İkamesi",
        body: "Ayakkabı sayası yapıştırma işinde çalışan 31 yaşındaki bir işçide diş eti kanaması, solukluk ve sık enfeksiyon öyküsüyle yapılan hemogramda hemoglobin 8,4 g/dL, lökosit 2100/mm³ ve trombosit 48.000/mm³ (pansitopeni) saptanıyor; vardiya sonu idrarda S-fenilmerkaptürik asit ve t,t-mukonik asit yüksek bulunuyor. Tablo kronik benzen miyelotoksisitesini gösterir; işyerinde benzen içeren yapıştırıcılar derhâl kemik iliği baskılanması yapmayan toluen bazlı ürünlerle ikame edilmelidir.",
      },
    ],
    goals: [
      { id: "M07-T26-G1", title: "Benzen, toluen, ksilen ve stiren biyolojik izlem metabolitlerini eşleştirmek" },
      { id: "M07-T26-G2", title: "Benzenin 1 ppm sınır değerini ve toluenle hematolojik farkını bilmek" },
    ],
  },
  {
    id: "M07-T27",
    chapterId: "ch-07",
    title: "n-Hekzan, Vinil Klorür, Karbon Disülfür ve Halojenli Solventler",
    subtitle: "Polinöropati (2,5-hekzandion), karaciğer anjiyosarkomu, ateroskleroz ve hepatotoksisite",
    category: "saglik",
    readingMinutes: 5,
    examYield: "Yüksek",
    summary:
      "Ayakkabı yapıştırıcısıyla çalışan kişide iki ayaktan başlayan uyuşma n-hekzanı akla getirir. Vinil klorür öyküsünde ise damar, kemik ve karaciğer bulguları önem kazanır. Ürünün içeriği bilinmeden yalnız iş unvanından etken seçilemez.",
    paragraphs: [
      "Alifatik bir hidrokarbon olan n-hekzan, ayakkabı, deri ve mobilya yapıştırıcılarında yaygın olarak kullanılır. Vücuda alındıktan sonra aktif nörotoksik metaboliti olan 2,5-hekzandiona dönüşür ve periferik sinir aksonlarında dev nörofilament birikimine yol açarak eldiven-çorap dağılımında simetrik distal duyusal-motor polinöropati (aksonopati) oluşturur. Biyolojik izlemde idrarda 2,5-hekzandion düzeyi ölçülür. Benzer şekilde metil n-bütil keton (MnBK) da aynı 2,5-hekzandion metaboliti üzerinden nöropatiye neden olur.",
      "PVC üretiminin temel hammaddesi olan vinil klorür monomeri (VCM), IARC Grup 1 kanserojendir. Kronik maruziyette genel toplumda çok nadir görülen karaciğer anjiyosarkomuna ve portal fibrozise yol açar. Aynı maruziyet el parmaklarında Raynaud fenomeni, skleroderma benzeri cilt sertleşmesi ve el parmaklarının distal falankslarında radyolojik olarak saptanan kemik erimesi (akroosteoliz) ile karakterize özgül bir mesleki sendrom da oluşturur.",
      "Karbon disülfür (CS₂), viskoz rayon (suni ipek) ve selofan üretiminde kullanılan yüksek toksisiteli bir solventtir. Lipit metabolizması ve damar endoteli üzerindeki olumsuz etkileriyle hızlanmış ateroskleroz ve koroner arter hastalığı riskini ciddi ölçüde artırır. Ayrıca ağır psikiyatrik tablolar (psikoz, depresyon ve intihar eğilimi), periferik polinöropati ve diyabetik retinopatiye benzer retinal mikroanevrizmalar geliştirir; biyolojik izlemde idrar 2-tiyotiyazolidin-4-karboksilik asit (TTCA) ölçülür.",
      "Halojenli hidrokarbonların toksikolojisinde metabolik dönüşümler klinik tabloyu belirler. Karbon tetraklorür (CCl₄) ve kloroform klasik sentrilobüler karaciğer nekrozu ile böbrek hasarı oluşturur; alkol veya izopropanol kullanımı bu hepatotoksisiteyi şiddetle potansiyalize eder. Boya sökücülerdeki metilen klorür (diklorometan) karaciğerde endojen karbon monoksite (CO) metabolize olarak HbCO düzeyini yükseltir. Metal yağ alma işlerinde kullanılan trikloroetilen (TCE) trigeminal sinir tutulumuna, böbrek kanserine (IARC Grup 1) ve alkolle yüz kızarmasına (degreaser's flush) yol açar ve idrarda trikloroasetik asit (TCA) ile izlenir; kuru temizlemedeki tetrakloroetilen (perkloroetilen — PCE) ise IARC Grup 2A olup güncel ACGIH BEI ölçütlerinde kanda veya soluk sonu havasında tetrakloroetilen ölçümüyle izlenir.",
      "Klinik pratikte ayırıcı tanıya giren iki özel endüstriyel toksisite tablosu daha vardır. Soğutma ve aerosol sistemlerindeki kloroflorokarbonlar (CFC / freon) ile halojenli solventler yüksek maruziyette miyokardı katekolaminlere duyarlılaştırarak ani ventriküler aritmilere neden olabilir; ağır metal kardiyotoksisitesinde ise kobalt kardiyomiyopatiye yol açar. Diş protezi laboratuvarları, ortopedik kemik çimentosu ve tırnak protezinde kullanılan akrilik monomeri metil metakrilat (MMA) ise alerjik kontakt dermatit ve mesleki astımın yanı sıra standart lateks veya vinil eldivenlerden hızla geçerek parmak uçlarında lokal paresteziye yol açar.",
    ],
    keyPoints: [
      "Ayakkabı ve deri yapıştırıcılarında bulunan n-hekzan, 2,5-hekzandion metaboliti aracılığıyla distal duyusal-motor polinöropati oluşturur ve idrarda 2,5-hekzandion ile izlenir.",
      "PVC üretiminde maruz kalınan vinil klorür (VCM), karaciğer anjiyosarkomu, portal fibrozis, Raynaud fenomeni ve distal falankslarda akroosteoliz yapar.",
      "Viskoz rayon üretiminde kullanılan karbon disülfür (CS₂) hızlanmış koroner ateroskleroz ve ağır psikiyatrik bozukluklara yol açar; idrar biyobelirteci TTCA'dır.",
      "Metilen klorür (diklorometan) karaciğerde karbon monoksite metabolize olarak karboksihemoglobin (HbCO) düzeyini artırır.",
      "Karbon tetraklorür (CCl₄) şiddetli sentrilobüler karaciğer nekrozu yapar ve alkol ile potansiyalizasyon gösterir.",
    ],
    tables: [
      {
        title: "Alifatik, Klorlu ve Kükürtlü Solventlerin Özgül Klinik Bulguları",
        headers: ["Kimyasal Etken", "Sektör / Kullanım Alanı", "Özgül Patoloji ve Biyobelirteç"],
        rows: [
          ["n-Hekzan ve MnBK", "Ayakkabı ve deri yapıştırıcıları", "Dev nörofilament birikimli distal polinöropati (idrar 2,5-hekzandion)"],
          ["Vinil Klorür Monomeri (VCM)", "PVC ve plastik polimerizasyonu", "Karaciğer anjiyosarkomu, Raynaud fenomeni ve distal akroosteoliz (TWA 3 ppm)"],
          ["Karbon Disülfür (CS₂)", "Viskoz rayon (suni ipek) ve selofan", "Hızlanmış koroner ateroskleroz, psikoz, retinal mikroanevrizma (idrar TTCA)"],
          ["Metilen Klorür (Diklorometan)", "Boya sökücü ve metal temizleme", "Karaciğerde endojen karbon monoksite (CO) dönüşerek HbCO artışı"],
          ["Trikloroetilen (TCE), Perkloroetilen (PCE), Akrilamid & MMA", "Metal yağ alma, kuru temizleme, polimer, diş protezi ve ortopedi", "TCE: trigeminal sinir tutulumu, böbrek kanseri (Grup 1), degreaser's flush, idrar TCA (haftanın son vardiyası bitiminde), ayrıca trikloroetanol. Bu iki çözücü için 32345 sayılı ulusal Ek-1’de ayrı satır yoktur. PCE: Grup 2A, kanda (0,5 mg/L) veya soluk sonu havasında (3 ppm) tetrakloroetilen · Akrilamid: ataksi ve el-ayak terlemesiyle seyreden distal periferik nöropati · Metil metakrilat (MMA — diş protezi ve kemik çimentosu): standart eldivenlerden hızla geçerek parmak uçlarında parestezi, alerjik dermatit ve astım yapar."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Boya Sökücü Kullanımı Sonrası Endojen Karbon Monoksit Zehirlenmesi",
        body: "Kapalı bir atölyede metilen klorür (diklorometan) içeren boya sökücüyle saatlerce çalışan bir mobilya ustası baş ağrısı, baş dönmesi ve göğüs ağrısıyla acil servise başvuruyor; ortamda herhangi bir yanma kaynağı bulunmamasına karşın kan gazında karboksihemoglobin (HbCO) %18 ölçülüyor. Metilen klorür karaciğerde CYP2E1 aracılığıyla karbon monoksite metabolize olduğundan yarı ömrü inhalasyon CO zehirlenmesinden daha uzundur ve uzamış oksijen izlemi gerektirir.",
      },
    ],
    goals: [
      { id: "M07-T27-G1", title: "n-Hekzan, vinil klorür ve CS₂'nin karakteristik klinik tablolarını tanımak" },
      { id: "M07-T27-G2", title: "Metilen klorür–CO dönüşümü, TCE/PCE ve CCl₄ hepatotoksisitesini bilmek" },
    ],
  },
  {
    id: "M07-T28",
    chapterId: "ch-07",
    title: "Boğucu (Asfiksiyan) ve İrritan Gazlar",
    subtitle: "CO, H₂S, HCN mekanizmaları, antidotlar ve irritan gazlarda suda çözünürlük kuralı",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Azot ve metan kapalı ortamda oksijenin yerini alabilir. Karbon monoksit dokulara oksijen taşınmasını, hidrojen sülfür ve siyanür ise hücrenin oksijen kullanımını bozar. Yüksek derişimde karbon dioksit ayrıca hiperkapniye yol açar.",
    paragraphs: [
      "Metan, azot, argon ve helyum serbest havanın yerini aldığında ortamdaki oksijen azalır. Bu etki basit boğulma olarak adlandırılır. Yüzde 19,5'in altı, kapalı alan değerlendirmesinde oksijence yetersiz atmosfer kabul edilir. Karbon dioksit de oksijeni azaltabilir ve özellikle yüksek derişimde oksijen normal görünse bile hiperkapni ve solunumsal asidoz oluşturabilir. Kimyasal boğucular dokulara oksijen taşınmasını veya hücrenin oksijeni kullanmasını bozar.",
      "Kapalı bir alanda jeneratör çalışırken birden fazla kişi baş ağrısı ve bulantı tarif ediyorsa karbon monoksit düşünülür. Gaz kokusuzdur. Hemoglobine oksijenden çok daha güçlü bağlanır, karboksihemoglobin oluşturur ve dokulara oksijen verilmesini güçleştirir. Standart parmak oksimetresi karboksihemoglobinle oksihemoglobini ayıramadığı için normal görünebilir. Venöz veya arteriyel kanda ko-oksimetreyle ölçülen değer, maruziyet öyküsü ve klinik bulgularla birlikte yorumlanır. Maruziyet sonlandıktan veya oksijen verildikten sonra ölçüm düşebilir. Bulguların ağırlığı tek bir karboksihemoglobin yüzdesinden okunamaz.",
      "Karbon monoksit zehirlenmesinde yüzde 100 oksijen gecikmeden verilir. Karboksihemoglobinin yarı ömrü oda havasında yaklaşık 4 ila 6 saat, yüzde 100 normobarik oksijenle yaklaşık 60 ila 90 dakika, hiperbarik oksijenle yaklaşık 20 ila 30 dakikadır. Bilinç kaybı, nörolojik bozukluk, kardiyak tutulum, ağır asidoz veya belirgin yüksek karboksihemoglobin hiperbarik oksijen değerlendirmesini gerektirir. CDC, gebelikte anne görece hafif etkilenmiş olsa bile erken hiperbarik değerlendirmeyi destekler.",
      "Hidrojen sülfür (H₂S), lağım, foseptik ve kanalizasyon sistemleri ile petrol rafinerileri ve deri tabaklama işlerinde ortaya çıkar. Düşük konsantrasyonlarda tipik çürük yumurta kokusu verir; ancak 100–150 ppm üzerindeki yüksek konsantrasyonlarda koku sinirini hızla felç ederek olfaktör yorgunluk (paralizi) oluşturur ve kokunun kesilmesi çalışanlarda gazın dağıldığı yönünde tehlikeli bir yanılgı yaratır. Mitokondride sitokrom c oksidaz enzimini inhibe ederek saniyeler içinde ani bilinç kaybına (knockdown) yol açar. Altın madenciliği, elektrokaplama ve sentetik malzeme yangınlarında açığa çıkan hidrojen siyanür (HCN) ise acı badem kokusu, sitokrom c oksidaz inhibisyonu ve ağır laktik asidozla seyreder; özgül antidotu hidroksokobalamin (B₁₂a) veya sodyum nitrit ile sodyum tiyosülfat kombinasyonudur.",
      "İrritan gazların solunum yollarındaki etki düzeyi, suda çözünürlük derecelerine göre belirlenir. Amonyak (NH₃), kükürt dioksit (SO₂), hidroklorik asit (HCl) ve formaldehit gibi suda yüksek çözünen gazlar üst solunum yollarının ve gözlerin nemli mukozasında hemen çözünerek ani yanma, yaşarma ve öksürük oluşturur; bu güçlü uyarıcı etki çalışanın ortamdan hızla uzaklaşmasını sağlar. Buna karşılık suda düşük çözünen azot dioksit (NO₂ — silo doldurucu hastalığı), fosgen (COCl₂) ve ozon (O₃) üst solunum yollarını fazla uyarmadan derin alveollere ulaşır; başlangıçta hafif veya sessiz seyreden maruziyetten 6–24 saat sonra gecikmeli non-kardiyojenik akciğer ödemi (ARDS) tablosuna yol açabilir. Klor (Cl₂) ise orta çözünürlüklü olup hem üst hem alt solunum yollarında irritasyon oluşturur.",
    ],
    keyPoints: [
      "Azot, metan, argon ve helyum oksijenin yerini alarak basit boğulmaya yol açabilir. Karbon dioksit birikiminde hiperkapni de değerlendirilir.",
      "Karbon monoksit hemoglobine oksijenden 200–250 kat yüksek afiniteyle bağlanır, dissosiyasyon eğrisini sola kaydırır ve standart pulse oksimetrede normal görünebileceğinden ko-oksimetre ile tanınır; tedavide %100 oksijen ve seçilmiş vakalarda hiperbarik oksijen kullanılır.",
      "Kanalizasyon ve foseptik alanlarda karşılaşılan H₂S, çürük yumurta kokusu, yüksek dozda olfaktör paralizi ve sitokrom c oksidaz inhibisyonu ile ani bilinç kaybı yapar.",
      "HCN acı badem kokusu, sitokrom oksidaz inhibisyonu ve şiddetli laktik asidoz oluşturur; özgül antidotu hidroksokobalamindir.",
      "Suda düşük çözünen irritan gazlar (NO₂ / silo doldurucu hastalığı, fosgen, ozon) üst yolları fazla uyarmadan alveollere inerek 6–24 saat sonra gecikmeli akciğer ödemine yol açar.",
    ],
    tables: [
      {
        title: "Boğucu ve İrritan Gazların Fizyopatolojik Sınıflandırması",
        headers: ["Gaz Grubu", "Başlıca Örnekler", "Toksik Mekanizma ve Klinik Özellik", "Tanı / Özgül Tedavi"],
        rows: [
          ["Basit boğucular", "Metan, azot, argon ve helyum", "Ortam oksijeninin yerini alırlar.", "Ortam oksijenini ölçme ve eğitimli kurtarma ekibiyle güvenli çıkarma"],
          ["Karbon dioksit", "CO₂, kuru buz ve fermantasyon kaynakları", "Oksijenin azalmasına ek olarak hiperkapni ve asidoz gelişebilir.", "Oksijen ölçümüne ek olarak CO₂ değerlendirmesi"],
          ["Kimyasal boğucu — CO", "Karbon monoksit (CO)", "Hemoglobine O₂’den 200–250 kat yüksek afiniteyle bağlanarak HbCO oluşturur ve oksihemoglobin ayrışma eğrisini sola kaydırır.", "Kan ko-oksimetresi · %100 oksijen (t₁/₂ 60–90 dk; oda havası 4–6 sa) · Seçilmiş olgularda hiperbarik değerlendirme (t₁/₂ 20–30 dk)"],
          ["Kimyasal Boğucu — H₂S ve HCN", "Hidrojen sülfür, Hidrojen siyanür", "Mitokondriyal sitokrom c oksidaz inhibisyonu, H₂S'de olfaktör felç", "HCN antidotu: Hidroksokobalamin veya nitrit + tiyosülfat"],
          ["Yüksek Çözünürlüklü İrritanlar", "Amonyak (NH₃), SO₂, HCl, Formaldehit", "Üst solunum yolu ve konjonktivada ani yanma ve laringospazm", "Erken uyarı verir; bol suyla yıkama ve bronkodilatör"],
          ["Düşük Çözünürlüklü İrritanlar", "Azot dioksit (NO₂), Fosgen (COCl₂), Ozon (O₃)", "Üst yolları uyarmadan alveole iner; 6–24 saat sonra gecikmeli ARDS", "Asemptomatik olsa dahi en az 24 saat hastane gözlemi"],
        ],
      },
      {
        title: "Karbon monoksitte iki ölçüm neden farklı konuşur?",
        headers: ["Acil değerlendirme", "Klinik yorum"],
        rows: [
          ["Mesleki biyolojik izlem", "OSHA teknik el kitabında aktarılan ACGIH BEI, vardiya sonunda kanda %3,5 karboksihemoglobindir. Sigara ve örneğin ne zaman alındığı yorumu etkiler. Hava için ppm, kandaki ölçüm için yüzde kullanılır."],
          ["Parmak oksimetresi olağan sınırlarda", "Standart iki dalga boylu cihaz karboksihemoglobini güvenilir biçimde ayıramaz. Ortak ortam öyküsü ve belirtiler varsa olağan sonuç güvence sağlamaz."],
          ["Kanda karboksihemoglobin başvuruda düşük", "Venöz veya arteriyel örnek ko-oksimetriyle ölçülebilir. Ortamdan çıkıştan beri geçen süre ve oksijen tedavisi değeri düşürebilir. Tanı ve ağırlık öykü, nörolojik ve kardiyak bulgularla birlikte değerlendirilir."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Foseptik Kuyusunda Olfaktör Paralizi ve Kurtarıcı Ölümü",
        body: "Atık su arıtma tesisinde foseptik tankına inen bir işçi saniyeler içinde bilincini kaybederek yere yığılıyor; çürük yumurta kokusunun kesildiğini düşünen çalışma arkadaşı da maskesiz olarak kuyuya indiğinde aynı şekilde bilincini kaybediyor. Hidrojen sülfür (H₂S) 100–150 ppm üzerinde olfaktör siniri felç ederek koku algısını ortadan kaldırır ve sitokrom c oksidaz inhibisyonuyla ani kolaps (knockdown) yapar; bu tür kapalı alanlara yalnızca bağımsız temiz hava beslemeli solunum cihazıyla girilebilir.",
      },
    ],
    goals: [
      { id: "M07-T28-G1", title: "CO, H₂S ve HCN mekanizmaları ile antidotlarını ayırt etmek" },
      { id: "M07-T28-G2", title: "İrritan gazların suda çözünürlük kuralını (üst yol vs gecikmeli ödem) uygulamak" },
    ],
  },
  {
    id: "M07-T29",
    chapterId: "ch-07",
    title: "Pestisit Zehirlenmeleri: Organofosfatlar, Karbamatlar ve Herbisitler",
    subtitle: "Kolinesteraz inhibisyonu, DUMBBELS/SLUDGE kolinerjik sendrom, Atropin + PAM ve Parakuat",
    category: "saglik",
    readingMinutes: 5,
    examYield: "Yüksek",
    summary:
      "Organofosfat ve karbamat zehirlenmelerinde bronkore, miyozis ve kas seyirmesi kolinerjik sendromu düşündürür. Her iki tabloda muskarinik bulgular için atropin kullanılır. Enzim reaktivasyonu için pralidoksim özellikle organofosfat maruziyetinde değerlendirilir.",
    paragraphs: [
      "Tarım ve sera çalışanlarında en sık karşılaşılan akut pestisit zehirlenmeleri organofosfatlar (malatiyon, paratiyon, klorpirifos, diazinon) ve karbamatlara (karbaril, aldikarb) bağlıdır. Bu bileşikler cilt, solunum ve sindirim yolundan hızla emilerek sinaptik aralıktaki asetilkolinesteraz (AChE) enzimini baskılar ve asetilkolin birikimine yol açar. İki grup arasındaki temel farmakolojik fark bağlanma dinamiğidir: organofosfatlar enzimi fosforile ederek zamanla yaşlanma (aging) fenomeniyle geri dönüşsüz (irreversibl) inhibisyon oluştururken, karbamatlar geri dönüşlü (reversibl) inhibisyon yapar.",
      "Akut kolinerjik kriz üç reseptör grubuna ait belirtilerle kendini gösterir. Muskarinik bulgular DUMBBELS ve SLUDGE kısaltmalarıyla özetlenir: diyare, ürinasyon, toplu iğne başı görünümünde miyozis, en sık ölüm nedeni olan bronkore ve bronkospazm, bradikardi, emezis, lakrimasyon ile aşırı salivasyon ve terleme. Nikotinik reseptör uyarımına bağlı olarak kas fasikülasyonları, kramplar, kas güçsüzlüğü, solunum kası felci ve taşikardi ya da hipertansiyon gelişebilir. Santral sinir sistemi tutulumunda ise konfüzyon, konvülziyon ve koma izlenir.",
      "Biyolojik izlemde plazma kolinesterazı ve eritrosit asetilkolinesterazı ölçülebilir. Plazma enzimi bazı maruziyetlerde daha erken değişir. Eritrosit asetilkolinesterazı sinir sistemindeki enzim inhibisyonunu daha iyi yansıtır. Sonuç, çalışanın maruziyet öncesi değeriyle ve izlem protokolüyle karşılaştırılır. Örneğin Kaliforniya sürveyansında eritrosit enzimi bazalin yüzde yetmişine veya altına, plazma enzimi yüzde altmışına veya altına düştüğünde çalışan maruziyetten uzaklaştırılır. Akut zehirlenmede müdahale eden ekibin korunması, dekontaminasyon ve solunum desteği birlikte planlanır. Atropin bronş salgılarını ve diğer muskarinik bulguları kontrol altına alır. Tedavi yanıtını değerlendirirken solunum ve bronş salgılarına bakılır. Organofosfat olgularında pralidoksim, enzimle bileşik arasındaki bağ kalıcılaşmadan önce enzimi yeniden etkinleştirebilir. Saf karbamat zehirlenmesinde çoğu kez gerekmez. İlk kriz gerilese de sonraki 24 ile 96 saat içinde boyun, proksimal kaslar ve solunum kaslarında güçsüzlük gelişebilir. Buna ara sendrom denir.",
      "Parakuat maruziyeti ağır akciğer hasarına ve ilerleyen günlerde fibrozise neden olabilir. Oksijenlenmesi yeterli hastaya rutin yüksek yoğunlukta oksijen verilmesi hasarı artırabilir. Ciddi hipoksemide oksijen gereksinimi acil tıp ve zehir danışma ekibince değerlendirilir. Tarımsal fümigasyondan sonra ani solunum sıkıntısı, dolaşım bozukluğu veya ritim sorunu ise fosfin maruziyetini düşündürür. Önce alanın güvenliği sağlanır ve 112 aranır. Yalnız gaza maruz kalma ile iş giysilerinde veya deride katı madde kalması farklı durumlardır. Dekontaminasyon ürün ve temas yoluna göre eğitimli ekipçe yapılır.",
      "Bazı organoklorlu pestisitler sinir sistemini uyararak tremora veya nöbete yol açabilir. Hepsi aynı kanalı etkilemez. Piretroidlerle deri temasından sonra özellikle yüzde geçici yanma ve karıncalanma görülebilir. Uzun etkili antikoagülan kemirgen ilaçlarında sorun ise pıhtılaşmadır. K vitaminine bağımlı pıhtılaşma faktörlerinin işlevi azalır. Kanama riski gecikmeli ortaya çıkabildiğinden pıhtılaşma testleri izlenir ve gerektiğinde hekim gözetiminde K₁ vitamini verilir.",
    ],
    keyPoints: [
      "Organofosfatlar asetilkolinesterazı geri dönüşsüz (irreversibl), karbamatlar ise geri dönüşlü (reversibl) olarak inhibe eder.",
      "Akut kolinerjik krizde miyozis, bronkore, salivasyon ve bradikardi muskarinik bulguları; kas fasikülasyonları ve solunum kası felci ise nikotinik bulguları yansıtır.",
      "Atropin bronkore gibi muskarinik bulgular için kullanılır. Pralidoksim organofosfat zehirlenmesinde enzimin yaşlanmasından önce asetilkolinesterazı yeniden etkinleştirebilir. Tek başına karbamat maruziyetinde genellikle gerekmez.",
      "Biyolojik izlemde plazma psödokolinesterazı ile sinaptik durumu daha iyi yansıtan eritrosit AChE aktivitesi takip edilir.",
      "Parakuatta ağır akciğer hasarı, fosfin maruziyetinde solunum ve dolaşım bozukluğu gelişebilir. Ciddi hipoksemide oksijeni koşulsuz olarak kesmek doğru değildir. Olay yeri güvenliği ve acil değerlendirme önceliklidir.",
    ],
    tables: [
      {
        title: "Pestisit ve Fümigan Zehirlenmelerinde Mekanizma ve Tedavi Yaklaşımı",
        headers: ["Pestisit / Fümigan Grubu", "Toksik Mekanizma", "Karakteristik Klinik Bulgular", "Özgül Tedavi ve Kritik Kural"],
        rows: [
          ["Organofosfatlar (Paratiyon, Malatiyon)", "İrreversibl AChE inhibisyonu (aging)", "Akut kolinerjik kriz (miyozis, bronkore, bradikardi, fasikülasyon); 24–96 saatte ara (intermediate) sendrom (boyun/proksimal/solunum kası güçsüzlüğü); 1–3 haftada geç nöropati (OPIDN)", "Dekontaminasyon + Atropin (muskarinik) + Pralidoksim / PAM (nikotinik)"],
          ["Karbamatlar (Karbaril, Aldikarb)", "Reversibl (geri dönüşlü) AChE inhibisyonu", "Daha kısa süreli kolinerjik sendrom", "Solunum desteği ve atropin değerlendirilir. Saf karbamat maruziyetinde PAM genellikle gerekmez."],
          ["Parakuat (Bipiridil Herbisit)", "Pnömositlerde süperoksit radikali birikimi", "Ağız-özofagus ülseri ve ilerleyici pulmoner fibrozis", "Rutin yüksek yoğunlukta oksijenden kaçınılır. Hipoksemide klinik gereksinim değerlendirilir."],
          ["Alüminyum Fosfit & Metil Bromür (Fümiganlar)", "Alüminyum fosfit nemle fosfin (PH₃) gazı üretir (sitokrom blokajı); metil bromür alkilleyici güçlü nörotoksindir.", "Fosfinde dirençli hipotansiyon, miyokardit, metabolik asidoz ve akciğer ödemi; metil bromürde gecikmeli serebellar ataksi, miyoklonus, nöbet ve kimyasal pnömoni.", "Fosfinde su temas ettirmeden kuru dekontaminasyon ve yoğun destek; metil bromürde erken dekontaminasyon ve solunum/nöbet desteği."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Sera İlaçlamasında Akut Kolinerjik Kriz",
        body: "Koruyucu maske ve tulum olmadan serada ilaçlama yapan 29 yaşındaki bir tarım işçisi iki saat sonra bol terleme, salya artışı, hırıltılı solunum, bradikardi, toplu iğne başı miyozis ve baldır kaslarında seyirmelerle acil servise getiriliyor. İlk olarak tüm giysileri çıkarılıp cildi sabunlu suyla yıkanır; hava yolu güvenliği sağlanır ve bronkore kuruyana dek intravenöz atropin uygulanır, ardından AChE enzimini reaktive etmek üzere erken dönemde pralidoksim (2-PAM) eklenir.",
      },
    ],
    goals: [
      { id: "M07-T29-G1", title: "Organofosfat kolinerjik krizini ve Atropin/PAM ayrımını bilmek" },
      { id: "M07-T29-G2", title: "Parakuatta akciğer hasarını ve fosfin maruziyetinde solunum ile dolaşım bulgularını ayırt etmek" },
    ],
  },

  // ===================== Bölüm 08 =====================
  {
    id: "M08-T30",
    chapterId: "ch-08",
    title: "Gürültü Yönetmeliği ve Mesleki İşitme Kaybı",
    subtitle: "80–85–87 dB(A), 135–137–140 dB(C), 4000 Hz akustik çentiği ve KKD hesaplama kuralı",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Gürültü ölçümü üç ayrı karara yardım eder. Çalışana ne zaman bilgi verileceği, koruyucunun ne zaman kullanılacağı ve işitme testinin ne zaman zorunlu olduğu yönetmelikte ayrı hükümlerle düzenlenir. Ölçümün eşik değere tam eşit olduğu sorularda bu ayrım cevap değiştirir.",
    paragraphs: [
      "Gürültü ölçümünde günlük maruziyet ile darbe anındaki tepe ses basıncı ayrı değerlendirilir. Günlük maruziyet tam 80 dB(A) olduğunda çalışan bilgilendirilir ve eğitilir. Kulak koruyucusunu hazır bulundurma hükmü alt eylem değeri aşıldığında uygulanır. Tam 85 dB(A) düzeyinde işveren koruyucunun kullanılmasını sağlar ve denetler. Yönetmelikte zorunlu işitme testi için ise üst eylem değerinin aşılması aranır. Daha düşük düzeylerde de risk veya klinik bulgu gözetimi gerektirebilir. Maruziyet sınırı günlük 87 dB(A), tepe için 140 dB(C)’dir. Koruyucunun etkisi sınır değerle karşılaştırırken hesaba katılır. Günlük değerler belirgin değişiyorsa haftalık değerlendirme ancak yönetmelikteki ölçüm ve koruma koşulları sağlandığında kullanılabilir.",
      "Yönetmelik uygulamasında temel kural, KKD zayıflatmasının hesaplamaya dâhil edilme biçimidir. Kulak koruyucularının sağladığı koruma yalnızca 87 dB(A) maruziyet sınır değeri değerlendirilirken hesaba katılır; 80 ve 85 dB(A) eylem değerlerinde hesaba katılmaz. Ortam gürültüsü sonometre veya kişisel dozimetreyle ölçülür; kulak koruyucu zayıflatması Avrupa'da SNR, ABD'de NRR olarak ifade edilir. Desibel ölçeği logaritmik olduğundan iki ses kaynağının toplamında fark 0–1 dB ise yüksek olana +3 dB (örneğin 85 + 85 = 88 dB), 2–3 dB farkta +2 dB, 4–9 dB farkta +1 dB eklenir; fark ≥10 dB ise düşük kaynak ihmal edilir (+0 dB).",
      "Uzun süreli gürültü iç kulaktaki tüylü hücrelere zarar verir. Kalıcı kayıp çoğu kez iki taraflı ve sensörinöraldir. Odyogramda üç ila altı kilohertz çevresinde çentik görülebilir. Dört kilohertz tipik bir örnektir. Sekiz kilohertzde görece daha iyi işitme, öyküyle uyumluysa gürültüyü destekler. Yaşa bağlı kayıp buna eklenebilir ve çentiği belirsizleştirebilir. İletim tipi kayıpta hava yolu eşiği kemik yolundan daha kötüdür. Tek taraflı belirgin iletim kaybında Weber sesi etkilenen tarafta, tek taraflı sensörinöral kayıpta daha iyi işiten tarafta duyulur. Simetrik kayıpta Weber orta hatta kalabilir.",
      "Odyogramdaki tek bir çentik mesleki nedeni kanıtlamaz. Başlangıç odyogramı, önceki eşikler, yaş, ototoksik maddeler ve kulak hastalıkları birlikte değerlendirilir. Eşik desibel işitme düzeyi olarak yazılır. İşyerindeki gürültü ölçümünde kullanılan A ağırlıklı desibel farklı bir büyüklüktür. ÇSGB rehberi geçici eşik kaymasını azaltmak için tarama öncesinde 14 saat gürültüden uzak kalınmasını önerir. Programlar arasında testin amacı ve zamanlaması değişebilir. Ek 2’de gürültüye bağlı işitme kaybı için gürültülü işte en az iki yıl, gürültü şiddeti sürekli 85 desibelin üzerindeyse en az otuz gün çalışma aranır. Yükümlülük süresi altı aydır.",
    ],
    keyPoints: [
      "Günlük maruziyette alt eylem 80, üst eylem 85, sınır 87 dB(A)’dır. Tam 85’te koruyucu kullanımı sağlanır. İşitme testinin zorunlu olduğu hüküm üst eylem değerini aşanları kapsar. Maruziyet değerlendirmesinde 135, 137 ve 140 dB(C) tepe değerleri de ayrıca dikkate alınır.",
      "Günden güne belirgin değişen gürültüde haftalık 87 dB(A) sınırı uygulanabilir (28721 RG m.5/4); iki eşit gürültü kaynağının toplamı +3 dB verir (85 + 85 = 88 dB).",
      "Gürültüye bağlı işitme kaybı genellikle iki taraflı ve sensörinöraldir. Özellikle 3–6 kHz’de, sık olarak 4 kHz’de çentik görülebilir. Bir kulak daha fazla gürültüye maruz kalmışsa iki kulağın işitme eşikleri farklı olabilir.",
      "Gürültünün işitme dışı etkileri arasında hipertansiyon, kortizol/katekolamin artışı, uyku bozukluğu ve iş kazası artışı yer alır.",
      "Meslek hastalığı için asgari maruziyet süresi 2 yıl (85 dB üstü sürekli gürültüde 30 gün), yükümlülük süresi ise 6 aydır.",
    ],
    tables: [
      {
        title: "Gürültü Yönetmeliği Eylem ve Sınır Değerleri",
        headers: ["Düzey", "Günlük Maruziyet (8 saat) dB(A)", "Tepe Ses Basıncı dB(C)", "KKD Hesaba Katılır mı?", "Temel Yükümlülük"],
        rows: [
          ["En Düşük Eylem", "80 dB(A)", "135 dB(C) (112 Pa)", "Hayır", "Eşitken eğitim ve bilgilendirme. Aşıldığında koruyucu hazır edilir. Risk varsa işitme testi yaptırılabilir."],
          ["En Yüksek Eylem", "85 dB(A)", "137 dB(C) (140 Pa)", "Hayır", "Ulaşılınca koruyucu kullanılır. Aşıldığında teknik/organizasyonel eylem planı ve işitme testi gerekir. Aşılabilecek yerler işaretlenir."],
          ["Maruziyet Sınır", "87 dB(A)", "140 dB(C) (200 Pa)", "Evet. Çalışanı gerçekten koruyan azaltım günlük ve tepe sınırları için dikkate alınır.", "Hiçbir koşulda aşılamaz"],
        ],
      },
      {
        title: "Gürültüye çözücü veya gaz eşlik ediyorsa",
        headers: ["İş öyküsü", "Gözetim kararı"],
        rows: [
          ["Gürültülü boyahane veya baskı işi", "Toluen ve stiren gibi ototoksik çözücüler sorulur. Görevler, ölçülen maruziyetler ve önceki odyogramlar birlikte incelenir."],
          ["Yanma gazları veya metal maruziyeti", "Karbon monoksit ve kurşun da işitme açısından değerlendirmeyi gerektirebilir. Kimyasal riskin önlenmesi yalnız kulak koruyucusu verilerek sağlanamaz."],
          ["Yeni eşik kayması", "Çalışanın kendi önceki testiyle ve test koşullarıyla karşılaştırılır. Gürültü, kimyasal, ilaç, enfeksiyon ve yaş gibi olası nedenler tek bir çentikten ayrıştırılamaz."],
        ],
      },
      {
        title: "Aynı şantiyede farklı koruyucular",
        headers: ["Görev", "Seçim gerekçesi"],
        rows: [
          ["Pnömatik matkapla çalışma veya kazık çakma", "Gürültü önce kaynağında azaltılır. Kişisel koruma gerektiğinde uygun kulak koruyucusu seçilir. Bu iki iş, KKD Yönetmeliği Ek-3’te işitmenin korunmasına verilen örneklerdendir."],
          ["Lazerli ölçüm", "Öncelikle optik ışınımın göze etkisi değerlendirilir. Aynı yerde gürültülü makine de çalışıyorsa işitme korunması ihtiyacı ayrıca ölçülen maruziyete göre belirlenir."],
        ],
      },
      {
        title: "Aynı desibel sayısı hangi ölçüme ait?",
        headers: ["Durum", "Hekim nasıl okur?"],
        rows: [
          ["Ses düzeyi 0 dB ölçüldü", "Havadaki ses basıncı düzeyi, 20 mikropaskallık referansa göre logaritmik olarak ifade edilir. 0 dB bu referansla eşitliktir. Ortamda hiç ses bulunmadığı anlamına gelmez."],
          ["Düzey yaklaşık sabit veya kısa darbeler içeriyor", "Zaman içinde aynı düzeyde kalan gürültü kararlıdır. Kısa ve yüksek darbeler içeren bir işte günlük ortalamanın yanı sıra C ağırlıklı tepe basıncı da ölçülür."],
          ["Ambalajda yüksek bir azaltım değeri yazıyor", "Etiket laboratuvar koşullarındaki performansı bildirir. Çalışanda doğru takma ve bireysel uyum gerçek korumayı değiştirir. NIOSH kişiye özel uyum testi önerir. Türk yönetmeliğinde eylem değerleri ve sınır değerleri ayrı değerlendirilir."],
          ["Odyometri ve diyapazon ayırıcı bulguları", "Gürültüye bağlı kayıpta 3–6 kHz bölgesinde, sıklıkla 4 kHz’de çentik ve sensörinöral kayıp görülür (Rinne pozitif; tek taraflı sensörinöral kayıpta Weber sağlam kulağa lateralize). Otosklerozda iletim kaybı ile 2 kHz’de kemik yolu Carhart çentiği vardır (Rinne negatif, Weber hasta kulağa lateralize). Otoakustik emisyon (OAE) dış tüylü hücre hasarını erken gösterebilir. 27021 RG m.20’de gürültülü iş için en az 2 yıl, sürekli 85 dB’nin üzerindeki iş için en az 30 gün maruziyet aranır. Ek-2 E-3 yükümlülük süresini 6 ay olarak verir."],
          ["Akustik travma, GED/KED ve 3 dB süre kuralı", "Tek bir güçlü darbe ses, akut akustik travma ve bazen kulak zarı hasarı yapabilir. Geçici eşik kayması dinlenmeyle düzelebilir. Birikimli maruziyet kalıcı kayba yol açabilir. Eşit ses enerjisinde 3 dB artış süreyi yarıya indirir. Örneğin 85 dB’de 8 saate karşılık 88 dB’de 4 saat."],
          ["GBİK seyri, presbiakuzi, OAE ve 28721 m.13/2", "Gürültü sona erdikten sonra yaşlanma, hastalık veya yeni maruziyet işitmeyi etkileyebilir. Her çalışanın odyogramından yaş başına sabit desibel çıkarılmaz. Belirgin tek taraflı veya asimetrik kayıpta başka nedenler araştırılır. Gürültüye bağlı kayıp saptanırsa risk değerlendirmesi ve önlemler yenilenir, benzer maruziyeti olanların gözetimi gözden geçirilir."],
        ],
      },
    ],
    callouts: [
      {
        kind: "exam-tip",
        title: "87 dB(A) KKD Kuralı ve Desibel Fark Toplama Pratiği",
        body: "Bir presin yanında kulaklıkla çalışan kişiyi düşünün. Eylem değerlerine bakarken ölçülen ortam maruziyetinden kulaklığın etiketindeki sayıyı çıkarmayız. Sınır değerinde ise çalışanın gerçekten elde ettiği koruma dikkate alınır. Bu hem günlük maruziyet hem de tepe ses basıncı için geçerlidir. İki kaynağın sesi de aritmetik olarak toplanmaz. Eşit düzeyli iki bağımsız kaynak birlikte çalıştığında toplam yaklaşık üç desibel artar. Aradaki fark on desibelse küçük kaynağın katkısı hâlâ vardır, ama yarım desibelden azdır.",
      },
    ],
    goals: [
      { id: "M08-T30-G1", title: "80-85-87 dB(A) ve KKD hesaba katılma kuralını hatasız uygulamak" },
      { id: "M08-T30-G2", title: "4000 Hz odyogram çentiği ve logaritmik (+3 dB) toplamayı bilmek" },
    ],
  },
  {
    id: "M08-T31",
    chapterId: "ch-08",
    title: "Titreşim Yönetmeliği: El-Kol ve Tüm Vücut Titreşimi",
    subtitle: "2,5 / 5 m/s² (Beyaz Parmak / Raynaud) ve 0,5 / 1,15 m/s² (Lomber Disk)",
    category: "saglik",
    readingMinutes: 5,
    examYield: "Çok Yüksek",
    summary:
      "Titreşimde aletin ivmesi kadar kullanıldığı süre de önemlidir. Sekiz saate uyarlanmış günlük maruziyet el-kol ile tüm vücut için ayrı hesaplanır. Aynı sayıyı iki bölge için aynı sınırla karşılaştırmak yanlış sonuca götürür.",
    paragraphs: [
      "Çalışanların Titreşimle İlgili Risklerden Korunmalarına Dair Yönetmelik, mekanik titreşimi vücuda aktarım biçimine göre el-kol ve tüm vücut titreşimi şeklinde iki grupta düzenler. Titreşim şiddeti ivmeölçer (akselerometre) ile m/s² ivme biriminde, frekansı ise Hertz (Hz) biriminde ölçülür. Matkap, pnömatik kırıcı, motorlu testere ve taşlama makinesi gibi el aletleriyle aktarılan el-kol titreşimi (8–1000 Hz) için 8 saatlik günlük maruziyet eylem değeri 2,5 m/s², günlük maruziyet sınır değeri ise 5 m/s²'dir.",
      "Forklift, traktör, kamyon, ekskavatör ve diğer ağır iş makinelerinin koltuk ya da zemininden vücuda iletilen tüm vücut titreşimi (1–80 Hz) daha düşük ivme düzeylerinde dahi omurga üzerinde mekanik rezonans oluşturabildiği için sınır değerleri çok daha sıkı tutulmuştur. Tüm vücut titreşimi için 8 saatlik günlük maruziyet eylem değeri 0,5 m/s², günlük maruziyet sınır değeri ise 1,15 m/s² olarak tanımlanmıştır.",
      "Yol işçisinin soğuk sabahlarda parmaklarının beyazlaması, titreşime bağlı damar etkisini düşündürür. Uyuşma, dokunma duyusunda azalma ve el becerisinde güçlük sinir etkisini gösterebilir. Bu iki bileşen aynı şiddette olmayabilir. Klasik Stockholm ölçeğinde damar ve duyu bulguları ayrı evrelenir. Karpal tünel sendromu da birlikte görülebilir. El bileği ağrısında başka nedenler araştırılır. Lunatum kemiğinin kanlanma bozukluğuna bağlı nekrozuna Kienböck hastalığı denir. Bu tanı tek başına titreşimin hastalığa neden olduğunu kanıtlamaz.",
      "Tüm vücut titreşiminin başlıca hedefi vertebral kolondur. Sürekli eksenel yüklenme ve mikrotravmalar özellikle L4–L5 ve L5–S1 düzeylerinde lomber intervertebral disk hernisine ve kronik bel ağrısına yol açar. Uzun süreli maruziyette gastrointestinal yakınmalar ile gebe çalışanlarda düşük ve erken doğum riskinde artış görülebilir. 28743 RG m.13 uyarınca sınır değere uymanın teknik olarak mümkün olmadığı deniz ve hava taşımacılığında tüm vücut titreşimi sınır değerine (1,15 m/s²) en fazla 4 yıl süreyle istisna tanınabilir; maruziyetin günden güne değiştiği işlerde ise 40 saatlik haftalık ortalama kullanılabilir. Mevzuat Ek-2 kapsamında titreşime bağlı kemik-eklem zararlarında yükümlülük süresi 2 yıldır.",
    ],
    keyPoints: [
      "El-kol titreşimi için 8 saatlik eylem değeri 2,5 m/s², maruziyet sınır değeri ise 5 m/s²'dir.",
      "Tüm vücut titreşimi için 8 saatlik eylem değeri 0,5 m/s², maruziyet sınır değeri ise 1,15 m/s²'dir.",
      "Titreşime bağlı beyaz parmakta soğukta gelişen damar spazmı öne çıkar. Duyu kaybı ve el becerisinde azalma ayrıca değerlendirilir. Lunatum nekrozu ile beyaz parmak farklı yapılara ait bulgulardır.",
      "Tüm vücut titreşimi ağırlıklı olarak L4–L5 ve L5–S1 lomber disk hernisi ve kronik bel ağrısıyla ilişkilidir.",
      "Titreşim ivmeölçer (akselerometre) ile ölçülür ve titreşime bağlı kemik-eklem zararlarında yükümlülük süresi 2 yıldır.",
    ],
    tables: [
      {
        title: "Titreşim Maruziyet Eylem ve Sınır Değerleri (8 Saatlik)",
        headers: ["Titreşim Türü", "Eylem Değeri", "Sınır Değer", "Başlıca Klinik Tablo"],
        rows: [
          ["El-Kol Titreşimi", "2,5 m/s²", "5 m/s²", "Beyaz parmak (HAVS, Stockholm Çalıştayı ölçeğiyle evrelenir), duyu kaybı, el becerisinde azalma. Lunatum kemiğinin avasküler nekrozu Kienböck hastalığıdır; eşlik eden karpal tünel ve bilek ağrısının diğer nedenleri ayrıca değerlendirilir."],
          ["Tüm Vücut Titreşimi", "0,5 m/s²", "1,15 m/s²", "Lomber disk hernisi, kronik bel ağrısı"],
          ["Üç eksende ivme", "El-kolda aₕᵥ = √(aₓ² + aᵧ² + a𝓏²).", "Tüm vücutta oturan veya ayakta çalışan için yatayda 1,4aₓ ve 1,4aᵧ, dikeyde a𝓏 alınır.", "Tüm vücutta günlük maruziyet üç ağırlıklı eksenin en büyüğünden değerlendirilir (28743 RG Ek-2)."],
          ["Günlük Maruziyet A(8) Formülü", "Tek bir sabit, frekans ağırlıklı el-kol ivmesinde A(8) = aₕᵥ × √(T / 8).", "Örneğin ivme 5 m/s² ve süre 2 saat ise A(8) = 2,5 m/s².", "Süre yarıya indiğinde sonuç √2’ye bölünür. Farklı aletlerin A(8) katkıları kareleri toplanıp karekök alınarak birleşir. Örneğin 3 ve 4 m/s² katkının toplamı √(3² + 4²) = 5 m/s²’dir."],
          ["Frekans, Standartlar & Risk Artırıcılar", "<2 Hz taşıt tutması · 4–10 Hz omurga rezonansı", "TS EN ISO 5349 (el-kol) · TS ISO 2631-1 (tüm vücut)", "İki elle kullanımda her el ayrı ölçülüp yüksek değer alınır; soğuk ortam (m.7/1-ı) ve sigara beyaz parmak riskini artırır; deniz taşımacılığında >1 Hz değerlendirilir"],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Kırıcı kullanan çalışanda iki ayrı bulgu",
        body: "Yedi yıldır kırıcı kullanan bir çalışanın soğukta parmakları beyazlıyor ve yük taşırken el bileği ağrıyor. Parmak yakınması için alet kullanma süresi, atakların dağılımı, duyu değişikliği ve başka damar hastalıkları sorulur. Görüntülemede lunatum nekrozu bulunursa bilek ağrısı için ayrı bir tanı elde edilmiş olur. Bu sonuç tek başına damar bulgusunun nedenini veya kemik hasarının işle ilişkisini belirlemez.",
      },
    ],
    goals: [
      { id: "M08-T31-G1", title: "El-kol (2,5/5) ve tüm vücut (0,5/1,15) titreşim limitlerini bilmek" },
      { id: "M08-T31-G2", title: "Beyaz parmak ve Kienböck hastalığını klinik vakalarda tanımak" },
    ],
  },
  {
    id: "M08-T32",
    chapterId: "ch-08",
    title: "Termal Konfor, Aydınlatma ve Yüksek/Alçak Basınç",
    subtitle: "WBGT, ısı çarpması vs. ısı bitkinliği, lüksmetre ve dekompresyon (vurgun)",
    category: "saglik",
    readingMinutes: 5,
    examYield: "Yüksek",
    summary:
      "Sıcak bir vardiyanın yükünü yalnız termometre göstermez. Nem, hava hareketi, ışınım, yapılan iş ve koruyucu giysi de ısı dengesini değiştirir. Basınçlı işte ise sorulacak ilk bilgiler çalışılan basınç, süre ve yüzeye dönüş öyküsüdür.",
    paragraphs: [
      "Sıcaklık aynıyken fırının önünde duran çalışanla hava akımı olan bir masada oturan kişinin ısı yükü farklıdır. Hava sıcaklığı, radyant ısı, hava hareketi ve bağıl nem dört çevresel etkendir. Giysinin yalıtımı ile yapılan işin ürettiği ısı da hesaba katılır. Bütün işyerlerine uyan tek bir ideal nem ya da hava hızı yoktur. Sıcak ortamda ısı stresini değerlendirmede WBGT kullanılır. Güneş yükü yoksa doğal yaş haznenin yüzde yetmişi ile küre sıcaklığının yüzde otuzu toplanır. Güneş yükü varsa doğal yaş hazne yüzde yetmiş, küre yüzde yirmi ve kuru termometre yüzde on ağırlık taşır. Konforu değerlendirmede kullanılan PMV ve PPD ise grubun ısıl duyumunu ve memnuniyetsizliğini tahmin eder. Hava hızı anemometre, nem higrometre, radyant ısının değerlendirilmesinde kullanılan küre sıcaklığı siyah küre termometresiyle ölçülür.",
      "Sıcak bir ortamda çalışan kişide bulgulara sırayla bakılır. Ağrılı kas krampları yoğun terleme ve eforla ilişkili olabilir. Halsizlik, bulantı ve yoğun terleme ısı bitkinliğinde sık görülür. Konfüzyon, dengesizlik, nöbet veya bilinç kaybı ise ısı çarpması yönünden acil uyarıdır. Çekirdek sıcaklık sıklıkla 40 °C dolayında veya daha yüksektir. Özellikle eforla ilişkili ısı çarpmasında kişi hâlâ terleyebilir. Bu durumda 112 aranır ve hızlı aktif soğutma başlatılır.",
      "Soğuk ortamda iç vücut sıcaklığının otuz beş derecenin altına düşmesi hipotermidir. El veya ayakta dokunun donması yerel bir yaralanmadır. Donmuş bölge ovuşturulmaz ve doğrudan ateşe tutulmaz. Yeniden donma tehlikesi ortadan kalktığında ılık suyla kontrollü ısıtma ve tıbbi yardım gerekir. Yeniden donması muhtemel dokuyu sahada çözdürmek hasarı artırabilir. Siper ayağı ise dokunun donmasını gerektirmez. Uzun süre ıslak ve soğuk kalan ayakta duyu, renk ve dolaşım değişiklikleriyle gelişebilir.",
      "Basınç değişikliklerine bağlı meslek hastalıkları dalgıçlarda, keson ve tünel işçilerinde ve yüksek irtifada çalışanlarda izlenir. Boyle Yasası gereği ortam basıncı değiştiğinde orta kulak, sinüs ve akciğer gibi hava dolu boşluklarda oluşan mekanik hacim hasarı barotravmadır. Buna karşılık yüksek basınç altında Henry Yasası gereği kanda ve yağ dokularında çözünen azot (N₂) gazı, yüzeye hızlı çıkışta kabarcıklar oluşturarak dekompresyon hastalığına (vurgun) yol açar. Vurgunda eklem ağrısı (bends), parapleji ve geç dönemde uzun kemik başlarında disbarik osteonekroz gelişebilir ve kesin tedavisi rekompresyondur (hiperbarik oksijen); Ek-2 E.4 uyarınca yükümlülük süresi akut vurgunda 3 gün, geç kemik-eklem nekrozunda 10 yıldır. Yüksek irtifada ise akut dağ hastalığı (AMS — asetazolamid) ile hayatı tehdit eden akciğer ödemi (HAPE — nifedipin) ve beyin ödemi (HACE — deksametazon) görülür. HAPE ve HACE'de ilk acil müdahale derhâl irtifa düşürmek ve oksijen vermektir.",
      "Bir masa lambasını düşünün. Kaynağın yaydığı toplam ışık akısını lümenle, belirli bir yöndeki ışık şiddetini kandelayla, çalışma yüzeyine düşen aydınlık düzeyini lüksle ölçeriz. Yazı okunan bir masa ile çok küçük parçaların incelendiği tezgâh farklı aydınlatma gerektirebilir. Bir yüzeyde yeterli ışık ölçülse bile parlak ekrandaki yansıma ve kamaşma görmeyi güçleştirebilir. Ofisteki yakınmaların zamanlaması da önemlidir. Gözlerde yanma veya baş ağrısı binadan uzaklaşınca hafifliyorsa hasta bina sendromu düşünülebilir. Aynı ortamla ilişkili lejyoner hastalığı gibi belirli bir tanı gösterildiğinde ise binayla ilişkili hastalıktan söz ederiz.",
    ],
    keyPoints: [
      "Hava sıcaklığı, radyant ısı, nem ve hava hareketi birlikte değerlendirilir. İş yükü ve giysi de sonucu değiştirir. Sıcak ortamda WBGT, ısıl konfor değerlendirmesinde PMV ve PPD kullanılır.",
      "Lümen ışık akısını, kandela bir yöndeki ışık şiddetini, lüks yüzeydeki aydınlık düzeyini anlatır. Bir lüks metrekareye bir lümendir. İşe uygun düzeyi seçerken görülecek ayrıntıya ve kamaşmaya bakılır.",
      "Sıcak maruziyetinden sonra yeni nörolojik bozulma ve belirgin hipertermi ısı çarpmasını düşündürür. Terleme sürüyor olabilir.",
      "Basınç değişiminde hava boşluklarındaki hacim hasarı barotravma (Boyle Yasası), hızlı çıkışta azot (N₂) kabarcıklarının oluşumu ise dekompresyon hastalığıdır (Henry Yasası; kesin tedavi rekompresyon).",
      "Hasta Bina Sendromu (SBS) binadan çıkınca geçen özgül olmayan yakınmaları, Bina İlişkili Hastalık (BRI) ise Lejyoner hastalığı veya HP gibi kanıtlanabilir özgül hastalıkları ifade eder.",
    ],
    tables: [
      {
        title: "Fiziksel Ortam Ölçüm Cihazları ve Termal / Basınç Patolojileri",
        headers: ["Fiziksel Parametre veya Tablo", "Ölçüm Cihazı / İndeks", "Klinik ve Fizyopatolojik Ayırıcı Özellik"],
        rows: [
          ["Hava Akım Hızı, Radyant Isı & Havalandırma (28710 RG)", "Anemometre (düşük akım: katatermometre) / Glob termometre · TS EN ISO 7243 (WBGT)", "Sıcak ortam ısı stresi WBGT ile değerlendirilir; havalandırma doğal ve cebri (genel veya davlumbazlı lokal) olarak ayrılır (saatlik hava değişimi büroda 3–6, püskürtme boyahanede 20–50 ile en yüksektir)."],
          ["Bağıl Nem, PMV/PPD (Met/Clo) ve Aydınlatma", "Higrometre bağıl nemi, lüksmetre yüzeye gelen aydınlığı ölçer · TS EN ISO 7730 (PMV/PPD)", "Isıl konfor, hava ve yüzey sıcaklığı, hız, nem, giysi yalıtımı (1 clo = 0,155 m²·K/W) ve metabolik yükle (1 met = 58,2 W/m²) birlikte değerlendirilir. PMV beklenen ortalama konfor oyu (−3 soğuk .. 0 nötr .. +3 sıcak), PPD memnun olmayanların tahmini yüzdesidir (PMV = 0 nötr durumda bile PPD ≈ %5; ±0,5 aralığında PPD ≤%10). Görsel iş zorlaştıkça görev alanı için gereken aydınlık genellikle artar. Değer, işin türüne göre TS EN 12464-1’den seçilir."],
          ["Isı Çarpması, Hipotermi, Siper Ayağı & Donma", "İç vücut sıcaklığı ve nörolojik durum", "Isı çarpmasında konfüzyon, nöbet, ataksi veya bilinç kaybı (acil yardım ve hızlı soğutma). Soğukta iç sıcaklık <35 °C hipotermi; ıslak-soğukta donma olmaksızın gelişen dolaşım hasarı siper ayağı (trench foot); lokal donmada (frostbite) yeniden donma riski yoksa 37–40 °C ılık su banyosunda kontrollü ısıtma yapılır, ovuşturulmaz."],
          ["Barotravma (Boyle), Dekompresyon (Henry) & Dalton Yasası", "Boyle Yasası (basınç × hacim) hava boşluklarında barotravmayı; Henry Yasası artan basınçta azot çözünürlüğü ve hızlı çıkışta kabarcık oluşumunu (vurgun); Dalton Yasası kısmi basınçları açıklar.", "Dekompresyon hastalığı (vurgun) yüzeye döndükten sonra eklem ağrısı, nörolojik bulgu veya geç disbarik osteonekroz yapabilir; kesin tedavisi rekompresyondur. Azot narkozu derinlikte başlar; yüksek oksijen kısmi basıncında O₂ toksisitesi gelişebilir."],
          ["Hasta Bina (SBS) vs. Bina İlişkili (BRI)", "İç ortam hava kalitesi ve mikrobiyoloji", "SBS: binadan çıkınca geçen non-spesifik yakınma; BRI: Lejyonella veya HP gibi özgül tanı"],
        ],
      },
      {
        title: "WBGT hesabında termometrelerin payı",
        headers: ["Çalışma ortamı", "Hesap", "Örnek"],
        rows: [
          ["Doğrudan güneş yükü yok", "0,7 × doğal yaş hazne + 0,3 × küre", "Yaş hazne 20 °C, küre 30 °C ise WBGT 23 °C."],
          ["Doğrudan güneş yükü var", "0,7 × doğal yaş hazne + 0,2 × küre + 0,1 × kuru termometre", "Yaş hazne 20 °C, küre 40 °C, kuru termometre 30 °C ise WBGT 25 °C."],
          ["Sonucun yorumu", "İş yükü, giysi, sıcağa alışma ve çalışma-dinlenme düzeni birlikte değerlendirilir.", "Aynı WBGT, ağır iş yapan ve kalın koruyucu giyen kişide daha fazla ısı yükü yaratabilir."],
        ],
      },
    ],
    callouts: [
      {
        kind: "clinical-case",
        title: "Dökümhane İşçisinde Isı Bitkinliği ve Isı Çarpması Ayrımı",
        body: "Yaz ayında yüksek fırın önünde çalışan bir döküm işçisi konfüzyon, anlamsız konuşma ve dengesizlik ile revire getiriliyor; rektal sıcaklığı 40,8 °C, nabzı 136/dk ve cildi sıcak-kuru bulunuyor. Santral sinir sistemi disfonksiyonu ve 40 °C üzerindeki hipertermi varlığı tabloyu ısı bitkinliğinden ayırarak yaşamı tehdit eden ısı çarpması (heat stroke) tanısını koydurur; derhâl aktif dış soğutma başlatılarak acil nakil sağlanır.",
      },
    ],
    goals: [
      { id: "M08-T32-G1", title: "Isı çarpması ile ısı bitkinliğini ve WBGT/ölçüm cihazlarını ayırt etmek" },
      { id: "M08-T32-G2", title: "Dekompresyon (vurgun), aydınlatma lüksü ve SBS vs. BRI farkını bilmek" },
    ],
  },
  {
    id: "M08-T33",
    chapterId: "ch-08",
    title: "İyonizan ve Non-İyonizan Radyasyon Güvenliği",
    subtitle: "20 mSv/yıl, tek yılda 50 mSv, NDK Çalışma Koşulu A/B (6 mSv), Denetimli/Gözetimli alan ve IR/UV",
    category: "saglik",
    readingMinutes: 6,
    examYield: "Çok Yüksek",
    summary:
      "Doz sorusunun cevabı önce kimin, hangi dokunun ve hangi sürenin sorulduğuna bağlıdır. Bir nükleer tıp çalışanının göz merceği için eşdeğer doz, tüm vücut için etkin doz ve hastanın kendi tıbbi ışınlanması ayrı değerlendirmelerdir.",
    paragraphs: [
      "Radyasyon, etkileştiği atomlardan elektron koparma enerjisine göre iyonizan ve non-iyonizan olarak ikiye ayrılır. İyonizan radyasyon X ve gama (γ) ışınları, kâğıtla durdurulsa da vücut içine alındığında ağır hasar veren alfa (α) parçacıkları, alüminyum veya pleksiglasla durdurulan beta (β) parçacıkları ile nötronları kapsar. Non-iyonizan radyasyon ise ultraviyole (UV — kaynakçıda akut fotokeratit ve cilt kanseri), görünür ışık, cam-döküm işçilerinde katarakt yapan kızılötesi (IR), mikrodalga, radyo frekansı ve lazer ışınlarıdır. Radyasyon bulunan alanlar sarı zemin üzerine siyah veya mor üç yapraklı yonca işaretiyle belirtilir.",
      "Kaynağın aktivitesi bekerel, dokunun soğurduğu doz gray, eşdeğer ve etkin doz sievert ile ifade edilir. Etkin doz, farklı organların duyarlılığını dikkate alan bir büyüklüktür. Göz merceği örneğinde ise dokunun eşdeğer dozu sorulur. Radyasyon Güvenliği Yönetmeliğinin onuncu maddesinde görevlinin göz merceği için yüz elli milisievert yazılıdır. Radyoloji ve nükleer tıp hizmetlerinde doz sınırını hangi metinden okuduğumuz önemlidir. On altı Aralık iki bin yirmi beş değişikliği, bu hizmetlere özgü yönetmeliklerdeki sayısal doz fıkralarını kaldırdı. Uygulanacak sınırlar için Nükleer Düzenleme Kurumunun düzenlemeleri esas alınır.",
      "Radyasyon Güvenliği Yönetmeliği’nin 20. maddesi çalışanın koşulunu sınıflandırır. Yıllık etkin dozun 6 milisievertin üzerine çıkma olasılığı varsa Çalışma Koşulu A söz konusudur. Göz merceği, cilt, el veya ayak için ilgili yıllık eşdeğer doz sınırının onda üçünü aşma olasılığı da A için yeterlidir. Çalışanın etkin dozu düşük görünse bile organ dozu önem taşıyabilir. Bu eşiklerin aşılması beklenmiyorsa Çalışma Koşulu B söz konusudur. Alan sınıfı ise mekânı tarif eder. Denetimli alanda ardışık beş yılın ortalama yıllık doz sınırının onda üçünün aşılması olasıdır. Gözetimli alanda yirmide biri aşılabilir ama onda üçünün aşılması beklenmez. Gözetimli alanda çevresel izlem yapılır. Çalışanın görevi, o alanda geçirdiği süre ve kişisel izlemi ayrıca değerlendirilir. Gebeliğin bildirilmesinden sonra genel radyasyon güvenliği hükümleriyle yapılan işe özgü sağlık mevzuatı birlikte okunur.",
      "Doku reaksiyonlarında bir eşik vardır. Eşik aşıldıktan sonra doz yükseldikçe eritem, katarakt veya benzeri hasarın şiddeti artar. Kısa sürede tüm vücudu tutan yüksek doz ışınlamada akut radyasyon sendromu görülebilir. CDC'nin sınıflamasında kemik iliği sendromunun tam tablosu genellikle 0,7 ile 10 Gy arasındadır. Gastrointestinal tablonun bazı belirtileri 6 Gy'de görülebilir, tam tablo genellikle 10 Gy'nin üzerinde beklenir. Kardiyovasküler ve merkezi sinir sistemi sendromunda belirtiler yaklaşık 20 Gy'de başlayabilir, tam tablo genellikle 50 Gy'nin üzerindedir. Bunlar yaklaşık klinik aralıklardır. Stokastik etkilerde dozla artan, kanser gibi bir etkinin ortaya çıkma olasılığıdır. Korunmada ALARA ilkesi uyarınca süre kısaltılır, mesafe artırılır ve uygun zırhlama kullanılır.",
    ],
    keyPoints: [
      "Radyasyon Güvenliği Yönetmeliği m.10’da görevlinin etkin dozu beş yılın ortalamasında yılda 20 mSv, bir yılda en çok 50 mSv, el, ayak ve cilt eşdeğer dozu yılda 500 mSv’dir. Toplum için esas etkin doz sınırı yılda 1 mSv’dir.",
      "16 Aralık 2025’ten sonra radyoloji ve nükleer tıp hizmetleri için geçerli doz sınırları NDK düzenlemelerinden belirlenir. Eski hizmet yönetmeliği fıkralarındaki değerlerle karşılaşırsan, sorunun tarihine ve adı verilen düzenlemeye bak.",
      "Çalışma Koşulu A, çalışanın yıllık etkin dozunun 6 mSv’i veya ilgili organ eşdeğer doz sınırının onda üçünü aşma olasılığına dayanır. Denetimli alan mekânı tarif eder. Emziren çalışan radyoaktif bulaş riski olan işte görevlendirilmez.",
      "SI dönüşümleri: 1 Gy = 100 rad, 1 Sv = 100 rem, 1 Ci = 3,7×10¹⁰ Bq; korunma felsefesi ALARA ve üç temel kural zaman, mesafe ve zırhlamadır.",
      "Deterministik etkilerin eşik dozu vardır (katarakt, eritem, ARS); radyasyondan korunmada stokastik etkilerin (kanser ve kalıtsal etki) olasılığının eşiksiz arttığı varsayılır; non-iyonizan IR katarakta, UV fotokeratite yol açar.",
    ],
    tables: [
      {
        title: "Doz sınırları ve 33109 sonrası hizmet kuralları",
        headers: ["Kime, neye bakıyoruz?", "Radyasyon Güvenliği Yönetmeliği", "Hizmete ilişkin ek kural"],
        rows: [
          ["Radyasyon görevlisinin etkin dozu", "M.10: Beş yılda ortalama 20 mSv/yıl. Bir yılda en çok 50 mSv.", "Radyoloji ve nükleer tıpta 33109 değişikliğiyle doz sınırı için NDK düzenlemelerine bakılır."],
          ["Görevlinin eşdeğer dozu", "M.10: Göz merceği 150 mSv/yıl. El, ayak ve cilt 500 mSv/yıl.", "2023 tarihli hizmet hükümlerinde göze ilişkin 20 mSv beş yıllık ortalama ile 50 mSv tek yıl sınırı vardı. Bu sayıları içeren fıkralar 16 Aralık 2025’te kaldırıldı."],
          ["16–18 yaş öğrenci ve stajyer", "M.10/c ve m.17: Yalnızca eğitim için, gözetimli alanda yıllık etkin doz 6 mSv, göz merceği 50 mSv, el, ayak ve cilt 150 mSv.", "Hizmet düzenlemeleri ve NDK şartları ayrıca incelenir. Yetişkin çalışan için verilen değerler doğrudan kullanılmaz."],
          ["Toplum", "M.10: Esas yıllık etkin doz 1 mSv. Göz merceği 15 mSv, cilt 50 mSv/yıl.", "Özel durumda tek yıl etkin doz 5 mSv olabilir. Beş yıllık ortalama yine yılda 1 mSv’yi geçemez."],
          ["Gebelik ve emzirme", "M.12: Fetüsün korunması için çalışma şartları düzenlenir. Toplum doz sınırları esastır.", "Radyoloji ve nükleer tıpta, gebelik şüphesi ve gebelikte radyasyon alanı dışında görev. Emzirmede radyoaktif kirlilik riski olan alanlarda çalışmama."],
          ["Çalışma Koşulu A’da kişisel izlem", "M.21–23: Kişisel dozimetre zorunlu. Tıbbi muayene işe başlamadan önce ve çalışırken yılda en az bir kez.", "Dozimetre yetkili kurumun belirlediği dönemlerde değerlendirilir."],
          ["Denetimli ve gözetimli alan (m.15–17)", "Denetimli: 5 yıllık ortalama yıllık doz sınırının 3/10’u aşılabilir. Gözetimli: 1/20’si aşılabilir, 3/10’u aşılması beklenmez.", "Denetimli alanda uyarı levhası gerekir. Gözetimli alanda çevresel radyasyon izlenir. 16–18 yaş öğrenci ve stajyer yalnızca gözetimli alanda eğitim görebilir."],
          ["Dozimetri ve kayıt", "Doz ve sağlık gözetimi ayrı kaydedilir. M.69’daki kayıtlar 30 yıl saklanır.", "Girişimsel radyoloji ve floroskopide kişisel dozimetreye el bileği veya yüzük dozimetresi eklenir. Kişisel sonuçlar NDK’nin merkezi sistemine gönderilir."],
          ["Non-iyonizan optik radyasyon, lazer, EMF & SI / ALARA", "Morötesi (UV): 100–400 nm · Görünür ışık: 400–700 nm (380–780 nm) · Kızılötesi (IR / enfraruj): 700 nm–1 mm. Lazer sınıfları: 1, 1M, 2, 2M, 3R, 3B ve 4 (3B/4 göz ve cilt hasarı ile yangın riski taşır). SI dönüşümleri: 1 Gy = 100 rad, 1 Sv = 100 rem, 1 Ci = 3,7×10¹⁰ Bq.", "UV kaynakçıda akut fotokeratit ve deri kanseri, kızılötesi (IR) cam ve döküm işçilerinde termal katarakt ve retina yanığı riskiyle ilişkilidir; düşük/radyo frekanslı elektromanyetik alanlar (ELF/RF/mikrodalga) doku ısınması ve kalp pili gibi aktif tıbbi implantlarda interferans yönünden değerlendirilir. Radyasyondan korunma felsefesi ALARA ve üç temel kural zaman, mesafe ve zırhlamadır."],
        ],
        caption: "Eşdeğer doz bir dokuya, etkin doz vücudun geneline ilişkin korunma büyüklüğüdür. Sayıyı kullanmadan önce kaynağın kapsamını ve tarihini kontrol et.",
      },
      {
        title: "Doz sınırı ile incelemeyi başlatan düzey",
        headers: ["Radyasyon Güvenliği Yönetmeliği", "Soruda amaç nedir?"],
        rows: [
          ["M.8 · Birincil, ikincil ve türetilmiş sınırlar", "Birincil sınır doğrudan doz büyüklüğüne ilişkindir. Doğrudan uygulamanın mümkün olmadığı durumda ikincil sınır, uygulamada ölçülebilen başka bir büyüklük üzerinden kontrol için türetilmiş sınır kullanılabilir."],
          ["M.8 · İzin verilen ve işletme sınırları", "İzin verilen sınır yetkili kurum, işletme sınırı ise ilgili üst sınırlara uymak koşuluyla lisans sahibi tarafından belirlenir. Genel bir yıllık doz sınırının altında daha sıkı bir işletme kuralı bulunabilir."],
          ["M.9 · Referans düzeyi", "Kayıt, inceleme veya müdahale başlatma amacı taşır. Bir inceleme düzeyinin aşılması ile çalışanın yasal yıllık doz sınırını aşması farklı sonuçlardır."],
        ],
      },
    ],
    callouts: [
      {
        kind: "exam-tip",
        title: "Radyoloji merkezinde göz dozu ve gebelik",
        body: "Radyoloji ve nükleer tıp hizmetlerinde doz sınırını Nükleer Düzenleme Kurumu belirler. Örneğin girişimsel radyolojide çalışan kişi, kişisel dozimetresinin yanında yüzük veya el bileği dozimetresi de taşır. Gebelik şüphesinde veya gebelikte iş, personelin radyasyon alanlarında çalışmayacağı şekilde düzenlenir. Emziren personelde radyoaktif kirlilik riski olan alanlar değerlendirilir.",
      },
    ],
    goals: [
      { id: "M08-T33-G1", title: "20 mSv, 50 mSv, 500 mSv ve 1 mSv radyasyon doz sınırlarını bilmek" },
      { id: "M08-T33-G2", title: "Deterministik/stokastik etki ve IR-katarakt/UV-fotokeratit eşleşmelerini ayırt etmek" },
    ],
  },
  {
    id: "M08-T33B",
    chapterId: "ch-08",
    title: "İş Hijyeni Ölçüm, Test ve Analiz Laboratuvarları Yönetmeliği",
    subtitle: "TS EN ISO/IEC 17025 akreditasyonu, Ön Yeterlik (1 yıl) ve Yeterlik Belgesi (4 yıl / 180 gün)",
    category: "mevzuat",
    readingMinutes: 5,
    examYield: "Yüksek",
    summary:
      "İş hijyeni ölçümleri yalnızca Bakanlıkça yetkilendirilmiş laboratuvarlarca yapılır; Ön Yeterlik Belgesi bir defaya mahsus 1 yıl, TS EN ISO/IEC 17025 akreditasyonlu Yeterlik Belgesi 4 yıl geçerlidir ve yenileme başvurusu bitimden en az 180 gün önce yapılır.",
    paragraphs: [
      "Bir iş hijyeni laboratuvarına ölçüm yaptırırken önce belgesini, sonra belgenin kapsadığı etmeni ve yöntemi kontrol ederiz. Ek birdeki parametrelerde yeterlik belgesi için ilgili yöntem veya numune alma işlemi Türk Akreditasyon Kurumu tarafından akredite edilir. Ek birdeki parametrelerle birlikte listenin dışındaki parametreleri de ölçen bir laboratuvarın bu ek parametrelerde ayrıca akreditasyon alması gerekmez. Yalnızca liste dışındaki parametrelere başvuran laboratuvar için ise en az birinde akreditasyon şarttır. Ön yeterlik belgesi söz konusu olduğunda akreditasyon yerine ilgili başvurunun yapılmış olması aranır.",
      "Laboratuvarların yetkilendirilmesinde iki aşamalı belge yapısı uygulanır. Ön Yeterlik Belgesi, henüz TS EN ISO/IEC 17025 akreditasyon sürecini tamamlamamış ancak TÜRKAK başvurusunu yapmış laboratuvarlara bir defaya mahsus olarak verilir ve 1 yıl süreyle geçerlidir; bu belgenin süresi uzatılamaz, yenilenemez ve kapsamı genişletilemez, 1 yıl sonunda yeterlik belgesi alınamazsa iptal edilir. Akreditasyon koşulunu sağlayan laboratuvarlara verilen asıl yetki belgesi ise Yeterlik Belgesidir ve 4 yıl süreyle geçerlidir. Yeterlik belgesini yenilemek isteyen laboratuvarların, belge süresinin bitiminden en az 180 gün önce İSG-KATİP üzerinden İSGÜM'e başvurması zorunludur ve başvurular en geç 180 gün içinde sonuçlandırılır.",
      "Bir çalışma alanındaki sabit cihaz tezgâh çevresindeki dağılımı ve havalandırmanın etkisini gösterir. Kişisel maruziyeti anlamak için kimyasal örnekleyici çalışanın solunum bölgesine yerleştirilir. Kullanılan yöntem, örnek süresi ve örnek sayısı, çalışanın o işi yaparken maruz kaldığı düzeyi temsil etmelidir. Kimyasal etmenlerde uzun süreli referans sekiz saat, kısa süreli referans kural olarak on beş dakikadır. Bir örnek mutlaka sekiz saat sürmek zorunda değildir. Uygun örneklerden bu referans süre için zaman ağırlıklı ortalama hesaplanabilir.",
      "Ölçüm raporunu laboratuvar hazırlar. Sonucu önce mevzuat sınırıyla, bu sınır yoksa ulusal ya da uluslararası sınır değerle karşılaştırıp ek önleme işveren karar verir. Bu kararda varsa kurulun, yoksa hekim ile uzmanın yazılı görüşü alınır. İşin ya da ortamın değişmesi, önlemin etkinliğinin ölçülmesi, müfettişin istemi ve hekim ya da uzmanın gerekli görmesi ölçümü yineleme nedenleridir. Örneğin kaynak dumanında kirleticiyi çalışanın solunum bölgesine ulaşmadan kaynağında yakalamak için yerel emiş kullanılır. Alan ölçümü, emiş sisteminin çalışmayı nasıl etkilediğini gösterir.",
    ],
    keyPoints: [
      "32086 sayılı Yönetmelik m.8 uyarınca Ek-1 için yöntem ve/veya numune alma akreditasyonu gerekir. Yalnız Ek-1 dışında faaliyet gösteren bir laboratuvarda başvurulan parametrelerden en az biri için akreditasyon gerekir.",
      "Ön Yeterlik Belgesi bir defaya mahsus 1 yıl geçerlidir (uzatılamaz ve genişletilemez); Yeterlik Belgesi 4 yıl geçerlidir (yenileme başvurusu bitimden ≥180 gün önce, sonuçlandırma ≤180 gün).",
      "Laboratuvar koşulları temsil eden kişisel ölçüm yapar. Ortam ölçümü, kişisel maruziyet sınırıyla karşılaştırılmaz. Sonucu ve gerekli önlemleri işveren m.6’ya göre değerlendirir.",
      "Toksik toz, duman ve kanserojen buharların kontrolünde genel seyreltme havalandırması yerine lokal egzoz havalandırması seçilir; hava değişim katsayısı, yakalama hızı ve temiz besleme (makyaj) havası birlikte tasarlanır.",
    ],
    tables: [
      {
        title: "İş hijyeni ölçümünün planı, yetkisi ve kaydı",
        headers: ["Durum", "Kural ve ayırıcı ayrıntı"],
        rows: [
          ["m.2 ve m.7 · Kapsam ve istisnalar", "Yetkili laboratuvar işyerinde ortam ve kişisel maruziyet ölçer. Sağlık gözetimi için çalışanlardan alınan biyolojik örneklerin tıbbi tahlili bu yönetmeliğin dışında kalır. TENMAK ve NDK istisnası kendi mevzuatlarına giren ölçümleri kapsar. 6102 sayılı Türk Ticaret Kanunu kapsamındaki işyerlerinin kendi işyerine ve çalışanlarına yönelik iç kontrol faaliyetleri de m.2’de kapsam dışında tutulur. İSGÜM laboratuvarları için yetkilendirme istisnası vardır. Raporda Bakanlığın logosu kullanılmaz."],
          ["m.9–11 · Yapı ve kadro", "Tam zamanlı en az 3 kişi: laboratuvar yöneticisi, kalite yöneticisi ve ölçüm/numune alma veya analiz personeli. Personel tam zamanlı çalışır. Tam süreli görevlendirilenler başka bir işyerinde görev alamaz (m.11/2). Yöneticiler için en az 4 yıllık lisans ve m.4/1-h,m’deki mezuniyet veya denklik şartı aranır. Asgari kadrodan ayrılanın yerine 30 günde görevlendirme yapılır. Ofis en az 15 m². Analiz yapan birimde numune kabul alanı ve tartım yapılıyorsa tartım odası ayrı ayrı en az 5 m². Enstrümantal analiz cihazı başına en az 5 m², kimyasal varsa ayrı depo en az 6 m²."],
          ["m.8, 13 ve 22 · Kalite ve eğitim", "Her parametre için en çok 4 yılda bir yeterlilik deneyi ve/veya laboratuvarlar arası karşılaştırmada olumlu sonuç alınır. Belge yenileme bu süreyi sıfırlamaz. Ölçüm ve numune alma personelinin ilgili eğitimine en az %80 devam, sınavında en az 70 puan ve 4 yıllık sertifika gerekir. İlk sınavda başarısız olan katılımcıya ikinci hak verilir. Yenileme sınavındaki başarısızlıkta da ikinci hak vardır (m.13/3–4)."],
          ["m.14–20 · Ölçümden rapora & örnekleme donanımı", "Ön inceleme, temsil edici örnekleme, numune kodu, uygun saklama ve taşıma, izlenebilir kalibrasyon, yöntem ve belirsizliği gösteren rapor. Kişisel maruziyette çalışanın solunum bölgesine takılan kişisel örnekleme pompası, solunabilir toz ayrımı için siklon (cyclone) başlık ve gaz/buharlarda pasif (difüzif) örnekleyiciler kullanılır. Yalnız numune alma yetkisi olan birim, aynı parametrede yetkili bir laboratuvar veya İSGÜM’le sözleşme yapabilir ve analiz raporunu kendi raporuna ekler."],
          ["Ölçümden önce · m.36", "Yapılacak ölçüm, test ve analiz en az 3 gün önce İSG-KATİP’te bildirilir. Laboratuvarın yapısını veya niteliğini etkileyen değişiklik en az 30 gün önce, karşılaştırma testi veya yeterlilik deneyine katılım en az 10 gün önce bildirilir."],
          ["Olaydan veya rapordan sonra · m.36", "TÜRKAK kaynaklı kapsam dışı bırakma, askı ya da iptal ve gerekçesi 15 gün içinde bildirilir. Üst yönetim, personel, görevlendirildiği metot/parametre, cihaz değişikliği ve revize metot validasyonu için süre 30 gündür. Ölçüm raporunun yayımı ve yeterlilik sonucunun açıklanmasından sonraki bildirim süreleri ayrı ayrı 10 gündür."],
          ["Kayıt ve yaptırım · m.5, 30–35", "Özel süre belirtilmediyse işveren ve laboratuvar kayıtları en az 10 yıl saklar. Toplam 300 ihtar puanı belgeyi 6 ay askıya aldırır. Ölçüm yapmadan rapor düzenlemek iptal nedenidir. Yetki belgesiz faaliyette yetki ve sertifika başvuruları 10 yıl işleme alınmaz. Sistematik hatanın giderilmesi ve geriye dönük raporların düzeltilmesi için m.32’de 6 ay öngörülür."],
          ["m.22, 24–25 ve 30 · Belge ve denetim", "Ön yeterlik 1 yıl, yeterlik 4 yıl. İlk başvuru en çok 180 günde tamamlanır. Yeterliği yenilemek için bitimden en az 180 gün önce başvuru yapılır. Laboratuvar en az 2 yılda bir haberli veya habersiz denetlenir. Haberli denetim en az 10 gün önceden bildirilir."],
        ],
        caption: "Yetkilendirme, akreditasyon, yeterlilik deneyi ve ölçüm raporunun uygunluk değerlendirmesi farklı işlemlerdir.",
      },
      {
        title: "İş Hijyeni Laboratuvarı Belge Süreleri ve Akreditasyon",
        headers: ["Belge veya Kavram", "Yasal Süre veya Standart", "Uygulama Esası"],
        rows: [
          ["Akreditasyon Standardı", "TS EN ISO/IEC 17025", "TÜRKAK tarafından akredite edilir"],
          ["Ön Yeterlik Belgesi", "1 yıl", "Bir defaya mahsus verilir; yenilenemez ve genişletilemez"],
          ["Yeterlik Belgesi", "4 yıl", "Asıl çalışma ve ölçüm yetki belgesidir"],
          ["Yenileme Başvuru Süresi", "En az 180 gün önce", "Yeterlik belgesi süresi dolmadan İSGGM/İSGÜM'e başvurulur"],
        ],
      },
    ],
    callouts: [
      {
        kind: "exam-tip",
        title: "Yasal TWA Karşılaştırmasında Hangi Ölçüm Esas Alınır?",
        body: "Atölye duvarındaki sabit ölçüm, ortam havası hakkında bilgi verir. Çalışanın maruziyetini zaman ağırlıklı sınır değerle karşılaştırmak için kişisel örneğe bakarız. Yönetmelikte solunum bölgesinin merkezi iki kulağı birleştiren çizginin orta noktasıdır. Yarıçapı otuz santimetre olan kürenin, başın önünde kalan yarısı örnekleme bölgesini tanımlar.",
      },
    ],
    goals: [
      { id: "M08-T33B-G1", title: "ISO/IEC 17025, Ön Yeterlik (1 yıl), Yeterlik (4 yıl) ve 180 gün kuralını bilmek" },
      { id: "M08-T33B-G2", title: "Kişisel maruziyet ölçümü ile ortam ölçümü arasındaki farkı açıklamak" },
    ],
  },
];
