import type { Metadata } from "next";

const SITE_NAME = "Islam Limyè Ayiti";
const DEFAULT_SITE_URL = "https://islam-limye-ayiti.vercel.app";
const configuredSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL
).replace(/\/$/, "");
const isLocalSiteUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(
  configuredSiteUrl
);
export const SITE_URL =
  process.env.NODE_ENV === "production" && isLocalSiteUrl
    ? DEFAULT_SITE_URL
    : configuredSiteUrl;

export function buildMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const title = opts.title ?? { absolute: SITE_NAME };
  const description =
    opts.description ??
    "Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon.";
  const url = `${SITE_URL}${opts.path ?? ""}`;
  const image = opts.image ?? "/opengraph-image";

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: opts.title ? `${opts.title} · ${SITE_NAME}` : SITE_NAME,
      description,
      url,
      siteName: SITE_NAME,
      locale: "ht_HT",
      type: opts.type ?? "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title ? `${opts.title} · ${SITE_NAME}` : SITE_NAME,
      description,
      images: [image],
    },
  };
}

export const SITE = { name: SITE_NAME, url: SITE_URL };
