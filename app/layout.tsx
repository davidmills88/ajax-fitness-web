import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Inter_Tight } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCta } from "@/components/MobileCta";
import { isLiveSite } from "@/lib/live";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ajaxfitnessaspen.com"),
  title: {
    default: "Ajax Fitness | Aspen",
    template: "%s | Ajax Fitness",
  },
  description: site.description,
  openGraph: {
    siteName: "Ajax Fitness",
    images: ["/images/hero.jpg"],
    locale: "en_US",
    type: "website",
  },
  robots: isLiveSite ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <JsonLd />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <Analytics />
      </body>
    </html>
  );
}
