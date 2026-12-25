"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function Page() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    setMsg(error ? error.message : "If that address has an account, a reset link is on its way. Open it in this browser.");
  }
  return (
    <main className="mx-auto max-w-md px-6 py-24">
      <h1 className="mb-8 text-4xl">Reset your password</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border border-black bg-white p-3" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button disabled={busy} className="btn btn-primary w-full">{busy ? "Sending…" : "Send reset link"}</button>
        {msg && <p>{msg}</p>}
      </form>
      <Link href="/login" className="mt-6 inline-block underline">Back to sign in</Link>
    </main>
  );
}
