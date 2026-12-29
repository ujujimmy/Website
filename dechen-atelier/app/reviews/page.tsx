import type { Metadata } from "next";
import { pages } from "@/content/copy";
import { images } from "@/content/images";
import { googleUrl } from "@/content/reviews";
import { PageHead } from "@/components/layout/PageHead";
import { Button } from "@/components/ui/Button";
import { whatsappLink, bookingMessage } from "@/content/brand";
import { RealWork } from "@/components/ui/RealWork";
import { ReviewNotes } from "@/components/ui/ReviewNotes";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, reviewsLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "What clients say about DECHEN Salon, Majnu-ka-Tilla — in full, with names.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHead
        title={pages.reviews.title}
        lead={pages.reviews.lead}
        image={images.shears}
        aside={
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="micro link-rule text-lacquer"
          >
            Read more on Google
          </a>
        }
      />

      <div className="gutter pb-24">
        <ReviewNotes />
      </div>

      <section>
        <div className="gutter pb-20 md:pb-24">
          <h2 className="t-section max-w-2xl">
            Been to see us?
          </h2>
          <p className="prose-measure mt-6">
            If we have done your hair, we would love to hear how it went.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={whatsappLink(bookingMessage)} external>
              Book an appointment
            </Button>
            <Button href="/gallery" variant="line">
              See looks
            </Button>
          </div>
        </div>
      </section>

      <RealWork />

      <JsonLd data={reviewsLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
    </>
  );
}
