import { NextResponse } from "next/server";
import OpenAI from "openai";

/**
 * POST /api/summarize
 *
 * 接收文章纯文本，调用 DeepSeek API 生成摘要。
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { content } = body as { content: string };

    // 验证内容不为空
    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "文章内容不能为空，请先粘贴需要总结的文章。" },
        { status: 400 }
      );
    }

    // 获取 API Key
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || apiKey.startsWith("sk-请替换")) {
      return NextResponse.json(
        {
          success: false,
          error:
            "⚠️ 未配置有效的 DeepSeek API Key。\n\n请在项目根目录的 .env.local 文件中，将 DEEPSEEK_API_KEY 替换为你的真实 Key（在 platform.deepseek.com 获取）。",
        },
        { status: 500 }
      );
    }

    // 初始化 DeepSeek 客户端
    const client = new OpenAI({
      apiKey,
      baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
      timeout: 60000,
    });

    // 调用 DeepSeek API
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "你是一个专业的文章摘要助手。根据用户提供的文章内容，自动判断合适的摘要长度。对于短文（<1000字），生成简短摘要（100-200字）；对于中等文章（1000-5000字），生成标准摘要（300-500字）；对于长文（>5000字），生成详细摘要（500-800字）。始终使用中文输出，保持核心观点和关键信息。",
        },
        {
          role: "user",
          content: `请为以下文章生成一份简洁清晰的摘要。要求：
- 根据原文长度和内容复杂度，自动判断摘要的详细程度
- 用中文输出
- 保留原文的核心观点和关键信息
- 结构清晰，段落分明

原文内容：
${content}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const summary =
      completion.choices[0]?.message?.content?.trim() || "未能生成摘要，请重试。";

    return NextResponse.json({ success: true, summary });
  } catch (error: unknown) {
    console.error("摘要生成失败:", error);

    let errorMessage = "摘要生成失败，请稍后重试。";

    if (error instanceof Error) {
      if (error.message.includes("timeout") || error.message.includes("ETIMEDOUT")) {
        errorMessage = "请求超时，文章可能过长，请尝试缩短内容后重试。";
      } else if (error.message.includes("401") || error.message.includes("403")) {
        errorMessage = "API Key 无效或已过期，请检查 DeepSeek API Key 设置。";
      } else if (error.message.includes("429")) {
        errorMessage = "请求过于频繁，请稍后重试。";
      } else if (error.message.includes("insufficient")) {
        errorMessage = "API 额度不足，请检查 DeepSeek 账户余额。";
      }
    }

    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
