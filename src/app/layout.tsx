import type { Metadata } from "next";
import { Amiri, DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  adjustFontFallback: false,
});

const description =
  "Find and fix Dhivehi and English spelling mistakes in Word, your browser and every app on Windows and Mac.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ??
  process.env.CF_PAGES_URL ??
  "https://liyanawa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Liyanawa",
  description,
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: "Liyanawa",
    description,
    siteName: "Liyanawa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liyanawa",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${dmSans.variable} ${inter.variable} ${amiri.variable} h-full`}
    >
      <head>
        <script>{`document.documentElement.classList.add("js")`}</script>
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
