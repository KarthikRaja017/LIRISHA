import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "jewelry",
    "Jewelry Photo Retouching Services | One Nine",
    "Macro metal polish, gemstone sparkle enhancement, diamond color correction, and shadow creation for fine jewelry sellers."
  );
}

export default async function JewelryServicePage() {
  return <ServicePageView slug="jewelry" />;
}
