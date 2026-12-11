# 展館 v7：人物造型、紀念照與控制介面

預覽：http://127.0.0.1:8080/exhibit-preview 。本次未部署，正式首頁與案例內容未變更。

## 本次變更

- `jack.ts`：移除獨立髮束幾何，改為連續貼合頭型的短髮表面、側分髮流與完整後腦覆蓋；調整眼白、虹膜、瞳孔及下顎比例。
- `scene.ts`：紀念照直接從 WebGL 場景輸出入口構圖，完整 Jack 與展館不含任何 HTML 控制列、按鈕或對話；輸出後還原當前鏡頭與動作。
- `VisitorActivities.tsx`、`portrait.ts`：圓形人像，以本機人臉偵測自動調整裁切位置；無法偵測時使用中央裁切並告知可重拍。保留明確前鏡頭授權，照片不送出瀏覽器，拍照或關閉後停止攝影機。
- 紀念照底部文字為「謝謝你來參觀Jack的展場」、當地日期與 `taiyun.design`，英文使用現站 Poppins；右側 QR code 指向 `https://taiyun.design`。
- `ExhibitPreview.tsx`、`exhibit.css`：統一圖示控制列、設計過的光線選單，移除右上方履歷。Jack 與展品面板共用回入口、關閉、上一個／下一個展品導覽，操作文字統一「自由探索」。修復相機／咖啡按鈕 hover 時文字被漸層覆蓋。
- `public/exhibit/entry-*.png`：更新四張日夜／桌機手機靜態背景，皆不含介面。

## 驗證

- 本機 Google Chrome 自動化，1440×900 與 390×844，非 iPhone 實機。
- 控制列、光線選單、Jack 面板、切換／關閉／自由探索、相機同意按鈕 hover、紀念照下載與 Escape 關閉已測試；無頁面 JavaScript 錯誤及橫向溢出。
- 相機使用 Chrome 模擬攝影機；下載圖中的測試圖案不是訪客照片。另用既有 BabyFlow 圖片驗證人臉偵測成功與裁切位置。
- 已用 macOS Vision 從輸出的紀念照實際解碼 QR code，結果為 `https://taiyun.design`。
- 首屏未請求 MediaPipe 模型或 WASM；僅按下拍照後載入，首度載入約 14 MB WASM 與 224 KB 模型。偵測模型在裝置端執行，功能是臉部定位，不是身分辨識或去背。
- TypeScript、展館相關 ESLint、git diff --check、靜態建置通過。既有 SSG useLayoutEffect 與 Browserslist 警告仍存在。
- 實際截圖位於 `previews.local/exhibit-v7/`，包括入口、Jack 面板、光線選單、hover、紀念照；`jack-detail.png`、`jack-back.png` 為程式模型的獨立實際渲染。

## 素材與限制

人物仍為程式建立的風格化 3D 模型，尚未達到提供參考圖的精細髮型與雕塑質感。真實前鏡頭、iPhone Safari、實機 QR 掃描與效能仍需裝置驗證。

MediaPipe runtime 與 LICENSE／NOTICE 來自 `@mediapipe/tasks-vision`；臉部偵測模型來源：
https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/latest/blaze_face_short_range.tflite
