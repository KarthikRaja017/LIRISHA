import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "portrait",
    "Portrait Photo Retouching Services | One Nine",
    "High-end skin retouching, airbrushing, corporate headshot grooming, and wedding photo editing with natural texture retention."
  );
}

export default async function PortraitServicePage() {
  return <ServicePageView slug="portrait" />;
}
