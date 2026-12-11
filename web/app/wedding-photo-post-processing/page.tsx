import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getDynamicServiceMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicServiceMetadata(
    "wedding-photo-post-processing",
    "Wedding Photo Post Processing Services | One Nine",
    "High-volume wedding photo editing, RAW culling, custom Lightroom preset matching, tone curve harmonization, and hero portrait retouching with guaranteed fast turnaround."
  );
}

export default async function WeddingPostProcessingPage() {
  return <ServicePageView slug="wedding-photo-post-processing" fallbackSlug="wedding" />;
}
