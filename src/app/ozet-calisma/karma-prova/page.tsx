import Link from "next/link";
import { MOCK_EXAMS, QUESTION_BY_ID } from "@/data";
import { SummaryQuiz } from "@/components/SummaryQuiz";

export const metadata = { title: "Karma prova | Özet Çalışma" };

export default function SummaryPractice() {
  const exam = MOCK_EXAMS.find(item => item.id === "gazi-2026-karar-9")!;
  return <article className="space-y-6 pb-12">
    <header className="space-y-4">
      <Link href="/ozet-calisma" className="misto-link-gold text-sm">← Özet Çalışma</Link>
      <h1 className="font-serif-editorial text-3xl sm:text-4xl">Karma prova</h1>
      <p className="max-w-3xl leading-relaxed">Konu testlerinde görmediğin 50 soruyla bir klinik bulgudan mevzuata, bir ölçümden korunma kararına geçeceksin. Sorular sitedeki dokuzuncu denemeden seçildi. Burada süre serbest ve her yanıtın ardından gerekçesini okuyabilirsin.</p>
    </header>
    <SummaryQuiz slug="karma-prova" questions={exam.questionIds.map(id => QUESTION_BY_ID[id])} />
    <Link href="/ozet-calisma" className="misto-link-gold">Konulara dön</Link>
  </article>;
}
