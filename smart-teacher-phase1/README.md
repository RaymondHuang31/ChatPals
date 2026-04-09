# Smart Teacher - Phase 1 MVP

这是一个面向“智能老师”教育 App 的第一阶段可运行骨架，覆盖以下功能：

- 登录 / 注册
- 学生 / 老师身份选择
- 虚拟老师配置（形象、学科、风格、年龄段）
- AI 文本问答
- 线上课程页
- 互动小测
- 成绩报告页

## 1. 推荐技术栈

- Expo + React Native + TypeScript
- Expo Router
- Supabase Auth / Database / Edge Functions
- OpenAI Responses API（先做文本问答）

## 2. 本地启动

```bash
npm install
cp .env.example .env
npx expo start
```

在 `.env` 里填写：

```env
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
```

## 3. Supabase 初始化

### 执行数据库迁移

把 `supabase/migrations/001_init.sql` 的内容粘贴到 Supabase SQL Editor 执行。

### 部署 Edge Function

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy chat --no-verify-jwt=false
supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_API_KEY
```

> 注意：`chat` 函数通过 Supabase 登录态识别当前用户，因此不要把 OpenAI key 放在前端。

## 4. 页面说明

- `/sign-in` 登录
- `/sign-up` 注册
- `/home` 首页和角色选择
- `/teacher-config` 虚拟老师配置
- `/ai-chat` AI 问答
- `/course` 线上课程
- `/quiz` 小测
- `/report` 成绩报告

## 5. 你们下一步该怎么接着做

### 第一优先级

1. 用 Figma 重新套你们 demo 的视觉风格
2. 配置 Supabase 项目和数据表
3. 部署 `chat` Edge Function
4. 先把文本 AI 老师跑通

### 第二优先级

1. 课程内容改为 Supabase 真数据
2. 加老师后台发布课程
3. 小测结果进入成绩页趋势图

### 第三优先级

1. 接入 OpenAI Realtime API
2. 加语音问答和实时课堂
3. 引入 Phaser / H5P 做互动游戏和课件

## 6. 注意事项

- 当前版本是 MVP 骨架，不包含最终 UI 视觉稿。
- 若你们开启了 Supabase 邮箱验证，注册后需先确认邮箱才能稳定登录。
- 课程数据目前为前端 mock 数据，便于快速演示。
