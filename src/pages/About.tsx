import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Linkedin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import portraitImage from "@/assets/portrait-jack.webp";

const title = "How I Work｜B2B／AI 產品工作方式｜陳泰運 Jack Chen";
const description = "陳泰運以 MoldMage、Angleasy 與 AI PC 的實務經驗，說明如何從企業工作流程選題、界定 AI 與人工核對的分工，並規劃試用後的驗證。";
const paragraphClass = "text-lg leading-relaxed text-muted-foreground";
const headingClass = "mb-8 text-balance text-2xl font-bold leading-snug text-foreground md:text-3xl md:leading-snug";

const MediumIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>
);

const About = () => (
  <div className="min-h-screen">
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href="https://taiyun.design/about" />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content="https://taiyun.design/about" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:site_name" content="Jack Chen Portfolio" />
      <meta property="og:image" content="https://taiyun.design/portrait-jack.webp" />
      <meta property="og:image:alt" content="陳泰運 Jack Chen" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://taiyun.design/portrait-jack.webp" />
    </Head>
    <Navigation />

    <main>
      <section aria-labelledby="about-title" className="border-b border-border bg-muted/30 px-6 pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-start justify-between gap-6 md:gap-10">
            <div className="min-w-0">
              <h1 id="about-title" className="text-4xl font-bold leading-snug text-foreground md:text-5xl">How I Work</h1>
              <p className="mt-4 text-xl font-semibold leading-snug text-foreground md:text-2xl">我怎麼和團隊做產品決定</p>
            </div>
            <img src={portraitImage} alt="陳泰運 Jack Chen" width={112} height={112} className="h-16 w-16 shrink-0 rounded-full object-cover md:h-28 md:w-28" />
          </div>
          <p className={`${paragraphClass} mt-6`}>我是陳泰運 Jack，有 8 年以上科技產品設計經驗，現在想做的是 <span className="whitespace-nowrap">B2B／AI 產品經理</span>。我習慣請客戶拿一件最近做過的工作，帶我從頭走一次。看見誰在等、誰得重做、最後由誰確認，才比較有把握和團隊決定第一版該做什麼。</p>
          <Button asChild variant="heroOutline" size="lg" className="mt-5 text-lg">
            <Link to="/resume"><span className="relative z-10 flex items-center gap-2">查看履歷<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span></Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="scope-title" className="px-6 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="scope-title" className={headingClass}>看一筆真實工作，找出先做哪一段</h2>
          <div className="space-y-6">
            <p className={paragraphClass}>和建名精密談 MoldMage 時，我們聽到三個需求：整理報價圖面、追蹤客戶，以及減少行政工作。業務助理提到，詢價集中時，圖面來不及整理，就不能及時交給下一位同事估價。這讓我知道，慢在業助手上的那一步，也會影響後面的人何時能開工。</p>
            <p className={paragraphClass}>我擔任六人團隊的組長，和團隊把第一版的範圍定在<strong className="font-semibold text-foreground">「收到圖面，到交出一份能送估價的檔案」</strong>。客戶追蹤留到後面。這個範圍有一個好處：業助可以拿手邊的圖直接試，我們也看得出哪一步還需要改。</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="review-title" className="bg-muted/40 px-6 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="review-title" className={headingClass}>決定 AI 做哪一步，也決定誰來確認</h2>
          <div className="space-y-6">
            <p className={paragraphClass}>MoldMage 可以協助處理工程圖上的外文註記。一個工程詞翻錯，下一位同事就可能看錯圖意。我們把<strong className="font-semibold text-foreground">原文和建議譯文放在一起</strong>，讓業助可以核對，再決定要留下哪個版本。原先考慮的多人審核，也依建名的實際分工調整，讓負責這份圖面的人能自己確認並匯出。</p>
            <p className={paragraphClass}>這是我規劃 AI 功能時會和工程、使用者一起談清楚的事：哪個步驟讓工具代勞最有價值？結果有疑義時，誰看得出來，又能在哪裡改回來？</p>
          </div>
          <Button asChild variant="heroOutline" size="lg" className="mt-6 text-lg">
            <Link to="/project/moldmage#what-we-did"><span className="relative z-10 flex items-center gap-2">MoldMage 案例<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span></Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="validation-title" className="px-6 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="validation-title" className={headingClass}>把省下的時間算完整，再看下一次會不會用</h2>
          <div className="space-y-6">
            <p className={paragraphClass}>一位建名業助用相同兩張工程圖比較兩種工具。兩張圖合計，原工具<strong className="font-semibold text-foreground">約 9 分鐘</strong>，MoldMage <strong className="font-semibold text-foreground">不到 6 分鐘</strong>。初測當時譯文仍需修正，完整的修正與核對工時還要驗證。下一次我想記錄的是：業助能否獨立完成一筆真實詢價？哪一步會切回舊工具？把重做的時間算進去，還能省下多少？</p>
            <p className={paragraphClass}>我會這樣問，也跟以前做 Angleasy 有關。我在緯創黑客松提出「每日膝」，從有膝部復健需求或受膝痛困擾者的抬腿訓練課程開始，以設計師身分一路參與到場域試用和專案結束。現在回看，我希望在試用前就和夥伴約好，下次要回來看哪個行為。譬如治療師再次帶訓練時，會不會主動打開前一次的紀錄？</p>
          </div>
          <Button asChild variant="heroOutline" size="lg" className="mt-6 text-lg">
            <Link to="/project/angleasy"><span className="relative z-10 flex items-center gap-2">Angleasy 案例<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span></Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="collaboration-title" className="bg-muted/40 px-6 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="collaboration-title" className={headingClass}>和我一起工作</h2>
          <div className="space-y-6">
            <p className={paragraphClass}>討論時，我通常會先聽完不同角色的顧慮，再把需要決定的事整理出來。在緯創研究下一代 AI PC 時，我把 10 項功能排出優先順序，整理成 3 個使用情境。PM 可以拿去提案，設計與工程同事也能對著同一個情境，討論哪個方向值得先試。</p>
            <p className={paragraphClass}>我想加入能直接接觸企業使用者的團隊，和工程、設計及業務一起排優先順序，也能在交付後回到現場，看到客戶真正怎麼用。</p>
          </div>
          <Button asChild variant="heroOutline" size="lg" className="mt-6 text-lg">
            <Link to="/project/ai-pc"><span className="relative z-10 flex items-center gap-2">AI PC 案例<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span></Link>
          </Button>
          <div className="mt-10 border-t border-border pt-8">
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild variant="contactLink" size="lg" className="text-lg">
                <a href="mailto:taiyun0614@gmail.com"><span className="relative z-10 flex items-center gap-2"><Mail aria-hidden="true" className="h-5 w-5" />聯絡 Jack</span></a>
              </Button>
              <Button asChild variant="contactLink" size="lg" className="text-lg">
                <a href="https://www.linkedin.com/in/tai-yun-chen/" target="_blank" rel="noopener noreferrer"><span className="relative z-10 flex items-center gap-2"><Linkedin aria-hidden="true" className="h-5 w-5" />LinkedIn</span></a>
              </Button>
              <Button asChild variant="contactLink" size="lg" className="text-lg">
                <a href="https://medium.com/@taiyunchen" target="_blank" rel="noopener noreferrer"><span className="relative z-10 flex items-center gap-2"><MediumIcon />Medium</span></a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;
