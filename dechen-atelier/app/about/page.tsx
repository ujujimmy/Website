import type { Metadata } from "next";
import { pages } from "@/content/copy";
import { philosophy, pillars, whyChoose } from "@/content/philosophy";
import { images } from "@/content/images";
import { PageHead } from "@/components/layout/PageHead";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our philosophy",
  description:
    "A women-led, Tibetan-owned salon rooted in Buddhist principles: vegan and cruelty-free products, careers for Tibetan youth, and hair care as a form of wellness.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        title={pages.about.title}
        lead={pages.about.lead}
        image={images.braid}
        focus="70%"
      />

      {/* The philosophy, in the salon's own words. */}
      <section className="flush">
        <div className="gutter py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
            <div>
              <h2 className="t-section max-w-xl ">
                {philosophy.headline}
              </h2>
              <Reveal delay={0.06}>
                <p className="t-quote mt-8 max-w-2xl ">
                  {philosophy.body}
                </p>
              </Reveal>
            </div>

            <Reveal variant="wipe" delay={0.1}>
              <Frame
                img={images.newHeadspa}
                ratio="portrait"
                sizes="(max-width: 64rem) 100vw, 20rem"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* The eight pillars, as an index. */}
      <section className="gutter pb-20 md:pb-28">
        <div className="beside">
          <Reveal variant="wipe" className="hidden lg:block">
            <Frame img={images.newStraight} ratio="portrait" sizes="(max-width: 64rem) 100vw, 40vw" />
          </Reveal>

          <ol className="flex flex-col">
            {pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.n} delay={Math.min(i, 4) * 0.04}>
                <div className="grid gap-x-8 gap-y-2 border-t border-line py-7 ">
                  <div>
                    <h3 className="t-sub max-w-xl">{pillar.title}</h3>
                    <p className="prose-measure mt-3 text-sm">{pillar.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Why choose us. */}
      <section className="bg-pink">
        <div className="gutter py-20 md:py-24">
          <div className="beside">
            <Reveal variant="wipe">
              <Frame img={images.newBridal} ratio="portrait" sizes="(max-width: 64rem) 100vw, 40vw" />
            </Reveal>

            <div>
              <h2 className="t-section max-w-xl">Why clients choose us</h2>
              <ul className="mt-10">
                {whyChoose.map((reason, i) => (
                  <Reveal as="li" key={reason} delay={i * 0.05}>
                    <div className="flex items-baseline gap-6 border-t border-line py-5 last:border-b">
                      <span className="text-base leading-relaxed sm:text-lg">
                        {reason}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>

              <div className="mt-12 flex flex-wrap gap-3">
                <Button href="/founder" variant="line">
                  Meet Dechen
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
          { name: "Our philosophy", path: "/about" },
        ])}
      />
    </>
  );
}
