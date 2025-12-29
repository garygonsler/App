import { RSI, SMA } from 'technicalindicators';
import { CandleData, TechnicalIndicators } from '../types';

class TechnicalAnalysisService {
  calculateRSI(closePrices: number[], period: number = 14): number {
    if (closePrices.length < period + 1) {
      return 50; // Default neutral value if not enough data
    }

    const rsiValues = RSI.calculate({
      values: closePrices,
      period
    });

    return rsiValues.length > 0 ? rsiValues[rsiValues.length - 1] : 50;
  }

  calculateSMA(closePrices: number[], period: number): number {
    if (closePrices.length < period) {
      return closePrices[closePrices.length - 1] || 0;
    }

    const smaValues = SMA.calculate({
      values: closePrices,
      period
    });

    return smaValues.length > 0 ? smaValues[smaValues.length - 1] : 0;
  }

  calculateIndicators(candleData: CandleData): TechnicalIndicators {
    const closePrices = candleData.c;
    const volumes = candleData.v;

    return {
      rsi: this.calculateRSI(closePrices),
      sma20: this.calculateSMA(closePrices, 20),
      sma50: this.calculateSMA(closePrices, 50),
      volume: volumes[volumes.length - 1] || 0
    };
  }

  isHealthyFinancials(metrics: any): boolean {
    // Define "healthy" criteria
    const checks = {
      hasPositiveRevenue: (metrics.revenue || 0) > 0,
      hasRevenueGrowth: (metrics.revenueGrowth || 0) > 0,
      hasProfitability: (metrics.profitMargin || 0) > 0,
      reasonablePE: (metrics.peRatio || 0) > 0 && (metrics.peRatio || 0) < 100,
      reasonableDebt: (metrics.debtToEquity || 0) < 2
    };

    // Stock must pass at least 3 out of 5 health checks
    const passedChecks = Object.values(checks).filter(Boolean).length;
    return passedChecks >= 3;
  }
}

export default new TechnicalAnalysisService();
