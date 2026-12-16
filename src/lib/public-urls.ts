import { brands } from "@/data/brands";
import { siteUrl } from "@/lib/site";

/** Canonical URLs with no trailing slash. The sitemap and IndexNow both use this list. */
export function publicPageUrls(): string[] {
  return [
    siteUrl,
    `${siteUrl}/how-to-measure`,
    `${siteUrl}/about`,
    `${siteUrl}/disclaimer`,
    `${siteUrl}/privacy-policy`,
    ...brands.map((brand) => `${siteUrl}/brands/${brand.id}`),
  ];
}
