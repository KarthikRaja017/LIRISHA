import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "image-clipping",
    "Image Clipping Path & Masking Services | One Nine",
    "Handcrafted vector clipping path, multi-path isolation, alpha channel hair masking, and automated shadow creation."
  );
}

export default async function ImageClippingServicePage() {
  return <ServicePageView slug="image-clipping" />;
}
