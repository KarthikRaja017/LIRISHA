import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "photoshop-services",
    "Custom Photoshop Retouching Services | One Nine",
    "Advanced Photoshop editing: focus stacking, pop art effects, stock photo manipulation, and raster-to-vector graphics."
  );
}

export default async function PhotoshopServicesServicePage() {
  return <ServicePageView slug="photoshop-services" />;
}
