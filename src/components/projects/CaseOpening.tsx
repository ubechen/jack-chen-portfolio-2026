import { ArrowLeft, ArrowDown, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { moldmageStatus } from "@/content/projectStatus";
import { cn } from "@/lib/utils";

type Neighbour = { id: string; title: string };
type Case = {
  title: string;
  subtitle: string;
  role: string;
  type: string;
  duration: string;
  summary: string;
  heroImage: string;
  prevProject: Neighbour;
  nextProject: Neighbour;
};

export default function CaseOpening({ project, isMoldMage }: { project: Case; isMoldMage: boolean }) {
  const [name, product] = project.title.split("｜");
  const arrow = "grid size-11 place-items-center rounded-full border border-[#152f4b]/15 hover:border-[#152f4b] focus-visible:outline-offset-2";
  return (
    <section aria-labelledby="case-name" className="border-b border-border bg-[#f7f9fa] px-5 pb-9 pt-[76px] text-[#152f4b] md:px-8 md:pb-16 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between md:mb-9">
          <Link to="/index-backup#projects" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold hover:underline">
            <ArrowLeft aria-hidden className="size-4" />全部作品
          </Link>
          <div className="flex gap-2">
            <Link to={`/project/${project.prevProject.id}`} aria-label={`上一個專案：${project.prevProject.title}`} title={project.prevProject.title} className={arrow}>
              <ChevronLeft aria-hidden className="size-5" />
            </Link>
            <Link to={`/project/${project.nextProject.id}`} aria-label={`下一個專案：${project.nextProject.title}`} title={project.nextProject.title} className={arrow}>
              <ChevronRight aria-hidden className="size-5" />
            </Link>
          </div>
        </div>
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <h1 id="case-name" className="text-[clamp(1.75rem,8.7vw,2.125rem)] font-bold leading-tight md:text-[2.625rem] xl:text-5xl">{name}</h1>
            <p className="mt-1 text-base font-medium text-[#506379] md:text-xl">{product}</p>
            <p className="mt-4 md:mt-5 border-l-4 border-[#ffbf24] pl-3 text-[15px] font-semibold leading-6 md:text-base">{project.role}</p>
            <h2 className="mt-4 md:mt-6 text-balance text-[21px] font-bold leading-snug md:text-2xl">{project.subtitle}</h2>
            <p className="mt-2 text-base leading-[1.75] text-[#374d63] md:text-lg">{project.summary}</p>
            {isMoldMage ? (
              <div className="mt-4 md:mt-5 space-y-1.5 border-t border-[#152f4b]/15 pt-4">
                <p className="text-[15px] font-semibold leading-relaxed md:text-base">{moldmageStatus.trial}</p>
                <p className="text-sm leading-relaxed text-[#506379]">{moldmageStatus.limit}</p>
                <p className="text-sm leading-relaxed text-[#506379]">{moldmageStatus.summary}</p>
              </div>
            ) : (
              <p className="mt-4 md:mt-5 border-t border-[#152f4b]/15 pt-4 text-[15px] leading-relaxed text-[#506379]">
                我在緯創黑客松提出「每日膝」，後續參與穿戴裝置研究、App 與網站設計及場域試用。專案歷時約四年，現已結束。
              </p>
            )}
            <a href={isMoldMage ? "#what-we-did" : "#resources"}
              className="mt-4 md:mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#152f4b] px-5 text-sm font-semibold text-white hover:bg-[#24516e] focus-visible:outline-offset-4">
              {isMoldMage ? <><ArrowDown aria-hidden className="size-4" />看操作流程與初測</> : <><Play aria-hidden className="size-4" />產品影片與專利</>}
            </a>
          </div>
          <figure className={cn("min-w-0", !isMoldMage && "lg:order-first")}>
            <img src={project.heroImage} {...{ fetchpriority: 'high' }}
              className="h-auto w-full rounded-xl border border-[#152f4b]/10 bg-white"
              width={isMoldMage ? 1394 : 1800} height={isMoldMage ? 1005 : 1280}
              alt={isMoldMage ? "MoldMage 圖面工作台，顯示工程圖註記、遮蔽與人工確認" : "Angleasy 的兩顆穿戴式感測器、綁帶與顯示訓練紀錄的手機"} />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm leading-relaxed text-[#506379]">
              <span>{project.type}</span><span>{project.duration}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
