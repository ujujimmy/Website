/**
 * Pricing.
 *
 * Two monthly plans, sold in USD only. INR stays optional in the types so a
 * second market can be added later as its own price, never as a conversion.
 *
 * The policy pages read plan names and prices from here, so a change in this
 * file reaches the terms as well.
 */

export type Currency = "USD" | "INR";

export type Price = { USD: number; INR?: number };

export type Tier = {
  id: "starter" | "growth";
  name: string;
  /** Who it's for, one line. */
  audience: string;
  /** Monthly price. USD is required; INR is optional and unused today. */
  price: Price;
  /** One-time setup fee, if any. Null for both plans today. */
  setup: Price | null;
  /** Shown under the price. */
  cadence: string;
  /**
   * When set, the card leads with "Everything in X, plus:" and lists only the
   * additions, so the difference between the two plans is the only thing
   * there is to read.
   */
  buildsOn?: string;
  features: string[];
  /** Things explicitly NOT included, so the tier boundary is honest. */
  excludes?: string[];
  featured?: boolean;
  cta: { label: string; href: string };
  /**
   * Razorpay Plan IDs, created in the Razorpay dashboard under
   * Subscriptions → Plans. One per currency, because a Razorpay plan has a
   * fixed currency and amount baked in.
   *
   * The server maps tier -> plan ID and never accepts a plan or an amount
   * from the browser, so a visitor cannot subscribe themselves to a cheaper
   * plan by editing the request.
   *
   * TODO(payments): replace with your real plan IDs. Leave undefined and the
   * subscribe button falls back to the normal enquiry CTA.
   */
  razorpayPlanId?: Partial<Record<Currency, string>>;
};

export const tiers: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    audience:
      "Your website already does its job. You want more customers from Google.",
    price: { USD: 397 },
    setup: null,
    cadence: "per month",
    features: [
      "Google Business Profile management",
      "Review requests to every customer",
      "Replies to your reviews",
      "Business listings (citations) built and cleaned up",
      "Automated posts on Google, Facebook, Instagram, LinkedIn, YouTube Shorts and TikTok",
      "Monthly report",
    ],
    excludes: ["Website"],
    cta: { label: "Start with Starter", href: "/audit?need=seo" },
    // razorpayPlanId: { USD: "plan_XXXXXXXXXXXX" },
  },
  {
    id: "growth",
    name: "Growth",
    audience:
      "You want more customers from Google and a new website to send them to.",
    price: { USD: 597 },
    setup: null,
    cadence: "per month",
    buildsOn: "Starter",
    features: ["Custom website, designed and built", "Hosting included"],
    featured: true,
    cta: { label: "Start with Growth", href: "/audit?need=everything" },
    // razorpayPlanId: { USD: "plan_XXXXXXXXXXXX" },
  },
];

/**
 * The guarantee, worded once. The pricing page, the terms and the refund
 * policy all print this string, so they can never promise different things.
 */
export const guarantee = {
  title: "90-Day Customer Action Guarantee",
  body: "If your combined Google profile calls, direction requests and website clicks don't rise by at least 20% and at least 10 actions in 90 days, we work free for up to two months.",
};

/** Shown beneath the pricing table — removes the usual objections. */
export const pricingAssurances = [
  {
    title: "No long-term contracts",
    body: "Month to month, cancel with 30 days notice. We'd rather earn the next month than trap you into it.",
  },
  {
    title: "You own everything",
    body: "Domain, website code, content and every account stays in your name. If we part ways, you keep all of it.",
  },
  {
    title: "Fixed monthly price",
    body: "No percentage of ad spend, no surprise line items. You know the number before you sign.",
  },
  {
    title: "Real reviews only",
    body: "We never buy, fake or incentivise reviews. That gets profiles suspended, and it's not a risk worth taking with your business.",
  },
  guarantee,
  {
    title: "One shop per ZIP code",
    body: "We take on only one general auto repair shop in each ZIP code.",
  },
];
