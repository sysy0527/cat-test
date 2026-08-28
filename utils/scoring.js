/**
 * utils/scoring.js
 * 计分逻辑：每个选项可同时给 1~2 个维度加分，取最高分为主结果。
 * 纯函数、确定性：同样答案永远得到同样结果（不使用随机数）。
 */
import { QUESTIONS } from '../data/questions.js';
import { DIMENSION_ORDER } from '../data/results.js';

// 第二名与第一名分差不超过该值，则显示「你的第二身份」
export const SECOND_IDENTITY_DIFF = 1;

const EMPTY_SCORES = () => ({
  FOOD: 0,
  AFFECTION: 0,
  COEXIST: 0,
  CARE: 0,
  PLAY: 0,
  SECURITY: 0,
});

/** 根据答题索引数组（0~3）计算六个维度总分 */
export function computeScores(answers) {
  const scores = EMPTY_SCORES();
  for (let i = 0; i < QUESTIONS.length; i++) {
    const optionIndex = answers[i];
    if (optionIndex === null || optionIndex === undefined) continue;
    const option = QUESTIONS[i].options[optionIndex];
    if (!option) continue;
    for (const [key, value] of Object.entries(option.weights)) {
      if (key in scores) scores[key] += value;
    }
  }
  return scores;
}

/** 计算最终结果：主身份 + 可能的第二身份 + 完整排名（并列按固定顺序，保证确定性） */
export function computeResult(answers) {
  const scores = computeScores(answers);
  const ranking = DIMENSION_ORDER.map((id) => ({ id, score: scores[id] }))
    .sort((a, b) => b.score - a.score || DIMENSION_ORDER.indexOf(a.id) - DIMENSION_ORDER.indexOf(b.id));
  const top = ranking[0];
  const second = ranking[1];
  const secondId = top.score - second.score <= SECOND_IDENTITY_DIFF ? second.id : null;
  return {
    topId: top.id,
    secondId,
    scores,
    ranking,
  };
}
