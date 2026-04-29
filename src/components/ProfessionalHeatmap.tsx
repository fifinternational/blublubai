import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import TradingViewWidget from './TradingViewWidget';

const ProfessionalHeatmap = ({ lang = 'id' }: { lang?: 'id' | 'en' }) => {
  const stocks = [
    { symbol: 'BRIS', price: 2450, change: 1.66, sector: 'Financials' },
    { symbol: 'TLKM', price: 3820, change: -0.52, sector: 'Communication' },
    { symbol: 'ADRO', price: 2750, change: 4.17, sector: 'Energy' },
    { symbol: 'INCO', price: 4120, change: -1.20, sector: 'Basic Materials' },
    { symbol: 'UNVR', price: 2680, change: 0.37, sector: 'Consumer Staples' },
    { symbol: 'ICBP', price: 11250, change: 1.35, sector: 'Consumer Staples' },
    { symbol: 'ASII', price: 5125, change: -1.44, sector: 'Industrials' },
    { symbol: 'SMGR', price: 5850, change: 0.00, sector: 'Basic Materials' },
    { symbol: 'KLBF', price: 1480, change: -1.01, sector: 'Healthcare' },
    { symbol: 'SIDO', price: 615, change: 0.82, sector: 'Healthcare' },
    { symbol: 'JPFA', price: 1240, change: 2.06, sector: 'Consumer Staples' },
    { symbol: 'INDF', price: 6450, change: 0.78, sector: 'Consumer Staples' },
  ];

  const getHeatmapColor = (change: number) => {
    if (change > 3) return 'bg-green-600';
    if (change > 1) return 'bg-green-500';
    if (change > 0) return 'bg-green-400';
    if (change > -1) return 'bg-red-400';
    if (change > -3) return 'bg-red-500';
    return 'bg-red-600';
  };

  return (
    <div className="space-y-4">
      {/* TradingView Widget di Bagian Atas */}
      <TradingViewWidget symbol="IDX:JII" lang={lang} />
      
      {/* Market Heatmap */}
      <div className="finviz-card p-4">
        <h3 className="text-[11px] font-black uppercase mb-4 text-teal-500">
          {lang === 'id' ? 'Heatmap Pasar Syariah' : 'Shariah Market Heatmap'}
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {stocks.map((stock, index) => (
            <div
              key={index}
              className={`${getHeatmapColor(stock.change)} p-3 rounded text-white text-center`}
            >
              <div className="font-bold text-xs">{stock.symbol}</div>
              <div className="text-xs opacity-90">{stock.change.toFixed(2)}%</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span className="text-gray-400">{lang === 'id' ? 'Kenaikan Kuat' : 'Strong Gain'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span className="text-gray-400">{lang === 'id' ? 'Penurunan Kuat' : 'Strong Loss'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalHeatmap;
