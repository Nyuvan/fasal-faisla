"use client";

import { useState } from "react";
import { BookmarkPlus, FolderOpen, Trash2 } from "lucide-react";
import type { ActiveLocale, SavedComparison } from "@/types/domain";
import { getCropById } from "@/lib/content/bihar-reference";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SavedComparisonsPanelProps {
  locale: ActiveLocale;
  isHydrated: boolean;
  storageError: string | null;
  savedItems: SavedComparison[];
  activeComparisonId: string | null;
  canSave: boolean;
  onSaveComparison: (title: string) => void;
  onLoadComparison: (item: SavedComparison) => void;
  onDeleteComparison: (id: string) => void;
}

export function SavedComparisonsPanel({
  locale,
  isHydrated,
  storageError,
  savedItems,
  activeComparisonId,
  canSave,
  onSaveComparison,
  onLoadComparison,
  onDeleteComparison,
}: SavedComparisonsPanelProps) {
  const isHi = locale === "hi";
  const [titleInput, setTitleInput] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSaveComparison(titleInput.trim());
    setTitleInput("");
  };

  return (
    <Card>
      <CardHeader>
        <span className="text-xs font-semibold uppercase tracking-wider text-forest">
          {isHi ? "चरण 8 • ब्राउज़र में सुरक्षित" : "Step 8 • Saved Locally"}
        </span>
        <CardTitle>
          {isHi ? "सहेजी गई तुलनाएँ" : "Saved Comparisons"}
        </CardTitle>
        <CardDescription>
          {isHi
            ? "अपनी तुलना को इस डिवाइस में सेव करें, बाद में खोलें, बदलें या हटाएँ।"
            : "Save comparisons to this browser, reload them to edit, or delete old entries."}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {storageError ? (
          <div
            role="alert"
            className="rounded-md border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger"
          >
            {storageError}
          </div>
        ) : null}

        <form onSubmit={handleSave} className="flex flex-col gap-2.5 sm:flex-row">
          <Input
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            placeholder={
              isHi
                ? "तुलना का नाम (जैसे: धान 50 क्विंटल - पटना)"
                : "Comparison title (e.g., Paddy 50 qtl - Patna)"
            }
            aria-label={isHi ? "तुलना का नाम" : "Comparison title"}
          />
          <Button
            type="submit"
            variant="harvest"
            disabled={!canSave}
            className="shrink-0"
          >
            <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
            <span>
              {activeComparisonId
                ? isHi
                  ? "अपडेट / सेव करें"
                  : "Update / Save"
                : isHi
                  ? "तुलना सेव करें"
                  : "Save Comparison"}
            </span>
          </Button>
        </form>

        {!isHydrated ? (
          <div className="space-y-2 py-2" aria-busy="true">
            <div className="h-12 animate-pulse rounded-md bg-ivory-subtle" />
            <div className="h-12 animate-pulse rounded-md bg-ivory-subtle" />
          </div>
        ) : savedItems.length === 0 ? (
          <p className="rounded-md border border-dashed border-border-strong bg-ivory p-4 text-center text-xs text-ink-muted">
            {isHi
              ? "अभी कोई सहेजी गई तुलना नहीं है।"
              : "No saved comparisons yet. Add buyer offers and click Save Comparison."}
          </p>
        ) : (
          <ul className="divide-y divide-border-warm rounded-md border border-border-warm bg-ivory">
            {savedItems.map((item) => {
              const crop = getCropById(item.cropId);
              const isActive = item.id === activeComparisonId;
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {item.title}
                      {isActive ? (
                        <span className="ml-2 text-xs font-medium text-forest">
                          ({isHi ? "खुला है" : "Loaded"})
                        </span>
                      ) : null}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {crop ? crop.name[locale] : item.cropId} • {item.district} •{" "}
                      {item.quantityQuintals} qtl • {item.offers.length}{" "}
                      {isHi ? "खरीदार" : "offers"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onLoadComparison(item)}
                    >
                      <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isHi ? "खोलें / बदलें" : "Load / Edit"}</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete saved comparison ${item.title}`}
                      onClick={() => onDeleteComparison(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
