/**
 * components/ResultPage.js
 * 完整结果报告页。
 */
import { getPatternById } from '../data/results.js';
import { el } from '../utils/dom.js';
import { createResultCard } from './ResultCard.js';

export function createResultPage({ result, onRetake, onBackHome }) {
  const pattern = getPatternById(result.topId);
  const second = result.secondId ? getPatternById(result.secondId) : null;

  const view = el('div', 'view screen result');

  /* ---------- 顶部 ---------- */
  const hero = el('div', 'result-hero');
  hero.appendChild(el('p', 'result-kicker eyebrow', '我的猫咪视角身份'));
  hero.appendChild(el('p', 'result-lead', '在它眼里，你是——'));
  hero.appendChild(el('span', 'result-emoji', pattern.emoji));
  hero.appendChild(el('h2', 'result-name', pattern.name));
  hero.appendChild(el('p', 'result-core', pattern.core));
  view.appendChild(hero);

  /* ---------- 完整结果分析 ---------- */
  const s1 = el('section', 'section');
  const head1 = el('div', 'section-head');
  head1.appendChild(el('span', 'section-num', '01'));
  head1.appendChild(el('h3', 'section-title', '关于你的身份'));
  s1.append(head1, el('p', 'section-body', pattern.analysis));
  view.appendChild(s1);

  /* ---------- 你可能会发现 ---------- */
  const s2 = el('section', 'section');
  const head2 = el('div', 'section-head');
  head2.appendChild(el('span', 'section-num', '02'));
  head2.appendChild(el('h3', 'section-title', '你可能会发现'));
  s2.append(head2, el('p', 'section-body', pattern.discoveries));
  view.appendChild(s2);

  /* ---------- 你们的隐藏关系 ---------- */
  const s3 = el('section', 'section');
  const head3 = el('div', 'section-head');
  head3.appendChild(el('span', 'section-num', '03'));
  head3.appendChild(el('h3', 'section-title', '你们的隐藏关系'));
  s3.append(head3, el('p', 'section-body', pattern.hiddenRelation));
  view.appendChild(s3);

  /* ---------- 小建议 ---------- */
  const s4 = el('section', 'section');
  const head4 = el('div', 'section-head');
  head4.appendChild(el('span', 'section-num', '04'));
  head4.appendChild(el('h3', 'section-title', '一个轻松有趣的小建议'));
  s4.append(head4, el('p', 'section-body', pattern.tip));
  view.appendChild(s4);

  /* ---------- 第二身份 ---------- */
  if (second) {
    const sec = el('div', 'second-identity');
    sec.appendChild(document.createTextNode(`你的第二身份：${second.emoji} ${second.name}`));
    view.appendChild(sec);
  }

  /* ---------- 一句话 ---------- */
  const s5 = el('section', 'section');
  const head5 = el('div', 'section-head');
  head5.appendChild(el('span', 'section-num', '05'));
  head5.appendChild(el('h3', 'section-title', '它想对你说'));
  s5.appendChild(head5);
  const quoteBlock = el('div', 'quote-block');
  quoteBlock.appendChild(el('p', 'quote-label', 'A Note From Your Cat'));
  quoteBlock.appendChild(el('p', 'quote-text', pattern.cardQuote));
  s5.appendChild(quoteBlock);
  view.appendChild(s5);

  /* ---------- 按钮 ---------- */
  const actions = el('div', 'result-actions');
  const cardBtn = el('button', 'btn btn-primary btn-block', '生成我的结果卡');
  cardBtn.addEventListener('click', () => openCard());
  const retakeBtn = el('button', 'btn btn-outline btn-block', '重新测试');
  retakeBtn.addEventListener('click', () => onRetake && onRetake());
  actions.append(cardBtn, retakeBtn);
  view.appendChild(actions);

  /* ---------- 底部 ---------- */
  const metaNote = el('div', 'result-meta-note');
  metaNote.appendChild(el('p', 'note', '本测试仅供趣味互动，不代表对猫咪真实心理或行为状态的专业判断。'));
  view.appendChild(metaNote);

  /* ---------- 结果卡 ---------- */
  function openCard() {
    const overlay = el('div', 'card-overlay');
    const closeBtn = el('button', 'card-close', '✕');
    closeBtn.setAttribute('aria-label', '关闭结果卡');
    closeBtn.addEventListener('click', () => overlay.remove());

    const stage = el('div', 'card-stage');
    const card = createResultCard({ pattern });
    stage.appendChild(card.canvasEl);

    const actionsBox = el('div', 'card-actions');
    const downloadBtn = el('button', 'btn btn-primary btn-block', '保存我的结果卡');
    downloadBtn.addEventListener('click', () => card.download());
    const backBtn = el('button', 'btn btn-outline btn-block', '返回结果页');
    backBtn.addEventListener('click', () => overlay.remove());
    actionsBox.append(downloadBtn, backBtn);
    actionsBox.appendChild(el('p', 'card-tip', '也可以长按图片，保存到手机相册 📱'));

    overlay.append(closeBtn, stage, actionsBox);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
  }

  return view;
}
