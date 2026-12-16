import type { MetadataRoute } from "next";
import { publicPageUrls } from "@/lib/public-urls";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publicPageUrls().map((url) => ({
    url,
    lastModified,
    changeFrequency: url === siteUrl || url.includes("/brands/") ? "weekly" : url === `${siteUrl}/how-to-measure` ? "monthly" : url === `${siteUrl}/about` ? "monthly" : "yearly",
    priority: url === siteUrl ? 1 : url.includes("/brands/") ? 0.9 : url.endsWith("/how-to-measure") ? 0.8 : url.endsWith("/about") ? 0.6 : 0.3,
  }));
}
