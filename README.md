# JavaScript 測試頁

靜態測試頁會載入外部 JavaScript，將 `test-001` 轉為大寫，並顯示檢查結果。

## 本機測試

在瀏覽器開啟 `index.html`，確認顯示「JavaScript 已載入」。按下「執行 JavaScript 測試」，預期結果為 `TEST-001` 和「通過」。重新整理後可再次執行。

若停用 JavaScript，頁面會顯示提示，測試按鈕保持停用。

## 發布到 GitHub Pages

1. 將本機儲存庫推送到有權限設定 Pages 的 GitHub 儲存庫。
2. 在儲存庫的 Settings → Pages，選擇 **Deploy from a branch**，分支選 `main`，資料夾選 `/(root)`，然後儲存。
3. 等待 Pages 完成發布，開啟設定頁顯示的 HTTPS 網址。使用桌面瀏覽器和 Android Chrome 各執行一次測試。

GitHub Pages 需要可供發布的儲存庫與相應權限，網站內容會公開。請參考 [GitHub Pages 發布設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
