import Cta from "@/components/Cta";
const engine = [
  ["bg-lime","Analyzes the buyer","The engine reads your segment description and isolates the priorities that drive its buying decisions."],
  ["bg-salmon","Predicts the pushback","It forecasts the objections that segment is likely to raise, so your page answers them first."],
  ["bg-sky","Decides what to ship","It writes competing messages, scores each for fit and recommends the strongest one."],
  ["bg-lime","Automates the draft work","Headline, subheadline, proof points and call to action arrive together, ready for your page."],
];
const steps = [
  ["Define the segment","Name the buyers who matter to your pipeline and paste your current headline."],
  ["Run the analysis","SiteTailor models their priorities, predicts objections and scores three messages."],
  ["Ship the recommendation","Put the winning message on your page and keep every run in a searchable record."],
];
export default function Home() {
  return (
    <main>
      <section className="px-6 pt-24 pb-12 text-center">
        <h1 className="mx-auto max-w-5xl text-5xl leading-[1.05] md:text-[80px]">The AI that decides what your website says to each <span className="text-brand">market</span></h1>
        <p className="mx-auto mt-10 max-w-2xl text-xl leading-8">SiteTailor analyzes every buyer segment, predicts its objections and recommends the message built to win it, so your team ships sharper pages in minutes.</p>
        <Cta />
      </section>
      <section className="mx-auto max-w-[1255px] px-4 pb-24 md:px-6">
        <div className="border border-black bg-sky p-4 md:p-12">
          <div className="mx-auto max-w-4xl border border-black bg-white p-6 md:p-10">
            <p className="text-sm uppercase tracking-widest opacity-60">Example analysis: finance leaders at mid-market software firms</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div><p className="font-bold">Priorities</p><p className="mt-2 leading-7">Predictable spend, fast payback and clean audit trails.</p><p className="mt-4 font-bold">Predicted objection</p><p className="mt-2 leading-7">Another tool adds cost before it proves a return.</p></div>
              <div className="border border-black bg-lime p-5"><p className="text-sm">Recommended, fit score 91 of 100</p><p className="mt-2 text-2xl leading-snug">Cut wasted acquisition spend before your next budget review</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-24">
        <h2 className="mx-auto mb-14 max-w-3xl text-center text-4xl md:text-5xl">AI at the core of every decision</h2>
        <div className="mx-auto grid max-w-[1250px] gap-6 md:grid-cols-2">
          {engine.map(([c, t, d]) => (<div key={t} className={`${c} rounded-md p-8 md:p-10`}><h3 className="text-3xl">{t}</h3><p className="mt-4 text-lg leading-8">{d}</p></div>))}
        </div>
      </section>
      <section className="px-6 py-24">
        <h2 className="mb-14 text-center text-4xl md:text-5xl">From segment to shipped message</h2>
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-3">
          {steps.map(([t, d], i) => (<div key={t} className="border border-black bg-white p-8 shadow-[6px_6px_0_#000]"><p className="text-5xl text-brand">{i + 1}</p><h3 className="mt-3 text-2xl">{t}</h3><p className="mt-2 leading-7">{d}</p></div>))}
        </div>
      </section>
      <section className="bg-[#f3e6ff] px-6 py-28 text-center">
        <h2 className="mx-auto max-w-3xl text-4xl leading-tight md:text-6xl">Turn segmentation into <span className="text-brand">revenue strategy</span></h2>
        <Cta />
      </section>
    </main>
  );
}
