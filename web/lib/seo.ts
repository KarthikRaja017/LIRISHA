import type { Metadata } from "next";
import { getPageContent, getServiceBySlug } from "./api/content";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.onenineimageservices.com"
).replace(/\/+$/, "");

export const SEO_KEYWORDS: string[] = [
  "Outsource Image Editing Services",
  "outsourcing photo editing services",
  "Photo Editing Services",
  "image editing services",
  "image editing company",
  "Real estate photo editing",
  "Real estate Image editing",
  "Property photo editing",
  "Real Estate HDR Blending services",
  "Sky replacement services",
  "Item Removal",
  "Digital Declutter",
  "Day to Twilight",
  "portrait retouching",
  "clipping path service",
  "Image clipping",
  "photo clipping services",
  "Background removal",
  "Background replacement services",
  "Cut out image",
  "Ecommerce photo editing",
  "Product Photo Editing",
  "360 panorama photo editor",
  "360 Virtual Staging",
  "360 Virtual Staging services",
  "Virtual Staging services",
  "Virtual Renovation",
  "Virtual Home Staging",
  "Virtual Furniture",
  "Wedding Photo Editing",
  "Wedding Image Editing",
  "Image Enhancement",
];

function normalizeBrandTitle(title: string): string {
  const normalized = title
    .replace(
      /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
      "One Nine"
    )
    .trim();
  if (!normalized) return "One Nine";
  if (!/\bOne Nine\b/i.test(normalized)) {
    return `${normalized} | One Nine`;
  }
  return normalized;
}

function buildCanonicalPath(slug: string): string {
  const clean = slug.replace(/^\/+|\/+$/g, "").replace(/\.php$/i, "");
  if (!clean || clean === "home") return "/";
  return `/${clean}`;
}

/**
 * Dynamically resolves SEO and meta tags for pages configured in Admin Studio.
 * Fetches page content (title, metaDescription) from PostgreSQL via API,
 * falling back gracefully to defaults if the API is offline.
 */
export async function getDynamicPageMetadata(
  slug: string,
  defaultTitle: string,
  defaultDescription: string
): Promise<Metadata> {
  const fallbackTitle = normalizeBrandTitle(defaultTitle);
  const canonicalPath = buildCanonicalPath(slug);
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  try {
    const page = await getPageContent(slug);
    const title = normalizeBrandTitle(page?.title?.trim() || defaultTitle);
    const description = (page?.metaDescription?.trim() || defaultDescription).replace(
      /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
      "One Nine"
    );

    return {
      title,
      description,
      keywords: SEO_KEYWORDS,
      alternates: {
        canonical: canonicalPath,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "One Nine Image Editing Services",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch {
    return {
      title: fallbackTitle,
      description: defaultDescription.replace(
        /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
        "One Nine"
      ),
      keywords: SEO_KEYWORDS,
      alternates: {
        canonical: canonicalPath,
      },
    };
  }
}

/**
 * Dynamically resolves SEO and meta tags for service pages.
 * Prioritizes custom page overrides from Admin, then service category database entity,
 * and falls back gracefully to defaults.
 */
export async function getDynamicServiceMetadata(
  slug: string,
  defaultTitle: string,
  defaultDescription: string
): Promise<Metadata> {
  const fallbackTitle = normalizeBrandTitle(defaultTitle);
  const cleanDefaultDesc = defaultDescription.replace(
    /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
    "One Nine"
  );
  const canonicalPath = buildCanonicalPath(slug);
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  try {
    const page = await getPageContent(slug);
    if (page?.title || page?.metaDescription) {
      const title = normalizeBrandTitle(page?.title?.trim() || defaultTitle);
      const description = (page?.metaDescription?.trim() || cleanDefaultDesc).replace(
        /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
        "One Nine"
      );
      return {
        title,
        description,
        keywords: SEO_KEYWORDS,
        alternates: { canonical: canonicalPath },
        openGraph: {
          title,
          description,
          url: canonicalUrl,
          siteName: "One Nine Image Editing Services",
          type: "website",
        },
        twitter: { card: "summary_large_image", title, description },
      };
    }
    const service = await getServiceBySlug(slug);
    const title = normalizeBrandTitle(service?.name ? `${service.name} | One Nine` : defaultTitle);
    const description = (service?.tagline || service?.shortDesc || cleanDefaultDesc).replace(
      /\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi,
      "One Nine"
    );
    return {
      title,
      description,
      keywords: SEO_KEYWORDS,
      alternates: { canonical: canonicalPath },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "One Nine Image Editing Services",
        type: "website",
      },
      twitter: { card: "summary_large_image", title, description },
    };
  } catch {
    return {
      title: fallbackTitle,
      description: cleanDefaultDesc,
      keywords: SEO_KEYWORDS,
      alternates: { canonical: canonicalPath },
    };
  }
}
