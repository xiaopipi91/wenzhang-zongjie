"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import ArticleEditor from "@/components/ArticleEditor";
import SummarizeButton from "@/components/SummarizeButton";
import SummaryResult from "@/components/SummaryResult";

/**
 * 主页面
 * 管理全局状态，连接所有子组件
 */
export default function Home() {
  const [content, setContent] = useState("");

  // 摘要状态
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 编辑器内容变化回调
  const handleContentChange = useCallback(
    (text: string) => {
      setContent(text);
      if (summary) setSummary(null);
      if (error) setError(null);
    },
    [summary, error]
  );

  const hasContent = content.trim().length > 0;

  // 生成摘要
  const handleSummarize = useCallback(async () => {
    if (!hasContent || isLoading) return;

    setIsLoading(true);
    setError(null);
    setSummary(null);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await response.json();

      if (data.success) {
        setSummary(data.summary);
      } else {
        setError(data.error || "未知错误，请重试。");
      }
    } catch {
      setError("网络请求失败，请检查网络连接后重试。");
    } finally {
      setIsLoading(false);
    }
  }, [content, isLoading, hasContent]);

  return (
    <main className="max-w-[720px] mx-auto px-4 md:px-6 pb-16">
      <Header />

      {/* 编辑区域 */}
      <section className="mb-6">
        <ArticleEditor onContentChange={handleContentChange} />
      </section>

      {/* 字数提示 */}
      {hasContent && (
        <p className="text-center text-xs text-warm-muted mb-4 animate-fade-in-up">
          已输入约 {content.replace(/\s/g, "").length} 字
        </p>
      )}

      {/* 生成按钮 */}
      <section className="mb-8">
        <SummarizeButton
          isLoading={isLoading}
          hasContent={hasContent}
          onSummarize={handleSummarize}
        />
      </section>

      {/* 错误提示 */}
      {error && (
        <div className="glass-card p-5 mb-6 border-warm-error/30 bg-warm-error/5 animate-fade-in-up">
          <div className="flex items-start gap-3">
            <span className="text-lg shrink-0">⚠️</span>
            <p className="text-sm text-warm-text leading-relaxed whitespace-pre-wrap">{error}</p>
          </div>
        </div>
      )}

      {/* 摘要结果 */}
      {summary && <SummaryResult summary={summary} />}

      {/* 底部信息 */}
      <footer className="mt-8 text-center">
        <p className="text-xs text-warm-muted/60">
          由 DeepSeek AI 驱动 · 摘要仅供参考
        </p>
      </footer>
    </main>
  );
}
