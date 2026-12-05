export interface Dictionary {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    mandiPrices: string;
    crops: string;
    profitCalculator: string;
    storageCalculator: string;
    guides: string;
    about: string;
    dataSources: string;
    dashboard: string;
  };
  provenance: {
    official_govt: string;
    manual_entry: string;
    demo_data: string;
    demoWarning: string;
  };
  units: {
    quintal: string;
    inrPerQuintal: string;
    days: string;
    months: string;
  };
}

export const en: Dictionary = {
  brand: {
    name: "FasalFaisla",
    tagline: "Real Net Crop Earnings for Bihar Farmers",
  },
  nav: {
    home: "Home",
    mandiPrices: "Mandi Prices",
    crops: "Crops",
    profitCalculator: "Profit Calculator",
    storageCalculator: "Storage Calculator",
    guides: "Guides",
    about: "About",
    dataSources: "Data Sources",
    dashboard: "Farmer Dashboard",
  },
  provenance: {
    official_govt: "Official Govt Data",
    manual_entry: "Manual Buyer Offer",
    demo_data: "Demonstration Data",
    demoWarning:
      "Demonstration data shown for planning. Do not treat as live mandi rates.",
  },
  units: {
    quintal: "Quintal",
    inrPerQuintal: "₹ / Quintal",
    days: "Days",
    months: "Months",
  },
};
