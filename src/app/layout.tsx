import type { Metadata } from "next";
import { Amiri, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  adjustFontFallback: false,
});

const description = "An intuitive Dhivehi text editor";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ??
  process.env.CF_PAGES_URL ??
  "http://localhost:3000";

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
      className={`${dmSans.variable} ${amiri.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
