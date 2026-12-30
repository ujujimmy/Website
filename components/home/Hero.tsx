import { brand } from "@/content/brand";
import { homeCopy } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { headlineResult } from "@/content/proof";
import { HeroFilm } from "./HeroFilm";
import { RevealPhrase, RevealWords } from "@/components/ui/Reveal";

/**
 * Everything here animates via CSS rather than motion, which also lets this
 * stay a server component with no client JS of its own.
 *
 * That's a performance requirement, not a preference: the hero paragraph is
 * this page's LCP element, and while its entrance was motion-driven its
 * server-rendered opacity:0 kept it invisible until hydration — measuring
 * ~1.9s LCP on a throttled mobile profile. CSS animations paint on the first
 * frame instead, and the global prefers-reduced-motion rule already
 * neutralises them.
 */

const ENTER = "animate-[fade-up_0.7s_cubic-bezier(0.16,1,0.3,1)_both]";

export function Hero() {
  const { hero } = homeCopy;

  return (
    <section
      data-beat={0}
      /*
       * Mobile gets a fixed 46rem (736px) rather than min-h-screen. A
       * full-viewport hero cost a whole screen before the visitor learned
       * anything, and on a 390x844 phone the buttons sat right at the fold.
       * Desktop keeps the full-height cinematic opening.
       */
      className="relative flex min-h-[46rem] items-start justify-center overflow-x-clip pt-28 text-center sm:min-h-[max(100svh,56rem)] sm:pt-36"
    >
      <HeroFilm />
      <div className="container-page relative flex flex-col items-center">
        <p
          className={`glass inline-flex ${ENTER} items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-muted`}
          style={{ animationDelay: "0.02s" }}
        >
          <Stars size={13} />
          {hero.eyebrow}
        </p>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.15rem,6.4vw,4.75rem)] font-semibold leading-[1.04] sm:mt-8">
          <RevealWords text="Get chosen before" delay={0.06} />{" "}
          {/* Gradient text must animate as one unit — see RevealPhrase. */}
          <RevealPhrase
            text="they ever call you."
            className="text-gradient"
            delay={0.16}
          />
        </h1>

        <p
          className={`mt-5 max-w-2xl ${ENTER} text-base leading-relaxed text-muted sm:mt-7 sm:text-xl`}
          style={{ animationDelay: "0.3s" }}
        >
          {hero.sub}
        </p>

        {/*
          Side by side on mobile at size md (44px tall — exactly the minimum
          tap target). Stacking them cost 72px and pushed the reassurance
          line, which is the thing that actually lowers the barrier, out of
          the first screen.
        */}
        <div
          className={`mt-8 flex ${ENTER} w-full flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4`}
          style={{ animationDelay: "0.4s" }}
        >
          <Button
            href={brand.primaryCta.href}
            size="md"
            className="sm:h-14 sm:px-8 sm:text-base"
          >
            {brand.primaryCta.label}
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[2]" aria-hidden="true">
              <path d="M4 10h11M11 5.5L15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button
            href={brand.secondaryCta.href}
            size="md"
            variant="secondary"
            className="sm:h-14 sm:px-8 sm:text-base"
          >
            {brand.secondaryCta.label}
          </Button>
        </div>

        <p
          className={`mt-5 ${ENTER} text-base text-faint sm:mt-6`}
          style={{ animationDelay: "0.48s" }}
        >
          {hero.note}
        </p>

        {/* The strongest checkable fact on the site, on the first screen. */}
        <a
          href="#proof"
          className={`mt-1 inline-flex min-h-11 ${ENTER} items-center text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg sm:text-base`}
          style={{ animationDelay: "0.54s" }}
        >
          <span>
            <span className="font-semibold text-gold">
              {headlineResult.before.rating} → {headlineResult.after.rating} stars
            </span>{" "}
            for {headlineResult.client}
          </span>
        </a>
      </div>
    </section>
  );
}
