import { Router } from 'express';
import screenerService from '../services/screener';
import stockApi from '../services/stockApi';
import technicalAnalysis from '../services/technicalAnalysis';
import { ScreenerFilters, ChartData } from '../types';

const router = Router();

// Screen for oversold stocks
router.post('/scan', async (req, res) => {
  try {
    const filters: ScreenerFilters = {
      minPrice: req.body.minPrice,
      maxPrice: req.body.maxPrice,
      maxRSI: req.body.maxRSI || 40,
      minMarketCap: req.body.minMarketCap,
      minRevenueGrowth: req.body.minRevenueGrowth,
      minProfitMargin: req.body.minProfitMargin,
      maxPERatio: req.body.maxPERatio
    };

    const results = await screenerService.screenStocks(filters);
    res.json({ success: true, count: results.length, stocks: results });
  } catch (error: any) {
    console.error('Screening error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get chart data for a specific stock
router.get('/chart/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const daysBack = parseInt(req.query.days as string) || 90;

    const candles = await stockApi.getCandles(symbol, 'D', daysBack);

    if (!candles) {
      return res.status(404).json({ success: false, error: 'Chart data not found' });
    }

    // Calculate indicators
    const indicators = technicalAnalysis.calculateIndicators(candles);

    // Format data for charting library
    const chartData: ChartData[] = candles.t.map((timestamp, index) => ({
      time: timestamp,
      open: candles.o[index],
      high: candles.h[index],
      low: candles.l[index],
      close: candles.c[index],
      volume: candles.v[index]
    }));

    res.json({
      success: true,
      symbol,
      data: chartData,
      indicators: {
        rsi: indicators.rsi,
        sma20: indicators.sma20,
        sma50: indicators.sma50
      }
    });
  } catch (error: any) {
    console.error('Chart data error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get stock details
router.get('/stock/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;

    const [quote, profile, financials] = await Promise.all([
      stockApi.getQuote(symbol),
      stockApi.getCompanyProfile(symbol),
      stockApi.getFinancialMetrics(symbol)
    ]);

    if (!quote) {
      return res.status(404).json({ success: false, error: 'Stock not found' });
    }

    res.json({
      success: true,
      stock: {
        symbol,
        name: profile?.name || symbol,
        quote,
        profile,
        financials
      }
    });
  } catch (error: any) {
    console.error('Stock details error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
