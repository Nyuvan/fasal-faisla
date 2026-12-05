"use client";

import { useState } from "react";
import { BRAND_COLORS } from "@/lib/design/tokens";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoneyDisplay } from "@/components/financial/MoneyDisplay";
import { ProvenanceBadge } from "@/components/financial/ProvenanceBadge";
import { MetricTile } from "@/components/financial/MetricTile";
import { DeductionRow } from "@/components/financial/DeductionRow";
import { NumberTicker } from "@/components/financial/NumberTicker";
import {
  OfferComparisonChart,
  type OfferChartDatum,
} from "@/components/financial/OfferComparisonChart";

const SAMPLE_CHART_DATA: OfferChartDatum[] = [
  {
    buyerName: "PACS / MSP",
    grossOfferValue: 117500,
    totalExpensesAndDeductions: 2000,
    netEarnings: 115500,
  },
  {
    buyerName: "Village Trader",
    grossOfferValue: 112500,
    totalExpensesAndDeductions: 1800,
    netEarnings: 110700,
  },
  {
    buyerName: "Patna Mandi",
    grossOfferValue: 120000,
    totalExpensesAndDeductions: 9904,
    netEarnings: 110096,
  },
];

const SWATCHES = [
  { name: "Forest", hex: BRAND_COLORS.forest, role: "Primary authority & CTAs" },
  { name: "Ivory", hex: BRAND_COLORS.ivory, role: "Editorial warm canvas" },
  { name: "Harvest", hex: BRAND_COLORS.harvest, role: "Earned value & highlights" },
  { name: "Sage", hex: BRAND_COLORS.sage, role: "Agricultural context" },
  { name: "Dark Ink", hex: BRAND_COLORS.ink, role: "Primary body & figures" },
];

export function DesignSystemShowcase() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
      {/* Editorial Intro */}
      <section className="border-b border-border-warm pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest">
          FasalFaisla Design System
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
          Editorial Clarity Meets Practical Farm Finance
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted leading-relaxed">
          Built for Bihar farmers and agri-advisors: warm paper-like Ivory
          surfaces, authoritative Forest headers, Harvest gold for net value,
          and high-legibility tabular numbers for every rupee.
        </p>
      </section>

      {/* 1. Color Tokens */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-ink">
          1. Brand &amp; Surface Tokens
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="overflow-hidden rounded-lg border border-border-warm bg-ivory-elevated ff-card-shadow"
            >
              <div
                className="h-20 w-full border-b border-border-warm"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-3">
                <p className="text-sm font-semibold text-ink">{swatch.name}</p>
                <p className="font-mono text-xs text-ink-muted">{swatch.hex}</p>
                <p className="mt-1 text-xs text-ink-subtle">{swatch.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-ink">
          2. Typography System
        </h2>
        <Card>
          <CardContent className="space-y-5 pt-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Editorial Display (Newsreader)
              </p>
              <p className="font-editorial mt-1 text-2xl sm:text-3xl text-ink">
                Compare real mandi earnings after transport, arhat &amp; moisture.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                UI Sans + Devanagari (Plus Jakarta Sans &amp; Noto Sans Devanagari)
              </p>
              <p className="mt-1 text-base text-ink">
                Paddy (धान) • 50 Quintals • Patna District — हर खर्च घटाने के बाद असली शुद्ध कमाई।
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Financial Tabular Figures (JetBrains Mono)
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-6">
                <MoneyDisplay amount={115500} size="xl" tone="forest" />
                <MoneyDisplay amount={-9904.48} decimals={2} size="lg" tone="danger" />
                <MoneyDisplay amount={5404} showSign size="lg" tone="harvest" />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 3. Buttons & Form Controls */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-ink">
          3. Buttons &amp; Form Controls
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Action Hierarchy</CardTitle>
              <CardDescription>
                Forest for primary commitments, Harvest for high-value actions,
                and warm neutral secondary controls.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button variant="primary">Compare Offers</Button>
              <Button variant="harvest">Get AI Explanation</Button>
              <Button variant="secondary">Save Draft</Button>
              <Button variant="outline">View Mandi Rates</Button>
              <Button variant="ghost">Reset</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Practical Dashboard Inputs</CardTitle>
              <CardDescription>
                Clear uppercase labels, generous 40px tap targets, and high contrast.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ds-crop">Crop</Label>
                <Select id="ds-crop" defaultValue="paddy">
                  <option value="paddy">Paddy (धान)</option>
                  <option value="wheat">Wheat (गेहूँ)</option>
                  <option value="maize">Maize (मक्का)</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ds-qty">Quantity (Quintals)</Label>
                <Input id="ds-qty" type="number" defaultValue={50} />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. Financial Data Components & Provenance */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-editorial text-2xl font-medium text-ink">
            4. Financial Components &amp; Data Provenance
          </h2>
          <Tabs
            items={[
              { id: "overview", label: "Net Summary" },
              { id: "deductions", label: "Deduction Breakdown" },
            ]}
            activeId={activeTab}
            onChange={setActiveTab}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <ProvenanceBadge sourceType="official_govt" />
          <ProvenanceBadge sourceType="manual_entry" />
          <ProvenanceBadge sourceType="demo_data" />
        </div>

        {activeTab === "overview" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <MetricTile
              label="Best Net Earnings (PACS / MSP)"
              highlight
              badge={<ProvenanceBadge sourceType="manual_entry" />}
              value={
                <NumberTicker
                  value={115500}
                  className="text-2xl sm:text-3xl font-bold text-forest"
                />
              }
              subtext="₹2,310/qtl net after ₹2,000 transport • Payment in 3 days"
            />
            <MetricTile
              label="Patna Mandi Arhatiya"
              value={<MoneyDisplay amount={110095.52} decimals={2} size="xl" />}
              subtext="₹5,404.48 lower net despite ₹2,400/qtl headline price"
            />
            <MetricTile
              label="Official MSP Reference"
              badge={<ProvenanceBadge sourceType="official_govt" />}
              value={<MoneyDisplay amount={2300} size="xl" tone="forest" />}
              subtext="Per quintal (Common Paddy) • As of 2026-12-01"
            />
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Transparent Deduction Waterfall (50 Quintals)</CardTitle>
              <CardDescription>
                Every rupee accounted for deterministically—no double-counting.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DeductionRow
                label="Gross Offer Value"
                detail="50 qtl × ₹2,400/qtl"
                amount={120000}
                isPositive
              />
              <DeductionRow
                label="Weighing Deduction (Karda)"
                detail="1 kg/qtl (0.5 qtl)"
                amount={-1200}
              />
              <DeductionRow
                label="Moisture Deduction"
                detail="2% on post-weight value"
                amount={-2376}
              />
              <DeductionRow
                label="Mandi Commission (Arhat)"
                detail="2% on payable value"
                amount={-2328.48}
              />
              <DeductionRow
                label="Transport, Loading &amp; Other"
                detail="₹2,500 + ₹1,000 + ₹500"
                amount={-4000}
              />
              <DeductionRow
                label="Actual Net Cash Earnings"
                amount={110095.52}
                isTotal
                isPositive
              />
            </CardContent>
          </Card>
        )}
      </section>

      {/* 5. Reusable Table & Chart */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-ink">
          5. Tables &amp; Recharts Visualization
        </h2>
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="min-w-0 lg:col-span-3">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Buyer</TableHead>
                  <TableHead>Headline</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Net Earnings</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">PACS / MSP</TableCell>
                  <TableCell className="font-mono tabular-nums">₹2,350</TableCell>
                  <TableCell className="font-mono tabular-nums text-danger">-₹2,000</TableCell>
                  <TableCell>3 days</TableCell>
                  <TableCell className="text-right">
                    <MoneyDisplay amount={115500} tone="forest" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Village Trader</TableCell>
                  <TableCell className="font-mono tabular-nums">₹2,250</TableCell>
                  <TableCell className="font-mono tabular-nums text-danger">-₹1,800</TableCell>
                  <TableCell>Spot cash</TableCell>
                  <TableCell className="text-right">
                    <MoneyDisplay amount={110700} />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Patna Mandi</TableCell>
                  <TableCell className="font-mono tabular-nums">₹2,400</TableCell>
                  <TableCell className="font-mono tabular-nums text-danger">-₹9,904</TableCell>
                  <TableCell>7 days</TableCell>
                  <TableCell className="text-right">
                    <MoneyDisplay amount={110096} />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <Card className="min-w-0 lg:col-span-2">
            <CardHeader>
              <CardTitle>Net vs. Gross Comparison</CardTitle>
              <CardDescription>
                Forest = Net, Sage = Gross, Crimson = Deductions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <OfferComparisonChart data={SAMPLE_CHART_DATA} height={240} />
            </CardContent>
            <CardFooter className="text-xs text-ink-muted">
              Sample demonstration figures for design verification.
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
