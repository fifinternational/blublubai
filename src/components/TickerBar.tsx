import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, DollarSign } from 'lucide-react';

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

const TickerBar: React.FC = () => {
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

  // Simulate real-time updates for prices
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setTickerData(prevData => 
          prevData.map(item => {
            if (item.symbol === '🇮🇩') return item; // Skip Indonesia flag item
            
            const changeAmount = (Math.random() - 0.5) * (item.type === 'commodity' ? 100 : (item.type === 'currency' ? 5 : 10));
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
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const duplicatedData = [...tickerData, ...tickerData]; // Duplicate for seamless scrolling

  const formatPrice = (item: TickerItem) => {
    
    if (item.type === 'currency') {
      return `Rp ${item.price.toLocaleString('id-ID')}`;
    }
    
    if (item.type === 'commodity') {
      return `Rp ${item.price.toLocaleString('id-ID')}${item.unit || ''}`;
    }
    
    return `Rp ${item.price.toLocaleString('id-ID')}`;
  };

  const getItemIcon = (item: TickerItem) => {
    if (item.type === 'currency') return <DollarSign size={12} className="text-yellow-400" />;
    if (item.type === 'commodity') return <TrendingUp size={12} className="text-orange-400" />;
    if (item.type === 'index') return <TrendingUp size={12} className="text-blue-400" />;
    return <TrendingUp size={12} className="text-green-400" />;
  };

  const getItemColor = (item: TickerItem) => {
    if (item.type === 'currency') return 'bg-yellow-500';
    if (item.type === 'commodity') return 'bg-orange-500';
    if (item.type === 'index') return 'bg-blue-500';
    return item.change >= 0 ? 'bg-green-500' : 'bg-red-500';
  };

  return (
    <div className="bg-black border-y border-teal-500/30 overflow-hidden relative group">
      <div className="flex items-center">
        {/* Indonesian Flag - Left Side */}
        <div className="flex items-center gap-3 px-6 py-2 border-r border-gray-800 bg-gradient-to-r from-black to-black/50 min-w-fit">
          <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white/30">
            <div className="w-full h-full flex">
              <div className="w-1/2 h-full bg-red-600" />
              <div className="w-1/2 h-full bg-white" />
            </div>
          </div>
          <span className="text-white font-black text-xs font-mono">ID</span>
        </div>

        {/* Scrolling Ticker Data - Middle */}
        <div className="flex-1 relative">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div 
            className={`flex ${isPaused ? '' : 'animate-scroll'}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {duplicatedData.map((item, index) => (
              <div 
                key={`${item.symbol}-${index}`}
                className="flex items-center gap-3 px-4 py-2 border-r border-gray-800 whitespace-nowrap hover:bg-white/5 transition-colors cursor-pointer min-w-fit"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getItemColor(item)}`} />
                  <span className="text-white font-black text-xs font-mono">{item.symbol}</span>
                  {getItemIcon(item)}
                </div>
                
                <div className="flex items-center gap-2">
                  <div>
                    <span className="text-white font-bold text-xs">
                      {formatPrice(item)}
                    </span>
                    <span className={`ml-2 text-xs font-bold ${
                        item.change >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                    </span>
                  </div>
                
                  {item.volume && (
                    <div className="hidden lg:flex items-center gap-1">
                      {item.change >= 0 ? (
                        <TrendingUp size={10} className="text-green-500" />
                      ) : (
                        <TrendingDown size={10} className="text-red-500" />
                      )}
                      <span className="text-gray-400 text-xs">{item.volume}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Display - Right Side */}
        <div className="flex items-center gap-3 px-6 py-2 border-l border-gray-800 bg-gradient-to-l from-black to-black/50 min-w-fit">
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-teal-400" />
            <span className="text-white font-bold text-xs font-mono">
              {currentTime.toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
              })}
            </span>
            <span className="text-teal-400 text-xs font-bold">
              WIB • {marketStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TickerBar;
