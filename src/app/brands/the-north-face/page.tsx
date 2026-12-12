import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("the-north-face");

export default function Page() {
  return <BrandScreen slug="the-north-face" />;
}
