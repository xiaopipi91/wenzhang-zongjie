# 技术规范

## 技术栈

| 层级 | 技术 | 版本 | 用途 |
|------|------|------|------|
| 框架 | Next.js | 14.x (App Router) | 全栈框架 |
| 语言 | TypeScript | 5.x | 类型安全 |
| UI | React | 18.x | 组件化 |
| 样式 | Tailwind CSS | 3.x | 原子化样式 |
| 编辑器 | Tiptap | 2.x | 富文本编辑 |
| AI SDK | openai (npm) | 4.x | 调用 DeepSeek API |
| 部署 | Vercel | - | 免费托管 |

## 项目结构

```
wenzhang-zongjie/
├── docs/                      # 项目文档
│   ├── requirements.md        # 需求文档
│   ├── tech-spec.md           # 技术规范（本文件）
│   ├── design-spec.md         # 设计规范
│   └── implementation-plan.md # 执行步骤
├── dev-logs/                  # 每日开发日志
│   └── YYYY-MM-DD.md
├── src/
│   ├── app/
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 主页面
│   │   ├── globals.css        # 全局样式
│   │   └── api/
│   │       └── summarize/
│   │           └── route.ts   # AI 摘要 API
│   └── components/
│       ├── Header.tsx         # 页面标题
│       ├── ArticleEditor.tsx  # 富文本编辑器
│       ├── SummarizeButton.tsx # 生成按钮
│       └── SummaryResult.tsx  # 结果展示
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── .env.local.example         # 环境变量模板（可提交）
├── .env.local                 # 实际环境变量（不可提交）
└── vercel.json
```

## API 设计

### POST /api/summarize

**请求体:**
```json
{
  "content": "文章的纯文本内容...",
  "images": ["data:image/png;base64,...", "..."]
}
```

**成功响应:**
```json
{
  "success": true,
  "summary": "AI 生成的摘要内容..."
}
```

**错误响应:**
```json
{
  "success": false,
  "error": "错误描述信息"
}
```

**处理逻辑:**
1. 验证 content 不为空
2. 构建 DeepSeek API 请求（OpenAI 兼容格式）
3. 如果 images 不为空，使用 vision 模型（deepseek-chat 默认支持）
4. System prompt 指导 AI 根据文章长度自动判断摘要字数
5. 返回摘要结果

## 状态管理

主页面 `page.tsx` 管理以下状态：

```typescript
interface PageState {
  content: string;          // 编辑器纯文本内容
  html: string;             // 编辑器 HTML 内容
  images: string[];         // 图片 base64 数组
  summary: string | null;   // 摘要结果
  isLoading: boolean;       // 加载状态
  error: string | null;     // 错误信息
}
```

## 组件通信

```
page.tsx (状态中心)
  ├── Header.tsx (纯展示)
  ├── ArticleEditor.tsx
  │     ↑ onContentChange(content, html, images)
  │     ↓ content, html (受控)
  ├── SummarizeButton.tsx
  │     ↑ onSummarize()
  │     ↓ isLoading
  └── SummaryResult.tsx
        ↑ (无回调)
        ↓ summary
```

## 依赖列表

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@tiptap/react": "^2.0.0",
    "@tiptap/starter-kit": "^2.0.0",
    "@tiptap/extension-image": "^2.0.0",
    "@tiptap/extension-placeholder": "^2.0.0",
    "openai": "^4.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^18.0.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^3.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0"
  }
}
```
