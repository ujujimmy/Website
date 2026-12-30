import type { Metadata } from "next";
import { PolicyLink, PolicyPage } from "@/components/layout/PolicyPage";
import { business, planPrices, policyMeta } from "@/content/policies";
import { guarantee } from "@/content/pricing";

export const metadata: Metadata = policyMeta(
  "Terms and Conditions",
  "The terms for Jigme Agency's monthly plans: price, billing, cancellation, the 90-day guarantee and what we do not promise.",
  "/terms",
);

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms and Conditions"
      sub="What you get, what it costs, and what either of us can expect from the other."
      path="/terms"
      sections={[
        {
          title: "Who these terms are with",
          body: (
            <p>
              These terms are between you, the business buying a plan, and{" "}
              {business.name}, run by {business.owner}{" "}
              (&ldquo;we&rdquo; and &ldquo;us&rdquo; on this page).
            </p>
          ),
        },
        {
          title: "Plans and payment",
          body: (
            <>
              <p>
                {planPrices}. There is no setup fee. Plans are billed monthly in
                US dollars, and payments go through Razorpay.
              </p>
              <p>
                What each plan includes is listed on the{" "}
                <PolicyLink href="/pricing">pricing page</PolicyLink>.
              </p>
            </>
          ),
        },
        {
          title: "When work starts",
          body: (
            <p>
              Work starts after payment and once we have access to your Google
              Business Profile. Timing for websites is in the{" "}
              <PolicyLink href="/shipping-policy">
                Shipping and Delivery Policy
              </PolicyLink>
              .
            </p>
          ),
        },
        {
          title: "Cancellation and refunds",
          body: (
            <p>
              You can cancel at any time with 30 days&apos; notice. Refunds are
              covered in the{" "}
              <PolicyLink href="/refund-policy">
                Refund and Cancellation Policy
              </PolicyLink>
              .
            </p>
          ),
        },
        {
          title: guarantee.title,
          body: (
            <>
              <p>{guarantee.body}</p>
              <p>The guarantee gives you free months of work, not cash back.</p>
            </>
          ),
        },
        {
          title: "Google rankings",
          body: (
            <p>
              We do not promise any specific Google ranking or position.
            </p>
          ),
        },
        {
          title: "Reviews",
          body: (
            <p>
              We never buy, fake or incentivise reviews, and we won&apos;t do it
              on request.
            </p>
          ),
        },
        {
          title: "One shop per ZIP code",
          body: (
            <p>
              We take on only one general auto repair shop in each ZIP code.
            </p>
          ),
        },
      ]}
    />
  );
}
