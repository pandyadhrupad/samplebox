const STORAGE_KEY = "samplebox:selected-skus:v1";

export function loadSelectedSkuIds(validIds: Set<string>): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is string => typeof item === "string" && validIds.has(item)
    );
  } catch {
    return [];
  }
}

export function saveSelectedSkuIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly
  }
}
