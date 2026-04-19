import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, DollarSign, Activity } from 'lucide-react';

interface TickerItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: string;
  sector?: string;
  type?: 'stock' | 'commodity' | 'currency' | 'index';
  unit?: string;
}

const TICKER_DATA: TickerItem[] = [
  // Indices
  { symbol: 'IHSG', name: 'Indeks Harga Saham Gabungan', price: 7245.67, change: 61.45, changePercent: 0.85, type: 'index' },
  { symbol: 'JII', name: 'Jakarta Islamic Index', price: 485.32, change: 8.76, changePercent: 1.84, type: 'index' },
  { symbol: 'LQ45', name: 'Indeks LQ45', price: 1024.58, change: -5.23, changePercent: -0.51, type: 'index' },
  
  // Gold & Commodities
  { symbol: 'XAU', name: 'Emas Antam', price: 1458900, change: 12500, changePercent: 0.86, type: 'commodity', unit: '/gram' },
  { symbol: 'XAG', name: 'Perak', price: 17800, change: -150, changePercent: -0.8, type: 'commodity', unit: '/gram' },
  { symbol: 'OIL', name: 'Minyak Mentah', price: 8420, change: 175, changePercent: 2.1, type: 'commodity', unit: '/bbl' },
  { symbol: 'COFFEE', name: 'Kopi Arabica', price: 45600, change: 1500, changePercent: 3.4, type: 'commodity', unit: '/kg' },
  { symbol: 'NICKEL', name: 'Nikel', price: 185000, change: 2000, changePercent: 1.09, type: 'commodity', unit: '/ton' },
  { symbol: 'CPO', name: 'Kelapa Sawit', price: 14800, change: 250, changePercent: 1.72, type: 'commodity', unit: '/kg' },
  
  // Currencies
  { symbol: 'USD/IDR', name: 'Dollar AS', price: 15850, change: 75, changePercent: 0.47, type: 'currency' },
  { symbol: 'EUR/IDR', name: 'Euro', price: 17125, change: -50, changePercent: -0.29, type: 'currency' },
  { symbol: 'GBP/IDR', name: 'Pound Sterling', price: 19875, change: 125, changePercent: 0.63, type: 'currency' },
  { symbol: 'JPY/IDR', name: 'Yen Jepang', price: 105.50, change: 0.25, changePercent: 0.24, type: 'currency' },
  { symbol: 'CNY/IDR', name: 'Yuan China', price: 2175, change: 15, changePercent: 0.69, type: 'currency' },
  
  // Top Stocks
  { symbol: 'BRIS', name: 'Bank Syariah Indonesia', price: 2450, change: 40, changePercent: 1.66, volume: '45.2M', sector: 'Financials', type: 'stock' },
  { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3820, change: -20, changePercent: -0.52, volume: '82.1M', sector: 'Communication', type: 'stock' },
  { symbol: 'ADRO', name: 'Adaro Energy', price: 2750, change: 110, changePercent: 4.17, volume: '120.5M', sector: 'Energy', type: 'stock' },
  { symbol: 'BBCA', name: 'Bank Central Asia', price: 9850, change: 125, changePercent: 1.28, volume: '95.2M', sector: 'Financials', type: 'stock' },
  { symbol: 'UNVR', name: 'Unilever Indonesia', price: 2680, change: 10, changePercent: 0.37, volume: '22.4M', sector: 'Consumer Staples', type: 'stock' },
  { symbol: 'ICBP', name: 'Indofood CBP', price: 11250, change: 150, changePercent: 1.35, volume: '12.1M', sector: 'Consumer Staples', type: 'stock' },
  { symbol: 'ASII', name: 'Astra International', price: 5125, change: -75, changePercent: -1.44, volume: '65.3M', sector: 'Industrials', type: 'stock' },
  { symbol: 'KLBF', name: 'Kalbe Farma', price: 1480, change: -15, changePercent: -1.01, volume: '35.9M', sector: 'Healthcare', type: 'stock' },
  { symbol: 'INDF', name: 'Indofood Sukses', price: 6450, change: 50, changePercent: 0.78, volume: '9.5M', sector: 'Consumer Staples', type: 'stock' },
  { symbol: 'GOTO', name: 'GoTo Gojek Tokopedia', price: 68, change: -2, changePercent: -2.86, volume: '2450.1M', sector: 'Technology', type: 'stock' },
];

const TickerBar: React.FC<{ isDark?: boolean }> = ({ isDark = false }) => {
  const [tickerData, setTickerData] = useState(TICKER_DATA);
  const [isPaused, setIsPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState<'OPEN' | 'CLOSED' | 'BREAK' | 'PRE-CLOSE' | 'POST-CLOSE'>('CLOSED');

  // Update time and market status every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      // Weekend check
      if (day === 0 || day === 6) {
        setMarketStatus('CLOSED');
        return;
      }

      // Friday schedule
      if (day === 5) {
        if (hours >= 9 && hours < 11 && (hours < 11 || (hours === 11 && minutes <= 30))) {
          setMarketStatus('OPEN');
        } else if (hours >= 14 && hours < 15 || (hours === 15 && minutes <= 49)) {
          setMarketStatus('OPEN');
        } else if (hours === 15 && minutes >= 50 && minutes <= 59) {
          setMarketStatus('PRE-CLOSE');
        } else if (hours === 16 && minutes >= 5 && minutes <= 15) {
          setMarketStatus('POST-CLOSE');
        } else {
          setMarketStatus('CLOSED');
        }
      } 
      // Monday-Thursday schedule
      else {
        if (hours >= 9 && hours < 12) {
          setMarketStatus('OPEN');
        } else if (hours >= 13 && hours < 15 || (hours === 15 && minutes <= 49)) {
          setMarketStatus('OPEN');
        } else if (hours === 15 && minutes >= 50 && minutes <= 59) {
          setMarketStatus('PRE-CLOSE');
        } else if (hours === 16 && minutes >= 5 && minutes <= 15) {
          setMarketStatus('POST-CLOSE');
        } else {
          setMarketStatus('CLOSED');
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format price based on type
  const formatPrice = (item: TickerItem) => {
    if (item.type === 'currency') {
      return item.price.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else if (item.type === 'commodity' && item.unit) {
      return item.price.toLocaleString('id-ID');
    } else if (item.type === 'index') {
      return item.price.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else {
      return item.price.toLocaleString('id-ID');
    }
  };

  // Get color based on change
  const getItemColor = (item: TickerItem) => {
    if (item.changePercent > 0) return 'bg-green-500';
    if (item.changePercent < 0) return 'bg-red-500';
    return 'bg-gray-500';
  };

  // Get icon based on type
  const getItemIcon = (item: TickerItem) => {
    if (item.type === 'index') return <Activity size={12} className="text-[var(--text-muted)]" />;
    if (item.type === 'commodity') return <DollarSign size={12} className="text-[var(--text-muted)]" />;
    return <TrendingUp size={12} className="text-[var(--text-muted)]" />;
  };

  return (
    <div className="bg-[var(--bg-secondary)] border-y border-[var(--accent)]/30 overflow-hidden relative group">
      <div className="flex items-center h-8">
        {/* Left Side - Market Status & Time */}
        <div className="flex items-center gap-3 px-3 py-1 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] flex-shrink-0">
          {/* Market Status Indicator */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${marketStatus === 'OPEN' ? 'bg-green-500 animate-pulse' : marketStatus === 'CLOSED' ? 'bg-red-500' : 'bg-yellow-500'}`} />
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              marketStatus === 'OPEN' 
                ? 'bg-green-500/20 text-green-500 border-green-500/30' 
                : marketStatus === 'CLOSED' 
                  ? 'bg-red-500/20 text-red-500 border-red-500/30' 
                  : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
            }`}>
              {marketStatus}
            </span>
          </div>

          {/* Current Time */}
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-[var(--text-muted)]" />
            <span className="text-[var(--text-primary)] font-mono text-xs">
              {currentTime.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
              })} WIB
            </span>
          </div>
        </div>

        {/* Right Side - Ticker Content */}
        <div className="flex-1 relative overflow-hidden">
          <div className="flex items-center h-full">
            {/* Gradient Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent z-10" />

            {/* Ticker Items */}
            <div 
              className={`flex items-center h-full ${isPaused ? '' : 'animate-scroll-slow'}`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Double the items for continuous scroll */}
              {[...tickerData, ...tickerData].map((item, index) => (
                <div
                  key={`${item.symbol}-${index}`}
                  className="flex items-center gap-2 px-3 py-1 whitespace-nowrap hover:bg-[var(--accent)]/10 transition-colors cursor-pointer min-w-fit border-r border-[var(--border-color)]/20"
                >
                  {/* Symbol and Icon */}
                  <div className="flex items-center gap-1 min-w-fit">
                    <div className={`w-1.5 h-1.5 rounded-full ${getItemColor(item)}`} />
                    <span className="text-[var(--text-primary)] font-bold text-xs font-mono min-w-fit">{item.symbol}</span>
                    {getItemIcon(item)}
                  </div>

                  {/* Price Information */}
                  <div className="flex items-center gap-1">
                    <span className="text-[var(--text-primary)] font-bold text-xs min-w-fit">
                      {formatPrice(item)}
                    </span>
                    <span className={`text-[10px] font-mono min-w-fit ${
                      item.changePercent >= 0 ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {item.changePercent > 0 ? '+' : ''}{item.changePercent}%
                    </span>
                  </div>

                  {/* Additional Info */}
                  {item.volume && (
                    <span className="text-[var(--text-muted)] text-[9px] min-w-fit">
                      Vol: {item.volume}
                    </span>
                  )}
                  {item.unit && (
                    <span className="text-[var(--text-muted)] text-[9px] min-w-fit">
                      {item.unit}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pause Indicator */}
      {isPaused && (
        <div className="absolute top-1 right-1 bg-[var(--bg-primary)]/90 px-2 py-0.5 rounded text-[9px] font-bold text-[var(--text-primary)] border border-[var(--border-color)]">
          PAUSED
        </div>
      )}
    </div>
  );
};

export default TickerBar;
