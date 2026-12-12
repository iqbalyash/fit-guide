import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("comfort-colors");

export default function Page() {
  return <BrandScreen slug="comfort-colors" />;
}
