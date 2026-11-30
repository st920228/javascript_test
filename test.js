'use strict';

const loadStatus = document.getElementById('load-status');
const runButton = document.getElementById('run-test');
const result = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const resultStatus = document.getElementById('result-status');

runButton.addEventListener('click', () => {
  const actual = 'test-001'.toUpperCase();
  const passed = actual === 'TEST-001';

  resultValue.textContent = actual;
  resultStatus.textContent = passed ? '通過' : '失敗';
  resultStatus.className = passed ? 'pass' : 'fail';
  result.hidden = false;
});

loadStatus.textContent = 'JavaScript 已載入';
loadStatus.classList.add('ready');
runButton.disabled = false;
