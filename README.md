# FasalFaisla (फसलफैसला)

**Live Demo:** [https://fasal-faisla.vercel.app/en](https://fasal-faisla.vercel.app/en)  
**Hindi Version:** [https://fasal-faisla.vercel.app/hi](https://fasal-faisla.vercel.app/hi)  
**Farmer Dashboard:** [https://fasal-faisla.vercel.app/en/dashboard](https://fasal-faisla.vercel.app/en/dashboard)

FasalFaisla is an agricultural selling intelligence platform built for farmers in **Bihar, India**. It helps farmers compare buyer offers on **real net cash earnings**—after accounting for transport, loading/unloading, handling, mandi commission (*arhat*), weighing loss (*karda/dhalta*), moisture deductions, and payment timelines—instead of relying only on headline mandi rates.

---

## Key Principles

1. **Deterministic Financial Math (Zero AI in Calculations):** All rupee totals, deductions, break-even prices, and offer rankings are computed by pure, unit-tested TypeScript functions. AI is never allowed to calculate or alter financial figures.
2. **Transparent Deductions (No Double-Counting):** Every deduction is itemized step-by-step from gross offer value down to net cash in hand.
3. **Honest Data Provenance:** Official government rates, manual buyer offers, and demonstration data are strictly separated and labeled.
4. **Bilingual First (Bhojpuri-Ready):** Full English (`en`) and Hindi (`hi`) support with fallback architecture (`bho` → `hi` → `en`) prepared for Bhojpuri.

---

## What Works Today (Hackathon MVP)

- **Bilingual Homepage (`/en`, `/hi`)**: Editorial overview with sample Paddy comparison and clear data provenance badges. `/` automatically redirects to `/en`.
- **Farmer Dashboard (`/[locale]/dashboard`, `noindex`)**:
  - Select Bihar crop (Paddy, Wheat, Maize, Masoor, Chana, Mustard with official MSP reference) and district (Patna, Gaya, Muzaffarpur, Bhagalpur, Purnia, Rohtas, Darbhanga, Begusarai).
  - Enter harvest quantity in **quintals** (or load a 3-buyer sample scenario in one click).
  - Add, edit, and delete multiple buyer offers with buyer-specific costs:
    - Offered price (`₹/quintal`)
    - Partially accepted quantity (optional)
    - Transport, loading/unloading, handling/weighbridge, and other flat costs (`₹`)
    - Mandi commission (`%`), weighing loss (`kg/quintal`), moisture deduction (`%`)
    - Payment timeline (`days`, with optional monthly delay cost `%`)
  - **Automatic Net-Earnings Ranking**: Ranks offers by actual net earnings (not headline price), highlights the #1 offer, shows gain over runner-up and delta vs. MSP, renders a Recharts Gross vs. Expenses vs. Net chart, and displays a selectable **Complete Calculation Breakdown**.
  - **Local Persistence**: Save, reload/edit, and delete comparisons in browser `localStorage` (versioned & Zod-validated; no login required).
- **Design System Showcase (`/[locale]/design-system`, `noindex`)**: Interactive reference for FasalFaisla's brand tokens (`Forest #173C2C`, `Ivory #F5F0E5`, `Harvest #D5A93D`, `Sage #9DAE92`), typography (`Newsreader`, `Plus Jakarta Sans`, `Noto Sans Devanagari`, `JetBrains Mono`), UI controls, and financial components.

---

## Deterministic Calculation Model

Units are standardized across the engine (**1 quintal = 100 kg**, prices in **INR / quintal**):

1. **Accepted Quantity**: `soldQty = min(lotQty, acceptedQty ?? lotQty)`
2. **Gross Income**: `gross = soldQty × pricePerQuintal`
3. **Weighing Loss (*Karda*)**: `effectiveQty = max(0, soldQty − soldQty × (weighingLossKgPerQtl / 100))`
4. **Moisture Deduction**: Applied to post-weight payable value (`effectiveQty × pricePerQuintal × moisture%`)
5. **Commission (*Arhat*)**: Applied to post-weight, post-moisture payable value
6. **Flat Costs**: `transport + loading + handling + otherExpenses`
7. **Net Cash Earnings**: `gross − (weighingLoss + moistureDeduction + commission + flatCosts)`

*(Optional)* **Time-Adjusted Net**: Deducts `netEarnings × monthlyInterestRate% × (paymentTimelineDays / 30)` when comparing spot cash against delayed buyer payments.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling & UI:** Tailwind CSS v4, custom `shadcn/ui`-style primitives, Lucide React
- **Charts:** Recharts
- **Validation:** Zod
- **Testing:** Vitest (`src/lib/calculations/calculations.test.ts`)
- **Deployment:** Vercel

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx                      # Root fonts (Newsreader, Plus Jakarta, Noto Devanagari, JetBrains Mono)
│   ├── page.tsx                        # Redirects / -> /en
│   └── [locale]/
│       ├── layout.tsx                  # Header, Footer, LanguageSwitcher
│       ├── page.tsx                    # Bilingual homepage
│       ├── dashboard/page.tsx          # Farmer Dashboard (noindex)
│       └── design-system/page.tsx      # Design System preview (noindex)
├── components/
│   ├── ui/                             # Button, Input, Label, Select, Card, Badge, Table, Tabs
│   ├── financial/                      # MoneyDisplay, ProvenanceBadge, MetricTile, DeductionRow, NumberTicker, OfferComparisonChart
│   ├── dashboard/                      # CropQuantityForm, BuyerOfferForm, ComparisonResults, SavedComparisonsPanel, FarmerDashboard
│   └── layout/                         # SiteHeader, SiteFooter, LanguageSwitcher, Breadcrumbs
├── lib/
│   ├── calculations/                   # offer-math.ts, storage-math.ts, comparison.ts, calculations.test.ts
│   ├── content/                        # bihar-reference.ts (crops, MSPs, districts)
│   ├── design/                         # tokens.ts, chart-theme.ts
│   ├── i18n/                           # config.ts, dictionary.ts, locales/{en,hi}.ts
│   ├── seo/                            # metadata.ts (canonicals, hreflang, noindex support)
│   └── storage/                        # comparisons-ls.ts (LocalStorage persistence)
└── types/
    └── domain.ts                       # Shared Zod schemas & TypeScript interfaces
```

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en`), or visit `/en/dashboard` and `/hi/dashboard`.

### Useful Scripts

```bash
npm run typecheck   # Run TypeScript compiler check (tsc --noEmit)
npm test            # Run Vitest calculation unit tests
npm run build       # Create production build
```

---

## Environment Variables

No environment variables are required to run the current MVP locally.

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical & OpenGraph base URL (defaults to `http://localhost:3000`) |
| `GEMINI_API_KEY` | Planned | Server-side only key for AI explanation routes |
| `DATA_GOV_API_KEY` | Planned | Server-side only key for Agmarknet / data.gov.in mandi prices |

> **Security:** Never expose `GEMINI_API_KEY` or `DATA_GOV_API_KEY` with a `NEXT_PUBLIC_` prefix.

---

## Deploying on Vercel

1. Import this GitHub repository into [Vercel](https://vercel.com) (Framework Preset: **Next.js**).
2. Set `NEXT_PUBLIC_SITE_URL` to `https://fasal-faisla.vercel.app` (optional).
3. Click **Deploy** (uses `npm run build`).

---

## Planned Roadmap (Post-MVP)

- **Server-Side Gemini AI Insights (`/api/ai/*`)**: Plain-language buyer comparison explanations, selling recommendations, negotiation talking points, and storage analysis (strictly reading pre-computed deterministic totals).
- **Live Market Data Integration (`/api/market-prices`)**: Agmarknet / `data.gov.in` adapter with freshness timestamps and automatic fallback to clearly labeled demo data.
- **Public SEO Modules**: Mandi Price Explorer, Crop Info pages, Public Profit & Storage Calculators, Agricultural Guides, About, Data Sources, `sitemap.ts`, and `robots.ts`.
- **Bhojpuri (`bho`) Localization**: Complete dictionary authoring on top of the existing `bho` → `hi` → `en` fallback chain.
