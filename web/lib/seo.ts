import type { Metadata } from "next";
import { getPageContent, getServiceBySlug } from "./api/content";

function normalizeBrandTitle(title: string): string {
  const normalized = title
    .replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine")
    .trim();
  if (!normalized) return "One Nine";
  if (!/\bOne Nine\b/i.test(normalized)) {
    return `${normalized} | One Nine`;
  }
  return normalized;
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
  try {
    const page = await getPageContent(slug);
    const title = normalizeBrandTitle(page?.title?.trim() || defaultTitle);
    const description = (page?.metaDescription?.trim() || defaultDescription)
      .replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine");

    return {
      title,
      description,
      openGraph: {
        title,
        description,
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
      description: defaultDescription.replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine"),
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
  const cleanDefaultDesc = defaultDescription.replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine");
  try {
    const page = await getPageContent(slug);
    if (page?.title || page?.metaDescription) {
      const title = normalizeBrandTitle(page?.title?.trim() || defaultTitle);
      const description = (page?.metaDescription?.trim() || cleanDefaultDesc)
        .replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine");
      return {
        title,
        description,
        openGraph: { title, description, type: "website" },
        twitter: { card: "summary_large_image", title, description },
      };
    }
    const service = await getServiceBySlug(slug);
    const title = normalizeBrandTitle(service?.name ? `${service.name} | One Nine` : defaultTitle);
    const description = (service?.tagline || service?.shortDesc || cleanDefaultDesc)
      .replace(/\b(?:SmartPHOTOeditors|SmartPhotoEditors|Smart\s*Photo\s*Editors|LIRISHA)\b/gi, "One Nine");
    return {
      title,
      description,
      openGraph: { title, description, type: "website" },
      twitter: { card: "summary_large_image", title, description },
    };
  } catch {
    return {
      title: fallbackTitle,
      description: cleanDefaultDesc,
    };
  }
}
