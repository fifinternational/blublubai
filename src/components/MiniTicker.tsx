import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MiniTickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

const MINI_TICKER_DATA: MiniTickerItem[] = [
  { symbol: 'IHSG', price: 7245.67, change: 61.45, changePercent: 0.85 },
  { symbol: 'BRIS', price: 2450, change: 40, changePercent: 1.66 },
  { symbol: 'TLKM', price: 3820, change: -20, changePercent: -0.52 },
  { symbol: 'ADRO', price: 2750, change: 110, changePercent: 4.17 },
  { symbol: 'UNVR', price: 2680, change: 10, changePercent: 0.37 },
  { symbol: 'BBCA', price: 9850, change: 125, changePercent: 1.28 },
  { symbol: 'BMRI', price: 4850, change: 75, changePercent: 1.57 },
  { symbol: 'BBRI', price: 4250, change: 50, changePercent: 1.19 },
  { symbol: 'ICBP', price: 11250, change: 150, changePercent: 1.35 },
  { symbol: 'ASII', price: 5125, change: -75, changePercent: -1.44 },
];

interface MiniTickerProps {
  isDark?: boolean;
}

const MiniTicker: React.FC<MiniTickerProps> = ({ isDark = false }) => {
  const [tickerData, setTickerData] = useState(MINI_TICKER_DATA);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prevData => 
        prevData.map(item => {
          const changeAmount = (Math.random() - 0.5) * 10;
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
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const duplicatedData = [...tickerData, ...tickerData];

  return (
    <div className="bg-gray-900 dark:bg-black border-y border-teal-500/20 overflow-hidden relative h-6">
      <div className="flex items-center h-full">
        <div className="flex-1 relative">
          <div 
            className="flex animate-scroll-mini"
          >
            {duplicatedData.map((item, index) => (
              <div 
                key={`${item.symbol}-${index}`}
                className="flex items-center gap-2 px-3 py-1 whitespace-nowrap min-w-fit"
              >
                <span className="text-white font-mono text-[10px] font-bold">{item.symbol}</span>
                <span className="text-gray-300 text-[10px]">
                  {item.type === 'index' ? item.price.toLocaleString('id-ID') : `Rp ${item.price.toLocaleString('id-ID')}`}
                </span>
                <div className="flex items-center gap-1">
                  {item.change >= 0 ? (
                    <TrendingUp size={8} className="text-green-500" />
                  ) : (
                    <TrendingDown size={8} className="text-red-500" />
                  )}
                  <span className={`text-[10px] font-bold ${
                    item.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniTicker;
