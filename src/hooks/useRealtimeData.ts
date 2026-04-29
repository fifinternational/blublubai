import { useState, useEffect, useCallback } from 'react';
import { YahooFinanceService, StockData, GoldData, SukukData, ReksadanaData } from '../lib/yahooFinance';
import { supabase } from '../lib/supabase';

interface UseRealtimeDataOptions {
  updateInterval?: number;
  autoRefresh?: boolean;
}

export const useRealtimeStocks = (symbols: string[], options: UseRealtimeDataOptions = {}) => {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  const { updateInterval = 15000, autoRefresh = true } = options; // 15 detik untuk real-time lebih responsif

  const fetchStocks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const stockData = await YahooFinanceService.getMultipleStocks(symbols);
      setStocks(stockData);
      setLastUpdate(new Date());
      
      // Simpan ke Supabase untuk backup dan real-time sync
      await Promise.all(
        stockData.map(async (stock) => {
          await supabase
            .from('stock_prices')
            .upsert({
              stock_code: stock.symbol,
              name: stock.name,
              price: stock.price,
              change: stock.change,
              change_percent: stock.changePercent,
              volume: stock.volume,
              market_cap: stock.marketCap,
              pe: stock.pe,
              sector: stock.sector,
              shariah: stock.shariah,
              day_high: stock.dayHigh,
              day_low: stock.dayLow,
              year_high: stock.yearHigh,
              year_low: stock.yearLow,
              avg_volume: stock.avgVolume,
              updated_at: new Date().toISOString()
            }, {
              onConflict: 'stock_code'
            });
        })
      );
      
      console.log(`📈 Updated ${stockData.length} stocks from Yahoo Finance`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stock data');
    } finally {
      setLoading(false);
    }
  }, [symbols]);

  useEffect(() => {
    if (!autoRefresh || symbols.length === 0) return;

    fetchStocks();
    
    const interval = setInterval(fetchStocks, updateInterval);
    
    return () => clearInterval(interval);
  }, [symbols, updateInterval, autoRefresh, fetchStocks]);

  // Subscribe ke Supabase real-time updates
  useEffect(() => {
    const stockPriceSubscription = supabase
      .channel('stock-prices')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'stock_prices' 
        }, 
        (payload) => {
          console.log('📈 Real-time stock update:', payload);
          
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const newPrice = payload.new;
            setStocks(prev => prev.map(stock => 
              stock.symbol === newPrice.stock_code 
                ? { ...stock, ...newPrice }
                : stock
            ));
            setLastUpdate(new Date());
          }
        }
      )
      .subscribe();

    return () => {
      stockPriceSubscription.unsubscribe();
    };
  }, []);

  return { stocks, loading, error, lastUpdate, refetch: fetchStocks };
};

export const useRealtimeGold = (symbol: string = 'GC=F', options: UseRealtimeDataOptions = {}) => {
  const [gold, setGold] = useState<GoldData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  const { updateInterval = 10000, autoRefresh = true } = options; // 10 detik untuk real-time gold price

  const fetchGold = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const goldData = await YahooFinanceService.getGoldData(symbol);
      setGold(goldData);
      setLastUpdate(new Date());
      
      // Simpan ke Supabase
      if (goldData) {
        await supabase
          .from('gold_prices')
          .upsert({
            symbol: goldData.symbol,
            name: goldData.name,
            price: goldData.price,
            change: goldData.change,
            change_percent: goldData.changePercent,
            currency: goldData.currency,
            day_high: goldData.dayHigh,
            day_low: goldData.dayLow,
            year_high: goldData.yearHigh,
            year_low: goldData.yearLow,
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'symbol'
          });
      }
      
      console.log(`🥇 Updated gold price: $${goldData.price}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch gold data');
    } finally {
      setLoading(false);
    }
  }, [symbol]);

  useEffect(() => {
    if (!autoRefresh) return;

    fetchGold();
    
    const interval = setInterval(fetchGold, updateInterval);
    
    return () => clearInterval(interval);
  }, [symbol, updateInterval, autoRefresh, fetchGold]);

  // Subscribe ke Supabase real-time updates
  useEffect(() => {
    const goldSubscription = supabase
      .channel('gold-prices')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'gold_prices' 
        }, 
        (payload) => {
          console.log('🥇 Real-time gold update:', payload);
          
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const newPrice = payload.new;
            setGold(prev => prev ? { ...prev, ...newPrice } : newPrice as GoldData);
            setLastUpdate(new Date());
          }
        }
      )
      .subscribe();

    return () => {
      goldSubscription.unsubscribe();
    };
  }, []);

  return { gold, loading, error, lastUpdate, refetch: fetchGold };
};

export const useRealtimeIndices = (options: UseRealtimeDataOptions = {}) => {
  const [indices, setIndices] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  const { updateInterval = 15000, autoRefresh = true } = options; // 15 detik untuk real-time lebih responsif

  const fetchIndices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [ihsgData, jiiData] = await Promise.all([
        YahooFinanceService.getIndexData('^JKSE'),
        YahooFinanceService.getIndexData('^JII')
      ]);
      
      const indexData = [ihsgData, jiiData].filter(Boolean) as StockData[];
      setIndices(indexData);
      setLastUpdate(new Date());
      
      // Simpan ke Supabase
      await Promise.all(
        indexData.map(async (index) => {
          await supabase
            .from('index_prices')
            .upsert({
              symbol: index.symbol,
              name: index.name,
              price: index.price,
              change: index.change,
              change_percent: index.changePercent,
              volume: index.volume,
              market_cap: index.marketCap,
              sector: index.sector,
              shariah: index.shariah,
              day_high: index.dayHigh,
              day_low: index.dayLow,
              year_high: index.yearHigh,
              year_low: index.yearLow,
              avg_volume: index.avgVolume,
              updated_at: new Date().toISOString()
            }, {
              onConflict: 'symbol'
            });
        })
      );
      
      console.log(`📊 Updated indices: IHSG, JII`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch index data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;

    fetchIndices();
    
    const interval = setInterval(fetchIndices, updateInterval);
    
    return () => clearInterval(interval);
  }, [updateInterval, autoRefresh, fetchIndices]);

  // Subscribe ke Supabase real-time updates
  useEffect(() => {
    const indexSubscription = supabase
      .channel('index-prices')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'index_prices' 
        }, 
        (payload) => {
          console.log('📊 Real-time index update:', payload);
          
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const newIndex = payload.new;
            setIndices(prev => prev.map(index => 
              index.symbol === newIndex.symbol 
                ? { ...index, ...newIndex }
                : index
            ));
            setLastUpdate(new Date());
          }
        }
      )
      .subscribe();

    return () => {
      indexSubscription.unsubscribe();
    };
  }, []);

  return { indices, loading, error, lastUpdate, refetch: fetchIndices };
};

export const useSukukData = () => {
  const [sukuk, setSukuk] = useState<SukukData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSukuk = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const sukukData = await YahooFinanceService.getSukukData();
      setSukuk(sukukData);
      
      console.log(`🏛️ Loaded ${sukukData.length} sukuk instruments`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sukuk data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSukuk();
  }, [fetchSukuk]);

  return { sukuk, loading, error, refetch: fetchSukuk };
};

export const useReksadanaData = () => {
  const [reksadana, setReksadana] = useState<ReksadanaData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReksadana = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const reksadanaData = await YahooFinanceService.getReksadanaData();
      setReksadana(reksadanaData);
      
      console.log(`💼 Loaded ${reksadanaData.length} reksadana syariah`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reksadana data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReksadana();
  }, [fetchReksadana]);

  return { reksadana, loading, error, refetch: fetchReksadana };
};
