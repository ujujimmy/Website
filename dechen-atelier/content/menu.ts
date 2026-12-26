/**
 * The complete service menu, transcribed from the salon's current menu
 * (eight pages, supplied December 2026). It replaces the earlier catalog.
 *
 * RULES FOR EDITING
 * - Amounts are plain rupee integers. Formatting happens in lib/price.ts.
 * - Nothing in here is estimated, rounded or filled in. If the catalog printed
 *   a range, it's a range; if it said "onwards", it's `from`; if it said
 *   "Consult", it's `consult`. A price a client can't rely on is worse than no
 *   price at all.
 * - Obvious typos on the printed menu are corrected. Spelling otherwise follows it ("Color", not "Colour").
 */

import type { TierId } from "./tiers";

export type Price =
  /** A single figure: ₹800 */
  | { kind: "flat"; amount: number }
  /** Printed as two figures separated by a slash: ₹350 / ₹500 */
  | { kind: "dual"; a: number; b: number }
  /** Printed as a span: ₹2,500–3,500 */
  | { kind: "range"; from: number; to: number }
  /** Printed as "onwards": ₹5,000 onwards */
  | { kind: "from"; amount: number }
  /** One figure per stylist tier */
  | { kind: "tiered"; top: number; creative: number; director: number }
  /** Printed as "Consult" */
  | { kind: "consult" };

export type MenuItem = {
  name: string;
  note?: string;
  price: Price;
};

export type MenuGroup = {
  title: string;
  intro?: string;
  /** Rendered above the rows, e.g. length disclaimers. */
  note?: string;
  items: MenuItem[];
};

export type Chapter = {
  slug:
    | "cuts-and-styling"
    | "mens-hair"
    | "hair-color"
    | "hair-extensions"
    | "treatments"
    | "spa-and-massage"
    | "skin-and-nails"
    | "makeup";
  /** Nav and card label. */
  name: string;
  /** H1 on the chapter page. */
  heading: string;
  /** The salon's own intro line for this chapter. */
  intro: string;
  /** One-line blurb for nav and cards. */
  blurb: string;
  /** Follows the "from" price in summaries, e.g. "a strand". */
  fromUnit?: string;
  seo: { title: string; description: string };
  groups: MenuGroup[];
  /** Longer editorial notes shown on the chapter page. */
  detail?: { title: string; body: string; points?: string[] }[];
};

export const chapters: Chapter[] = [
  {
    slug: "cuts-and-styling",
    name: "Cuts & Styling",
    heading: "Cuts and styling",
    intro: "Hair has always been more than just appearance — it's identity, confidence, and cultural expression. Our styling services are designed to create looks that are not only beautiful, but deeply personal.",
    blurb: "Cuts at three artist levels, blow-dries, curls and sets.",
    seo: {
      title: "Haircuts & Styling",
      description: "Women's and kids' haircuts, hair wash, blast dry, curls, ironing and roller sets at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Haircut",
        items: [
          {
            name: "Haircut",
            note: "Choose the artist you'd like.",
            price: { kind: "tiered", top: 999, creative: 1199, director: 2999 },
          },
          { name: "Kids Haircut", price: { kind: "flat", amount: 599 } },
        ],
      },
      {
        title: "Women's Styling",
        items: [
          {
            name: "Hair Wash / Conditioning (Blast Dry)",
            price: { kind: "flat", amount: 599 },
          },
          { name: "In Curl / Out Curl", price: { kind: "flat", amount: 599 } },
          { name: "Roller Setting", price: { kind: "flat", amount: 599 } },
          { name: "Ironing", price: { kind: "flat", amount: 799 } },
          { name: "Curling Tongs", price: { kind: "flat", amount: 799 } },
        ],
      },
    ],
    detail: [
      {
        title: "A cut starts with a conversation",
        body: "Your hair's density, growth pattern and how much time you actually have in the morning matter more than any photograph. We talk about all three before the first section is taken.",
      },
    ],
  },
  {
    slug: "mens-hair",
    name: "Men's Hair",
    heading: "Men's hair",
    intro: "Cuts, colour, texture and scalp care for men, all on one list.",
    blurb: "Cuts with a wash, ash colour, perms, smoothing and Korean hair spa.",
    seo: {
      title: "Men's Haircuts, Color & Perms",
      description: "Men's haircuts, root touch up, ash colour, highlights, perming, straightening and hair spa at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Cut & Care",
        items: [
          {
            name: "Men's Haircut",
            note: "Wash included.",
            price: { kind: "flat", amount: 499 },
          },
          { name: "Head Oil Massage", price: { kind: "flat", amount: 899 } },
          { name: "Tibetan Ayurvedic Oil", price: { kind: "flat", amount: 1499 } },
          { name: "Hair Spa", price: { kind: "flat", amount: 999 } },
          { name: "Hair Ritual", price: { kind: "flat", amount: 1999 } },
          { name: "Korean Hair Spa", price: { kind: "flat", amount: 2999 } },
        ],
      },
      {
        title: "Color",
        items: [
          { name: "Root Touch Up", price: { kind: "flat", amount: 1499 } },
          { name: "Tint Regrowth", price: { kind: "flat", amount: 2499 } },
          { name: "Global / Highlights", price: { kind: "flat", amount: 4999 } },
          { name: "Ash Colour", price: { kind: "flat", amount: 8999 } },
        ],
      },
      {
        title: "Texture",
        items: [
          { name: "Straightening / Re-bonding", price: { kind: "flat", amount: 3999 } },
          { name: "Botox / Nanoplastia / Keratin", price: { kind: "flat", amount: 3999 } },
          { name: "Perming", price: { kind: "flat", amount: 5999 } },
        ],
      },
    ],
  },
  {
    slug: "hair-color",
    name: "Hair Color",
    heading: "Hair color",
    intro: "We are experts in recommending how you can enhance your personality with the right hair color. We offer the latest coloring techniques tailored to enhance your skin tone.",
    blurb: "Global color, balayage, highlights and ash milk tea tones.",
    seo: {
      title: "Hair Color, Balayage & Ash Milk Tea",
      description: "Global color, balayage, highlights, ash and milk tea hair color, babylights and root touch ups at DECHEN Salon, Majnu-ka-Tilla, New Delhi. Prices by artist level.",
    },
    groups: [
      {
        title: "Color Services",
        items: [
          { name: "Root Touch Up", price: { kind: "flat", amount: 1499 } },
          { name: "Tint Regrowth", price: { kind: "flat", amount: 2499 } },
        ],
      },
      {
        title: "Global Color",
        items: [
          {
            name: "Global Color",
            note: "A full-head application with a rich, even tone from roots to ends, for natural shades or a bold change.",
            price: { kind: "tiered", top: 5999, creative: 7999, director: 11999 },
          },
        ],
      },
      {
        title: "Balayage & Highlights",
        note: "Prices are approximate. The final price is set at consultation.",
        items: [
          {
            name: "Balayage & Highlights",
            note: "Soft hand-painted balayage blended with precision highlights, for natural depth and a seamless, sun-kissed finish.",
            price: { kind: "tiered", top: 6999, creative: 8999, director: 14999 },
          },
        ],
      },
      {
        title: "Ash / Milk Tea Hair Color",
        intro: "French balayage and babylights technique.",
        items: [
          {
            name: "Ash / Milk Tea Hair Color",
            note: "Hand-painted balayage combined with delicate babylights, for a natural, dimensional look with a soft glow.",
            price: { kind: "tiered", top: 8999, creative: 14999, director: 17999 },
          },
          { name: "Face Framing / Money Piece", price: { kind: "flat", amount: 3999 } },
        ],
      },
      {
        title: "Add-on Services",
        items: [
          { name: "T-Section", price: { kind: "flat", amount: 4999 } },
          { name: "Box Dye Hair Cleansing", price: { kind: "flat", amount: 2999 } },
          { name: "Glow Shine", price: { kind: "flat", amount: 3999 } },
        ],
      },
    ],
  },
  {
    slug: "hair-extensions",
    name: "Hair Extensions",
    heading: "Hair extensions",
    intro: "Premium quality. Professional application. Natural finish.",
    blurb: "Keratin fusion bonds, clip-ons, wigs and patches, from India's first Master Hair Extensions Trainer.",
    fromUnit: "a strand",
    seo: {
      title: "Hair Extensions, Wigs & Hair Patches",
      description: "Keratin fusion bond and clip-on hair extensions, human hair and synthetic wigs, and hair patches at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Keratin Fusion Bond",
        intro: "Priced per strand.",
        note: "Your total depends on how many strands you need, which we decide together at consultation.",
        items: [
          { name: "18″", price: { kind: "flat", amount: 350 } },
          { name: "20″", price: { kind: "flat", amount: 400 } },
          { name: "24″", price: { kind: "flat", amount: 450 } },
          { name: "26″", price: { kind: "flat", amount: 500 } },
          { name: "28″", price: { kind: "flat", amount: 550 } },
          { name: "30″", price: { kind: "flat", amount: 600 } },
        ],
      },
      {
        title: "Clip-On, Wigs & Patches",
        items: [
          {
            name: "Clip-On Hair Extensions",
            note: "Instant volume and length, natural-looking, with custom colour matching.",
            price: { kind: "consult" },
          },
          {
            name: "Hair Wigs",
            note: "Human hair and synthetic wigs, with custom styling and fitting.",
            price: { kind: "consult" },
          },
          {
            name: "Hair Patch",
            note: "Non-surgical hair replacement, with custom fitting, maintenance and servicing.",
            price: { kind: "consult" },
          },
        ],
      },
    ],
    detail: [
      {
        title: "Fitted by the person who trains the trainers",
        body: "Dechen became India's first Master Hair Extensions Trainer before she opened this salon. Bad extensions are not a styling problem, they're a weight-and-tension problem — which is exactly what a trainer spends years learning to get right.",
      },
    ],
  },
  {
    slug: "treatments",
    name: "Treatments",
    heading: "Treatments & rituals",
    intro: "Smoothing, bond repair, Korean hair rituals and head massage — the part of the appointment that keeps working after you leave.",
    blurb: "Hair botox, nanoplastia, K18, bond repair and Korean hair rituals.",
    seo: {
      title: "Hair Botox, Nanoplastia, K18 & Korean Hair Rituals",
      description: "Hair botox, nanoplastia, K18, Keune Bond Fusion, Korean hair rituals and head massage at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Texture Treatment",
        intro: "Hair smoothening and straightening.",
        items: [
          {
            name: "Hair Botox Treatment",
            note: "Deep repair and anti-frizz care that leaves hair softer and smoother without altering its natural structure.",
            price: { kind: "flat", amount: 5999 },
          },
          {
            name: "Luminous Treatment",
            note: "Strengthens and nourishes dry, rough or chemically treated hair for a silky, straight finish with extra shine.",
            price: { kind: "flat", amount: 6999 },
          },
          {
            name: "Nanoplastia Treatment",
            note: "Smoothing therapy with organic and amino acids that straightens and adds mirror-like shine.",
            price: { kind: "flat", amount: 7999 },
          },
        ],
      },
      {
        title: "Hair Insurance",
        intro: "Bond multiplier.",
        items: [
          {
            name: "Hair Insurance Treatment",
            note: "An intensive in-salon treatment using No.1 and No.2, without any chemical service, for severely damaged hair.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Bond Repair & Protection",
            note: "Added during colouring or bleaching to help protect hair while it reaches the shade you want.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "Hair Strengthening Treatment",
            note: "Keune Bond Fusion, for hair stressed by colouring, bleaching, heat styling or chemical treatments.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "K18 Hair Treatment",
            note: "A biomimetic bond-repair treatment for damage from bleach, colour, heat and chemical services.",
            price: { kind: "flat", amount: 3999 },
          },
        ],
      },
      {
        title: "Korean Hair Rituals",
        items: [
          {
            name: "Hydration Boost Ritual",
            note: "Moisture-rich therapy that hydrates, smooths frizz and adds shine.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Scalp Detox Ritual",
            note: "A purifying scalp treatment that removes buildup and refreshes the roots.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "Anti-Hair Fall Ritual",
            note: "A strengthening ritual with proteins and essential nutrients.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "Deep Repair Ritual",
            note: "An intensive treatment for damaged hair that reduces breakage.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Night Repair Hair Ritual",
            note: "An overnight-inspired therapy that restores hair while you relax.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "Magic Hair Spa",
            note: "Deep conditioning with micro mist and a calming scalp massage.",
            price: { kind: "flat", amount: 1999 },
          },
        ],
      },
      {
        title: "Head Massage",
        intro: "Hair wash is not included.",
        items: [
          { name: "Olive Oil", price: { kind: "flat", amount: 799 } },
          { name: "Tibetan Ayurvedic Oil", price: { kind: "flat", amount: 799 } },
          { name: "Elixir Oil", price: { kind: "flat", amount: 999 } },
        ],
      },
    ],
  },
  {
    slug: "spa-and-massage",
    name: "Spa & Massage",
    heading: "Spa and massage",
    intro: "Scalp, skin, soul. Korean head-to-toe packages and massage therapy, with the time each one takes.",
    blurb: "Korean spa packages, aromatherapy, Swedish, deep tissue and Balinese.",
    seo: {
      title: "Korean Spa & Massage",
      description: "Korean body, facial and head spa packages, aromatherapy, Swedish, deep tissue and Balinese massage and reflexology at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Korean Spa Package",
        intro: "The complete head-to-toe luxury experience.",
        items: [
          {
            name: "Scalp, Skin, Soul — 90 to 120 minutes",
            note: "Korean body spa, Korean facial, Korean head spa, and blow dry or styling.",
            price: { kind: "flat", amount: 5999 },
          },
          {
            name: "Scalp, Skin, Soul — 120 to 150 minutes",
            note: "Korean body spa, Korean facial, Korean head spa, Korean foot reflexology, and blow dry or styling.",
            price: { kind: "flat", amount: 7999 },
          },
        ],
      },
      {
        title: "Therapy",
        items: [
          {
            name: "Aromatherapy Massage",
            note: "60 minutes",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Swedish Massage",
            note: "60 minutes",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Deep Tissue Therapy",
            note: "60 minutes",
            price: { kind: "flat", amount: 2499 },
          },
          {
            name: "Balinese Therapy",
            note: "60 minutes",
            price: { kind: "flat", amount: 2499 },
          },
          {
            name: "Back & Shoulder Recovery",
            note: "30 minutes",
            price: { kind: "flat", amount: 999 },
          },
          {
            name: "Reflexology Therapy",
            note: "45 minutes",
            price: { kind: "flat", amount: 999 },
          },
        ],
      },
    ],
  },
  {
    slug: "skin-and-nails",
    name: "Skin & Nails",
    heading: "Skin and nails",
    intro: "Facials for glow, balance and big days, with manicures and pedicures at three levels.",
    blurb: "Korean glass shine and bridal facials, manicures and pedicures.",
    seo: {
      title: "Facials, Manicure & Pedicure",
      description: "Korean glass shine, bridal, charcoal and algae facials, manicures, pedicures and gel paint at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Facial",
        items: [
          {
            name: "Korean Glass Shine",
            note: "Deep hydration and glow for luminous, glass-like skin.",
            price: { kind: "flat", amount: 3499 },
          },
          {
            name: "Almond & Honey",
            note: "Nourishes and hydrates with almond and honey.",
            price: { kind: "flat", amount: 2499 },
          },
          {
            name: "Anti Aging Facial",
            note: "Targets fine lines and elasticity.",
            price: { kind: "flat", amount: 2499 },
          },
          {
            name: "Serene Bridal Bliss",
            note: "Designed for brides, for an instant glow before the big day.",
            price: { kind: "flat", amount: 2999 },
          },
          {
            name: "Charcoal Facial",
            note: "Deep cleanses pores and controls oil.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Algae Balance",
            note: "Balances and hydrates to restore natural glow.",
            price: { kind: "flat", amount: 1999 },
          },
        ],
      },
      {
        title: "Pedicure",
        items: [
          {
            name: "Classic Pedicure",
            note: "Nail trimming, shaping, cuticle care and light massage.",
            price: { kind: "flat", amount: 1499 },
          },
          {
            name: "Spa Pedicure",
            note: "Exfoliation, scrub, mask, massage and hydration.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Luxury Pedicure",
            note: "Soak, scrub, mask, aromatherapy and extended massage.",
            price: { kind: "flat", amount: 2499 },
          },
        ],
      },
      {
        title: "Manicure",
        items: [
          {
            name: "Classic Manicure",
            note: "Trimming, shaping, cuticle care and light massage.",
            price: { kind: "flat", amount: 1499 },
          },
          {
            name: "Spa Manicure",
            note: "Scrub, mask and massage, finished with polish.",
            price: { kind: "flat", amount: 1999 },
          },
          {
            name: "Luxury Manicure",
            note: "Soak, scrub, mask, extended massage and aromatherapy oils.",
            price: { kind: "flat", amount: 2499 },
          },
        ],
      },
      {
        title: "Extras",
        items: [
          { name: "Foot Massage", price: { kind: "flat", amount: 799 } },
          { name: "Gel Paint", price: { kind: "flat", amount: 499 } },
          { name: "Nail Cut / Filing / Polish", price: { kind: "flat", amount: 199 } },
        ],
      },
    ],
  },
  {
    slug: "makeup",
    name: "Make-up",
    heading: "Make-up",
    intro: "Party, cocktail and bridal make-up. Hair styling is included in every price.",
    blurb: "Party, cocktail and bridal, with hair styling included.",
    seo: {
      title: "Party & Bridal Make-up",
      description: "Party, cocktail and bridal make-up with hair styling included at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
    },
    groups: [
      {
        title: "Make-up",
        intro: "Hair styling included.",
        items: [
          { name: "Party Makeup", price: { kind: "flat", amount: 4999 } },
          { name: "Cocktail Makeup", price: { kind: "flat", amount: 8999 } },
          { name: "Bridal Makeup", price: { kind: "flat", amount: 29999 } },
        ],
      },
    ],
  },
];

export const chapterBySlug = Object.fromEntries(
  chapters.map((c) => [c.slug, c]),
) as Record<Chapter["slug"], Chapter>;

/**
 * Whether any service in a chapter is priced by artist level.
 *
 * Extensions are one price whoever fits them, so their chapter gets neither
 * tier column headings nor a tier filter. Offering a control that changes
 * nothing is worse than not offering it.
 */
export function chapterHasTiers(chapter: Chapter): boolean {
  return chapter.groups.some((group) =>
    group.items.some((item) => item.price.kind === "tiered"),
  );
}

/**
 * The five shade families the salon shows on its colour chart. These drive the
 * gradient sweep in the homepage colour act, so the 3D is showing real product
 * rather than decorative colour.
 */
export const shadeFamilies = [
  { name: "Warm Smoke", hex: "#4a3b3a" },
  { name: "Copper Carmel", hex: "#7d4b2c" },
  { name: "Honey Bronde", hex: "#a97c45" },
  { name: "Golden Blonde", hex: "#c9a366" },
  { name: "Creamy Platinum", hex: "#ded2bd" },
] as const;
