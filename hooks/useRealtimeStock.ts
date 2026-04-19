import { useState, useEffect, useCallback } from 'react';
import { getMultipleRealtimePrices, getStockData } from '../lib/stock/yahooFinance';

interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
}

interface UseRealtimeStockReturn {
  prices: Record<string, number>;
  stockData: Record<string, StockData>;
  isLoading: boolean;
  error: Error | null;
  lastUpdate: Date | null;
  refreshPrices: () => Promise<void>;
}

export function useRealtimeStock(symbols: string[]): UseRealtimeStockReturn {
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [stockData, setStockData] = useState<Record<string, StockData>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchPrices = useCallback(async () => {
    if (symbols.length === 0) return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Fetch multiple prices
      const newPrices = await getMultipleRealtimePrices(symbols);
      setPrices(newPrices);
      
      // Fetch detailed stock data
      const detailedData: Record<string, StockData> = {};
      for (const symbol of symbols) {
        const data = await getStockData(symbol);
        if (data) {
          detailedData[symbol] = data;
        }
      }
      setStockData(detailedData);
      setLastUpdate(new Date());
      
    } catch (err) {
      console.error('Error fetching stock prices:', err);
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [symbols]);

  // Auto-refresh setiap 10 detik
  useEffect(() => {
    fetchPrices();
    
    const interval = setInterval(fetchPrices, 10000); // 10 detik
    return () => clearInterval(interval);
  }, [fetchPrices]);

  // Retry logic dengan exponential backoff
  const retryFetch = useCallback(async (attempt = 1) => {
    if (attempt > 3) return;
    
    try {
      await fetchPrices();
    } catch (err) {
      console.error(`Retry attempt ${attempt} failed:`, err);
      const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
      setTimeout(() => retryFetch(attempt + 1), delay);
    }
  }, [fetchPrices]);

  return {
    prices,
    stockData,
    isLoading,
    error,
    lastUpdate,
    refreshPrices: fetchPrices
  };
}

// Hook untuk single stock
export function useSingleStock(symbol: string) {
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchStockData = useCallback(async () => {
    if (!symbol) return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await getStockData(symbol);
      setStockData(data);
      setLastUpdate(new Date());
      
    } catch (err) {
      console.error(`Error fetching stock data for ${symbol}:`, err);
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [symbol]);

  useEffect(() => {
    fetchStockData();
    
    const interval = setInterval(fetchStockData, 5000); // 5 detik untuk single stock
    return () => clearInterval(interval);
  }, [fetchStockData]);

  return {
    stockData,
    isLoading,
    error,
    lastUpdate,
    refresh: fetchStockData
  };
}
