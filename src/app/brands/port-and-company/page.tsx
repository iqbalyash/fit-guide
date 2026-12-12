import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("port-and-company");

export default function Page() {
  return <BrandScreen slug="port-and-company" />;
}
