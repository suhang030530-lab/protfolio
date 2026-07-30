import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hang Su | Social Media & Content Marketing",
  description:
    "Marketing portfolio of Hang Su, featuring social media, content marketing, audience growth and marketing analytics work across China and the UK.",
  openGraph: {
    title: "Hang Su | Marketing Portfolio",
    description:
      "Social media, content marketing, audience growth and marketing analytics across China and the UK.",
    images: [
      {
        url: "/og.png",
        width: 1732,
        height: 909,
        alt: "Hang Su — Marketing Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hang Su | Marketing Portfolio",
    description:
      "Social media, content marketing, audience growth and marketing analytics across China and the UK.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
