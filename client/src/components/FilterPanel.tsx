import { useState } from 'react';
import { ScreenerFilters } from '../types';

interface FilterPanelProps {
  onScreen: (filters: ScreenerFilters) => void;
  loading: boolean;
}

function FilterPanel({ onScreen, loading }: FilterPanelProps) {
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [maxRSI, setMaxRSI] = useState<string>('40');
  const [minMarketCap, setMinMarketCap] = useState<string>('');
  const [minRevenueGrowth, setMinRevenueGrowth] = useState<string>('5');
  const [minProfitMargin, setMinProfitMargin] = useState<string>('0');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const filters: ScreenerFilters = {
      maxRSI: parseFloat(maxRSI) || 40,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      minMarketCap: minMarketCap ? parseFloat(minMarketCap) * 1000000 : undefined,
      minRevenueGrowth: minRevenueGrowth ? parseFloat(minRevenueGrowth) : undefined,
      minProfitMargin: minProfitMargin ? parseFloat(minProfitMargin) : undefined,
    };

    onScreen(filters);
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6 sticky top-4">
      <h2 className="text-xl font-semibold mb-4 text-blue-400">Screening Criteria</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* RSI Filter */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Maximum RSI (Oversold Threshold)
          </label>
          <input
            type="number"
            value={maxRSI}
            onChange={(e) => setMaxRSI(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            min="0"
            max="100"
            step="0.1"
          />
          <p className="text-xs text-slate-500 mt-1">Default: 40 (strongly oversold)</p>
        </div>

        {/* Price Range */}
        <div className="border-t border-slate-700 pt-4">
          <h3 className="font-medium mb-3 text-slate-300">Price Range</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-2">Min Price ($)</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Any"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Max Price ($)</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Any"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        </div>

        {/* Financial Health */}
        <div className="border-t border-slate-700 pt-4">
          <h3 className="font-medium mb-3 text-slate-300">Financial Health</h3>

          <div>
            <label className="block text-sm mb-2">
              Min Market Cap (Millions $)
            </label>
            <input
              type="number"
              value={minMarketCap}
              onChange={(e) => setMinMarketCap(e.target.value)}
              placeholder="Any"
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              min="0"
            />
          </div>

          <div className="mt-3">
            <label className="block text-sm mb-2">
              Min Revenue Growth (%)
            </label>
            <input
              type="number"
              value={minRevenueGrowth}
              onChange={(e) => setMinRevenueGrowth(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              step="0.1"
            />
          </div>

          <div className="mt-3">
            <label className="block text-sm mb-2">
              Min Profit Margin (%)
            </label>
            <input
              type="number"
              value={minProfitMargin}
              onChange={(e) => setMinProfitMargin(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              step="0.1"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          {loading ? 'Scanning...' : 'Scan Market'}
        </button>
      </form>

      <div className="mt-6 p-4 bg-slate-900 rounded-lg">
        <h4 className="text-sm font-medium mb-2 text-slate-400">How it works:</h4>
        <ul className="text-xs text-slate-500 space-y-1">
          <li>• RSI ≤ 40 indicates oversold conditions</li>
          <li>• Screens for healthy financials and growth</li>
          <li>• Click on any stock to view technical chart</li>
          <li>• Results sorted by RSI (most oversold first)</li>
        </ul>
      </div>
    </div>
  );
}

export default FilterPanel;
