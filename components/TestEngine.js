/**
 * components/TestEngine.js
 * 测试引擎：一次一题、进度条、选择动画、上一题/下一题。
 */
import { QUESTIONS, QUESTION_COUNT } from '../data/questions.js';
import { el, pad2 } from '../utils/dom.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function createTestEngine({ state, onAnswer, onStep, onComplete, onExit }) {
  let step = state.step;
  let locked = false;

  const view = el('div', 'view screen test');

  const head = el('div', 'test-head');
  const counter = el('span', 'eyebrow', `${pad2(step + 1)} / ${QUESTION_COUNT}`);
  const exitBtn = el('button', 'test-back', '✕ 退出');
  exitBtn.addEventListener('click', () => onExit && onExit());

  const progress = el('div', 'test-progress');
  const bar = el('div', 'bar');
  progress.appendChild(bar);

  const questionBox = el('div', 'test-question');
  const optionsBox = el('div', 'test-options');

  const actions = el('div', 'test-actions');
  const backBtn = el('button', 'test-back', '← 上一题');
  backBtn.disabled = step === 0;
  const foot = el('p', 'test-foot', '凭直觉选就好，别想太多 🐾');

  head.append(counter, exitBtn);
  actions.appendChild(backBtn);
  view.append(head, progress, questionBox, optionsBox, actions, foot);

  function goBack() {
    if (locked || step === 0) return;
    step -= 1;
    onStep(step);
    renderQuestion();
  }

  function advance() {
    if (step >= QUESTION_COUNT - 1) {
      onComplete();
      return;
    }
    step += 1;
    onStep(step);
    renderQuestion();
  }

  function renderQuestion() {
    locked = true;
    counter.textContent = `${pad2(step + 1)} / ${QUESTION_COUNT}`;
    bar.style.width = `${((step + 1) / QUESTION_COUNT) * 100}%`;
    backBtn.disabled = step === 0;

    const q = QUESTIONS[step];
    questionBox.innerHTML = '';
    questionBox.textContent = q.text;
    questionBox.classList.remove('question-enter');
    optionsBox.innerHTML = '';

    q.options.forEach((opt, i) => {
      const btn = el('button', 'option');
      const mark = el('span', 'mark', LETTERS[i]);
      const textSpan = el('span', null, opt.text);
      btn.append(mark, textSpan);

      if (state.answers[step] === i) btn.classList.add('selected');

      btn.addEventListener('click', () => {
        if (locked) return;
        if (state.answers[step] === i) return;
        onAnswer(step, i);
        locked = true;
        btn.classList.add('selected');
        Array.from(optionsBox.children).forEach((node) => {
          if (node !== btn) node.classList.add('dim');
        });
        setTimeout(() => advance(), 430);
      });

      optionsBox.appendChild(btn);
    });

    backBtn.addEventListener('click', goBack);

    requestAnimationFrame(() => {
      questionBox.classList.add('question-enter');
    });
    setTimeout(() => { locked = false; }, 90);
  }

  renderQuestion();
  return view;
}
