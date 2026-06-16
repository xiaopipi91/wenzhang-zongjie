import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 文章摘要助手 — 一键生成长文摘要",
  description:
    "粘贴长文章，让 AI 帮你快速生成摘要。支持图文混排，手机和电脑都能使用。",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🪄</text></svg>",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#fbf8f4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Apple 移动端优化 */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AI 摘要助手" />
        {/* 触摸交互优化 */}
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
