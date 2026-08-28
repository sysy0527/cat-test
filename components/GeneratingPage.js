/**
 * components/GeneratingPage.js
 * 结果生成动画：四段文案依次出现，约 3 秒。
 */
import { el } from '../utils/dom.js';

const LINES = [
  '正在整理它留给你的那些小线索…… 🐾',
  '它可能没有说过喜欢你。',
  '但它已经用自己的方式，回答过很多次。',
  '正在生成你的猫咪视角身份……',
];

export function createGeneratingPage({ onDone }) {
  const view = el('div', 'view screen generating');

  const ring = el('div', 'gen-ring');
  ring.appendChild(el('span', 'paw', '🐾'));
  const lines = el('div', 'gen-lines');
  const meta = el('p', 'gen-meta', 'JUST A MOMENT');

  view.append(ring, lines, meta);

  const timer = [];
  LINES.forEach((text, i) => {
    const line = el('p', 'gen-line', text);
    lines.appendChild(line);
    // 每句间隔稍长，营造「停顿」感
    timer.push(setTimeout(() => line.classList.add('show'), 350 + i * 720));
  });
  timer.push(setTimeout(() => onDone && onDone(), 350 + LINES.length * 720 + 420));

  const cleanup = () => timer.forEach(clearTimeout);
  view._cleanup = cleanup;

  return view;
}
