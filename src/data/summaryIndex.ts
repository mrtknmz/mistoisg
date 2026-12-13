export const SUMMARY_INDEX = [
  { slug: "risk-ve-korunma", title: "Risk nerede başlar?", focus: "Tehlikeyi tanıma, kontrol sırası ve risk değerlendirmesi" },
  { slug: "hekimlik-hizmeti", title: "Hekimin zamanı, yetkisi ve sağlık dosyası", focus: "Görevlendirme hesabı, sağlık gözetimi, eğitim ve gizlilik" },
  { slug: "calisma-hukuku", title: "Bir vardiyayı hukuk gözüyle okumak", focus: "Çalışma süresi, izin, ihbar ve hukuk kaynakları" },
  { slug: "kaza-ve-meslek-hastaligi", title: "Bir olayın mesleki niteliğini belirlemek", focus: "SGK bildirimi, yükümlülük süresi ve Ek-2 grupları" },
  { slug: "toz-ve-kanser", title: "Tozlu işlerde akciğer ve kanser riski", focus: "Silikoz, asbest, radyografi ve IARC sınıfları" },
  { slug: "astim-ve-deri", title: "İşte hışıltı, evde rahatlama", focus: "Spirometri, işe bağlı astım, organik toz ve dermatit" },
  { slug: "metaller-ve-izlem", title: "Metaller ve biyolojik izlem", focus: "Kurşun, kadmiyum, cıva, arsenik ve doğru numune" },
  { slug: "cozuculer-gazlar-pestisitler", title: "Çözücüler, gazlar ve pestisitler", focus: "Çözücü belirteçleri, karbon monoksit ve kolinerjik tablo" },
  { slug: "fiziksel-etkenler", title: "Ses, titreşim, sıcaklık ve radyasyon", focus: "Odyometri, günlük titreşim, ısı yükü ve doz" },
  { slug: "mesleki-enfeksiyonlar", title: "Mesleki enfeksiyonda temas öyküsü", focus: "İğne batması, kan yoluyla bulaş, zoonozlar ve tetanoz" },
  { slug: "ergonomi-ve-ruh-sagligi", title: "El uyuşması, bel ağrısı ve iş yükü", focus: "Sinir basıları, kaldırma, stres ve işe uygunluk" },
  { slug: "ozel-gruplar-ve-beslenme", title: "Gebelik, vardiya ve yemekhane", focus: "Analık hakları, özel gruplar, beslenme ve salgın incelemesi" },
  { slug: "teknik-guvenlik", title: "İşareti görünce hangi önlem seçilir?", focus: "Uyarı levhaları, yangın, kapalı alan ve sektörel önlemler" },
  { slug: "epidemiyoloji-ve-tarama", title: "Bir araştırmayı ve tarama sonucunu okumak", focus: "Araştırma tasarımı, paydalar, test performansı ve eğitim" },
  { slug: "aciller-ve-sektorel-kararlar", title: "Bir vardiyadan dört hekimlik kararı", focus: "İlk değerlendirme, acil yardım ve aynı işyerinde farklı riskler" },
] as const;

export type SummarySlug = (typeof SUMMARY_INDEX)[number]["slug"];
