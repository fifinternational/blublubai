import React from 'react';
import { TrendingUp, TrendingDown, Building2, DollarSign } from 'lucide-react';

interface Stock {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  pe: number;
  volume: string;
  sector: string;
  shariah: boolean;
  logo?: string;
}

interface StockCardProps {
  stock: Stock;
  onClick?: () => void;
}

const StockCard: React.FC<StockCardProps> = ({ stock, onClick }) => {
  const isPositive = stock.changePercent > 0;
  const isNegative = stock.changePercent < 0;

  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer p-4 rounded-xl border transition-all duration-200 hover:scale-105 hover:shadow-lg
        ${isPositive ? 'bg-green-500/5 hover:bg-green-500/10 border-green-500/20' : 
          isNegative ? 'bg-red-500/5 hover:bg-red-500/10 border-red-500/20' : 
          'bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] border-[var(--border-color)]'}
      `}
    >
      {/* Header with Logo and Ticker */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {stock.logo && (
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-[var(--bg-tertiary)] flex items-center justify-center">
              <img 
                src={stock.logo} 
                alt={stock.ticker}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `
                    <div class="w-full h-full flex items-center justify-center bg-[var(--bg-tertiary)]">
                      <svg class="w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                      </svg>
                    </div>
                  `;
                }}
              />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-[var(--text-primary)]">{stock.ticker}</span>
              {stock.shariah && (
                <span className="px-1.5 py-0.5 bg-green-500/20 text-green-500 text-[8px] font-bold rounded-full border border-green-500/30">
                  SYARIAH
                </span>
              )}
            </div>
            <div className="text-xs text-[var(--text-muted)] truncate max-w-[150px]">{stock.name}</div>
          </div>
        </div>
        
        {/* Change Indicator */}
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
          isPositive ? 'bg-green-500/20 text-green-500' : 
          isNegative ? 'bg-red-500/20 text-red-500' : 
          'bg-gray-500/20 text-gray-500'
        }`}>
          {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : null}
          <span className="text-xs font-bold">
            {isPositive ? '+' : ''}{stock.changePercent}%
          </span>
        </div>
      </div>

      {/* Price and Market Info */}
      <div className="space-y-2">
        {/* Current Price */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Harga</span>
          <span className="text-sm font-bold text-[var(--text-primary)]">
            Rp {stock.price.toLocaleString('id-ID')}
          </span>
        </div>

        {/* Market Cap */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <DollarSign size={10} />
            Market Cap
          </span>
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            {stock.marketCap}
          </span>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Volume</span>
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            {stock.volume}
          </span>
        </div>

        {/* P/E Ratio */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">P/E</span>
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            {stock.pe}
          </span>
        </div>

        {/* Sector */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <Building2 size={10} />
            Sektor
          </span>
          <span className="text-xs text-[var(--text-secondary)] truncate max-w-[100px]">
            {stock.sector}
          </span>
        </div>
      </div>

      {/* Footer with Action */}
      <div className="mt-3 pt-3 border-t border-[var(--border-color)]/50">
        <button className="w-full py-1.5 text-xs font-bold bg-[var(--accent)] text-black rounded-lg hover:bg-[var(--accent)]/90 transition-colors">
          Lihat Detail
        </button>
      </div>
    </div>
  );
};

export default StockCard;
