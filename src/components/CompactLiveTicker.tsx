import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, Activity, Clock, Circle } from 'lucide-react';
import { useRealtimeStocks, useRealtimeIndices } from '../hooks/useRealtimeData';
import { YahooFinanceService } from '../lib/yahooFinance';

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  lastUpdate: Date;
  isLive: boolean;
  type: 'index' | 'stock' | 'commodity' | 'currency';
}

const CompactLiveTicker: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState<'OPEN' | 'CLOSED'>('OPEN');
  const [goldPrice, setGoldPrice] = useState<any>(null);
  const [usdIdr, setUsdIdr] = useState<any>(null);
  
  // Real-time data dari Yahoo Finance
  const { stocks } = useRealtimeStocks(['BRIS', 'TLKM', 'ADRO', 'BBCA'], { updateInterval: 15000 });
  const { indices } = useRealtimeIndices({ updateInterval: 15000 });
  
  // Fetch gold price
  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const gold = await YahooFinanceService.getGoldData('GC=F');
        if (gold) {
          setGoldPrice(gold);
        }
      } catch (error) {
        console.error('Error fetching gold price:', error);
      }
    };
    
    fetchGoldPrice();
    const interval = setInterval(fetchGoldPrice, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);
  
  // Fetch USD/IDR
  useEffect(() => {
    const fetchUsdIdr = async () => {
      try {
        const result = await YahooFinanceService.getStockData('USDIDR=X');
        if (result) {
          setUsdIdr(result);
        }
      } catch (error) {
        console.error('Error fetching USD/IDR:', error);
      }
    };
    
    fetchUsdIdr();
    const interval = setInterval(fetchUsdIdr, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);
  
  // Combine all data for ticker
  const tickerData: TickerItem[] = [
    ...(indices.map(index => ({
      symbol: index.symbol.replace('^', ''),
      price: index.price,
      change: index.change,
      changePercent: index.changePercent,
      volume: index.volume,
      lastUpdate: new Date(),
      isLive: true,
      type: 'index' as const
    }))),
    ...(goldPrice ? [{
      symbol: 'XAU',
      price: goldPrice.price * 32000, // Convert USD to IDR (approximate)
      change: goldPrice.change * 32000,
      changePercent: goldPrice.changePercent,
      volume: '150K',
      lastUpdate: new Date(),
      isLive: true,
      type: 'commodity' as const
    }] : []),
    ...(usdIdr ? [{
      symbol: 'USD/IDR',
      price: usdIdr.price,
      change: usdIdr.change,
      changePercent: usdIdr.changePercent,
      volume: '5.2B',
      lastUpdate: new Date(),
      isLive: true,
      type: 'currency' as const
    }] : []),
    ...(stocks.map(stock => ({
      symbol: stock.symbol,
      price: stock.price,
      change: stock.change,
      changePercent: stock.changePercent,
      volume: stock.volume,
      lastUpdate: new Date(),
      isLive: true,
      type: 'stock' as const
    })))
  ];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Update time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      // Update market status based on Indonesian market hours
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      // Weekend check
      if (day === 0 || day === 6) {
        setMarketStatus('CLOSED');
      } else if ((hours >= 9 && hours < 12) || (hours >= 13 && hours < 16)) {
        setMarketStatus('OPEN');
      } else {
        setMarketStatus('CLOSED');
      }
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Real-time data now handled by Yahoo Finance hooks

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: false 
    });
  };

  const formatPrice = (symbol: string, price: number) => {
    if (symbol === 'XAU') {
      return `Rp ${price.toLocaleString('id-ID', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}`;
    } else if (symbol === 'USD/IDR') {
      return `Rp ${price.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (symbol.includes('IHSG') || symbol.includes('JII')) {
      return price.toLocaleString('id-ID', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    } else {
      return price.toLocaleString('id-ID', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'index':
        return <Activity size={10} className="text-[var(--text-muted)]" />;
      case 'commodity':
        return <Circle size={10} className="text-yellow-500" />;
      case 'currency':
        return <TrendingUp size={10} className="text-blue-500" />;
      default:
        return <TrendingUp size={10} className="text-[var(--text-muted)]" />;
    }
  };

  return (
    <div className="bg-gradient-to-r from-black via-[var(--bg-secondary)] to-black border-y-2 border-red-500/50 h-12 flex items-center overflow-hidden relative shadow-lg">
      {/* Animated Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent animate-pulse" />
      
      {/* Left Side - Enhanced Live Indicator and Market Status */}
      <div className="flex items-center gap-4 px-4 h-full bg-black/80 backdrop-blur-sm border-r border-red-500/30 flex-shrink-0 z-10">
        {/* Enhanced Live Indicator */}
        <div className="flex items-center gap-2 bg-red-500/20 px-2 py-1 rounded-full border border-red-500/50">
          <div className="relative">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          </div>
          <span className="text-xs font-black text-red-500 uppercase tracking-wider">Indonesia</span>
        </div>
        
        {/* Market Status */}
        <div className="flex items-center gap-2 bg-black/50 px-2 py-1 rounded border border-[var(--border-color)]">
          <div className={`w-2 h-2 rounded-full ${marketStatus === 'OPEN' ? 'bg-green-500 animate-pulse' : 'bg-red-500 animate-pulse'}`} />
          <span className={`text-xs font-bold ${marketStatus === 'OPEN' ? 'text-green-400' : 'text-red-400'}`}>
            {marketStatus === 'OPEN' ? 'IDX OPEN' : 'IDX CLOSED'}
          </span>
        </div>

        {/* Current Time */}
        <div className="flex items-center gap-2 bg-black/30 px-2 py-1 rounded">
          <Clock size={12} className="text-teal-400" />
          <span className="text-xs text-teal-400 font-mono font-bold">
            {formatTime(currentTime)} WIB
          </span>
        </div>
      </div>

      {/* Right Side - Enhanced Scrolling Ticker */}
      <div className="flex-1 relative overflow-hidden h-full bg-black/40">
        {/* Enhanced Gradient Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />
        
        {/* Scanning Line Effect */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent opacity-60 animate-scan" />

        {/* Enhanced Ticker Items Container */}
        <div 
          ref={scrollRef}
          className={`flex items-center h-full ${isPaused ? '' : 'animate-scroll-ticker'}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Double the items for continuous scroll */}
          {[...tickerData, ...tickerData].map((item, index) => (
            <div
              key={`${item.symbol}-${index}`}
              className={`flex items-center gap-3 px-4 py-2 whitespace-nowrap hover:bg-white/5 transition-all duration-300 cursor-pointer min-w-fit border-r border-white/10 relative group ${
                item.changePercent >= 0 ? 'hover:border-green-500/30' : 'hover:border-red-500/30'
              }`}
            >
              {/* Symbol and Icon */}
              <div className="flex items-center gap-2 min-w-fit">
                <span className={`font-black text-sm font-mono ${
                  item.type === 'index' ? 'text-teal-400' : 
                  item.type === 'commodity' ? 'text-yellow-400' : 
                  item.type === 'currency' ? 'text-blue-400' : 
                  'text-white'
                }`}>{item.symbol}</span>
                {getItemIcon(item.type)}
                {item.isLive && (
                  <div className="relative">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-75" />
                  </div>
                )}
              </div>

              {/* Enhanced Price */}
              <span className={`text-sm font-mono min-w-fit font-bold ${
                item.changePercent >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {formatPrice(item.symbol, item.price)}
              </span>
              
              {/* Enhanced Change with Arrow */}
              <div className={`flex items-center gap-1 min-w-fit px-2 py-0.5 rounded ${
                item.changePercent >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {item.changePercent >= 0 ? (
                  <TrendingUp size={10} className="animate-bounce" />
                ) : (
                  <TrendingDown size={10} className="animate-bounce" />
                )}
                <span className="text-xs font-bold">
                  {item.changePercent > 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                </span>
              </div>
              
              {/* Volume */}
              <span className="text-xs text-gray-400 font-mono min-w-fit bg-black/30 px-2 py-0.5 rounded">
                Vol: {item.volume}
              </span>
              
              {/* Last Update */}
              <span className="text-xs text-gray-500 font-mono min-w-fit">
                {formatTime(item.lastUpdate).split(':').slice(1, 3).join(':')}
              </span>
              
              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none ${
                item.changePercent >= 0 ? 'bg-green-500' : 'bg-red-500'
              }`} />
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Pause Indicator */}
      {isPaused && (
        <div className="absolute top-2 right-2 bg-red-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black text-white border border-red-500 z-20 animate-pulse">
          ⏸ PAUSED
        </div>
      )}

      {/* Enhanced CSS for animations */}
      <style jsx>{`
        @keyframes scroll-ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes scan {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        
        @keyframes glow-pulse {
          0%, 100% {
            box-shadow: 0 0 5px rgba(239, 68, 68, 0.5);
          }
          50% {
            box-shadow: 0 0 20px rgba(239, 68, 68, 0.8), 0 0 30px rgba(239, 68, 68, 0.4);
          }
        }
        
        .animate-scroll-ticker {
          animation: scroll-ticker 45s linear infinite;
        }
        
        .animate-scroll-ticker:hover {
          animation-play-state: paused;
        }
        
        .animate-scan {
          animation: scan 3s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow-pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CompactLiveTicker;
