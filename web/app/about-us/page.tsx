import type { Metadata } from "next";
import { AboutUsContent } from "@/components/smartphoto/AboutUsContent";
import { getPageContent } from "@/lib/api/content";
import { getDynamicPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getDynamicPageMetadata(
    "about-us",
    "About Us | One Nine",
    "One Nine provides value-focused, quality services from a team of skilled Adobe experts who sets the benchmark for image editing solutions"
  );
}

export default async function AboutUsPage() {
  const initialPage = await getPageContent("about-us");
  return <AboutUsContent initialPage={initialPage} />;
}
