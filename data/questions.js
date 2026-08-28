/**
 * data/questions.js
 * 24 道关于「你和猫的日常相处」的情境题。
 *
 * 六个维度（dimensions）：
 *   FOOD      终身饭票   —— 食物、饭点、资源
 *   AFFECTION 偷偷偏爱的人类 —— 主动靠近、熟悉、陪伴
 *   COEXIST   高级室友   —— 独立、边界、共享空间
 *   CARE      专属铲屎官 —— 照料、生活服务、寻求帮助
 *   PLAY      头号玩伴   —— 玩具、游戏、互动
 *   SECURITY  安全基地   —— 陌生环境、紧张时寻找熟悉的人
 *
 * 每个选项可以同时给 1~2 个维度不同权重（weights）。
 * 计分逻辑见 utils/scoring.js。
 */

export const QUESTIONS = [
  {
    id: 'q01',
    text: '早上你还在睡，猫先醒了。它通常会——',
    options: [
      { text: '跳上床，用头蹭你，直到你醒来', weights: { AFFECTION: 1, SECURITY: 2 } },
      { text: '坐在窗边看外面，等你自己起床', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '在空碗边叫两声，提醒你该放饭了', weights: { FOOD: 3 } },
      { text: '安静待在角落里，你醒了它才出现', weights: { COEXIST: 1 } },
    ],
  },
  {
    id: 'q02',
    text: '到了饭点，你家猫最常出现的动作是——',
    options: [
      { text: '准时蹲在碗边，用眼神催促你', weights: { FOOD: 3 } },
      { text: '蹭你的腿，边叫边带你往厨房走', weights: { FOOD: 2, AFFECTION: 1 } },
      { text: '只有你拿出猫粮时，它才跑过来', weights: { COEXIST: 2, FOOD: 1 } },
      { text: '你走到哪它跟到哪，顺便等开饭', weights: { FOOD: 2, AFFECTION: 1 } },
    ],
  },
  {
    id: 'q03',
    text: '你下班回家推开门，猫的反应通常是——',
    options: [
      { text: '立刻跑过来，在你脚边绕圈、翻肚皮', weights: { AFFECTION: 2, SECURITY: 1 } },
      { text: '从角落探出头看一眼，确认是你，继续趴着', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '喵喵叫着迎上来，像在问你今天去哪了', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '已经在门口等着，用头蹭你的手', weights: { AFFECTION: 1, COEXIST: 2 } },
    ],
  },
  {
    id: 'q04',
    text: '晚上你准备睡觉，猫通常——',
    options: [
      { text: '睡在你枕头边或脚边', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '有自己的窝，自己睡', weights: { COEXIST: 1 } },
      { text: '先陪你躺一会儿，再回自己的地方', weights: { AFFECTION: 1, COEXIST: 2 } },
      { text: '半夜跑酷，白天才来黏你', weights: { PLAY: 3 } },
    ],
  },
  {
    id: 'q05',
    text: '每次给猫梳毛、剪指甲的时候——',
    options: [
      { text: '它很配合，甚至会翻肚皮让你梳', weights: { CARE: 3 } },
      { text: '有点抗拒，但最后还是让你弄完', weights: { CARE: 3 } },
      { text: '基本靠哄，需要零食诱惑', weights: { PLAY: 3 } },
      { text: '它很信任你，再不愿意也让你碰', weights: { CARE: 2, SECURITY: 1 } },
    ],
  },
  {
    id: 'q06',
    text: '你拿出逗猫棒的时候，猫会——',
    options: [
      { text: '立刻进入状态，跟你玩到尽兴', weights: { PLAY: 3 } },
      { text: '看心情，有时陪玩有时不理', weights: { PLAY: 3 } },
      { text: '会玩，但更喜欢把玩具叼回你面前', weights: { PLAY: 3 } },
      { text: '玩一会儿就自己去找别的乐子', weights: { PLAY: 3 } },
    ],
  },
  {
    id: 'q07',
    text: '带猫去新环境（比如新家或医院），它紧张的时候会——',
    options: [
      { text: '第一时间找你，躲在你怀里或脚边', weights: { SECURITY: 3 } },
      { text: '找个角落躲起来，但会观察你在哪', weights: { SECURITY: 1, COEXIST: 2 } },
      { text: '你叫它名字，它会回应并慢慢靠近你', weights: { SECURITY: 2, AFFECTION: 1 } },
      { text: '只要你在，它很快就适应了', weights: { SECURITY: 1, CARE: 2 } },
    ],
  },
  {
    id: 'q08',
    text: '家里来了陌生人，你家猫——',
    options: [
      { text: '先观察，确认安全后再靠近', weights: { COEXIST: 1, SECURITY: 2 } },
      { text: '躲到你身后，偷偷看', weights: { SECURITY: 1, AFFECTION: 1 } },
      { text: '直接迎上去社交，完全不怕', weights: { PLAY: 3 } },
      { text: '一直待在它觉得安全的地方，不理会', weights: { COEXIST: 2 } },
    ],
  },
  {
    id: 'q09',
    text: '你在电脑前工作的时候，猫通常——',
    options: [
      { text: '趴在键盘旁边或者你腿上，陪着', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '趴在远处看着你，保持自己的空间', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '时不时过来蹭一下，然后走开', weights: { AFFECTION: 1, COEXIST: 2 } },
      { text: '会趴在你能看到它的地方，安心睡觉', weights: { SECURITY: 2, COEXIST: 1 } },
    ],
  },
  {
    id: 'q10',
    text: '你对着猫说话的时候，它会——',
    options: [
      { text: '用叫声回应你，像在跟你聊天', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '竖起耳朵听，然后眨眨眼睛', weights: { AFFECTION: 1, COEXIST: 1 } },
      { text: '看你一眼，继续做自己的事', weights: { COEXIST: 2 } },
      { text: '走过来蹭你，像在说「知道了」', weights: { CARE: 3 } },
    ],
  },
  {
    id: 'q11',
    text: '你给猫准备食物的时候——',
    options: [
      { text: '每天准时，它已经形成了自己的生物钟', weights: { FOOD: 3 } },
      { text: '它会跟着你进厨房，看你准备', weights: { FOOD: 2, AFFECTION: 1 } },
      { text: '你偶尔会忘记，它会提醒你', weights: { FOOD: 2, CARE: 1 } },
      { text: '你准备什么它吃什么，它不太挑', weights: { FOOD: 2, COEXIST: 1 } },
    ],
  },
  {
    id: 'q12',
    text: '清理猫砂盆这件事——',
    options: [
      { text: '你每天铲，它只负责用', weights: { CARE: 3 } },
      { text: '你固定时间清理，它很满意', weights: { CARE: 2, COEXIST: 1 } },
      { text: '你有时候会忘记，它会用行动提醒你', weights: { CARE: 3, FOOD: 1 } },
      { text: '你清理的时候，它会在一旁看着', weights: { CARE: 3 } },
    ],
  },
  {
    id: 'q13',
    text: '你出门前，猫的表现——',
    options: [
      { text: '在门口送你，像是在说「早点回来」', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '看一眼，继续睡觉，完全不担心', weights: { COEXIST: 1 } },
      { text: '会跟着你走到门口，然后停下来', weights: { AFFECTION: 1, COEXIST: 2 } },
      { text: '你在穿鞋的时候它就开始蹭你', weights: { AFFECTION: 1, CARE: 2 } },
    ],
  },
  {
    id: 'q14',
    text: '你家猫最爱的「玩具」可能是——',
    options: [
      { text: '你买的各种逗猫棒、毛绒玩具', weights: { PLAY: 3 } },
      { text: '纸箱、纸团、随手捡来的东西', weights: { PLAY: 3 } },
      { text: '你的手或脚（虽然你不太想承认）', weights: { PLAY: 3 } },
      { text: '它自己发现的小飞虫', weights: { PLAY: 3 } },
    ],
  },
  {
    id: 'q15',
    text: '你坐在沙发上看电视，猫会——',
    options: [
      { text: '跳到你腿上趴下，跟你一起看', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '坐在沙发另一头，保持距离', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '趴在你旁边，尾巴偶尔碰你', weights: { AFFECTION: 1, COEXIST: 2 } },
      { text: '在你和它自己的窝之间来回切换', weights: { COEXIST: 1, SECURITY: 2 } },
    ],
  },
  {
    id: 'q16',
    text: '你心情不好的时候，猫会——',
    options: [
      { text: '主动过来趴在你身边，安静陪着', weights: { AFFECTION: 1, CARE: 2 } },
      { text: '远远看着你，确认你没事', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '用头蹭你，像在安慰你', weights: { AFFECTION: 1, SECURITY: 2 } },
      { text: '继续做自己的事，但会偶尔看你', weights: { COEXIST: 1, CARE: 2 } },
    ],
  },
  {
    id: 'q17',
    text: '打雷或者吸尘器响的时候，猫的反应——',
    options: [
      { text: '第一时间躲到你身边，藏在你怀里', weights: { SECURITY: 3 } },
      { text: '找个隐蔽角落躲起来，但会偷偷确认你在', weights: { SECURITY: 1, COEXIST: 2 } },
      { text: '会跑到你身边，但不是特别紧张', weights: { SECURITY: 2, AFFECTION: 1 } },
      { text: '它很淡定，完全不受影响', weights: { COEXIST: 1 } },
    ],
  },
  {
    id: 'q18',
    text: '你叫猫的名字，它会——',
    options: [
      { text: '马上跑过来，像听得懂一样', weights: { AFFECTION: 1, CARE: 2 } },
      { text: '动动耳朵，然后慢慢走过来', weights: { AFFECTION: 2, COEXIST: 1 } },
      { text: '看你一眼，表示「听到了但不想动」', weights: { COEXIST: 1 } },
      { text: '只有你手里有吃的才来', weights: { FOOD: 2, COEXIST: 1 } },
    ],
  },
  {
    id: 'q19',
    text: '你家猫最喜欢睡在——',
    options: [
      { text: '你的床上，尤其是你身边', weights: { AFFECTION: 2, SECURITY: 1 } },
      { text: '它自己的猫窝或猫爬架', weights: { COEXIST: 1 } },
      { text: '客厅沙发、窗台等「领地」', weights: { COEXIST: 1, SECURITY: 1 } },
      { text: '会换地方，但总在你附近', weights: { SECURITY: 1, AFFECTION: 1 } },
    ],
  },
  {
    id: 'q20',
    text: '你出差几天回来，猫的表现——',
    options: [
      { text: '特别黏人，一直跟着你', weights: { AFFECTION: 1, SECURITY: 1 } },
      { text: '有点生气的样子，但很快又蹭你', weights: { AFFECTION: 1, CARE: 2 } },
      { text: '像什么都没发生，但会一直待在你附近', weights: { SECURITY: 1, COEXIST: 2 } },
      { text: '会对你叫几声，像是在「汇报」这几天的事', weights: { AFFECTION: 1, FOOD: 2 } },
    ],
  },
  {
    id: 'q21',
    text: '猫饿了想让你喂它，它通常怎么表达？',
    options: [
      { text: '蹲在碗边，用眼神或者尾巴示意', weights: { FOOD: 3 } },
      { text: '喵喵叫，直到你注意到它', weights: { FOOD: 1, CARE: 2 } },
      { text: '带你去放猫粮的地方', weights: { FOOD: 2, AFFECTION: 1 } },
      { text: '蹭你的腿，边蹭边叫', weights: { FOOD: 2, AFFECTION: 1 } },
    ],
  },
  {
    id: 'q22',
    text: '在它眼里，你觉得自己更像是——',
    options: [
      { text: '提供食物的「饭票」', weights: { FOOD: 3 } },
      { text: '可以一起玩的「伙伴」', weights: { PLAY: 3 } },
      { text: '照顾它起居的「管家」', weights: { CARE: 3 } },
      { text: '它信任的「安全港湾」', weights: { SECURITY: 3 } },
    ],
  },
  {
    id: 'q23',
    text: '你想撸猫的时候，它通常——',
    options: [
      { text: '很配合，甚至会主动把头凑过来', weights: { AFFECTION: 1, CARE: 2 } },
      { text: '看心情，心情好就让摸', weights: { COEXIST: 1, AFFECTION: 1 } },
      { text: '会轻轻咬你一下，但不下重口', weights: { PLAY: 3 } },
      { text: '蹭你的手，让你摸个够', weights: { AFFECTION: 1, CARE: 2 } },
    ],
  },
  {
    id: 'q24',
    text: '如果用一个画面形容你和猫的关系，最接近的是——',
    options: [
      { text: '它永远在饭点等你', weights: { FOOD: 3 } },
      { text: '它在你怀里打呼噜', weights: { AFFECTION: 2, SECURITY: 1 } },
      { text: '你们各自有自己的空间，偶尔共享沙发', weights: { COEXIST: 1 } },
      { text: '它害怕时，第一反应是找你', weights: { SECURITY: 3 } },
    ],
  },
];

export const QUESTION_COUNT = QUESTIONS.length;
