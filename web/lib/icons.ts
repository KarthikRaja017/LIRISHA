/**
 * Maps legacy or Font Awesome Pro icon class names to guaranteed
 * Font Awesome 6.5.1 Free equivalents so icons never render blank.
 */
const PRO_TO_FREE_ICON_MAP: Record<string, string> = {
  "fa-sparkles": "fa-wand-magic-sparkles",
  "fa-shield-check": "fa-shield-halved",
  "fa-grid-2": "fa-grip",
  "fa-arrow-up-right": "fa-arrow-right",
  "fa-folder-arrow-down": "fa-folder-open",
  "fa-badge-check": "fa-certificate",
  "fa-bolt-lightning": "fa-bolt",
};

export function normalizeFaIcon(
  iconClass?: string | null,
  fallback = "fa-solid fa-circle-check"
): string {
  const raw = (iconClass || "").trim();
  if (!raw) return fallback;

  let normalized = raw;
  for (const [proClass, freeClass] of Object.entries(PRO_TO_FREE_ICON_MAP)) {
    const regex = new RegExp(`\\b${proClass}\\b`, "g");
    normalized = normalized.replace(regex, freeClass);
  }

  // Ensure a weight/style prefix exists if only fa-<name> was saved
  if (
    !normalized.includes("fa-solid") &&
    !normalized.includes("fa-regular") &&
    !normalized.includes("fa-brands") &&
    !normalized.includes("fas ") &&
    !normalized.includes("far ") &&
    !normalized.includes("fab ")
  ) {
    normalized = `fa-solid ${normalized}`;
  }

  return normalized;
}
