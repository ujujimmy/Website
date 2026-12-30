import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { policyMeta } from "@/content/policies";
import { guarantee } from "@/content/pricing";

export const metadata: Metadata = policyMeta(
  "Refund and Cancellation Policy",
  "How to cancel a Jigme Agency plan, when a payment is refunded, and how long an approved refund takes.",
  "/refund-policy",
);

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title="Refund and Cancellation Policy"
      sub="Cancel any time with 30 days' notice. Here is when money comes back and when it doesn't."
      path="/refund-policy"
      sections={[
        {
          title: "Cancelling your plan",
          body: (
            <p>
              You can cancel any plan at any time with 30 days&apos; notice.
              Email or WhatsApp us using the details below.
            </p>
          ),
        },
        {
          title: "What we refund",
          body: (
            <>
              <p>
                A month that has already started is not refunded, except in these
                cases:
              </p>
              <ul>
                <li>You were charged twice for the same month.</li>
                <li>You were charged the wrong amount.</li>
                <li>We did not deliver the service.</li>
              </ul>
            </>
          ),
        },
        {
          title: "How refunds are paid",
          body: (
            <p>
              Approved refunds go to the original payment method within 5-7
              business days.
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
      ]}
    />
  );
}
