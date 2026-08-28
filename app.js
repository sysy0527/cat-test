/**
 * app.js
 * 应用入口与轻量路由：welcome（访问码）→ intro → test → generating → result
 * 进度与结果保存在 localStorage；访问码验证结果也保存在本地，刷新后可继续。
 */
import { QUESTION_COUNT } from './data/questions.js';
import { loadState, saveState, makeNewState } from './utils/storage.js';
import { computeResult } from './utils/scoring.js';
import { renderView } from './utils/dom.js';
import { createWelcomePage } from './components/WelcomePage.js';
import { createIntroPage } from './components/IntroPage.js';
import { createTestEngine } from './components/TestEngine.js';
import { createGeneratingPage } from './components/GeneratingPage.js';
import { createResultPage } from './components/ResultPage.js';

const ACCESS_KEY = 'cat-eye-test-access-v1';
const appEl = document.getElementById('app');
let currentCleanup = null;

function isAccessGranted() {
  try {
    return localStorage.getItem(ACCESS_KEY) === '1';
  } catch {
    return false;
  }
}

function grantAccess() {
  try {
    localStorage.setItem(ACCESS_KEY, '1');
  } catch {
    // ignore
  }
}

// 恢复或新建测试状态
let state = loadState();
if (!state || state.answers.length !== QUESTION_COUNT) {
  state = makeNewState(QUESTION_COUNT);
}

function persist() {
  saveState(state);
}

function navigate(name) {
  location.hash = `#/${name}`;
}

function cleanupView() {
  if (currentCleanup) {
    try { currentCleanup(); } catch { /* ignore */ }
    currentCleanup = null;
  }
}

function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'welcome';
  const granted = isAccessGranted();
  let view = null;

  // 需要访问码的页面统一校验
  const guarded = ['intro', 'test', 'generating', 'result'];
  if (guarded.includes(hash) && !granted) {
    navigate('welcome');
    return;
  }

  switch (hash) {
    case 'welcome': {
      if (granted) {
        navigate('intro');
        return;
      }
      view = createWelcomePage({
        onSuccess: () => {
          grantAccess();
          navigate('intro');
        },
      });
      break;
    }
    case 'intro': {
      view = createIntroPage({
        onStart: () => {
          state = makeNewState(QUESTION_COUNT);
          persist();
          navigate('test');
        },
        onBack: () => navigate('welcome'),
      });
      break;
    }
    case 'test': {
      if (state.finished) {
        navigate('result');
        return;
      }
      view = createTestEngine({
        state,
        onAnswer: (step, optionIndex) => {
          state.answers[step] = optionIndex;
          state.step = step;
          persist();
        },
        onStep: (newStep) => {
          state.step = newStep;
          persist();
        },
        onComplete: () => {
          const result = computeResult(state.answers);
          state.finished = true;
          state.result = result;
          persist();
          navigate('generating');
        },
        onExit: () => navigate('welcome'),
      });
      break;
    }
    case 'generating': {
      if (!state.finished) {
        navigate('test');
        return;
      }
      view = createGeneratingPage({
        onDone: () => navigate('result'),
      });
      break;
    }
    case 'result': {
      if (!state.finished || !state.result) {
        navigate('test');
        return;
      }
      view = createResultPage({
        result: state.result,
        onRetake: () => {
          state = makeNewState(QUESTION_COUNT);
          persist();
          navigate('intro');
        },
      });
      break;
    }
    default: {
      navigate('welcome');
      return;
    }
  }

  cleanupView();
  renderView(appEl, view);
  currentCleanup = view._cleanup || null;
}

// 每次路由都从 localStorage 重新同步状态（兼容前进/后退、直接改 URL）
window.addEventListener('hashchange', () => {
  const saved = loadState();
  if (saved) state = saved;
  route();
});
route();
