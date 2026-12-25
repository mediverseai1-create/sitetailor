import type { Page } from "@/lib/pages";
import Cta from "@/components/Cta";
const bg = ["bg-lime", "bg-salmon", "bg-sky"];
export default function PageTemplate({ p }: { p: Page }) {
  return (
    <main>
      <section className="px-6 pt-24 pb-14 text-center">
        <h1 className="mx-auto max-w-4xl text-5xl leading-[1.05] md:text-7xl">{p.title} <span className="text-brand">{p.accent}</span></h1>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-8">{p.intro}</p>
        <Cta />
      </section>
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-3">
          {p.items.map(([t, d], i) => (
            <div key={t} className={`${bg[i % 3]} min-h-[240px] rounded-md p-8`}><h3 className="mb-3 text-2xl">{t}</h3><p className="leading-7">{d}</p></div>
          ))}
        </div>
      </section>
      {p.rows.map((r, i) => (
        <section key={r.h} className="px-6 py-20">
          <div className={`mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className={`${bg[(i + 1) % 3]} grid min-h-[320px] place-items-center rounded-md border border-black p-8`}>
              <ul className="w-full max-w-xs list-disc rounded-xl bg-white p-8 shadow-[6px_6px_0_#000]">{r.bullets.map(b => <li key={b} className="py-2">{b}</li>)}</ul>
            </div>
            <div><h2 className="text-4xl leading-tight">{r.h}</h2><p className="mt-4 text-lg leading-8">{r.p}</p></div>
          </div>
        </section>
      ))}
      <section className="bg-[#f3e6ff] px-6 py-20">
        <h2 className="mb-10 text-center text-4xl">Common questions</h2>
        <div className="mx-auto max-w-3xl space-y-3">
          {p.faq.map(([q, a]) => (<details key={q} className="border border-black bg-white p-5"><summary className="cursor-pointer text-xl">{q}</summary><p className="mt-3 leading-7">{a}</p></details>))}
        </div>
      </section>
      <section className="px-6 py-24 text-center">
        <h2 className="mx-auto max-w-2xl text-4xl leading-tight md:text-5xl">Give every segment a message that <span className="text-brand">wins</span></h2>
        <Cta />
      </section>
    </main>
  );
}
