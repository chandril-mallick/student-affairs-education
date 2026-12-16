import type { Metadata, Viewport } from "next";
import "./globals.css";
import ImageReload from "@/components/ImageReload";

export const metadata: Metadata = {
  metadataBase: new URL("https://student-affairs-education.vercel.app"),
  title: "Student Affairs Education | Classes 9–12, NEET & JEE — Madhyamgram",
  description:
    "Student Affairs Education, Basunagar, Madhyamgram — Classes 9–12 (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation. Small batches, personal attention. Rated 5.0 on Google (119 reviews).",
  icons: {
    icon: "/logo-icon.svg",
    shortcut: "/logo-icon.svg",
    apple: "/logo-icon.svg",
  },
  openGraph: {
    title: "Student Affairs Education — Boards to NEET & JEE.",
    description:
      "Classes 9–12 (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation in Basunagar, Madhyamgram.",
    type: "website",
    images: [
      {
        url: "/logo-stacked.svg",
        width: 640,
        height: 520,
        alt: "Student Affairs Education logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Affairs Education — Boards to NEET & JEE.",
    description:
      "Classes 9–12 (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation in Madhyamgram.",
    images: ["/logo-stacked.svg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/hero.jpg" fetchPriority="high" />
        <link rel="preload" as="image" href="/logo.svg" fetchPriority="high" />
        <link rel="preload" as="image" href="/logo-stacked-light.svg" />
      </head>
      <body><ImageReload />{children}</body>
    </html>
  );
}
