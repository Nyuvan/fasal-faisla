import { describe, expect, it } from "vitest";
import {
  calculateGrossIncome,
  calculateNetIncome,
  calculateSingleOffer,
  calculateTotalExpenses,
} from "./offer-math";
import { compareBuyerOffers, summarizeComparison } from "./comparison";
import { calculateStorageAnalysis } from "./storage-math";
import type { BuyerOfferInput } from "@/types/domain";

const baseOffer: BuyerOfferInput = {
  id: "offer-1",
  buyerName: "Patna Mandi Arhatiya",
  buyerType: "mandi_arhatiya",
  pricePerQuintal: 2400,
  transportCostTotal: 2500,
  loadingUnloadingCost: 1000,
  commissionPercent: 2,
  weighingDeductionKgPerQuintal: 1, // 1 kg/qtl = 1%
  moistureDeductionPercent: 2,
  otherCostsTotal: 500,
  paymentTimelineDays: 7,
  sourceType: "manual_entry",
};

describe("calculateSingleOffer", () => {
  it("computes deterministic deductions without double-counting", () => {
    // 50 quintals * 2400 = 120,000 gross
    // Weighing loss: 50 * (1/100) = 0.5 qtl -> effective = 49.5 qtl
    // Payable after weight = 49.5 * 2400 = 118,800 (weighing deduction = 1,200)
    // Moisture (2% on 118,800) = 2,376 -> payable after quality = 116,424
    // Commission (2% on 116,424) = 2,328.48
    // Transport + Labor = 3,500; Other = 500
    // Total deductions = 1200 + 2376 + 2328.48 + 3500 + 500 = 9,904.48
    // Net earnings = 120,000 - 9,904.48 = 110,095.52
    const result = calculateSingleOffer(baseOffer, 50);

    expect(result.grossOfferValue).toBe(120000);
    expect(result.effectiveQuantityQuintals).toBe(49.5);
    expect(result.weighingDeductionAmount).toBe(1200);
    expect(result.moistureDeductionAmount).toBe(2376);
    expect(result.commissionAmount).toBe(2328.48);
    expect(result.transportAndLaborCost).toBe(3500);
    expect(result.totalExpensesAndDeductions).toBe(9904.48);
    expect(result.netEarnings).toBe(110095.52);
    expect(result.netPricePerQuintal).toBe(2201.91);
    expect(result.estimatedPaymentDelayCost).toBe(0);
    expect(result.timeAdjustedNetEarnings).toBe(110095.52);
  });

  it("accounts for payment delay opportunity cost when interest rate is provided", () => {
    const delayedOffer: BuyerOfferInput = {
      ...baseOffer,
      paymentTimelineDays: 30,
    };
    const result = calculateSingleOffer(delayedOffer, 50, {
      monthlyInterestRatePercent: 1.5,
    });

    // 1.5% of 110,095.52 for 30/30 days = 1651.4328 -> 1651.43
    expect(result.estimatedPaymentDelayCost).toBe(1651.43);
    expect(result.timeAdjustedNetEarnings).toBe(108444.09);
  });

  it("rejects non-positive quantity", () => {
    expect(() => calculateSingleOffer(baseOffer, 0)).toThrow();
    expect(() => calculateSingleOffer(baseOffer, -5)).toThrow();
  });
});

describe("compareBuyerOffers", () => {
  it("ranks offers by net earnings even when headline price is lower", () => {
    const highHeadlineOffer: BuyerOfferInput = {
      ...baseOffer,
      id: "high-headline",
      buyerName: "Far Mandi High Rate",
      pricePerQuintal: 2500,
      transportCostTotal: 12000,
      commissionPercent: 3,
      weighingDeductionKgPerQuintal: 2,
      moistureDeductionPercent: 3,
    };

    const cleanLocalOffer: BuyerOfferInput = {
      id: "clean-local",
      buyerName: "PACS / MSP Center",
      buyerType: "pacs_msp",
      pricePerQuintal: 2350,
      transportCostTotal: 1500,
      loadingUnloadingCost: 500,
      commissionPercent: 0,
      weighingDeductionKgPerQuintal: 0,
      moistureDeductionPercent: 0,
      otherCostsTotal: 0,
      paymentTimelineDays: 3,
      sourceType: "manual_entry",
    };

    const ranked = compareBuyerOffers([highHeadlineOffer, cleanLocalOffer], 50);
    expect(ranked[0].offerId).toBe("clean-local");
    expect(ranked[0].rank).toBe(1);
    expect(ranked[0].deltaFromBest).toBe(0);
    expect(ranked[1].offerId).toBe("high-headline");
    expect(ranked[1].rank).toBe(2);
    expect(ranked[1].deltaFromBest).toBeLessThan(0);

    const summary = summarizeComparison(ranked, 2300);
    expect(summary.bestOffer?.offerId).toBe("clean-local");
    expect(summary.gainOverRunnerUp).toBeGreaterThan(0);
    expect(summary.deltaVsMspPerQuintal).toBe(10); // 2310 - 2300
  });
});

describe("calculateStorageAnalysis", () => {
  it("calculates break-even price, shrinkage, rent, and financing cost", () => {
    const result = calculateStorageAnalysis({
      quantityQuintals: 100,
      currentPricePerQuintal: 2000,
      expectedFuturePricePerQuintal: 2350,
      storageMonths: 3,
      warehouseRentPerQuintalMonth: 25,
      shrinkagePercent: 2,
      monthlyInterestRatePercent: 1,
      extraTransportAndHandlingCost: 2000,
    });

    // Sell now = 200,000
    // Sellable qty = 98 qtl
    // Rent = 100 * 25 * 3 = 7,500
    // Financing = 200,000 * 0.01 * 3 = 6,000
    // Direct costs = 7500 + 6000 + 2000 = 15,500
    // Future gross = 98 * 2350 = 230,300
    // Future net = 230,300 - 15,500 = 214,800
    // Net gain = +14,800
    // Break-even price = (200,000 + 15,500) / 98 = 2198.98
    expect(result.sellNowRevenue).toBe(200000);
    expect(result.sellableQuantityAfterShrinkage).toBe(98);
    expect(result.totalWarehouseRent).toBe(7500);
    expect(result.financingCost).toBe(6000);
    expect(result.totalDirectStorageCosts).toBe(15500);
    expect(result.projectedGrossFutureRevenue).toBe(230300);
    expect(result.projectedNetFutureRevenue).toBe(214800);
    expect(result.netGainOrLossFromWaiting).toBe(14800);
    expect(result.breakEvenPricePerQuintal).toBe(2198.98);
    expect(result.requiredPriceIncreasePercent).toBe(9.95);
  });
});

describe("core gross, expense, net, and partial-quantity helpers", () => {
  it("computes gross income, total expenses (including handling), and net income", () => {
    const gross = calculateGrossIncome(40, 2250);
    const expenses = calculateTotalExpenses({
      transport: 2000,
      loading: 800,
      handling: 400,
      commission: 1800,
      other: 250,
    });
    const net = calculateNetIncome(gross, expenses);

    expect(gross).toBe(90000);
    expect(expenses).toBe(5250);
    expect(net).toBe(84750);
  });

  it("handles zero values and rejects invalid inputs", () => {
    expect(calculateGrossIncome(0, 2400)).toBe(0);
    expect(calculateTotalExpenses({})).toBe(0);
    expect(calculateNetIncome(0, 0)).toBe(0);

    expect(() => calculateGrossIncome(-1, 2400)).toThrow();
    expect(() => calculateGrossIncome(Number.NaN, 2400)).toThrow();
    expect(() => calculateTotalExpenses({ handling: -10 })).toThrow();
    expect(() => calculateNetIncome(Number.POSITIVE_INFINITY, 100)).toThrow();
    expect(compareBuyerOffers([], 50)).toEqual([]);
  });

  it("handles partially accepted quantities and zero accepted quantity", () => {
    const partialOffer: BuyerOfferInput = {
      ...baseOffer,
      id: "partial-pacs",
      buyerName: "Quota-Limited PACS",
      buyerType: "pacs_msp",
      pricePerQuintal: 2500,
      transportCostTotal: 1500,
      loadingUnloadingCost: 500,
      handlingCostTotal: 300,
      commissionPercent: 0,
      weighingDeductionKgPerQuintal: 0,
      moistureDeductionPercent: 0,
      otherCostsTotal: 0,
      acceptedQuantityQuintals: 30,
    };

    const partialResult = calculateSingleOffer(partialOffer, 50);
    expect(partialResult.originalQuantityQuintals).toBe(50);
    expect(partialResult.soldQuantityQuintals).toBe(30);
    expect(partialResult.unacceptedQuantityQuintals).toBe(20);
    expect(partialResult.grossOfferValue).toBe(75000); // 30 * 2500
    expect(partialResult.transportAndLaborCost).toBe(2300); // 1500 + 500 + 300
    expect(partialResult.netEarnings).toBe(72700);

    const rejectedOffer: BuyerOfferInput = {
      ...partialOffer,
      id: "rejected",
      transportCostTotal: 0,
      loadingUnloadingCost: 0,
      handlingCostTotal: 0,
      acceptedQuantityQuintals: 0,
    };
    const rejectedResult = calculateSingleOffer(rejectedOffer, 50);
    expect(rejectedResult.soldQuantityQuintals).toBe(0);
    expect(rejectedResult.unacceptedQuantityQuintals).toBe(50);
    expect(rejectedResult.netEarnings).toBe(0);
    expect(rejectedResult.netPricePerQuintal).toBe(0);
  });
});
