import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Poppins } from "next/font/google";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://event-invitation-website-mu.vercel.app"),
  title: "Invitation",
  description: "Tap to open",
  keywords: [
    "wedding invitation",
    "Muhammad Mustafa",
    "Rifat Nawaz",
    "Barat",
    "Walima",
    "Malik Guesthouse Urbashi",
    "Blessings Marquee",
  ],
  openGraph: {
    title: "Invitation",
    description: "Tap to open",
    url: "https://event-invitation-website-mu.vercel.app",
    siteName: "Invitation",
    type: "website",
    images: [
      {
        url: "https://event-invitation-website-mu.vercel.app/og-invitation-box.jpg",
        secureUrl: "https://event-invitation-website-mu.vercel.app/og-invitation-box.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invitation",
    description: "Tap to open",
    images: ["https://event-invitation-website-mu.vercel.app/og-invitation-box.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${poppins.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}