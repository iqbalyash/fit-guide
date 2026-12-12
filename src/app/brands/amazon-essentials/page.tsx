import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("amazon-essentials");

export default function Page() {
  return <BrandScreen slug="amazon-essentials" />;
}
