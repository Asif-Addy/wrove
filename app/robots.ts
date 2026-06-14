import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/settings", "/submit-proof"],
    },
    sitemap: "https://wrove.dev/sitemap.xml",
  };
}
