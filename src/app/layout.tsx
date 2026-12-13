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
    default:
      "Rahmat Suhadi — Full-stack Web Developer di Yogyakarta, Indonesia",
    template: "%s | Rahmat Suhadi",
  },
  description:
    "Portofolio Rahmat Suhadi, Full-stack Web Developer dari Yogyakarta yang berfokus pada pengembangan aplikasi web, dashboard, dan sistem digital.",
  authors: [{ name: "Rahmat Suhadi", url: siteUrl }],
  creator: "Rahmat Suhadi",
  publisher: "Rahmat Suhadi",
  keywords: [
    "Rahmat Suhadi",
    "Full-stack Web Developer Indonesia",
    "Web Developer Yogyakarta",
    "Pengembangan Aplikasi Web",
    "Pembuatan Dashboard",
    "React",
    "Next.js",
    "Nuxt.js",
    "TypeScript",
    "Yogyakarta",
    "Portofolio Web Developer",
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
    title: "Rahmat Suhadi — Full-stack Web Developer di Yogyakarta",
    description:
      "Portofolio Rahmat Suhadi, Full-stack Web Developer dari Yogyakarta yang berfokus pada aplikasi web, dashboard, dan sistem digital.",
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Rahmat Suhadi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahmat Suhadi — Full-stack Web Developer di Yogyakarta",
    description:
      "Aplikasi web, dashboard, dan sistem digital oleh Rahmat Suhadi, Full-stack Web Developer dari Yogyakarta.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${dmSerif.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <ReadingProgress />
        <SectionReveals />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-foreground"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        {children}
        <Footer profile={profile} />
      </body>
    </html>
  );
}
