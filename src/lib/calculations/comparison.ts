import type { BuyerOfferInput, OfferCalculationResult } from "@/types/domain";
import {
  calculateSingleOffer,
  roundCurrency,
  type OfferCalculationOptions,
} from "./offer-math";

export interface CompareOffersOptions extends OfferCalculationOptions {
  rankBy?: "cash" | "time_adjusted";
}

export interface ComparisonSummary {
  bestOffer: OfferCalculationResult | null;
  runnerUpOffer: OfferCalculationResult | null;
  gainOverRunnerUp: number;
  bestNetPricePerQuintal: number;
  deltaVsMspPerQuintal: number | null;
}

/**
 * Evaluates and ranks multiple buyer offers deterministically.
 */
export function compareBuyerOffers(
  offers: BuyerOfferInput[],
  quantityQuintals: number,
  options: CompareOffersOptions = {}
): OfferCalculationResult[] {
  if (offers.length === 0) {
    return [];
  }

  const rankBy = options.rankBy ?? "cash";
  const calculated = offers.map((offer) =>
    calculateSingleOffer(offer, quantityQuintals, options)
  );

  const metric = (r: OfferCalculationResult) =>
    rankBy === "time_adjusted" ? r.timeAdjustedNetEarnings : r.netEarnings;

  const sorted = [...calculated].sort((a, b) => metric(b) - metric(a));
  const bestMetric = metric(sorted[0]);

  return sorted.map((result, idx) => ({
    ...result,
    rank: idx + 1,
    deltaFromBest: roundCurrency(metric(result) - bestMetric),
  }));
}

export function summarizeComparison(
  rankedResults: OfferCalculationResult[],
  mspPerQuintal?: number
): ComparisonSummary {
  if (rankedResults.length === 0) {
    return {
      bestOffer: null,
      runnerUpOffer: null,
      gainOverRunnerUp: 0,
      bestNetPricePerQuintal: 0,
      deltaVsMspPerQuintal: null,
    };
  }

  const bestOffer = rankedResults[0];
  const runnerUpOffer = rankedResults.length > 1 ? rankedResults[1] : null;
  const gainOverRunnerUp = runnerUpOffer
    ? roundCurrency(bestOffer.netEarnings - runnerUpOffer.netEarnings)
    : 0;

  const deltaVsMspPerQuintal =
    typeof mspPerQuintal === "number" && mspPerQuintal > 0
      ? roundCurrency(bestOffer.netPricePerQuintal - mspPerQuintal)
      : null;

  return {
    bestOffer,
    runnerUpOffer,
    gainOverRunnerUp,
    bestNetPricePerQuintal: bestOffer.netPricePerQuintal,
    deltaVsMspPerQuintal,
  };
}
