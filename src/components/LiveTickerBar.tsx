import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  lastUpdate: Date;
  isLive: boolean;
}

const LiveTickerBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tickerData, setTickerData] = useState<TickerItem[]>([
    { symbol: 'IHSG', price: 7250, change: 125, changePercent: 1.75, volume: '2.1B', lastUpdate: new Date(), isLive: true },
    { symbol: 'JII', price: 580, change: 15, changePercent: 2.65, volume: '450M', lastUpdate: new Date(), isLive: true },
    { symbol: 'XAU', price: 1458900, change: 12500, changePercent: 0.86, volume: '150K', lastUpdate: new Date(), isLive: true },
    { symbol: 'USD/IDR', price: 15850, change: -75, changePercent: -0.47, volume: '5.2B', lastUpdate: new Date(), isLive: true },
    { symbol: 'BRIS', price: 2450, change: 40, changePercent: 1.66, volume: '45.2M', lastUpdate: new Date(), isLive: true },
    { symbol: 'TLKM', price: 3820, change: -20, changePercent: -0.52, volume: '82.1M', lastUpdate: new Date(), isLive: true },
    { symbol: 'ADRO', price: 2750, change: 110, changePercent: 4.17, volume: '120.5M', lastUpdate: new Date(), isLive: true },
    { symbol: 'BBCA', price: 9850, change: 125, changePercent: 1.28, volume: '95.2M', lastUpdate: new Date(), isLive: true },
  ]);

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prev => prev.map(item => {
        // More realistic price movements
        const priceChange = (Math.random() - 0.5) * (item.price * 0.002); // 0.2% max change
        const newPrice = item.price + priceChange;
        const newChange = newPrice - (item.price - item.change);
        const newChangePercent = (newChange / (item.price - item.change)) * 100;
        
        return {
          ...item,
          price: newPrice,
          change: newChange,
          changePercent: newChangePercent,
          lastUpdate: new Date(),
          isLive: true
        };
      }));
    }, 2000); // Update every 2 seconds for more live feeling

    return () => clearInterval(interval);
  }, []);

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
      return `Rp ${price.toLocaleString('id-ID')}`;
    } else if (symbol === 'USD/IDR') {
      return `Rp ${price.toLocaleString('id-ID')}`;
    } else {
      return price.toLocaleString('id-ID');
    }
  };

  return (
    <div className="bg-black text-white py-3 border-t border-b border-gray-800">
      {/* Header with live indicator and time */}
      <div className="flex items-center justify-between px-4 mb-2">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Activity size={12} className="text-red-500 animate-pulse" />
            <span className="text-xs font-bold text-red-500">LIVE</span>
          </div>
          <span className="text-xs text-gray-400">Market Data</span>
        </div>
        <div className="text-xs text-gray-400 font-mono">
          {formatTime(currentTime)} WIB
        </div>
      </div>

      {/* Ticker content */}
      <div className="overflow-hidden">
        <div className="flex items-center space-x-6 animate-scroll">
          {tickerData.map((item, index) => (
            <div key={index} className="flex items-center space-x-3 whitespace-nowrap px-3 py-1 hover:bg-gray-900 rounded transition-colors">
              {/* Symbol and live indicator */}
              <div className="flex items-center space-x-1">
                <span className="font-bold text-sm text-white">{item.symbol}</span>
                {item.isLive && (
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                )}
              </div>
              
              {/* Price */}
              <span className="text-sm font-mono text-white">
                {formatPrice(item.symbol, item.price)}
              </span>
              
              {/* Change */}
              <div className="flex items-center space-x-1">
                {item.change >= 0 ? (
                  <TrendingUp size={10} className="text-green-400" />
                ) : (
                  <TrendingDown size={10} className="text-red-400" />
                )}
                <span className={`text-xs font-bold ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                </span>
              </div>
              
              {/* Volume */}
              <span className="text-xs text-gray-400 font-mono">
                Vol: {item.volume}
              </span>
              
              {/* Last update time */}
              <span className="text-xs text-gray-500 font-mono">
                {formatTime(item.lastUpdate)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Market status indicator */}
      <div className="flex items-center justify-between px-4 mt-2 pt-2 border-t border-gray-800">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-green-400">Market Open</span>
          </div>
          <span className="text-xs text-gray-400">IDX</span>
        </div>
        <div className="text-xs text-gray-500">
          Last updated: {formatTime(currentTime)}
        </div>
      </div>
    </div>
  );
};

export default LiveTickerBar;
