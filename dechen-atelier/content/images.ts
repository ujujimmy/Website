/**
 * Image manifest.
 *
 * Every photograph on the site is referenced through this file, so replacing
 * one is a single edit here rather than a hunt through components. Dimensions
 * are the real intrinsic sizes — next/image needs them to reserve space, which
 * is what keeps cumulative layout shift at zero.
 *
 * PROVENANCE
 * These were extracted from the salon's own printed catalog (see
 * scripts/extract-images.py) and encoded to WebP by scripts/optimise-images.mjs.
 * Two are genuinely the salon's: `founder` and `extensionsBundles`. The rest are
 * the model and reference shots the catalog uses. They work, but photographs of
 * DECHEN's own clients and interior would be a large upgrade — drop a new file
 * into public/img/, run the optimise script, and update the entry here.
 */

import type { Chapter } from "./menu";

export type Img = {
  src: string;
  width: number;
  height: number;
  /** Describes the image for someone who cannot see it. Never left generic. */
  alt: string;
};

const img = (
  name: string,
  width: number,
  height: number,
  alt: string,
): Img => ({ src: `/img/${name}.webp`, width, height, alt });

export const images = {
  /* Editorial set, December 2026.
     GENERATED with Higgsfield, not photographs of clients, staff or the salon.
     The lookbook says so in its introduction. Never caption one as DECHEN's own
     work; replace them with real photographs as those arrive. */
  film: img("hero-bow", 1920, 1080, "A woman with long dark waves and a gold satin bow against a baby pink backdrop"),
  newBalayage: img("new-balayage", 1000, 1250, "Balayage waves from espresso roots to honey ends, seen from behind"),
  newAsh: img("new-ash", 1000, 1250, "Ash milk tea hair in soft layered waves with a curtain fringe"),
  newGloss: img("new-gloss", 1000, 1250, "Even chocolate-brown global color in a soft blowout"),
  newCut: img("new-cut", 1000, 1250, "A shoulder-length layered cut with a wispy fringe"),
  /* From the salon's own printed menu, chosen by Dechen. Backdrop changed to pink. */
  modelAsh: img("model-ash", 1000, 1250, "A man with a textured ash-silver cut and a neck tattoo"),
  modelShag: img("model-shag", 1000, 1250, "A woman with a soft, layered dark cut and a curtain fringe"),
  modelBow: img("model-bow", 1000, 1250, "A woman with glossy dark waves, a gold satin bow and soft glam make-up"),
  newWefts: img("new-wefts", 1000, 1250, "Five bundles of extension hair, from espresso to cool blonde, tied with ivory ribbon"),
  newStraight: img("new-straight", 1000, 1250, "Long, poker-straight dark hair with a high-gloss finish"),
  newHeadspa: img("new-headspa", 1000, 1250, "A Korean head spa, with fine streams of water falling over the hairline"),
  newSkin: img("new-skin", 1000, 1250, "Luminous glass skin after a facial, eyes closed"),
  newCopper: img("new-copper", 1000, 1250, "A copper bowl of water and rose petals beside a linen towel, salt and a brush"),
  newBridal: img("new-bridal", 1000, 1250, "Soft bridal make-up with a low chignon and white flowers"),

  /* Details, for the page openings. GENERATED, like the set above. */
  braid: img("pk-braid", 1500, 1000, "Two hands plaiting a client's long dark hair, seen from behind"),
  shears: img("pk-shears", 1500, 1000, "Cutting shears, a tortoiseshell comb and a lock of black hair on pink silk"),
  fade: img("pk-fade", 1500, 1000, "A barber blending a fade above the ear with clippers and a comb"),
  colourBowl: img("pk-colour", 1500, 1000, "A bowl of ash-brown hair colour with a brush, beside three hair swatches"),
  bonds: img("pk-bonds", 1500, 1000, "Hands fitting a fine extension strand near the root of long dark hair"),
  oil: img("pk-oil", 1500, 1000, "A dropper bottle of golden hair oil beside a ribbon of straight, glossy hair"),
  nails: img("pk-nails", 1500, 1000, "Hands with short, glossy pink nails resting on a linen towel beside a rhododendron flower"),
  makeupTable: img("pk-makeup", 1500, 1000, "Make-up brushes, pressed blush, a gold compact, white flowers and coral beads on pink silk"),
  laugh: img("pk-laugh", 1600, 900, "A woman laughing as her shoulder-length blow-dry swings"),
  tea: img("pk-tea", 1500, 1000, "A cup of milk tea and pink rhododendrons in morning light"),
  handsCut: img("pk-hands-cut", 1000, 1250, "A stylist's hands trimming the ends of straight dark hair"),
  handsColour: img("pk-hands-colour", 1000, 1250, "Gloved hands painting balayage onto long brown hair"),

  /* REAL photographs of the people customers choose between, supplied by the
   * salon. Same crop, with the room replaced by one pink backdrop. The "Small"
   * set is a closer crop for the price list. */
  topOne: img("top-1", 720, 900, "A Top Artist with short dark hair and an earring"),
  topOneSmall: img("top-1-s", 320, 400, "A Top Artist with short dark hair and an earring"),
  topTwo: img("top-2", 720, 900, "A Top Artist with swept-back, highlighted hair"),
  topTwoSmall: img("top-2-s", 320, 400, "A Top Artist with swept-back, highlighted hair"),
  topThree: img("top-3", 720, 900, "A Top Artist with a goatee and textured dark hair"),
  topThreeSmall: img("top-3-s", 320, 400, "A Top Artist with a goatee and textured dark hair"),
  topFour: img("top-4", 720, 900, "A Top Artist with long, straight brown hair"),
  topFourSmall: img("top-4-s", 320, 400, "A Top Artist with long, straight brown hair"),
  assistant: img("assistant", 720, 900, "The salon's hair and beauty assistant, smiling, with shoulder-length highlighted hair"),
  artistOne: img("artist-1", 720, 900, "A Creative Artist with textured black hair"),
  artistOneSmall: img("artist-1-s", 320, 400, "A Creative Artist with textured black hair"),
  artistTwo: img("artist-2", 720, 900, "A Creative Artist with a short beard and red-brown highlights"),
  artistTwoSmall: img("artist-2-s", 320, 400, "A Creative Artist with a short beard and red-brown highlights"),
  director: img("director", 720, 900, "The Creative Director, smiling, in a red blazer"),
  directorSmall: img("director-s", 320, 400, "The Creative Director, smiling, in a red blazer"),

  /** REAL photographs of the clients, sent by the salon with their reviews. */
  livingTia: img("living-tia", 720, 900, "Living Tia smiling at the salon, under flowers and a neon sign"),
  tenzinMariko: img("tenzin-mariko", 720, 900, "Tenzin Mariko at sunset in an ivory linen blouse and a coral necklace"),

  /* Portraits and people */
  hero: img(
    "hero",
    735,
    893,
    "A model with long dark waves and a pink satin bow, photographed against a pink backdrop",
  ),
  founder: img(
    "founder",
    900,
    1352,
    "Dechen Dolkar speaking from a podium at an event on empowering young women, wearing a cream blazer, with an audience seated behind her",
  ),

  /* Cuts */
  cutsBanner: img(
    "cuts-banner",
    1600,
    1067,
    "A length of brown hair laid beside a pair of cutting shears",
  ),
  cutLayers: img(
    "cut-layers",
    589,
    884,
    "A long layered cut with a soft blow-dried finish",
  ),

  /* Colour */
  shades: img(
    "shades",
    663,
    827,
    "The salon's shade chart: Warm Smoke, Copper Carmel, Honey Bronde, Golden Blonde and Creamy Platinum shown side by side",
  ),
  colorBalayage: img(
    "color-balayage",
    663,
    994,
    "Freehand balayage graduating from a dark root to a sun-kissed mid-length",
  ),
  colorAsh: img(
    "color-ash",
    663,
    994,
    "A cool ash blonde with the warmth fully neutralised",
  ),
  colorBabylights: img(
    "color-babylights",
    736,
    923,
    "Micro-fine babylights blended through long hair",
  ),
  colorHighlightsFull: img(
    "color-highlights-full",
    473,
    844,
    "Full-head highlights adding multi-toned dimension to dark brown hair",
  ),
  colorHighlightsHalf: img(
    "color-highlights-half",
    663,
    880,
    "Half-head highlights through the top sections of shoulder-length hair",
  ),
  colorMoneyPiece: img(
    "color-money-piece",
    735,
    981,
    "A silver money-piece framing the face against dark hair",
  ),
  colorMenCap: img(
    "color-men-cap",
    736,
    1104,
    "Cap highlights lightening a short textured men's cut",
  ),

  /* Extensions */
  extensionsBundles: img(
    "extensions-bundles",
    1594,
    897,
    "Bundles of extension hair in several shades, fanned out beside a stack of tape wefts",
  ),

  /* Treatments */
  olaplexBeforeAfter: img(
    "olaplex-before-after",
    736,
    977,
    "The same head of hair before and after treatment: frizzy and dry on the left, smooth and glossy on the right",
  ),
  treatmentNanoplastia: img(
    "treatment-nanoplastia",
    736,
    1259,
    "Long hair with a poker-straight, high-gloss finish after a smoothing treatment",
  ),
  treatmentScalp: img(
    "treatment-scalp",
    720,
    810,
    "A scalp massage during a hair spa treatment, the client's eyes closed",
  ),
  retailOlaplex7: img(
    "retail-olaplex-7",
    736,
    1104,
    "A bottle of Olaplex No.7 Bonding Oil",
  ),
  retailOlaplex6: img(
    "retail-olaplex-6",
    736,
    1104,
    "A bottle of Olaplex No.6 Bond Smoother, with before and after results beneath it",
  ),

  /* Lookbook */
  lookBalayageWarm: img(
    "look-balayage-warm",
    736,
    1327,
    "Long waves in a warm balayage, lightening towards the ends",
  ),
  lookBalayageBronde: img(
    "look-balayage-bronde",
    736,
    1104,
    "A bronde balayage with soft beachy waves",
  ),
  lookLayersBlonde: img(
    "look-layers-blonde",
    600,
    900,
    "Blown-out layers with a curtain fringe in a blended blonde",
  ),
  lookWaves: img("look-waves", 720, 1280, "Loose glossy waves on long hair"),
} satisfies Record<string, Img>;

export type ImageKey = keyof typeof images;

/** The lookbook grid on /gallery and the scrolling strip on the homepage. */
export const lookbook: ImageKey[] = [
  "modelBow",
  "modelAsh",
  "modelShag",
  "newAsh",
  "newStraight",
  "newGloss",
  "newWefts",
  "newCut",
  "newBridal",
  "newSkin",
  "handsColour",
];

/** The picture that stands for each service chapter, everywhere it appears. */
export const chapterImage: Record<Chapter["slug"], ImageKey> = {
  "cuts-and-styling": "modelShag",
  "mens-hair": "modelAsh",
  "hair-color": "newAsh",
  "hair-extensions": "newWefts",
  treatments: "newStraight",
  "spa-and-massage": "newHeadspa",
  "skin-and-nails": "newSkin",
  makeup: "modelBow",
};

/** The wide picture that opens each service page. */
export const chapterDetail: Record<Chapter["slug"], ImageKey> = {
  "cuts-and-styling": "shears",
  "mens-hair": "fade",
  "hair-color": "colourBowl",
  "hair-extensions": "bonds",
  treatments: "oil",
  "spa-and-massage": "newCopper",
  "skin-and-nails": "nails",
  makeup: "makeupTable",
};

/** Who stands behind each stylist level. */
export const artists = {
  top: ["topOne", "topTwo", "topThree", "topFour"],
  creative: ["artistOne", "artistTwo"],
  director: ["director"],
} as const satisfies Record<string, readonly ImageKey[]>;
