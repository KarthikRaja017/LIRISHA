import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "photo-restoration",
    "Old Photo Restoration & Colorization | One Nine",
    "Restoration of damaged, torn, faded vintage photographs with scratch repair, tear blending, and realistic digital colorization."
  );
}

export default async function PhotoRestorationServicePage() {
  return <ServicePageView slug="photo-restoration" />;
}
