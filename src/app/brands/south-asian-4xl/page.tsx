import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("south-asian-4xl");

export default function Page() {
  return <BrandScreen slug="south-asian-4xl" />;
}
