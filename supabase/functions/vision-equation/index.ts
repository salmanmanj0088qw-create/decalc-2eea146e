// Phase 2: Photo of an equation → canonical expression via Gemini vision.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM = `You read a photo of a handwritten or printed math problem and output ONE clean math expression suitable for a CAS calculator.

Rules:
- Output ONLY the canonical math expression in plain ASCII. No prose, no LaTeX, no markdown.
- Use ^ for powers, * for multiplication, / for division, sqrt(), sin(), cos(), exp(), ln(), log().
- Derivatives: y', y'', y'''. Partials: d/dx, ∂/∂x.
- Single = for equations. Systems separated by commas.
- Append initial conditions like ", y(0)=1".
- If multiple problems are visible, pick the most prominent/circled one.
- If unreadable, output: NONE`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { imageBase64, mimeType } = await req.json();
    if (!imageBase64) {
      return new Response(JSON.stringify({ error: "imageBase64 required" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!KEY) throw new Error("LOVABLE_API_KEY missing");

    const dataUrl = `data:${mimeType || "image/png"};base64,${imageBase64}`;

    const r = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM },
          {
            role: "user",
            content: [
              { type: "text", text: "Extract the math problem from this image as a single canonical expression." },
              { type: "image_url", image_url: { url: dataUrl } },
            ],
          },
        ],
      }),
    });
    if (r.status === 429) return new Response(JSON.stringify({ error: "Rate limited, try again shortly." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (r.status === 402) return new Response(JSON.stringify({ error: "AI credits exhausted." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (!r.ok) {
      const t = await r.text();
      console.error("vision-equation gateway", r.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const data = await r.json();
    let out = (data.choices?.[0]?.message?.content || "").trim();
    out = out.replace(/^```[a-zA-Z]*\n?|```$/g, "").trim();
    if (out === "NONE" || !out) {
      return new Response(JSON.stringify({ equation: "", reason: "unreadable" }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ equation: out }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "unknown" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
