function canonicalOrigin(value: string): string {
  const url = new URL(value);
  if (url.hostname.startsWith("www.")) url.hostname = url.hostname.slice(4);
  return url.origin;
}

export const siteUrl = canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL || "https://4xlsizes.com");

export const siteName = "XXXXL Sizes (4XL)";

export const ogSiteName = "XXXXL Sizes — 4XL Size Chart & Fit Finder";
