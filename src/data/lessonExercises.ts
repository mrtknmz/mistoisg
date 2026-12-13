interface LessonExercise {
  title: string;
  question: string;
  answer: string;
}

export const LESSON_EXERCISES: Record<string, LessonExercise> = {
  "M01-T01": {
    title: "İtfaiye istasyonunda iki görev",
    question: "Bir itfaiyeci sabah istasyonun atölyesinde aracın bakımını yapıyor. Öğleden sonra bir binadaki yangına müdahale ediyor. 6331 sayılı Kanun’un acil durum istisnası her iki faaliyeti de kapsar mı?",
    answer: "İstisna, afet ve acil durum birimlerinin müdahale faaliyeti içindir. Atölyedeki bakım sırasında çalışan Kanun kapsamındadır. Aynı kişiye ve kuruma ait iki çalışmanın farklı sonuç vermesi, önce yapılan faaliyeti belirlemek gerektiğini gösterir.",
  },
  "M01-T02": {
    title: "Gürültü kaynağında hangi değişiklik işe yarar?",
    question: "Metal parçalar yüksekten bir hazneye düşerken gürültü çıkarıyor. Usta kulaklık dağıtılmasını, bakım ekibi ise düşme yüksekliğinin azaltılıp haznenin sönümleyici malzemeyle kaplanmasını öneriyor. İkinci önerinin üstünlüğü nedir?",
    answer: "Düşme yüksekliğini azaltmak ve darbeyi sönümlemek sesi oluştuğu yerde azaltır. Çevredeki diğer çalışanlar da yararlanır. Önce ölçümle sorunun büyüklüğü belirlenir, değişiklikten sonra ölçüm tekrarlanır. Kalan risk için gerekli kişisel koruma ayrıca sağlanır.",
  },
  "M01-T03": {
    title: "Tehlikeyi gören çalışan hangi kararı bekler?",
    question: "Bir depoda istif devrilmek üzere. Çalışan, ciddi ve yakın tehlikenin önlenemeyeceğini görüyor. Önce kurulun toplanmasını beklemesi gerekir mi?",
    answer: "Çalışan bu durumda tehlikeli bölgeyi terk edip belirlenmiş güvenli yere gidebilir. Bu davranışı nedeniyle hakları kısıtlanamaz. Tehlike ciddi ve yakın olsa da önlenebilecek durumdaysa m.13’ün olağan başvuru yolu kurul, kurul bulunmayan işyerinde işverendir. İşyerinin idari kararla durdurulması m.25’teki ayrı işlemdir.",
  },
  "M01-T04": {
    title: "Kurulun kuruluşunda iki koşul",
    question: "Aynı işverene ait 55 çalışanlı bir işyerinde iş dört ay sürecek. Çalışan sayısı tek başına İSG kurulu kurmayı gerektirir mi?",
    answer: "6331 m.22’de en az elli çalışan koşuluna, altı aydan fazla süren sürekli iş koşulu eşlik eder. Dört aylık bu örnekte yalnız sayıya bakarak kurul zorunluluğu çıkarılamaz. Çalışan temsilcisi seçilmesi ve çalışanların İSG konularında görüşünün alınması kendi hükümlerine göre değerlendirilir.",
  },
  "M01-T05": {
    title: "İlk vardiya ile temel eğitimin takvimi",
    question: "Yeni çalışan ilk kez bugün işbaşı yapacak. Temel eğitim için önümüzdeki aya gün verildi. Bugünkü işe başlama eğitimi nasıl ele alınır?",
    answer: "İşe özgü tehlikeler ve alınacak tedbirler fiilen çalışmaya başlamadan önce, yüz yüze ve uygulamalı olarak anlatılır. Bu eğitim en az iki saattir. Temel eğitimin ayrıca, işe başladıktan sonra en geç üç ay içinde tamamlanması gerekir. Bugün verilen iki saati temel eğitim süresinden düşmek hesabı bozar.",
  },
  "M02-T06": {
    title: "Önce tam süreli görevlendirme, sonra kalan çalışanlar",
    question: "Tehlikeli sınıfta 1.080 çalışanı olan tek işyerinde işyeri hekiminin çalışma süresi nasıl planlanır? Çalışanların hiçbiri çırak ya da stajyer değil.",
    answer: "İlk 1.000 çalışan için tam süreli bir işyeri hekimi gerekir. Kalan 80 kişi için çalışan başına ayda 10 dakika hesaplanır. Bu da 800 dakika, yani ayda 13 saat 20 dakika ek hekim hizmetidir. Bütün çalışanları yalnız dakika üzerinden hesaplamak tam süreli görevlendirme şartını gözden kaçırır.",
  },
  "M02-T07": {
    title: "Uygunluk kararında işverene gidecek bilgi",
    question: "İşveren, yüksekte çalışması geçici olarak sınırlandırılan çalışanın bütün tetkiklerini istiyor. Hangi bilgi çalışma düzenini güvenli biçimde kurmasına yeter?",
    answer: "Hekim, çalışanın hangi görevleri hangi koşullarda yapabileceğini, kısıtlamanın süresini ve yeniden değerlendirme zamanını bildirir. Tanı ve tetkikler kişisel sağlık dosyasında gizli tutulur. Ekip düzeyinde maruziyet sorunu varsa işverene ayrıca kişileri tanımlamayan sonuçlar ve önerilen önlemler iletilir.",
  },
  "M02-T08": {
    title: "Deftere yazılan önerinin izlenmesi",
    question: "Hekim ve iş güvenliği uzmanı, boya bölümünde havalandırmanın çalışmadığını saptıyor. Bulguyu kaydetmek ve tedbirin işe yaradığını göstermek için hangi bilgileri birbirine bağlarlar?",
    answer: "Tespit edilen bölüm, iş, belirti veya ölçüm ve önerilen önlem tarihleriyle kaydedilir. Onaylı deftere yazılan tespit ve öneriler işverene tebliğ edilmiş sayılır. Sonraki saha ziyaretinde onarımın yapılıp yapılmadığı, kaynağın gerçekten kontrol altına alınıp alınmadığı ve gerekiyorsa yeni ölçüm izlenir.",
  },
  "M02-T09": {
    title: "Mesleki rehabilitasyon ve kademeli işe dönüş",
    question: "Omuz yaralanması tedavi edilen depo çalışanı günlük yaşamında rahat, ancak baş üstündeki rafa tekrar tekrar uzanmakta zorlanıyor. İşe dönüş değerlendirmesi nasıl kurulabilir?",
    answer: "Çalışanın yapabildiği hareketler, her kaldırmanın ağırlığı ve tekrarıyla birlikte değerlendirilir. Rafların indirilmesi, geçici görev değişikliği veya yardımcı ekipman seçeneği çalışanla görüşülür. Uygunluk kararı, geçerli olduğu koşullar ve kontrol zamanı kaydedilir. Kontrolde işin nasıl gittiği ve kısıtlamanın sürüp sürmeyeceği yeniden ele alınır.",
  },
  "M02-T09B": {
    title: "Spirometride düşük FVC neyi gösterir?",
    question: "FEV₁/FVC oranı korunmuş, FVC düşük. Tek ölçümle restriktif akciğer hastalığı tanısı konabilir mi?",
    answer: "Önce manevranın kalitesi ve yeterli ekspirasyon değerlendirilir. Düşük FVC, restriksiyonu düşündürebilir ama eksik üfleme veya hava hapsinde de görülebilir. Restriktif ventilatuvar bozukluğu doğrulamak için total akciğer kapasitesinin alt normal sınırın altında olduğu gösterilir. Sonuç yaş, boy ve uygun referans değerleriyle yorumlanır.",
  },
  "M03-T10": {
    title: "Ara dinlenmesi ve fiilî çalışma süresi",
    question: "Bir yetişkin 08.00–17.00 arasında işyerinde ve gün içinde bir saatini ara dinlenmesi olarak serbestçe kullanıyor. Fiilî çalışma ve gereken asgari ara dinlenmesi nedir?",
    answer: "İşyerinde geçen dokuz saatin bir saati ara dinlenmesidir. Fiilî çalışma sekiz saattir. Günlük çalışma yedi buçuk saati aştığı için 4857 m.68 uyarınca en az bir saat ara dinlenmesi gerekir. Yorgunluk değerlendirmesinde iş yükü ve molanın gerçekten kullanılabilir olması da önem taşır.",
  },
  "M03-T10B": {
    title: "Kısa vardiyadan sonra ikinci işe geçiş",
    question: "Sağlık kuralları bakımından günlük çalışma süresi kısıtlanmış bir işte çalışan kişi, o iş için belirlenen azami süreyi dolduruyor. Aynı işveren günün kalanında başka bir görev verebilir mi?",
    answer: "Yönetmelik kapsamındaki işlerde ilgili azami süreyi dolduran çalışan o gün başka bir işte çalıştırılamaz. Bu işlerde fazla çalışma da yaptırılamaz. Hesapta önce yürütülen işin yönetmelikteki tanımı bulunur. Genel haftalık çalışma süresinden kalan saatler bu günlük sınırı genişletmez.",
  },
  "M03-T11": {
    title: "Bireysel sözleşme ve toplu iş sözleşmesi",
    question: "Yeni işe başlayan çalışanın bireysel sözleşmesine dört aylık deneme süresi yazılmış. İşyerinde bu süreyi uzatan bir toplu iş sözleşmesi yok. Dört ayın tamamı deneme süresi olur mu?",
    answer: "4857 m.15’e göre tarafların koyabileceği deneme süresi en çok iki aydır. Dört aya kadar uzatma toplu iş sözleşmesiyle mümkündür. Deneme süresi içinde taraflar bildirim süresi ve tazminat yükümlülüğü olmadan sözleşmeyi feshedebilir. Çalışılan günlerin ücreti ve diğer haklar saklıdır.",
  },
  "M03-T12": {
    title: "Servisteki kaza ile kendi aracıyla yolculuk",
    question: "Sigortalı, işverenin sağladığı araçla işe giderken bir kazada yaralanıyor. Aynı güzergâhı kendi aracıyla, bir görevlendirme olmadan gitseydi değerlendirme nasıl değişirdi?",
    answer: "5510 m.13, işverence sağlanan taşıtla işin yapıldığı yere gidiş geliş sırasında meydana gelen olayı kapsar. Kendi aracıyla sıradan işe gidişte yalnızca güzergâhın aynı olması bu bendi karşılamaz. İşverenin ayrıca bir görev verip vermediği gibi diğer kanuni hâller somut olayda ayrıca araştırılır.",
  },
  "M03-T13": {
    title: "Sözleşme ile tavsiye kararı nasıl okunur?",
    question: "Bir kaynak ILO’nun 161 sayılı Sözleşmesine, diğeri 171 sayılı Tavsiye Kararına dayanıyor. İki metin işyeri hekiminin önünde aynı hukuki işlevi mi görür?",
    answer: "161 sayılı Sözleşme iş sağlığı hizmetlerini düzenler ve Türkiye tarafından onaylanmıştır. 171 sayılı Tavsiye Kararı bu hizmetlerin uygulanmasına rehberlik eder. Bir soruda ulusal yükümlülük aranıyorsa önce sözleşmenin onay durumu, ardından ilgili iç hukuk hükmü belirlenir. ILO’nun NORMLEX kaydı onay durumunu gösterir.",
  },
  "M03-T13B": {
    title: "Bir hukuk sorusunda hangi metne dönülür?",
    question: "Bir eğitim notu Meclisin bir yasama yılını bütünüyle tatilde geçirebileceğini yazıyor. Bir diğeri, kurum içi yönergenin kanundaki iş güvenliği yükümlülüğünü kaldırabileceğini ileri sürüyor. Bu iki iddia nasıl sınanır?",
    answer: "İlk sorunun kaynağı Anayasa’nın 93. maddesidir. Meclis her yıl ekim ayının ilk günü kendiliğinden toplanır ve bir yasama yılında en çok üç ay tatil yapabilir. İkinci iddiada normun düzeyine bakılır. Kurum içi yönerge bir işin nasıl yürütüleceğini düzenleyebilir. Kanunla tanınan korumayı daraltamaz.",
  },
  "M04-T14": {
    title: "İş unvanından maruziyet öyküsüne",
    question: "Emekli bir çalışan nefes darlığıyla başvuruyor. Dosyasında yalnızca “bakım personeli” yazıyor. Geçmiş işi ile bugünkü bulgu arasında bağ kurabilmek için hangi boşluklar doldurulur?",
    answer: "Her işyerinde hangi yıllarda bulunduğu, işi bizzat nasıl yaptığı, yakınındaki işlemler, kullandığı malzemeler ve havalandırma sorulur. Belirtilerin başlangıcı, işi bırakınca değişimi ve benzer işi yapanlardaki yakınmalar zaman çizgisine eklenir. Eski ölçümler ve sağlık kayıtları bu öyküyü sınamaya yardım eder. Tek başına unvan, maruziyetin niteliğini veya dozunu göstermez.",
  },
  "M04-T15": {
    title: "Aynı iş kolunda farklı meslek hastalığı grupları",
    question: "Bir taş ocağında bir çalışana silikozis, başka bir çalışana gürültüye bağlı işitme kaybı tanısı kondu. Ek-2’de ikisi hangi gruplarda aranır?",
    answer: "Silikozis pnömokonyozlar ve diğer mesleki solunum sistemi hastalıklarını içeren C grubunda, gürültüye bağlı işitme kaybı fizik etkenlerle olan meslek hastalıklarını içeren E grubunda aranır. İşyerinin aynı olması grubu belirlemez. Hastalık ve ilişkili etken, sonra da ilgili satırın maruziyet ve yükümlülük koşulları incelenir.",
  },
  "M04-T16": {
    title: "Kanserojenlik sınıfı ile bireysel risk",
    question: "İki etkenin de IARC Grup 1’de yer alması, bu etkenlerle bir vardiya çalışan iki kişinin kanser riskinin eşit olduğunu gösterir mi?",
    answer: "Grup 1, etkenin insanlarda kansere neden olabildiğine ilişkin kanıtı ifade eder. Kişisel risk için hangi yolla, ne düzeyde, ne kadar süreyle maruz kalındığı gerekir. İş öyküsü ve ortam ölçümleri bu yüzden önemlidir. Aynı kanıt sınıfı bir maruziyet sınırı veya eşit risk derecesi vermez.",
  },
  "M04-T17": {
    title: "Eldiveni çıkarınca geçen yakınma",
    question: "Bir çalışan eldiven giydiğinde dakikalar içinde kabarıklık ve kaşıntı tarif ediyor. Bir başkasında iki gün sonra el sırtında egzama gelişiyor. Sorgulamada ve test seçiminde ne değişir?",
    answer: "Hızlı başlayan ürtiker doğal lateks proteinlerine karşı ani tip duyarlılığı düşündürür. Gecikmiş egzamada kauçuk katkı maddelerine alerjik kontakt dermatit veya irritasyon düşünülür. Görev, eldiven içeriği ve ıslak çalışma sorgulanır. Gecikmiş alerjide uzman değerlendirmesiyle yama testi, ani tip alerjide uygun alerji incelemesi seçilir.",
  },
  "M04-T17B": {
    title: "Aynı morarmada iki farklı ölçüm",
    question: "Boyahanede çalışan bir kişide morarma ve baş ağrısı var. Parmak oksimetresi yüzde 85 civarında kalırken kan gazında oksijen basıncı beklenenden yüksek. İki bulgu bir arada olabilir mi?",
    answer: "Evet. Oksijenin kanda çözünmüş kısmını yansıtan basınç, hemoglobinin oksijen taşıma kapasitesini tek başına göstermez. Maruziyet öyküsü methemoglobinemiyi düşündürüyorsa kan ko-oksimetrisiyle hemoglobin türleri ölçülür. Sonucun yorumuna kadar maruziyet sonlandırılır, acil yardım ve oksijen desteği geciktirilmez.",
  },
  "M05-T18": {
    title: "Grafide 0/1 ile 1/0 arasında hangi karar değişir?",
    question: "İki çalışanın filmleri teknik olarak yeterli. Nihai değerlendirmeler birinde 0/1, diğerinde 1/0. Bu kodlarda eğik çizgi bir kesir midir?",
    answer: "İlk sayı seçilen ana kategoriyi, ikincisi ciddi olarak düşünülen komşu kategoriyi gösterir. 0/1 kategori 0’dadır ve aralıklı muayene sürer. 1/0 kategori 1’dedir ve mevzuattaki sevk süreci başlar. Her iki çalışanın da belirtileri ve çalışma öyküsü klinik açıdan ayrıca ele alınır.",
  },
  "M05-T19": {
    title: "Taş kesmeyi bırakan çalışanın izlemi",
    question: "Yıllarca kuru taş kesen çalışan daha az tozlu bir göreve geçmiş. Öksürüğü sürüyor. Görev değişikliğini izlem açısından nasıl yorumlarsınız?",
    answer: "Maruziyetin kesilmesi yeni dozu azaltır. Önceki yüksek silika maruziyetinin sonuçları daha sonra da ortaya çıkabilir veya ilerleyebilir. İş geçmişi, önceki grafiler, solunum fonksiyonu ve tüberküloz olasılığı birlikte değerlendirilir. Aynı işi yapanlarda risk sürüyorsa işyerinde toz kontrolünün etkinliği ayrıca gözden geçirilir.",
  },
  "M05-T20": {
    title: "Plevral plak görülen eski yalıtım çalışanı",
    question: "Yıllar önce yalıtım işinde çalışmış bir kişinin grafisinde iki taraflı plevral plak var. Bu bulgu tek başına asbestozis ya da mezotelyoma tanısı koydurur mu?",
    answer: "Plevral plak geçmiş asbest maruziyetini destekler. Asbestozis akciğer dokusundaki fibrozistir. Mezotelyoma ise plevra veya başka seröz yüzeylerden gelişebilen bir tümördür. Yeni tek taraflı plevral sıvı, ağrı veya ilerleyici nefes darlığı gelişirse bu bulgular kendi nedenleri yönünden araştırılır.",
  },
  "M05-T21": {
    title: "İzin günlerinde soluk alıp vermek kolaylaşıyorsa",
    question: "Boyacı cuma günleri hırıltısının arttığını, uzunca bir izinden sonra rahatladığını söylüyor. Poliklinikte bugün yapılan spirometri normal. İşle ilişkiyi değerlendirmek için hangi kayıt işe yarar?",
    answer: "İş ve izin günlerinde aynı cihazla seri tepe akım hızı (PEF) ölçülür. Çalışma günlerinde vardiya öncesi, sırasında ve sonrasında, ayrıca yatarken ölçüm yapılabilir. İzin günlerinde de gün içine yayılan ölçümler kaydedilir. Görevler, belirtiler ve ilaç saatleri birlikte yazılır. Tek normal ölçüm astımı dışlamaz. Güvenlik ve tedavi önceliklidir.",
  },
  "M06-T22": {
    title: "Sekiz saatlik ortalama kısa süreli tepeyi gizler mi?",
    question: "Çalışanın sekiz saatlik kişisel maruziyet ortalaması sınırın altında. Kap açma sırasında kısa süreli göz ve boğaz yakınması var. Bu ölçüm tek başına yeterli mi?",
    answer: "Sekiz saatlik ortalama vardiyanın bütününü anlatır ve kısa bir yükselmeyi seyreltebilir. Madde için kısa süreli sınır tanımlanmışsa o zaman penceresine uygun kişisel ölçüm planlanır. Deriden emilim olasılığı da değerlendirilir. İdrar ya da kan belirteci seçilecekse örnek alma zamanı maddeye ve belirtece göre belirlenir.",
  },
  "M06-T23": {
    title: "Kan kurşunu ile ortam ölçümü neden farklı konuşur?",
    question: "Akü geri dönüşümünde çalışanın kan kurşunu önceki ölçümden yüksek, o gün yapılan ortam ölçümü ise düşük. Bu sonuçlar nasıl birlikte okunur?",
    answer: "Havadaki ölçüm belirli bir iş ve zaman dilimini yansıtır. Kan kurşunu ise önceki maruziyetleri ve vücuttaki kurşun depolarının katkısını da yansıtabilir. El-ağız yoluyla alım, iş giysileri, temizlik ve örnek alma koşulları incelenir. Tek bir hava sonucuna bakarak biyolojik bulguyu göz ardı etmek doğru olmaz.",
  },
  "M06-T24": {
    title: "Kadmiyumda erken böbrek bulgusu",
    question: "Bir pil üretim çalışanında idrarda düşük molekül ağırlıklı proteinler artmış, serum kreatinini henüz normal. Hangi böbrek bölümüne ve hangi maruziyete odaklanılır?",
    answer: "Kadmiyum maruziyetinde proksimal tübülün küçük proteinleri geri emmesi bozulabilir. İdrar β₂-mikroglobulini bu etkilenme yönünde bir ipucudur. Maruziyet öyküsü ve uygun biyolojik ölçümlerle birlikte değerlendirilir. Tek başına bu belirteç kadmiyuma özgü değildir.",
  },
  "M06-T25": {
    title: "Toplam idrar arseniği yüksek çıktığında",
    question: "İzabe işçisinin toplam idrar arseniği yüksek. Çalışan önceki akşam deniz ürünü yemiş. Bu bilgi izlem kararını nasıl değiştirir?",
    answer: "Deniz ürünlerindeki bazı organik arsenik biçimleri toplam sonucu yükseltebilir. Ölçülen türler, örnekleme zamanı ve iş öyküsü gözden geçirilir. İnorganik arsenik ve ilgili metabolitlerin ayrımı yorumda daha değerlidir. Sarılık ve koyu idrarla seyreden akut arsin gazı maruziyeti ise ayrı, acil bir klinik tablodur.",
  },
  "M06-T25B": {
    title: "Tanı adından işe uygunluk kararı çıkar mı?",
    question: "Aynı kronik hastalık tanısı olan iki çalışandan biri büroda, diğeri hareketli makinelerle çalışıyor. Hekim ikisine otomatik olarak aynı kısıtlamayı yazabilir mi?",
    answer: "Karar verilirken görevin gerektirdiği dikkat ve hareketler, belirtilerin kontrolü, kullanılan ilaçların etkisi ve olası bir ani işlev kaybının sonucu değerlendirilir. Önce görevi güvenle sürdürmeyi sağlayacak uyarlamalar incelenir. Gerekli kısıtlama işle ilişkili, ölçülü ve yeniden değerlendirme zamanı belli olacak şekilde yazılır.",
  },
  "M06-T25C": {
    title: "Aynı hastanede üç farklı gözetim planı",
    question: "Endoskopi biriminde çalışan bir hemşire, sitotoksik ilaç hazırlayan eczacı ve hasta taşıyan personel için tek bir tetkik paneli yeterli olur mu?",
    answer: "Endoskopide dezenfektanla ilişkili solunum ve deri yakınmaları, ilaç hazırlamada kapalı sistemin çalışması ve dökülme öyküsü, hasta transferinde ise kaldırma koşulları ve kas-iskelet yakınmaları araştırılır. Her biri için işin nasıl yapıldığı izlenir. Tetkik seçimi, maruz kalınan etken ve testin sağlayacağı bilgiyle gerekçelendirilir.",
  },
  "M07-T26": {
    title: "Boya atölyesinde iki maruziyet",
    question: "Solvent kullanan çalışanların odyogramında eşik kayması var. Gürültü ölçümü sınır değerin altında. Hangi bilgi çalışma ortamının değerlendirilmesini değiştirir?",
    answer: "Toluene, stirene veya başka ototoksik maddelere eş zamanlı maruziyet işitme riskini artırabilir. Ürünlerin güvenlik bilgi formları, görev bazındaki maruziyet, önceki odyogramlar ve iş dışı etkenler birlikte incelenir. Gürültüyü azaltmak ve solventi ikame etmek gibi kaynağa yönelik önlemler değerlendirilir.",
  },
  "M07-T27": {
    title: "Ayakkabı atölyesinde ayaklardan başlayan uyuşma",
    question: "Yapıştırıcılarla çalışan kişide haftalar içinde iki ayakta uyuşma ve güçsüzlük başlamış. n-Hekzan ile ilişkiyi araştırırken hangi bilgileri bir araya getirirsiniz?",
    answer: "İki taraflı, uçlardan başlayan duyu ve motor kayıp periferik nöropatiyi düşündürür. Kullanılan ürün, iş süresi, havalandırma ve aynı işi yapanların yakınmaları sorulur. İdrarda 2,5-hekzandion uygun zamanda maruziyet göstergesi olarak kullanılabilir. Bu metabolit başka çözücülerle de ilişkili olduğundan tek başına etkenin kimliğini kesinleştirmez.",
  },
  "M07-T28": {
    title: "Motor dumanında parmak oksimetresi",
    question: "Kapalı bir alanda motor çalıştıktan sonra iki kişi baş ağrısı ve bulantıyla çıkıyor. Birinin parmak oksimetresi yüzde 98. Bu değer karbon monoksit maruziyetini dışlar mı?",
    answer: "Standart parmak oksimetresi karboksihemoglobini güvenilir biçimde ayıramaz. Ortak maruziyet öyküsü önemlidir. Alan güvenliği sağlanır, 112 çağrılır ve oksijen desteği geciktirilmez. Kan ko-oksimetrisi sonuçla birlikte değerlendirilir. Temiz havada veya oksijen altında geçirilen süre ölçülen karboksihemoglobini düşürebilir.",
  },
  "M07-T29": {
    title: "Salgılar azaldıktan sonra süren güçsüzlük",
    question: "Organofosfat maruziyetiyle hastanede tedavi edilen çalışanın bronş salgıları düzelmiş, birkaç gün sonra boynunu kaldırmakta ve rahat solumakta zorlanıyor. Hangi komplikasyon düşünülür?",
    answer: "Akut kolinerjik belirtileri izleyen günlerde gelişen boyun, proksimal kas ve solunum kası güçsüzlüğü ara sendromla uyumludur. Solunum yakından değerlendirilir. Atropin muskarinik belirtileri giderebilir. Salgıların düzelmesi kas gücünün de normale döndüğünü göstermez. Haftalar sonra gelişebilen gecikmiş polinöropati ayrı bir tablodur.",
  },
  "M08-T30": {
    title: "Sekiz saatlik ölçümde iki eşik",
    question: "Bir çalışanın günlük gürültü maruziyeti 85 dB(A). İşveren kulaklığın sağladığı azaltımı düşerek eylem değerinin altında kaldığını söylüyor. Hangi işlemde koruyucunun etkisi dikkate alınır?",
    answer: "Eylem değerleri değerlendirilirken kulak koruyucusunun azaltımı düşülmez. 85 dB(A) en yüksek eylem değeridir ve bu düzeyde koruyucunun kullanımı sağlanır. 87 dB(A) maruziyet sınırı için ise koruyucunun etkisi hesaba katılır. Sahadaki koruma, kulaklığın doğru seçilip takılmasına da bağlıdır.",
  },
  "M08-T31": {
    title: "Aletin üzerindeki ivmeyi doğrudan A(8) olarak okumak",
    question: "El-kol titreşimi için tek bir alette frekans ağırlıklı toplam ivme 5 m/s² ölçülüyor. Çalışan bir günde aleti iki saat kullanıyor, başka titreşim maruziyeti yok. A(8) kaçtır?",
    answer: "Sekiz saate normalize etmede çarpan süre oranının kareköküdür. A(8) = 5 × √(2/8) = 2,5 m/s². Bu değer el-kol titreşimi için günlük eylem değerine ulaşır. Aletin çalışırkenki ivmesiyle günlük maruziyetin aynı sayı olmasını ancak süre ve kullanım koşulları belirler.",
  },
  "M08-T32": {
    title: "Sıcakta çalışırken davranış değişikliği",
    question: "Sıcak bir vardiyada çalışan işçi sendelemeye ve sorulara anlamsız yanıtlar vermeye başlıyor. Terli olması ısı çarpmasını dışlar mı?",
    answer: "Özellikle eforla ilişkili ısı çarpmasında terleme sürebilir. Sıcak maruziyetine eşlik eden bilinç veya davranış değişikliği acil bulgudur. Çalışma durdurulur, acil yardım çağrılır ve uygun aktif soğutma geciktirilmez. Bilinci bozuk kişiye ağızdan sıvı verilmez. İşyerinde iş yükü, gölge, su ve alışma süreci de incelenir.",
  },
  "M08-T33": {
    title: "Dozimetredeki sayı ile hastanın dozu",
    question: "Radyoloji teknisyeninin kişisel dozimetresinde ölçülen değer ile hastanın tıbbi görüntülemede aldığı doz aynı çalışan sınırına göre mi değerlendirilir?",
    answer: "Teknisyenin mesleki maruziyetinde çalışanlara ait doz sınırları ve izlem kuralları uygulanır. Hastanın kendi tıbbi ışınlanmasında işlem gerekçelendirilir ve doz, tanısal ya da tedavi edici amaçla uyumlu biçimde en uygun düzeyde tutulur. Hasta için çalışana ait yıllık sınırı kullanmak farklı maruziyet durumlarını karıştırır.",
  },
  "M08-T33B": {
    title: "Duvar ölçümü ile kişisel maruziyet",
    question: "Kaynakhanenin kapısındaki sabit ölçüm düşük. Kaynakçı ise başını sık sık dumanın yükseldiği bölgeye yaklaştırıyor. Bir sonraki ölçüm nerede ve ne zaman yapılmalı?",
    answer: "Kişisel maruziyet için çalışanın solunum bölgesinden ve yaptığı işi temsil eden sürede örnek alınır. Vardiya ortalaması ile kısa işlemlerdeki yükselmeler farklı örnekleme planları gerektirir. Sabit ölçüm kaynak ve havalandırma hakkında bilgi verir. Tek başına çalışanın soluduğu düzeyi temsil etmeyebilir.",
  },
  "M09-T34": {
    title: "Etken grubu ile çalışanın kişisel riski",
    question: "Bir laboratuvar etkenin biyolojik risk grubunu öğrenince çalışan için başka değerlendirmeye gerek kalmadığını düşünüyor. İşlem ve maruziyet yolu neden ayrıca sorulur?",
    answer: "Grup, etkenin hastalık yapabilmesi, hastalığın ağırlığı, topluma yayılma olasılığı ve korunma ya da tedavi olanaklarını tanımlar. Çalışanın fiilî riski ise temasın türüne, görevine, koruyucu koşullara ve bağışıklık durumuna bağlıdır. Maruziyet kaydı, korunma ve sağlık gözetimi bu bilgilerle planlanır.",
  },
  "M09-T35": {
    title: "İğne batmasında aşı kaydı hangi kararı değiştirir?",
    question: "HBsAg pozitif bir kaynağın iğnesi, üç doz hepatit B aşısı belgelenmiş ve seri sonrası anti-HBs düzeyi 34 mIU/mL ölçülmüş, bağışıklığı normal bir hemşirenin eline batıyor. Hepatit B yönünden ek profilaksi gerekir mi?",
    answer: "Tam seri sonrası belgeli anti-HBs düzeyi en az 10 mIU/mL olduğu için yanıt kanıtlanmıştır ve HBV için ek aşı veya immünoglobulin gerekmez. Yara bakımı, olay kaydı ve HIV ile hepatit C açısından değerlendirme sürer. Aşı kartında üç doz bulunması ile seri sonrası yanıtın belgelenmiş olması, diğer olgularda farklı kararlar doğurabilir.",
  },
  "M09-T36": {
    title: "Ormanda çalışan kişide genişleyen kızarıklık",
    question: "Bir orman işçisi kene temasından günler sonra giderek genişleyen bir deri lezyonu tarif ediyor. Kene görülen bütün çalışanlarda aynı hastalık ve aynı test mi düşünülür?",
    answer: "Lyme hastalığında Borrelia türleriyle ilişkili eritema migrans genişleyen bir lezyondur. Klasik hedef tahtası görünümü her hastada bulunmaz. Isırığın hemen ardından oluşup kısa sürede geçen küçük kızarıklıkla zaman içindeki seyri ayrılır. Çalışılan bölge, belirtiler ve maruziyet öyküsü ayırıcı tanıyı belirler.",
  },
  "M09-T36B": {
    title: "Aynı son aşı tarihi, iki farklı yara",
    question: "Temel tetanoz aşı serisi tamamlanmış, bağışıklığı normal bir çalışanın son dozu yedi yıl önce. Bugünkü yara yüzeysel ve temizse, toprakla bulaşmış derin bir delici yaraysa karar nasıl değişir?",
    answer: "Temiz ve küçük yarada son dozun üzerinden on yıl geçmedikçe rapel gerekmez. Kirli veya büyük yarada eşik beş yıldır. İkinci durumda aşı rapeli yapılır. Temel serisi tam ve bağışıklığı normal olan bu kişide tetanoz immünoglobulini gerekmez. Her iki yarada uygun temizlik ve bakım yapılır.",
  },
  "M09-T36C": {
    title: "Bir yemek için iki ayrı atak hızı",
    question: "Öğle vardiyasında aynı menüden salata yiyen 40 kişinin 20’si, yemeyen 40 kişinin 4’ü hastalandı. Bu veri neyi destekler ve tek başına neyi söyleyemez?",
    answer: "Yiyenlerde atak hızı 20/40 = %50, yemeyenlerde 4/40 = %10’dur. Risk oranı 5, mutlak fark 40 yüzde puanıdır. Salata araştırmada öncelik kazanır. Aynı kişiler başka bir yiyeceği de birlikte tüketmiş olabilir. Etkeni ve bulaş yolunu belirlemek için diğer yiyecekler, hazırlama kayıtları ve örnekler incelenir.",
  },
  "M10-T37": {
    title: "Kolu uzatarak kaldırmanın bedeli",
    question: "Aynı 12 kg’lık kutu önce gövdeye yakın, sonra bir paletin arkasından uzanılarak kaldırılıyor. Yük değişmediği hâlde ergonomik değerlendirme neden değişir?",
    answer: "Yatay uzaklık arttıkça yükün bel üzerindeki momenti büyür. NIOSH denkleminde yatay uzaklık çarpanı önerilen ağırlığı düşürebilir. Yük bu daha düşük değere bölündüğünde kaldırma indeksi artar. Paleti yaklaştırmak veya yüksekliğini değiştirmek, aynı kutuyu daha uygun bir görev hâline getirebilir.",
  },
  "M10-T38": {
    title: "Yüksek talep altında karar serbestisi",
    question: "İki çağrı merkezinde görüşme sayısı eşit. Birinde çalışan mola sırasına ve sorun çözme yöntemine katılabiliyor. Diğerinde her adım merkezi olarak belirleniyor. Karasek modeli açısından hangi fark önemlidir?",
    answer: "İki merkezde talep yüksek olsa da karar serbestisi aynı değildir. Yüksek talebin düşük kontrolle birleştiği ortam yüksek iş gerilimiyle ilişkilidir. Sosyal desteğin düşük olması yükü daha da artırabilir. İşyerindeki önlem, çalışanın kararlara katılımını ve işin düzenlenmesini de kapsar.",
  },
  "M10-T39": {
    title: "Gebelikte önce işin koşullarına bakmak",
    question: "Gebeliğini bildiren laboratuvar çalışanının görevinde üreme sağlığı bakımından risk belirleniyor. İlk öneri doğrudan ücretsiz izne ayırmak olmalı mı?",
    answer: "Önce çalışma koşulları veya saatleri riski giderecek biçimde uyarlanır. Bu yeterli olmuyorsa uygun başka bir iş değerlendirilir. Sağlık raporuyla daha hafif işe geçişte ücret kesilmez. Başka işe aktarım da mümkün olmadığında ilgili mevzuattaki koşullarla ve çalışanın isteği üzerine ücretsiz izin gündeme gelir.",
  },
  "M10-T40": {
    title: "Mevsimlik ve göçmen çalışanları eğitime katmak",
    question: "Hasatta işe yeni başlayanların bir kısmı eğitimde kullanılan Türkçeyi anlamıyor, gece vardiyasındakiler de gündüz toplantısına gelemiyor. İmza listesi eğitimin yeterli olduğunu gösterir mi?",
    answer: "Çalışanların anlayabildiği dil, görsel anlatım, gerektiğinde tercüman ve vardiyaya uygun oturumlar kullanılır. Çalışan, örneğin suya, gölgeli dinlenme yerine ve yardıma nasıl ulaşacağını kendi sözleriyle anlatabilir veya gösterebilir. Sağlık gözetimine erişim ayrıca izlenir. Göçmenlik tek başına tıbbi bir işe uygunsuzluk ölçütü oluşturmaz.",
  },
  "M10-T40B": {
    title: "Tükenmişlik bildirimlerinden sonra ilk görüşme",
    question: "Gece ekibinde art arda devamsızlıklar başlıyor ve çalışanlar sürekli fazla mesai bildiriyor. İşyerinde yalnız bireysel stres yönetimi semineri vermek hangi soruyu açık bırakır?",
    answer: "Önce işin örgütlenmesi incelenir. İş yükü, vardiya geçişleri, dinlenme olanağı, rol çatışması ve yönetsel destek çalışanların görüşleriyle değerlendirilir. Gerekiyorsa kişisel klinik destek sunulur. Vardiya düzeni değiştirildiğinde sonuçlar gizlilik gözetilerek toplu düzeyde izlenebilir.",
  },
  "M11-T41": {
    title: "Bir yılda ayrılan çalışanları hesaba katmak",
    question: "Bir fabrikada yıl içinde maruziyeti olan dört yeni hastalık görüldü. Çalışanların giriş ve çıkışları nedeniyle toplam izlem 200 kişi-yıl. Hangi ölçü hesaplanabilir?",
    answer: "İnsidans hızı 4/200 = 0,02 olgu/kişi-yıl, yani 100 kişi-yılda 2 yeni olgudur. Bu, belirli bir kişinin bir yıldaki hastalanma olasılığıyla aynı ölçü değildir. Rahatsızlananların işten daha sık ayrılması, yalnız hâlen çalışanlarla yapılan karşılaştırmada mesleki etkiyi olduğundan küçük gösterebilir.",
  },
  "M11-T42": {
    title: "Pozitif test sonucu ne kadar güvenilir?",
    question: "1.000 çalışan taranıyor. Gerçekte hasta olan 100 kişinin 90’ı pozitif. Sağlıklı 900 kişinin de 90’ı pozitif. Pozitif raporu alan bir çalışanın gerçekten hasta olma oranı nedir?",
    answer: "Pozitif sonuç alanların sayısı 90 gerçek pozitif ve 90 yanlış pozitif olmak üzere 180’dir. Pozitif öngörü değeri 90/180 = %50’dir. Duyarlılık 90/100 = %90, özgüllük 810/900 = %90’dır. Hangi kişilerin paydaya girdiğini belirlemek, üç ölçünün neden farklı sorulara cevap verdiğini gösterir.",
  },
  "M11-T42B": {
    title: "Geniş güven aralığıyla hangi sonuca varılır?",
    question: "Bir kohortta risk oranı 1,4 ve %95 güven aralığı 0,8–2,5. Sonucu “bu etkene bağlı risk yoktur” diye yorumlamak uygun mu?",
    answer: "Nokta tahmini artış yönündedir, fakat aralık hem 1’i hem de belirgin bir artışı içerir. Standart iki yönlü %5 düzeyinde fark gösterilememiştir. Verinin kesinliği sınırlıdır. Etki büyüklüğü, aralığın genişliği ve araştırmanın olası yanlılıkları sonuçla birlikte değerlendirilir.",
  },
  "M11-T43": {
    title: "Vardiyada sağlığı geliştirme programı",
    question: "Kan basıncı izlemi için 120 çalışanın 90’ına ulaşıldı. Bu sayı programın kan basıncını düşürdüğünü gösterir mi?",
    answer: "90/120 = %75 erişimi gösterir. Sağlık sonucunu görmek için önceden tanımlanmış bir ölçüt, karşılaştırılabilir başlangıç ve takip ölçümleri gerekir. Gece vardiyasının neden daha az katıldığı çalışanlarla görüşülür. Kişisel sonuçlar çalışana gizlilik içinde, toplu sonuç ve alınacak önlemler katılımcılarla ve yönetimle paylaşılır.",
  },
  "M12-T44": {
    title: "Ramak kalanın ardından yenilemenin kapsamı",
    question: "Eski forklift yoluna yeni bir istif çizgisi konduktan sonra yaya ile forklift çarpışma tehlikesi yaşıyor. İki yıl önce hazırlanmış risk değerlendirmesine nasıl dönülür?",
    answer: "Ramak kala kaydedilir. Görüş mesafesi, yaya geçişi, istif yüksekliği ve vardiyadaki trafik birlikte incelenir. Yeni riskin etkilediği bölümlere göre değerlendirme kısmen veya tamamen yenilenir. Önleme sorumlusu ve termin belirlenir. Yeni düzenin gerçekten görüşü ve ayrımı sağladığı sahada kontrol edilir.",
  },
  "M12-T45": {
    title: "Dokuz çalışanı olan çok tehlikeli işyeri",
    question: "Dokuz çalışanlı bu işyerinde ekipleri planlarken doğrudan üç ayrı destek elemanı gerektiği sonucuna varılabilir mi?",
    answer: "Acil Durumlar Yönetmeliği m.11/4, ondan az çalışanlı işyerinde söndürme, kurtarma ve koruma görevlerinin tümü için gerekli donanım ve özel eğitime sahip en az bir destek elemanına izin verir. İlkyardım ekibi ayrıca İlkyardım Yönetmeliğine göre planlanır. Dokuz çalışanlı çok tehlikeli işyerinde en az bir sertifikalı ilkyardımcı gerekir.",
  },
  "M12-T46": {
    title: "Aynı yürüyen kişi, iki ayrı levha",
    question: "Bir depoda mavi daire içinde bir yaya simgesi, çıkış yakınında ise yeşil dikdörtgen üzerinde kapıya doğru hareket eden kişi ve yön oku var. İki levha çalışandan ne istiyor?",
    answer: "Mavi daire zorunlu bir davranışı bildirir. Yaya, belirlenmiş yolu kullanır. Yeşil dikdörtgen kaçış yönü veya güvenli çıkış hakkında bilgi verir. Koruyucu donanım kullanımı da mavi daireyle emredilebilir. Anlamı tamamlayan unsur, dairenin içindeki simgedir.",
  },
  "M12-T47": {
    title: "Filtrenin havaya oksijen eklemediği durum",
    question: "Kapalı bir depoda oksijen düşük ölçülüyor. Bir çalışan, gaz filtresini yenileyip içeri girmeyi öneriyor. Filtrenin hangi özelliği bu öneriyi geçersiz kılar?",
    answer: "Filtre yalnızca tasarlandığı kirleticileri ortam havasından tutabilir. Oksijen sağlamaz. Alan güvenli kabul edilmez. Giriş ancak yetkili ekibin risk değerlendirmesi, güvenli çalışma ve kurtarma düzeniyle ele alınabilir. Dışarıdan yardım çağıran kişinin kendini ikinci bir kazazedeye dönüştürmemesi önemlidir.",
  },
  "M12-T47B": {
    title: "Yayımlanma günü ile yürürlük gününü ayırmak",
    question: "Yeraltı kömür işletmesinin dosyasında, Temmuz 2026’da yayımlanan ana ve yedek fanların otomatik yedek güç bağlantısına ilişkin yeni iş durdurma bendi yazıyor. Aralık 2026 için bu bendin yürürlük durumu nedir?",
    answer: "Değişiklik sınavın mevzuat kesim tarihinden önce yayımlanmıştır, ancak söz konusu yeni durdurma bendinin yürürlük tarihi 30 Haziran 2027’dir. Aralık 2026’da bu özel bendi yürürlükte kabul etmek hatalı olur. O tarihte geçerli havalandırma, fan kontrolü ve genel hayati tehlike hükümleri ayrıca değerlendirilir.",
  },
  "M12-T47C": {
    title: "Tek kazazedede iç çekme ile normal solunumu ayırmak",
    question: "Çalışma arkadaşı aniden yere yığılan kişinin yanına güvenli biçimde ulaşıyor. Kişi yanıt vermiyor, arada bir düzensiz iç çeker gibi soluyor. Yan pozisyonda beklemek uygun mu?",
    answer: "Bu tarif agonal solunuma uyabilir. Yanıtsız erişkin için 112 gecikmeden aranır veya aratılır. Solunum normal değilse kalp durması düşünülür ve göğüs basısına başlanır. Başka biri varsa otomatik eksternal defibrilatörü getirmesi istenir. Yan iyileşme pozisyonu, normal soluyan ve uygun koşulları taşıyan kişi içindir.",
  },
};
