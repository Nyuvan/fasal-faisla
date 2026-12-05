import {
  StorageAnalysisInputSchema,
  type StorageAnalysisInput,
  type StorageCalculationResult,
} from "@/types/domain";
import { roundCurrency } from "./offer-math";

/**
 * Deterministic storage vs. sell-now financial calculator.
 *
 * Units:
 * - quantityQuintals: quintals
 * - prices: INR / quintal
 * - storageMonths: months
 *
 * Accounts transparently for:
 * - Warehouse / cold-storage rent (on initial stored quantity)
 * - Weight shrinkage / spoilage (%) over the storage period
 * - Opportunity / credit interest cost (%) on tied-up sell-now revenue
 * - Extra transport & handling to move into and out of storage
 */
export function calculateStorageAnalysis(
  rawInput: StorageAnalysisInput
): StorageCalculationResult {
  const input = StorageAnalysisInputSchema.parse(rawInput);

  const sellNowRevenue = input.quantityQuintals * input.currentPricePerQuintal;

  const shrinkageFactor = 1 - input.shrinkagePercent / 100;
  const sellableQuantityAfterShrinkage = Math.max(
    0,
    input.quantityQuintals * shrinkageFactor
  );

  const totalWarehouseRent =
    input.quantityQuintals *
    input.warehouseRentPerQuintalMonth *
    input.storageMonths;

  const financingCost =
    sellNowRevenue *
    (input.monthlyInterestRatePercent / 100) *
    input.storageMonths;

  const totalDirectStorageCosts =
    totalWarehouseRent + financingCost + input.extraTransportAndHandlingCost;

  const projectedGrossFutureRevenue =
    sellableQuantityAfterShrinkage * input.expectedFuturePricePerQuintal;

  const shrinkageLossValueAtFuturePrice =
    (input.quantityQuintals - sellableQuantityAfterShrinkage) *
    input.expectedFuturePricePerQuintal;

  const projectedNetFutureRevenue =
    projectedGrossFutureRevenue - totalDirectStorageCosts;

  const netGainOrLossFromWaiting = projectedNetFutureRevenue - sellNowRevenue;

  const breakEvenPricePerQuintal =
    sellableQuantityAfterShrinkage > 0
      ? (sellNowRevenue + totalDirectStorageCosts) /
        sellableQuantityAfterShrinkage
      : Number.POSITIVE_INFINITY;

  const requiredPriceIncreasePercent = Number.isFinite(breakEvenPricePerQuintal)
    ? ((breakEvenPricePerQuintal - input.currentPricePerQuintal) /
        input.currentPricePerQuintal) *
      100
    : Number.POSITIVE_INFINITY;

  return {
    quantityQuintals: roundCurrency(input.quantityQuintals),
    sellNowRevenue: roundCurrency(sellNowRevenue),
    sellableQuantityAfterShrinkage: roundCurrency(
      sellableQuantityAfterShrinkage
    ),
    totalWarehouseRent: roundCurrency(totalWarehouseRent),
    financingCost: roundCurrency(financingCost),
    extraTransportAndHandlingCost: roundCurrency(
      input.extraTransportAndHandlingCost
    ),
    totalDirectStorageCosts: roundCurrency(totalDirectStorageCosts),
    shrinkageLossValueAtFuturePrice: roundCurrency(
      shrinkageLossValueAtFuturePrice
    ),
    projectedGrossFutureRevenue: roundCurrency(projectedGrossFutureRevenue),
    projectedNetFutureRevenue: roundCurrency(projectedNetFutureRevenue),
    netGainOrLossFromWaiting: roundCurrency(netGainOrLossFromWaiting),
    breakEvenPricePerQuintal: Number.isFinite(breakEvenPricePerQuintal)
      ? roundCurrency(breakEvenPricePerQuintal)
      : Number.POSITIVE_INFINITY,
    requiredPriceIncreasePercent: Number.isFinite(requiredPriceIncreasePercent)
      ? roundCurrency(requiredPriceIncreasePercent)
      : Number.POSITIVE_INFINITY,
  };
}
