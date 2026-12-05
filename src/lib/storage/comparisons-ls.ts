import { SavedComparisonSchema, type SavedComparison } from "@/types/domain";

const STORAGE_KEY = "fasalfaisla.saved_comparisons.v1";

export interface StorageReadResult {
  items: SavedComparison[];
  error: string | null;
}

export function loadSavedComparisons(): StorageReadResult {
  if (typeof window === "undefined") {
    return { items: [], error: null };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { items: [], error: null };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: [], error: "Saved comparisons data was reset due to invalid format." };
    }
    const validItems: SavedComparison[] = [];
    for (const entry of parsed) {
      const res = SavedComparisonSchema.safeParse(entry);
      if (res.success) {
        validItems.push(res.data);
      }
    }
    return { items: validItems, error: null };
  } catch {
    return { items: [], error: "Unable to read saved comparisons from browser storage." };
  }
}

export function persistSavedComparisons(items: SavedComparison[]): { ok: boolean; error: string | null } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Browser storage is unavailable." };
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: "Unable to save to browser storage (storage may be full or blocked)." };
  }
}
