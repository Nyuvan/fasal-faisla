"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  ActiveLocale,
  BuyerOfferInput,
  OfferCalculationResult,
  SavedComparison,
} from "@/types/domain";
import { getCropById } from "@/lib/content/bihar-reference";
import {
  compareBuyerOffers,
  summarizeComparison,
} from "@/lib/calculations/comparison";
import {
  loadSavedComparisons,
  persistSavedComparisons,
} from "@/lib/storage/comparisons-ls";
import { CropQuantityForm } from "./CropQuantityForm";
import { BuyerOfferForm } from "./BuyerOfferForm";
import { ComparisonResults } from "./ComparisonResults";
import { SavedComparisonsPanel } from "./SavedComparisonsPanel";

interface FarmerDashboardProps {
  locale: ActiveLocale;
}

const SAMPLE_OFFERS: BuyerOfferInput[] = [
  {
    id: "sample-pacs",
    buyerName: "PACS / MSP Center",
    buyerType: "pacs_msp",
    pricePerQuintal: 2350,
    transportCostTotal: 1500,
    loadingUnloadingCost: 500,
    handlingCostTotal: 0,
    commissionPercent: 0,
    weighingDeductionKgPerQuintal: 0,
    moistureDeductionPercent: 0,
    otherCostsTotal: 0,
    paymentTimelineDays: 3,
    sourceType: "manual_entry",
  },
  {
    id: "sample-mandi",
    buyerName: "Patna Mandi Arhatiya",
    buyerType: "mandi_arhatiya",
    pricePerQuintal: 2400,
    transportCostTotal: 2500,
    loadingUnloadingCost: 1000,
    handlingCostTotal: 300,
    commissionPercent: 2,
    weighingDeductionKgPerQuintal: 1,
    moistureDeductionPercent: 2,
    otherCostsTotal: 200,
    paymentTimelineDays: 7,
    sourceType: "manual_entry",
  },
  {
    id: "sample-trader",
    buyerName: "Local Village Trader",
    buyerType: "village_trader",
    pricePerQuintal: 2260,
    transportCostTotal: 0,
    loadingUnloadingCost: 500,
    handlingCostTotal: 0,
    commissionPercent: 0,
    weighingDeductionKgPerQuintal: 0.5,
    moistureDeductionPercent: 0,
    otherCostsTotal: 0,
    paymentTimelineDays: 0,
    sourceType: "manual_entry",
  },
];

export function FarmerDashboard({ locale }: FarmerDashboardProps) {
  const isHi = locale === "hi";

  const [cropId, setCropId] = useState("paddy");
  const [district, setDistrict] = useState("Patna");
  const [quantityInput, setQuantityInput] = useState("50");
  const [monthlyInterestInput, setMonthlyInterestInput] = useState("0");
  const [offers, setOffers] = useState<BuyerOfferInput[]>([]);
  const [editingOffer, setEditingOffer] = useState<BuyerOfferInput | null>(null);

  const [savedItems, setSavedItems] = useState<SavedComparison[]>([]);
  const [activeComparisonId, setActiveComparisonId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    const { items, error } = loadSavedComparisons();
    setSavedItems(items);
    setStorageError(error);
    setIsHydrated(true);
  }, []);

  const parsedQuantity = Number(quantityInput);
  const parsedInterest = Number(monthlyInterestInput || 0);
  const crop = getCropById(cropId);

  const { results, calculationError } = useMemo<{
    results: OfferCalculationResult[];
    calculationError: string | null;
  }>(() => {
    if (offers.length === 0) {
      return { results: [], calculationError: null };
    }
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return {
        results: [],
        calculationError: isHi
          ? "कृपया 0 से अधिक फसल मात्रा (क्विंटल) दर्ज करें।"
          : "Please enter a valid harvest quantity greater than 0 quintals.",
      };
    }
    if (!Number.isFinite(parsedInterest) || parsedInterest < 0) {
      return {
        results: [],
        calculationError: isHi
          ? "ब्याज दर 0 या उससे अधिक होनी चाहिए।"
          : "Monthly payment delay cost must be 0 or greater.",
      };
    }
    try {
      const ranked = compareBuyerOffers(offers, parsedQuantity, {
        monthlyInterestRatePercent: parsedInterest,
        rankBy: parsedInterest > 0 ? "time_adjusted" : "cash",
      });
      return { results: ranked, calculationError: null };
    } catch (err) {
      return {
        results: [],
        calculationError:
          err instanceof Error ? err.message : "Unable to calculate comparison.",
      };
    }
  }, [offers, parsedQuantity, parsedInterest, isHi]);

  const summary = useMemo(
    () => summarizeComparison(results, crop?.mspPerQuintal),
    [results, crop?.mspPerQuintal]
  );

  const handleSaveOffer = (offer: BuyerOfferInput) => {
    setOffers((prev) => {
      const exists = prev.some((o) => o.id === offer.id);
      if (exists) {
        return prev.map((o) => (o.id === offer.id ? offer : o));
      }
      return [...prev, offer];
    });
    setEditingOffer(null);
  };

  const handleDeleteOffer = (offerId: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== offerId));
    if (editingOffer?.id === offerId) {
      setEditingOffer(null);
    }
  };

  const handleLoadSample = () => {
    setCropId("paddy");
    setDistrict("Patna");
    setQuantityInput("50");
    setMonthlyInterestInput("0");
    setOffers(SAMPLE_OFFERS);
    setEditingOffer(null);
    setActiveComparisonId(null);
  };

  const handleSaveComparison = (customTitle: string) => {
    if (offers.length === 0 || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return;
    }

    const now = new Date().toISOString();
    const defaultTitle = `${crop ? crop.name[locale] : cropId} • ${parsedQuantity} qtl (${district})`;
    const title = customTitle || defaultTitle;

    let nextItems: SavedComparison[];
    if (activeComparisonId) {
      nextItems = savedItems.map((item) =>
        item.id === activeComparisonId
          ? {
              ...item,
              title: customTitle || item.title,
              updatedAt: now,
              cropId,
              district,
              quantityQuintals: parsedQuantity,
              offers,
            }
          : item
      );
    } else {
      const newEntry: SavedComparison = {
        id: `cmp-${Date.now()}`,
        version: 1,
        title,
        createdAt: now,
        updatedAt: now,
        cropId,
        district,
        quantityQuintals: parsedQuantity,
        offers,
      };
      nextItems = [newEntry, ...savedItems];
      setActiveComparisonId(newEntry.id);
    }

    const { ok, error } = persistSavedComparisons(nextItems);
    setStorageError(error);
    if (ok) {
      setSavedItems(nextItems);
    }
  };

  const handleLoadSaved = (item: SavedComparison) => {
    setCropId(item.cropId);
    setDistrict(item.district);
    setQuantityInput(String(item.quantityQuintals));
    setOffers(item.offers);
    setEditingOffer(null);
    setActiveComparisonId(item.id);
  };

  const handleDeleteSaved = (id: string) => {
    const nextItems = savedItems.filter((item) => item.id !== id);
    const { ok, error } = persistSavedComparisons(nextItems);
    setStorageError(error);
    if (ok) {
      setSavedItems(nextItems);
      if (activeComparisonId === id) {
        setActiveComparisonId(null);
      }
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <header className="border-b border-border-warm pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest">
          {isHi ? "किसान निर्णय डैशबोर्ड" : "Farmer Selling Workspace"}
        </p>
        <h1 className="font-editorial mt-1.5 text-3xl font-medium text-ink sm:text-4xl">
          {isHi ? "खरीदार भाव तुलना और शुद्ध कमाई" : "Compare Buyer Offers & Net Earnings"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          {isHi
            ? "हर खर्च और कटौती घटाकर देखें कि किस खरीदार से आपको सबसे ज़्यादा नकद कमाई होगी।"
            : "Enter your harvest quantity and buyer offers to see which buyer gives you the highest real cash in hand."}
        </p>
      </header>

      <CropQuantityForm
        locale={locale}
        cropId={cropId}
        district={district}
        quantityInput={quantityInput}
        monthlyInterestInput={monthlyInterestInput}
        onCropChange={setCropId}
        onDistrictChange={setDistrict}
        onQuantityChange={setQuantityInput}
        onMonthlyInterestChange={setMonthlyInterestInput}
        onLoadSample={handleLoadSample}
      />

      <BuyerOfferForm
        locale={locale}
        lotQuantityQuintals={Number.isFinite(parsedQuantity) ? parsedQuantity : 0}
        editingOffer={editingOffer}
        onSaveOffer={handleSaveOffer}
        onCancelEdit={() => setEditingOffer(null)}
      />

      <ComparisonResults
        locale={locale}
        offers={offers}
        results={results}
        summary={summary}
        mspPerQuintal={crop?.mspPerQuintal}
        calculationError={calculationError}
        onEditOffer={setEditingOffer}
        onDeleteOffer={handleDeleteOffer}
      />

      <SavedComparisonsPanel
        locale={locale}
        isHydrated={isHydrated}
        storageError={storageError}
        savedItems={savedItems}
        activeComparisonId={activeComparisonId}
        canSave={offers.length > 0 && Number.isFinite(parsedQuantity) && parsedQuantity > 0}
        onSaveComparison={handleSaveComparison}
        onLoadComparison={handleLoadSaved}
        onDeleteComparison={handleDeleteSaved}
      />
    </div>
  );
}
