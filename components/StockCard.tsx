import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Stock {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  pe: number;
  eps: number;
  is_sharia: boolean;
  logo?: string;
  dayHigh?: number;
  dayLow?: number;
  week52High?: number;
  week52Low?: number;
}

interface StockCardProps {
  stock: Stock;
  isLoading?: boolean;
}

const StockCard: React.FC<StockCardProps> = ({ stock, isLoading = false }) => {
  const isPositive = stock.change >= 0;
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';
  const borderColor = isPositive ? 'border-green-500/30' : 'border-red-500/30';

  if (isLoading) {
    return (
      <div className="finviz-card p-4 animate-pulse">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-300 rounded mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-3/4"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 rounded"></div>
          <div className="h-3 bg-gray-300 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`finviz-card p-4 hover:shadow-lg transition-all cursor-pointer ${bgColor} ${borderColor}`}>
      {/* Header dengan Logo dan Info */}
      <div className="flex items-center gap-3 mb-3">
        {/* Logo Perusahaan */}
        {stock.logo ? (
          <img 
            src={stock.logo} 
            alt={stock.name}
            className="w-12 h-12 rounded-full object-cover border border-gray-300"
            onError={(e) => {
              // Fallback jika logo gagal load
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        
        {/* Fallback Logo */}
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg ${stock.logo ? 'hidden' : ''}`}>
          {stock.symbol.substring(0, 2)}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm truncate">{stock.symbol}</h3>
            {stock.is_sharia && (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">
                Syariah
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 truncate">{stock.name}</p>
          <p className="text-xs text-gray-400">{stock.sector || 'Unknown'}</p>
        </div>
      </div>

      {/* Price Information */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-gray-500 mb-1">Price</p>
          <p className="text-lg font-bold">
            Rp {stock.price.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 mb-1">Change</p>
          <div className={`flex items-center justify-end gap-1 ${changeColor}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="font-bold text-sm">
              {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Additional Metrics with Extended Data */}
      <div className="grid grid-cols-3 gap-2 text-xs border-t border-gray-200 pt-2">
        <div>
          <p className="text-gray-500">Volume</p>
          <p className="font-semibold">{stock.volume}</p>
        </div>
        <div>
          <p className="text-gray-500">P/E</p>
          <p className="font-semibold">{stock.pe.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-gray-500">Market Cap</p>
          <p className="font-semibold">{stock.marketCap}</p>
        </div>
      </div>
      
      {/* Extended Financial Metrics */}
      {(stock.dayHigh || stock.dayLow) && (
        <div className="grid grid-cols-2 gap-2 text-xs mt-2">
          <div>
            <p className="text-gray-500">Day Range</p>
            <p className="font-semibold">
              {stock.dayLow?.toLocaleString('id-ID')} - {stock.dayHigh?.toLocaleString('id-ID')}
            </p>
          </div>
          <div>
            <p className="text-gray-500">52W Range</p>
            <p className="font-semibold">
              {stock.week52Low?.toLocaleString('id-ID')} - {stock.week52High?.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      )}

      {/* Price Change Bar */}
      <div className="mt-3">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              isPositive ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{ 
              width: `${Math.min(Math.abs(stock.changePercent) * 20, 100)}%` 
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default StockCard;
