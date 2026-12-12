import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("under-armour");

export default function Page() {
  return <BrandScreen slug="under-armour" />;
}
