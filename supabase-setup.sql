-- ============================================================
-- Supabase SQL 初始化（一次性执行）
-- 位置：Supabase 控制台 → SQL Editor → New query → 粘贴运行
-- ============================================================

-- 1) 创建邀请码表
create table if not exists public.invite_codes (
  code        text primary key,          -- 邀请码（大写）
  used        boolean not null default false,
  used_at     timestamptz,               -- 何时被使用
  created_at  timestamptz not null default now()
);

-- 2) MVP 阶段直接关闭行级安全（方便 anon key 读写）
--    注意：正式规模运营建议开启 RLS 并做更细的策略
alter table public.invite_codes disable row level security;

-- 3) 导入邀请码（以后新生成的码，用 work/generate-codes.mjs 输出 SQL 追加即可）
insert into public.invite_codes (code) values
  ('MM2U4FXX'), ('YE8PK4HH'), ('UMQDKN9N'), ('Y9D6H6G3'), ('53ABZ23C'),
  ('2HTQR7YS'), ('3EXA4W36'), ('M7ZHFVXF'), ('2YEUMXG6'), ('B2ZK5BKZ'),
  ('ZTU35XWB'), ('ZN253Z3F'), ('6U3832BE'), ('NNDKWK9W'), ('FZC8ESEZ'),
  ('SMSZEGJJ'), ('V48CHJJB'), ('JDM8V8HT'), ('GV5VJSTY'), ('TFWRW8Q7'),
  ('MWXM7RHS'), ('4XMHRVKR'), ('KCEKE6PE')
on conflict (code) do nothing;
