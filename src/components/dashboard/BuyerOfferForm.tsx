"use client";

import { useEffect, useState } from "react";
import { PlusCircle, Check, X } from "lucide-react";
import {
  BuyerOfferInputSchema,
  type ActiveLocale,
  type BuyerOfferInput,
  type BuyerType,
} from "@/types/domain";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface BuyerOfferFormProps {
  locale: ActiveLocale;
  lotQuantityQuintals: number;
  editingOffer: BuyerOfferInput | null;
  onSaveOffer: (offer: BuyerOfferInput) => void;
  onCancelEdit: () => void;
}

interface FormState {
  buyerName: string;
  buyerType: BuyerType;
  pricePerQuintal: string;
  acceptedQuantityQuintals: string;
  transportCostTotal: string;
  loadingUnloadingCost: string;
  handlingCostTotal: string;
  commissionPercent: string;
  weighingDeductionKgPerQuintal: string;
  moistureDeductionPercent: string;
  otherCostsTotal: string;
  paymentTimelineDays: string;
}

const EMPTY_FORM: FormState = {
  buyerName: "",
  buyerType: "mandi_arhatiya",
  pricePerQuintal: "",
  acceptedQuantityQuintals: "",
  transportCostTotal: "0",
  loadingUnloadingCost: "0",
  handlingCostTotal: "0",
  commissionPercent: "0",
  weighingDeductionKgPerQuintal: "0",
  moistureDeductionPercent: "0",
  otherCostsTotal: "0",
  paymentTimelineDays: "0",
};

function offerToForm(offer: BuyerOfferInput): FormState {
  return {
    buyerName: offer.buyerName,
    buyerType: offer.buyerType,
    pricePerQuintal: String(offer.pricePerQuintal),
    acceptedQuantityQuintals:
      offer.acceptedQuantityQuintals !== undefined
        ? String(offer.acceptedQuantityQuintals)
        : "",
    transportCostTotal: String(offer.transportCostTotal),
    loadingUnloadingCost: String(offer.loadingUnloadingCost),
    handlingCostTotal: String(offer.handlingCostTotal ?? 0),
    commissionPercent: String(offer.commissionPercent),
    weighingDeductionKgPerQuintal: String(offer.weighingDeductionKgPerQuintal),
    moistureDeductionPercent: String(offer.moistureDeductionPercent),
    otherCostsTotal: String(offer.otherCostsTotal),
    paymentTimelineDays: String(offer.paymentTimelineDays),
  };
}

export function BuyerOfferForm({
  locale,
  lotQuantityQuintals,
  editingOffer,
  onSaveOffer,
  onCancelEdit,
}: BuyerOfferFormProps) {
  const isHi = locale === "hi";
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingOffer) {
      setForm(offerToForm(editingOffer));
      setError(null);
    } else {
      setForm(EMPTY_FORM);
      setError(null);
    }
  }, [editingOffer]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const acceptedRaw = form.acceptedQuantityQuintals.trim();
    const candidate = {
      id: editingOffer?.id ?? `offer-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      buyerName: form.buyerName.trim(),
      buyerType: form.buyerType,
      pricePerQuintal: Number(form.pricePerQuintal),
      acceptedQuantityQuintals: acceptedRaw ? Number(acceptedRaw) : undefined,
      transportCostTotal: Number(form.transportCostTotal || 0),
      loadingUnloadingCost: Number(form.loadingUnloadingCost || 0),
      handlingCostTotal: Number(form.handlingCostTotal || 0),
      commissionPercent: Number(form.commissionPercent || 0),
      weighingDeductionKgPerQuintal: Number(form.weighingDeductionKgPerQuintal || 0),
      moistureDeductionPercent: Number(form.moistureDeductionPercent || 0),
      otherCostsTotal: Number(form.otherCostsTotal || 0),
      paymentTimelineDays: Number(form.paymentTimelineDays || 0),
      sourceType: "manual_entry" as const,
    };

    const parsed = BuyerOfferInputSchema.safeParse(candidate);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setError(
        firstIssue
          ? `${firstIssue.path.join(".")}: ${firstIssue.message}`
          : isHi
            ? "कृपया सभी मान सही से भरें।"
            : "Please check all offer fields and enter valid numbers."
      );
      return;
    }

    if (
      parsed.data.acceptedQuantityQuintals !== undefined &&
      lotQuantityQuintals > 0 &&
      parsed.data.acceptedQuantityQuintals > lotQuantityQuintals
    ) {
      setError(
        isHi
          ? `स्वीकृत मात्रा कुल मात्रा (${lotQuantityQuintals} क्विंटल) से अधिक नहीं हो सकती।`
          : `Accepted quantity cannot exceed harvest quantity (${lotQuantityQuintals} qtl).`
      );
      return;
    }

    onSaveOffer(parsed.data);
    if (!editingOffer) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <Card>
      <CardHeader>
        <span className="text-xs font-semibold uppercase tracking-wider text-forest">
          {isHi ? "चरण 3 और 4" : "Step 3 & 4"}
        </span>
        <CardTitle>
          {editingOffer
            ? isHi
              ? "खरीदार का भाव संपादित करें"
              : "Edit Buyer Offer"
            : isHi
              ? "नया खरीदार भाव जोड़ें"
              : "Add Buyer Offer & Selling Expenses"}
        </CardTitle>
        <CardDescription>
          {isHi
            ? "मंडी, PACS या स्थानीय व्यापारी का भाव और खर्च दर्ज करें।"
            : "Enter the buyer's quoted rate and their specific transport, commission, and deduction terms."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error ? (
            <div
              role="alert"
              className="rounded-md border border-danger/30 bg-danger-soft px-3 py-2 text-xs font-medium text-danger"
            >
              {error}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="offer-buyer-name">
                {isHi ? "खरीदार का नाम" : "Buyer Name"}
              </Label>
              <Input
                id="offer-buyer-name"
                value={form.buyerName}
                onChange={(e) => updateField("buyerName", e.target.value)}
                placeholder={isHi ? "जैसे: पटना मंडी आढ़तिया" : "e.g., Patna Mandi Arhatiya"}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-buyer-type">
                {isHi ? "खरीदार प्रकार" : "Buyer Type"}
              </Label>
              <Select
                id="offer-buyer-type"
                value={form.buyerType}
                onChange={(e) => updateField("buyerType", e.target.value as BuyerType)}
              >
                <option value="mandi_arhatiya">
                  {isHi ? "मंडी आढ़तिया" : "Mandi Arhatiya"}
                </option>
                <option value="pacs_msp">
                  {isHi ? "PACS / सरकारी MSP" : "PACS / MSP Center"}
                </option>
                <option value="village_trader">
                  {isHi ? "गांव का व्यापारी" : "Village Trader"}
                </option>
                <option value="fpo_mill">
                  {isHi ? "FPO / मिल" : "FPO / Mill"}
                </option>
                <option value="other">{isHi ? "अन्य" : "Other"}</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-price">
                {isHi ? "बोली भाव (₹ / क्विंटल)" : "Offered Price (₹ / qtl)"}
              </Label>
              <Input
                id="offer-price"
                type="number"
                min="1"
                step="1"
                value={form.pricePerQuintal}
                onChange={(e) => updateField("pricePerQuintal", e.target.value)}
                placeholder="2400"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-accepted-qty">
                {isHi ? "स्वीकृत मात्रा (वैकल्पिक)" : "Accepted Qty (qtl, optional)"}
              </Label>
              <Input
                id="offer-accepted-qty"
                type="number"
                min="0"
                step="0.5"
                value={form.acceptedQuantityQuintals}
                onChange={(e) => updateField("acceptedQuantityQuintals", e.target.value)}
                placeholder={
                  lotQuantityQuintals > 0 ? `${lotQuantityQuintals} (full)` : "Full lot"
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="offer-transport">
                {isHi ? "ढुलाई खर्च (₹ कुल)" : "Transport Cost (₹ total)"}
              </Label>
              <Input
                id="offer-transport"
                type="number"
                min="0"
                value={form.transportCostTotal}
                onChange={(e) => updateField("transportCostTotal", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-loading">
                {isHi ? "लदाई / उतराई (₹ कुल)" : "Loading / Unloading (₹)"}
              </Label>
              <Input
                id="offer-loading"
                type="number"
                min="0"
                value={form.loadingUnloadingCost}
                onChange={(e) => updateField("loadingUnloadingCost", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-handling">
                {isHi ? "हैंडलिंग / कांटा (₹)" : "Handling / Weighbridge (₹)"}
              </Label>
              <Input
                id="offer-handling"
                type="number"
                min="0"
                value={form.handlingCostTotal}
                onChange={(e) => updateField("handlingCostTotal", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-other">
                {isHi ? "अन्य खर्च (₹ कुल)" : "Other Expenses (₹)"}
              </Label>
              <Input
                id="offer-other"
                type="number"
                min="0"
                value={form.otherCostsTotal}
                onChange={(e) => updateField("otherCostsTotal", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="offer-commission">
                {isHi ? "आढ़त / कमीशन (%)" : "Commission (%)"}
              </Label>
              <Input
                id="offer-commission"
                type="number"
                min="0"
                max="25"
                step="0.25"
                value={form.commissionPercent}
                onChange={(e) => updateField("commissionPercent", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-weighing">
                {isHi ? "तौल कटौती (kg / क्विंटल)" : "Weighing Loss (kg / qtl)"}
              </Label>
              <Input
                id="offer-weighing"
                type="number"
                min="0"
                max="20"
                step="0.25"
                value={form.weighingDeductionKgPerQuintal}
                onChange={(e) =>
                  updateField("weighingDeductionKgPerQuintal", e.target.value)
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-moisture">
                {isHi ? "नमी कटौती (%)" : "Moisture Deduction (%)"}
              </Label>
              <Input
                id="offer-moisture"
                type="number"
                min="0"
                max="40"
                step="0.5"
                value={form.moistureDeductionPercent}
                onChange={(e) => updateField("moistureDeductionPercent", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-payment-days">
                {isHi ? "भुगतान समय (दिन)" : "Payment Timeline (days)"}
              </Label>
              <Input
                id="offer-payment-days"
                type="number"
                min="0"
                max="365"
                value={form.paymentTimelineDays}
                onChange={(e) => updateField("paymentTimelineDays", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" variant="primary">
              {editingOffer ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? "बदलाव सेव करें" : "Update Offer"}</span>
                </>
              ) : (
                <>
                  <PlusCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? "खरीदार जोड़ें" : "Add Buyer Offer"}</span>
                </>
              )}
            </Button>

            {editingOffer ? (
              <Button type="button" variant="ghost" onClick={onCancelEdit}>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? "रद्द करें" : "Cancel"}</span>
              </Button>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
