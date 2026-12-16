import { patents } from "@/content/productReferences";
import { moldmageStatus } from "@/content/projectStatus";
import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { ArrowRight, Download, ExternalLink, Linkedin, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const title = "陳泰運 Jack Chen 履歷｜B2B／AI 產品經理求職作品集";
const description = "陳泰運具 8 年以上科技產品設計經驗，帶領 MoldMage 團隊與建名精密合作，負責需求定義、PRD、開發協作及現場驗證。";
const summary = "我有 8 年以上科技產品設計經驗，做過服務型機器人、穿戴裝置與 AI PC。近期帶領六人團隊與建名精密合作，從報價流程選題到現場實測。希望加入能直接接觸企業使用者的 B2B／AI 產品團隊。";
const sectionClass = "border-t border-border py-10 md:py-12 print:break-inside-auto print:py-6";
const headingClass = "mb-7 text-balance text-2xl font-bold leading-snug text-foreground md:text-3xl md:leading-snug print:break-after-avoid";

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "陳泰運 Jack Chen",
  alternateName: "Jack Chen",
  url: "https://taiyun.design/resume",
  address: { "@type": "PostalAddress", addressLocality: "台北", addressCountry: "TW" },
  sameAs: ["https://www.linkedin.com/in/tai-yun-chen/"],
  description: `${description}求職方向為產品經理，聚焦 B2B 企業軟體與 AI 應用。`,
};

const wistronProjects = [
  {
    title: "Wifundity 服務型機器人",
    label: "Wifundity AMR",
    path: "/project/amr-robot",
    description: "參與 4 類服務型機器人產品開發，負責管理後台 3 項關鍵功能與機器人端 App 體驗。與 PM、工程及工業設計團隊根據賣場、飯店、醫院的使用回饋，調整第二代操作流程。",
  },
  {
    title: "Angleasy 穿戴式動作訓練系統",
    label: "Angleasy",
    path: "/project/angleasy",
    description: "在緯創黑客松發起「每日膝」，為需要膝部復健或受膝痛困擾的人構想抬腿訓練課程。以概念發起人和設計師身分，從研究、App／Web 設計一路參與到合作試用及專案結束。研究過程中拜訪 19 位以上專業人士及 10 家以上廠商。我也是關節彎曲狀態判定和運動器材智慧升級兩項專利的共同發明人。",
  },
  {
    title: "AI PC 前期研究",
    label: "AI PC",
    path: "/project/ai-pc",
    description: "以 3 個使用情境整理 10 項功能的優先順序，讓 PM 能向客戶提案，設計與工程團隊也能比較不同技術方向。",
  },
  {
    title: "無人機地面控制站",
    label: "Drone",
    path: "/project/drone",
    description: "整合實體搖桿與觸控介面，與飛手及研發團隊核對任務流程、資訊順序和控制配置。",
  },
];

const otherExperience = [
  {
    company: "台北數位集團 Taipei Digital Group",
    role: "Senior Web Designer",
    period: "2014.01–2016.07",
    description: "交付並維護 20 多個企業網站，負責 RWD 切版、CMS 模板與活動頁設計，和行銷協作調整網站內容與 SEO。",
  },
  {
    company: "宇威數位設計 UrWay",
    role: "Visual Designer",
    period: "2008.12–2009.12",
    description: "一年內完成 40 多項互動網站與品牌視覺專案，同時擔任客戶窗口，負責需求確認與提案。",
  },
  {
    company: "約聘教學經歷｜Reborn Academy",
    role: "UI／UX Design Mentor",
    period: "2021.09–2022.03",
    description: "透過工作坊、一對一諮詢與作品集回饋，指導學生練習產品設計流程與跨部門溝通。",
  },
];

const Resume = () => {
  const handleDownloadResume = async () => {
    try {
      // Preserve the existing filename and support deployment under a BASE_URL subpath.
      const base = import.meta.env.BASE_URL || "/";
      const url = `${base.replace(/\/$/, "")}/Resume_Tai-Yun_Chen_Jack_tw.pdf`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch resume: ${res.status}`);
      const blobUrl = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "Resume_Tai-Yun_Chen_Jack_tw.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error(error);
      toast("下載失敗，請稍後再試", { duration: 2000 });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://taiyun.design/resume" />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta name="author" content="陳泰運 Jack Chen" />
        <meta property="og:locale" content="zh_TW" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://taiyun.design/resume" />
        <meta property="og:site_name" content="Jack Chen Portfolio" />
        <meta property="og:image" content="https://taiyun.design/portrait-jack.webp" />
        <meta property="og:image:alt" content="陳泰運 Jack Chen" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://taiyun.design/portrait-jack.webp" />
        <script type="application/ld+json">{JSON.stringify(jsonLdData)}</script>
      </Head>
      <Navigation />

      <main className="mx-auto max-w-4xl px-6 pb-16 pt-24 md:pt-28 print:pb-0">
        <section aria-labelledby="resume-name" className="pb-10 md:pb-12 print:break-inside-auto print:pb-6">
          <h1 id="resume-name" className="text-4xl font-bold leading-snug text-foreground md:text-5xl">Resume 履歷</h1>
          <h2 className="mt-4 text-xl font-semibold text-foreground md:text-2xl">陳泰運 Jack Chen</h2>
          <p className="mt-3 text-balance text-lg font-semibold leading-relaxed text-primary md:text-xl">求職方向｜產品經理 · B2B 企業軟體與 AI 應用</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground md:gap-4">
            <span className="flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4" />台北，台灣</span>
            <Button asChild variant="contactLink" size="sm" className="text-muted-foreground">
              <a href="mailto:taiyun0614@gmail.com"><span className="relative z-10 flex items-center gap-1.5"><Mail aria-hidden="true" className="h-4 w-4" />Email<span className="hidden print:inline">：taiyun0614@gmail.com</span></span></a>
            </Button>
            <Button asChild variant="contactLink" size="sm" className="text-muted-foreground">
              <a href="https://www.linkedin.com/in/tai-yun-chen/" target="_blank" rel="noopener noreferrer"><span className="relative z-10 flex items-center gap-1.5"><Linkedin aria-hidden="true" className="h-4 w-4" />LinkedIn</span></a>
            </Button>
          </div>
          <Button onClick={handleDownloadResume} variant="heroOutline" size="lg" className="mt-6 text-lg print:hidden">
            <span className="relative z-10 flex items-center gap-2"><Download aria-hidden="true" className="h-4 w-4 shrink-0" />下載履歷 PDF</span>
          </Button>
        </section>

        <section aria-labelledby="moldmage-resume-title" className={sectionClass}>
          <p className="mb-3 text-sm font-semibold text-primary">近期企業合作</p>
          <h2 id="moldmage-resume-title" className={headingClass}>MoldMage 模法具人</h2>
          <div className="mb-6 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p className="text-base font-semibold text-foreground">六人團隊組長 · 產品規劃與 UX</p>
            <p>緯育 TibaMe 企業合作專題 × 建名精密</p>
            <p>2026.07–10 課程專題，結訓後持續與企業迭代</p>
            <p><span className="inline-block rounded-md bg-primary/5 px-3 py-1 font-medium text-primary">{moldmageStatus.label}</span><small className="ml-3 text-muted-foreground">核對日 {moldmageStatus.checkedAt}</small></p>
          </div>
          <ul className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <li><strong className="font-semibold text-foreground">選題與取捨：</strong>透過兩次企業訪談和流程觀察，發現圖面整理不及會延後送估價。我和團隊將第一版定在「業助能交出可供估價的檔案」，先把客戶追蹤與其他行政需求往後排。</li>
            <li><strong className="font-semibold text-foreground">規劃與協作：</strong>負責 PRD、功能優先順序、分工與進度，協調開發和測試。工程註記由 AI 協助翻譯，業助可比對原文、核對後再匯出。</li>
            <li><strong className="font-semibold text-foreground">驗證與迭代：</strong>同一位業助處理相同兩張圖，原工具合計約 9 分鐘，MoldMage 不到 6 分鐘。這次是圖面操作初測，完整譯文修正與核對工時仍待驗證。團隊持續改善工程翻譯及 PDF 匯出。</li>
          </ul>
          <Button asChild variant="heroOutline" size="lg" className="mt-5 text-lg">
            <Link to="/project/moldmage"><span className="relative z-10 flex items-center gap-2">MoldMage<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span></Link>
          </Button>
        </section>

        <section aria-labelledby="experience-title" className={sectionClass}>
          <h2 id="experience-title" className={headingClass}>Work Experience｜工作經歷</h2>
          <article aria-labelledby="wistron-title" className="rounded-lg border border-border bg-card p-6">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:justify-between md:gap-6 print:break-after-avoid">
              <div>
                <h3 id="wistron-title" className="text-xl font-semibold text-foreground">緯創資通 Wistron</h3>
                <p className="mt-1 text-base font-medium text-foreground">技術副理，Product／UX Design</p>
              </div>
              <div className="shrink-0 space-y-1 text-sm leading-relaxed text-muted-foreground md:text-right">
                <p>實際工作期間 2016.07–2025.02</p>
                <p>留職停薪 2025.02–2026.05</p>
              </div>
            </div>
            <ul className="space-y-6">
              {wistronProjects.map((project) => (
                <li key={project.path}>
                  <h4 className="mb-2 text-base font-semibold print:break-after-avoid">{project.title}</h4>
                  <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>
                  <Button asChild variant="heroOutline" className="mt-3">
                    <Link to={project.path}><span className="relative z-10 flex items-center gap-2">{project.label}<ArrowRight aria-hidden="true" className="h-4 w-4" /></span></Link>
                  </Button>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground">Wi-Thrive 緯你同行｜ESG 桌遊體驗與視覺設計</p>
              <Button asChild variant="heroOutline" className="mt-3">
                <Link to="/project/esg-board-game"><span className="relative z-10 flex items-center gap-2">Wi-Thrive<ArrowRight aria-hidden="true" className="h-4 w-4" /></span></Link>
              </Button>
            </div>
          </article>
          <div className="mt-8 space-y-8">
            {otherExperience.map((job) => (
              <article key={job.company} className="rounded-lg border border-border bg-card p-6 print:break-inside-avoid">
                <div className="mb-3 flex flex-col gap-2 md:flex-row md:justify-between md:gap-6 print:break-after-avoid">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{job.company}</h3>
                    <p className="mt-1 text-base text-foreground">{job.role}</p>
                  </div>
                  <p className="shrink-0 text-sm text-muted-foreground">{job.period}</p>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground">{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="skills-title" className={sectionClass}>
          <h2 id="skills-title" className={headingClass}>Skills｜專業能力</h2>
          <ul className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <li><strong className="font-semibold text-foreground">產品規劃與交付：</strong>企業訪談、流程觀察、需求定義、PRD、第一版範圍與優先順序、跨職能分工及現場驗證。</li>
            <li><strong className="font-semibold text-foreground">AI 應用與產品設計：</strong>辨識工作流程中的 AI 使用機會、規劃人工核對與修正流程、設計原型與易用性測試、軟硬體整合。</li>
            <li><strong className="font-semibold text-foreground">常用工具：</strong>ChatGPT、Codex、Figma／FigJam、Notion、GitHub、HTML／CSS。</li>
          </ul>
        </section>

        <section aria-labelledby="qualifications-title" className={sectionClass}>
          <h2 id="qualifications-title" className={headingClass}>Certifications &amp; Patents｜證照與專利</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Certifications｜證照</h3>
              <ul className="space-y-3 text-base leading-relaxed text-muted-foreground">
                <li>經濟部 iPAS｜AI 應用規劃師 初級（2025.11）</li>
                <li>資策會｜生成式 AI 能力認證（2025.11）</li>
              </ul>
            </div>
            <div id="patents" className="scroll-mt-28 md:scroll-mt-44">
              <h3 className="mb-2 text-lg font-semibold text-foreground">Patents｜專利</h3>
              <p className="font-medium text-foreground">三項產品發明的共同發明人</p>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground" lang="en">
                Co-inventor of 3 product invention families. Patents granted across Taiwan, the United States, Europe, Japan and China.
              </p>
              <ul className="space-y-5">
                {patents.map((patent) => (
                  <li key={patent.title} className="break-words print:break-inside-avoid">
                    <a href={patent.href} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                      {patent.label}
                      <ExternalLink aria-hidden="true" className="h-4 w-4 print:hidden" />
                      <span className="sr-only">美國專利紀錄（另開分頁）</span>
                    </a>
                    <p lang="en" className="mt-1 text-sm font-medium leading-relaxed text-foreground">{patent.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{patent.numbers}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="education-title" className={sectionClass}>
          <h2 id="education-title" className={headingClass}>Education｜學歷</h2>
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-card p-6 print:break-inside-avoid">
              <h3 className="text-lg font-semibold text-foreground">國立臺北科技大學</h3>
              <p className="text-muted-foreground">創新設計研究所碩士</p>
              <p className="mt-1 text-sm text-muted-foreground">2010–2013</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 print:break-inside-avoid">
              <h3 className="text-lg font-semibold text-foreground">國立臺灣藝術大學</h3>
              <p className="text-muted-foreground">視覺傳達設計學系學士</p>
              <p className="mt-1 text-sm text-muted-foreground">2003–2007</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="languages-title" className={sectionClass}>
          <h2 id="languages-title" className={headingClass}>Languages｜語言</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">中文母語；英文可閱讀技術文件、撰寫簡報。</p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resume;
