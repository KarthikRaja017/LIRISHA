import { uploadToSupabaseStorage } from "@/lib/supabase/client";

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  consentSms?: boolean;
  source: "Contact Us Page" | "Homepage Enquiry Form";
  files?: File[];
}

export interface AttachedFileInfo {
  name: string;
  sizeBytes: number;
  sizeLabel: string;
  url?: string;
}

export interface ContactSubmitResponse {
  success: boolean;
  submissionId?: string;
  message?: string;
  error?: string;
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, idx);
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

async function prepareAttachmentMetadata(files: File[]): Promise<AttachedFileInfo[]> {
  if (!files || files.length === 0) return [];

  const results = await Promise.all(
    files.map(async (file) => {
      const info: AttachedFileInfo = {
        name: file.name,
        sizeBytes: file.size,
        sizeLabel: formatBytes(file.size),
      };

      // Best-effort upload to Supabase Storage for files <= 25MB so the sheet/email
      // can include a direct download link; falls back to file metadata on failure.
      if (file.size <= 25 * 1024 * 1024) {
        try {
          const uploaded = await uploadToSupabaseStorage(file, "contact-samples");
          if (uploaded.url) {
            info.url = uploaded.url;
          }
        } catch {
          // Non-fatal: still record filename & size in the sheet
        }
      }

      return info;
    }),
  );

  return results;
}

export async function submitContactInquiry(
  payload: ContactFormPayload,
): Promise<ContactSubmitResponse> {
  const attachments = await prepareAttachmentMetadata(payload.files || []);

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      service: payload.service.trim(),
      description: payload.description.trim(),
      consentSms: payload.consentSms,
      source: payload.source,
      attachments,
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
    }),
  });

  const data = (await response.json().catch(() => ({}))) as ContactSubmitResponse;

  if (!response.ok || !data.success) {
    throw new Error(
      data.error ||
        "We could not submit your request right now. Please try again or email us directly.",
    );
  }

  return data;
}
