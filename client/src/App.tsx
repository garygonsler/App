import { useState } from 'react';
import FilterPanel from './components/FilterPanel';
import StockList from './components/StockList';
import StockChart from './components/StockChart';
import { ScreenedStock, ScreenerFilters } from './types';
import { screenStocks } from './services/api';

function App() {
  const [stocks, setStocks] = useState<ScreenedStock[]>([]);
  const [selectedStock, setSelectedStock] = useState<ScreenedStock | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleScreen = async (filters: ScreenerFilters) => {
    setLoading(true);
    setError(null);
    setStocks([]);
    setSelectedStock(null);

    try {
      const results = await screenStocks(filters);
      setStocks(results);

      if (results.length === 0) {
        setError('No stocks found matching your criteria. Try adjusting the filters.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to screen stocks. Please try again.');
      console.error('Screening error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStock = (stock: ScreenedStock) => {
    setSelectedStock(stock);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-blue-400">Stock Screener</h1>
          <p className="text-slate-400 mt-2">Find oversold stocks with healthy financials</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filter Panel */}
          <div className="lg:col-span-1">
            <FilterPanel onScreen={handleScreen} loading={loading} />
          </div>

          {/* Results and Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Loading State */}
            {loading && (
              <div className="bg-slate-800 rounded-lg p-8 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
                <p className="mt-4 text-slate-400">Scanning stocks... This may take a few moments.</p>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4">
                <p className="text-red-400">{error}</p>
              </div>
            )}

            {/* Results */}
            {!loading && stocks.length > 0 && (
              <>
                <div className="bg-slate-800 rounded-lg p-4">
                  <h2 className="text-xl font-semibold mb-4">
                    Found {stocks.length} Oversold Stock{stocks.length !== 1 ? 's' : ''}
                  </h2>
                  <StockList
                    stocks={stocks}
                    selectedStock={selectedStock}
                    onSelectStock={handleSelectStock}
                  />
                </div>

                {selectedStock && (
                  <div className="bg-slate-800 rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-4">
                      {selectedStock.name} ({selectedStock.symbol})
                    </h2>
                    <StockChart symbol={selectedStock.symbol} />
                  </div>
                )}
              </>
            )}

            {/* Empty State */}
            {!loading && !error && stocks.length === 0 && (
              <div className="bg-slate-800 rounded-lg p-8 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-slate-400">No results yet</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Set your filters and click "Scan Market" to find oversold stocks
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
