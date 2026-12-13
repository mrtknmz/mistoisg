import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SummaryDirectory } from "@/components/SummaryProgress";
import { EXAM_REFERENCES } from "@/data/studyCoverage";

export const metadata = { title: "Özet Çalışma | MistoİSG" };

export default function SummaryPage() {
  return (
    <div className="space-y-8 pb-12">
      <header className="misto-hero-card p-6 sm:p-8 space-y-4">
        <h1 className="font-serif-editorial text-3xl sm:text-4xl">Özet Çalışma</h1>
        <p className="max-w-3xl leading-relaxed">
          Bir işçinin yakınmasını mesleğiyle ilişkilendirmek, bir ölçümü yorumlamak veya bir bildirim süresini hesaplamak için gereken temel bilgiler burada. Her konunun anlatımını okuyabilir veya dinleyebilirsin. Ardından karşılaştırma tabloları, çözümlü vakalar ve on soruyla öğrendiklerini sınayabilirsin. Dilediğin konudan başlayabilirsin.
        </p>
        <details className="max-w-3xl text-sm">
          <summary className="cursor-pointer misto-link-gold">Konular nasıl seçildi? Nasıl çalışabilirim?</summary>
          <div className="mt-3 space-y-3 leading-relaxed">
            <p>Bakanlığın temel eğitim programı, yerel geçmiş soru derlemesi ve ÖSYM’nin yayımladığı örnekler seçimde yol gösterdi. Özellikle kimin sorumlu olduğunu, hangi eşiğin kararı değiştirdiğini ve birbirine benzeyen iki klinik tablonun nasıl ayrıldığını öğreten konulara yer verildi. Eski bir soruyla güncel kural ayrıldığında Aralık 2026 sınavı için mevzuatın 1 Eylül 2026’daki hâli esas alındı.</p>
            <p>ÖSYM’nin 2025 kılavuzunda işyeri hekimliği sorularının yaklaşık yüzde 50’si sağlık, yüzde 25’i mevzuat, yüzde 15’i genel İSG, yüzde 5’i hukuk ve yüzde 5’i teknik konulara ayrılmıştı. Bu geçmiş dağılım, klinik vakalara ve mevzuat ayrımlarına burada neden geniş yer verdiğimizi açıklıyor. 2026 sorularının kesin dağılımı önceden bilinmiyor.</p>
            <p>Örnek bir tempo, on beş oturumda birer konu çalışmak. İki saatin varsa yaklaşık 40 dakikayı anlatım ve tablolara, 30 dakikayı vakaları önce kendin çözmeye, 30 dakikayı sorulara, kalan 20 dakikayı da güç gelen ayrımlara ayırabilirsin. Bir konuyu birkaç oturuma bölmek veya doğrudan ihtiyacın olan konuyu açmak da mümkün.</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <a className="misto-link-gold" href={EXAM_REFERENCES.trainingProgram} target="_blank" rel="noreferrer">Temel eğitim programı</a>
              <a className="misto-link-gold" href={EXAM_REFERENCES.legislationCutoff} target="_blank" rel="noreferrer">Sınavda esas alınan mevzuat</a>
              <a className="misto-link-gold" href={EXAM_REFERENCES.sampleDistribution} target="_blank" rel="noreferrer">2025 konu ağırlıkları</a>
              <a className="misto-link-gold" href={EXAM_REFERENCES.sampleBooklet} target="_blank" rel="noreferrer">ÖSYM’nin açık soru örnekleri</a>
            </p>
          </div>
        </details>
      </header>
      <SummaryDirectory />
      <section className="misto-hero-card p-6 space-y-3">
        <h2 className="font-serif-editorial text-2xl">Karma prova</h2>
        <p className="text-sm leading-relaxed">Farklı konuları bir arada yoklayan 50 soruluk çalışma. Her yanıtın gerekçesini burada okuyabilirsin.</p>
        <Link className="misto-btn-secondary" href="/ozet-calisma/karma-prova">Provayı aç <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </div>
  );
}
