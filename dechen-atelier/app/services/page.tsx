import type { Metadata } from "next";
import { pages } from "@/content/copy";
import { PageHead } from "@/components/layout/PageHead";
import { ServiceTiles } from "@/components/home/ServiceTiles";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/content/images";
import { Frame } from "@/components/ui/Frame";
import { tiers } from "@/content/tiers";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Haircuts, hair colour, extensions, treatments, Korean spa, massage, facials, nails and make-up at DECHEN Salon, Majnu-ka-Tilla, New Delhi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title={pages.services.title}
        lead={pages.services.lead}
        image={images.laugh}
        focus="82%"
      />

      <div className="gutter py-4 pb-20">
        <ServiceTiles />
      </div>

      <section className="on-ink">
        <div className="gutter py-20 md:py-24">
          <div className="beside">
            <Reveal variant="wipe">
              <Frame img={images.handsCut} ratio="portrait" sizes="(max-width: 64rem) 100vw, 40vw" />
            </Reveal>

            <div>
              <h2 className="t-section max-w-2xl text-cream">
                Choose your stylist
              </h2>
              <p className="prose-measure mt-6">
                Haircuts and full colour have three prices, depending on who does your hair.
              </p>

              <ol className="mt-12 flex flex-col">
                {tiers.map((tier, i) => (
                  <Reveal as="li" key={tier.id} delay={i * 0.06}>
                    <div className="grid gap-4 border-t border-line-dark py-7 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
                      <div>
                        <h3 className="t-sub text-cream">{tier.name}</h3>
                        <p className="mt-2 text-xs text-dim">{tier.strapline}</p>
                      </div>
                      <p className="max-w-xl text-sm leading-relaxed text-dim">
                        {tier.perfectFor}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <div className="mt-12 flex flex-wrap gap-3">
                <Button href="/menu" variant="line">
                  Every price
                </Button>
                <Button href="/team" variant="line">
                  The team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
    </>
  );
}
