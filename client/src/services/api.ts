import axios from 'axios';
import { ScreenedStock, ScreenerFilters, ChartResponse } from '../types';

const API_BASE = '/api';

export const screenStocks = async (filters: ScreenerFilters): Promise<ScreenedStock[]> => {
  const response = await axios.post(`${API_BASE}/screener/scan`, filters);
  return response.data.stocks;
};

export const getChartData = async (symbol: string, days: number = 90): Promise<ChartResponse> => {
  const response = await axios.get(`${API_BASE}/screener/chart/${symbol}`, {
    params: { days }
  });
  return response.data;
};

export const getStockDetails = async (symbol: string) => {
  const response = await axios.get(`${API_BASE}/screener/stock/${symbol}`);
  return response.data;
};
