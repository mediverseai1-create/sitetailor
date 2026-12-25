export type Row = { h: string; p: string; bullets: string[] };
export type Page = { title: string; accent: string; intro: string; items: [string, string][]; rows: Row[]; faq: [string, string][] };
const faq: [string, string][] = [
  ["What does the AI actually do?", "It analyzes the segment you describe, predicts likely objections, writes three competing messages, scores each for fit and recommends one."],
  ["Are the scores measured results?", "No. Fit scores are model predictions that rank the options. Validate the recommendation with your own traffic and sales data."],
  ["Is our data separated from other accounts?", "Yes. Database row-level security restricts every saved analysis to the account that created it."],
  ["Can we start without a payment card?", "Yes. The Free plan includes 5 AI analyses each month."],
];
export const pages: Record<"product" | "useCases" | "enterprise" | "resources", Page> = {
  product: { title: "A decision engine for", accent: "B2B messaging",
    intro: "SiteTailor turns a segment description into an analysis, a forecast and a recommendation your team can put on the page today.",
    items: [["Audience analysis", "Surfaces the priorities that shape how a segment buys."], ["Objection prediction", "Forecasts resistance before it stalls a deal."], ["Variant scoring", "Ranks competing messages by predicted fit."]],
    rows: [
      { h: "Intelligence in, a decision out", p: "Describe the segment and submit your current headline. The engine returns priorities, predicted objections, three scored messages and a clear recommendation.", bullets: ["Priorities and objections", "Three scored messages", "One recommendation with its rationale"] },
      { h: "A record your team can act on", p: "Every analysis is saved to your account, so messaging decisions stay traceable and reusable.", bullets: ["Complete analysis history", "Monthly usage visibility", "Plan limits enforced on the server"] },
    ], faq },
  useCases: { title: "Built for teams that", accent: "own revenue",
    intro: "Marketing, sales and agency operators use one engine to align each message with the buyer it has to win.",
    items: [["Demand generation", "Match landing page messaging to each campaign segment."], ["Account-based sales", "Prepare a sharper message for each priority account profile."], ["Agencies", "Defend client recommendations with a documented rationale."]],
    rows: [{ h: "Win more from the traffic you already pay for", p: "A generic headline spends budget on buyers who never see themselves in it. Segment-specific messaging gives each campaign a reason to convert.", bullets: ["One message per priority segment", "Objections addressed on the page", "Rationale your team can review"] }], faq },
  enterprise: { title: "Control for", accent: "serious operators",
    intro: "Account isolation, server-side AI and enforced usage limits keep your messaging intelligence governed.",
    items: [["Account isolation", "Row-level security separates every account's records."], ["Server-side AI", "AI credentials stay on the server and never reach the browser."], ["Predictable spend", "Monthly limits are enforced before any analysis runs."]],
    rows: [{ h: "Governance built into the workflow", p: "Every request is authenticated and validated before the engine runs, and each result is tied to the account that requested it.", bullets: ["Authenticated requests only", "Validated inputs", "No self-service plan changes without payment"] }], faq },
  resources: { title: "The B2B messaging", accent: "playbook",
    intro: "Three practices that raise the value of every analysis you run.",
    items: [["Define segments by decision", "Group buyers by what they approve and what they risk, not by industry alone. State the role, company size and pressure they face."], ["Submit your real headline", "Use the line that is live today. The engine can then target the gap between what you say and what the segment needs."], ["Validate before you scale", "Treat the recommendation as a strong hypothesis. Run it on live traffic and keep the message that moves pipeline."]],
    rows: [], faq },
};
