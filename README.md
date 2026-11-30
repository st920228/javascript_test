# 讀頭 API 測試頁

測試頁透過 App 提供的 JavaScript 介面初始化讀頭服務，並在收到連線事件後查詢讀頭類型。

## 使用方式

1. 在支援下列介面的 Android App 中開啟 GitHub Pages 網址。
2. 按「初始化讀頭」，等待畫面顯示已連線。
3. 按「查詢讀頭類型」。App 回傳有效的讀頭名稱與代碼後，頁面顯示「測試通過」、完整結果及事件紀錄。

一般瀏覽器沒有 App 介面，頁面會顯示「找不到讀頭介面」。初始化逾時或發生錯誤時，請查看事件紀錄並確認 ReaderService 運作狀態。

重新整理頁面後，請先重啟 App 再初始化。先前的原型在服務已初始化時不會重新發送連線事件，完整重連行為需要 App 端另行實作。

## App 介面

- `NativeBarcode.initialize()` 啟動原生初始化。
- `NativeBarcode.readReaderType()` 查詢讀頭類型，僅在 `connected` 之後呼叫。
- App 呼叫 `window.onBarcodeEvent(event)` 回傳事件物件。支援 `initializing`、`waiting`、`connected`、`querying`、`result`、`timeout`、`error` 和 `blocked`。
- 成功結果包含 `event: "result"`、`ok: true`、`method: "GetReaderType"`、`readerType`、`readerTypeValue` 及 `apiVersion`。

先前的 Barcode JS Proof APK 只載入內建頁面且封鎖網路。測試 GitHub Pages 需要由 App 端允許載入測試網址，並向該頁提供相同的介面。

## 發布

將修改推送到 GitHub 儲存庫設定的 Pages 發布分支，等部署完成後開啟 Pages 提供的 HTTPS 網址。請參考 [GitHub Pages 發布設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
