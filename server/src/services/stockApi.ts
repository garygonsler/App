import axios from 'axios';
import NodeCache from 'node-cache';
import { StockQuote, CandleData, FinancialMetrics } from '../types';

const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes
const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;
const BASE_URL = 'https://finnhub.io/api/v1';

if (!FINNHUB_API_KEY) {
  console.warn('Warning: FINNHUB_API_KEY not set in environment variables');
}

class StockApiService {
  private async makeRequest(endpoint: string, params: any = {}) {
    const cacheKey = `${endpoint}-${JSON.stringify(params)}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(`${BASE_URL}${endpoint}`, {
        params: {
          ...params,
          token: FINNHUB_API_KEY
        }
      });

      cache.set(cacheKey, response.data);
      return response.data;
    } catch (error: any) {
      console.error(`API Error for ${endpoint}:`, error.message);
      throw error;
    }
  }

  async getUsStocks(): Promise<string[]> {
    try {
      const symbols = await this.makeRequest('/stock/symbol', { exchange: 'US' });
      // Filter to only common stocks (no ETFs, warrants, etc.)
      return symbols
        .filter((s: any) => s.type === 'Common Stock' && !s.symbol.includes('.'))
        .map((s: any) => s.symbol)
        .slice(0, 500); // Limit to first 500 for performance
    } catch (error) {
      console.error('Error fetching US stocks:', error);
      return [];
    }
  }

  async getQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const quote = await this.makeRequest('/quote', { symbol });

      if (!quote || quote.c === 0) {
        return null;
      }

      return {
        symbol,
        price: quote.c,
        change: quote.d,
        percentChange: quote.dp,
        high: quote.h,
        low: quote.l,
        open: quote.o,
        previousClose: quote.pc
      };
    } catch (error) {
      return null;
    }
  }

  async getCandles(
    symbol: string,
    resolution: string = 'D',
    daysBack: number = 90
  ): Promise<CandleData | null> {
    try {
      const to = Math.floor(Date.now() / 1000);
      const from = to - (daysBack * 24 * 60 * 60);

      const candles = await this.makeRequest('/stock/candle', {
        symbol,
        resolution,
        from,
        to
      });

      if (candles.s !== 'ok') {
        return null;
      }

      return candles;
    } catch (error) {
      return null;
    }
  }

  async getCompanyProfile(symbol: string): Promise<any> {
    try {
      return await this.makeRequest('/stock/profile2', { symbol });
    } catch (error) {
      return null;
    }
  }

  async getFinancialMetrics(symbol: string): Promise<FinancialMetrics | null> {
    try {
      const [profile, metrics] = await Promise.all([
        this.makeRequest('/stock/profile2', { symbol }),
        this.makeRequest('/stock/metric', { symbol, metric: 'all' })
      ]);

      if (!metrics || !metrics.metric) {
        return null;
      }

      const m = metrics.metric;

      return {
        marketCap: profile?.marketCapitalization || m.marketCapitalization || 0,
        peRatio: m.peBasicExclExtraTTM || m.peNormalizedAnnual || 0,
        eps: m.epsBasicExclExtraItemsTTM || 0,
        revenue: m.revenueTTM || 0,
        revenueGrowth: m.revenueGrowthTTM || m.revenueGrowth3Y || 0,
        profitMargin: m.netProfitMarginTTM || m.netProfitMargin || 0,
        debtToEquity: m.totalDebt/totalEquityTTM || 0
      };
    } catch (error) {
      return null;
    }
  }

  // Rate limiting helper
  async delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new StockApiService();
