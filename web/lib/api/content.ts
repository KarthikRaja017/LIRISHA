import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import {
  ServiceCategory,
  ResourceArticle,
  TestimonialItem,
  GalleryTab,
  PageContent,
  SiteSettingsMap,
  AuditLogItem,
  AuditLogListResponse,
} from "@/types/content";

export function notifyCmsUpdate(type: "services" | "pages" | "settings" | "gallery") {
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("lirisha_cms_update", { detail: { type } }));
    } catch {}
  }
}

/**
 * Service API Methods - Strictly backed by PostgreSQL backend data
 */
export async function getServices(): Promise<ServiceCategory[]> {
  try {
    const data = await apiClient.get<ServiceCategory[]>(ENDPOINTS.SERVICES.BASE);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceCategory | null> {
  try {
    const data = await apiClient.get<ServiceCategory>(ENDPOINTS.SERVICES.BY_SLUG(slug));
    return data && data.name ? data : null;
  } catch {
    return null;
  }
}

export async function saveService(service: ServiceCategory): Promise<ServiceCategory> {
  const saved = await apiClient.put<ServiceCategory>(ENDPOINTS.SERVICES.BY_SLUG(service.id), service);
  notifyCmsUpdate("services");
  return saved;
}

export async function deleteService(id: string): Promise<{ id: string }> {
  const res = await apiClient.delete<{ id: string }>(ENDPOINTS.SERVICES.BY_SLUG(id));
  notifyCmsUpdate("services");
  return res;
}

export async function reorderServices(
  items: { id: string; displayOrder: number }[]
): Promise<ServiceCategory[]> {
  const updated = await apiClient.put<ServiceCategory[]>(ENDPOINTS.SERVICES.REORDER, { items });
  notifyCmsUpdate("services");
  return Array.isArray(updated) ? updated : [];
}

/**
 * Resources API Methods (Articles, Blogs, Case Studies)
 */
export async function getResources(category?: string): Promise<ResourceArticle[]> {
  try {
    return await apiClient.get<ResourceArticle[]>(
      ENDPOINTS.RESOURCES.BASE,
      category ? { params: { category } } : undefined
    );
  } catch {
    return [];
  }
}

export async function getResourceBySlug(slug: string): Promise<ResourceArticle | null> {
  try {
    return await apiClient.get<ResourceArticle>(ENDPOINTS.RESOURCES.BY_SLUG(slug));
  } catch {
    return null;
  }
}

export async function saveResource(resource: ResourceArticle): Promise<ResourceArticle> {
  return await apiClient.put<ResourceArticle>(ENDPOINTS.RESOURCES.BY_SLUG(resource.id), resource);
}

export async function deleteResource(id: string): Promise<{ id: string }> {
  return await apiClient.delete<{ id: string }>(ENDPOINTS.RESOURCES.BY_SLUG(id));
}

/**
 * Testimonials API Method
 */
export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    return await apiClient.get<TestimonialItem[]>(ENDPOINTS.RESOURCES.TESTIMONIALS);
  } catch {
    return [];
  }
}

export async function saveTestimonial(testimonial: TestimonialItem): Promise<TestimonialItem> {
  return await apiClient.put<TestimonialItem>(
    `${ENDPOINTS.RESOURCES.TESTIMONIALS}/${testimonial.id}`,
    testimonial
  );
}

export async function deleteTestimonial(id: string): Promise<{ id: string }> {
  return await apiClient.delete<{ id: string }>(`${ENDPOINTS.RESOURCES.TESTIMONIALS}/${id}`);
}

/**
 * Gallery API Method - with graceful fallback
 */
export async function getGalleryTabs(): Promise<GalleryTab[]> {
  try {
    const tabs = await apiClient.get<GalleryTab[]>(ENDPOINTS.GALLERY.BASE);
    return tabs || [];
  } catch {
    return [];
  }
}

export async function saveGalleryTab(tab: GalleryTab): Promise<GalleryTab> {
  const saved = await apiClient.put<GalleryTab>(ENDPOINTS.GALLERY.BY_ID(tab.id), tab);
  notifyCmsUpdate("gallery");
  return saved;
}

export async function deleteGalleryTab(id: string): Promise<{ id: string }> {
  const res = await apiClient.delete<{ id: string }>(ENDPOINTS.GALLERY.BY_ID(id));
  notifyCmsUpdate("gallery");
  return res;
}

export async function reorderGalleryTabs(
  items: { id: string; displayOrder: number }[]
): Promise<GalleryTab[]> {
  const updated = await apiClient.put<GalleryTab[]>(ENDPOINTS.GALLERY.REORDER, { items });
  notifyCmsUpdate("gallery");
  return Array.isArray(updated) ? updated : [];
}

/**
 * Dynamic Pages CMS Method
 */
export async function getPages(): Promise<PageContent[]> {
  try {
    const data = await apiClient.get<PageContent[]>(ENDPOINTS.PAGES.BASE);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getPageContent(slug: string): Promise<PageContent | null> {
  try {
    const page = await apiClient.get<PageContent>(ENDPOINTS.PAGES.BY_SLUG(slug));
    return page && page.slug ? page : null;
  } catch {
    return null;
  }
}

export async function savePageContent(page: PageContent): Promise<PageContent> {
  const saved = await apiClient.put<PageContent>(ENDPOINTS.PAGES.BY_SLUG(page.slug), page);
  notifyCmsUpdate("pages");
  return saved;
}

/**
 * Site Settings & Branding API Methods
 */
export async function getSettings(): Promise<SiteSettingsMap> {
  try {
    return await apiClient.get<SiteSettingsMap>(ENDPOINTS.SETTINGS.BASE);
  } catch {
    return {};
  }
}

export async function getSetting(key: string): Promise<string> {
  try {
    const res = await apiClient.get<{ key: string; value: string }>(ENDPOINTS.SETTINGS.BY_KEY(key));
    return res.value || "";
  } catch {
    return "";
  }
}

export async function saveSettings(settings: Record<string, any>): Promise<SiteSettingsMap> {
  const saved = await apiClient.put<SiteSettingsMap>(ENDPOINTS.SETTINGS.BASE, { settings });
  notifyCmsUpdate("settings");
  return saved;
}

export async function saveSingleSetting(key: string, value: string, metadata?: any): Promise<any> {
  const saved = await apiClient.put<any>(ENDPOINTS.SETTINGS.BY_KEY(key), { value, metadata });
  notifyCmsUpdate("settings");
  return saved;
}

/**
 * Audit Logs API Methods (bdata, adata, actor, system IP address)
 */
export async function getAuditLogs(params?: {
  entity_type?: string;
  entity_id?: string;
  action?: string;
  search?: string;
  page?: number;
  page_size?: number;
}): Promise<AuditLogListResponse> {
  return await apiClient.get<AuditLogListResponse>(ENDPOINTS.LOGS.BASE, { params });
}

export async function getAuditLogById(id: number): Promise<AuditLogItem> {
  return await apiClient.get<AuditLogItem>(ENDPOINTS.LOGS.BY_ID(id));
}
