import Link from "next/link";
const nav = [["Product","/product",1],["Enterprise","/enterprise",0],["Customers","/customers",0],["Pricing","/pricing",0],["Resources","/resources",1]] as const;
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[linear-gradient(90deg,#f7f7f7_0%,#f7f7f7_60%,#d9a8ff_88%,#f1f1f1_100%)]">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="text-xl font-bold tracking-tight">⚑</Link>
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none text-2xl leading-none" aria-label="Menu">☰</summary>
            <div className="absolute left-0 top-9 w-56 border border-black bg-white p-4 shadow-[4px_4px_0_#000]">
              {nav.map(([l, h]) => <Link key={h} href={h} className="block py-2 text-lg">{l}</Link>)}
            </div>
          </details>
          <nav className="hidden gap-8 md:flex">
            {nav.map(([l, h, d]) => <Link key={h} href={h} className="text-[17px]">{l}{d ? <span className="ml-1 text-xs">⌵</span> : null}</Link>)}
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-[17px]">Sign in</Link>
          <Link href="/signup" className="btn btn-primary !border-0 !px-3 !py-0.5 !shadow-[3px_3px_0_#000]">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
