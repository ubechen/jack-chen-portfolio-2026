# 展館 v12：滑入人物與入口導覽機

預覽：http://127.0.0.1:8080/exhibit-preview。未部署。

- 人物改為 raycast 滑入觸發，不再自動倒數觸發。提示保留 6 秒，移出不會截斷；顯示期間不快速換句，結束後重新移入顯示下一句。減少動態模式仍可看提示，但不播放角色動作。
- 左側新增接待櫃檯，右側新增真正 3D 直式導覽機，七個展品各有縮圖、名稱與點選區域，沿用同一套 choose/goTo 導覽流程。導覽機支架後移，避免遮住底部 BabyFlow。
- 新增家具碰撞範圍；中央通道保留。右上清單同步加入縮圖，作為手機與鍵盤的等價入口。
- 自動光線圖示改成時鐘，展品清單改為項目列表圖示。
- 移除手動靜態切換按鈕，保留載入／WebGL 失敗的自動靜態備援。
- 停用戶外動畫定時器；車輛與雲保留靜態。沒有宣稱實機效能改善幅度，仍需實機 CPU/GPU 或 FPS 比較。

變更檔案：entrance.ts、navigation.ts、scene.ts、useJackIdle.ts、ExhibitPreview.tsx、exhibit.css，以及四張入口備援圖。

驗證：Chrome 1440×900、390×844；滑入立即顯示、移出後持續可讀、第二次滑入換句，MoldMage 與底部 BabyFlow 實際螢幕項目點選成功；七張列表縮圖、手機無水平溢出、無 pageerror。停止操作 30 秒 frames 計數不變，確認無戶外定時重繪。TypeScript、相關 ESLint、建置、git diff --check 通過；既有建置警告未擴大。

截圖：previews.local/exhibit-v12/entry.png、hover.png、list.png、mobile-list.png、kiosk-selected.png。
