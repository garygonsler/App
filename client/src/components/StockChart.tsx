import { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi } from 'lightweight-charts';
import { getChartData } from '../services/api';
import { ChartResponse } from '../types';

interface StockChartProps {
  symbol: string;
}

function StockChart({ symbol }: StockChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);

  const [chartData, setChartData] = useState<ChartResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getChartData(symbol);
        setChartData(data);
      } catch (err: any) {
        setError('Failed to load chart data');
        console.error('Chart error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [symbol]);

  useEffect(() => {
    if (!chartContainerRef.current || !chartData || loading) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#1e293b' },
        textColor: '#e2e8f0',
      },
      grid: {
        vertLines: { color: '#334155' },
        horzLines: { color: '#334155' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    });

    chartRef.current = chart;

    // Add candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#ef4444',
      borderUpColor: '#10b981',
      borderDownColor: '#ef4444',
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    });

    candlestickSeriesRef.current = candlestickSeries;

    // Add volume series
    const volumeSeries = chart.addHistogramSeries({
      color: '#3b82f6',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: '',
    });

    volumeSeriesRef.current = volumeSeries;

    // Set data
    const formattedData = chartData.data.map(d => ({
      time: d.time,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    const volumeData = chartData.data.map(d => ({
      time: d.time,
      value: d.volume,
      color: d.close >= d.open ? '#10b98150' : '#ef444450',
    }));

    candlestickSeries.setData(formattedData);
    volumeSeries.setData(volumeData);

    // Fit content
    chart.timeScale().fitContent();

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [chartData, loading]);

  if (loading) {
    return (
      <div className="chart-container flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
          <p className="mt-2 text-slate-400">Loading chart...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="chart-container flex items-center justify-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {chartData && (
        <div className="mb-4 grid grid-cols-3 gap-4 p-4 bg-slate-900 rounded-lg">
          <div>
            <p className="text-xs text-slate-500">RSI (14)</p>
            <p className={`text-lg font-semibold ${
              chartData.indicators.rsi <= 30 ? 'text-red-400' :
              chartData.indicators.rsi <= 40 ? 'text-orange-400' : 'text-slate-300'
            }`}>
              {chartData.indicators.rsi.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">SMA (20)</p>
            <p className="text-lg font-semibold text-slate-300">
              ${chartData.indicators.sma20.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">SMA (50)</p>
            <p className="text-lg font-semibold text-slate-300">
              ${chartData.indicators.sma50.toFixed(2)}
            </p>
          </div>
        </div>
      )}

      <div ref={chartContainerRef} className="chart-container" />

      <div className="mt-2 text-xs text-slate-500">
        <p>Green = Bullish candle | Red = Bearish candle | Blue histogram = Volume</p>
      </div>
    </div>
  );
}

export default StockChart;
