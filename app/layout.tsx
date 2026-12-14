import type { Metadata, Viewport } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const BASE_URL = "https://www.1804suites.com"; // update when live

export const viewport: Viewport = {
  themeColor: "#C9A84C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "1804 Suites & Apartments — Luxury Serviced Accommodation",
    template: "%s | 1804 Suites & Apartments",
  },
  description:
    "1804 Suites & Apartments offers premium furnished suites and fully serviced apartments for executives, families, and long-stay guests. Book your stay today.",
  keywords: [
    "1804 suites",
    "1804 apartments",
    "luxury serviced apartments",
    "furnished suites Nigeria",
    "short stay apartments",
    "long stay apartments",
    "executive accommodation",
    "hotel suites",
  ],
  authors: [{ name: "1804 Suites & Apartments" }],
  creator: "1804 Suites & Apartments",
  publisher: "1804 Suites & Apartments",

  // Canonical
  alternates: {
    canonical: "/",
  },

  // Open Graph
  openGraph: {
    title: "1804 Suites & Apartments — Luxury Serviced Accommodation",
    description:
      "Premium furnished suites and fully serviced apartments for executives, families, and long-stay guests.",
    url: BASE_URL,
    siteName: "1804 Suites & Apartments",
    images: [
      {
        url: "/image_landscape.jpg",
        width: 1200,
        height: 630,
        alt: "1804 Suites & Apartments — Luxury Accommodation",
      },
    ],
    locale: "en_NG",
    type: "website",
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: "1804 Suites & Apartments",
    description:
      "Premium furnished suites and fully serviced apartments for the discerning traveller.",
    images: ["/image_landscape.jpg"],
  },

  // Favicons — all files are in /public
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/1804_sa_logo.svg",
        // @ts-ignore — color attribute is valid for mask-icon
        color: "#C9A84C",
      },
    ],
  },

  // PWA manifest
  manifest: "/site.webmanifest",

  // Robots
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body>{children}</body>
    </html>
  );
}
