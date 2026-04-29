import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchRealTimeQuote, StockPrice } from '../lib/stock/yahooFinance';

interface UseRealtimeDataStreamOptions {
  symbols: string[];
  updateInterval?: number; // in milliseconds
  maxRetries?: number;
  retryDelay?: number; // in milliseconds
  enableOptimization?: boolean;
}

interface RealtimeDataStream {
  data: Record<string, StockPrice>;
  isConnected: boolean;
  lastUpdate: Date | null;
  error: string | null;
  reconnectAttempts: number;
  subscribe: (symbols: string[]) => void;
  unsubscribe: (symbols: string[]) => void;
  refresh: () => Promise<void>;
}

export const useRealtimeDataStream = ({
  symbols,
  updateInterval = 5000, // 5 seconds default
  maxRetries = 3,
  retryDelay = 1000,
  enableOptimization = true
}: UseRealtimeDataStreamOptions): RealtimeDataStream => {
  const [data, setData] = useState<Record<string, StockPrice>>({});
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const subscribedSymbolsRef = useRef<Set<string>>(new Set(symbols));
  const lastFetchRef = useRef<Record<string, number>>({});
  const retryCountRef = useRef(0);

  // Optimized fetching with caching
  const fetchWithOptimization = useCallback(async (symbolsToFetch: string[]) => {
    if (!enableOptimization) {
      return fetchAllSymbols(symbolsToFetch);
    }

    const now = Date.now();
    const symbolsToActuallyFetch: string[] = [];
    
    // Only fetch symbols that haven't been updated recently
    for (const symbol of symbolsToFetch) {
      const lastFetch = lastFetchRef.current[symbol] || 0;
      if (now - lastFetch >= updateInterval) {
        symbolsToActuallyFetch.push(symbol);
      }
    }

    if (symbolsToActuallyFetch.length === 0) {
      return data;
    }

    return fetchAllSymbols(symbolsToActuallyFetch);
  }, [data, updateInterval, enableOptimization]);

  const fetchAllSymbols = useCallback(async (symbolsToFetch: string[]) => {
    try {
      setError(null);
      setIsConnected(true);
      
      const promises = symbolsToFetch.map(async (symbol) => {
        try {
          const quote = await fetchRealTimeQuote(symbol);
          if (quote) {
            lastFetchRef.current[symbol] = Date.now();
            return { symbol, data: quote };
          }
          return null;
        } catch (err) {
          console.error(`Failed to fetch ${symbol}:`, err);
          return null;
        }
      });

      const results = await Promise.allSettled(promises);
      const newData: Record<string, StockPrice> = { ...data };
      
      results.forEach((result) => {
        if (result.status === 'fulfilled' && result.value) {
          const { symbol, data: quoteData } = result.value;
          newData[symbol] = quoteData;
        }
      });

      setData(newData);
      setLastUpdate(new Date());
      retryCountRef.current = 0;
      setReconnectAttempts(0);
      
      return newData;
    } catch (err) {
      const errorMessage = `Failed to fetch data: ${err instanceof Error ? err.message : 'Unknown error'}`;
      setError(errorMessage);
      setIsConnected(false);
      
      // Retry logic
      if (retryCountRef.current < maxRetries) {
        retryCountRef.current++;
        setReconnectAttempts(prev => prev + 1);
        
        setTimeout(() => {
          fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
        }, retryDelay * retryCountRef.current);
      }
      
      throw err;
    }
  }, [data, maxRetries, retryDelay, fetchWithOptimization]);

  const subscribe = useCallback((newSymbols: string[]) => {
    const symbolsToAdd = newSymbols.filter(symbol => !subscribedSymbolsRef.current.has(symbol));
    symbolsToAdd.forEach(symbol => subscribedSymbolsRef.current.add(symbol));
    
    if (symbolsToAdd.length > 0) {
      fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
    }
  }, [fetchWithOptimization]);

  const unsubscribe = useCallback((symbolsToRemove: string[]) => {
    symbolsToRemove.forEach(symbol => {
      subscribedSymbolsRef.current.delete(symbol);
      delete lastFetchRef.current[symbol];
      setData(prev => {
        const newData = { ...prev };
        delete newData[symbol];
        return newData;
      });
    });
  }, []);

  const refresh = useCallback(async () => {
    // Force refresh all subscribed symbols
    lastFetchRef.current = {}; // Clear cache
    await fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
  }, [fetchWithOptimization]);

  // Set up interval for periodic updates
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (subscribedSymbolsRef.current.size > 0) {
      // Initial fetch
      fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
      
      // Set up periodic updates
      intervalRef.current = setInterval(() => {
        fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
      }, updateInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [symbols, updateInterval, fetchWithOptimization]);

  // Handle page visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Pause updates when page is hidden
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      } else {
        // Resume updates when page is visible
        if (subscribedSymbolsRef.current.size > 0 && !intervalRef.current) {
          intervalRef.current = setInterval(() => {
            fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
          }, updateInterval);
          
          // Refresh immediately when page becomes visible
          fetchWithOptimization(Array.from(subscribedSymbolsRef.current));
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [updateInterval, fetchWithOptimization]);

  return {
    data,
    isConnected,
    lastUpdate,
    error,
    reconnectAttempts,
    subscribe,
    unsubscribe,
    refresh
  };
};

// Hook for single symbol with optimized caching
export const useRealtimeSingleStock = (symbol: string, updateInterval = 5000) => {
  const { data, isConnected, lastUpdate, error, reconnectAttempts, subscribe, unsubscribe, refresh } = 
    useRealtimeDataStream({
      symbols: [symbol],
      updateInterval,
      enableOptimization: true
    });

  const stockData = data[symbol];

  return {
    stockData,
    isConnected,
    lastUpdate,
    error,
    reconnectAttempts,
    refresh
  };
};

// Hook for multiple symbols with batch optimization
export const useRealtimeMultipleStocks = (symbols: string[], updateInterval = 5000) => {
  const { data, isConnected, lastUpdate, error, reconnectAttempts, subscribe, unsubscribe, refresh } = 
    useRealtimeDataStream({
      symbols,
      updateInterval,
      enableOptimization: true
    });

  return {
    stocksData: data,
    isConnected,
    lastUpdate,
    error,
    reconnectAttempts,
    subscribe,
    unsubscribe,
    refresh
  };
};
