import { Plus } from 'lucide-react';
import { followUps } from '@/content/caseQuestions';
import { Link } from 'react-router-dom';
import { cases, type CaseId } from '@/content/search';

export default function CaseNotes({ projectId }: { projectId: string }) {
  const id = projectId as CaseId;
  const item = cases[id];
  if (!item) return null;
  const { question, answer, related } = item;
  const link = 'font-semibold text-[#174d77] underline-offset-4 hover:underline';
  return (
    <section id="product-decision" aria-labelledby="decision-title" className="scroll-mt-24 border-b border-border px-5 py-7 md:px-8 md:py-9">
      <div className="mx-auto max-w-4xl">
        <h2 id="decision-title" className="text-xl font-bold leading-snug text-foreground md:text-2xl">{question}</h2>
        <p className="mt-3 text-base leading-7 text-foreground/80 md:text-lg md:leading-8">{answer}</p>
        <div className="mt-5 divide-y divide-border border-y border-border">
          {followUps[id].map(({ question, answer, section, link: label }) => (
            <details key={question} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold leading-6 text-[#174d77] [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden="true" className="size-4 shrink-0 group-open:rotate-45" />
              </summary>
              <p className="pb-2 leading-7 text-foreground/80">{answer}</p>
              <a className={link + ' inline-block pb-4 pt-1 text-sm'} href={'#' + section}>{label} ↓</a>
            </details>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-3 text-sm leading-6">
          <Link className={link} to="/about/" rel="author">作者 · Jack Chen 陳泰運</Link>
          <Link className={link} to="/resume/">查看履歷</Link>
          <Link className={link} to={related === 'resources' ? '/workshop/resources/' : '/project/' + related + '/'}>
            延伸閱讀 · {related === 'resources' ? 'ChatGPT 食品包裝設計練習' : cases[related].name}
          </Link>
        </div>
      </div>
    </section>
  );
}
