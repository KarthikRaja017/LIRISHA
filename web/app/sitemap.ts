import type { MetadataRoute } from "next";
import { getServices } from "@/lib/api/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const STATIC_PUBLIC_PATHS: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.95, changeFrequency: "weekly" },
  { path: "/real-estate", priority: 0.95, changeFrequency: "weekly" },
  { path: "/real-estate/360-virtual-staging", priority: 0.9, changeFrequency: "weekly" },
  { path: "/real-estate/360-virtual-tours", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/hdr-blending-corrections", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/sky-replacement", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/image-enhancement", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/perspective-correction", priority: 0.8, changeFrequency: "monthly" },
  { path: "/real-estate/photo-corrections", priority: 0.8, changeFrequency: "monthly" },
  { path: "/real-estate/drone-image-editing", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/floor-plans", priority: 0.85, changeFrequency: "weekly" },
  { path: "/real-estate/floor-plan-conversions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ecommerce", priority: 0.9, changeFrequency: "weekly" },
  { path: "/image-clipping", priority: 0.9, changeFrequency: "weekly" },
  { path: "/image-clipping/clipping-path-services", priority: 0.85, changeFrequency: "monthly" },
  { path: "/image-clipping/product-image-clipping", priority: 0.85, changeFrequency: "monthly" },
  { path: "/image-clipping/hair-masking", priority: 0.8, changeFrequency: "monthly" },
  { path: "/image-clipping/conversions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/image-clipping/tracing-image", priority: 0.8, changeFrequency: "monthly" },
  { path: "/image-clipping/image-clipping-for-design-agency", priority: 0.8, changeFrequency: "monthly" },
  { path: "/image-manipulation/car-image-clipping", priority: 0.8, changeFrequency: "monthly" },
  { path: "/image-manipulation/ecommerce-image-editing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait", priority: 0.9, changeFrequency: "weekly" },
  { path: "/portrait/skin-retouching", priority: 0.85, changeFrequency: "monthly" },
  { path: "/portrait/high-end-retouching", priority: 0.85, changeFrequency: "monthly" },
  { path: "/portrait/wedding-photo-editing", priority: 0.85, changeFrequency: "monthly" },
  { path: "/portrait/airbrushing-services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait/color-corrections", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait/exposure-corrections", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait/natural-shadow", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait/photo-montage", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portrait/remove-backgrounds", priority: 0.85, changeFrequency: "monthly" },
  { path: "/portrait-editing-services", priority: 0.85, changeFrequency: "monthly" },
  { path: "/wedding-photo-post-processing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/fashion", priority: 0.85, changeFrequency: "weekly" },
  { path: "/fashion/ghost-mannequin-photo-editing", priority: 0.85, changeFrequency: "monthly" },
  { path: "/jewelry", priority: 0.85, changeFrequency: "weekly" },
  { path: "/lightroom-services", priority: 0.85, changeFrequency: "weekly" },
  { path: "/panorama360", priority: 0.85, changeFrequency: "weekly" },
  { path: "/photo-restoration", priority: 0.85, changeFrequency: "weekly" },
  { path: "/photo-retouching", priority: 0.85, changeFrequency: "weekly" },
  { path: "/photoshop-services", priority: 0.85, changeFrequency: "weekly" },
  { path: "/photoshop-services/focus-stacking", priority: 0.8, changeFrequency: "monthly" },
  { path: "/photoshop-services/image-cloning", priority: 0.8, changeFrequency: "monthly" },
  { path: "/photoshop-services/pop-art", priority: 0.75, changeFrequency: "monthly" },
  { path: "/photoshop-services/special-effects", priority: 0.75, changeFrequency: "monthly" },
  { path: "/photoshop-services/stock-photo-editing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/photoshop-services/vector-graphics", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sample-images", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.85, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.9, changeFrequency: "monthly" },
  { path: "/quality", priority: 0.8, changeFrequency: "monthly" },
  { path: "/security", priority: 0.8, changeFrequency: "monthly" },
  { path: "/turnaround-time", priority: 0.8, changeFrequency: "monthly" },
  { path: "/benefits", priority: 0.75, changeFrequency: "monthly" },
  { path: "/247-coverage", priority: 0.75, changeFrequency: "monthly" },
  { path: "/compliant-software", priority: 0.7, changeFrequency: "monthly" },
  { path: "/adobe-specialized-artists", priority: 0.7, changeFrequency: "monthly" },
  { path: "/glossary", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.5, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (
    rawPath: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  ) => {
    const cleanPath =
      rawPath === "/" ? "/" : `/${rawPath.replace(/^\/+|\/+$/g, "").replace(/\.php$/i, "")}`;
    if (seen.has(cleanPath)) return;
    seen.add(cleanPath);
    entries.push({
      url: `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`,
      lastModified: now,
      changeFrequency,
      priority,
    });
  };

  STATIC_PUBLIC_PATHS.forEach((item) => addEntry(item.path, item.priority, item.changeFrequency));

  try {
    const services = await getServices();
    if (Array.isArray(services)) {
      for (const srv of services) {
        const basePath = srv.slug?.startsWith("/") ? srv.slug : `/${srv.slug || srv.id}`;
        addEntry(basePath, 0.9, "weekly");
        if (Array.isArray(srv.subServices)) {
          for (const sub of srv.subServices) {
            if (typeof sub === "object" && sub) {
              const subLink = sub.link
                ? sub.link.replace(/\.php$/i, "")
                : sub.id
                ? `${basePath}/${sub.id}`
                : "";
              if (subLink) {
                addEntry(subLink, 0.8, "monthly");
              }
            }
          }
        }
      }
    }
  } catch {
    // Static routes above are always included even if API is unavailable
  }

  return entries;
}
