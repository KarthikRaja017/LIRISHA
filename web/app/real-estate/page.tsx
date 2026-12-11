import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "real-estate",
    "Real Estate Image Editing Services | One Nine",
    "Professional real estate photo editing services: HDR blending, sky replacement, lawn enhancement, decluttering, 360 virtual tours, and floor plans."
  );
}

export default async function RealEstateServicePage() {
  return <ServicePageView slug="real-estate" />;
}
