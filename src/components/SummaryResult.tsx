"use client";

import { useState, useCallback } from "react";

interface SummaryResultProps {
  /** AI 生成的摘要文本 */
  summary: string;
}

/**
 * 摘要结果展示组件
 * 包含摘要文本和一键复制按钮
 */
export default function SummaryResult({ summary }: SummaryResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      // 优先使用现代 Clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
        setCopied(true);
      } else {
        // 降级方案：创建临时 textarea
        const textarea = document.createElement("textarea");
        textarea.value = summary;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopied(true);
      }
    } catch {
      // 复制失败，静默处理（用户可手动选择复制）
    }

    // 2 秒后恢复按钮文案
    setTimeout(() => setCopied(false), 2000);
  }, [summary]);

  // 计算摘要大致字数
  const charCount = summary.replace(/\s/g, "").length;

  return (
    <div className="glass-card p-5 md:p-8 animate-fade-in-up">
      {/* 标题行 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">📝</span>
          <h2 className="text-base font-semibold text-warm-text">AI 摘要结果</h2>
        </div>
        <span className="text-xs text-warm-muted">约 {charCount} 字</span>
      </div>

      {/* 分割线 */}
      <div className="h-px bg-gradient-to-r from-warm-accent/30 via-warm-accent/10 to-transparent mb-5" />

      {/* 摘要内容 */}
      <div className="text-base leading-relaxed text-warm-text whitespace-pre-wrap break-words">
        {summary}
      </div>

      {/* 一键复制按钮 */}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={handleCopy}
          className={`
            px-6 py-2.5 rounded-xl text-sm font-medium
            transition-all duration-200 ease-out
            flex items-center gap-2 cursor-pointer
            ${
              copied
                ? "bg-warm-success/15 text-warm-success border-warm-success/40"
                : "border border-warm-accent/40 text-warm-accent hover:bg-warm-accent/10"
            }
          `}
        >
          {copied ? (
            <>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>已复制 ✓</span>
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>一键复制结果</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
