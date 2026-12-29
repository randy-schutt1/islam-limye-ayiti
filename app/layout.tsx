import type { Metadata } from "next";
import { Amiri_Quran, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

// Only downloaded on pages that show Arabic.
const amiriQuran = Amiri_Quran({
  variable: "--font-arabic",
  weight: "400",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Islam Limyè Ayiti",
    template: "%s · Islam Limyè Ayiti",
  },
  description:
    "Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon.",
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ht"
      className={`${inter.variable} ${jakarta.variable} ${amiriQuran.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-white text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-royal focus:px-4 focus:py-2 focus:text-white"
        >
          Ale dirèkteman nan kontni an
        </a>
        {children}
      </body>
    </html>
  );
}
