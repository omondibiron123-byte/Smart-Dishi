import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Dishi — Bridging the Food Gap Through Technology & Dignity",
  description:
    "Smart Dishi is a non-profit organization bridging the gap between the poor and the rich in food supply through technology, serialized pickup cards, and community empowerment. Based in Korogocho, Kenya.",
  keywords:
    "food security, non-profit, Kenya, Korogocho, food donation, community empowerment, education, vocational training",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
