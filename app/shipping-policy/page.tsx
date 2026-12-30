import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { policyMeta } from "@/content/policies";

export const metadata: Metadata = policyMeta(
  "Shipping and Delivery Policy",
  "Jigme Agency's services are digital, so nothing is shipped. When work starts and how long a website takes.",
  "/shipping-policy",
);

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      title="Shipping and Delivery Policy"
      sub="Everything we sell is a digital service. Nothing is physically shipped."
      path="/shipping-policy"
      sections={[
        {
          title: "Shipping",
          body: (
            <p>
              Our services are digital. We do not ship physical goods, and there
              are no shipping charges.
            </p>
          ),
        },
        {
          title: "When work starts",
          body: (
            <>
              <p>Work starts once both of these are done:</p>
              <ul>
                <li>Your payment has gone through.</li>
                <li>
                  You have given us access to your Google Business Profile.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Website delivery",
          body: (
            <p>
              Websites, which are part of the Growth plan, take 2-6 weeks.
            </p>
          ),
        },
      ]}
    />
  );
}
