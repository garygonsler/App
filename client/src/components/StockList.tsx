import { ScreenedStock } from '../types';

interface StockListProps {
  stocks: ScreenedStock[];
  selectedStock: ScreenedStock | null;
  onSelectStock: (stock: ScreenedStock) => void;
}

function StockList({ stocks, selectedStock, onSelectStock }: StockListProps) {
  const formatNumber = (num: number, decimals: number = 2): string => {
    return num.toFixed(decimals);
  };

  const formatLargeNumber = (num: number): string => {
    if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(2)}B`;
    } else if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(2)}M`;
    }
    return `$${num.toFixed(0)}`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="text-left py-3 px-4 font-medium text-slate-400">Symbol</th>
            <th className="text-left py-3 px-4 font-medium text-slate-400">Name</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">Price</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">RSI</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">Change</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">Market Cap</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">P/E</th>
            <th className="text-right py-3 px-4 font-medium text-slate-400">Rev Growth</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => (
            <tr
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className={`border-b border-slate-700 cursor-pointer transition-colors ${
                selectedStock?.symbol === stock.symbol
                  ? 'bg-blue-900/30'
                  : 'hover:bg-slate-700/50'
              }`}
            >
              <td className="py-3 px-4 font-semibold text-blue-400">
                {stock.symbol}
              </td>
              <td className="py-3 px-4 max-w-xs truncate">
                {stock.name}
              </td>
              <td className="py-3 px-4 text-right font-medium">
                ${formatNumber(stock.price)}
              </td>
              <td className="py-3 px-4 text-right">
                <span className={`font-semibold ${
                  stock.rsi <= 30 ? 'text-red-400' : 'text-orange-400'
                }`}>
                  {formatNumber(stock.rsi, 1)}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <span className={stock.change >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {stock.change >= 0 ? '+' : ''}{formatNumber(stock.change)}
                  ({formatNumber(stock.percentChange, 1)}%)
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                {formatLargeNumber(stock.marketCap)}
              </td>
              <td className="py-3 px-4 text-right">
                {formatNumber(stock.peRatio, 1)}
              </td>
              <td className="py-3 px-4 text-right">
                <span className={stock.revenueGrowth >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {formatNumber(stock.revenueGrowth, 1)}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockList;
