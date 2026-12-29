import { moldmageStatus } from "@/content/projectStatus";
import ScrollReveal from "@/components/ScrollReveal";
import ZoomableImage from "@/components/ZoomableImage";
import finalReview from "@/assets/moldmage-generic-final-review.jpg";
import translationReview from "@/assets/moldmage-generic-translation-review.png";
import translationConfirm from "@/assets/moldmage-generic-translation-confirm.png";
import pdfPreview from "@/assets/moldmage-generic-pdf-preview.jpg";
import { ArrowDown, ArrowRight, ExternalLink, Play } from "lucide-react";

const workflow = ["匯入圖面", "處理遮蔽與註記", "人工確認", "匯出估價用檔案"];
const paragraphClass = "text-lg text-muted-foreground leading-relaxed";
const headingClass = "text-3xl md:text-4xl font-bold mb-12 text-foreground";
const subtitleClass = "block text-xl font-normal text-muted-foreground mt-2 leading-relaxed";

const MoldMageContent = () => (
  <>
    <ScrollReveal delay={100}>
      <section id="overview" aria-labelledby="moldmage-overview" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="moldmage-overview" className={headingClass}>
            1. Overview
            <span className={subtitleClass}>報價開始前，業務助理要先把圖面準備好</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>建名精密收到客戶的工程圖後，業務助理要依客戶要求整理內容，遮蔽不適合轉交的資訊，處理圖上的外文註記，再確認哪一份檔案可以送去估價。業助在訪談中提到，詢價集中進來、圖面來不及整理時，就曾經延後送交估價。這讓我們看見，改善這個步驟也關係到下一位同事什麼時候能開工。</p>
            <p className={paragraphClass}>這個案子起於 TibaMe 的 PM 課程。兩次企業訪談裡，我們聽到好幾個值得處理的問題，包括客戶與案件追蹤、重複性的行政工作，以及報價圖面的整理。以當時的人力和時程，我們得先回答一個問題：哪一段做出來，業助能用手邊的工作當場試給我們看？</p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="my-role" aria-labelledby="moldmage-role" className="py-16 md:py-24 px-4 md:px-6 bg-muted/60 shadow-sm scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="moldmage-role" className={headingClass}>
            2. My Role
            <span className={subtitleClass}>我負責決定第一版做到哪裡</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>我是六人團隊的組長，負責產品規劃、需求文件與 UX，和團隊確認開發順序，也和企業端核對我們對流程的理解。我把過去做使用者研究的經驗帶進訪談：收到一張圖之後，業助會先動哪裡？哪些資訊一定要本人看過？做到哪一步，下一位同事才接得下去？</p>
            <p className={paragraphClass}>這些問題幫我和團隊定下第一版的範圍：從收到圖面開始，到業助能交出可供估價的檔案為止。客戶追蹤和行政自動化先往後排。這樣做，業助可以拿熟悉的圖面比較前後差異，團隊也能在課程時程內回到現場驗證。</p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="what-we-did" aria-labelledby="moldmage-work" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="moldmage-work" className={headingClass}>
            3. What We Did
            <span className={subtitleClass}>沿著一筆詢價，把整理、確認和匯出接起來</span>
          </h2>
          <div className="space-y-10">
            <div className="space-y-8">
              <p className={paragraphClass}><strong className="text-foreground">先讓業助走完一件工作。</strong> 我們把同一筆詢價的圖面放在案件裡。業助匯入圖檔，依客戶要求選取要遮蔽的範圍，處理需要翻譯的註記，最後預覽並匯出。工程用語一旦翻錯，下游讀到的就可能是另一個意思，因此在檔案離開業助手上之前，我們保留了人工核對的位置。</p>
              <ZoomableImage
                src={finalReview}
                size={[1394, 1005]}
                alt="MoldMage 圖面工作台，呈現工程圖面、註記與完稿確認功能；Generic 1.1 示範資料"
                figcaption="原先規劃多人審核。看到建名有些圖由同一位業助整理到交件後，我們讓負責人能直接核對、確認並匯出。（公開示範畫面）"
              />
              <ol aria-label="圖面處理流程" className="flex flex-col md:flex-row md:items-center gap-3 rounded-xl bg-secondary/50 p-6 md:p-8">
                {workflow.map((step, index) => (
                  <li key={step} className="flex flex-col md:flex-row items-center gap-3 flex-1">
                    <span className={`flex-1 w-full rounded-lg border px-3 py-4 text-center font-medium ${index === 2 ? "border-primary/30 bg-primary/5 text-primary" : "border-border bg-background text-foreground"}`}>{step}</span>
                    {index < workflow.length - 1 && <><ArrowRight aria-hidden="true" className="hidden md:block h-4 w-4 shrink-0 text-muted-foreground" /><ArrowDown aria-hidden="true" className="md:hidden h-4 w-4 text-muted-foreground" /></>}
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-primary/5 border-l-gradient rounded-r-lg p-6 md:p-8">
              <p className={paragraphClass}><strong className="text-foreground">帶著同一項任務回到現場。</strong> 10 月 20 日，一位建名業務助理用相同的兩張工程圖，分別操作既有工具與 MoldMage。兩張圖合計，<strong className="text-foreground">既有工具約九分鐘，MoldMage 不到六分鐘。</strong>當時的工程譯文仍需要修正。這次計時讓我們看見圖面操作有機會變快；包含譯文修正、重新核對在內的完整工時，仍要用後續案件驗證。</p>
            </div>
            <p className={paragraphClass}><strong className="text-foreground">讓建名的工作方式決定怎麼改。</strong> 原本的流程設計考慮了多人分工審核，建名現場則有業助自行整理、確認後直接匯出的情境。我們依這個差異調整客製版，讓負責圖面的人可以完成最後確認。課程發表後，團隊持續與建名修改產品；匯出 PDF 的檔案大小、工程用語的翻譯，也都成為後續迭代的重點。</p>
            <ZoomableImage
              src={pdfPreview}
              size={[1378, 1005]}
              alt="MoldMage 產生的 PDF 預覽，呈現整理後的工程圖面與註記；Generic 1.1 示範資料"
              figcaption="預覽產生的 PDF，核對圖面與註記（Generic 1.1 示範資料）"
            />
            <div className="space-y-4" aria-labelledby="moldmage-presentation">
              <h3 id="moldmage-presentation" className="text-xl font-semibold text-foreground">團隊專題進展發表</h3>
              <a
                href="https://www.youtube.com/watch?v=3o21bnIdrQg&t=3330"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-6 rounded-xl border border-primary/20 bg-primary/5 p-6 transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 md:flex-row md:items-center md:p-8"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Play aria-hidden="true" className="ml-1 h-6 w-6" />
                </span>
                <span className="flex-1 space-y-2">
                  <span className="block text-lg font-semibold text-foreground">MoldMage 團隊專題進展發表</span>
                  <span className="block text-sm text-muted-foreground">從 55:30 開始</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4">
                  在 YouTube 觀看<span className="sr-only">（另開新分頁）</span>
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="challenges" aria-labelledby="moldmage-impact" className="py-16 md:py-24 px-4 md:px-6 bg-muted/60 shadow-sm scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="moldmage-impact" className={headingClass}>
            4. Challenges &amp; Impact
            <span className={subtitleClass}>一次測得比較快，業助下一次會再打開它嗎？</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>現場計時回答了操作速度的問題。對業助來說，換工具還有另一層考量：碰到不熟悉的工程詞，能不能自己核對？整理完的檔案，能不能放心交給下一個人？只要還要回原本的工具重做，省下來的那幾分鐘就可能消失。</p>
            <div className="grid items-start gap-8 md:grid-cols-2">
              <ZoomableImage
                src={translationReview}
                size={[640, 740]}
                alt="工程註記的原文與中文翻譯候選，等待人工核對；Generic 1.1 示範資料"
                className="mx-0"
                figcaption="對照原文與翻譯候選（Generic 1.1 示範資料）"
              />
              <ZoomableImage
                src={translationConfirm}
                size={[640, 333]}
                alt="確認保留本頁翻譯的操作按鈕，由使用者完成核對；Generic 1.1 示範資料"
                className="mx-0"
                figcaption="由使用者確認是否保留譯文（Generic 1.1 示範資料）"
              />
            </div>
            <p className={paragraphClass}>{moldmageStatus.answer}<small className="block mt-3 text-sm">資訊核對日：{moldmageStatus.checkedAt}</small></p>
          </div>
        </div>
      </section>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <section id="learnings" aria-labelledby="moldmage-learnings" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 id="moldmage-learnings" className={headingClass}>
            5. What I Learned
            <span className={subtitleClass}>從一個人願意試，到一個部門用得起來</span>
          </h2>
          <div className="space-y-8">
            <p className={paragraphClass}>我以前做使用者研究，常追問某個步驟為什麼這麼麻煩。這次多學到一件事：一個人即使看見新工具比較快，隔天接到真正要交出去的案子，仍然有理由選他最熟悉的做法。我得把「他願不願意把下一張圖交給這個產品」也當作產品問題。</p>
            <p className={paragraphClass}>交付後，我最想和建名一起看三件事：業助能否獨立完成下一筆真實詢價、哪個步驟還得切回舊工具，以及把修正時間也算進去後還能省下多少工時。等這些問題有了答案，再和部門一起決定由誰協助其他同事上手、哪些案件適合擴大試用。</p>
          </div>
        </div>
      </section>
    </ScrollReveal>
  </>
);

export default MoldMageContent;
