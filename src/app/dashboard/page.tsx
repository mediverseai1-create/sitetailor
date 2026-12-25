"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
type Exp = { id: string; audience: string; headline: string; output: string; created_at: string };
export default function Dashboard() {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<Exp[]>([]);
  const [audience, setAudience] = useState(""); const [headline, setHeadline] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function load() {
    const { data } = await supabase().from("experiences").select("*").order("created_at", { ascending: false });
    setItems(data ?? []);
  }
  useEffect(() => {
    supabase().auth.getSession().then(({ data }) => {
      if (!data.session) { window.location.href = "/login"; return; }
      setReady(true); load();
    });
  }, []);
  async function gen(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { data } = await supabase().auth.getSession();
    const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify({ audience, headline }) });
    const j = await r.json(); setBusy(false);
    if (!r.ok) return setErr(j.error); setHeadline(""); load();
  }
  if (!ready) return <main className="p-20">Loading…</main>;
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between"><h1 className="text-4xl">Experiences</h1>
        <button className="btn btn-light" onClick={async () => { await supabase().auth.signOut(); window.location.href = "/"; }}>Sign out</button></div>
      <form onSubmit={gen} className="mb-10 space-y-3 border border-black bg-white p-6">
        <input className="w-full border border-black p-3" placeholder="Audience (e.g. CFOs at 200-person fintechs)" value={audience} onChange={e => setAudience(e.target.value)} required />
        <input className="w-full border border-black p-3" placeholder="Current headline" value={headline} onChange={e => setHeadline(e.target.value)} required />
        <button disabled={busy} className="btn btn-primary">{busy ? "Generating…" : "Tailor it"}</button>
        {err && <p className="text-red-600">{err}</p>}
      </form>
      {items.length === 0 && <p>No experiences yet. Create your first above.</p>}
      {items.map(i => (
        <div key={i.id} className="mb-4 border border-black bg-white p-5">
          <p className="text-sm opacity-60">{i.audience} · {new Date(i.created_at).toLocaleDateString()}</p>
          <p className="mt-1 line-through opacity-50">{i.headline}</p>
          <pre className="mt-2 whitespace-pre-wrap font-serif">{i.output}</pre>
        </div>
      ))}
    </main>
  );
}
