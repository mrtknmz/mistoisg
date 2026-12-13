interface LessonSymbols {
  id: string;
  title: string;
  introduction: string;
  signs: { name: string; file: string; shape: string }[];
}

export const LESSON_SYMBOLS: Partial<Record<string, LessonSymbols>> = {
  "M12-T46": {
    id: "uyari-levhalari",
    title: "İşyerindeki uyarı levhaları",
    introduction: "Sarı üçgen tehlike uyarısı verir. Üçgenin içindeki siyah şekil, hangi tehlikeye karşı önlem alacağımızı gösterir.",
    signs: [
      { name: "Elektrik tehlikesi", file: "elektrik-tehlikesi", shape: "Sarı üçgen içinde siyah yıldırım" },
      { name: "İyonlaştırıcı olmayan radyasyon", file: "iyonlastirici-olmayan-radyasyon", shape: "Antenden iki yana yayılan dalgalar" },
      { name: "Radyoaktif madde", file: "radyoaktif-madde", shape: "Merkezdeki noktanın çevresinde üç siyah kanat" },
      { name: "Kuvvetli manyetik alan", file: "kuvvetli-manyetik-alan", shape: "At nalı biçiminde mıknatıs" },
      { name: "Lazer ışını", file: "lazer-isini", shape: "Bir çizgi üzerinde yıldız biçimli ışın demeti" },
      { name: "Aşındırıcı madde", file: "asindirici-madde", shape: "Sarı üçgende el ve yüzeye damlayan sıvı" },
    ],
  },
  "M12-T47": {
    id: "kimyasal-etiketleri",
    title: "Kimyasal etiketindeki dokuz piktogram",
    introduction: "Bir şişe üzerindeki kırmızı eşkenar dörtgen, ürünün zararlılık sınıfını haber verir. Aynı etikette birkaç simge bulunabilir. Kesin anlam için H ifadesi, alınacak önlem için P ifadesi okunur.",
    signs: [
      { name: "GHS01 · Patlayıcı tehlike", file: "ghs-01", shape: "Parçalanan bir cismin simgesi" },
      { name: "GHS02 · Alevlenir", file: "ghs-02", shape: "Yatay çizgi üzerinde alev" },
      { name: "GHS03 · Oksitleyici", file: "ghs-03", shape: "Bir çemberin üstünde alev" },
      { name: "GHS04 · Basınç altındaki gaz", file: "ghs-04", shape: "Yatay duran gaz tüpü" },
      { name: "GHS05 · Aşındırıcı", file: "ghs-05", shape: "Tüplerden ele ve metale damlayan sıvı" },
      { name: "GHS06 · Akut toksisite", file: "ghs-06", shape: "Kafatası ve çapraz kemikler" },
      { name: "GHS07 · Zararlı, tahriş edici veya cildi hassaslaştırıcı", file: "ghs-07", shape: "Ünlem işareti" },
      { name: "GHS08 · Ciddi sağlık tehlikesi", file: "ghs-08", shape: "Göğüste yıldız biçimli işaret taşıyan insan silueti" },
      { name: "GHS09 · Sucul çevre için tehlikeli", file: "ghs-09", shape: "Kuru ağaç ve balık" },
    ],
  },
};
