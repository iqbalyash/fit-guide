import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("woman-within");

export default function Page() {
  return <BrandScreen slug="woman-within" />;
}
