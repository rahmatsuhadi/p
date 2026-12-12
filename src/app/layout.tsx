import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, DM_Serif_Display } from "next/font/google";
import { ReadingProgress } from "@/components/animations/ReadingProgress";
import { SectionReveals } from "@/components/animations/SectionReveals";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { getProfile, getSiteUrl } from "@/lib/data";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const profile = getProfile();

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rahmat Suhadi | Full-stack Developer in Yogyakarta",
    template: "%s | Rahmat Suhadi",
  },
  description:
    "Rahmat Suhadi is a Full-stack Developer in Yogyakarta focused on web applications, dashboards, business systems, and digital products.",
  authors: [{ name: "Rahmat Suhadi", url: siteUrl }],
  creator: "Rahmat Suhadi",
  publisher: "Rahmat Suhadi",
  keywords: [
    "Rahmat Suhadi",
    "Software Developer",
    "Frontend Developer",
    "Full-stack Developer",
    "React",
    "Next.js",
    "Nuxt.js",
    "TypeScript",
    "Yogyakarta",
    "Software Developer Portfolio",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rahmat Suhadi | Full-stack Developer in Yogyakarta",
    description:
      "Web applications, dashboards, business systems, and digital products by Rahmat Suhadi in Yogyakarta, Indonesia.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rahmat Suhadi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahmat Suhadi | Full-stack Developer in Yogyakarta",
    description:
      "Full-stack Developer building web applications, dashboards, business systems, and digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <ReadingProgress />
        <SectionReveals />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-foreground"
        >
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer profile={profile} />
      </body>
    </html>
  );
}
