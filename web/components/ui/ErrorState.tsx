import React from "react";
import { BackendMaintenanceState } from "./BackendMaintenanceState";

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "This Section Is Currently Under Work",
  message = "We could not load live data from the backend right now. Please retry in a moment or contact our team.",
  onRetry,
}) => {
  return (
    <BackendMaintenanceState
      compact
      title={title}
      message={message}
      onRetry={onRetry}
    />
  );
};
