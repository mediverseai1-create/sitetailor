export type Row = { h: string; p: string; bullets: string[] };
export type Page = { title: string; accent: string; intro: string; items: [string, string][]; rows: Row[]; faq: [string, string][] };
const faq: [string, string][] = [
  ["Do I need a credit card to start?", "No. The Free plan needs only an email and password."],
  ["Where does the AI run?", "Generation happens on our server. Your keys and data never reach the browser."],
  ["Can I change plans later?", "Yes. Upgrade from the Pricing page whenever you outgrow your limit."],
];
export const pages: Record<string, Page> = {
  product: { title: "One site,", accent: "a thousand tailored fits",
    intro: "SiteTailor identifies who is visiting, remembers what they care about and rewrites your page copy to match, then keeps every variant for you to reuse.",
    items: [["Visitor memory", "Every account builds a profile of interests and past visits."], ["Copy generation", "AI rewrites of headlines and proof points for each segment."], ["Experience library", "Save, search and reuse every tailored variant."], ["Usage tracking", "Plan limits and generation history in one place."], ["Secure by default", "Row Level Security keeps each workspace isolated."], ["Quick export", "Copy any variant straight into your CMS."]],
    rows: [
      { h: "Describe the audience, get the copy", p: "Tell SiteTailor who the page is for and paste your current headline. Seconds later you have a rewritten headline, subheading and proof points.", bullets: ["Works for any audience you can describe", "Structured output you can paste anywhere", "Every run saved to your history"] },
      { h: "Stay inside your limits", p: "Each plan has a monthly generation allowance that is enforced on the server, so there are never surprise bills.", bullets: ["Clear plan limits", "Upgrade prompts when you reach them", "Usage resets monthly"] },
    ], faq },
  enterprise: { title: "Tailoring built for", accent: "large teams",
    intro: "Isolation, governance and support for organisations running personalization across many properties.",
    items: [["Workspace isolation", "Per-user data separation enforced in the database."], ["Team seats", "Invite colleagues and share experiences."], ["Dedicated onboarding", "A named specialist guides your rollout."]],
    rows: [{ h: "Security you can explain to your CISO", p: "Authentication, row-level policies and server-only secrets protect every workspace.", bullets: ["Row Level Security on every table", "No secrets in client code", "Server-side validation"] },
      { h: "Rollout without the guesswork", p: "Scale plan customers get hands-on onboarding to set up segments and workflows.", bullets: ["Kickoff session", "Segment planning", "Priority support"] }], faq },
  customers: { title: "Teams that", accent: "tailor with us",
    intro: "Illustrative scenarios showing how teams could use SiteTailor. These are sample stories, not real testimonials.",
    items: [["SaaS growth team", "Matches landing copy to each target account."], ["Agency", "Produces segment variants for many client sites from one dashboard."], ["Founder-led startup", "Replaces a generic hero with audience-specific messaging in an afternoon."]],
    rows: [{ h: "Sample story: the segmented hero", p: "A growth team writes one headline per buyer type instead of one for everyone, and keeps each in the library.", bullets: ["Three audiences", "Nine variants", "One dashboard"] }], faq },
  resources: { title: "Learn to", accent: "tailor well",
    intro: "Guides on segmenting visitors, writing adaptive copy and measuring results.",
    items: [["Getting started", "Create your first experience in five minutes."], ["Segmenting audiences", "Choose groups worth tailoring for."], ["Measuring impact", "Read your history and iterate."]],
    rows: [{ h: "Your first tailored headline", p: "Sign up, open the dashboard, describe an audience and paste a headline. That is the whole workflow.", bullets: ["Create an account", "Describe the audience", "Save the winner"] }], faq },
  contact: { title: "Talk to", accent: "the team",
    intro: "Questions about plans or setup? Create an account and reach us from your dashboard.",
    items: [["Support", "Help with account and billing questions."], ["Sales", "Guidance on Growth and Scale plans."], ["Security", "Report a concern responsibly."]],
    rows: [], faq },
};
