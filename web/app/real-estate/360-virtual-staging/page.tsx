import type { Metadata } from "next";
import { SubServiceDetailContent } from "@/components/smartphoto/SubServiceDetailContent";
import { SEO_KEYWORDS } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "360 Virtual Staging Services | Real Estate 360° Furniture Staging | One Nine",
  description:
    "Photorealistic 360 Virtual Staging services for real estate agents, brokerages, and 360 tour creators. Furnish vacant 360° equirectangular panoramas with designer furniture in 12–24 hours.",
  keywords: ["360 Virtual Staging", "360 Virtual Staging services", ...SEO_KEYWORDS],
  alternates: {
    canonical: "/real-estate/360-virtual-staging",
  },
};

export default function VirtualStaging360Page() {
  return (
    <SubServiceDetailContent
      categorySlug="real-estate"
      subServiceSlug="360-virtual-staging"
      title="360° Virtual Staging Services"
      tagline="Photorealistic 360 Virtual Staging & Designer Furniture Placement Inside Panoramic Tours"
      description="Transform vacant 360° equirectangular panoramas into warmly furnished, buyer-ready virtual spaces. Our 360 Virtual Staging specialists match perspective curvature, natural window lighting, and realistic surface shadows across the full spherical field of view."
      beforeSrc="/Portfolio/Real Estate/360 Virtual Staging/bedroom1.jpg"
      afterSrc="/Portfolio/Real Estate/360 Virtual Staging/bedroom1_final.jpg"
      features={[
        "True 360° spherical perspective & scale-accurate furniture placement",
        "Natural lighting, reflections, and floor shadow integration",
        "Design styles: Modern, Luxury, Scandinavian, Coastal & Farmhouse",
        "Compatible with Matterport, Kuula, CloudPano, and Zillow 3D",
        "Unlimited revisions with 12–24 hour turnaround",
      ]}
    />
  );
}
