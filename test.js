'use strict';

const element = id => document.getElementById(id);
const api = window.CipherBarcode;
const available = api && ['initialize', 'readReaderType', 'getCapabilities', 'triggerScan', 'subscribe']
  .every(method => typeof api[method] === 'function');
const log = [];
let ready = false;
let busy = false;
let unsubscribe = null;
let count = 0;

function record(message) {
  log.unshift(new Date().toLocaleTimeString('zh-TW', { hour12: false }) + '  ' + message);
  if (log.length > 100) log.pop();
  element('log').textContent = log.join('\n');
}

function show(message, error = false) {
  element('status').textContent = message;
  element('status').className = error ? 'error' : '';
  record(message);
}

function render() {
  element('initialize').disabled = !available || busy || ready;
  element('query').disabled = element('toggle').disabled = busy || !ready;
  element('capabilities').disabled = busy || !available;
  element('trigger').disabled = busy || !ready || !unsubscribe;
  element('subscription').textContent = unsubscribe ? '已啟用' : '未啟用';
  element('toggle').textContent = unsubscribe ? '取消掃描訂閱' : '開啟掃描訂閱';
}

function onScan(text) {
  element('barcode').textContent = text;
  element('count').textContent = String(++count);
  record('收到條碼 ' + JSON.stringify(text));
}

function setSubscription(enabled) {
  if (enabled && !unsubscribe) {
    unsubscribe = api.subscribe(onScan);
  } else if (!enabled && unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }
}

function resetReader() {
  ready = false;
  setSubscription(false);
  element('service').textContent = '未就緒';
  element('result-status').textContent = '尚未查詢';
  for (const id of ['reader-name', 'reader-code', 'api-version']) element(id).textContent = '—';
}

function operation(id, label, action) {
  element(id).addEventListener('click', async () => {
    if (busy || element(id).disabled) return;
    busy = true;
    render();
    show(label + '中…');
    try {
      await action();
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      if (id !== 'capabilities') {
        resetReader();
        show(label + '失敗，請重新初始化。' + detail, true);
      } else {
        show(label + '失敗。' + detail, true);
      }
    } finally {
      busy = false;
      render();
    }
  });
}

operation('initialize', '初始化讀頭', async () => {
  element('service').textContent = '連線中…';
  await api.initialize();
  setSubscription(true);
  ready = true;
  element('service').textContent = '已連線';
  show('讀頭已就緒。可按實體掃描鍵或「觸發掃描」。');
});

operation('query', '查詢讀頭類型', async () => {
  const reader = await api.readReaderType();
  record(JSON.stringify(reader));
  if (!reader || typeof reader.readerType !== 'string' || !reader.readerType ||
      reader.readerType === 'None' || !Number.isFinite(reader.readerTypeValue)) {
    throw new Error('讀頭名稱或代碼無效。');
  }
  element('reader-name').textContent = reader.readerType;
  element('reader-code').textContent = String(reader.readerTypeValue);
  element('api-version').textContent = reader.apiVersion || '—';
  element('result-status').textContent = '測試通過';
  show('已取得讀頭類型。');
});

operation('capabilities', '查詢支援功能', async () => {
  const caps = await api.getCapabilities();
  const names = {
    initialize: '初始化', readReaderType: '查詢讀頭類型',
    triggerScan: '觸發掃描', scanEvents: '掃描訂閱'
  };
  element('features').textContent = Object.keys(names)
    .filter(key => caps[key] === true).map(key => names[key]).join('、') || '無';
  record(JSON.stringify(caps));
  show('已取得 App 支援的功能。');
});

operation('trigger', '觸發掃描', async () => {
  await api.triggerScan();
  show('已送出掃描指令。掃描結果會顯示在「最新條碼」。');
});

operation('toggle', '切換訂閱', () => {
  setSubscription(!unsubscribe);
  show(unsubscribe ? '已開啟掃描訂閱。' : '已取消訂閱。重新開啟後即可接收條碼。');
});

element('clear').addEventListener('click', () => {
  log.length = 0;
  element('log').textContent = '尚無紀錄';
});

if (available) {
  element('app-state').textContent = '已偵測 App';
  element('app-state').className = 'badge active';
  show('請初始化讀頭，連線完成後會自動訂閱掃描結果。');
} else {
  element('app-state').textContent = '未偵測到 App';
  show('找不到完整的 CipherBarcode 介面。請使用新版 CipherLab Browser 開啟此頁。', true);
}
render();
