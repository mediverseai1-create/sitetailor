import { createClient } from "@supabase/supabase-js";
import { plans } from "@/lib/plans";
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: u } = await db.auth.getUser(token);
  if (!u.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { audience, headline } = await req.json().catch(() => ({}));
  if (typeof audience !== "string" || typeof headline !== "string" || !audience.trim() || !headline.trim() || audience.length > 300 || headline.length > 300)
    return Response.json({ error: "Invalid input" }, { status: 400 });
  const { data: prof } = await db.from("profiles").select("plan").eq("id", u.user.id).maybeSingle();
  const limit = plans.find(p => p.name === (prof?.plan ?? "Free"))?.limit ?? 5;
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await db.from("experiences").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString());
  if ((count ?? 0) >= limit) return Response.json({ error: "Monthly limit reached. Upgrade on the Pricing page." }, { status: 402 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json({ error: "AI is not configured (GEMINI_API_KEY missing)." }, { status: 503 });
  const body = JSON.stringify({ contents: [{ parts: [{ text: `Rewrite this website headline for the audience below. Return plain text without markdown: a new headline, a one-sentence subheading and two proof points. Do not invent statistics.\nHeadline: ${headline}\nAudience: ${audience}` }] }] });
  let r: Response | undefined;
  for (const model of ["gemini-3.5-flash", "gemini-3.1-flash-lite"]) {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body });
    if (r.ok) break;
  }
  if (!r?.ok) return Response.json({ error: "The AI provider is busy. Please try again." }, { status: 502 });
  const j = await r.json();
  const output = j.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!output) return Response.json({ error: "Empty AI response" }, { status: 502 });
  const { error } = await db.from("experiences").insert({ user_id: u.user.id, audience, headline, output });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ output });
}
