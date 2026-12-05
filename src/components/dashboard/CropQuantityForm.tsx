"use client";

import { Sprout } from "lucide-react";
import type { ActiveLocale } from "@/types/domain";
import { BIHAR_CROPS, BIHAR_DISTRICTS } from "@/lib/content/bihar-reference";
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
import { MoneyDisplay } from "@/components/financial/MoneyDisplay";

interface CropQuantityFormProps {
  locale: ActiveLocale;
  cropId: string;
  district: string;
  quantityInput: string;
  monthlyInterestInput: string;
  onCropChange: (cropId: string) => void;
  onDistrictChange: (district: string) => void;
  onQuantityChange: (value: string) => void;
  onMonthlyInterestChange: (value: string) => void;
  onLoadSample: () => void;
}

export function CropQuantityForm({
  locale,
  cropId,
  district,
  quantityInput,
  monthlyInterestInput,
  onCropChange,
  onDistrictChange,
  onQuantityChange,
  onMonthlyInterestChange,
  onLoadSample,
}: CropQuantityFormProps) {
  const isHi = locale === "hi";
  const selectedCrop = BIHAR_CROPS.find((c) => c.id === cropId);
  const parsedQty = Number(quantityInput);
  const qtyInvalid = !quantityInput.trim() || !Number.isFinite(parsedQty) || parsedQty <= 0;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-forest">
            <Sprout className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {isHi ? "चरण 1 और 2" : "Step 1 & 2"}
            </span>
          </div>
          <CardTitle className="mt-1">
            {isHi ? "फसल और उपज की मात्रा चुनें" : "Crop & Harvest Quantity"}
          </CardTitle>
          <CardDescription>
            {isHi
              ? "अपनी फसल, जिला और कुल मात्रा (क्विंटल में) दर्ज करें।"
              : "Select your crop, Bihar district, and total harvest weight in quintals."}
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onLoadSample}
        >
          {isHi ? "उदाहरण डेटा भरें" : "Load Sample Offers"}
        </Button>
      </CardHeader>

      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1.5">
          <Label htmlFor="dash-crop">{isHi ? "फसल" : "Crop"}</Label>
          <Select
            id="dash-crop"
            value={cropId}
            onChange={(e) => onCropChange(e.target.value)}
          >
            {BIHAR_CROPS.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {crop.name[locale]}
              </option>
            ))}
          </Select>
          {selectedCrop?.mspPerQuintal ? (
            <p className="text-xs text-ink-muted">
              {isHi ? "सरकारी MSP:" : "Official MSP:"}{" "}
              <MoneyDisplay amount={selectedCrop.mspPerQuintal} size="sm" tone="forest" />
              /qtl
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dash-district">{isHi ? "जिला" : "District"}</Label>
          <Select
            id="dash-district"
            value={district}
            onChange={(e) => onDistrictChange(e.target.value)}
          >
            {BIHAR_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dash-qty">
            {isHi ? "कुल मात्रा (क्विंटल)" : "Harvest Quantity (Quintals)"}
          </Label>
          <Input
            id="dash-qty"
            type="number"
            min="0.5"
            step="0.5"
            value={quantityInput}
            onChange={(e) => onQuantityChange(e.target.value)}
            placeholder="50"
          />
          {qtyInvalid ? (
            <p className="text-xs text-danger">
              {isHi ? "0 से अधिक मात्रा दर्ज करें" : "Enter a quantity greater than 0"}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dash-interest">
            {isHi ? "देरी ब्याज दर (% / माह)" : "Payment Delay Cost (% / mo)"}
          </Label>
          <Input
            id="dash-interest"
            type="number"
            min="0"
            max="10"
            step="0.25"
            value={monthlyInterestInput}
            onChange={(e) => onMonthlyInterestChange(e.target.value)}
            placeholder="0"
          />
          <p className="text-xs text-ink-subtle">
            {isHi ? "वैकल्पिक (0 = नकद तुलना)" : "Optional (0 = cash net comparison)"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
