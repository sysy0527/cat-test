/**
 * utils/storage.js
 * 用 localStorage 保存测试进度与最终结果，刷新页面可以继续。
 */
const KEY = 'cat-eye-test-state-v1';

const DEFAULT_STATE = {
  answers: null,   // 长度 24 的数组，未作答为 null
  step: 0,         // 当前题号索引
  finished: false,
  result: null,    // computeResult 的返回值
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function loadState() {
  const state = read();
  if (!state || !Array.isArray(state.answers)) return null;
  return state;
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 隐私模式等场景下写入失败时静默处理
  }
}

export function clearState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

export function makeNewState(count) {
  return {
    answers: Array(count).fill(null),
    step: 0,
    finished: false,
    result: null,
  };
}
