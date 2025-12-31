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

export interface ChartResponse {
  success: boolean;
  symbol: string;
  data: ChartData[];
  indicators: {
    rsi: number;
    sma20: number;
    sma50: number;
  };
}
