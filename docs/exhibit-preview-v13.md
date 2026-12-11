# 展館 v13：兩步導覽、休息區與全站選單

預覽：http://127.0.0.1:8080/exhibit-preview。未切換正式首頁、未部署。

## 入口與導覽機
櫃檯與導覽機向中央走道旋轉正負 45 度，前移至 z=5.7；櫃檯 x=-4、導覽機 x=2.9。桌機入口鏡位 z=10，避免導覽機被裁切。導航碰撞使用同一組家具位置及旋轉資料。
第一次點機器（包含標題和列表）只走近導覽機；抵達 directory 視角後才允許點展品前往。另提供七項 HTML 縮圖按鈕供手機及鍵盤使用。directory 視角支援儲存、返回、回入口、自由探索。

## 休息區
興趣改為旅遊、騎單車、喝咖啡與模型車收藏。新增藍灰白三人沙發與躺椅、地毯、低桌、平板、雜誌、小書架；單車向旁邊移。模型櫃有透明正面及側面玻璃，15 台模型以 45 度排列，使用轎車、跑車、敞篷、旅行車、休旅車、公車六種輪廓。閱讀角連接既有工作方式與 MoldMage 文章，沒有虛構書籍內文。
新增吊燈與照明：夜晚且攝影機距休息區中心小於 11.5 單位時亮起，離開或白天熄滅；不新增持續動畫。
室內盆栽改成小型圓柱盆與單色圓球樹冠，降低高度及數量；戶外植栽保留。

## 全站選單
右上角漢堡圖示使用 Radix 對話框，含首頁、工作方式、履歷、更多關於 Jack、專案列表、聯絡、六篇案例及 BabyFlow 外部介紹，共 13 個連結。Esc 關閉並回復焦點，手機支援捲動；不暴露 index-v1 備份入口。

## 修改檔案
entrance.ts、navigation.ts、data.ts、knowledge.ts、scene.ts、props.ts、ExhibitPreview.tsx、exhibit.css、新增 SiteMenu.tsx，四張 public/exhibit 入口備援圖。

## 驗證
本機 macOS Chrome，1440×900 與 390×844 模擬視窗。兩步機器點選、標題區走近、七項展品選擇、MoldMage 動線、日夜休息區、接近／離開照明、閱讀角、13 個選單連結、Esc 焦點返回、手機進入履歷均通過；無 pageerror、手機無水平溢出。前移後發現右側裁切，已調整導覽機 x 與入口鏡位並重新驗證。
TypeScript、相關 ESLint、git diff --check、建置通過，原有建置警告維持。非手機實機效能測試。
截圖：previews.local/exhibit-v13/entry.png、directory.png、lounge-day.png、lounge-night.png、site-menu.png、mobile-menu.png。
