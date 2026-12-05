"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2, Trophy, Scale } from "lucide-react";
import type {
  ActiveLocale,
  BuyerOfferInput,
  OfferCalculationResult,
} from "@/types/domain";
import type { ComparisonSummary } from "@/lib/calculations/comparison";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MetricTile } from "@/components/financial/MetricTile";
import { MoneyDisplay } from "@/components/financial/MoneyDisplay";
import { NumberTicker } from "@/components/financial/NumberTicker";
import { ProvenanceBadge } from "@/components/financial/ProvenanceBadge";
import { DeductionRow } from "@/components/financial/DeductionRow";
import { OfferComparisonChart } from "@/components/financial/OfferComparisonChart";

interface ComparisonResultsProps {
  locale: ActiveLocale;
  offers: BuyerOfferInput[];
  results: OfferCalculationResult[];
  summary: ComparisonSummary;
  mspPerQuintal?: number;
  calculationError: string | null;
  onEditOffer: (offer: BuyerOfferInput) => void;
  onDeleteOffer: (offerId: string) => void;
}

export function ComparisonResults({
  locale,
  offers,
  results,
  summary,
  mspPerQuintal,
  calculationError,
  onEditOffer,
  onDeleteOffer,
}: ComparisonResultsProps) {
  const isHi = locale === "hi";
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);

  useEffect(() => {
    if (results.length === 0) {
      setSelectedOfferId(null);
      return;
    }
    if (!selectedOfferId || !results.some((r) => r.offerId === selectedOfferId)) {
      setSelectedOfferId(results[0].offerId);
    }
  }, [results, selectedOfferId]);

  if (calculationError) {
    return (
      <Card className="border-danger/40 bg-danger-soft/40">
        <CardHeader>
          <CardTitle className="text-danger">
            {isHi ? "गणना में त्रुटि" : "Calculation Input Error"}
          </CardTitle>
          <CardDescription className="text-danger">
            {calculationError}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (offers.length === 0 || results.length === 0 || !summary.bestOffer) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Scale className="h-10 w-10 text-sage" aria-hidden="true" />
          <h3 className="font-editorial mt-3 text-xl font-medium text-ink">
            {isHi ? "अभी कोई खरीदार भाव नहीं जुड़ा है" : "No Buyer Offers Added Yet"}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-ink-muted">
            {isHi
              ? "ऊपर दिए गए फॉर्म में कम से कम एक खरीदार का भाव जोड़ें या 'उदाहरण डेटा भरें' पर क्लिक करें।"
              : "Add at least one buyer offer above—or click Load Sample Offers—to see your net earnings comparison."}
          </p>
        </CardContent>
      </Card>
    );
  }

  const best = summary.bestOffer;
  const selectedResult =
    results.find((r) => r.offerId === selectedOfferId) ?? best;
  const selectedInput = offers.find((o) => o.id === selectedResult.offerId);

  const chartData = results.map((r) => ({
    buyerName: r.buyerName,
    grossOfferValue: r.grossOfferValue,
    totalExpensesAndDeductions: r.totalExpensesAndDeductions,
    netEarnings: r.netEarnings,
  }));

  return (
    <div className="space-y-6">
      {/* Step 6: Highest Net Earnings Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricTile
          highlight
          label={
            isHi
              ? `सर्वोच्च शुद्ध कमाई (#1 ${best.buyerName})`
              : `Highest Net Earnings (#1 ${best.buyerName})`
          }
          badge={
            <Badge variant="harvest">
              <Trophy className="h-3 w-3" aria-hidden="true" />
              <span>{isHi ? "सर्वश्रेष्ठ" : "Best Net"}</span>
            </Badge>
          }
          value={
            <NumberTicker
              value={best.netEarnings}
              decimals={2}
              className="text-2xl sm:text-3xl font-bold text-forest"
            />
          }
          subtext={
            summary.runnerUpOffer
              ? isHi
                ? `दूसरे विकल्प से ₹${summary.gainOverRunnerUp.toLocaleString("en-IN")} अधिक`
                : `₹${summary.gainOverRunnerUp.toLocaleString("en-IN")} more than ${summary.runnerUpOffer.buyerName}`
              : isHi
                ? `प्रभावी दर: ₹${best.netPricePerQuintal.toLocaleString("en-IN")}/क्विंटल`
                : `Effective net: ₹${best.netPricePerQuintal.toLocaleString("en-IN")}/qtl`
          }
        />

        <MetricTile
          label={isHi ? "प्रभावी शुद्ध भाव / क्विंटल" : "Net Realized Price / Quintal"}
          badge={<ProvenanceBadge sourceType="manual_entry" />}
          value={<MoneyDisplay amount={best.netPricePerQuintal} decimals={2} size="xl" tone="forest" />}
          subtext={
            summary.deltaVsMspPerQuintal !== null && mspPerQuintal
              ? `${summary.deltaVsMspPerQuintal >= 0 ? "+" : ""}₹${summary.deltaVsMspPerQuintal} vs MSP (₹${mspPerQuintal})`
              : isHi
                ? `भुगतान: ${best.paymentTimelineDays === 0 ? "तुरंत नकद" : `${best.paymentTimelineDays} दिन`}`
                : `Payment: ${best.paymentTimelineDays === 0 ? "Spot cash" : `${best.paymentTimelineDays} days`}`
          }
        />

        <MetricTile
          label={isHi ? "कुल खर्च व कटौती (#1)" : "Total Deductions (#1 Offer)"}
          value={
            <MoneyDisplay
              amount={-best.totalExpensesAndDeductions}
              decimals={2}
              size="xl"
              tone="danger"
            />
          }
          subtext={
            best.unacceptedQuantityQuintals > 0
              ? isHi
                ? `बिक्री: ${best.soldQuantityQuintals}/${best.originalQuantityQuintals} क्विंटल`
                : `Accepted ${best.soldQuantityQuintals} of ${best.originalQuantityQuintals} qtl`
              : isHi
                ? `सकल मूल्य: ₹${best.grossOfferValue.toLocaleString("en-IN")}`
                : `From gross value ₹${best.grossOfferValue.toLocaleString("en-IN")}`
          }
        />
      </div>

      {/* Step 5: Ranked Table & Chart */}
      <div className="space-y-6">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-xl font-medium text-ink">
              {isHi ? "खरीदार तुलना तालिका (शुद्ध कमाई के क्रम में)" : "Ranked Buyer Comparison"}
            </h3>
            <span className="text-xs text-ink-muted">
              {isHi ? "विवरण देखने के लिए पंक्ति चुनें" : "Click a row for breakdown"}
            </span>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>{isHi ? "खरीदार" : "Buyer"}</TableHead>
                <TableHead>{isHi ? "भाव/क्विं." : "Rate/qtl"}</TableHead>
                <TableHead>{isHi ? "कटौती" : "Deductions"}</TableHead>
                <TableHead>{isHi ? "भुगतान" : "Payment"}</TableHead>
                <TableHead className="text-right">{isHi ? "शुद्ध कमाई" : "Net Earnings"}</TableHead>
                <TableHead className="text-right">{isHi ? "कार्रवाई" : "Actions"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((row) => {
                const rawOffer = offers.find((o) => o.id === row.offerId);
                const isSelected = row.offerId === selectedResult.offerId;
                return (
                  <TableRow
                    key={row.offerId}
                    onClick={() => setSelectedOfferId(row.offerId)}
                    className={
                      isSelected
                        ? "cursor-pointer bg-harvest-soft/35"
                        : "cursor-pointer"
                    }
                  >
                    <TableCell className="font-semibold">
                      {row.rank === 1 ? (
                        <Badge variant="harvest">#1</Badge>
                      ) : (
                        <span className="text-ink-muted">#{row.rank}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-ink">{row.buyerName}</p>
                      {row.unacceptedQuantityQuintals > 0 ? (
                        <p className="text-xs text-harvest-ink">
                          {row.soldQuantityQuintals}/{row.originalQuantityQuintals} qtl
                        </p>
                      ) : null}
                    </TableCell>
                    <TableCell className="font-mono tabular-nums">
                      ₹{row.pricePerQuintal.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="font-mono tabular-nums text-danger">
                      -₹{row.totalExpensesAndDeductions.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-xs text-ink-muted whitespace-nowrap">
                      {row.paymentTimelineDays === 0
                        ? isHi
                          ? "नकद"
                          : "Spot"
                        : `${row.paymentTimelineDays}d`}
                    </TableCell>
                    <TableCell className="text-right">
                      <MoneyDisplay
                        amount={row.netEarnings}
                        decimals={2}
                        tone={row.rank === 1 ? "forest" : "default"}
                      />
                    </TableCell>
                    <TableCell
                      className="text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1">
                        {rawOffer ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Edit ${row.buyerName}`}
                            onClick={() => onEditOffer(rawOffer)}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                        ) : null}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete ${row.buyerName}`}
                          onClick={() => onDeleteOffer(row.offerId)}
                        >
                          <Trash2 className="h-3.5 w-3.5 text-danger" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-base">
              {isHi ? "सकल बनाम शुद्ध कमाई" : "Gross vs. Net Earnings"}
            </CardTitle>
            <CardDescription>
              {isHi
                ? "हरा = शुद्ध कमाई, लाल = खर्च व कटौती"
                : "Forest = Net Earnings, Crimson = Expenses & Deductions"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OfferComparisonChart data={chartData} height={240} />
          </CardContent>
        </Card>
      </div>

      {/* Step 7: Complete Calculation Breakdown */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>
                {isHi
                  ? `पूरा हिसाब विवरण — ${selectedResult.buyerName}`
                  : `Complete Calculation Breakdown — ${selectedResult.buyerName}`}
              </CardTitle>
              <CardDescription>
                {isHi
                  ? "बिना किसी दोहरी कटौती के पारदर्शी गणना।"
                  : "Deterministic step-by-step math with no double-counting."}
              </CardDescription>
            </div>
            <Badge variant={selectedResult.rank === 1 ? "harvest" : "outline"}>
              Rank #{selectedResult.rank}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <DeductionRow
            label={isHi ? "सकल आय (स्वीकृत मात्रा × भाव)" : "Gross Income (Accepted Qty × Rate)"}
            detail={`${selectedResult.soldQuantityQuintals} qtl × ₹${selectedResult.pricePerQuintal.toLocaleString("en-IN")}`}
            amount={selectedResult.grossOfferValue}
            isPositive
          />
          <DeductionRow
            label={isHi ? "तौल कटौती (करदा / ढलता)" : "Weighing Loss Deduction"}
            detail={
              selectedInput
                ? `${selectedInput.weighingDeductionKgPerQuintal} kg/qtl (Payable: ${selectedResult.effectiveQuantityQuintals} qtl)`
                : undefined
            }
            amount={-selectedResult.weighingDeductionAmount}
          />
          <DeductionRow
            label={isHi ? "नमी / गुणवत्ता कटौती" : "Moisture / Quality Deduction"}
            detail={
              selectedInput
                ? `${selectedInput.moistureDeductionPercent}% on post-weight value`
                : undefined
            }
            amount={-selectedResult.moistureDeductionAmount}
          />
          <DeductionRow
            label={isHi ? "आढ़त / मंडी कमीशन" : "Mandi / Arhatiya Commission"}
            detail={
              selectedInput
                ? `${selectedInput.commissionPercent}% on payable value`
                : undefined
            }
            amount={-selectedResult.commissionAmount}
          />
          <DeductionRow
            label={isHi ? "ढुलाई, लदाई व हैंडलिंग खर्च" : "Transport, Loading & Handling"}
            detail={
              selectedInput
                ? `₹${selectedInput.transportCostTotal} + ₹${selectedInput.loadingUnloadingCost} + ₹${selectedInput.handlingCostTotal ?? 0}`
                : undefined
            }
            amount={-selectedResult.transportAndLaborCost}
          />
          <DeductionRow
            label={isHi ? "अन्य खर्च" : "Other Expenses"}
            amount={-selectedResult.otherCosts}
          />
          <DeductionRow
            label={isHi ? "कुल शुद्ध कमाई (नकद)" : "Net Cash Earnings"}
            detail={`₹${selectedResult.netPricePerQuintal.toLocaleString("en-IN")} / qtl`}
            amount={selectedResult.netEarnings}
            isTotal
            isPositive
          />
          {selectedResult.estimatedPaymentDelayCost > 0 ? (
            <DeductionRow
              label={
                isHi
                  ? `भुगतान देरी लागत (${selectedResult.paymentTimelineDays} दिन)`
                  : `Time-Adjusted Net (${selectedResult.paymentTimelineDays}d delay cost: -₹${selectedResult.estimatedPaymentDelayCost})`
              }
              amount={selectedResult.timeAdjustedNetEarnings}
              isTotal
              isPositive
            />
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
