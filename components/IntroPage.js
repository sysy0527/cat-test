/**
 * components/IntroPage.js
 * 测试介绍页。
 */
import { el } from '../utils/dom.js';
import { PATTERNS } from '../data/results.js';
import { QUESTION_COUNT } from '../data/questions.js';

export function createIntroPage({ onStart, onBack }) {
  const view = el('div', 'view screen intro');

  view.appendChild(el('p', 'eyebrow', 'A Cat\u2019s-Eye Quiz'));

  const title = el('h2', 'intro-title', '有时候，我们以为自己很了解它。');
  view.appendChild(title);

  const body = el('p', 'intro-body');
  body.appendChild(document.createTextNode(
    '知道它喜欢吃什么，\n知道它什么时候会睡觉，\n也知道它什么时候又准备拆家。\n\n可是——\n\n你有没有想过，\n\n在它眼里，\n你到底是什么？'
  ));
  view.appendChild(body);

  const identities = el('div', 'intro-identities');
  PATTERNS.forEach((p) => {
    const chip = el('div', 'identity-chip');
    chip.appendChild(el('span', 'ic-emoji', p.emoji));
    chip.appendChild(el('span', null, p.name));
    identities.appendChild(chip);
  });
  view.appendChild(identities);

  view.appendChild(el('p', 'intro-meta', `${QUESTION_COUNT}个问题 · 大约3分钟`));

  const cta = el('div', 'intro-cta');
  const startBtn = el('button', 'btn btn-primary btn-block', '开始测试');
  startBtn.addEventListener('click', onStart);
  cta.appendChild(startBtn);
  const backBtn = el('button', 'btn-text', '← 返回');
  backBtn.addEventListener('click', onBack);
  cta.appendChild(backBtn);
  view.appendChild(cta);

  const hairline = document.createElement('hr');
  hairline.className = 'hairline';
  view.appendChild(hairline);
  view.appendChild(el('p', 'note', '本测试仅供趣味互动，不代表对猫咪真实心理或行为状态的专业判断。'));

  return view;
}
