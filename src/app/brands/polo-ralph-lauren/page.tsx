import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("polo-ralph-lauren");

export default function Page() {
  return <BrandScreen slug="polo-ralph-lauren" />;
}
