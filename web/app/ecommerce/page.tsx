import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "ecommerce",
    "E-Commerce Product Image Editing Services | One Nine",
    "Professional bulk e-commerce photo editing: pure white background, shadow creation, clipping path, ghost mannequin, and marketplace compliance."
  );
}

export default async function EcommerceServicePage() {
  return <ServicePageView slug="ecommerce" />;
}
