# 在我家猫眼里，我到底是什么？

一个面向年轻养猫用户的趣味互动测试（MVP）。
它不会说话，但它可能早就给你安排好了身份。🐾

> 本测试仅供趣味互动，不代表对猫咪真实心理或行为状态的专业判断。

---

## 如何本地运行

本项目是零依赖纯前端网站（无构建步骤）：

```bash
cd cat-test
node serve.js
# 浏览器打开 http://localhost:4174
```

也可以用 `python3 -m http.server 4174` 起静态服务。

> 默认测试访问码：**CAT2026**（也支持 MEOW，不区分大小写）

## 页面流程

欢迎页（访问码）→ 测试介绍页 → 24 道题 → 结果生成动画（约 3 秒）→ 完整结果报告 → 分享结果卡（1080×1440 PNG）

- 答题进度与结果保存在浏览器 `localStorage`，刷新可继续、可返回上一题。
- 访问码验证通过后本地记住，刷新不会重复输入。

## 想改内容？改这里

| 想改什么 | 文件 |
| --- | --- |
| 测试访问码 | `data/access-config.js`（改 `codes` 数组） |
| 题目、选项、每个选项的计分权重 | `data/questions.js` |
| 6 种身份的文案（分析、发现、建议、结果卡文案） | `data/results.js` |
| 计分规则 / 第二身份判定阈值 | `utils/scoring.js` |
| 配色、字体、间距等视觉 | `styles/main.css` |
| 结果卡布局与导出 | `components/ResultCard.js` |

## 计分说明

- 六个维度：FOOD（饭票）/ AFFECTION（偏爱）/ COEXIST（室友）/ CARE（铲屎官）/ PLAY（玩伴）/ SECURITY（安全基地）。
- 每个选项可同时给 1~2 个维度不同权重；所有答案累加后取最高分为主身份。
- 如果第二名与第一名分差 ≤ `SECOND_IDENTITY_DIFF`（默认 1），结果页会显示「你的第二身份」。
- 纯函数计分，同样答案永远得到同样结果，不使用随机数。
- 已校验：六种身份分布均衡（约 9%–22%），且都能通过不同答案组合出现。

## 如何新增一种测试（未来扩展）

网站结构已按「一套引擎 + 数据驱动」设计，未来加《在我家狗眼里，我到底是什么？》时：

1. 复制 `cat-test/` 目录，改 `data/questions.js`、`data/results.js`、`data/access-config.js`。
2. 组件（欢迎页 / 介绍页 / 测试引擎 / 结果页 / 结果卡）无需改动，直接复用。
3. 修改 `app.js` 里的 localStorage key（如 `dog-eye-test-...`），避免和猫测试共用进度。

## 访问码：未来如何升级为数据库邀请码系统

当前为 MVP 演示版访问控制，纯前端本地验证（代码中有注释说明）。
未来升级路径：

1. 接入 Supabase / 自建后端，把 `data/access-config.js` 的本地校验换成接口请求。
2. 数据库存一次性邀请码（用过即失效）、使用记录。
3. 前端把 `isAccessGranted()` 改成调用后端验证接口并保存会话令牌。

## 验证

- `work/verify-scoring.mjs`：题目结构、确定性、六身份可达性、权重平衡
- `work/e2e.mjs`：完整浏览器流程（访问码、24 题、结果页、结果卡导出、移动端/桌面端布局）
- `outputs/`（项目根目录）：6 种身份的示例结果卡预览

---
## 🚀 部署上线（免备案）

**备案只针对「国内服务器 + 域名」**。把网站放到境外服务上，就不需要任何备案。推荐用 **Vercel（免费托管）+ Supabase（免费数据库）**，两个都免备案、都有免费额度。

### 需要准备

1. 一个 GitHub 账号（免费，用来存代码）
2. 一个 Vercel 账号（免费，打开 vercel.com 用 GitHub 登录）
3. 一个 Supabase 账号（免费，打开 supabase.com 注册）

### 第一步：把代码放到 GitHub

1. 注册 GitHub → 新建仓库（Repository），名字随意，如 `cat-test`
2. 把 `cat-test` 文件夹里的**所有文件**上传到仓库（网页上点 Add file → Upload files 直接拖拽即可）
3. 建议把 `data/codes.json` 一起传上去（里面是未使用的邀请码，方便对照）

### 第二步：建 Supabase 数据库

1. 打开 supabase.com → New project → 随便起名，区域选 **Singapore**（离国内近一些）
2. 记下密码（数据库密码）
3. 建好后，左侧菜单打开 **SQL Editor** → New query
4. 把项目里的 `supabase-setup.sql` 全部内容粘贴进去 → Run（这会建好邀请码表并导入 23 个码）
5. 左侧 **Project Settings → API**，复制两样东西：
   - `Project URL`（形如 `https://xxxx.supabase.co`）
   - `anon public` key（一长串）

### 第三步：部署到 Vercel

1. 打开 vercel.com → 用 GitHub 登录 → **Add New → Project**
2. 选择刚才的 `cat-test` 仓库 → Import
3. 点击 **Environment Variables**，添加两个变量：
   - `SUPABASE_URL` = 刚复制的 Project URL
   - `SUPABASE_ANON_KEY` = 刚复制的 anon key
4. 点 **Deploy**，等 1~2 分钟
5. 完成后会给你一个网址，形如 `https://cat-test-xxxx.vercel.app` —— **这就是发给买家的网址**

> 以后每次在 GitHub 仓库里改了文件，Vercel 会自动重新部署。

### 验证是否部署成功

打开 Vercel 给的网址，输入一个邀请码（比如 `MM2U4FXX`）：
- 能进入测试页 = 成功
- 提示「验证服务还在准备中」= 环境变量没配好，检查 SUPABASE_URL / SUPABASE_ANON_KEY
- 同一个码换浏览器再输一次 = 提示「已经用过了」= 数据库写入正常

### 每卖一单怎么加新码

```bash
node work/generate-codes.mjs 30
```

脚本会打印新码 + 一行 SQL。把 SQL 复制到 Supabase 的 SQL Editor 里 Run 一下，新码就进数据库了。然后把这批码发给买家即可。

### 查看哪些码用过了

Supabase → Table Editor → `invite_codes` 表，`used: true` 的就是用掉的，还能看到 `used_at` 使用时间。

### 备选方案（不想用 Vercel/Supabase）

| 方案 | 优点 | 缺点 | 费用 |
| --- | --- | --- | --- |
| **Railway / Render**（境外 Node 平台） | 直接跑 `serve.js`，几乎不改代码 | 免费版会休眠，正式用建议付费；`codes.json` 是文件存储，需要挂载磁盘才持久 | 约 $5/月 |
| **境外小 VPS**（香港/日本） | 完全可控 | 需要一点 Linux 操作 | 约 ¥30~60/月 |

> 用 Railway/VPS 时，把邀请码文件路径通过环境变量 `CODES_FILE` 指到持久磁盘即可（`serve.js` 已支持）。

### 为什么不建议「纯静态托管」（GitHub Pages / Netlify 静态）

这些平台**不能跑验证接口**，验证码只能写在前端，任何人都能从网页源码里扒走，等于白卖。所以售卖版一定要用能跑接口的方案（Vercel 或上面的备选）。
