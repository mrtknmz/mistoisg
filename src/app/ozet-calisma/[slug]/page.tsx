import { readFile } from "node:fs/promises";
import path from "node:path";
import { Fragment } from "react";
import { createHash } from "node:crypto";
import { SummaryAudio } from "@/components/SummaryAudio";
import { TEACHER_AUDIO_REVISION, TEACHER_AUDIO_VOICE, type WordTiming } from "@/lib/teacherAudio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SummaryReadButton } from "@/components/SummaryProgress";
import { SummaryQuiz } from "@/components/SummaryQuiz";
import { TOPIC_BY_ID, QUESTION_BY_ID } from "@/data";
import { SUMMARY_INDEX } from "@/data/summaryIndex";
import { SUMMARY_LESSONS } from "@/data/summaryLessons";
import { LESSON_EXERCISES } from "@/data/lessonExercises";
import { LESSON_SYMBOLS } from "@/data/lessonSymbols";
import { PRIMARY_SOURCES } from "@/data/primarySources";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return SUMMARY_INDEX.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const entry = SUMMARY_INDEX.find(unit => unit.slug === slug);
  return { title: entry ? entry.title + " | Özet Çalışma" : "Özet Çalışma" };
}

export default async function SummaryLessonPage({ params }: Params) {
  const { slug } = await params;
  const index = SUMMARY_INDEX.findIndex(unit => unit.slug === slug);
  if (index < 0) notFound();
  const unit = SUMMARY_INDEX[index];
  const lesson = SUMMARY_LESSONS[unit.slug];
  const blocks = [unit.title, lesson.opening, ...lesson.sections.flatMap(section => [section.title, ...section.paragraphs])];
  const recording = JSON.parse(await readFile(path.join(process.cwd(), "public", "audio", "summaries", unit.slug + ".json"), "utf8"));
  const textHash = createHash("sha256").update(JSON.stringify(blocks)).digest("hex");
  const words = (text: string) => text.match(/\S+/g)?.length ?? 0;
  if (recording.topicId !== unit.slug || recording.textSha256 !== textHash || recording.voiceId !== TEACHER_AUDIO_VOICE
      || recording.revision !== TEACHER_AUDIO_REVISION || recording.timings.length !== blocks.reduce((sum, text) => sum + words(text), 0)) {
    throw new Error("Özet kaydı bu ders metniyle eşleşmiyor: " + unit.slug);
  }
  const timings: WordTiming[] = recording.timings;
  let cursor = words(unit.title) + words(lesson.opening);
  const chapters = [{ title: "Giriş", startMs: 0 }, ...lesson.sections.map(section => {
    const startMs = timings[cursor][0];
    cursor += words(section.title) + section.paragraphs.reduce((sum, p) => sum + words(p), 0);
    return { title: section.title, startMs };
  })];
  // Give the displayed words the same global indices as the recording,
  // keeping whitespace and punctuation exactly as in the lesson source.
  let wordIndex = 0;
  const trackedBlocks = blocks.map(block => block.split(/(\s+)/).map((part, i) => (
    /\S/.test(part)
      ? <span className="misto-word" data-summary-word={wordIndex++} key={i}>{part}</span>
      : <Fragment key={i}>{part}</Fragment>
  )));
  let blockIndex = 2;
  const next = SUMMARY_INDEX[index + 1];
  const tables = lesson.tables.map(ref => {
    const table = TOPIC_BY_ID[ref.topicId].tables?.find(t => t.title === ref.title);
    if (!table) throw new Error("Özet tablosu bulunamadı: " + ref.title);
    return table;
  });
  return (
    <article className="space-y-8 pb-12">
      <SummaryAudio
        key={unit.slug}
        slug={unit.slug}
        chapters={chapters}
        timings={timings}
        introduction={(
          <header className="space-y-4">
            <Link href="/ozet-calisma" className="misto-link-gold text-sm">← Özet Çalışma</Link>
            <h1 data-summary-block className="font-serif-editorial text-3xl sm:text-4xl leading-tight">{trackedBlocks[0]}</h1>
            <p data-summary-block className="max-w-3xl text-lg leading-relaxed">{trackedBlocks[1]}</p>
          </header>
        )}
        navigation={(
          <nav aria-label="Bu konunun bölümleri" className="flex gap-x-5 gap-y-2 flex-wrap text-sm">
            <a className="misto-link-gold" href="#anlatim">Anlatım</a>
            <a className="misto-link-gold" href="#tablolar">Karşılaştırmalar</a>
            <a className="misto-link-gold" href="#vakalar">Çözümlü vakalar</a>
            <a className="misto-link-gold" href="#sorular">Konu testi</a>
            <a className="misto-link-gold" href="#kaynaklar">Kaynaklar</a>
          </nav>
        )}
      >
        <div id="anlatim" className="misto-hero-card p-5 sm:p-8 space-y-7 scroll-mt-24">
          {lesson.sections.map(section => (
            <section key={section.title} className="max-w-3xl space-y-3">
              <h2 data-summary-block className="font-serif-editorial text-2xl">{trackedBlocks[blockIndex++]}</h2>
              {section.paragraphs.map(paragraph => (
                <p data-summary-block key={paragraph} className="leading-[1.85]">{trackedBlocks[blockIndex++]}</p>
              ))}
            </section>
          ))}
        </div>
      </SummaryAudio>
      <section id="tablolar" className="space-y-5 scroll-mt-24">
        <h2 className="font-serif-editorial text-2xl">Karşılaştırmalar</h2>
        {tables.map(table => (
          <div className="misto-card p-4 sm:p-5 min-w-0" key={table.title}>
            <div className="max-w-full overflow-x-auto" role="region" aria-label={table.title} tabIndex={0}>
              <table className="w-full text-sm text-left">
                <caption className="text-left font-semibold text-base mb-3">{table.title}</caption>
                <thead><tr>{table.headers.map((header, i) => <th key={i} scope="col" className="p-2 align-top" style={{ background: "var(--accent-soft)" }}>{header}</th>)}</tr></thead>
                <tbody>{table.rows.map((row, i) => <tr key={i} className="border-b" style={{ borderColor: "var(--line)" }}>
                  {row.map((cell, j) => j === 0
                    ? <th scope="row" key={j} className="p-2 align-top font-medium">{cell}</th>
                    : <td key={j} className="p-2 align-top leading-relaxed">{cell}</td>)}
                </tr>)}</tbody>
              </table>
            </div>
            {table.caption && <p className="mt-2 text-sm">{table.caption}</p>}
          </div>
        ))}
        {unit.slug === "teknik-guvenlik" && ["M12-T46", "M12-T47"].map(id => {
          const symbols = LESSON_SYMBOLS[id]!;
          return <section key={id} className="misto-card p-5 space-y-3">
            <h3 className="font-serif-editorial text-xl">{symbols.title}</h3><p className="text-sm leading-relaxed">{symbols.introduction}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {symbols.signs.map(sign => <figure key={sign.file} className="space-y-2"><Image src={"/egitim/" + sign.file + ".png"} width={72} height={72} className="h-16 w-16 object-contain" alt={sign.shape} /><figcaption className="text-sm">{sign.name}</figcaption></figure>)}
            </div>
          </section>;
        })}
      </section>
      <section id="vakalar" className="space-y-3 scroll-mt-24">
        <h2 className="font-serif-editorial text-2xl">Çözümlü vakalar</h2>
        {lesson.topicIds.map(id => {
          const exercise = LESSON_EXERCISES[id];
          return <section key={id} className="misto-card p-5 space-y-3">
            <h3 className="font-semibold">{exercise.title}</h3>
            {id === "M12-T46" && <div className="flex gap-4 items-center">
              <Image src="/egitim/yaya-yolu.png" width={64} height={64} alt="Mavi daire içinde yürüyen kişi" />
              <Image src="/egitim/acil-cikis.png" width={88} height={56} alt="Yeşil zemin üzerinde kapıya yönelen kişi ve sol ok" />
            </div>}
            <p className="leading-relaxed">{exercise.question}</p>
            <details><summary className="cursor-pointer misto-link-gold text-sm">Çözümü oku</summary>
              <p className="mt-3 max-w-3xl leading-relaxed">{exercise.answer}</p>
            </details>
          </section>;
        })}
      </section>
      <div id="sorular" className="scroll-mt-24">
        <SummaryQuiz slug={slug} questions={lesson.questionIds.map(id => QUESTION_BY_ID[id])} />
      </div>
      <details id="kaynaklar" className="misto-card p-5 scroll-mt-24">
        <summary className="cursor-pointer font-semibold">Bu konunun kaynakları</summary>
        <ul className="list-disc pl-5 mt-3 space-y-2 text-sm">{lesson.sources.map(key => {
          const source = PRIMARY_SOURCES[key];
          return <li key={key}><a className="misto-link-gold" href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>;
        })}</ul>
      </details>
      <footer className="flex flex-wrap justify-between gap-4 items-center">
        <SummaryReadButton slug={slug} />
        <Link href={next ? "/ozet-calisma/" + next.slug : "/ozet-calisma/karma-prova"} className="misto-btn-secondary">
          {next ? next.title : "Karma prova"} →
        </Link>
      </footer>
    </article>
  );
}
