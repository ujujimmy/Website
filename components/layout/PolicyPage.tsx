import Link from "next/link";
import { brand } from "@/content/brand";
import { business, policiesUpdated } from "@/content/policies";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export type PolicySection = { title: string; body: React.ReactNode };

/** In-text link, for use inside policy copy. */
export function PolicyLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-brand-2 underline underline-offset-4">
      {children}
    </Link>
  );
}

/**
 * Shared layout for the four policy pages. No scroll reveals: this is text
 * people search and skim, so all of it is there from the first paint.
 */
export function PolicyPage({
  title,
  sub,
  path,
  sections,
}: {
  title: string;
  sub: string;
  path: string;
  sections: PolicySection[];
}) {
  const trail = [
    { name: "Home", href: "/" },
    { name: title, href: path },
  ];

  return (
    <main>
      <PageHero eyebrow="Policies" title={title} sub={sub} breadcrumb={trail}>
        <p className="text-sm text-faint">
          Last updated{" "}
          <time dateTime={policiesUpdated.iso}>{policiesUpdated.label}</time>
        </p>
      </PageHero>

      <Section className="border-t border-line bg-ink/80 py-14 sm:py-20">
        <div className="container-page">
          {[...sections, { title: "Contact us", body: <ContactDetails /> }].map(
            (section) => (
              <div
                key={section.title}
                className="grid gap-3 border-b border-line py-8 first:pt-0 last:border-0 last:pb-0 lg:grid-cols-[1fr_2fr] lg:gap-12"
              >
                <h2 className="text-xl font-semibold leading-snug">
                  {section.title}
                </h2>
                <div className="flex max-w-2xl flex-col gap-4 text-base leading-relaxed text-muted [&_li]:pl-1 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
                  {section.body}
                </div>
              </div>
            ),
          )}
        </div>
      </Section>

      <JsonLd data={breadcrumbLd(trail)} />
    </main>
  );
}

function ContactDetails() {
  return (
    <>
      <p>
        {business.name}, run by {business.owner}
        <br />
        {business.address}
      </p>
      <p>
        Email:{" "}
        <a
          href={`mailto:${brand.contact.email}`}
          className="text-brand-2 underline underline-offset-4"
        >
          {brand.contact.email}
        </a>
        <br />
        WhatsApp:{" "}
        <a
          href={brand.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-2 underline underline-offset-4"
        >
          {brand.contact.whatsapp}
        </a>
      </p>
    </>
  );
}
