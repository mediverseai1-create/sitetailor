"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Page() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const s = supabase();
    const { error } = true ? await s.auth.signInWithPassword({ email, password }) : await s.auth.signUp({ email, password });
    if (error) setMsg(error.message); else window.location.href = "/dashboard";
  }
  return (
    <main className="mx-auto max-w-md px-6 py-24">
      <h1 className="mb-8 text-4xl">Sign in</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border border-black bg-white p-3" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className="w-full border border-black bg-white p-3" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
        <button className="btn btn-primary w-full">Sign in</button>
        {msg && <p className="text-red-600">{msg}</p>}
      </form>
    </main>
  );
}
