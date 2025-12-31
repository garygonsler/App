export interface StockQuote {
  symbol: string;
  price: number;
  change: number;
  percentChange: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

export interface CandleData {
  c: number[];  // Close prices
  h: number[];  // High prices
  l: number[];  // Low prices
  o: number[];  // Open prices
  v: number[];  // Volume
  t: number[];  // Timestamps
  s: string;    // Status
}

export interface TechnicalIndicators {
  rsi: number;
  sma20: number;
  sma50: number;
  volume: number;
}

export interface FinancialMetrics {
  marketCap: number;
  peRatio: number;
  eps: number;
  revenue: number;
  revenueGrowth: number;
  profitMargin: number;
  debtToEquity: number;
}

export interface ScreenedStock {
  symbol: string;
  name: string;
  price: number;
  rsi: number;
  change: number;
  percentChange: number;
  volume: number;
  marketCap: number;
  peRatio: number;
  revenueGrowth: number;
  profitMargin: number;
}

export interface ScreenerFilters {
  minPrice?: number;
  maxPrice?: number;
  maxRSI: number;
  minMarketCap?: number;
  minRevenueGrowth?: number;
  minProfitMargin?: number;
  maxPERatio?: number;
}

export interface ChartData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
