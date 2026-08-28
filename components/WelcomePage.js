/**
 * components/WelcomePage.js
 * 欢迎页：输入测试访问码。
 * mode='api' 时通过服务器验证（一次性邀请码）；mode='local' 时本地验证（演示用）。
 */
import { el } from '../utils/dom.js';
import { ACCESS_CONFIG } from '../data/access-config.js';

export function createWelcomePage({ onSuccess, onBack }) {
  const view = el('div', 'view screen welcome');

  view.appendChild(el('span', 'welcome-paw', '🐾'));

  const title = el('h1', 'welcome-title');
  const line1 = document.createElement('span');
  line1.appendChild(document.createTextNode('在我家猫眼里，'));
  title.appendChild(line1);
  title.appendChild(el('br'));
  const hl = el('span', 'hl', '我到底是什么？');
  title.appendChild(hl);
  view.appendChild(title);

  view.appendChild(el('p', 'welcome-sub', '它不会说话，但它可能早就给你安排好了身份。'));

  const box = el('div', 'access-box');

  const input = document.createElement('input');
  input.className = 'access-field';
  input.type = 'text';
  input.placeholder = ACCESS_CONFIG.placeholder || '请输入你的测试访问码';
  input.autocomplete = 'off';
  input.setAttribute('enterkeyhint', 'go');

  const error = el('p', 'access-error', '这个访问码好像不太对，再检查一下吧 🐾');
  const note = el('p', 'access-note', '需要测试访问码才能开始哦 🐾');

  const submitBtn = el('button', 'btn btn-primary btn-block', '进入测试 →');
  submitBtn.addEventListener('click', () => verify());

  box.append(input, error, submitBtn, note);
  view.appendChild(box);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verify();
  });
  input.addEventListener('input', () => error.classList.remove('show'));

  async function verify() {
    const value = (input.value || '').trim().toUpperCase();
    if (!ACCESS_CONFIG.enabled) {
      onSuccess(value);
      return;
    }
    if (ACCESS_CONFIG.mode === 'api') {
      // 服务器一次性邀请码验证
      try {
        const res = await fetch(ACCESS_CONFIG.apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: value }),
        });
        const data = await res.json();
        if (data.ok) {
          error.classList.remove('show');
          onSuccess(value);
        } else if (data.reason === 'used') {
          showError('这个访问码好像已经用过了……可以联系卖家重新获取 🐾');
        } else if (data.reason === 'setup') {
          showError('验证服务还在准备中，请稍后再试或联系卖家 🐾');
        } else {
          showError('这个访问码好像不太对，再检查一下吧 🐾');
        }
      } catch {
        showError('暂时连不上验证服务，请稍后再试 🐾');
      }
    } else {
      // 本地固定码（仅演示用）
      const ok = ACCESS_CONFIG.codes.map((c) => String(c).trim().toUpperCase()).includes(value);
      if (ok) {
        error.classList.remove('show');
        onSuccess(value);
      } else {
        showError('这个访问码好像不太对，再检查一下吧 🐾');
      }
    }
  }

  function showError(msg) {
    error.textContent = msg;
    error.classList.add('show');
  }

  return view;
}
