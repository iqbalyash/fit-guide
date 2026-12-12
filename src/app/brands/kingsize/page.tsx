import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("kingsize");

export default function Page() {
  return <BrandScreen slug="kingsize" />;
}
