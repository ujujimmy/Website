import type { Metadata } from "next";
import { pages } from "@/content/copy";
import { tiers } from "@/content/tiers";
import { artists, images } from "@/content/images";
import { PageHead } from "@/components/layout/PageHead";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { whatsappLink, serviceMessage } from "@/content/brand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The team",
  description:
    "Top Artist, Creative Artist and Creative Director — the three levels at DECHEN Salon, what each one is best for, and how the pricing works.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        title={pages.team.title}
        lead={pages.team.lead}
        image={images.bonds}
      />

      <div className="gutter pb-20">
        {tiers.map((tier) => {
          const keys = artists[tier.id];
          return (
            <article key={tier.id} className="tier">
              <Reveal variant="wipe" className={keys.length > 1 ? "tier-picture tier-group" : "tier-picture"}>
                {keys.map((key) => {
                  const img = images[key];
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={key} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
                  );
                })}
              </Reveal>
              <Reveal>
                <h2>{tier.name}</h2>
                <p className="mt-3 text-muted">{tier.strapline}</p>
                <p className="prose-measure mt-7">{tier.body}</p>
                <p className="mt-7 max-w-xl leading-relaxed">
                  <strong className="block font-medium">Perfect for</strong>
                  {tier.perfectFor}
                </p>
                <Button
                  href={whatsappLink(serviceMessage(`an appointment with a ${tier.name}`))}
                  external
                  className="mt-9"
                >
                  Book a {tier.name}
                </Button>
              </Reveal>
            </article>
          );
        })}

        <Reveal className="assistant">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.assistant.src} alt={images.assistant.alt} width={images.assistant.width} height={images.assistant.height} loading="lazy" decoding="async" />
          <div>
            <h2>Hair and Beauty Assistant</h2>
            <p className="mt-3 text-muted">Working alongside our artists.</p>
          </div>
        </Reveal>
      </div>

      <section className="bg-pink">
        <div className="gutter py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="t-section max-w-lg">
                Which level is right for you?
              </h2>
              <p className="prose-measure mt-6">
                If you are keeping something you already like, book a Top Artist.
                If you are changing your colour or your shape, book a Creative
                Artist. If you are correcting someone else&rsquo;s work, or you
                want the person who trains the trainers, book the Creative
                Director.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/menu" variant="line">
                  Compare prices
                </Button>
                <Button href="/founder" variant="line">
                  Meet Dechen
                </Button>
              </div>
            </div>

            {/* Kept as a note rather than invented names: the salon hasn't
                supplied them, and inventing a team is the fastest way to lose
                a client who walks in and asks for someone by name. */}
            <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <p className="micro text-muted">A note on names</p>
              <p className="prose-measure mt-4 text-sm">
                We list levels rather than individuals here. Ask for anyone by
                name when you message and we&rsquo;ll book you with them if they
                are free.
              </p>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "The team", path: "/team" },
        ])}
      />
    </>
  );
}
