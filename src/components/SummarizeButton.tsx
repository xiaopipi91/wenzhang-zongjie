"use client";

interface SummarizeButtonProps {
  /** 是否正在加载 */
  isLoading: boolean;
  /** 是否有内容可总结 */
  hasContent: boolean;
  /** 点击回调 */
  onSummarize: () => void;
}

/**
 * 一键生成摘要按钮
 * 支持加载态、防抖、禁用状态
 */
export default function SummarizeButton({
  isLoading,
  hasContent,
  onSummarize,
}: SummarizeButtonProps) {
  const isDisabled = isLoading || !hasContent;

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onSummarize}
        disabled={isDisabled}
        className={`
          relative w-full md:w-72 h-14 md:h-[56px] rounded-2xl font-semibold text-base
          transition-all duration-200 ease-out
          flex items-center justify-center gap-2
          select-none
          ${
            isDisabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-md cursor-pointer"
          }
        `}
        style={{
          background: isDisabled
            ? "linear-gradient(135deg, #d4a574, #e8c9a0)"
            : "linear-gradient(135deg, #d4a574, #e8c9a0)",
          color: "#fff",
          boxShadow: isDisabled
            ? "none"
            : "0 4px 16px rgba(212, 165, 116, 0.35)",
        }}
      >
        {isLoading ? (
          <>
            {/* 旋转加载图标 */}
            <svg
              className="w-5 h-5"
              style={{ animation: "spin 0.8s linear infinite" }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <span>AI 正在拼命阅读中…</span>
          </>
        ) : (
          <>
            <span className="text-lg">✨</span>
            <span>一键生成摘要</span>
          </>
        )}
      </button>
    </div>
  );
}
