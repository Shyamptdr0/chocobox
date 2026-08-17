import type { Metadata } from "next";
import { Outfit, Playfair_Display, Cormorant } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ChocoBox — Luxury Handmade Chocolates | Bhilad, Vapi",
  description:
    "Handcrafted with the finest ingredients. Premium chocolate bites, bars, stuffed dates & customized gift hampers from Bhilad, Vapi — Gujarat.",
  keywords: [
    "handmade chocolates",
    "luxury chocolates",
    "gift hampers",
    "chocolate bites",
    "Bhilad",
    "Vapi",
    "Gujarat",
    "ChocoBox",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
