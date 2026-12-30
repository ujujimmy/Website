import { brand } from "./brand";
import { formatPrice } from "@/lib/currency";
import { tiers } from "./pricing";

/** Who the policy pages are issued by. */
export const business = {
  name: "Jigme Agency",
  owner: "Ugen Jigme",
  address:
    "Tara House, 47th Street, Majnu-ka-tilla, New Delhi 110054, India",
};

/** Change this whenever the wording of any policy changes. */
export const policiesUpdated = { iso: "2026-12-30", label: "December 30, 2026" };

/** "Starter is $397 per month and Growth is $597 per month", from pricing.ts. */
export const planPrices = tiers
  .map((t) => `${t.name} is ${formatPrice(t.price.USD)} per month`)
  .join(" and ");

export const policyMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} — ${brand.name}`,
    description,
    url: path,
  },
});
