# Jack 產品展館第三版 — 展品擴充與休息區

此文件保留第三版紀錄；最新人物與動作請參閱 [第四版驗證紀錄](./exhibit-preview-v4.md)。

日期：2026-12-11。預覽：http://127.0.0.1:8080/exhibit-preview 。建置預覽：http://127.0.0.1:4173/exhibit-preview 。未部署、未推送、未替換正式首頁。

## 本輪變更

- 後方實體招牌改成「JACK’S PRODUCT GALLERY」，移除左上重複的小條名稱。
- Jack 增加跟隨位置的柔和暖色補光，夜間臉部與外套較清楚；檢視第一輪實際截圖後降低亮度，避免頭髮與膚色過曝。
- MoldMage 螢幕旁新增金屬模具展示：上下模、導柱及凹槽。側桌也納入碰撞範圍。
- Drone System 控制器上方新增四旋翼無人機與吊線，保持靜止，沒有額外持續動畫。
- 後排新增 Babyflow：嬰兒床、直立手機、早期介面概念圖與一句 side project 說明。
- 後排新增休息區，不設展台底座或實體展牌，包含藍色彎把公路車、長椅、六台模型車展示櫃、單眼相機、膠囊咖啡機與杯子。可從清單的「展館休息區」前往，也可點場景物件；介紹連到舊版 `/about-v1`。
- 展館建築、地面、屋頂桁架與門廊向後延伸，避免盡頭直接露出天空。可行走範圍擴至新展區後方，最遠 z = -28.2；遠景繼續延伸到約 -79，但不能走入。
- 入口改為「帶我導覽」「我自己逛」同組，右側細線分隔「認識 Jack」。桌機及手機保留相同順序與既有白底灰框樣式；導覽仍從 MoldMage 開始。

## 素材與內容界線

Babyflow 縮圖來自使用者既有 `SidePrpject/Wireframe/Wireframe_ChatGPT_v1.2_1.png`，圖中無家人照片或個資。公開標為「早期介面概念示意」，3D 手機選用同一圖的歡迎畫面。現有專案沒有可用 Babyflow 完整案例，因此不生成不存在的案例路由，也不新增已完成、上線或成效宣稱。

模具、無人機及休息區物品採簡化的風格化幾何。藍色公路車呈現三角車架、細輪與彎把，尚未依特定年份 GIANT TCR 實車尺寸或細節建模。後續若要精確外觀，可再提供車款照片或模型。

## 修改檔案

- `src/components/exhibit/props.ts`：新增四組道具 builder，按材質合併幾何。
- `src/components/exhibit/scene.ts`：道具擺放、補光、遠景、後排鏡位與貼圖。
- `src/components/exhibit/navigation.ts`：Babyflow、休息區、模具側桌的避碰與擴展走道。
- `src/components/exhibit/data.ts`：Babyflow 資料、休息區簡介與可選案例連結。
- `src/pages/ExhibitPreview.tsx`、`src/components/exhibit/exhibit.css`：入口分組、清單、說明卡及手機排版。
- `public/exhibit/babyflow-concept.jpg`：早期概念稿的縮小副本，原始檔未修改。
- `public/exhibit/entry-*.png`：更新為本版實際入口截圖，供日夜載入／靜態備援使用。

既有首頁、履歷、案例正文及 PDF 沒有更動。本次沒有新增依賴套件；使用者的 `Process/` 內容未修改。

## 驗證與截圖

本機 Chrome，1440×900 桌機與 390×844 手機模擬視窗。已完成一輪實際截圖檢視與補光調整；新增區域無 JavaScript 執行錯誤或橫向溢出。TypeScript、展館頁面／元件 ESLint、`git diff --check` 與正式建置通過。既存 SSR useLayoutEffect／Browserslist 建置警告保留。

- 七個作品與休息區共八個目的地的導覽均完成；取樣的相機與 Jack 均位於可通行區域。
- 入口按鈕順序／分組、MoldMage → 完整案例 → 返回、Babyflow 概念標籤／無虛構案例連結、休息區 → About V1 → 返回均通過。
- 自由探索、拖曳、鍵盤、Escape 焦點恢復、靜止不繼續繪製均通過。手機休息區向後碰到 Angleasy 底座會停止，其他方向可以離開，未卡死。
- 盡頭前進停在 z 約 -28.18，沒有越過 -28.2，後退正常。遠端仍能看見連續展館。
- 最後調整手機 Babyflow／休息區的 Jack 停靠位置，避免裁切；兩段路徑另行取樣通過。
- 建置預覽可直接開啟與重新整理啟動 3D；首頁、Resume、AMR 正常且未載入場景程式，無執行錯誤。
- 本機 Chrome 夜間近端導覽 RAF 間隔 P95：MoldMage 25.8 ms、AMR 27.9 ms。這是單次瀏覽器量測，並非 ThinkPad 或 iPhone 實機幀率保證。

截圖均為實際瀏覽器畫面，位於 `previews.local/exhibit-v3/`：

- `entry-day-1440.png`、`entry-night-1440.png`：入口與新招牌。
- `entry-day-390.png`、`entry-night-390.png`：手機入口按鈕分組。
- `moldmage-1440.png`、`moldmage-390.png`：模具與螢幕。
- `drone-1440.png`、`drone-390.png`：空中無人機與控制器。
- `babyflow-1440.png`、`babyflow-390.png`：Babyflow 新展品。
- `lounge-1440.png`、`lounge-390.png`：休息區。
- `rear-boundary-1440.png`：不可繼續前進的位置與可見的遠景延伸。

新增道具使用共享材質、合併幾何，展館仍靜止時按需繪製，人物補光不增加陰影貼圖。效能仍須以 ThinkPad L14 Gen 3 與 iPhone 15 Pro 實機確認，手機視窗不代表實機測試結果。
