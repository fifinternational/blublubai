import React, { useState, useEffect, useMemo } from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { useRealtimeStock } from '../../hooks/useRealtimeStock';
import { getStockData } from '../../lib/stock/yahooFinance';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  sector: string;
  logo?: string;
  pe?: number;
  eps?: number;
  dayHigh?: number;
  dayLow?: number;
  week52High?: number;
  week52Low?: number;
}

const ShariaStockDashboard = ({ lang = 'id' }: { lang?: 'id' | 'en' }) => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  
  // Shariah stock symbols for real-time data
  const shariahSymbols = ['BRIS', 'BTPS', 'BJBR', 'BSIM', 'MAYORA', 'KLBF'];
  const { stockData, isLoading, error, lastUpdate } = useRealtimeStock(shariahSymbols);
  
  // Update stocks with real-time data
  useEffect(() => {
    const updatedStocks = shariahSymbols.map((symbol, index) => {
      const realtimeData = stockData[symbol] || {};
      const mockData = [
        { symbol: 'BRIS', name: 'Bank Syariah Indonesia', sector: 'Financials', logo: 'https://logo.clearbit.com/bsi.id' },
        { symbol: 'BTPS', name: 'Bank BTPN Syariah', sector: 'Financials', logo: 'https://logo.clearbit.com/btpnsyariah.co.id' },
        { symbol: 'BJBR', name: 'Bank Jabar Banten Syariah', sector: 'Financials', logo: 'https://logo.clearbit.com/bjb.co.id' },
        { symbol: 'BSIM', name: 'Bank Syariah Indonesia Tbk', sector: 'Financials', logo: 'https://logo.clearbit.com/bsi.id' },
        { symbol: 'MAYORA', name: 'Mayora Indah', sector: 'Consumer Staples', logo: 'https://logo.clearbit.com/mayora.co.id' },
        { symbol: 'KLBF', name: 'Kalbe Farma', sector: 'Healthcare', logo: 'https://logo.clearbit.com/kalbefarma.co.id' }
      ];
      
      return {
        ...mockData[index],
        ...realtimeData,
        price: realtimeData.price || (Math.floor(Math.random() * 5000) + 1000),
        change: realtimeData.change || (Math.floor(Math.random() * 200) - 100),
        changePercent: realtimeData.changePercent || ((Math.random() * 4) - 2),
        volume: realtimeData.volume || `${Math.floor(Math.random() * 100)}M`,
      };
    });
    
    setStocks(updatedStocks);
  }, [stockData]);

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
      {lastUpdate && (
        <div className="text-xs mt-3 opacity-75">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      )}

      {/* Top Gainers */}
      <div className="mb-4">
        <h4 className="text-xs font-bold text-green-500 mb-2">
          {lang === 'id' ? 'Top Gainers' : 'Top Gainers'}
        </h4>
        <div className="space-y-2">
          {topGainers.map((stock, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
              <div className="flex items-center gap-2">
                {stock.logo && (
                  <img src={stock.logo} alt={stock.symbol} className="w-6 h-6 rounded" onError={(e) => (e.currentTarget.style.display = 'none')} />
                )}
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
                {stock.logo && (
                  <img src={stock.logo} alt={stock.symbol} className="w-6 h-6 rounded" onError={(e) => (e.currentTarget.style.display = 'none')} />
                )}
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
