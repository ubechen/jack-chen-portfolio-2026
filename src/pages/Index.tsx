import { moldmageStatus } from "@/content/projectStatus";
import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import JackAbout from "@/assets/portrait-jack.webp";
import moldmageWorkbench from "@/assets/moldmage-generic-final-review.jpg";

const title = "陳泰運 Jack Chen｜B2B／AI 產品經理求職作品集";
const description = "陳泰運具 8 年以上科技產品設計經驗。透過 MoldMage 與建名精密的現場驗證，以及 AI PC、服務型機器人等案例，呈現產品選題、需求取捨與驗證方法。";
const workPrinciples = [
  {
    title: "找出值得先解的問題",
    description: "我會請使用者帶我走一次工作流程。建名業助提到圖面整理不完，下一位同事就無法開始估價，這讓我們有了選題的依據。",
  },
  {
    title: "和團隊定下第一版",
    description: "在 MoldMage，我們把第一版的終點定在「業助能交出可估價的檔案」，把客戶追蹤留到之後。",
  },
  {
    title: "追蹤試用之後的選擇",
    description: "做 Angleasy 時，我參與了產品從提案、試用到結束的過程。後來做 MoldMage，我更在意一個問題：業助處理下一筆真實詢價時，還會不會主動打開這個工具？",
  },
];

const Index = () => (
  <div className="min-h-screen">
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href="https://taiyun.design/" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="https://taiyun.design/images/og-home-b2b-ai.png" />
      <meta property="og:image:alt" content="陳泰運 Jack Chen 的 B2B／AI 產品經理求職作品集與 MoldMage 案例" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://taiyun.design/" />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:site_name" content="Jack Chen Portfolio" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://taiyun.design/images/og-home-b2b-ai.png" />
    </Head>
    <Navigation />

    <main>
      <section aria-labelledby="home-intro" className="border-b border-border bg-muted/30 px-6 pb-12 pt-20 md:pb-16 md:pt-28">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12">
          <div className="min-w-0 lg:py-10 lg:pr-4">
            <p className="text-lg font-semibold text-foreground">陳泰運 Jack Chen</p>
            <p className="mt-3 text-base font-semibold text-primary">B2B／AI 產品經理</p>
            <h1 id="home-intro" className="mt-5 text-3xl font-bold leading-[1.35] tracking-tight text-foreground md:text-4xl md:leading-[1.35] lg:text-[2.75rem] lg:leading-[1.35]">
              我幫團隊找出企業流程裡最值得用 AI 改善的一步。
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              我有 8 年以上科技產品設計經驗，在緯創做過服務型機器人、無人機控制站與 AI PC 研究。我習慣先看使用者怎麼工作，再和團隊定下第一版，帶回現場驗證。
            </p>
            <Button asChild variant="heroOutline" size="lg" className="mt-6">
              <Link to="/resume"><span className="relative z-10">查看履歷</span><ArrowRight aria-hidden="true" className="relative z-10" /></Link>
            </Button>
          </div>

          <article id="projects" aria-labelledby="moldmage-feature-title" className="min-w-0 scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6">
            <Link to="/project/moldmage" className="block rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
              <p className="text-sm font-semibold text-primary">MoldMage 模法具人</p>
              <h2 id="moldmage-feature-title" className="mt-2 text-xl font-bold leading-snug md:text-2xl">讓模具廠業務助理更快備妥報價圖面</h2>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">專案組長 · 產品規劃與 UX</p>
            <figure className="my-4">
              <div className="overflow-hidden rounded-lg border border-border bg-muted/50">
                <img
                  src={moldmageWorkbench}
                  alt="MoldMage 圖面工作台：工程圖、註記與完稿確認功能，Generic 1.1 示範資料"
                  width={1394}
                  height={1005}
                  className="mx-auto h-auto max-h-56 w-full object-contain"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">MoldMage 圖面工作台，Generic 1.1 示範資料</figcaption>
            </figure>
            <p className="text-base leading-relaxed text-muted-foreground">
              我帶領六人團隊和建名精密合作。從客戶追蹤、行政作業和圖面整理之中，我們先選了會卡住估價的圖面處理，把遮蔽、翻譯核對和匯出接成一段流程。
            </p>
            <div className="mt-4 space-y-2 rounded-lg border-l-2 border-primary bg-primary/5 p-4" aria-label="現場初測結果與條件">
              <p className="text-sm leading-relaxed text-foreground">同一位業助處理相同兩張圖，既有工具<strong className="font-semibold">約 9 分鐘</strong>，MoldMage <strong className="font-semibold">不到 6 分鐘</strong>。</p>
              <p className="text-sm leading-relaxed text-muted-foreground">這次計時涵蓋圖面操作，完整翻譯返工工時仍待驗證。</p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{moldmageStatus.summary}</p>
            <Button asChild variant="heroOutline" size="lg" className="mt-4 w-full sm:w-auto">
              <Link to="/project/moldmage"><span className="relative z-10">閱讀 MoldMage 案例</span><ArrowRight aria-hidden="true" className="relative z-10" /></Link>
            </Button>
          </article>
        </div>
      </section>

      <Projects layout="homepage" />

      <section id="about-me" aria-labelledby="home-about-title" className="scroll-mt-24 bg-muted/50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-center gap-5 md:gap-6">
            <img src={JackAbout} alt="Jack Chen 陳泰運" width={96} height={96} loading="lazy" className="h-20 w-20 rounded-full object-cover md:h-24 md:w-24" />
            <h2 id="home-about-title" className="text-3xl font-bold text-foreground md:text-4xl">我怎麼做產品</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {workPrinciples.map((principle) => (
              <div key={principle.title} className="grid gap-3 py-7 md:grid-cols-[1fr_2fr] md:gap-12">
                <h3 className="text-xl font-semibold text-foreground">{principle.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{principle.description}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="heroOutline" size="lg" className="mt-8">
            <Link to="/about"><span className="relative z-10">了解我的工作方式</span><ArrowRight aria-hidden="true" className="relative z-10" /></Link>
          </Button>
          <Link to="/workshop" state={{ source: 'traditional_home' }} className="mt-3 flex w-fit items-center gap-2 min-h-11 text-sm font-semibold text-muted-foreground hover:underline">
            Jack 工作室 · 資源與合作 <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>

    <Contact
      title="我希望加入的團隊"
      description="我想做能改善企業日常工作的 AI 產品，從選題、驗證一路參與到客戶開始使用。我期待能直接接觸客戶，和工程、設計及業務一起排優先順序，也能在交付後聽到第一線回饋，繼續把產品做好。"
      emailLabel="聯絡 Jack"
      prioritizeContact
    />
  </div>
);

export default Index;
