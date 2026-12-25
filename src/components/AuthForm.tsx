"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const signup = mode === "signup";
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const auth = supabase().auth;
      const { data, error } = signup
        ? await auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/dashboard` } })
        : await auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
      else if (data.session) window.location.href = "/dashboard";
      else setMsg("Check your email and open the confirmation link to activate your account.");
    } catch { setMsg("We could not reach the server. Please try again."); }
    finally { setBusy(false); }
  }
  return (
    <main className="mx-auto max-w-md px-6 py-24">
      <h1 className="mb-8 text-4xl">{signup ? "Create your account" : "Sign in"}</h1>
      <form onSubmit={submit} className="space-y-4">
        <input aria-label="Work email" className="w-full border border-black bg-white p-3" type="email" placeholder="Work email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input aria-label="Password" className="w-full border border-black bg-white p-3" type="password" placeholder="Password (8 characters or more)" value={password} onChange={e => setPassword(e.target.value)} required minLength={signup ? 8 : undefined} />
        <button disabled={busy} className="btn btn-primary w-full">{signup ? "Create account" : "Sign in"}</button>
        {msg && <p role="status">{msg}</p>}
      </form>
      {signup
        ? <p className="mt-6">Already have an account? <Link href="/login" className="underline">Sign in</Link></p>
        : <p className="mt-6 flex justify-between"><Link href="/forgot-password" className="underline">Forgot your password?</Link><Link href="/signup" className="underline">Sign up</Link></p>}
    </main>
  );
}
