# Jack 產品展館初版 — 本機驗證紀錄

此文件保留第一版紀錄；目前版本請參閱 [第二版驗證紀錄](./exhibit-preview-v2.md)。

日期：2026-12-10。預覽：http://127.0.0.1:8080/exhibit-preview 。建置預覽：http://127.0.0.1:4173/exhibit-preview 。未切換首頁、未部署、未推送。

## 實作範圍

真正的 Three.js 場景，包含近景 Jack、MoldMage、AMR、四件次要展品與展館建築。人物沿路移動、鏡頭跟進約 2.1 秒，點模型與 HTML 選項共用同一動作。主要路徑為入口 → MoldMage → 既有案例 → 瀏覽器返回原展台；Jack、履歷、工作方式、有限環看與六展品清單均可操作。

原 GLB／HTML 包僅作比例、空間與造型參考，未直接使用其逐字幾何展牌。新展牌為完整 CanvasTexture，保留深度測試；3D 模型為程序化幾何，並非已核准的實際產品外觀。MoldMage 螢幕使用既有已公開 Generic 1.1 示範資料，停靠摘要標明來源。

## 修改檔案

- `src/pages/ExhibitPreview.tsx`：獨立頁面、語意化內容、焦點與返回狀態、載入及靜態備援。
- `src/components/exhibit/scene.ts`：渲染器、建築、固定鏡位、導覽、射線點擊、按需繪製、資源清理。
- `src/components/exhibit/models.ts`：Jack／展品造型、共享材質及合併幾何、整張展牌貼圖。
- `src/components/exhibit/data.ts`：六個專案與確認過的摘要、既有路由。
- `src/components/exhibit/exhibit.css`：僅作用於展館的桌機／手機排版。
- `src/routes.tsx`：新增 `/exhibit-preview`，懶載入。
- `index.html`：僅展館路由略過既有 GIF 全頁載入遮罩，先展示可閱讀內容與實際入口截圖。
- `package.json`、`package-lock.json`：新增 Three.js 及型別；既有依賴版本沒有變更。
- `public/exhibit/entry-desktop.png`、`entry-mobile.png`：由實際 canvas 擷取的備援畫面。

現有首頁、About、Resume、案例內容與 PDF 未更動。原備份標籤 `backup/before-homepage-redesign-2026-12-10` 仍保留。

## 已驗證

本機 Chrome 158.0.8127.108，macOS x64，ANGLE Metal / Intel UHD Graphics 630。1440×900 桌面及 390×844 手機視窗；手機為模擬視窗，並非 iPhone 實機。

- 直接網址、建置靜態輸出、重新整理、正常 hydration。
- 入口 → MoldMage → 完整案例 → 瀏覽器返回，恢復展台視角與摘要。
- 直接點 3D Jack／MoldMage；Jack → 工作方式／履歷 → 返回。
- 重複點擊只啟動一次導覽；略過移動；減少動態效果直接切鏡。
- 自由環看拖曳、方向鍵、左右限制、展品清單、Escape、回入口與焦點恢復。
- 桌機／手機沒有橫向溢出；手機面板與場景分開，主畫面及人物不被面板蓋住。
- 左右環看與停靠點展牌整體繪製，未看到旋轉缺字或板面閃爍。
- 關閉 WebGL、攔截產品貼圖請求：自動退回實際入口截圖，案例／履歷連結仍可用。
- 靜止 700 ms 的渲染計數不增加；切到背景不排繪製；離開頁面釋放 WebGL 資源。
- 首頁、Resume、AMR、MoldMage 正常；這些頁面未請求展館 scene chunk。
- `npm run build`、`tsc --noEmit -p tsconfig.app.json`、新增頁面／元件 ESLint、`git diff --check` 通過。
- 全站 ESLint 仍為原有 3 errors / 11 warnings；空介面及 Tailwind require 等既存問題未處理。

## 效能與限制

- 3D scene chunk 約 530 KB、gzip 約 142 KB，只有進入展館才載入；頁面 UI 約 11 KB、gzip 約 5 KB。
- 兩張備援圖合計約 520 KB；沿用的產品畫面約 220 KB。沒有下載原模型包、影片或高解析度模擬圖。
- 場景約 38,000 三角形；入口桌機約 157 draw calls，MoldMage 停靠約 146。靜止時沒有持續動畫迴圈。
- 限制像素比、共享／合併幾何、建築實例化、靜態陰影與地板預製明暗；導覽負載偏高時降低渲染解析度。
- 最新建置瀏覽器量測，導覽 RAF 間隔 P95：桌機 18.8 ms、手機視窗 18.4 ms；其他輪次桌機曾約 34 ms，顯示負載與冷啟動有變異。這不是 GPU timer 或目標設備保證。
- ThinkPad L14 Gen 3 與 iPhone 15 Pro 尚未實機測試，也尚未完成長時間溫升／耗電量測；因此不宣稱已達兩台設備穩定 30 fps。

## 實際畫面與視覺評估

- `previews.local/exhibit/entry-1440.png`：桌機入口。
- `previews.local/exhibit/moldmage-1440.png`：MoldMage 停靠。
- `previews.local/exhibit/entry-390.png`：手機入口。
- `previews.local/exhibit/moldmage-390.png`：手機停靠。
- `previews.local/exhibit/comparison.png`：實際入口與目標圖並排。
- `previews.local/exhibit/orbit-left-1440.png`、`orbit-right-1440.png`：環看邊界。

首輪先修正人物與主展台太小、屋頂占比過高兩項主要差異；再調整 Jack 手勢及後方展台，避免主展牌被遮住。手機採獨立鏡位，停靠時也能看見 Jack 與完整螢幕。

目前 Jack 的臉部、髮束和衣服仍比參考圖更方正，表情與行走也較簡單。
目前地板與石材缺少參考圖的細緻反射、柔和間接光和接觸陰影層次。
目前窗外景觀與後方空間較簡化，AMR 和其他展品仍是可辨識的概念造型。

這版可判斷空間導覽是否適合作品集；尚未把美術質感宣稱為與模擬圖相同。若方向成立，下一步最有價值的素材為：核准的 Jack 正／側／背三視圖或可編輯綁骨 GLB，以及 AMR 的公開正側面產品照片／模型。可使用這些素材進一步校正輪廓、烘焙材質與動作。

技術參考：[Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)、[InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)。
