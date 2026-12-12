import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UnitProvider } from "@/context/unit-context";
import { ogSiteName, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

const description =
  "XXXXL size charts in inches and centimeters, with brand comparisons and a fit finder. Brands print the same tier as 4XL.";

const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
    },
    {
      "@type": "WebApplication",
      name: ogSiteName,
      url: siteUrl,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description,
  verification: {
    google: "wJXz9me9QoGrcT83lZqmUReAlnA47dtwkaRFaqLgFnY",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    siteName: ogSiteName,
    url: siteUrl,
    title: siteName,
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="relative flex min-h-full flex-col bg-[#0B1120] font-sans text-[#F8FAFC] antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-80 bg-[radial-gradient(ellipse_80%_45%_at_50%_-10%,rgba(99,102,241,0.16),transparent)]"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }}
        />
        <UnitProvider>
          <div className="relative z-10 flex min-h-full flex-1 flex-col">
            <Navbar />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-3 pb-8 sm:py-10">
              {children}
            </main>
            <Footer />
          </div>
        </UnitProvider>
      </body>
    </html>
  );
}
