import Link from "next/link";
const cols: Record<string,[string,string][]> = {
  Product:[["Overview","/product"],["Pricing","/pricing"],["Contact","/contact"],["Dashboard","/dashboard"]],
  Company:[["Customers","/customers"],["Enterprise","/enterprise"]],
  Account:[["Sign in","/login"],["Sign up","/signup"]],
};
export default function Footer() {
  return (
    <footer className="border-t border-black bg-white px-6 py-14">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-4">
        <div className="font-bold text-xl">⚑ SiteTailor</div>
        {Object.entries(cols).map(([t, ls]) => (
          <div key={t}><h4 className="mb-3 font-bold">{t}</h4>
            {ls.map(([l, h]) => <Link key={h} href={h} className="block py-1">{l}</Link>)}</div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-[1200px] text-sm opacity-60">© 2026 SiteTailor</p>
    </footer>
  );
}
