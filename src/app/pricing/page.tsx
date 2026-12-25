import Link from "next/link";
import { plans } from "@/lib/plans";
export default function Pricing() {
  return (
    <main className="px-6 py-20">
      <h1 className="mb-4 text-center text-5xl md:text-7xl">Pricing that scales with <span className="text-brand">revenue teams</span></h1>
      <p className="mx-auto mb-14 max-w-xl text-center text-xl">Every plan runs the full AI engine. Choose the analysis volume your pipeline demands.</p>
      <div className="mx-auto grid max-w-[1250px] gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map(p => (
          <div key={p.name} className={`flex flex-col border border-black bg-white p-7 ${p.name === "Plus" ? "shadow-[8px_8px_0_#a100ff]" : ""}`}>
            <h2 className="text-2xl">{p.name}</h2>
            <p className="my-3 text-5xl">${p.price}<span className="text-base"> per month</span></p>
            <p className="mb-4">{p.blurb}</p>
            <ul className="mb-6 flex-1 list-disc space-y-1 pl-5">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <Link href={p.link} className="btn btn-primary text-center">Sign up</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
