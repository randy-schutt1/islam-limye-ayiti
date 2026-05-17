import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL;
  const isProduction =
    process.env.VERCEL_ENV === "production" ||
    base === "https://islam-limye-ayiti.vercel.app";

  if (!isProduction) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      sitemap: `${base}/sitemap.xml`,
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/auth", "/api"] },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
