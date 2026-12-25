"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { supabase } from "@/lib/supabase";
const nav = [["Product","/product"],["Use cases","/use-cases"],["Enterprise","/enterprise"],["Pricing","/pricing"],["Resources","/resources"]] as const;
export default function Header() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const { data } = supabase().auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => data.subscription.unsubscribe();
  }, []);
  async function signOut() { await supabase().auth.signOut(); window.location.href = "/"; }
  const close = (e: React.MouseEvent) => e.currentTarget.closest("details")?.removeAttribute("open");
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[linear-gradient(90deg,#f7f7f7_0%,#f7f7f7_60%,#d9a8ff_88%,#f1f1f1_100%)]">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4 md:px-6">
        <div className="flex items-center gap-3 lg:gap-10">
          <details className="relative lg:hidden">
            <summary className="flex h-8 w-8 cursor-pointer list-none flex-col justify-center gap-1.5" aria-label="Menu">
              <span className="block h-0.5 w-6 bg-black" /><span className="block h-0.5 w-6 bg-black" /><span className="block h-0.5 w-6 bg-black" />
            </summary>
            <div className="absolute left-0 top-11 w-56 border border-black bg-white p-4 shadow-[4px_4px_0_#000]">
              {nav.map(([l, h]) => <Link key={h} href={h} onClick={close} className="block py-2 text-lg">{l}</Link>)}
            </div>
          </details>
          <Link href="/"><Logo /></Link>
          <nav className="hidden gap-8 lg:flex">
            {nav.map(([l, h]) => <Link key={h} href={h} className="text-[17px]">{l}</Link>)}
          </nav>
        </div>
        <div className="flex items-center gap-3 whitespace-nowrap text-[15px] md:gap-6 md:text-[17px]">
          {signedIn ? (
            <><Link href="/dashboard">Dashboard</Link><button onClick={signOut} className="cursor-pointer">Sign out</button></>
          ) : (
            <><Link href="/login">Sign in</Link><Link href="/signup" className="btn btn-primary !border-0 !px-3 !py-0.5 !shadow-[3px_3px_0_#000]">Sign up</Link></>
          )}
        </div>
      </div>
    </header>
  );
}
