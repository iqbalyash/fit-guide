import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("fruit-of-the-loom");

export default function Page() {
  return <BrandScreen slug="fruit-of-the-loom" />;
}
