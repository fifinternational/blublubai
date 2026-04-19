import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MarketHeatmap = ({ lang = 'id' }: { lang?: 'id' | 'en' }) => {
  const sectors = [
    { name: 'Financials', stocks: ['BRIS', 'BBCA', 'BMRI'], change: 2.1, color: 'bg-green-500' },
    { name: 'Energy', stocks: ['ADRO', 'PTBA', 'MEDC'], change: 3.4, color: 'bg-green-600' },
    { name: 'Consumer Staples', stocks: ['UNVR', 'ICBP', 'INDF'], change: 0.8, color: 'bg-green-400' },
    { name: 'Technology', stocks: ['GOTO', 'EXCL', 'TLKM'], change: -1.2, color: 'bg-red-500' },
    { name: 'Healthcare', stocks: ['KLBF', 'SIDO', 'ITMG'], change: -0.5, color: 'bg-red-400' },
    { name: 'Basic Materials', stocks: ['INCO', 'ANTM', 'SMGR'], change: 1.5, color: 'bg-green-500' },
  ];

  const individualStocks = [
    { symbol: 'BRIS', change: 1.66, size: 'large' },
    { symbol: 'TLKM', change: -0.52, size: 'medium' },
    { symbol: 'ADRO', change: 4.17, size: 'large' },
    { symbol: 'INCO', change: -1.20, size: 'medium' },
    { symbol: 'UNVR', change: 0.37, size: 'large' },
    { symbol: 'ICBP', change: 1.35, size: 'medium' },
    { symbol: 'ASII', change: -1.44, size: 'large' },
    { symbol: 'SMGR', change: 0.00, size: 'medium' },
    { symbol: 'KLBF', change: -1.01, size: 'medium' },
    { symbol: 'SIDO', change: 0.82, size: 'small' },
    { symbol: 'JPFA', change: 2.06, size: 'small' },
    { symbol: 'INDF', change: 0.78, size: 'medium' },
  ];

  const getStockColor = (change: number) => {
    if (change > 3) return 'bg-green-600';
    if (change > 1) return 'bg-green-500';
    if (change > 0) return 'bg-green-400';
    if (change > -1) return 'bg-red-400';
    if (change > -3) return 'bg-red-500';
    return 'bg-red-600';
  };

  const getStockSize = (size: string) => {
    switch (size) {
      case 'large': return 'col-span-2 row-span-2';
      case 'medium': return 'col-span-1 row-span-2';
      case 'small': return 'col-span-1 row-span-1';
      default: return 'col-span-1 row-span-1';
    }
  };

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={16} className="text-teal-500" />
        <h3 className="text-[11px] font-black uppercase text-teal-500">
          {lang === 'id' ? 'Heatmap Pasar' : 'Market Heatmap'}
        </h3>
      </div>

      {/* Sector Performance */}
      <div className="mb-6">
        <h4 className="text-xs font-bold text-[var(--text-primary)] mb-3">
          {lang === 'id' ? 'Performa Sektor' : 'Sector Performance'}
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {sectors.map((sector, index) => (
            <div key={index} className={`${sector.color} p-3 rounded text-white`}>
              <div className="font-bold text-xs mb-1">{sector.name}</div>
              <div className="text-lg font-bold">{sector.change > 0 ? '+' : ''}{sector.change}%</div>
              <div className="text-xs opacity-75">{sector.stocks.join(', ')}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Stocks Heatmap */}
      <div>
        <h4 className="text-xs font-bold text-[var(--text-primary)] mb-3">
          {lang === 'id' ? 'Heatmap Saham Individual' : 'Individual Stocks Heatmap'}
        </h4>
        <div className="grid grid-cols-6 gap-1 auto-rows-fr">
          {individualStocks.map((stock, index) => (
            <div
              key={index}
              className={`${getStockColor(stock.change)} ${getStockSize(stock.size)} p-2 rounded text-white flex flex-col justify-center items-center text-center`}
            >
              <div className="font-bold text-xs">{stock.symbol}</div>
              <div className="text-xs">
                {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-600 rounded"></div>
            <span className="text-[var(--text-muted)]">+3%+</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-[var(--text-muted)]">+1% to +3%</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-400 rounded"></div>
            <span className="text-[var(--text-muted)]">0% to +1%</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-400 rounded"></div>
            <span className="text-[var(--text-muted)]">-1% to 0%</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-[var(--text-muted)]">-3% to -1%</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-600 rounded"></div>
            <span className="text-[var(--text-muted)]">-3% or less</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketHeatmap;
