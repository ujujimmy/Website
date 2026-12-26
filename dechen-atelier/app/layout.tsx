import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { brand, whatsappLink, bookingMessage } from "@/content/brand";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/layout/Intro";
import { Tray } from "@/components/menu/Tray";
import { JsonLd } from "@/components/JsonLd";
import { salonLd } from "@/lib/seo";
import "./globals.css";

/** Marcellus for names and headings: a flared inscriptional face, close to the
 *  lettering on the salon's own printed menu. Figtree for everything you read. */
const display = localFont({ src: "./_f/marcellus-latin-400-normal.woff2", weight: "400", variable: "--font-marcellus", display: "swap" });
const text = localFont({ src: "./_f/figtree-latin-wght-normal.woff2", weight: "300 900", variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s — ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  keywords: [
    "hair salon Majnu ka Tilla",
    "hair extensions Delhi",
    "balayage Delhi",
    "Tibetan salon Delhi",
    "Korean head spa Delhi",
    "hair colour New Aruna Nagar",
  ],
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    url: brand.url,
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f9cfd8",
  colorScheme: "light",
};

/**
 * Marks the document as scripted before anything paints.
 *
 * Every entrance animation is defined under `.js`, so the served HTML shows all
 * of its content and this class is what opts into hiding it again. Get that the
 * wrong way round and a reader with a slow connection, a blocked bundle or no
 * JavaScript at all gets a blank page — which is the most common way an
 * animated site fails, and the least excusable.
 */
const MARK_SCRIPTED = `(function(){var c=document.documentElement.classList,s;c.add("js");try{s=sessionStorage.getItem("seen");sessionStorage.setItem("seen","1")}catch(e){}if(s||location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)c.add("no-intro");setTimeout(function(){c.add("ready")},5000)})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${text.variable}`}>
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: MARK_SCRIPTED }} />
        <Intro />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>

        <Nav />
        <main id="main">{children}</main>
        <Footer />

        <a
          className="wa-float"
          href={whatsappLink(bookingMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book on WhatsApp"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19L4 20z" strokeLinejoin="round" />
          </svg>
          WhatsApp
        </a>

        <Tray />
        <script src="/site.js" defer />
        <JsonLd data={salonLd()} />
      </body>
    </html>
  );
}
