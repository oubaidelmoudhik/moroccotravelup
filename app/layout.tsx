import type React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moroccotravelup.com"),
  title:
    "Morocco Travel Up - Premium Desert Tours & Luxury Camping Experiences in Morocco",
  description:
    "Experience the magic of Morocco with Morocco Travel Up's premium desert tours, luxury camps, and authentic adventures through the Sahara. Expert guides, small groups, 24/7 support.",
  keywords:
    "Morocco Travel Up, Morocco tours, desert tours, Sahara desert, luxury camps, Marrakech to Fes, camel trekking, Morocco travel, premium desert experiences, luxury camping",
  authors: [{ name: "Morocco Travel Up" }],
  creator: "Morocco Travel Up",
  publisher: "Morocco Travel Up",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://moroccotravelup.com",
    title:
      "Morocco Travel Up - Premium Desert Tours & Luxury Camping Experiences in Morocco",
    description:
      "Experience the magic of Morocco with Morocco Travel Up's premium desert tours, luxury camps, and authentic adventures through the Sahara.",
    siteName: "Morocco Travel Up",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Morocco Travel Up Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Morocco Travel Up - Premium Desert Tours & Luxury Camping Experiences in Morocco",
    description:
      "Experience the magic of Morocco with Morocco Travel Up's premium desert tours, luxury camps, and authentic adventures through the Sahara.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://moroccotravelup.com",
    languages: {
      "en-US": "https://moroccotravelup.com/en",
      "es-ES": "https://moroccotravelup.com/es",
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
