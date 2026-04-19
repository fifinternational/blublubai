import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TVTickerItem {
  type: 'stock' | 'gold' | 'mutualfund' | 'sukuk' | 'inflation' | 'interest' | 'currency' | 'index';
  symbol: string;
  name: string;
  price: string;
  change: number;
  changePercent: number;
  volume?: string;
}

const TV_TICKER_DATA: TVTickerItem[] = [
  // Indices
  { type: 'index', symbol: 'IHSG', name: 'Indeks Harga Saham Gabungan', price: '7.239,584', change: 55.67, changePercent: 0.77 },
  { type: 'index', symbol: 'JII', name: 'Jakarta Islamic Index', price: '493,435', change: 16.89, changePercent: 3.54 },
  { type: 'index', symbol: 'LQ45', name: 'Indeks LQ45', price: '1.025,486', change: -4.32, changePercent: -0.42 },
  
  // Emas
  { type: 'gold', symbol: 'XAU', name: 'Emas Antam 1gr', price: '1.458.854', change: 12.500, changePercent: 0.86 },
  { type: 'gold', symbol: 'XAU2', name: 'Emas Antam 2gr', price: '2.917.809', change: 25.000, changePercent: 0.86 },
  { type: 'gold', symbol: 'XAU5', name: 'Emas Antam 5gr', price: '7.294.547', change: 62.500, changePercent: 0.86 },
  { type: 'gold', symbol: 'XAU10', name: 'Emas Antam 10gr', price: '14.589.076', change: 125.000, changePercent: 0.86 },
  
  // Reksadana Syariah
  { type: 'mutualfund', symbol: 'CAMES', name: 'CIMB-Principal Syariah', price: '2.146,242', change: 17.67, changePercent: 0.83 },
  { type: 'mutualfund', symbol: 'DPSYR', name: 'Danareksa Syariah', price: '1.870,392', change: 13.75, changePercent: 0.74 },
  { type: 'mutualfund', symbol: 'PNMSYR', name: 'PNM Syariah', price: '1.236,611', change: -3.36, changePercent: -0.27 },
  { type: 'mutualfund', symbol: 'BASYR', name: 'Batavia Syariah', price: '1.573,057', change: 17.63, changePercent: 1.13 },
  { type: 'mutualfund', symbol: 'MANSYR', name: 'Manulife Syariah', price: '2.343,179', change: 32.15, changePercent: 1.39 },
  
  // Sukuk
  { type: 'sukuk', symbol: 'SR020', name: 'Sukuk Ritel SR020', price: '99,79', change: -0.31, changePercent: -0.31 },
  { type: 'sukuk', symbol: 'SR021', name: 'Sukuk Ritel SR021', price: '109,48', change: 8.50, changePercent: 8.50 },
  { type: 'sukuk', symbol: 'PBS036', name: 'Sukuk Korporasi PBS036', price: '99,63', change: -0.07, changePercent: -0.07 },
  { type: 'sukuk', symbol: 'PBS037', name: 'Sukuk Korporasi PBS037', price: '105,43', change: 0.51, changePercent: 0.51 },
  { type: 'sukuk', symbol: 'SUN001', name: 'Sukuk Negara SUN001', price: '104,59', change: 2.49, changePercent: 2.49 },
  
  // Inflasi
  { type: 'inflation', symbol: 'INF-ID', name: 'Inflasi Indonesia', price: '3,05', change: 0.12, changePercent: 4.10 },
  { type: 'inflation', symbol: 'INF-YOY', name: 'Inflasi YoY', price: '2,84', change: 0.08, changePercent: 2.90 },
  
  // Suku Bunga
  { type: 'interest', symbol: 'BI7DRR', name: 'Suku Bunga BI 7-Day', price: '6,00', change: 0.00, changePercent: 0.00 },
  { type: 'interest', symbol: 'BIDEPO', name: 'Suku Bunga Deposit', price: '5,75', change: 0.00, changePercent: 0.00 },
  { type: 'interest', symbol: 'BIKREDIT', name: 'Suku Bunga Kredit', price: '8,50', change: -0.25, changePercent: -2.86 },
  
  // Top Stocks
  { type: 'stock', symbol: 'BRIS', name: 'Bank Syariah Indonesia', price: '2.456', change: 46.44, changePercent: 1.93, volume: '45.2M' },
  { type: 'stock', symbol: 'BBCA', name: 'Bank Central Asia', price: '9.851', change: 126.64, changePercent: 1.30, volume: '95.2M' },
  { type: 'stock', symbol: 'BMRI', name: 'Bank Mandiri', price: '4.854', change: 80.67, changePercent: 1.67, volume: '125.3M' },
  { type: 'stock', symbol: 'BBRI', name: 'Bank BRI', price: '4.257', change: 57.43, changePercent: 1.37, volume: '98.7M' },
  { type: 'stock', symbol: 'TLKM', name: 'Telkom Indonesia', price: '3.817', change: -22.61, changePercent: -0.59, volume: '82.1M' },
  { type: 'stock', symbol: 'ADRO', name: 'Adaro Energy', price: '2.746', change: 106.87, changePercent: 4.05, volume: '120.5M' },
  { type: 'stock', symbol: 'UNVR', name: 'Unilever Indonesia', price: '2.681', change: 11.10, changePercent: 0.42, volume: '22.4M' },
  { type: 'stock', symbol: 'ICBP', name: 'Indofood CBP', price: '11.249', change: 149.78, changePercent: 1.35, volume: '12.1M' },
  { type: 'stock', symbol: 'ASII', name: 'Astra International', price: '5.131', change: -68.05, changePercent: -1.31, volume: '65.3M' },
  { type: 'stock', symbol: 'KLBF', name: 'Kalbe Farma', price: '1.480', change: -14.25, changePercent: -0.95, volume: '35.9M' },
  { type: 'stock', symbol: 'INDF', name: 'Indofood Sukses', price: '6.447', change: 46.01, changePercent: 0.73, volume: '9.5M' },
  { type: 'stock', symbol: 'GOTO', name: 'GoTo Gojek Tokopedia', price: '63', change: -6.93, changePercent: -9.90, volume: '2450.1M' },
  
  // Currency
  { type: 'currency', symbol: 'USD/IDR', name: 'Dollar AS', price: '15.848', change: 74.56, changePercent: 0.47 },
  { type: 'currency', symbol: 'EUR/IDR', name: 'Euro', price: '17.126', change: -47.62, changePercent: -0.28 },
  { type: 'currency', symbol: 'GBP/IDR', name: 'Pound Sterling', price: '19.876', change: 126.48, changePercent: 0.64 },
  { type: 'currency', symbol: 'JPY/IDR', name: 'Yen Jepang', price: '104,33', change: -0.91, changePercent: -0.87 },
  { type: 'currency', symbol: 'CNY/IDR', name: 'Yuan China', price: '2.175', change: 15.16, changePercent: 0.70 },
];

interface TVTickerProps {
  isDark?: boolean;
}

const TVTicker: React.FC<TVTickerProps> = ({ isDark = false }) => {
  const [tickerData, setTickerData] = useState(TV_TICKER_DATA);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState<'OPEN' | 'CLOSED' | 'BREAK'>('CLOSED');

  // Update time and market status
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

      // Market hours with break time
      if (hours >= 9 && hours < 12) {
        setMarketStatus('OPEN'); // Morning session: 09:00 - 12:00
      } else if (hours === 12 && minutes < 30) {
        setMarketStatus('BREAK'); // Lunch break: 12:00 - 12:30
      } else if (hours === 12 && minutes >= 30) {
        setMarketStatus('BREAK'); // Lunch break: 12:00 - 12:30
      } else if (hours >= 13 && hours < 16) {
        setMarketStatus('OPEN'); // Afternoon session: 13:00 - 16:00
      } else {
        setMarketStatus('CLOSED');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prevData => 
        prevData.map(item => {
          const changeAmount = (Math.random() - 0.5) * 5;
          const newChange = item.change + changeAmount;
          const newChangePercent = (newChange / parseFloat(item.price.replace('.', ''))) * 100;
          
          return {
            ...item,
            change: newChange,
            changePercent: newChangePercent
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const duplicatedData = [...tickerData, ...tickerData];

  const getItemColor = (type: string) => {
    switch (type) {
      case 'stock': return 'text-blue-400';
      case 'gold': return 'text-yellow-400';
      case 'mutualfund': return 'text-teal-400';
      case 'sukuk': return 'text-indigo-400';
      case 'inflation': return 'text-orange-400';
      case 'interest': return 'text-purple-400';
      case 'currency': return 'text-green-400';
      case 'index': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const formatPrice = (item: TVTickerItem) => {
    if (item.type === 'currency' || item.type === 'stock') {
      return `Rp ${item.price}`;
    }
    if (item.type === 'gold') {
      return `Rp ${item.price}/gram`;
    }
    if (item.type === 'mutualfund') {
      return `Rp ${item.price}/NAV`;
    }
    if (item.type === 'sukuk' || item.type === 'inflation' || item.type === 'interest') {
      return `${item.price}%`;
    }
    return item.price;
  };

  return (
    <div className="bg-black border-y border-red-600 overflow-hidden relative h-8">
      <div className="flex items-center h-full">
        {/* Left Side - Empty for clean look */}
        
        {/* Scrolling Ticker Data */}
        <div className="flex-1 relative">
          <div 
            className="flex animate-scroll-tv"
          >
            {duplicatedData.map((item, index) => (
              <div 
                key={`${item.symbol}-${index}`}
                className="flex items-center gap-3 px-4 py-1 whitespace-nowrap border-r border-gray-800 min-w-fit"
              >
                {/* Symbol and Type */}
                <div className="flex items-center gap-2">
                  <span className={`font-black text-[11px] font-mono ${getItemColor(item.type)}`}>
                    {item.symbol}
                  </span>
                  <div className={`w-1 h-1 rounded-full ${
                    item.change >= 0 ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                </div>
                
                {/* Price and Change */}
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-[10px]">
                    {formatPrice(item)}
                  </span>
                  <span className={`text-[10px] font-black ${
                    item.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                  </span>
                  {item.volume && (
                    <span className="text-gray-400 text-[9px]">
                      Vol: {item.volume}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - IDX Logo and Market Info */}
        <div className="flex items-center gap-3 px-4 bg-gradient-to-l from-red-900 to-black min-w-fit">
          {/* IDX Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-600 rounded border border-red-500 flex items-center justify-center">
              <span className="text-white font-black text-[8px] font-bold">IDX</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-black text-[8px] font-mono">IDX</span>
              <span className="text-gray-300 text-[7px]">INDONESIA</span>
            </div>
          </div>

          {/* Market Status */}
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full border font-black text-[9px] font-bold ${
              marketStatus === 'OPEN' ? 'bg-green-500 text-white border-green-600 animate-pulse shadow-green-500/50 shadow-lg' : 
              marketStatus === 'BREAK' ? 'bg-yellow-500 text-black border-yellow-600 animate-pulse shadow-yellow-500/50 shadow-lg' :
              'bg-red-500 text-white border-red-600'
            }`}>
              {marketStatus === 'OPEN' ? 'BUKA' : marketStatus === 'BREAK' ? 'ISTIRAHAT' : 'TUTUP'}
            </div>
          </div>
        </div>
      </div>

    {/* Static Ticker Bar - Bagian dari TVTicker */}
    <div className="bg-black border-t border-gray-800 px-3 py-2">
      <div className="max-w-full overflow-x-auto">
        <div className="flex items-center justify-between min-w-max text-xs">
          {/* Kiri - Jam & Market Info */}
          <div className="flex items-center gap-3">
            {/* Jam & WIB */}
            <div className="flex items-center gap-1">
              <span className="text-white font-mono font-bold text-[10px]">
                {currentTime.toLocaleTimeString('id-ID', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: false 
                })}
              </span>
              <span className="text-red-400 font-bold text-[9px]">WIB</span>
            </div>
            
            <span className="text-gray-600">|</span>
            
            {/* IDX Market Status */}
            <div className="flex items-center gap-1">
              <span className="text-gray-400 text-[9px]">IDX Market</span>
              <span className={`font-black text-[10px] ${
                marketStatus === 'OPEN' ? 'text-green-400' : 
                marketStatus === 'BREAK' ? 'text-yellow-400' : 
                'text-red-400'
              }`}>
                {marketStatus === 'OPEN' ? 'Trading' : marketStatus === 'BREAK' ? 'Break' : 'Closed'}
              </span>
            </div>
            
            <span className="text-gray-600">|</span>
            
            {/* Tanggal & Next Session */}
            <div className="flex items-center gap-1">
              <span className="text-gray-400 text-[9px]">
                {currentTime.toLocaleDateString('id-ID', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </span>
              <span className="text-cyan-400 text-[9px] font-bold">
                Next: {marketStatus === 'OPEN' ? 'Pre-Close (15:30)' : marketStatus === 'BREAK' ? 'Trading (13:30)' : 'Open (09:00)'}
              </span>
            </div>
          </div>
          
          {/* Kanan - Market Data Info */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-[9px] font-bold">Market Data</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500 text-[9px]">Real-time Financial Information</span>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default TVTicker;
