import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  chapters,
  chapterBySlug,
  chapterHasTiers,
  type Chapter,
} from "@/content/menu";
import { images, chapterImage, chapterDetail } from "@/content/images";
import { PageHead } from "@/components/layout/PageHead";
import { PriceList, StylistKey } from "@/components/menu/PriceList";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { whatsappLink, serviceMessage } from "@/content/brand";
import { RealWork } from "@/components/ui/RealWork";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const chapter = chapterBySlug[slug as Chapter["slug"]];
  if (!chapter) return {};

  return {
    title: chapter.seo.title,
    description: chapter.seo.description,
    alternates: { canonical: `/services/${chapter.slug}` },
  };
}

export default async function ChapterPage({ params }: Params) {
  const { slug } = await params;
  const chapter = chapterBySlug[slug as Chapter["slug"]];
  if (!chapter) notFound();

  const image = images[chapterImage[chapter.slug]];
  const at = chapters.indexOf(chapter);
  const others = [...chapters.slice(at + 1), ...chapters.slice(0, at)];

  return (
    <>
      <PageHead
        title={chapter.heading}
        lead={chapter.intro}
        image={images[chapterDetail[chapter.slug]]}
      />

      {/* Prices */}
      <div className="gutter grid gap-14 pt-4 pb-20 md:pb-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
        <Reveal variant="wipe" className="hidden lg:block lg:sticky lg:top-28 lg:order-2 lg:h-fit">
          <Frame
            img={image}
            ratio="portrait"
            sizes="(max-width: 64rem) 100vw, 24rem"
          />
        </Reveal>

        <div className="min-w-0">
        {chapterHasTiers(chapter) ? <StylistKey /> : null}
        <PriceList chapter={chapter} />

        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
          Tap a service to add it to your list. Prices are in rupees, before tax where it applies.
        </p>
        </div>
      </div>

      {/* Editorial detail, where the chapter has some. */}
      {chapter.detail?.length ? (
        <section className="bg-pink">
          <div className="gutter py-20 md:py-24">
            <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
              {chapter.detail.map((block, i) => (
                <Reveal key={block.title} delay={i * 0.06}>
                  <div className="border-t border-line pt-6">
                    <h2 className="t-sub max-w-md">{block.title}</h2>
                    <p className="prose-measure mt-4 text-sm">{block.body}</p>
                    {block.points?.length ? (
                      <ul className="mt-5 flex flex-col gap-2">
                        {block.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-sm leading-relaxed text-muted"
                          >
                            <span aria-hidden="true" className="text-lacquer">
                              &ndash;
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Book, then the other chapters. */}
      <section className="gutter py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="t-section max-w-xl">
              Book {chapter.name.toLowerCase()}
            </h2>
            <p className="prose-measure mt-5">
              Message us with what you have in mind. We&rsquo;ll tell you what it
              takes and what it costs before you sit down.
            </p>
          </div>
          <Button href={whatsappLink(serviceMessage(chapter.name))} external>
            Enquire on WhatsApp
          </Button>
        </div>

        <nav aria-label="Other services" className="mt-16">
          <p className="micro mb-5 text-muted">Other services</p>
          <ul className="also">
            {others.slice(0, 4).map((other) => (
              <li key={other.slug}>
                <Link href={`/services/${other.slug}`} className="block">
                  <Frame img={images[chapterImage[other.slug]]} ratio="portrait" sizes="(max-width: 48rem) 50vw, 25vw" zoom />
                  <span className="tile-name">{other.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <RealWork />

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: chapter.name, path: `/services/${chapter.slug}` },
        ])}
      />
    </>
  );
}
