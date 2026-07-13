// Catalog of tradable NSE stocks with realistic base prices (INR).
// These are static reference prices; the live-price hook adds simulated
// market movement on top of them so the UI feels alive.

export const STOCKS = [
  { ticker: 'TATASTEEL', name: 'Tata Steel Ltd',           sector: 'Metals',          basePrice: 175.40 },
  { ticker: 'RELIANCE',  name: 'Reliance Industries',       sector: 'Energy',          basePrice: 2945.20 },
  { ticker: 'TCS',       name: 'Tata Consultancy Services', sector: 'IT',              basePrice: 3890.10 },
  { ticker: 'INFY',      name: 'Infosys Ltd',               sector: 'IT',              basePrice: 1564.80 },
  { ticker: 'HDFCBANK',  name: 'HDFC Bank Ltd',             sector: 'Banking',         basePrice: 1689.50 },
  { ticker: 'ICICIBANK', name: 'ICICI Bank Ltd',            sector: 'Banking',         basePrice: 1098.30 },
  { ticker: 'TATAMOTORS',name: 'Tata Motors Ltd',           sector: 'Auto',            basePrice: 980.60 },
  { ticker: 'WIPRO',     name: 'Wipro Ltd',                 sector: 'IT',              basePrice: 542.70 },
  { ticker: 'SBI',       name: 'State Bank of India',       sector: 'Banking',         basePrice: 812.40 },
  { ticker: 'ITC',       name: 'ITC Ltd',                   sector: 'FMCG',            basePrice: 468.90 },
  { ticker: 'LT',        name: 'Larsen & Toubro',           sector: 'Infrastructure',  basePrice: 3540.20 },
  { ticker: 'BHARTIARTL',name: 'Bharti Airtel Ltd',         sector: 'Telecom',         basePrice: 1287.50 },
  { ticker: 'MARUTI',    name: 'Maruti Suzuki India',       sector: 'Auto',            basePrice: 12650.00 },
  { ticker: 'ASIANPAINT',name: 'Asian Paints Ltd',          sector: 'FMCG',            basePrice: 2890.30 },
  { ticker: 'COALINDIA', name: 'Coal India Ltd',            sector: 'Energy',          basePrice: 412.80 },
  { ticker: 'ONGC',      name: 'Oil & Natural Gas Corp',    sector: 'Energy',          basePrice: 278.60 },
];

export const STOCKS_BY_TICKER = STOCKS.reduce((acc, s) => {
  acc[s.ticker] = s;
  return acc;
}, {});

export const STARTING_BALANCE = 100000;
