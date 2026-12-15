import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/ui/JsonLd";
import { LogoMark } from "@/components/ui/Logo";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { SearchProvider } from "@/components/providers/SearchProvider";
import { siteConfig } from "@/data/siteConfig";
import { getPublishedProducts, toSearchItem } from "@/lib/productUtils";
import { websiteJsonLd } from "@/lib/seo";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Timothy Showroom | Digital Products, Short Courses & Practical Guides",
    template: "%s | Timothy Showroom",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  keywords: ["digital products", "short courses", "PDF guides", "e-books", "AI prompts", "AI resources", "vibe coding", "Nigeria", "Selar"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Timothy Showroom | Digital Products, Short Courses & Practical Guides",
    description: siteConfig.description,
    url: "/",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Timothy Showroom | Digital Products, Short Courses & Practical Guides",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#050505",
  colorScheme: "dark light",
};

export default function RootLayout({ children }) {
  const searchItems = getPublishedProducts().map(toSearchItem);

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh">
        <div className="intro" aria-hidden="true">
          <LogoMark className="h-16 w-16 text-fg" framed={false} strokeWidth={2.2} />
        </div>
        <ThemeProvider>
          <SearchProvider items={searchItems}>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </SearchProvider>
        </ThemeProvider>
        <JsonLd data={websiteJsonLd()} />
      </body>
    </html>
  );
}
