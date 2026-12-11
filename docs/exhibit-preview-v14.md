# 展館 v14：門窗、車輪與休息區修正

預覽：http://127.0.0.1:8080/exhibit-preview。未部署。

- environment.ts：有門的立面在一樓預留門洞及間距，避免窗戶與門重疊；戶外車輪改為 20 邊圓柱幾何，停放車輛共用 instanced mesh，包含暫停使用的移動車模型也同步修正。未恢復戶外動畫。
- props.ts：休息區單車縮放由 0.78 改為 1.08，高度接近沙發靠背；移至沙發左側地毯外並轉向平行側邊，基準高度上移 0.012，輪胎最低點高於地面且不再被地毯遮掉。
- navigation.ts：同步調整休息區占地寬度。
- ExhibitPreview.tsx：移除閱讀角展開按鈕、工作方式摘文與工作案例連結，保留個人興趣及實體書籍／雜誌擺設。
- 更新 public/exhibit 四張備援圖。

驗證：本機 Chrome 1440×900，休息區與入口戶外實際畫面，無 pageerror；TypeScript、相關 ESLint、git diff --check、建置通過。既有建置警告維持。
截圖：previews.local/exhibit-v14/lounge.png、street.png。
