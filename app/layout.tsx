import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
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
      translate="no"
      className={`${inter.variable} ${jakarta.variable} notranslate h-full antialiased`}
    >
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-white text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-royal focus:px-4 focus:py-2 focus:text-white"
        >
          Ale dirèkteman nan kontni an
        </a>
        {children}
        <Link
          href="/konekte"
          aria-label="Admin"
          tabIndex={-1}
          className="fixed bottom-1 right-1 z-50 h-4 w-4 rounded-full opacity-0"
        />
      </body>
    </html>
  );
}
