import ScrollReveal from "@/components/ScrollReveal";
import ZoomableImage from "@/components/ZoomableImage";
import { ArrowRight, ExternalLink, Facebook, Globe, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { angleasyFacebook, angleasyVideos } from "@/content/productReferences";
import solutions from "@/assets/angleasy-solutions.png";

const paragraphClass = "text-lg text-muted-foreground leading-relaxed";
const headingClass = "text-3xl md:text-4xl font-bold mb-12 text-foreground";
const subtitleClass = "block text-xl font-normal text-muted-foreground mt-2 leading-relaxed";

const AngleasyContent = () => (
  <>
    <ScrollReveal delay={100}>
      <section id="overview" aria-labelledby="angleasy-overview" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="angleasy-overview" className={headingClass}>
            1. Overview
            <span className={subtitleClass}>「每日膝」為什麼從抬腿練習開始</span>
          </h2>
          <div className="space-y-8"><ZoomableImage className="[&_img]:aspect-[1100/782]" src={`${import.meta.env.BASE_URL}exhibit/angleasy-reference.jpg`} alt="Angleasy 兩顆感測器、綁帶與手機實物" figcaption="我在黑客松提出『每日膝』，後來以設計師身分，跟著它走到穿戴裝置、場域試用和專案結束。" />
            <p className={paragraphClass}>「每日膝」起初聚焦在膝部訓練。對需要膝部復健或受膝痛困擾的人，我們想把抬腿練習編成可以跟著做的課程。這個具體的對象和動作，是整個產品的起點。</p>
            <p className={paragraphClass}>後來，團隊把應用延伸到更多動作訓練情境。Angleasy 把兩顆穿戴式感測器和 App 接在一起。練習時可以看到角度與次數，專業人員也能標記特定位置，回看前後紀錄。這讓同一組動作資料，在訓練當下和訓練結束後各有用途。</p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="my-role" aria-labelledby="angleasy-role" className="py-16 md:py-24 px-4 md:px-6 bg-muted/60 shadow-sm scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="angleasy-role" className={headingClass}>
            2. My Role
            <span className={subtitleClass}>我發起提案，也負責把產品說給現場的人聽</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>「每日膝」的概念驗證獲得支持後，專案經理和研發同事加入，讓原本的提案走進正式開發。我的工作重點是市場與競品研究，並參與產品命名、醫材法規可行性評估，以及 App 和網站的使用體驗設計。</p>
            <p className={paragraphClass}>為了弄清楚哪些人需要這套產品，我拜訪了 19 位以上專業人士及 10 家以上廠商，對象包括醫師、治療師與設備廠商。把產品拿到外面介紹時，我也自己用 HTML、CSS 和 JavaScript 寫了一頁式產品網站，並參與影片、文宣和展覽。從 App 裡的一個畫面到展場上的一段說明，我都得回答同一個問題：對方會在工作的哪個時刻用到它？</p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="what-we-did" aria-labelledby="angleasy-work" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="angleasy-work" className={headingClass}>
            3. What We Did
            <span className={subtitleClass}>同一套感測技術，走進兩種訓練情境</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}><strong className="text-foreground">自主訓練。</strong> 練習的人需要一邊做動作、一邊得到回饋。團隊把穿戴裝置量到的角度呈現在 App 裡，再搭配課程和動作引導。治療師則可以回看訓練紀錄，與使用者討論之後要調整的地方。</p>
            <p className={paragraphClass}><strong className="text-foreground">健身場域。</strong> 當感測器裝到既有運動器材上，產品要回答的問題也跟著改變。會員想知道自己的練習情形，教練則要看得懂前後紀錄，才能用來安排課程。我參與這些應用方向的研究和對外溝通，團隊也透過合作試用與展覽，把方案帶到潛在使用者和夥伴面前。</p>
            <p className="text-sm text-muted-foreground leading-relaxed">整個專案期間，我參與了 10 個以上單位的合作或試用，以及 12 場展覽。</p>
            <ZoomableImage
              className="[&_img]:aspect-video"
              src={solutions}
              alt="Angleasy 原產品網站用途說明：成果可視化、自主訓練與精準運動"
              figcaption="原產品網站用成果回顧、自主訓練與課程安排說明三種用途"
            />
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="learnings" aria-labelledby="angleasy-learnings" className="py-16 md:py-24 px-4 md:px-6 bg-muted/60 shadow-sm scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="angleasy-learnings" className={headingClass}>
            4. Outcome &amp; Reflection
            <span className={subtitleClass}>公司停止投入後，我怎麼看這四年</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>Angleasy 從黑客松提案，走到有實體裝置、App，也有外部單位願意合作或試用。約四年後，公司停止後續投入，專案就此結束。</p>
            <p className={paragraphClass}>現在回看，如果要再做一次，我會在安排試用的時候，就和夥伴約好怎麼判斷下一步。譬如，治療師下次帶訓練時，會不會主動調出上一次的紀錄？如果會，是哪一段資訊幫了忙？如果不會，原來的做法哪裡更方便？後來做 MoldMage，我也開始追問：這次測得比較快，下次接到真正的案子，對方還會不會打開它？</p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <section id="resources" aria-labelledby="angleasy-resources" className="mt-16 pb-16 md:mt-24 md:pb-24 px-4 md:px-6 scroll-mt-28">
      <div className="container mx-auto max-w-4xl">
        <h2 id="angleasy-resources" className="text-3xl md:text-4xl font-bold text-foreground">
          5. Videos &amp; Patents
          <span className={subtitleClass}>產品影片與相關專利</span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          從量測關節彎曲角度，到讓既有運動器材記錄訓練數據，這兩支影片呈現了 Angleasy 的兩種應用。我也是下列兩項專利的共同發明人。
        </p>
        <div className="mt-8 grid gap-9 md:grid-cols-2 md:gap-6">
          {angleasyVideos.map(({ label, href, thumbnail, patent }) => (
            <article key={href} className="min-w-0">
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="group block rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
                <div className="relative grid aspect-video place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-600 to-slate-900">
                  <img src={thumbnail} alt="" loading="lazy" referrerPolicy="no-referrer"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                    className="absolute inset-0 h-full w-full object-cover" />
                  <span className="relative grid size-14 place-items-center rounded-full bg-black/70 text-white transition-colors group-hover:bg-red-600">
                    <Play aria-hidden="true" className="ml-1 size-6 fill-current" />
                  </span>
                </div>
                <h3 className="mt-4 flex items-center justify-between gap-2 text-lg font-semibold text-foreground group-hover:text-primary">
                  <span><span className="sr-only">在 YouTube 觀看 Angleasy® </span>{label}<span className="sr-only">（另開分頁）</span></span>
                  <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
                </h3>
              </a>
              <div className="mt-4 border-t border-border pt-4">
                <a href={patent.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                  {patent.label}專利
                  <span className="sr-only">（另開美國專利紀錄）</span>
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
                <p lang="en" className="mt-1 text-sm leading-relaxed text-muted-foreground">{patent.title}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5 text-sm font-semibold">
          <a href={angleasyFacebook} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
            <Facebook aria-hidden="true" className="size-4" />Angleasy Facebook<span className="sr-only">（另開分頁）</span>
          </a>
          <a href="https://ubechen.github.io/angleasy/" target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
            <Globe aria-hidden="true" className="size-4" />查看當年的產品網站<span className="sr-only">（另開分頁）</span>
          </a>
          <Link to="/resume#patents" className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline md:ml-auto">
            查看履歷中的三項發明 <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default AngleasyContent;
