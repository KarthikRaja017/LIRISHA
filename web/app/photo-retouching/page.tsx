import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "photo-retouching",
    "High-End Commercial Photo Retouching | One Nine",
    "Editorial fashion retouching, beauty color grading, and commercial magazine-quality post-production."
  );
}

export default async function PhotoRetouchingServicePage() {
  return <ServicePageView slug="photo-retouching" />;
}
