import stockApi from './stockApi';
import technicalAnalysis from './technicalAnalysis';
import { ScreenedStock, ScreenerFilters } from '../types';

class ScreenerService {
  async screenStocks(filters: ScreenerFilters): Promise<ScreenedStock[]> {
    console.log('Starting stock screening with filters:', filters);

    const symbols = await stockApi.getUsStocks();
    console.log(`Screening ${symbols.length} stocks...`);

    const results: ScreenedStock[] = [];
    const batchSize = 10; // Process in batches to avoid rate limits

    for (let i = 0; i < symbols.length; i += batchSize) {
      const batch = symbols.slice(i, i + batchSize);

      const batchResults = await Promise.all(
        batch.map(symbol => this.analyzeStock(symbol, filters))
      );

      const validResults = batchResults.filter((r): r is ScreenedStock => r !== null);
      results.push(...validResults);

      // Rate limiting delay
      if (i + batchSize < symbols.length) {
        await stockApi.delay(1000); // 1 second between batches
      }

      console.log(`Processed ${i + batchSize}/${symbols.length} stocks, found ${results.length} matches`);
    }

    console.log(`Screening complete. Found ${results.length} oversold stocks.`);
    return results.sort((a, b) => a.rsi - b.rsi); // Sort by RSI (most oversold first)
  }

  private async analyzeStock(
    symbol: string,
    filters: ScreenerFilters
  ): Promise<ScreenedStock | null> {
    try {
      // Get quote and candle data
      const [quote, candles, financials, profile] = await Promise.all([
        stockApi.getQuote(symbol),
        stockApi.getCandles(symbol, 'D', 90),
        stockApi.getFinancialMetrics(symbol),
        stockApi.getCompanyProfile(symbol)
      ]);

      if (!quote || !candles || !financials) {
        return null;
      }

      // Apply price filters
      if (filters.minPrice && quote.price < filters.minPrice) {
        return null;
      }
      if (filters.maxPrice && quote.price > filters.maxPrice) {
        return null;
      }

      // Calculate technical indicators
      const indicators = technicalAnalysis.calculateIndicators(candles);

      // Apply RSI filter (must be oversold)
      if (indicators.rsi > filters.maxRSI) {
        return null;
      }

      // Apply financial health filters
      if (filters.minMarketCap && financials.marketCap < filters.minMarketCap) {
        return null;
      }

      if (filters.minRevenueGrowth && financials.revenueGrowth < filters.minRevenueGrowth) {
        return null;
      }

      if (filters.minProfitMargin && financials.profitMargin < filters.minProfitMargin) {
        return null;
      }

      if (filters.maxPERatio && financials.peRatio > filters.maxPERatio) {
        return null;
      }

      // Check overall financial health
      if (!technicalAnalysis.isHealthyFinancials(financials)) {
        return null;
      }

      // Stock passed all filters
      return {
        symbol,
        name: profile?.name || symbol,
        price: quote.price,
        rsi: indicators.rsi,
        change: quote.change,
        percentChange: quote.percentChange,
        volume: indicators.volume,
        marketCap: financials.marketCap,
        peRatio: financials.peRatio,
        revenueGrowth: financials.revenueGrowth,
        profitMargin: financials.profitMargin
      };
    } catch (error) {
      return null;
    }
  }
}

export default new ScreenerService();
