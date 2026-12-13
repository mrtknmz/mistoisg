import { MockExamDefinition } from "@/types/study";

export const MOCK_EXAMS: MockExamDefinition[] = [
  {
    id: "gazi-2026-genel-1",
    title: "Genel sınav provası I",
    subtitle: "50 soru · 75 dakika · 25 sağlık, 13 mevzuat, 7 genel İSG, 3 hukuk, 2 teknik",
    description:
      "Beş konu grubundan sorular yer alır. Hekimin çalışma süreleri, mesleki riskler ve çalışan eğitimine ilişkin hükümler birlikte değerlendirilir.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      // 13 Mevzuat
      "Q001", "Q004", "Q005", "Q007", "Q008", "Q010", "Q011", "Q014", "Q016", "Q020", "Q022", "Q023", "Q126",
      // 3 Hukuk
      "Q025", "Q027", "Q030",
      // 7 Genel İSG
      "Q003", "Q018", "Q031", "Q121", "Q124", "Q133", "Q135",
      // 2 Teknik
      "Q137", "Q143",
      // 25 Sağlık & Klinik
      "Q033", "Q035", "Q037", "Q039", "Q040", "Q056", "Q057", "Q059", "Q062", "Q063",
      "Q064", "Q065", "Q070", "Q071", "Q073", "Q074", "Q075", "Q077", "Q080", "Q082",
      "Q085", "Q087", "Q089", "Q091", "Q116",
    ],
  },
  {
    id: "gazi-2026-klinik-2",
    title: "Meslek hastalıkları ve klinik vakalar II",
    subtitle: "50 soru · 75 dakika · Ağır metaller, pnömokonyozlar, solventler, zoonozlar ve epidemiyoloji",
    description:
      "Bu denemedeki 50 sorunun tamamı sağlık grubundadır. Maruziyet öyküsünden olası etkene, klinik bulgudan doğru incelemeye geçişi çalışabilirsin.",
    durationMinutes: 75,
    badge: "Klinik deneme",
    questionIds: [
      "Q034", "Q036", "Q038", "Q041", "Q042", "Q049", "Q052", "Q058", "Q060", "Q061",
      "Q066", "Q067", "Q068", "Q069", "Q072", "Q076", "Q078", "Q079", "Q081", "Q083",
      "Q084", "Q086", "Q088", "Q090", "Q092", "Q094", "Q095", "Q096", "Q097", "Q099",
      "Q100", "Q101", "Q102", "Q103", "Q104", "Q105", "Q106", "Q107", "Q108", "Q109",
      "Q110", "Q111", "Q113", "Q114", "Q117", "Q118", "Q119", "Q122", "Q129", "Q131",
    ],
  },
  {
    id: "gazi-2026-mevzuat-3",
    title: "Mevzuat ve hesaplama soruları III",
    subtitle: "50 soru · 75 dakika · 6331, 4857, 5510, 2026 güncellemeleri, ergonomik/teknik ve karma vakalar",
    description:
      "İşyeri büyüklüğü ve tehlike sınıfından görevlendirme sürelerini hesaplama, yasal sorumluluğu belirleme ve sağlık göstergelerini yorumlama soruları içerir.",
    durationMinutes: 75,
    badge: "Mevzuat ağırlıklı",
    questionIds: [
      "Q002", "Q006", "Q009", "Q012", "Q013", "Q015", "Q017", "Q019", "Q021", "Q024",
      "Q026", "Q028", "Q029", "Q032", "Q043", "Q044", "Q045", "Q046", "Q047", "Q048",
      "Q050", "Q051", "Q053", "Q054", "Q055", "Q093", "Q098", "Q112", "Q115", "Q120",
      "Q123", "Q125", "Q127", "Q128", "Q130", "Q132", "Q134", "Q136", "Q138", "Q139",
      "Q140", "Q141", "Q142", "Q144", "Q145", "Q146", "Q147", "Q148", "Q149", "Q150",
    ],
  },
  {
    id: "gazi-2026-final-4",
    title: "Genel sınav provası IV",
    subtitle: "50 soru · 75 dakika · Sistem toksikolojisi, tetanoz/tıbbi atık, maden/yapı, ilkyardım ve İSG tarihi",
    description:
      "Hukuki sorumluluk, tetanoz profilaksisi, mesleki maruziyetler ve madenlerde güvenli çalışma üzerine soruları birlikte çözebilirsin.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      // 12 Mevzuat
      "Q162", "Q163", "Q164", "Q165", "Q182", "Q187", "Q189", "Q192", "Q194", "Q202", "Q204", "Q215",
      // 3 Hukuk
      "Q158", "Q159", "Q161",
      // 7 Genel İSG
      "Q156", "Q157", "Q160", "Q211", "Q212", "Q219", "Q220",
      // 3 Teknik
      "Q184", "Q190", "Q193",
      // 25 Sağlık & Klinik
      "Q166", "Q167", "Q168", "Q169", "Q170", "Q171", "Q172", "Q174", "Q175", "Q176",
      "Q177", "Q178", "Q179", "Q180", "Q185", "Q186", "Q196", "Q197", "Q198", "Q199",
      "Q203", "Q206", "Q207", "Q209", "Q213",
    ],
  },
  {
    id: "gazi-2026-ust-duzey-5",
    title: "Sağlık gözetimi ve çalışma koşulları V",
    subtitle: "50 soru · 75 dakika · 7,5 saatten az işler, Kimyasal Ek-1/3, NDK, Odyometri/SFT, Sektör Vakaları ve Biyoistatistik",
    description:
      "Odyometri, spirometri ve biyolojik izlem sonuçlarıyla birlikte kimyasal sınır değerler ve çalışma süresi hükümleri sorulur.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      // 13 Mevzuat
      "Q221", "Q222", "Q224", "Q232", "Q233", "Q236", "Q239", "Q242", "Q243", "Q258", "Q265", "Q271", "Q274",
      // 3 Hukuk
      "Q234", "Q235", "Q237",
      // 6 Genel İSG
      "Q153", "Q259", "Q261", "Q267", "Q268", "Q270",
      // 3 Teknik
      "Q241", "Q272", "Q273",
      // 25 Sağlık & Klinik
      "Q225", "Q226", "Q227", "Q228", "Q229", "Q230", "Q231", "Q240", "Q244", "Q245",
      "Q246", "Q247", "Q248", "Q249", "Q250", "Q251", "Q252", "Q253", "Q254", "Q255",
      "Q256", "Q257", "Q262", "Q263", "Q275",
    ],
  },
  {
    id: "gazi-2026-tam-kapsam-6",
    title: "Gıda salgınları, ruh sağlığı ve mevzuat VI",
    subtitle: "50 soru · 75 dakika · 2026 Konsey/Eğitim, Gıda Salgınları, TSSB/Tütün, Anayasa m.90 ve Filtre/Tüp Standartları",
    description:
      "Yemekhane salgınları, işyerindeki psikososyal riskler, güvenlik işaretleri ve çalışan eğitimi bu denemenin başlıca konularıdır.",
    durationMinutes: 75,
    badge: "Konu ağırlıklı",
    questionIds: [
      "Q151", "Q152", "Q154", "Q155", "Q173", "Q181", "Q183", "Q188", "Q191", "Q195",
      "Q200", "Q201", "Q205", "Q208", "Q210", "Q214", "Q216", "Q217", "Q218", "Q223",
      "Q238", "Q260", "Q264", "Q266", "Q269", "Q276", "Q277", "Q278", "Q279", "Q280",
      "Q281", "Q282", "Q283", "Q284", "Q285", "Q286", "Q287", "Q288", "Q289", "Q290",
      "Q291", "Q292", "Q293", "Q294", "Q295", "Q296", "Q297", "Q298", "Q299", "Q300",
    ],
  },
  {
    id: "gazi-2026-ustalik-7",
    title: "Mesleki maruziyetler ve mevzuat VII",
    subtitle: "50 soru · 75 dakika · 2026 Temmuz Maden, 6331 m.8/2–m.26–m.28, SSİY 2-10-40 gün, İleri Toksikoloji ve Klinik Vakalar",
    description:
      "İş kazasında bildirim yolu, meslek hastalığının tespiti, göz yaralanmaları ve madenlerde alınacak önlemler olgular üzerinden sorulur.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      "Q301", "Q302", "Q303", "Q304", "Q305", "Q306", "Q307", "Q308", "Q309", "Q310",
      "Q311", "Q312", "Q313", "Q314", "Q315", "Q316", "Q317", "Q318", "Q319", "Q320",
      "Q321", "Q322", "Q323", "Q324", "Q325", "Q326", "Q327", "Q328", "Q329", "Q330",
      "Q331", "Q332", "Q333", "Q334", "Q335", "Q336", "Q337", "Q338", "Q339", "Q340",
      "Q341", "Q342", "Q343", "Q344", "Q345", "Q346", "Q347", "Q348", "Q349", "Q350",
    ],
  },
  {
    id: "gazi-2026-ustalik-8",
    title: "Genel sınav provası VIII",
    subtitle: "50 soru · 75 dakika · 25 sağlık, 12 mevzuat, 7 genel İSG, 3 hukuk, 3 teknik",
    description:
      "Analık ve babalık izinleri, mesleki enfeksiyonlar, radyasyon, radyografi değerlendirmesi ve epidemiyoloji soruları bir aradadır.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      "Q351", "Q352", "Q353", "Q354", "Q355", "Q356", "Q357", "Q358", "Q359", "Q360",
      "Q361", "Q362", "Q363", "Q364", "Q365", "Q366", "Q367", "Q368", "Q369", "Q370",
      "Q371", "Q372", "Q373", "Q374", "Q375", "Q376", "Q377", "Q378", "Q379", "Q380",
      "Q381", "Q382", "Q383", "Q384", "Q385", "Q386", "Q387", "Q388", "Q389", "Q390",
      "Q391", "Q392", "Q393", "Q394", "Q395", "Q396", "Q397", "Q398", "Q399", "Q400",
    ],
  },
  {
    id: "gazi-2026-karar-9",
    title: "Klinik ve mevzuat kararları IX",
    subtitle: "50 soru · 75 dakika · 25 sağlık, 13 mevzuat, 7 genel İSG, 3 hukuk, 2 teknik",
    description:
      "Bir eşik değere tam ulaşıldığında ne yapılır? Pozitif bir test hangi kararı destekler? Çalışma öyküsü, ölçümler ve mevzuat hükümleri üzerinden hazırlanmış özgün sorular.",
    durationMinutes: 75,
    badge: "Karma deneme",
    questionIds: [
      "Q440", "Q413", "Q438", "Q407", "Q402", "Q442", "Q422", "Q414", "Q443", "Q435",
      "Q433", "Q436", "Q427", "Q424", "Q408", "Q406", "Q431", "Q417", "Q420", "Q447",
      "Q446", "Q419", "Q450", "Q418", "Q423", "Q426", "Q425", "Q434", "Q441", "Q415",
      "Q421", "Q410", "Q404", "Q448", "Q405", "Q416", "Q437", "Q428", "Q429", "Q411",
      "Q432", "Q430", "Q439", "Q409", "Q445", "Q449", "Q403", "Q401", "Q444", "Q412",
    ],
  },
];
