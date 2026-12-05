import {
  BuyerOfferInputSchema,
  type BuyerOfferInput,
  type OfferCalculationResult,
} from "@/types/domain";

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function assertNonNegativeFinite(value: number, fieldName: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${fieldName} must be a non-negative finite number`);
  }
}

/**
 * Gross income = quantity (quintals) * price per quintal (INR).
 */
export function calculateGrossIncome(
  quantityQuintals: number,
  pricePerQuintal: number
): number {
  assertNonNegativeFinite(quantityQuintals, "quantityQuintals");
  assertNonNegativeFinite(pricePerQuintal, "pricePerQuintal");
  return roundCurrency(quantityQuintals * pricePerQuintal);
}

export interface ExpenseBreakdownInput {
  transport?: number;
  loading?: number;
  handling?: number;
  commission?: number;
  other?: number;
}

/**
 * Total expenses = transport + loading + handling + commission + other expenses.
 */
export function calculateTotalExpenses(expenses: ExpenseBreakdownInput): number {
  const transport = expenses.transport ?? 0;
  const loading = expenses.loading ?? 0;
  const handling = expenses.handling ?? 0;
  const commission = expenses.commission ?? 0;
  const other = expenses.other ?? 0;

  assertNonNegativeFinite(transport, "transport");
  assertNonNegativeFinite(loading, "loading");
  assertNonNegativeFinite(handling, "handling");
  assertNonNegativeFinite(commission, "commission");
  assertNonNegativeFinite(other, "other");

  return roundCurrency(transport + loading + handling + commission + other);
}

/**
 * Net income = gross income - total expenses.
 */
export function calculateNetIncome(
  grossIncome: number,
  totalExpenses: number
): number {
  if (!Number.isFinite(grossIncome)) {
    throw new Error("grossIncome must be a finite number");
  }
  assertNonNegativeFinite(totalExpenses, "totalExpenses");
  return roundCurrency(grossIncome - totalExpenses);
}

export interface OfferCalculationOptions {
  /** Optional monthly cost of capital (%) to evaluate delayed buyer payments */
  monthlyInterestRatePercent?: number;
}

/**
 * Deterministic calculation for a single buyer offer.
 *
 * Units:
 * - quantityQuintals: quintals (1 quintal = 100 kg)
 * - pricePerQuintal: INR / quintal
 * - weighingDeductionKgPerQuintal: kg deducted per 100 kg
 *
 * Supports partially accepted quantities via `offer.acceptedQuantityQuintals`.
 */
export function calculateSingleOffer(
  offerInput: BuyerOfferInput,
  quantityQuintals: number,
  options: OfferCalculationOptions = {}
): OfferCalculationResult {
  if (!Number.isFinite(quantityQuintals) || quantityQuintals <= 0) {
    throw new Error("quantityQuintals must be a positive finite number");
  }

  const offer = BuyerOfferInputSchema.parse(offerInput);
  const monthlyRate = options.monthlyInterestRatePercent ?? 0;
  assertNonNegativeFinite(monthlyRate, "monthlyInterestRatePercent");

  const soldQuantityQuintals =
    offer.acceptedQuantityQuintals !== undefined
      ? Math.min(quantityQuintals, offer.acceptedQuantityQuintals)
      : quantityQuintals;
  const unacceptedQuantityQuintals = Math.max(
    0,
    quantityQuintals - soldQuantityQuintals
  );

  const grossOfferValue = calculateGrossIncome(
    soldQuantityQuintals,
    offer.pricePerQuintal
  );

  const weighingLossQuintals =
    soldQuantityQuintals * (offer.weighingDeductionKgPerQuintal / 100);
  const effectiveQuantityQuintals = Math.max(
    0,
    soldQuantityQuintals - weighingLossQuintals
  );

  const payableAfterWeight = effectiveQuantityQuintals * offer.pricePerQuintal;
  const weighingDeductionAmount = grossOfferValue - payableAfterWeight;

  const moistureDeductionAmount =
    payableAfterWeight * (offer.moistureDeductionPercent / 100);
  const payableAfterQuality = payableAfterWeight - moistureDeductionAmount;

  const commissionAmount = payableAfterQuality * (offer.commissionPercent / 100);

  const handlingCost = offer.handlingCostTotal ?? 0;
  const transportAndLaborCost =
    offer.transportCostTotal + offer.loadingUnloadingCost + handlingCost;
  const otherCosts = offer.otherCostsTotal;

  const totalCashExpenses = calculateTotalExpenses({
    transport: offer.transportCostTotal,
    loading: offer.loadingUnloadingCost,
    handling: handlingCost,
    commission: commissionAmount,
    other: otherCosts,
  });

  const totalExpensesAndDeductions =
    weighingDeductionAmount + moistureDeductionAmount + totalCashExpenses;

  const netEarnings = calculateNetIncome(
    grossOfferValue,
    totalExpensesAndDeductions
  );
  const netPricePerQuintal =
    soldQuantityQuintals > 0 ? netEarnings / soldQuantityQuintals : 0;

  const estimatedPaymentDelayCost =
    monthlyRate > 0 && offer.paymentTimelineDays > 0 && netEarnings > 0
      ? netEarnings * (monthlyRate / 100) * (offer.paymentTimelineDays / 30)
      : 0;

  const timeAdjustedNetEarnings = netEarnings - estimatedPaymentDelayCost;

  return {
    offerId: offer.id,
    buyerName: offer.buyerName,
    buyerType: offer.buyerType,
    originalQuantityQuintals: roundCurrency(quantityQuintals),
    soldQuantityQuintals: roundCurrency(soldQuantityQuintals),
    unacceptedQuantityQuintals: roundCurrency(unacceptedQuantityQuintals),
    effectiveQuantityQuintals: roundCurrency(effectiveQuantityQuintals),
    pricePerQuintal: roundCurrency(offer.pricePerQuintal),
    grossOfferValue,
    weighingDeductionAmount: roundCurrency(weighingDeductionAmount),
    moistureDeductionAmount: roundCurrency(moistureDeductionAmount),
    commissionAmount: roundCurrency(commissionAmount),
    transportAndLaborCost: roundCurrency(transportAndLaborCost),
    otherCosts: roundCurrency(otherCosts),
    totalExpensesAndDeductions: roundCurrency(totalExpensesAndDeductions),
    netEarnings,
    netPricePerQuintal: roundCurrency(netPricePerQuintal),
    paymentTimelineDays: offer.paymentTimelineDays,
    estimatedPaymentDelayCost: roundCurrency(estimatedPaymentDelayCost),
    timeAdjustedNetEarnings: roundCurrency(timeAdjustedNetEarnings),
    rank: 1,
    deltaFromBest: 0,
  };
}
