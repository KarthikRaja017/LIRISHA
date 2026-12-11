import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "panorama360",
    "360 Panorama Stitching Services | One Nine",
    "Seamless multi-bracket panorama stitching, nadir tripod removal, and HDR 360 degree virtual tour post-production."
  );
}

export default async function Panorama360ServicePage() {
  return <ServicePageView slug="panorama360" />;
}
