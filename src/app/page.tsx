import Link from "next/link";
const Pill = ({ icon, t, tag }: { icon: string; t: string; tag: string }) => (
  <div className="mx-auto mb-3 flex max-w-[280px] items-center gap-3 rounded-xl bg-white/60 px-4 py-3 text-left text-sm shadow-sm">
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-white">{icon}</span>
    <span className="flex-1">{t}</span><span className="rounded-full bg-black/5 px-2 py-0.5 text-xs">{tag}</span>
  </div>
);
const steps = [
  ["Spot the visitor","SiteTailor recognises the account behind every visit and recalls what they looked at before."],
  ["Write the fit","It drafts headlines, proof points and calls to action matched to that account's world."],
  ["Prove the lift","Every variant is saved and counted, so you can see which tailoring earned attention."],
];
const quotes = [
  ["We stopped shipping one hero to everyone. Each segment now meets copy that sounds like it was written for them.","Sample story · Growth lead, B2B SaaS"],
  ["Producing variants for client sites used to take days. Now it is a coffee break.","Sample story · Agency owner"],
  ["The generation history keeps our messaging experiments honest.","Sample story · Marketing ops"],
];
export default function Home() {
  return (
    <main>
      <section className="px-6 pt-24 pb-12 text-center">
        <h1 className="mx-auto max-w-5xl text-6xl leading-[1.05] md:text-[84px]">The site builder that tailors your <span className="text-brand">visitors</span></h1>
        <p className="mx-auto mt-10 max-w-xl text-xl leading-8">SiteTailor spots every account on your site, remembers what they care about, and rewrites your pages the way a sharp marketer would.</p>
        <div className="mt-12 flex justify-center gap-8">
          <Link href="/signup" className="btn btn-primary">Sign up</Link>
          <Link href="/login" className="btn btn-light">Sign in</Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1255px] px-6 pb-24">
        <div className="border border-black bg-white">
          <div className="flex items-center justify-between border-b border-black px-6 py-2 text-sm"><span>⚑ &nbsp; File &nbsp; Edit &nbsp; View</span><span>Mon Dec 21 &nbsp; 10:30 AM</span></div>
          <div className="relative bg-sky p-12 pb-0">
            <div className="mx-auto max-w-4xl border border-black bg-[#fafafa] p-6 pb-24">
              <div className="mb-8 flex items-center justify-between"><div className="flex gap-2"><i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-gray-300" /></div><span className="rounded-full bg-black px-4 py-2 text-sm text-white">Tailor this page</span></div>
              <p className="text-sm opacity-60">Dec 21 · 3 visitors</p>
              <p className="mt-3 text-2xl">Vantage · Pricing page</p>
              <p className="mt-2 opacity-70">Headline rewritten for finance leaders. Proof points swapped.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-24">
        <h2 className="mb-14 text-center text-5xl">SiteTailor does the heavy lifting for you</h2>
        <div className="mx-auto grid max-w-[1250px] gap-6 md:grid-cols-2">
          <div className="bg-lime min-h-[500px] rounded-md p-10 text-center"><p className="mb-8 text-2xl italic text-pink-600">Add your page</p>
            <div className="mx-auto max-w-[330px] rounded-xl bg-white p-6 text-left shadow"><p className="text-2xl">Next up</p><p className="mt-4 rounded-lg border p-3">Hero headline · 3 segments<br /><span className="text-xs opacity-60">Ready to tailor</span></p></div>
            <p className="mt-16 text-left text-2xl">Reads each visit and has tailored copy ready</p></div>
          <div className="bg-salmon min-h-[500px] rounded-md p-10"><div className="pt-4"><Pill icon="✉" t="Headline for CFOs" tag="Ready" /><Pill icon="▤" t="Proof points for agencies" tag="Ready" /><Pill icon="◈" t="Subheading for founders" tag="Ready" /></div>
            <p className="mt-24 text-2xl">Writes your headlines, proof points and calls to action</p></div>
        </div>
      </section>
      <section className="px-6 py-24">
        <h2 className="mb-14 text-center text-5xl">How tailoring works</h2>
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-3">
          {steps.map(([t, d], i) => (<div key={t} className="border border-black bg-white p-8 shadow-[6px_6px_0_#000]"><p className="text-5xl text-brand">{i + 1}</p><h3 className="mt-3 text-2xl">{t}</h3><p className="mt-2 leading-7">{d}</p></div>))}
        </div>
      </section>
      <section className="bg-[#f3e6ff] px-6 py-24">
        <h2 className="mb-14 text-center text-5xl">Loved by teams who care about fit</h2>
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-3">
          {quotes.map(([q, a]) => (<figure key={a} className="border border-black bg-white p-8"><blockquote className="text-xl leading-8">“{q}”</blockquote><figcaption className="mt-5 text-sm opacity-60">{a}</figcaption></figure>))}
        </div>
      </section>
      <section className="px-6 py-28 text-center">
        <h2 className="mx-auto max-w-3xl text-6xl leading-tight">Make every visit feel <span className="text-brand">written for them</span></h2>
        <div className="mt-12 flex justify-center gap-8"><Link href="/signup" className="btn btn-primary">Sign up</Link><Link href="/login" className="btn btn-light">Sign in</Link></div>
      </section>
    </main>
  );
}
