# 展館 v9：長臉造型、玻璃反光與展台識別

預覽：http://127.0.0.1:8080/exhibit-preview 。本次未部署；既有首頁、About 與案例頁內容未更動。

## 變更

- `jack.ts`：臉部縱向比例增加 14%、橫向略收窄，收整下顎，改為橫向長方形眼鏡並調整眼睛與眉毛位置。髮型使用完整連續曲面，重新塑造上梳髮頂與側分髮流，加入細緻表面法線；修正髮面 UV 接縫，保留完整後腦短髮。
- `models.ts`：所有共用展牌左側加入有厚度的黃色斜塊，調整文字可用範圍以避免遮擋；共用底座照明加入內縮燈條與柔和地面光暈。
- `scene.ts`：展台底部保留燈條可見的凹槽，並接入共用底座光暈。
- `environment.ts`：屋頂和側牆的玻璃改為帶環境反射的材質，屋頂補上柔和反光紋理。採用小尺寸日夜反射貼圖與靜態效果，沒有即時鏡面反射渲染或新增持續動畫。
- `ExhibitPreview.tsx`、`data.ts`、`exhibit.css`：頂部移除求職方向，在「認識 Jack」以醒目區塊顯示「B2B／AI 產品經理」。根據既有 `/about` 內容簡化介紹，列出使用者研究與需求取捨、AI 產品流程與 UX、跨部門協作與驗證三項專長。
- `public/exhibit/entry-*.png`：同步桌機／手機、日間／夜間的純場景背景。

## 驗證與限制

- 本機 Chrome，1440×900 與 390×844；檢查日夜場景、Jack 介紹、從介紹切換 MoldMage、返回入口與玻璃屋頂，無頁面 JavaScript 錯誤或橫向溢出。
- TypeScript、展館範圍 ESLint、git diff --check 與靜態建置通過；既有 SSG useLayoutEffect／Browserslist 警告仍存在。
- 正面、斜側、側面與背面人物獨立渲染已檢查；人物仍為風格化程序模型，並非參考圖片的等比例精雕模型。
- 截圖位於 `previews.local/exhibit-v9/`；人物細節為 `jack-detail.png`、`jack-front.png`、`jack-back.png`。
- 手機是瀏覽器模擬尺寸，尚未測試 iPhone／ThinkPad 實機效能。
