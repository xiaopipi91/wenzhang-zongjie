export default function Header() {
  return (
    <header className="text-center py-8 md:py-12">
      {/* Logo/图标 */}
      <div className="text-5xl md:text-6xl mb-4">🪄</div>

      {/* 主标题 */}
      <h1 className="text-2xl md:text-3xl font-bold text-warm-text mb-3 tracking-tight">
        AI 文章摘要助手
      </h1>

      {/* 副标题 */}
      <p className="text-sm md:text-base text-warm-muted max-w-xs mx-auto leading-relaxed">
        粘贴长文，一键生成摘要，让 AI 帮你快速阅读
      </p>
    </header>
  );
}
