"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function Page() {
  const [state, setState] = useState<"checking" | "ready" | "invalid">("checking");
  const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => {
    supabase().auth.getSession().then(({ data }) => setState(data.session ? "ready" : "invalid"));
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) return setMsg("The passwords do not match.");
    const { error } = await supabase().auth.updateUser({ password });
    if (error) setMsg(error.message); else window.location.href = "/dashboard";
  }
  return (
    <main className="mx-auto max-w-md px-6 py-24">
      <h1 className="mb-8 text-4xl">Choose a new password</h1>
      {state === "checking" && <p>Checking your link…</p>}
      {state === "invalid" && <p>This link is invalid or has expired. <Link href="/forgot-password" className="underline">Request a new one</Link>.</p>}
      {state === "ready" && (
        <form onSubmit={submit} className="space-y-4">
          <input className="w-full border border-black bg-white p-3" type="password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
          <input className="w-full border border-black bg-white p-3" type="password" placeholder="Repeat new password" value={confirm} onChange={e => setConfirm(e.target.value)} required minLength={8} />
          <button className="btn btn-primary w-full">Save password</button>
          {msg && <p className="text-red-600">{msg}</p>}
        </form>
      )}
    </main>
  );
}
