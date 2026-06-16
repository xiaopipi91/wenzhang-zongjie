# CLAUDE.md — 文章摘要 AI 小工具

## 项目概述
一个基于 DeepSeek AI 的文章摘要工具，支持图文混排粘贴，一键生成摘要。
部署在 Vercel，手机和电脑均可使用。

## 标准文件路径

| 文件 | 路径 | 说明 |
|------|------|------|
| 开发需求 | [docs/requirements.md](docs/requirements.md) | 功能需求、用户故事、非功能需求 |
| 技术规范 | [docs/tech-spec.md](docs/tech-spec.md) | 技术栈、项目结构、API 设计、组件通信 |
| 设计规范 | [docs/design-spec.md](docs/design-spec.md) | 配色、字体、间距、布局、毛玻璃效果 |
| 执行步骤 | [docs/implementation-plan.md](docs/implementation-plan.md) | 分阶段实施计划与里程碑 |
| 开发日志 | [dev-logs/](dev-logs/) | 每日开发记录 |

## 工作说明

### 开发原则
1. **稳扎稳打**：按 `implementation-plan.md` 中的阶段顺序执行，每个阶段完成并验证后再进入下一阶段
2. **每日记录**：每天开始开发时在 `dev-logs/` 创建当天的日志文件（`YYYY-MM-DD.md`），记录完成事项和待办
3. **先读文档**：开始新任务前先查阅对应的标准文件，确保实现符合规范
4. **TypeScript 优先**：所有新代码使用 TypeScript
5. **组件单一职责**：每个组件只做一件事，保持代码清晰

### 开发流程
1. 查看 `dev-logs/` 最新日志，了解当前进度
2. 查看 `docs/implementation-plan.md`，确定下一步要做什么
3. 仔细阅读相关规范文档（tech-spec、design-spec）
4. 实现代码
5. 本地验证（`npm run dev`）
6. 更新开发日志

### 关键提醒
- DeepSeek API 使用 OpenAI 兼容格式，SDK 配置 `baseURL` 指向 `https://api.deepseek.com`
- API Key 绝不提交到代码仓库，存放于 `.env.local`（已在 `.gitignore` 中）
- 富文本编辑器使用 Tiptap，图片以 base64 格式内嵌
- 毛玻璃效果需要 `backdrop-filter: blur()`，注意 Safari 兼容（`-webkit-backdrop-filter`）
