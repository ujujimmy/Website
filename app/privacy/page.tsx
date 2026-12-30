import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { business, policyMeta } from "@/content/policies";

export const metadata: Metadata = policyMeta(
  "Privacy Policy",
  "What the Jigme Agency audit form collects, what it is used for, and which companies handle it.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      sub="What we collect, why we collect it, and who handles it."
      path="/privacy"
      sections={[
        {
          title: "Who is responsible",
          body: (
            <p>
              {business.name}, run by {business.owner}, is responsible for the
              information you give us through this website.
            </p>
          ),
        },
        {
          title: "What the audit form collects",
          body: (
            <ul>
              <li>The service you need</li>
              <li>Your business name, website and industry</li>
              <li>Your name, email, phone number and country</li>
              <li>Any notes you add</li>
            </ul>
          ),
        },
        {
          title: "How we use it",
          body: (
            <p>
              We use your answers to prepare and send your audit, and to follow
              up once. We don&apos;t add you to a newsletter or a mailing list.
            </p>
          ),
        },
        {
          title: "Who handles it",
          body: (
            <ul>
              <li>Vercel hosts this website.</li>
              <li>Resend delivers the emails sent by the form.</li>
              <li>
                WhatsApp carries your answers if the form asks you to send them
                that way, or if you message us there.
              </li>
              <li>Razorpay processes payments.</li>
            </ul>
          ),
        },
        {
          title: "Card details",
          body: (
            <p>
              Payments go through Razorpay. We never store card numbers.
            </p>
          ),
        },
        {
          title: "Questions about your information",
          body: (
            <p>
              Email or WhatsApp us using the details below.
            </p>
          ),
        },
      ]}
    />
  );
}
