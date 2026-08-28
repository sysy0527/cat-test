/**
 * utils/dom.js
 * 轻量 DOM 辅助函数。
 */
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

/** 在元素内渲染视图并触发进入动画 */
export function renderView(container, viewNode) {
  container.innerHTML = '';
  container.appendChild(viewNode);
  requestAnimationFrame(() => {
    viewNode.classList.add('is-in');
  });
}

/** 数字补零：7 -> 07 */
export function pad2(n) {
  return String(n).padStart(2, '0');
}
