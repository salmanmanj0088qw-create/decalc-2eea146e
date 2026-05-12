// Phase 2: Plain-English / messy text → canonical math expression.
// Uses Lovable AI (google/gemini-3-flash-preview) via the AI Gateway.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM = `You convert messy human input (plain English, dictation, copied LaTeX, Word equations, OCR text) into ONE clean math expression suitable for a CAS calculator.

Rules:
- Output ONLY the canonical math expression in plain ASCII. No prose, no \`\`\`, no LaTeX commands.
- Use ^ for powers, * for multiplication, / for division, sqrt(), sin(), cos(), exp(), ln(), log().
- For derivatives use y', y'', y'''. For partials use d/dx, d^2/dx^2 or ∂/∂x.
- Equations use a single =. Systems separated by commas.
- Initial conditions appended like ", y(0)=1, y'(0)=0".
- If the user asks a question ("solve dy/dx = 2x", "what is the integral of x squared"), output ONLY the equation/expression, never the answer.
- If you cannot extract a math expression, output the literal token: NONE`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { text } = await req.json();
    if (!text || typeof text !== "string") {
      return new Response(JSON.stringify({ error: "text required" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!KEY) throw new Error("LOVABLE_API_KEY missing");

    const r = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: text.slice(0, 4000) },
        ],
      }),
    });
    if (r.status === 429) return new Response(JSON.stringify({ error: "Rate limited, try again shortly." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (r.status === 402) return new Response(JSON.stringify({ error: "AI credits exhausted." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (!r.ok) {
      const t = await r.text();
      console.error("nlp-equation gateway", r.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const data = await r.json();
    let out = (data.choices?.[0]?.message?.content || "").trim();
    out = out.replace(/^```[a-zA-Z]*\n?|```$/g, "").trim();
    if (out === "NONE" || !out) {
      return new Response(JSON.stringify({ equation: "", reason: "no_math_detected" }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ equation: out }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "unknown" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
