import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { RevealObserver } from "@/components/motion/reveal";
import { site } from "@/lib/site";

const brico = Bricolage_Grotesque({
  variable: "--font-brico",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

// Display face for the hero headline: a variable grotesque with a true condensed width axis.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Clean, neutral sans for large statement copy.
const statement = Inter_Tight({
  variable: "--font-statement",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Wedigiting | Digital Marketing & Creative Agency in Chennai",
    template: "%s | Wedigiting",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "digital marketing agency Chennai",
    "SEO",
    "social media marketing",
    "branding",
    "website development",
    "video production",
    "creative agency",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: "Wedigiting | We turn digital ideas into business growth",
    description: site.description,
    images: [{ url: "/images/art-crimson-folds.jpg", width: 2000, height: 1333, alt: "Orange paper folds on a dark ground" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedigiting | We turn digital ideas into business growth",
    description: site.description,
    images: ["/images/art-crimson-folds.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0c",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email.display,
  telephone: site.phone.display,
  image: `${site.url}/images/art-crimson-folds.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${brico.variable} ${archivo.variable} ${statement.variable} h-full`} suppressHydrationWarning>
      <head>
        {/* Marks script as available so entrance states may hide content until it is shown. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[70] bg-ember px-4 py-2 font-medium text-char focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
