import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kalki - Prediction Markets Trading OS",
  description: "Trade Polymarket, Limitless/Myriad, and Kalshi with one brain. Cross-platform arbitrage, momentum trading, copy trading, and market making with built-in risk management.",
  keywords: ["prediction markets", "trading", "polymarket", "kalshi", "limitless", "arbitrage", "crypto trading"],
  openGraph: {
    title: "Kalki - Prediction Markets Trading OS",
    description: "Trade Polymarket, Limitless/Myriad, and Kalshi with one brain. Cross-platform arbitrage, momentum trading, copy trading, and market making.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
