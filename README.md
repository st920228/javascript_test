# CipherLab 條碼讀頭測試

使用新版 CipherLab Browser 開啟 [GitHub Pages 測試頁](https://st920228.github.io/javascript_test/)。App 會在授權頁面注入 `window.CipherBarcode`。一般瀏覽器或只有舊介面的 APK 會顯示提示並停用讀頭操作。

## 測試流程

1. 確認裝置已啟用 ReaderService，按「初始化讀頭」。連線及掃描回呼註冊均成功後，頁面會自動訂閱掃描結果。20 秒內未完成或回呼註冊失敗時，確認裝置狀態後再按初始化。
2. 按「查詢讀頭類型」，核對讀頭名稱、代碼及 API 版本。頁面會檢查名稱及代碼是否有效。
3. 按「查詢支援功能」查看 App 提供的能力。此操作不需要連上實體讀頭。
4. 用實體鍵掃描一次，再按「觸發掃描」掃描一次。每次成功解碼應各新增一筆。最新條碼保留原文，紀錄以 JSON 字串顯示控制字元。
5. 取消訂閱後用實體鍵掃描，確認次數不增加。重新開啟訂閱，再掃描一筆並確認沒有重複事件。
6. 重載後再按初始化。切換至背景時頁面不接收掃描事件，回到前景再測一次。

頁面只在記憶體中保留最近 100 筆紀錄。「清除紀錄」只清空紀錄，重新載入會重設最新條碼與次數。請用測試資料驗收。

## JavaScript 介面

| 方法 | 用途 |
| --- | --- |
| `await CipherBarcode.initialize()` | 等待 ReaderService 和掃描回呼就緒 |
| `await CipherBarcode.readReaderType()` | 取得 `readerType`、`readerTypeValue`、`apiVersion` |
| `await CipherBarcode.getCapabilities()` | 查詢 App 支援的操作 |
| `await CipherBarcode.triggerScan()` | 發出掃描指令，實際結果由訂閱回傳 |
| `const off = CipherBarcode.subscribe(text => …)` | 同步訂閱掃描文字，呼叫 `off()` 取消 |

## 發布與版本

沿用原有 Pages 網址。發布前請先準備支援以上五個方法的 APK，並配套更新。只有舊版介面的 APK 無法操作此頁。
