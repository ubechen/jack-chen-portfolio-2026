# Jack Chen 陳泰運｜B2B 與 AI 產品作品集

**[開啟 Jack’s Product Campus](https://taiyun.design/)** · https://taiyun.design/

這是我的個人作品集。我有 8 年以上科技產品設計經驗，關注製造業 AI、使用者研究與軟硬體整合。你可以跟著虛擬 Jack 逛 3D 園區，也可以直接閱讀案例，了解我如何界定問題、安排功能優先順序及驗證設計。

## 快速導覽

- [關於我](https://taiyun.design/about/) · [履歷](https://taiyun.design/resume/) · [六個產品案例](https://taiyun.design/index-backup/#projects)
- [MoldMage｜製造業 AI 報價前處理](https://taiyun.design/project/moldmage/) · [Angleasy｜穿戴式動作訓練](https://taiyun.design/project/angleasy/)
- [Jack’s Workshop｜教學資源與合作](https://taiyun.design/workshop/)
- [Sky Rush｜3D 網頁賽車](https://taiyun.design/play-lab/)
- [舊版作品集](https://ubechen.github.io/jack-chen-portfolio/)

## 本機開發

網站使用 React、TypeScript、Three.js 與 Vite React SSG。GitHub Actions 使用 Node.js 20。

```sh
npm ci
npm run dev
```

## 建置與發布

```sh
CUSTOM_DOMAIN=true npm run build
npm run check:search
```

正式站以 `taiyun.design` 根目錄為基準，建置時產生各頁 HTML、分享資訊與 [Sitemap](https://taiyun.design/sitemap.xml)。若要在本機模擬舊的 GitHub Pages 子目錄，改用 `GITHUB_PAGES=true npm run build`。

GitHub Pages 由 GitHub Actions 發布。推送到 `main` 會自動建置網站。Sky Rush 在 `codex/play-lab` 分支獨立更新，工作流程會取用該分支的最新版本，整合到 `/play-lab/`，在部署副本套用正式網址與搜尋資訊，再執行整站檢查。

只有遊戲更新時，在 Actions 選擇「Deploy Jack Chen Portfolio」，從 `main` 執行「Run workflow」即可。無需將遊戲分支合併到主分支。
