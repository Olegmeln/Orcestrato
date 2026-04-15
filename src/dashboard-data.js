export const dashboards = [
  {
    id: "residential-overview",
    name: "Residential Snapshot",
    description: "Primary pricing, inventory, demand, and affordability view for residential market scanning.",
    trackingWindow: "90 days",
    metrics: [
      {
        id: "area",
        label: "Active area",
        format: "number",
        unit: "m2",
        insight: "Tracked square meters across active listings."
      },
      {
        id: "priceMin",
        label: "Price / m2 min",
        format: "currency",
        insight: "Lower-end pricing floor for the current inventory."
      },
      {
        id: "priceMedian",
        label: "Price / m2 median",
        format: "currency",
        insight: "Market center point, resilient to outliers."
      },
      {
        id: "priceMax",
        label: "Price / m2 max",
        format: "currency",
        insight: "Upper-end pricing ceiling in visible supply."
      },
      {
        id: "demand",
        label: "Demand index",
        format: "score",
        insight: "Composite demand proxy from inquiries, time-on-market, and listing absorption."
      },
      {
        id: "inventory",
        label: "Inventory",
        format: "number",
        unit: "listings",
        insight: "Total tracked active listings."
      },
      {
        id: "absorption",
        label: "Absorption rate",
        format: "percent",
        insight: "Share of active stock absorbed in the tracking window."
      },
      {
        id: "rentYield",
        label: "Gross rental yield",
        format: "percent",
        insight: "Relationship between annual rent and acquisition cost."
      }
    ]
  },
  {
    id: "developer-lens",
    name: "Developer Lens",
    description: "Pipeline view for land, pricing spread, construction, and sell-through signals.",
    trackingWindow: "6 months",
    metrics: [
      {
        id: "pipeline",
        label: "Pipeline",
        format: "number",
        unit: "units",
        insight: "Planned and under-construction units."
      },
      {
        id: "sellThrough",
        label: "Sell-through",
        format: "percent",
        insight: "Sold inventory share within launched projects."
      },
      {
        id: "constructionCost",
        label: "Construction cost / m2",
        format: "currency",
        insight: "Cost baseline for development feasibility."
      },
      {
        id: "landPrice",
        label: "Land price / m2",
        format: "currency",
        insight: "Site acquisition benchmark."
      },
      {
        id: "priceMedian",
        label: "Exit price / m2 median",
        format: "currency",
        insight: "Expected residential exit price midpoint."
      },
      {
        id: "demand",
        label: "Demand index",
        format: "score",
        insight: "Underlying demand for new stock."
      }
    ]
  },
  {
    id: "investment-screen",
    name: "Investment Screen",
    description: "Shortlist view for cap rates, liquidity, risk, and macro sensitivity.",
    trackingWindow: "12 months",
    metrics: [
      {
        id: "priceMedian",
        label: "Asset price / m2 median",
        format: "currency",
        insight: "Primary acquisition benchmark."
      },
      {
        id: "rentYield",
        label: "Gross rental yield",
        format: "percent",
        insight: "Income return before expenses."
      },
      {
        id: "liquidity",
        label: "Liquidity score",
        format: "score",
        insight: "Ease of entering and exiting the market."
      },
      {
        id: "vacancy",
        label: "Vacancy",
        format: "percent",
        insight: "Share of empty space or units."
      },
      {
        id: "macroRisk",
        label: "Macro risk",
        format: "score",
        insight: "Composite inflation, rates, and FX exposure score."
      },
      {
        id: "demand",
        label: "Demand index",
        format: "score",
        insight: "Demand health across the selected market."
      }
    ]
  }
];

export const countries = [
  {
    id: "uae",
    name: "United Arab Emirates",
    currency: "AED",
    headline: "Fast-moving residential market with elevated premium-segment pricing and durable foreign demand.",
    note: "Useful for tracking premium price bands, foreign-buyer intensity, and launch absorption.",
    metrics: {
      area: 3860000,
      priceMin: 9800,
      priceMedian: 16700,
      priceMax: 41200,
      demand: 78,
      inventory: 48210,
      absorption: 31,
      rentYield: 6.9,
      pipeline: 128400,
      sellThrough: 58,
      constructionCost: 4250,
      landPrice: 7350,
      liquidity: 74,
      vacancy: 8.6,
      macroRisk: 38
    }
  },
  {
    id: "germany",
    name: "Germany",
    currency: "EUR",
    headline: "More disciplined price environment with financing sensitivity and stronger focus on affordability and rental resilience.",
    note: "Useful for comparing slower turnover, funding pressure, and rental demand stability.",
    metrics: {
      area: 5290000,
      priceMin: 2650,
      priceMedian: 4980,
      priceMax: 14200,
      demand: 59,
      inventory: 72140,
      absorption: 19,
      rentYield: 4.1,
      pipeline: 94400,
      sellThrough: 42,
      constructionCost: 3190,
      landPrice: 2780,
      liquidity: 57,
      vacancy: 3.7,
      macroRisk: 44
    }
  },
  {
    id: "kazakhstan",
    name: "Kazakhstan",
    currency: "KZT",
    headline: "Growth-oriented market where supply, local purchasing power, and urban migration should be monitored together.",
    note: "Useful for tracking mid-market affordability, regional spread, and new-build momentum.",
    metrics: {
      area: 4410000,
      priceMin: 321000,
      priceMedian: 512000,
      priceMax: 1180000,
      demand: 66,
      inventory: 39100,
      absorption: 24,
      rentYield: 5.8,
      pipeline: 112300,
      sellThrough: 49,
      constructionCost: 244000,
      landPrice: 183000,
      liquidity: 61,
      vacancy: 5.4,
      macroRisk: 52
    }
  }
];
