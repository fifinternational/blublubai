import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import '../styles/ticker.css';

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
  const [marketStatus, setMarketStatus] = useState<'open' | 'closed' | 'pre-market' | 'after-hours'>('open');
  const [tickerData, setTickerData] = useState<TickerItem[]>([
    { symbol: 'IHSG', price: 7227.332, change: 104.332, changePercent: 1.44, volume: '2.1B', lastUpdate: new Date(), isLive: true },
    { symbol: 'JII', price: 582.035, change: 17.035, changePercent: 3.02, volume: '450M', lastUpdate: new Date(), isLive: true },
    { symbol: 'XAU', price: 1456137.228, change: 9763.228, changePercent: 0.67, volume: '150K', lastUpdate: new Date(), isLive: true },
    { symbol: 'USD/IDR', price: 15803.931, change: -120.069, changePercent: -0.76, volume: '5.2B', lastUpdate: new Date(), isLive: true },
    { symbol: 'BRIS', price: 2450.598, change: 40.598, changePercent: 1.68, volume: '45.2M', lastUpdate: new Date(), isLive: true },
    { symbol: 'TLKM', price: 3821.902, change: -17.098, changePercent: -0.47, volume: '82.1M', lastUpdate: new Date(), isLive: true },
    { symbol: 'ADRO', price: 2748.993, change: 109.993, changePercent: 4.13, volume: '120.5M', lastUpdate: new Date(), isLive: true },
    { symbol: 'BBCA', price: 9842.275, change: 117.275, changePercent: 1.21, volume: '95.2M', lastUpdate: new Date(), isLive: true },
  ]);

  // Update current time and market status every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      // Determine market status based on Jakarta time
      const jakartaTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Jakarta"}));
      const hours = jakartaTime.getHours();
      const day = jakartaTime.getDay();
      
      // Weekdays (Monday-Friday)
      if (day >= 1 && day <= 5) {
        if (hours >= 9 && hours < 12) {
          setMarketStatus('open');
        } else if (hours >= 12 && hours < 13) {
          setMarketStatus('closed'); // Lunch break
        } else if (hours >= 13 && hours < 15) {
          setMarketStatus('open');
        } else if (hours >= 15 && hours < 16) {
          setMarketStatus('after-hours');
        } else if (hours >= 8 && hours < 9) {
          setMarketStatus('pre-market');
        } else {
          setMarketStatus('closed');
        }
      } else {
        // Weekend
        setMarketStatus('closed');
      }
    }, 1000);

    return () => clearInterval(interval);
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
      return `Rp ${price.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    } else if (symbol === 'USD/IDR') {
      return `Rp ${price.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    } else {
      return price.toLocaleString('id-ID', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
  };

  const getMarketStatusColor = () => {
    switch (marketStatus) {
      case 'open': return 'bg-green-500';
      case 'closed': return 'bg-red-500';
      case 'pre-market': return 'bg-yellow-500';
      case 'after-hours': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getMarketStatusText = () => {
    switch (marketStatus) {
      case 'open': return 'Market Open';
      case 'closed': return 'Market Closed';
      case 'pre-market': return 'Pre-Market';
      case 'after-hours': return 'After Hours';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-black text-white py-2 border-t border-b border-gray-800 overflow-hidden">
      <div className="flex items-center justify-between h-6">
        {/* Left side - Live indicator and market status */}
        <div className="flex items-center space-x-3 px-3">
          <div className="flex items-center space-x-1">
            <Activity size={10} className="text-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-red-500">LIVE</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${getMarketStatusColor()} animate-pulse`}></div>
            <span className="text-[10px] text-green-400 font-bold">{getMarketStatusText()}</span>
          </div>
          <span className="text-[10px] text-gray-400 font-bold">IDX</span>
        </div>

        {/* Center - Scrolling ticker */}
        <div className="flex-1 overflow-hidden mx-3">
          <div className="flex items-center space-x-4 animate-scroll">
            {tickerData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2 whitespace-nowrap">
                {/* Symbol */}
                <span className="text-[10px] font-bold text-white">{item.symbol}</span>
                
                {/* Price */}
                <span className="text-[10px] font-mono text-white">
                  {formatPrice(item.symbol, item.price)}
                </span>
                
                {/* Change */}
                <span className={`text-[10px] font-bold ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                </span>
                
                {/* Volume */}
                <span className="text-[9px] text-gray-400 font-mono">
                  Vol: {item.volume}
                </span>
                
                {/* Separator */}
                <span className="text-gray-600">|</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - Time */}
        <div className="flex items-center px-3">
          <div className="text-[10px] text-gray-400 font-mono">
            {formatTime(currentTime)} WIB
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTickerBar;
