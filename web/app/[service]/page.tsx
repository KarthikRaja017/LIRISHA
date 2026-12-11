import type { Metadata } from "next";
import { ServicePageView } from "@/components/smartphoto/ServicePageView";
import { getServiceResultBySlug } from "@/lib/api/content";
import { getDynamicServiceMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{
    service: string;
  }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: rawService } = await params;
  const cleanSlug = rawService.replace(/\.php$/, "");
  const res = await getServiceResultBySlug(cleanSlug);
  if (res.status === "error") {
    return { title: "Service Temporarily Under Work | One Nine" };
  }
  if (!res.data) {
    return { title: "Page Not Found | One Nine" };
  }
  return await getDynamicServiceMetadata(
    cleanSlug,
    `${res.data.name} | One Nine`,
    res.data.tagline || res.data.shortDesc || "Professional image editing solutions."
  );
}

export default async function CatchAllServicePage({ params }: PageProps) {
  const { service: rawService } = await params;
  const cleanSlug = rawService.replace(/\.php$/, "");
  return <ServicePageView slug={cleanSlug} />;
}
