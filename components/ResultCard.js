/**
 * components/ResultCard.js
 * 分享结果卡：1080 × 1440 竖版，独立绘制，不截取页面。
 * 不显示网站网址，底部只保留低调的品牌名「猫咪关系观察室」。
 */

const W = 1080;
const H = 1440;

const COLORS = {
  paperTop: '#F8F3EA',
  paperBottom: '#EFE5D3',
  ink: '#2A241E',
  inkSoft: '#5A5248',
  muted: '#9A9080',
  accent: '#B5793C',
  line: 'rgba(42, 36, 30, 0.16)',
};

const FONT_SERIF = '"Didot", "Bodoni MT", "Playfair Display", Georgia, "Songti SC", serif';
const FONT_SANS = '-apple-system, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif';
const FONT_EMOJI = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

function makeGrain() {
  const g = document.createElement('canvas');
  g.width = 160;
  g.height = 160;
  const gctx = g.getContext('2d');
  const img = gctx.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + Math.random() * 60 - 30;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 9;
  }
  gctx.putImageData(img, 0, 0);
  return g;
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawLetterspaced(ctx, text, cx, y, spacing, font, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  const total = [...text].reduce((w, ch) => w + ctx.measureText(ch).width, 0) + spacing * (text.length - 1);
  let x = cx - total / 2;
  for (const ch of text) {
    ctx.fillText(ch, x, y);
    x += ctx.measureText(ch).width + spacing;
  }
}

function draw(ctx, pattern) {
  /* 背景 */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, COLORS.paperTop);
  bg.addColorStop(1, COLORS.paperBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* 颗粒 */
  const grain = ctx.createPattern(makeGrain(), 'repeat');
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = grain;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  /* 边框 */
  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(44, 44, W - 88, H - 88);
  ctx.lineWidth = 2;
  ctx.strokeStyle = COLORS.accent;
  const c = 40, L = 30;
  ctx.beginPath(); ctx.moveTo(c + L, c); ctx.lineTo(c, c); ctx.lineTo(c, c + L); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W - c - L, c); ctx.lineTo(W - c, c); ctx.lineTo(W - c, c + L); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(c + L, H - c); ctx.lineTo(c, H - c); ctx.lineTo(c, H - c - L); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W - c - L, H - c); ctx.lineTo(W - c, H - c); ctx.lineTo(W - c, H - c - L); ctx.stroke();

  const cx = W / 2;

  /* 顶部：🐾 报告标题 */
  ctx.font = `34px ${FONT_EMOJI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('🐾', cx, 168);

  drawLetterspaced(ctx, '我的猫咪视角身份鉴定报告', cx, 232, 3, `22px ${FONT_SANS}`, COLORS.ink);

  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - 120, 268); ctx.lineTo(cx + 120, 268); ctx.stroke();

  /* 中间：emoji + 名字 */
  ctx.font = `110px ${FONT_EMOJI}`;
  ctx.fillText(pattern.emoji, cx, 440);

  ctx.font = `800 66px ${FONT_SANS}`;
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(pattern.name, cx, 560);

  /* 专属描述（可换行） */
  ctx.font = `31px ${FONT_SANS}`;
  ctx.fillStyle = COLORS.inkSoft;
  const lineParts = wrapText(ctx, pattern.cardLine, 760);
  let ly = 672;
  for (const part of lineParts) {
    ctx.fillText(part, cx, ly);
    ly += 52;
  }
  const lineEnd = ly - 52;

  /* 底部文案 */
  ctx.font = `150px ${FONT_SERIF}`;
  ctx.fillStyle = 'rgba(181, 121, 60, 0.18)';
  ctx.fillText('“', cx - 60, lineEnd + 130);

  ctx.font = `31px ${FONT_SANS}`;
  ctx.fillStyle = COLORS.inkSoft;
  const quoteParts = wrapText(ctx, pattern.cardQuote, 760);
  let qy = lineEnd + 196;
  for (const part of quoteParts) {
    ctx.fillText(part, cx, qy);
    qy += 54;
  }

  /* 底部品牌 */
  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - 220, 1284); ctx.lineTo(cx + 220, 1284); ctx.stroke();

  ctx.font = `22px ${FONT_SANS}`;
  ctx.fillStyle = COLORS.muted;
  ctx.fillText('猫咪关系观察室', cx, 1340);

  ctx.font = `16px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(154, 144, 128, 0.85)';
  ctx.fillText('趣味互动测试 · 仅供娱乐', cx, 1386);
}

export function createResultCard({ pattern }) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  draw(ctx, pattern);

  const dataUrl = canvas.toDataURL('image/png');
  const img = document.createElement('img');
  img.className = 'card-canvas';
  img.src = dataUrl;
  img.alt = `${pattern.name} 结果卡`;
  img.draggable = false;

  function download() {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `猫咪视角身份-${pattern.name}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return { canvasEl: img, canvas, dataUrl, download };
}
