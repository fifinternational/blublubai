import React from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  sector: string;
}

const ShariaStockDashboard = ({ lang = 'id' }: { lang?: 'id' | 'en' }) => {
  const stocks: Stock[] = [
    { symbol: 'BRIS', name: 'Bank Syariah Indonesia', price: 2450, change: 40, changePercent: 1.66, volume: '45.2M', sector: 'Financials' },
    { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3820, change: -20, changePercent: -0.52, volume: '82.1M', sector: 'Communication' },
    { symbol: 'ADRO', name: 'Adaro Energy', price: 2750, change: 110, changePercent: 4.17, volume: '120.5M', sector: 'Energy' },
    { symbol: 'INCO', name: 'Vale Indonesia', price: 4120, change: -50, changePercent: -1.20, volume: '15.8M', sector: 'Basic Materials' },
    { symbol: 'UNVR', name: 'Unilever Indonesia', price: 2680, change: 10, changePercent: 0.37, volume: '22.4M', sector: 'Consumer Staples' },
    { symbol: 'ICBP', name: 'Indofood CBP', price: 11250, change: 150, changePercent: 1.35, volume: '12.1M', sector: 'Consumer Staples' },
  ];

  const topGainers = stocks.filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent).slice(0, 3);
  const topLosers = stocks.filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent).slice(0, 3);

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 size={16} className="text-teal-500" />
        <h3 className="text-[11px] font-black uppercase text-teal-500">
          {lang === 'id' ? 'Dashboard Saham Syariah' : 'Sharia Stock Dashboard'}
        </h3>
      </div>

      {/* Market Summary */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded">
          <p className="text-xs text-[var(--text-muted)]">{lang === 'id' ? 'Naik' : 'Gainers'}</p>
          <p className="text-lg font-bold text-green-500">{stocks.filter(s => s.changePercent > 0).length}</p>
        </div>
        <div className="text-center p-3 bg-red-500/10 border border-red-500/20 rounded">
          <p className="text-xs text-[var(--text-muted)]">{lang === 'id' ? 'Turun' : 'Losers'}</p>
          <p className="text-lg font-bold text-red-500">{stocks.filter(s => s.changePercent < 0).length}</p>
        </div>
        <div className="text-center p-3 bg-blue-500/10 border border-blue-500/20 rounded">
          <p className="text-xs text-[var(--text-muted)]">{lang === 'id' ? 'Stabil' : 'Unchanged'}</p>
          <p className="text-lg font-bold text-blue-500">{stocks.filter(s => s.changePercent === 0).length}</p>
        </div>
      </div>

      {/* Top Gainers */}
      <div className="mb-4">
        <h4 className="text-xs font-bold text-green-500 mb-2">
          {lang === 'id' ? 'Top Gainers' : 'Top Gainers'}
        </h4>
        <div className="space-y-2">
          {topGainers.map((stock, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
              <div className="flex items-center gap-2">
                <TrendingUp size={12} className="text-green-500" />
                <div>
                  <p className="text-xs font-bold">{stock.symbol}</p>
                  <p className="text-xs text-[var(--text-muted)]">{stock.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold">Rp {stock.price.toLocaleString('id-ID')}</p>
                <p className="text-xs text-green-500">+{stock.changePercent.toFixed(2)}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Losers */}
      <div>
        <h4 className="text-xs font-bold text-red-500 mb-2">
          {lang === 'id' ? 'Top Losers' : 'Top Losers'}
        </h4>
        <div className="space-y-2">
          {topLosers.map((stock, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
              <div className="flex items-center gap-2">
                <TrendingDown size={12} className="text-red-500" />
                <div>
                  <p className="text-xs font-bold">{stock.symbol}</p>
                  <p className="text-xs text-[var(--text-muted)]">{stock.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold">Rp {stock.price.toLocaleString('id-ID')}</p>
                <p className="text-xs text-red-500">{stock.changePercent.toFixed(2)}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShariaStockDashboard;
