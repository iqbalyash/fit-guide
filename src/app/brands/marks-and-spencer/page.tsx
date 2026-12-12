import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("marks-and-spencer");

export default function Page() {
  return <BrandScreen slug="marks-and-spencer" />;
}
