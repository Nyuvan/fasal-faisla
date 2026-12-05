import { z } from "zod";

/**
 * Supported and planned locales.
 * 'bho' (Bhojpuri) is typed in the union so dictionaries and routes
 * can enable it without structural refactoring.
 */
export const LocaleSchema = z.enum(["en", "hi", "bho"]);
export type Locale = z.infer<typeof LocaleSchema>;

export const ActiveLocaleSchema = z.enum(["en", "hi"]);
export type ActiveLocale = z.infer<typeof ActiveLocaleSchema>;

/**
 * Strict provenance tag for all price and offer records.
 * Never mix official government prices, demonstration data, and manual entries.
 */
export const DataSourceTypeSchema = z.enum([
  "official_govt",
  "manual_entry",
  "demo_data",
]);
export type DataSourceType = z.infer<typeof DataSourceTypeSchema>;

export const BuyerTypeSchema = z.enum([
  "mandi_arhatiya",
  "village_trader",
  "pacs_msp",
  "fpo_mill",
  "other",
]);
export type BuyerType = z.infer<typeof BuyerTypeSchema>;

export const MarketPriceRecordSchema = z.object({
  id: z.string().min(1),
  cropId: z.string().min(1),
  cropName: z.object({
    en: z.string().min(1),
    hi: z.string().min(1),
  }),
  state: z.literal("Bihar"),
  district: z.string().min(1),
  mandiName: z.string().min(1),
  minPricePerQuintal: z.number().nonnegative(),
  maxPricePerQuintal: z.number().nonnegative(),
  modalPricePerQuintal: z.number().nonnegative(),
  mspPerQuintal: z.number().nonnegative().optional(),
  asOfDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  fetchedAt: z.string().min(1),
  sourceType: DataSourceTypeSchema,
  sourceName: z.string().min(1),
  isDemo: z.boolean(),
});
export type MarketPriceRecord = z.infer<typeof MarketPriceRecordSchema>;

export const BuyerOfferInputSchema = z.object({
  id: z.string().min(1),
  buyerName: z.string().min(1).max(100),
  buyerType: BuyerTypeSchema,
  /** Quoted price in INR per quintal (1 quintal = 100 kg) */
  pricePerQuintal: z.number().positive().max(1_000_000),
  /** Total transport cost for the entire lot in INR */
  transportCostTotal: z.number().nonnegative().max(1_000_000),
  /** Total loading + unloading (palledari) cost in INR */
  loadingUnloadingCost: z.number().nonnegative().max(1_000_000),
  /** Optional handling/bagging/weighbridge cost in INR (defaults to 0) */
  handlingCostTotal: z.number().nonnegative().max(1_000_000).optional(),
  /** Mandi/arhatiya commission percentage (0–25%) applied after weight & moisture deductions */
  commissionPercent: z.number().min(0).max(25),
  /** Weighing deduction (karda/dhalta) in kg per quintal (0–20 kg/qtl) */
  weighingDeductionKgPerQuintal: z.number().min(0).max(20),
  /** Moisture/quality deduction percentage (0–40%) applied on post-weight payable value */
  moistureDeductionPercent: z.number().min(0).max(40),
  /** Other miscellaneous costs (gunny bags, market entry, etc.) in INR */
  otherCostsTotal: z.number().nonnegative().max(1_000_000),
  /** Days until farmer receives full payment (0 = spot/same-day cash) */
  paymentTimelineDays: z.number().int().min(0).max(365),
  /** Optional partially accepted quantity in quintals (0 to lot quantity). Defaults to full lot. */
  acceptedQuantityQuintals: z.number().nonnegative().max(100_000).optional(),
  sourceType: z.literal("manual_entry"),
});
export type BuyerOfferInput = z.infer<typeof BuyerOfferInputSchema>;

export interface OfferCalculationResult {
  offerId: string;
  buyerName: string;
  buyerType: BuyerType;
  originalQuantityQuintals: number;
  /** Quantity accepted by the buyer (<= originalQuantityQuintals) */
  soldQuantityQuintals: number;
  /** Remaining unaccepted quantity in quintals (0 if full lot accepted) */
  unacceptedQuantityQuintals: number;
  effectiveQuantityQuintals: number;
  pricePerQuintal: number;
  /** Headline value before any deductions: originalQuantityQuintals * pricePerQuintal */
  grossOfferValue: number;
  /** Value deducted due to weighing loss (kg/quintal) */
  weighingDeductionAmount: number;
  /** Value deducted due to moisture/quality (%) on post-weight payable value */
  moistureDeductionAmount: number;
  /** Commission (%) on post-weight, post-moisture payable value */
  commissionAmount: number;
  /** Transport + loading/unloading in INR */
  transportAndLaborCost: number;
  /** Other misc costs in INR */
  otherCosts: number;
  /** Sum of all deductions and expenses (equals grossOfferValue - netEarnings) */
  totalExpensesAndDeductions: number;
  /** Final deterministic net cash earnings in INR */
  netEarnings: number;
  /** Effective realized price per original quintal in INR */
  netPricePerQuintal: number;
  /** Days until payment is received */
  paymentTimelineDays: number;
  /** Optional financing cost if a monthly cost-of-capital rate is applied */
  estimatedPaymentDelayCost: number;
  /** Net earnings adjusted for payment delay cost */
  timeAdjustedNetEarnings: number;
  /** 1 = highest net earnings */
  rank: number;
  /** Difference in INR compared to the top-ranked offer (<= 0) */
  deltaFromBest: number;
}

export const StorageAnalysisInputSchema = z.object({
  /** Quantity to store or sell now, in quintals */
  quantityQuintals: z.number().positive().max(100_000),
  /** Current achievable net or modal price in INR per quintal */
  currentPricePerQuintal: z.number().positive().max(1_000_000),
  /** Expected future selling price in INR per quintal */
  expectedFuturePricePerQuintal: z.number().positive().max(1_000_000),
  /** Planned storage duration in months (0.5 to 24) */
  storageMonths: z.number().min(0.5).max(24),
  /** Warehouse / cold-storage rent in INR per quintal per month */
  warehouseRentPerQuintalMonth: z.number().nonnegative().max(10_000),
  /** Expected weight shrinkage/spoilage over the storage period (%) */
  shrinkagePercent: z.number().min(0).max(50),
  /** Monthly interest / opportunity cost rate (%) on tied-up crop value */
  monthlyInterestRatePercent: z.number().min(0).max(10),
  /** Additional transport/handling cost to move into & out of storage (INR total) */
  extraTransportAndHandlingCost: z.number().nonnegative().max(1_000_000),
});
export type StorageAnalysisInput = z.infer<typeof StorageAnalysisInputSchema>;

export interface StorageCalculationResult {
  quantityQuintals: number;
  sellNowRevenue: number;
  sellableQuantityAfterShrinkage: number;
  totalWarehouseRent: number;
  financingCost: number;
  extraTransportAndHandlingCost: number;
  /** Direct cash costs: warehouseRent + financingCost + extraTransportAndHandlingCost */
  totalDirectStorageCosts: number;
  /** Implied value lost to weight shrinkage at expectedFuturePricePerQuintal */
  shrinkageLossValueAtFuturePrice: number;
  projectedGrossFutureRevenue: number;
  projectedNetFutureRevenue: number;
  /** Positive = waiting earns more; Negative = selling now is better */
  netGainOrLossFromWaiting: number;
  /** Minimum future price (INR/quintal) needed to match sellNowRevenue */
  breakEvenPricePerQuintal: number;
  /** Required % price increase over currentPricePerQuintal to break even */
  requiredPriceIncreasePercent: number;
}

export const SavedComparisonSchema = z.object({
  id: z.string().min(1),
  version: z.literal(1),
  title: z.string().min(1).max(120),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  cropId: z.string().min(1),
  district: z.string().min(1),
  quantityQuintals: z.number().positive(),
  offers: z.array(BuyerOfferInputSchema).min(1),
});
export type SavedComparison = z.infer<typeof SavedComparisonSchema>;
