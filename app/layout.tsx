import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const saas = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Three Wise Men | Game Theory on Base",
  description:
    "Three-player asymmetric information card game. You see their numbers; they see yours. Skill-based deduction, provably fair on Base.",
  metadataBase: new URL("https://threewisemen.cc"),
  openGraph: {
    title: "Three Wise Men",
    description: "Deduce or lose — multiplayer game theory on Base.",
    url: "https://threewisemen.cc",
    siteName: "Three Wise Men",
    locale: "en_US",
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
      <body
        className={`${saas.variable} ${display.variable} font-saas`}
      >
        {children}
      </body>
    </html>
  );
}
