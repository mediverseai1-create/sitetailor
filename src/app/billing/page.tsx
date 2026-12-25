"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { plans } from "@/lib/plans";
export default function Billing() {
  const [info, setInfo] = useState<{ id: string; plan: string; used: number } | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    (async () => {
      const db = supabase();
      const { data } = await db.auth.getSession();
      if (!data.session) { window.location.href = "/login"; return; }
      const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
      const [prof, use] = await Promise.all([
        db.from("profiles").select("plan").eq("id", data.session.user.id).maybeSingle(),
        db.from("experiences").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString()),
      ]);
      if (prof.error || use.error) return setErr("Could not load your billing details. Please refresh.");
      setInfo({ id: data.session.user.id, plan: prof.data?.plan ?? "Free", used: use.count ?? 0 });
    })();
  }, []);
  if (err) return <main className="p-20 text-red-600">{err}</main>;
  if (!info) return <main className="p-20">Loading…</main>;
  const current = plans.find(p => p.name === info.plan) ?? plans[0];
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between"><h1 className="text-4xl">Billing</h1><Link href="/dashboard" className="underline">Back to dashboard</Link></div>
      <section className="mb-10 border border-black bg-white p-6">
        <p className="text-2xl">{current.name} plan · ${current.price} per month</p>
        <p className="mt-3">{info.used} of {current.limit} analyses used this month</p>
        <div className="mt-3 h-3 border border-black"><div className="h-full bg-brand" style={{ width: `${Math.min(100, (info.used / current.limit) * 100)}%` }} /></div>
      </section>
      <h2 className="mb-4 text-2xl">Change plan</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.filter(p => p.price > current.price).map(p => (
          <div key={p.name} className="border border-black bg-white p-5">
            <p className="text-xl">{p.name} · ${p.price} per month</p>
            <p className="my-2">{p.limit.toLocaleString("en-US")} analyses a month</p>
            <a href={`${p.link}?client_reference_id=${info.id}`} className="btn btn-primary">Sign up</a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm opacity-60">Secure checkout by Stripe. Your plan changes after the payment is confirmed.</p>
    </main>
  );
}
