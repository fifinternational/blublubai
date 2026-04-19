import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, Circle } from 'lucide-react';

interface TickerItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  type?: 'stock' | 'commodity' | 'sukuk';
  unit?: string;
}

const TICKER_DATA: TickerItem[] = [
  { symbol: 'ADRO', name: 'Adaro Energy', price: 2750, change: 110, changePercent: 4.17, type: 'stock' },
  { symbol: 'EMAS', name: 'Emas Antam', price: 1458900, change: 12500, changePercent: 0.86, type: 'commodity', unit: '/gram' },
  { symbol: 'SR020', name: 'Sukuk Ritel SR020', price: 100.25, change: 0.15, changePercent: 0.15, type: 'sukuk', unit: '%' },
];

interface MarketTickerProps {
  lang?: 'id' | 'en';
}

const MarketTicker: React.FC<MarketTickerProps> = ({ lang = 'id' }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState<'OPEN' | 'CLOSED'>('CLOSED');
  const [tickerData, setTickerData] = useState(TICKER_DATA);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const day = now.getDay();
      const hours = now.getHours();
      
      // Simple market status logic for Indonesia Stock Exchange
      if (day >= 1 && day <= 5 && hours >= 9 && hours < 15) {
        setMarketStatus('OPEN');
      } else {
        setMarketStatus('CLOSED');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prevData => 
        prevData.map(item => {
          const changeAmount = (Math.random() - 0.5) * 50;
          const newPrice = Math.max(1, item.price + changeAmount);
          const newChange = newPrice - (item.price - item.change);
          const newChangePercent = (newChange / (item.price - item.change)) * 100;
          
          return {
            ...item,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatPrice = (item: TickerItem) => {
    if (item.type === 'commodity') {
      return `Rp ${(item.price / 1000).toFixed(1)}K`;
    }
    if (item.type === 'sukuk') {
      return `${item.price.toFixed(2)}%`;
    }
    return `Rp ${item.price.toLocaleString('id-ID')}`;
  };

  const formatChange = (item: TickerItem) => {
    if (item.type === 'commodity') {
      return `${(item.change / 1000).toFixed(1)}K`;
    }
    if (item.type === 'sukuk') {
      return `${item.change > 0 ? '+' : ''}${item.change.toFixed(2)}%`;
    }
    return `${item.change > 0 ? '+' : ''}${item.change.toLocaleString('id-ID')}`;
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-y border-gray-700 shadow-lg">
      <div className="flex items-center h-12">
        {/* Market Status & Time Section - Kiri */}
        <div className="flex items-center gap-6 px-6 py-2 border-r border-gray-700 bg-black/50 backdrop-blur-sm">
          {/* Status Indicator */}
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${
              marketStatus === 'OPEN' ? 'bg-green-500 animate-pulse shadow-lg shadow-green-500/50' : 'bg-red-500 shadow-lg shadow-red-500/50'
            }`} />
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase border ${
              marketStatus === 'OPEN' 
                ? 'bg-green-500/20 text-green-400 border-green-500/40' 
                : 'bg-red-500/20 text-red-400 border-red-500/40'
            }`}>
              {marketStatus === 'OPEN' ? 'PASAR BUKA' : 'PASAR TUTUP'}
            </span>
          </div>

          {/* Time Display */}
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-cyan-400" />
            <span className="text-cyan-300 font-mono text-sm font-bold">
              {currentTime.toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: false 
              })}
            </span>
            <span className="text-cyan-400 text-xs font-bold bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
              WIB
            </span>
          </div>

          {/* Market Index */}
          <div className="flex items-center gap-2 bg-gray-800/50 px-3 py-1.5 rounded-lg border border-gray-600">
            <span className="text-gray-300 text-xs font-bold">IHSG</span>
            <span className="text-white font-mono text-sm font-bold">7,250.42</span>
            <span className="text-green-400 font-mono text-xs font-bold">+0.85%</span>
          </div>
        </div>

        {/* Ticker Data Section - Scrolling */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-r from-black/30 to-transparent">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div className="flex animate-scroll py-2">
            {tickerData.concat(tickerData).map((item, index) => (
              <div 
                key={`${item.symbol}-${index}`}
                className="flex items-center gap-4 px-6 py-2 whitespace-nowrap hover:bg-white/5 transition-colors cursor-pointer min-w-fit border-r border-gray-700/30"
              >
                {/* Symbol */}
                <div className="flex items-center gap-2 min-w-fit">
                  <div className={`w-2 h-2 rounded-full ${
                    item.change >= 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                  }`} />
                  <span className="text-white font-bold text-sm font-mono">{item.symbol}</span>
                </div>
                
                {/* Price and Change */}
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300 font-bold text-sm">
                    {formatPrice(item)}
                  </span>
                  <div className="flex items-center gap-1">
                    {item.change >= 0 ? (
                      <TrendingUp size={12} className="text-green-400" />
                    ) : (
                      <TrendingDown size={12} className="text-red-400" />
                    )}
                    <span className={`text-xs font-bold ${
                      item.change >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {item.change >= 0 ? '+' : ''}{formatChange(item)} ({item.changePercent >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;
