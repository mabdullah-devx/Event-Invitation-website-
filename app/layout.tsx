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
  title: "Wedding Invitation — Muhammad Mustafa & Salma Ihsan",
  description:
    "With the blessings of Allah Almighty, you are cordially invited to the wedding celebrations of Muhammad Mustafa & Salma Ihsan. Barat on 12 December 2026 & Walima on 13 December 2026.",
  keywords: [
    "wedding invitation",
    "Muhammad Mustafa",
    "Salma Ihsan",
    "Barat",
    "Walima",
    "Malik Guesthouse Urbashi",
    "Blessings Marquee",
  ],
  openGraph: {
    title: "Wedding Invitation — Muhammad Mustafa & Salma Ihsan",
    description:
      "Barat: 12 Dec 2026 | Walima: 13 Dec 2026 · Malik Guesthouse Urbashi, Karak. Tap to open your wedding invitation.",
    url: "https://event-invitation-website-mu.vercel.app",
    siteName: "Muhammad Mustafa & Salma Ihsan Wedding",
    type: "website",
    images: [
      {
        url: "/og-wedding-card.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Wedding Invitation — Muhammad Mustafa & Salma Ihsan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Invitation — Muhammad Mustafa & Salma Ihsan",
    description:
      "Barat: 12 Dec 2026 | Walima: 13 Dec 2026 · Malik Guesthouse Urbashi, Karak. Tap to open your wedding invitation.",
    images: ["/og-wedding-card.jpg"],
  },
  robots: {
    index: false,
    follow: false,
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