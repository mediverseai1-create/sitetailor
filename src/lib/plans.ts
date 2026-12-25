const core = ["Audience analysis", "Objection prediction", "Scored message variants", "Recommendation and history"];
export const plans = [
  { name: "Free", price: 0, limit: 5, link: "/signup", blurb: "Prove the lift in messaging quality on your first segments.", features: ["5 AI analyses per month", ...core] },
  { name: "Starter", price: 47, limit: 100, link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", blurb: "For teams putting every priority segment on its own message.", features: ["100 AI analyses per month", ...core] },
  { name: "Plus", price: 57, limit: 500, link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", blurb: "For revenue teams testing messaging across campaigns.", features: ["500 AI analyses per month", ...core] },
  { name: "Pro", price: 97, limit: 2000, link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", blurb: "For operators running segmentation at volume.", features: ["2,000 AI analyses per month", ...core] },
];
