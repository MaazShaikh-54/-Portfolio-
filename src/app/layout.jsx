import { Caveat } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

// Font is downloaded at build time and served from this site (no Google request for visitors).
const caveat = Caveat({ subsets: ["latin"], display: "swap", variable: "--font-caveat" });

// Everything search engines and social apps read about the site.
// The share image comes from src/app/opengraph-image.jsx automatically.
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seoTitle, template: `%s | ${site.fullName}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  applicationName: site.fullName,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "itnsN8a2AiybJeOY70tDcRK1dkaB8ARqxV09zygUx3U" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.fullName,
    locale: "en_IN",
    title: site.seoTitle,
    description: site.description,
    firstName: "Mohammad Maaz",
    lastName: "Shaikh",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport = {
  themeColor: "#212121",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${caveat.variable} motion-safe:scroll-smooth min-[1800px]:text-[112.5%] min-[2400px]:text-[125%]`}>
      <body className="min-h-screen overflow-x-clip bg-page text-white antialiased">{children}</body>
    </html>
  );
}
