# 聖誕樹公開卡片

使用 `npm run dev` 或本機 `npm run preview` 時，Vite 會提供 `/api/wishes`。不同瀏覽器連到同一個服務就能看到彼此公開的卡片。測試指令為 `node --test scripts/checks/campus-wishes.mjs`。

網站的私人願望留在瀏覽器。只有按「公開掛上卡片」時，才會送出另行填寫的願望、選填署名與隨機產生的刪除金鑰。服務只保存金鑰雜湊，讀取清單只回傳卡片編號、文字與署名。遺失原瀏覽器資料後就無法自行取下。公開清單保留最近 120 張，樹上的立體場景展示最新 6 張。

## 上線設定

1. 在支援 Node.js 22.18 以上的單一執行個體啟動 `node server/serve-wishes.mjs`。設定 `SITE_ORIGIN` 為前端完整來源（含 https，不含路徑），`WISH_DIR` 指向網站目錄以外的持久磁碟。服務預設監聽 8787，可用 `PORT` 調整。
2. 透過 HTTPS 提供 `/api/wishes`，讓代理轉送 Origin 並允許 GET、OPTIONS、POST、DELETE。依需要在代理層限制寫入頻率。服務依直接連線位址限制每六秒發一張，反向代理後可能共用配額。
3. 把 API 的完整 HTTPS 網址設為 GitHub Actions 儲存庫變數 `VITE_WISH_API_URL`，重新建置網站。此網址會編入前端，請勿附帶密鑰。沒有設定網址時，公開網站會保留私人許願，並提示尚未開放公開留言。

公開訊息會直接顯示，沒有事前審核。管理者如需移除不當內容，可暫停服務，從 `WISH_DIR/.env.cards` 的 JSON 陣列中移除對應編號，再啟動服務。資料檔案請勿納入版本控制或網站靜態目錄。

## Play Lab

園區讀取同站 `play-lab/catalog.json`，以 `route.html` 開啟賽車，以 `case.html` 開啟模型櫃。車款代碼來自遊戲的選車清單，兩條賽道的地圖與單圈長度取自遊戲實際路線。入口選擇會帶入車庫、競賽和導覽，單人自由探索沿用展場賽道。可用 `VITE_PLAY_LAB_URL` 指向其他允許跨來源讀取清單與嵌入的靜態目錄。

在有遊戲工作目錄的電腦執行 `npm run dev` 即可預覽。更新遊戲時，用 Node 22.18 以上執行 `npm run build:play-lab`。檢查指令輸出的獨立目錄，確認模型、聲音與署名一致。只將該目錄的內容同步到 `codex/play-lab` 分支根目錄，保留分支歷史。請勿上傳整個本機車庫。

遊戲單獨更新時，推送遊戲分支後執行 `gh workflow run deploy.yml --ref main`。Pages 會組合目前的網站與遊戲分支，無需修改網站程式碼。更新網站時，推送 main 會自動使用目前的遊戲版本。
