import type { Metadata } from "next";
import Link from "next/link";
import { brand, whatsappLink, bookingMessage } from "@/content/brand";
import { founder } from "@/content/founder";
import { images, lookbook } from "@/content/images";
import { Frame } from "@/components/ui/Frame";
import { chapterBySlug } from "@/content/menu";
import { reviews } from "@/content/reviews";
import { formatAmount, lowestAmount } from "@/lib/price";
import { ServiceTiles } from "@/components/home/ServiceTiles";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RealWork } from "@/components/ui/RealWork";
import { FeaturedReview } from "@/components/ui/FeaturedReview";
import { JsonLd } from "@/components/JsonLd";
import { reviewsLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${brand.name} | Hair, skin and spa in Majnu-ka-Tilla, Delhi`,
  description: brand.description,
  alternates: { canonical: "/" },
};

/** Read from the price list, so the two can never disagree. */
function find(slug: keyof typeof chapterBySlug, name: string) {
  const item = chapterBySlug[slug].groups
    .flatMap((group) => group.items)
    .find((entry) => entry.name === name);
  if (!item) throw new Error(`No "${name}" in ${slug}`);
  return {
    name,
    from: item.price.kind === "tiered",
    amount: lowestAmount(item.price) ?? 0,
  };
}

const glance = [
  find("cuts-and-styling", "Haircut"),
  find("mens-hair", "Men's Haircut"),
  find("hair-color", "Balayage & Highlights"),
  find("treatments", "K18 Hair Treatment"),
  find("skin-and-nails", "Korean Glass Shine"),
  find("spa-and-massage", "Swedish Massage"),
  find("makeup", "Bridal Makeup"),
];

export default function HomePage() {
  const film = images.film;
  const [opening] = founder.quote.split(". ");

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={film.src} alt={film.alt} width={film.width} height={film.height} fetchPriority="high" />
          <video data-src="/video/hero.mp4" loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        <div className="gutter hero-text">
          <h1>
            {["Hair, skin and spa", "in Majnu-ka-Tilla"].map((line) => (
              <span key={line}>
                <b>{line}</b>
              </span>
            ))}
          </h1>
          <div className="hero-actions">
            <a className="btn btn-light" href={whatsappLink(bookingMessage)} target="_blank" rel="noopener noreferrer">
              Book on WhatsApp
            </a>
            <Link className="btn btn-clear" href="/menu">
              See prices
            </Link>
          </div>
        </div>
      </section>

      <section className="gutter band">
        <Reveal>
          <h2 className="t-section">Services</h2>
        </Reveal>
        <ServiceTiles />
      </section>

      <section className="on-ink">
        <div className="gutter founder">
          <Reveal variant="wipe" className="founder-picture">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images.founder.src} alt={images.founder.alt} width={images.founder.width} height={images.founder.height} loading="lazy" decoding="async" />
            </div>
          </Reveal>
          <div>
            <blockquote>
              <p data-words>
                {`\u201c${opening}.\u201d`.split(" ").map((word, i) => (
                  <span key={i}>{word} </span>
                ))}
              </p>
            </blockquote>
            <Reveal>
              <p className="founder-name">{founder.name}</p>
              <p className="founder-role">
                Founder. India&rsquo;s first Master Hair Extensions Trainer, and
                All-India Educator for Olaplex, Balmain and BBCOS Italy.
              </p>
              <Button href="/founder" variant="line" className="mt-9">
                About Dechen
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="extensions">
        <div className="extensions-picture">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-drift src={images.newWefts.src} alt={images.newWefts.alt} width={images.newWefts.width} height={images.newWefts.height} loading="lazy" decoding="async" />
        </div>
        <Reveal className="extensions-text">
          <h2 className="t-section">Hair extensions</h2>
          <p>
            Dechen trains other stylists to fit extensions. Here, she and her
            team fit yours: keratin bonds from 18 to 30 inches, plus clip-ons,
            wigs and hair patches, matched to your colour.
          </p>
          <Button href="/services/hair-extensions" variant="line">
            See extensions
          </Button>
        </Reveal>
      </section>

      <section className="looks band">
        <Reveal className="gutter looks-head">
          <h2 className="t-section">Looks to ask for</h2>
          <Link href="/gallery" className="link-rule shrink-0 font-medium">
            See all
          </Link>
        </Reveal>
        <ul tabIndex={0} aria-label="Looks">
          {lookbook.slice(0, 7).map((key, i) => (
            <Reveal as="li" key={key} delay={Math.min(i, 3) * 0.08}>
              <Link href="/gallery">
                <Frame img={images[key]} ratio="tall" sizes="23rem" zoom />
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <RealWork />

      <section className="gutter band glance">
        <Reveal>
          <h2 className="t-section">Prices at a glance</h2>
          <Button href="/menu" className="mt-8">
            See all prices
          </Button>
        </Reveal>
        <ul>
          {glance.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 0.05}>
              <span>{item.name}</span>
              <strong>
                {item.from ? <small>from</small> : null}
                {formatAmount(item.amount)}
              </strong>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="reviews">
        <div className="gutter band">
          <h2 className="t-section">What clients say</h2>
          <div className="mt-14">
            <FeaturedReview />
          </div>
          <div className="more">
            {reviews.map((review, i) => (
              <Reveal as="figure" key={review.author} delay={i * 0.1}>
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption>
                  <strong>{review.author}</strong>
                  {review.service}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="gutter band visit">
        <Reveal>
          <h2 className="t-section">Visit us</h2>
          <p className="visit-hours">{brand.hours.display}</p>
          <p>
            Walk in for a cut. Message ahead for colour, extensions, spa and
            make-up.
          </p>
          <div className="visit-picture">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.tea.src} alt={images.tea.alt} width={images.tea.width} height={images.tea.height} loading="lazy" decoding="async" />
          </div>
        </Reveal>
        <ul>
          {brand.locations.map((place, i) => (
            <Reveal as="li" key={place.id} delay={i * 0.08}>
              <h3>{place.name}</h3>
              <address>
                {place.street}, {place.region} {place.postalCode}
              </address>
              <a href={place.directionsUrl} target="_blank" rel="noopener noreferrer">
                Get directions<span className="sr-only"> to {place.name}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      <JsonLd data={reviewsLd()} />
    </>
  );
}
