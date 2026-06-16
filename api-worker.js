/**
 * Cloudflare Worker — DeepSeek API 代理
 * 部署到 Cloudflare Workers，前端直接调用此 Worker
 */
export default {
  async fetch(request, env) {
    // CORS 预检请求
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    try {
      const { content } = await request.json();

      if (!content || content.trim().length === 0) {
        return new Response(
          JSON.stringify({ success: false, error: "文章内容不能为空，请先粘贴需要总结的文章。" }),
          { status: 400, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
        );
      }

      const apiKey = env.DEEPSEEK_API_KEY;
      if (!apiKey) {
        return new Response(
          JSON.stringify({ success: false, error: "未配置 API Key。" }),
          { status: 500, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
        );
      }

      const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            {
              role: "system",
              content:
                "你是一个专业的文章摘要助手。根据用户提供的文章内容，自动判断合适的摘要长度。对于短文（<1000字），生成简短摘要（100-200字）；对于中等文章（1000-5000字），生成标准摘要（300-500字）；对于长文（>5000字），生成详细摘要（500-800字）。始终使用中文输出，保持核心观点和关键信息。",
            },
            {
              role: "user",
              content: `请为以下文章生成一份简洁清晰的摘要。要求：\n- 根据原文长度和内容复杂度，自动判断摘要的详细程度\n- 用中文输出\n- 保留原文的核心观点和关键信息\n- 结构清晰，段落分明\n\n原文内容：\n${content}`,
            },
          ],
          temperature: 0.3,
          max_tokens: 2000,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("DeepSeek API Error:", data);
        return new Response(
          JSON.stringify({ success: false, error: `DeepSeek API 错误: ${data.error?.message || "未知错误"}` }),
          { status: 500, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
        );
      }

      const summary = data.choices?.[0]?.message?.content?.trim() || "未能生成摘要，请重试。";

      return new Response(
        JSON.stringify({ success: true, summary }),
        { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
      );
    } catch (error) {
      console.error("Worker Error:", error);
      return new Response(
        JSON.stringify({ success: false, error: "摘要生成失败，请稍后重试。" }),
        { status: 500, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
      );
    }
  },
};
