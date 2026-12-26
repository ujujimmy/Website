import type { Metadata } from "next";
import { chapters, chapterHasTiers } from "@/content/menu";
import { images, chapterImage } from "@/content/images";
import { PriceList, StylistKey } from "@/components/menu/PriceList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Prices",
  description:
    "The complete DECHEN Salon price list: haircuts, styling, global colour, balayage, ash milk tea colour, extensions, nanoplastia, K18, Korean spa, massage, facials, nails and make-up. Majnu-ka-Tilla, New Delhi.",
  alternates: { canonical: "/menu" },
};

/** Short enough to scan on a phone. */
const short: Partial<Record<string, string>> = {
  "cuts-and-styling": "Cuts",
  "mens-hair": "Men",
  "hair-color": "Colour",
  "hair-extensions": "Extensions",
  "spa-and-massage": "Spa",
};

export default function MenuPage() {
  return (
    <div data-prices className="price-page">
      <header className="gutter price-head">
        <h1 className="t-page anim-line">
          <span>
            <span>Prices</span>
          </span>
        </h1>
        <div className="anim-fade" style={{ animationDelay: "0.2s" }}>
          <p>
            Tap the services you want. We add them up, and you send the list to
            us on WhatsApp to book.
          </p>
          <label className="price-find">
            <span className="sr-only">Search services</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" />
              <path d="m12 12 4 4" />
            </svg>
            <input type="search" data-find placeholder="Search: balayage, facial, massage" autoComplete="off" />
          </label>
        </div>
      </header>

      <div>
        <div className="price-tabs">
          <div className="gutter" role="group" aria-label="Choose a category">
            {chapters.map((chapter) => (
              <button key={chapter.slug} type="button" data-tab={chapter.slug} aria-pressed="false">
                {short[chapter.slug] ?? chapter.name}
              </button>
            ))}
          </div>
        </div>

        {chapters.map((chapter) => {
          const img = images[chapterImage[chapter.slug]];
          return (
            <section key={chapter.slug} data-panel={chapter.slug} className="gutter price-panel" aria-label={chapter.name}>
              <div className="price-side">
                <div className="price-picture">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt="" width={img.width} height={img.height} loading="lazy" decoding="async" />
                </div>
              </div>
              <div>
                <h2 className="t-section">{chapter.name}</h2>
                {chapterHasTiers(chapter) ? <StylistKey /> : null}
                <PriceList chapter={chapter} />
              </div>
            </section>
          );
        })}

        <p className="gutter price-none" data-none hidden>
          Nothing by that name. Try a shorter word, or ask us on WhatsApp.
        </p>
      </div>

      <p className="gutter price-foot">
        Prices are in rupees, before tax where it applies. Colour, extensions
        and texture prices can change with the length and thickness of your
        hair, and we confirm the final price with you before we start.
      </p>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Prices", path: "/menu" },
        ])}
      />
    </div>
  );
}
