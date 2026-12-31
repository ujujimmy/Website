import Image from "next/image";
import { headlineResult, caseStudies } from "@/content/proof";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * A star row filled to a fractional rating.
 *
 * Two identical rows stacked, with the gold one clipped to `rating / 5` — the
 * same technique as the intro loader. Rounding to whole stars would erase the
 * entire point of this section, which is a 0.5-star difference.
 */
function RatingStars({
  rating,
  tone,
}: {
  rating: number;
  tone: "before" | "after";
}) {
  const pct = (rating / 5) * 100;
  const fill = tone === "after" ? "var(--color-gold)" : "var(--color-faint)";

  const Row = ({ filled }: { filled: boolean }) => (
    <svg
      viewBox="0 0 132 24"
      // Narrower on mobile so the before and after rows fit on one line at
      // 320px. At the full 8.25rem the pair overflowed by a few pixels and
      // wrapped, which put the two numbers a scroll apart again.
      className="block h-auto w-24 sm:w-[8.25rem]"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          transform={`translate(${i * 27}, 0)`}
          d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.35 6.19 20.4l1.11-6.47L2.6 9.35l6.5-.95L12 2.5z"
          fill={filled ? fill : "none"}
          stroke={filled ? "none" : "var(--color-line)"}
          strokeWidth={filled ? 0 : 1.5}
        />
      ))}
    </svg>
  );

  return (
    <span className="relative inline-block" role="img" aria-label={`${rating} out of 5 stars`}>
      <Row filled={false} />
      <span
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
      >
        <Row filled />
      </span>
    </span>
  );
}

function RatingBlock({
  rating,
  label,
  tone,
}: {
  rating: number;
  label: string;
  tone: "before" | "after";
}) {
  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <span className="text-xs uppercase tracking-[0.16em] text-faint">
        {label}
      </span>
      <span
        className={cn(
          "text-4xl font-semibold tabular-nums sm:text-6xl",
          tone === "after" ? "text-gold" : "text-faint",
        )}
      >
        {rating.toFixed(1)}
      </span>
      <RatingStars rating={rating} tone={tone} />
    </div>
  );
}

/**
 * "Proof it works" — the homepage's single proof section.
 *
 * Software vendors in this space lean on aggregate stats across thousands of
 * accounts. We have one campaign with recorded before/after numbers, so this
 * shows that one at full size rather than averaging a client base we don't
 * have — and leans on the thing aggregate data can't offer: the visitor can
 * open the listing and check it in ten seconds.
 *
 * This absorbed the old "Selected work" grid. That grid re-printed Gangnam's
 * 3.9 → 4.4 and 1,800+ a second time, a few hundred pixels below the panel
 * that already showed them at full size — which reads as padding rather than
 * evidence. The headline campaign now appears once, and the website work sits
 * under it as a screenshot that opens the live site.
 */
export function ProofItWorks() {
  const r = headlineResult;
  const others = caseStudies.filter((c) => c.client !== r.client);

  return (
    <Section id="proof" className="border-t border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="Proof it works"
          title="A half-star doesn't sound like much. It changed everything."
          sub="Below 4.0, most people filter you out before reading a single word. This is one real campaign, with the numbers we actually recorded."
          align="center"
          className="mx-auto items-center"
        />

        <Reveal>
          <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-line bg-linear-to-br from-gold/[0.07] via-surface/60 to-transparent p-6 sm:mt-14 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(46% 60% at 78% 12%, rgba(255,194,75,0.14) 0%, transparent 70%)",
              }}
            />

            <div className="relative">
              <p className="text-xs uppercase tracking-[0.16em] text-faint">
                {r.industry} · {r.location} · {r.duration}
              </p>
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                {r.client}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                {r.summary}
              </p>

              {/*
                Before and after sit side by side at every width. Stacked, the
                two numbers this section exists to contrast were a scroll
                apart, which is the one arrangement that defeats the point.
              */}
              <div className="mt-8 flex flex-row flex-wrap items-end gap-x-5 gap-y-8 sm:mt-12 sm:gap-14">
                <RatingBlock
                  rating={r.before.rating}
                  label={r.before.label}
                  tone="before"
                />

                <span
                  aria-hidden="true"
                  className="hidden shrink-0 pb-6 text-brand-soft sm:block"
                >
                  <svg viewBox="0 0 40 20" className="h-6 w-10 fill-none stroke-current stroke-[1.6]">
                    <path d="M2 10h33M28 3.5L35.5 10 28 16.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <RatingBlock
                  rating={r.after.rating}
                  label={r.after.label}
                  tone="after"
                />

                <div className="flex flex-col gap-3 sm:ml-auto">
                  <span className="text-xs uppercase tracking-[0.16em] text-faint">
                    {r.reviewsLabel}
                  </span>
                  <StatCounter
                    value={r.reviews}
                    className="text-5xl font-semibold text-gradient tabular-nums sm:text-6xl"
                  />
                </div>
              </div>

              {/* The part a software vendor's aggregate stats can't offer. */}
              <div className="mt-12 border-t border-line pt-8">
                <p className="max-w-xl text-base leading-relaxed text-muted">
                  <span className="font-medium text-fg">
                    Don&apos;t take our word for it.
                  </span>{" "}
                  {r.verify}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* The other work: a site the visitor can open and judge for themselves. */}
        {others.map((study) => (
          <Reveal key={study.slug}>
            <article className="glass mt-6 grid overflow-hidden rounded-[2rem] md:grid-cols-[1.25fr_1fr]">
              {study.website && (
                <a
                  href={study.website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${study.client} website`}
                  className="group relative block aspect-[16/9] overflow-hidden border-b border-line md:aspect-auto md:min-h-[20rem] md:border-b-0 md:border-r"
                >
                  <Image
                    src={study.website.image}
                    alt={study.website.alt}
                    fill
                    sizes="(min-width: 768px) 680px, 100vw"
                    className="object-cover object-left-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </a>
              )}
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-xs uppercase tracking-[0.14em] text-faint">
                  {study.industry} · {study.location}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{study.client}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {study.challenge}
                </p>
                <dl className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
                  {study.results.map((result) => (
                    <div key={result.label} className="flex items-baseline gap-3">
                      <dd className="min-w-8 text-xl font-semibold tabular-nums text-brand-2">
                        {result.value}
                      </dd>
                      <dt className="order-last text-sm text-muted">
                        {result.label}
                      </dt>
                    </div>
                  ))}
                </dl>
                {study.website && (
                  <Button
                    href={study.website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="mt-7 self-start"
                  >
                    Visit {study.website.label}
                  </Button>
                )}
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="mt-8 flex justify-center">
            <Button href="/work" variant="secondary" size="sm">
              All case studies
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
