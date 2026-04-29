import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, TrendingUp, TrendingDown, RefreshCw, Building2, DollarSign, Star } from 'lucide-react';
import StockCard from './StockCard';
import { useRealtimeStock } from '../hooks/useRealtimeStock';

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

interface EnhancedStockScreenerProps {
  stocks: Stock[];
  lang?: 'id' | 'en';
}

const EnhancedStockScreener: React.FC<EnhancedStockScreenerProps> = ({ stocks: initialStocks, lang = 'id' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showShariaOnly, setShowShariaOnly] = useState(false);
  const [selectedSector, setSelectedSector] = useState('all');
  const [sortBy, setSortBy] = useState<'symbol' | 'price' | 'change' | 'volume'>('symbol');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Get unique sectors
  const sectors = useMemo(() => {
    const uniqueSectors = [...new Set(initialStocks.map(stock => stock.sector).filter(Boolean))];
    return uniqueSectors.sort();
  }, [initialStocks]);

  // Filter stocks based on criteria
  const filteredStocks = useMemo(() => {
    let filtered = initialStocks;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(stock => 
        stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sharia filter
    if (showShariaOnly) {
      filtered = filtered.filter(stock => stock.is_sharia);
    }

    // Sector filter
    if (selectedSector !== 'all') {
      filtered = filtered.filter(stock => stock.sector === selectedSector);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'symbol':
          aValue = a.symbol;
          bValue = b.symbol;
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'change':
          aValue = a.changePercent;
          bValue = b.changePercent;
          break;
        case 'volume':
          aValue = parseFloat(a.volume.replace('M', '')) || 0;
          bValue = parseFloat(b.volume.replace('M', '')) || 0;
          break;
        default:
          aValue = a.symbol;
          bValue = b.symbol;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [initialStocks, searchTerm, showShariaOnly, selectedSector, sortBy, sortOrder]);

  // Get symbols for realtime data
  const symbols = filteredStocks.map(stock => stock.symbol);
  const { stockData, isLoading, error, lastUpdate, refreshPrices } = useRealtimeStock(symbols);

  // Merge static data with realtime data
  const stocksWithRealtimeData = useMemo(() => {
    return filteredStocks.map(stock => {
      const realtimeData = stockData[stock.symbol];
      return realtimeData ? { ...stock, ...realtimeData } : stock;
    });
  }, [filteredStocks, stockData]);
  
  // Enhanced stock data with logos from Yahoo Finance
  const enhancedStocksWithLogos = useMemo(() => {
    return stocksWithRealtimeData.map(stock => ({
      ...stock,
      logo: stock.logo || `https://logo.clearbit.com/${stock.symbol.replace('.JK', '').toLowerCase()}.co.id`
    }));
  }, [stocksWithRealtimeData]);

  // Stats
  const stats = useMemo(() => {
    const total = filteredStocks.length;
    const sharia = filteredStocks.filter(s => s.is_sharia).length;
    const gainers = filteredStocks.filter(s => s.changePercent > 0).length;
    const losers = filteredStocks.filter(s => s.changePercent < 0).length;
    
    return { total, sharia, gainers, losers };
  }, [filteredStocks]);

  const handleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-4">Indonesian Stock Screener</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm opacity-90">Total Stocks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{stats.sharia}</div>
            <div className="text-sm opacity-90">Sharia Stocks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-300">{stats.gainers}</div>
            <div className="text-sm opacity-90">Gainers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-300">{stats.losers}</div>
            <div className="text-sm opacity-90">Losers</div>
          </div>
        </div>
        {lastUpdate && (
          <div className="text-xs mt-3 opacity-75">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Filters and Search */}
      <div className="finviz-card p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Sector Filter */}
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="all">All Sectors</option>
            {sectors.map(sector => (
              <option key={sector} value={sector}>{sector}</option>
            ))}
          </select>

          {/* Sharia Filter */}
          <button
            onClick={() => setShowShariaOnly(!showShariaOnly)}
            className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
              showShariaOnly 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {showShariaOnly ? ' Sharia Only ' : ' All Stocks '}
          </button>

          {/* View Mode */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex-1 px-3 py-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex-1 px-3 py-2 rounded-lg transition-colors ${
                viewMode === 'list' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-gray-600">Sort by:</span>
          {[
            { key: 'symbol', label: 'Symbol' },
            { key: 'price', label: 'Price' },
            { key: 'change', label: 'Change %' },
            { key: 'volume', label: 'Volume' }
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => handleSort(key as typeof sortBy)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                sortBy === key
                  ? 'bg-teal-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {label}
              {sortBy === key && (
                <span className="ml-1">{sortOrder === 'asc' ? 'up' : 'down'}</span>
              )}
            </button>
          ))}
          
          <button
            onClick={refreshPrices}
            disabled={isLoading}
            className="ml-auto px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          <p>Error loading stock data: {error.message}</p>
        </div>
      )}

      {/* Stock List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {enhancedStocksWithLogos.map((stock) => (
            <StockCard 
              key={stock.symbol} 
              stock={stock} 
              isLoading={isLoading}
            />
          ))}
        </div>
      ) : (
        <div className="finviz-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Symbol</th>
                  <th className="px-4 py-3 text-left font-semibold">Name</th>
                  <th className="px-4 py-3 text-left font-semibold">Sector</th>
                  <th className="px-4 py-3 text-right font-semibold">Price</th>
                  <th className="px-4 py-3 text-right font-semibold">Change</th>
                  <th className="px-4 py-3 text-right font-semibold">Volume</th>
                  <th className="px-4 py-3 text-right font-semibold">P/E</th>
                  <th className="px-4 py-3 text-center font-semibold">Sharia</th>
                </tr>
              </thead>
              <tbody>
                {enhancedStocksWithLogos.map((stock) => (
                  <tr key={stock.symbol} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold">
                      <div className="flex items-center gap-2">
                        {stock.logo && (
                          <img 
                            src={stock.logo} 
                            alt={stock.symbol} 
                            className="w-5 h-5 rounded" 
                            onError={(e) => (e.currentTarget.style.display = 'none')} 
                          />
                        )}
                        {stock.symbol}
                      </div>
                    </td>
                    <td className="px-4 py-3">{stock.name}</td>
                    <td className="px-4 py-3 text-gray-600">{stock.sector}</td>
                    <td className="px-4 py-3 text-right font-mono">
                      Rp {stock.price.toLocaleString('id-ID')}
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${
                      stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <div className="flex items-center justify-end gap-1">
                        {stock.changePercent >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {stock.changePercent.toFixed(2)}%
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">{stock.volume}</td>
                    <td className="px-4 py-3 text-right">{stock.pe.toFixed(1)}</td>
                    <td className="px-4 py-3 text-center">
                      {stock.is_sharia ? (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Yes
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredStocks.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No stocks found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default EnhancedStockScreener;
