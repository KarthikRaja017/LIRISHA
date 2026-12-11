import { NextRequest, NextResponse } from "next/server";

interface AttachmentInput {
  name?: string;
  sizeBytes?: number;
  sizeLabel?: string;
  url?: string;
}

interface IncomingBody {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
  consentSms?: boolean;
  source?: string;
  attachments?: AttachmentInput[];
  pageUrl?: string;
}

function generateSubmissionId(): string {
  const now = new Date();
  const datePart = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  const randPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `INQ-${datePart}-${randPart}`;
}

function formatAttachmentsText(attachments?: AttachmentInput[]): string {
  if (!Array.isArray(attachments) || attachments.length === 0) {
    return "None";
  }

  return attachments
    .map((item) => {
      const name = String(item?.name || "Unnamed file").trim();
      const size = item?.sizeLabel ? ` (${item.sizeLabel})` : "";
      const url = item?.url ? ` - ${item.url}` : "";
      return `${name}${size}${url}`;
    })
    .join(" | ");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as IncomingBody | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 },
      );
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || "General Enquiry").trim();
    const description = String(body.description || "").trim();
    const source = String(body.source || "Contact Us Page").trim();
    const pageUrl = String(body.pageUrl || "").trim();

    if (!fullName) {
      return NextResponse.json(
        { success: false, error: "Full Name is required." },
        { status: 400 },
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid Work Email is required." },
        { status: 400 },
      );
    }

    if (!phone) {
      return NextResponse.json(
        { success: false, error: "Phone Number is required." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      console.error(
        "[api/contact] GOOGLE_SHEET_WEBHOOK_URL is not configured in environment variables.",
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Form storage is not configured yet. Please set GOOGLE_SHEET_WEBHOOK_URL in the server environment.",
        },
        { status: 503 },
      );
    }

    const submissionId = generateSubmissionId();
    const submittedAt = new Date().toISOString();
    const attachmentsText = formatAttachmentsText(body.attachments);
    const consentValue =
      typeof body.consentSms === "boolean"
        ? body.consentSms
          ? "Yes"
          : "No"
        : "Not Applicable";

    const sheetPayload = {
      secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET?.trim() || "",
      submissionId,
      submittedAt,
      source,
      fullName,
      email,
      phone,
      service,
      description: description || "(No additional project instructions provided)",
      attachments: attachmentsText,
      consentSms: consentValue,
      pageUrl,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    let gsResponse: Response;
    try {
      gsResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sheetPayload),
        redirect: "follow",
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const rawText = await gsResponse.text();
    let parsed: { ok?: boolean; error?: string; message?: string } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!gsResponse.ok || !parsed || parsed.ok !== true) {
      console.error("[api/contact] Google Apps Script error:", {
        status: gsResponse.status,
        bodyPreview: rawText.slice(0, 400),
      });
      return NextResponse.json(
        {
          success: false,
          error:
            parsed?.error ||
            "Failed to save inquiry to the sheet. Please verify the Google Apps Script deployment.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      submissionId,
      message: "Inquiry saved to Google Sheet and owner notification sent.",
    });
  } catch (error) {
    console.error("[api/contact] Unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process your submission right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
