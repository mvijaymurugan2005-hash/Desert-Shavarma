import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DESERT SHAWARMA | Taste of Oasis — Luxury Burgers & Authentic Shawarma",
  description:
    "DESERT SHAWARMA — Taste of Oasis. Crave the Taste. Experience the Desert. Premium gourmet chicken burgers, authentic flame-carved shawarma, artisanal fries, and irresistible bites.",
  keywords: [
    "Desert Shawarma",
    "Taste of Oasis",
    "Luxury Shawarma",
    "Gourmet Chicken Burger",
    "Loaded Fries",
    "Chicken Popcorn",
    "Premium Fast Food",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#090909] text-[#F5EBDD] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
