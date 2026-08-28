/**
 * data/access-config.js
 * 测试访问码配置。
 *
 * mode 说明：
 *   'api'  —— 一次性邀请码模式（售卖用）：每个买家一个随机码，
 *             由服务器（serve.js 的 /api/verify-code）验证，
 *             默认「用一次即失效」，别人无法从网页源码拿到码。
 *   'local'—— 本地固定码模式（演示用）：码写在前端，任何人都能扒出来。
 *
 * ⚠️ 安全说明：
 * 当前版本为 MVP 演示版访问控制，/api/verify-code 是极简本地验证。
 * 未来正式售卖建议升级为 Supabase / 数据库 / 一次性邀请码系统，
 * 并把验证逻辑放到后端数据库中（见 README「未来如何升级」）。
 */
export const ACCESS_CONFIG = {
  // 是否启用访问码
  enabled: true,
  // 验证模式：'api' = 一次性邀请码（售卖用）；'local' = 本地固定码（演示用）
  mode: 'api',
  // 每个邀请码是否只能激活一次（仅 api 模式生效）
  oneTimeUse: true,
  // 仅 local 模式生效的固定码（售卖时请清空，避免被扒出来）
  codes: [],
  // 服务器验证接口（api 模式）
  apiEndpoint: '/api/verify-code',
  // 输入框提示
  placeholder: '请输入你的测试访问码',
};
