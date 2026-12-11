# Jack 產品展館第二版 — 真實產品參照與自由探索

此文件保留第二版紀錄；後續擴充請參閱 [第三版驗證紀錄](./exhibit-preview-v3.md)。

日期：2026-12-11。開發預覽：http://127.0.0.1:8080/exhibit-preview 。建置預覽：http://127.0.0.1:4173/exhibit-preview 。尚未部署、推送或切換正式首頁。

## 這次完成

- 依 Jack 提供的照片調整三款產品：SL100 的高身圓角櫃體、分層門板、傾斜螢幕與藍色燈帶；無人機專案的手持地面控制器；Angleasy 的兩個感測器、束帶及手機。
- 六座展台分別朝中央走道旋轉正／負 45 度。展品與展牌共用朝向，展牌仍使用完整文字貼圖及深度測試。
- 展品說明卡改為實際縮圖、名稱、類型、一句本人貢獻與案例入口。MoldMage 保留 Generic 1.1 示範資料標示。
- 自由探索改為第一人稱：方向鍵或 WASD 前後／左右平移，拖曳調整觀看方向；手機提供可按住移動的方向鍵。放開、失焦或離開頁面會停止移動。
- 自由探索鏡頭固定在約 1.72 公尺的視線高度，不能穿過展台或離開展館範圍。沒有第一人稱雙手。
- Jack 與導覽鏡頭沿可通行路徑移動，繞過展台；抵達後仍可拖曳環看，選「繼續探索」可從目前所在位置開始走動。
- Jack 的臉、髮束與手部增加圓角細節；頭部可獨立朝訪客位置轉動，限制轉頭角度，身體沿行走方向轉向。
- 自動光線依訪客裝置當地時間切換：06:00–17:59 為白天，其他時間為夜晚。這是時段設定，並非依所在地日出日落計算。可手動選白天／夜晚並記住選擇。
- 夜間有暖色展台照明、屋頂燈及藍色環境光；地板移除白天的預製窗光。載入或 WebGL 失敗時使用對應日夜的實際場景截圖，案例與履歷仍可閱讀。

## 檔案

- `src/components/exhibit/navigation.ts`：新增可行走區域、旋轉展台避碰、導覽尋路。
- `src/components/exhibit/scene.ts`：第一人稱操作、展台朝向、繞行、頭部朝向、日夜燈光及按需渲染。
- `src/components/exhibit/models.ts`：三款產品與 Jack 的造型。
- `src/components/exhibit/data.ts`：縮圖與精簡摘要。
- `src/pages/ExhibitPreview.tsx`、`src/components/exhibit/exhibit.css`：說明卡、方向控制、光線選項及手機排版。
- `public/exhibit/sl100.jpg`、`drone-gcs.jpg`、`angleasy-reference.jpg`：由提供的原圖縮小產生，原始檔未修改。
- `public/exhibit/entry-desktop.png`、`entry-mobile.png`、`entry-desktop-night.png`、`entry-mobile-night.png`：由這一版實際 3D 畫面擷取的日夜備援圖。

上一版的獨立路由與 Three.js 接入保留。首頁、履歷、案例內容及 PDF 沒有因本次調整而更動。

## 驗證

環境：本機 macOS x64、Chrome 158.0.8127.108，ANGLE Metal / Intel UHD Graphics 630。桌機 1440×900、手機模擬視窗 390×844；另外使用瀏覽器觸控事件測試手機方向鍵，並非 iPhone 實機。

- 六個展台間導覽皆完成；每 15 ms 取樣檢查人物與鏡頭，沒有穿入展台的旋轉避碰範圍。
- 第一人稱方向鍵／WASD、連續移動、放開停止、視窗失焦停止、拖曳環看，以及停靠後繼續探索均通過。
- 手機方向鍵按住／放開、以 Enter 操作方向鍵、鍵盤 Escape 與焦點恢復均通過。
- 入口 → MoldMage → 完整案例 → 瀏覽器返回，恢復展台摘要與視角。
- 最終建置預覽（4173）直接載入及重新整理皆可啟動 3D；案例返回正常。首頁、Resume、AMR 各自正常呈現，沒有載入展館 scene chunk，且沒有執行錯誤。
- 六張縮圖正常載入，桌機與手機無橫向溢出，沒有 JavaScript 執行錯誤。
- 模擬當地 10:00／22:00，分別自動顯示日間／夜間；手動切換正常。
- 關閉 WebGL、阻擋實際產品貼圖請求，皆能退回可用的日夜靜態畫面；案例連結與鍵盤操作仍可用。
- 減少動態效果時，近處與遠處的展台都直接切換；沒有等待行走動畫。
- 靜止時渲染計數不增加。一次 CDP 量測的頁面工作時間約 1.081 ms／1 秒；這不是整機 CPU 使用率。
- `npm run build`、`tsc -p tsconfig.app.json --noEmit`、新增頁面／元件 ESLint、`git diff --check` 通過。路由檔有既存的 Fast Refresh 警告。
- 全站 ESLint 仍為原有 3 errors／11 warnings，涉及既存空介面、Tailwind require 等，本次沒有修改這些無關檔案。建置也仍會顯示既存的 Browserslist／SSR useLayoutEffect 警告。

## 效能與視覺界線

最終一次夜間入口到 MoldMage 的導覽量測，RAF 間隔 P95 為桌機 24.6 ms、手機模擬視窗 17.5 ms；停靠時分別約 114／78 draw calls、46,792／37,342 個三角形。較早測試在其他移動路徑曾出現更高間隔，不能將單次數字當成全程穩定幀率。場景仍採按需繪製、靜態陰影、合併幾何與負載較高時降低像素比；只啟用附近展台的局部光源。

尚未在 ThinkPad L14 Gen 3、iPhone 15 Pro 實測，因此不宣稱兩台設備已達穩定 30 fps，也尚未量測長時間溫升或耗電。

產品模型目前是依單張照片重建主要輪廓的風格化版本，背面、精確尺寸及細小機構仍是簡化推定；GCS 與 Angleasy 模型螢幕使用簡化示意，說明卡提供原圖縮圖。若要更接近實品，最有幫助的後續素材是公開的正／側／背面照片、尺寸，或可編輯的 GLB／glTF／原始模型。

Jack 不必維持粗顆粒像素風，可以進一步做成細緻圓潤的風格化角色；目前增加幾何細節只能改善輪廓，尚不足以確保像本人。下一步需要 Jack 認可的角色正／側／背三視圖，或照片配合可修改、帶骨架的模型，才能校正臉型與髮型。

目前與目標模擬圖仍有三個可見差異：人物表情和衣服層次較簡化；地板與石材的反射及間接光較簡單；窗外景觀和遠端展館細節較少。

## 實際截圖

- `previews.local/exhibit-v2/entry-day-1440.png`、`entry-night-1440.png`：桌機日／夜入口。
- `previews.local/exhibit-v2/entry-day-390.png`、`entry-night-390.png`：手機日／夜入口。
- `previews.local/exhibit-v2/moldmage-1440.png`、`moldmage-390.png`：MoldMage 停靠。
- `previews.local/exhibit-v2/sl100-1440.png`：SL100 展台。
- `previews.local/exhibit-v2/gcs-1440.png`：地面控制器展台。
- `previews.local/exhibit-v2/angleasy-1440.png`：Angleasy 展台。

`previews.local` 為本機驗證輸出，沿用專案忽略規則，不會加入發布內容。
