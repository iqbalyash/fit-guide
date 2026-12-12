import type { Metadata } from "next";
import { BrandScreen, brandMetadata } from "@/components/brand-screen";

export const metadata: Metadata = brandMetadata("plussize-pk");

export default function Page() {
  return <BrandScreen slug="plussize-pk" />;
}
