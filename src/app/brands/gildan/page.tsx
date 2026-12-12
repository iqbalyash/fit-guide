import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("gildan");

export default function Page() {
  return <BrandScreen slug="gildan" />;
}
