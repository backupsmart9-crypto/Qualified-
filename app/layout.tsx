import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qualified — Thoughtful tools for everyday work",
  description: "A collection of useful digital products, thoughtfully made by Qualified.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}