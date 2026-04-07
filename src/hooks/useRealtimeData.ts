// Frontend Real-time Data Hook
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useRealtimeData = () => {
  const [stockPrices, setStockPrices] = useState({});
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    // Subscribe to real-time stock price updates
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
            setStockPrices(prev => ({
              ...prev,
              [newPrice.stock_code]: newPrice
            }));
            setLastUpdate(new Date());
          }
        }
      )
      .subscribe();

    // Subscribe to chat messages
    const chatSubscription = supabase
      .channel('chat-general')
      .on('postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'chat_messages',
          filter: 'room=eq.general'
        }, 
        (payload) => {
          console.log('💬 New chat message:', payload.new);
          // Handle new chat message
        }
      )
      .subscribe();

    // Initial data load
    const loadInitialData = async () => {
      try {
        const { data: stocks } = await supabase
          .from('stock_prices')
          .select('*')
          .order('updated_at', { ascending: false })
          .limit(20);

        if (stocks) {
          const priceMap = {};
          stocks.forEach(stock => {
            priceMap[stock.stock_code] = stock;
          });
          setStockPrices(priceMap);
        }

        console.log('📊 Initial stock data loaded:', stocks?.length || 0);
      } catch (error) {
        console.error('❌ Error loading initial data:', error);
      }
    };

    loadInitialData();

    // Cleanup
    return () => {
      stockPriceSubscription.unsubscribe();
      chatSubscription.unsubscribe();
    };
  }, []);

  // Auto-refresh every 30 seconds as fallback
  useEffect(() => {
    const refreshInterval = setInterval(async () => {
      try {
        const { data: latestPrices } = await supabase
          .from('stock_prices')
          .select('*')
          .order('updated_at', { ascending: false })
          .limit(10);

        if (latestPrices) {
          const priceMap = {};
          latestPrices.forEach(stock => {
            priceMap[stock.stock_code] = stock;
          });
          setStockPrices(priceMap);
          setLastUpdate(new Date());
        }
      } catch (error) {
        console.error('❌ Error refreshing data:', error);
      }
    }, 30000); // Every 30 seconds

    return () => clearInterval(refreshInterval);
  }, []);

  return {
    stockPrices,
    lastUpdate,
    isConnected: !!lastUpdate
  };
};
