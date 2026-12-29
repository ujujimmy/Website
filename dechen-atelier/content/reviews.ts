/**
 * Real client reviews, word for word, with the client's own photo.
 *
 * Few, but real. That is the honest number, and real reviews with names
 * attached convert better than a wall of invented ones — the first thing a
 * careful client does is check whether the person exists.
 *
 * TODO(salon): send more when you have them, and paste your Google review URL
 * into `googleUrl` below so the "read more" link points somewhere real.
 */

import type { ImageKey } from "@/content/images";

export type Review = {
  author: string;
  photo: ImageKey;
  /** What they came in for, when the salon has told us. */
  service?: string;
  /** The first sentence, set large. */
  opening: string;
  /** The rest, in paragraphs. */
  body: string[];
};

export const reviews: Review[] = [
  {
    author: "Living Tia",
    photo: "livingTia",
    // "MT" is Majnu-ka-Tilla. Sent 28 December 2026.
    opening: "Dechen Salon is an absolute hidden gem in MT!",
    body: [
      "Dechen’s expertise in colour blending, hair care and understanding different hair structures is truly unmatched. What makes her so special is the genuine care she puts into every single client who sits in her chair and her willingness to go above and beyond to give them the best possible results.",
      "A visit to Dechen Salon is a must for me every time I’m in MT! I always leave with my sparkle back, my hair looking its best and my mood instantly lifted.",
      "From the impeccable hygiene to the attention to every little detail, you feel pampered and cared for from the moment you walk in. And the love and warmth you receive from Dechen and her entire team are the sweetest bonus! 🤍",
    ],
  },
  {
    author: "Tenzin Mariko",
    photo: "tenzinMariko",
    service: "Hair colour with Dechen",
    opening: "Here is my honest review on Dechen Studio.",
    body: [
      "Personally Dechen herself is such a sweet heart, lovely and hard working woman. She really cares about quality. They don't compromise — only high-end, ethical products. I had zero irritation, and the results were always fabulous.",
      "Their team is also extremely well-mannered, patient, and knowledgeable. Thank you for always making me feel so great at studio.",
    ],
  },
];

/** TODO(salon): replace with the salon's own Google reviews link. */
export const googleUrl =
  "https://www.google.com/maps/search/?api=1&query=Dechen+Salon+Majnu+ka+Tilla+Delhi";
