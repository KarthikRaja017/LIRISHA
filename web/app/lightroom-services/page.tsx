import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "lightroom-services",
    "Batch Lightroom Raw Editing Services | One Nine",
    "High-volume RAW processing, preset application, exposure balancing, and color grading for event and commercial photographers."
  );
}

export default async function LightroomServicesServicePage() {
  return <ServicePageView slug="lightroom-services" />;
}
