import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import { setDaytime } from "@/lib/daytime";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://curlycake.com'),
  title: "Mona Flower",
  description: "tap the 🍑 for more 🌶️",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setDaytime }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
