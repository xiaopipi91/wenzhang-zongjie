"use client";

import { useState, useCallback } from "react";

interface ArticleEditorProps {
  onContentChange: (text: string) => void;
}

/**
 * 纯文本输入区域
 * 使用原生 textarea，确保所有设备（含手机）完美兼容
 */
export default function ArticleEditor({ onContentChange }: ArticleEditorProps) {
  const [text, setText] = useState("");

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      setText(value);
      onContentChange(value);
    },
    [onContentChange]
  );

  return (
    <div className="glass-card p-5 md:p-8 transition-shadow hover:shadow-lg">
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="在此粘贴需要总结的文章…"
        className="w-full min-h-[200px] md:min-h-[280px] outline-none resize-y text-base leading-relaxed bg-transparent placeholder:text-warm-muted/50"
        style={{
          color: "var(--color-warm-text)",
          fontFamily: "inherit",
          border: "none",
        }}
      />
    </div>
  );
}
