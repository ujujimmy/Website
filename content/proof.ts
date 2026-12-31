/**
 * Proof.
 *
 * The case studies below are REAL clients, supplied by the owner. Two rules
 * apply to everything in this file and should not be relaxed:
 *
 * 1. Never invent a number. Where a result wasn't measured, the copy says
 *    what was done instead of inventing a metric.
 * 2. Never invent a quote. These are real businesses; attributing words to
 *    them that they never said is the single fastest way to destroy the
 *    credibility this whole site exists to build. `testimonials` is empty
 *    until real ones are collected — see the TODO there.
 */

/**
 * This site's own Google Lighthouse scores — the one proof point that needs
 * nobody to vouch for it, because any visitor can re-run the test.
 *
 * TODO(scores): re-measure after the first deploy and update these. Hosting,
 * domain and network all move the number, and a score that does not match
 * what a visitor measures is worse than showing none at all.
 */
export const lighthouse = {
  measuredOn: "August 2026",
  context: "Mobile, 4× CPU throttling, slow 4G",
  scores: [
    { label: "Performance", value: 92, blurb: "How fast it loads" },
    { label: "Accessibility", value: 100, blurb: "Usable by everyone" },
    { label: "Best Practices", value: 96, blurb: "Built correctly" },
    { label: "SEO", value: 100, blurb: "Ready to rank" },
  ],
};

/**
 * Trust bar figures.
 *
 * Only claims that can be backed up. There is deliberately no "150+ clients"
 * here — a few named clients is what exists today, and an inflated number is
 * exactly what a prospect checks first.
 *
 * TODO(proof): as more work lands, add it here. If you can evidence a total
 * across clients, a "reviews generated" figure is the strongest one to grow.
 */
export const stats = [
  { value: "1,800+", label: "Reviews generated for one client" },
  { value: "3.9 → 4.4", label: "Rating lift on that campaign" },
  { value: "92/100", label: "Google's speed score for this site" },
  { value: "100%", label: "Results verifiable on Google" },
];

/**
 * The headline result — the single strongest piece of evidence, given its own
 * section rather than a stat tile.
 *
 * Only one campaign has recorded before/after numbers, so this shows that one
 * properly instead of a grid of averages across a client base that does not
 * exist. The verification line is the point: unlike a software vendor quoting
 * aggregate data, every figure here sits on a public listing anyone can open.
 *
 * TODO(proof): as more campaigns get measured, this can become an array and
 * the section can rotate between them.
 */
export const headlineResult = {
  client: "Gangnam Korean Restaurant",
  location: "Delhi, India",
  industry: "Restaurant",
  before: { rating: 3.9, label: "Where they started" },
  after: { rating: 4.4, label: "Where they are now" },
  reviews: "1,800+",
  reviewsLabel: "Reviews generated",
  duration: "Ongoing campaign",
  summary:
    "A well-liked restaurant stuck at 3.9 stars — below the line where most diners stop scrolling. The food was never the problem. Nobody was asking the happy customers to say so.",
  verify:
    "Search “Gangnam Korean Restaurant, Delhi” on Google Maps right now and check the rating against what we claim here.",
};

/** Real client names, shown as a simple wordmark row. */
export const clientLogos = [
  "Gangnam Korean Restaurant",
  "TopKwaliteitBouw",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
  rating: number;
};

/**
 * Intentionally empty.
 *
 * TODO(proof): collect real testimonials before adding any. Ask each client
 * for one or two sentences and explicit permission to publish it with their
 * business name. Any component rendering this array must handle it being
 * empty — the site simply omits the section rather than showing filler.
 */
export const testimonials: Testimonial[] = [];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  duration: string;
  services: string[];
  /** Shown as a "check it yourself" prompt where results are public. */
  verifiable?: string;
  /** A site we built. Shown as a screenshot that links to the live page. */
  website?: { url: string; label: string; image: string; alt: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "gangnam-korean-restaurant",
    client: "Gangnam Korean Restaurant",
    industry: "Restaurant",
    location: "Delhi, India",
    challenge:
      "A well-liked restaurant sitting at 3.9 stars — below the threshold where most diners stop scrolling. Plenty of happy customers, almost none of them leaving a review.",
    approach: [
      "Rebuilt the Google Business Profile: categories, menu, hours, photos",
      "Put review requests in front of diners at the moment they were happiest, not days later",
      "Responded to reviews consistently, including the critical ones",
      "Kept requests running continuously so the rating climbed on volume, not luck",
    ],
    results: [
      { value: "3.9 → 4.4", label: "Google rating" },
      { value: "1,800+", label: "Reviews generated" },
    ],
    duration: "Ongoing",
    services: ["Google Reviews"],
    verifiable: "Search the restaurant on Google Maps and see the rating and review count for yourself.",
  },
  {
    slug: "topkwaliteitbouw",
    client: "TopKwaliteitBouw",
    industry: "Renovation & construction",
    location: "Antwerp, Belgium",
    challenge:
      "A renovation company that does everything from demolition to painting needed one website that shows all of it and makes asking for a quote easy.",
    approach: [
      "A separate page for each service, so people searching for one job land on the right one",
      "Before-and-after sliders built from the company's own project photos",
      "A quote form that goes straight to WhatsApp or email",
      "The full site in Dutch, with an English version",
    ],
    // Counted on the live site, not estimated.
    results: [
      { value: "17", label: "Service pages, one per type of work" },
      { value: "2", label: "Languages: Dutch and English" },
    ],
    duration: "Live",
    services: ["Web Design"],
    website: {
      url: "https://topkwaliteitbouw.com",
      label: "topkwaliteitbouw.com",
      image: "/work/topkwaliteitbouw.jpg",
      alt: "TopKwaliteitBouw homepage with a finished kitchen and a free quote button",
    },
  },
];

export const caseStudyBySlug = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
