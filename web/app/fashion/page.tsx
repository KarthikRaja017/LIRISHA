import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "fashion",
    "Fashion & Apparel Photo Editing Services | One Nine",
    "Apparel ghost mannequin, wrinkle removal, symmetry alignment, and e-commerce model color matching."
  );
}

export default async function FashionServicePage() {
  return <ServicePageView slug="fashion" />;
}
