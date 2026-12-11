"use client";

import { BackendMaintenanceState } from "@/components/ui/BackendMaintenanceState";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <BackendMaintenanceState
      title="This Page Is Currently Under Work"
      message={
        error?.message && !error.message.includes("NEXT_")
          ? `We hit a temporary issue while loading backend content (${error.message}). Please retry or return shortly.`
          : "We are syncing live content from our backend servers. Please retry in a moment or reach out to our team."
      }
      errorCode={error?.digest ? `ERR-${error.digest.slice(0, 8)}` : "BACKEND_SYNC"}
      onRetry={reset}
    />
  );
}
