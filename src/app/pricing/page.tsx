import Link from "next/link";
import { plans } from "@/lib/plans";
const rows: [string, (p: (typeof plans)[number]) => string][] = [
  ["AI generations / month", p => p.limit.toLocaleString("en-US")],
  ["Experience history", () => "✓"],
  ["Row-level data isolation", () => "✓"],
  ["Priority support", p => (p.price >= 57 ? "✓" : "—")],
];
export default function Pricing() {
  return (
    <main className="px-6 py-20">
      <h1 className="mb-4 text-center text-6xl md:text-7xl">Simple <span className="text-brand">pricing</span></h1>
      <p className="mx-auto mb-14 max-w-xl text-center text-xl">Start free. Upgrade when your tailoring outgrows it.</p>
      <div className="mx-auto grid max-w-[1250px] gap-6 md:grid-cols-4">
        {plans.map(p => (
          <div key={p.name} className={`flex flex-col border border-black bg-white p-7 ${p.name === "Growth" ? "shadow-[8px_8px_0_#a100ff]" : ""}`}>
            <h2 className="text-2xl">{p.name}</h2>
            <p className="my-3 text-5xl">${p.price}<span className="text-base">/mo</span></p>
            <p className="mb-4">{p.blurb}</p>
            <ul className="mb-6 flex-1 space-y-1">{p.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
            <Link href={p.link} className="btn btn-primary text-center">{p.price ? "Upgrade" : "Sign up"}</Link>
          </div>
        ))}
      </div>
      <h2 className="mt-24 mb-8 text-center text-4xl">Compare plans</h2>
      <div className="mx-auto max-w-[1250px] overflow-x-auto border border-black bg-white">
        <table className="w-full text-left"><thead><tr className="border-b border-black"><th className="p-4" />{plans.map(p => <th key={p.name} className="p-4">{p.name}</th>)}</tr></thead>
          <tbody>{rows.map(([l, f]) => <tr key={l} className="border-b last:border-0"><td className="p-4">{l}</td>{plans.map(p => <td key={p.name} className="p-4">{f(p)}</td>)}</tr>)}</tbody></table>
      </div>
      <p className="mx-auto mt-6 max-w-xl text-center text-sm opacity-60">Paid plans open Stripe checkout (test mode). Access is activated after payment is verified.</p>
    </main>
  );
}
