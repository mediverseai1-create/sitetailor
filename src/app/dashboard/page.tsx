"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
type Exp = { id: string; audience: string; headline: string; output: string; created_at: string };
export default function Dashboard() {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<Exp[]>([]);
  const [audience, setAudience] = useState(""); const [headline, setHeadline] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function load() {
    const { data, error } = await supabase().from("experiences").select("*").order("created_at", { ascending: false });
    if (error) setErr("Your history could not be loaded. Refresh the page to try again.");
    setItems(data ?? []);
  }
  useEffect(() => {
    supabase().auth.getSession().then(({ data }) => {
      if (!data.session) { window.location.href = "/login"; return; }
      setReady(true); load();
    });
  }, []);
  async function run(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const { data } = await supabase().auth.getSession();
      const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify({ audience, headline }) });
      const j = await r.json();
      if (!r.ok) setErr(j.error); else { setHeadline(""); await load(); }
    } catch { setErr("The analysis did not complete. Please try again."); }
    finally { setBusy(false); }
  }
  if (!ready) return <main className="p-20">Loading your workspace…</main>;
  const field = "w-full border border-black p-3";
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between"><h1 className="text-4xl">Message analyses</h1><Link href="/billing" className="underline">Billing</Link></div>
      <form onSubmit={run} className="mb-10 space-y-3 border border-black bg-white p-6">
        <input aria-label="Buyer segment" className={field} placeholder="Buyer segment, for example: CFOs at 200-person fintech firms" value={audience} onChange={e => setAudience(e.target.value)} maxLength={300} required />
        <input aria-label="Current headline" className={field} placeholder="Your current headline" value={headline} onChange={e => setHeadline(e.target.value)} maxLength={300} required />
        <button disabled={busy} className="btn btn-primary">{busy ? "Analyzing…" : "Run analysis"}</button>
        {err && <p role="alert" className="text-red-600">{err}</p>}
      </form>
      {items.length === 0 && <p>Run your first analysis to see priorities, predicted objections, scored messages and a recommendation.</p>}
      {items.map(i => (
        <article key={i.id} className="mb-4 border border-black bg-white p-5">
          <p className="text-sm opacity-60">{i.audience} · {new Date(i.created_at).toLocaleDateString()}</p>
          <p className="mt-1 opacity-60">Original headline: {i.headline}</p>
          <pre className="mt-3 whitespace-pre-wrap font-serif">{i.output}</pre>
          <p className="mt-3 text-sm opacity-60">Fit scores are AI predictions. Verify every proof point before publishing.</p>
        </article>
      ))}
    </main>
  );
}
