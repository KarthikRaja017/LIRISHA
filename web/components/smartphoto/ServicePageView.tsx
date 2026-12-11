import React from "react";
import { notFound } from "next/navigation";
import { ServiceDetailContent } from "@/components/smartphoto/ServiceDetailContent";
import { BackendMaintenanceState } from "@/components/ui/BackendMaintenanceState";
import { getServiceResultBySlug } from "@/lib/api/content";

export async function ServicePageView({
  slug,
  fallbackSlug,
}: {
  slug: string;
  fallbackSlug?: string;
}) {
  const res = await getServiceResultBySlug(slug);
  if (res.status === "ok" && res.data) {
    return <ServiceDetailContent service={res.data} />;
  }

  if (fallbackSlug) {
    const fallbackRes = await getServiceResultBySlug(fallbackSlug);
    if (fallbackRes.status === "ok" && fallbackRes.data) {
      return <ServiceDetailContent service={fallbackRes.data} />;
    }
    if (fallbackRes.status === "error") {
      return (
        <BackendMaintenanceState
          title="Service Content Is Currently Under Work"
          message="We could not retrieve live service details from our backend servers right now. Please retry in a moment or contact our studio team."
          errorCode="BACKEND_UNAVAILABLE"
        />
      );
    }
  }

  if (res.status === "error") {
    return (
      <BackendMaintenanceState
        title="Service Content Is Currently Under Work"
        message="We could not retrieve live service details from our backend servers right now. Please retry in a moment or contact our studio team."
        errorCode="BACKEND_UNAVAILABLE"
      />
    );
  }

  notFound();
}
