import React, { useState, useMemo } from 'react';
import { Search, Filter, TrendingUp, TrendingDown, Building2, DollarSign, Settings, X, Check } from 'lucide-react';
import StockCard from './StockCard';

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

interface EnhancedStockScreenerProps {
  stocks: Stock[];
  lang?: string;
}

const EnhancedStockScreener: React.FC<EnhancedStockScreenerProps> = ({ stocks, lang = 'id' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    shariah: 'all' as 'all' | 'shariah' | 'non-shariah',
    sector: 'all' as string,
    peRange: 'all' as 'all' | 'low' | 'medium' | 'high',
    marketCapRange: 'all' as 'all' | 'small' | 'medium' | 'large',
    priceRange: 'all' as 'all' | 'low' | 'medium' | 'high',
    sortBy: 'ticker' as 'ticker' | 'price' | 'changePercent' | 'volume' | 'marketCap',
    sortOrder: 'asc' as 'asc' | 'desc'
  });

  // Get unique sectors
  const sectors = useMemo(() => {
    return Array.from(new Set(stocks.map(s => s.sector))).sort();
  }, [stocks]);

  // Filter and sort stocks
  const filteredAndSortedStocks = useMemo(() => {
    let filtered = stocks.filter(stock => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return stock.ticker.toLowerCase().includes(searchLower) || 
               stock.name.toLowerCase().includes(searchLower) ||
               stock.sector.toLowerCase().includes(searchLower);
      }

      // Shariah filter
      if (filters.shariah === 'shariah' && !stock.shariah) return false;
      if (filters.shariah === 'non-shariah' && stock.shariah) return false;

      // Sector filter
      if (filters.sector !== 'all' && stock.sector !== filters.sector) return false;

      // P/E range filter
      if (filters.peRange !== 'all') {
        if (filters.peRange === 'low' && stock.pe >= 15) return false;
        if (filters.peRange === 'medium' && (stock.pe < 15 || stock.pe > 25)) return false;
        if (filters.peRange === 'high' && stock.pe <= 25) return false;
      }

      // Market cap filter
      if (filters.marketCapRange !== 'all') {
        const capValue = parseFloat(stock.marketCap.replace(/[TB]/g, ''));
        if (filters.marketCapRange === 'small' && capValue > 50) return false;
        if (filters.marketCapRange === 'medium' && (capValue <= 50 || capValue > 200)) return false;
        if (filters.marketCapRange === 'large' && capValue <= 200) return false;
      }

      // Price range filter
      if (filters.priceRange !== 'all') {
        if (filters.priceRange === 'low' && stock.price > 1000) return false;
        if (filters.priceRange === 'medium' && (stock.price <= 1000 || stock.price > 5000)) return false;
        if (filters.priceRange === 'high' && stock.price <= 5000) return false;
      }

      return true;
    });

    // Sort stocks
    return filtered.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (filters.sortBy) {
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'changePercent':
          aValue = a.changePercent;
          bValue = b.changePercent;
          break;
        case 'volume':
          aValue = parseFloat(a.volume.replace(/[M]/g, ''));
          bValue = parseFloat(b.volume.replace(/[M]/g, ''));
          break;
        case 'marketCap':
          aValue = parseFloat(a.marketCap.replace(/[TB]/g, ''));
          bValue = parseFloat(b.marketCap.replace(/[TB]/g, ''));
          break;
        default:
          aValue = a.ticker;
          bValue = b.ticker;
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [stocks, searchTerm, filters]);

  const resetFilters = () => {
    setFilters({
      shariah: 'all',
      sector: 'all',
      peRange: 'all',
      marketCapRange: 'all',
      priceRange: 'all',
      sortBy: 'ticker',
      sortOrder: 'asc'
    });
    setSearchTerm('');
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.shariah !== 'all') count++;
    if (filters.sector !== 'all') count++;
    if (filters.peRange !== 'all') count++;
    if (filters.marketCapRange !== 'all') count++;
    if (filters.priceRange !== 'all') count++;
    return count;
  }, [filters]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-4 bg-teal-500 rounded-full" />
          <h2 className="text-sm font-bold uppercase tracking-tight">Stock Screener</h2>
          <span className="px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-bold rounded-full">
            {filteredAndSortedStocks.length} Saham
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-2 transition-colors ${
              showFilters 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)]'
            }`}
          >
            <Filter size={12} />
            Filter
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
          
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="px-3 py-1.5 bg-red-500/20 text-red-500 text-xs font-bold rounded-lg border border-red-500/30 hover:bg-red-500/30 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search 
          size={16} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)]" 
        />
        <input
          type="text"
          placeholder="Cari saham berdasarkan kode, nama, atau sektor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50 focus:border-[var(--accent)]"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Shariah Filter */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">Status Syariah</label>
              <select
                value={filters.shariah}
                onChange={(e) => setFilters(prev => ({ ...prev, shariah: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
              >
                <option value="all">Semua Saham</option>
                <option value="shariah">Syariah Only</option>
                <option value="non-shariah">Non-Syariah</option>
              </select>
            </div>

            {/* Sector Filter */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">Sektor</label>
              <select
                value={filters.sector}
                onChange={(e) => setFilters(prev => ({ ...prev, sector: e.target.value }))}
                className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
              >
                <option value="all">Semua Sektor</option>
                {sectors.map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
            </div>

            {/* P/E Range Filter */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">P/E Ratio</label>
              <select
                value={filters.peRange}
                onChange={(e) => setFilters(prev => ({ ...prev, peRange: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
              >
                <option value="all">Semua P/E</option>
                <option value="low">Rendah (&lt; 15)</option>
                <option value="medium">Sedang (15-25)</option>
                <option value="high">Tinggi (&gt; 25)</option>
              </select>
            </div>

            {/* Market Cap Filter */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">Market Cap</label>
              <select
                value={filters.marketCapRange}
                onChange={(e) => setFilters(prev => ({ ...prev, marketCapRange: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
              >
                <option value="all">Semua Market Cap</option>
                <option value="small">Kecil (&lt; 50T)</option>
                <option value="medium">Sedang (50-200T)</option>
                <option value="large">Besar (&gt; 200T)</option>
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">Harga Saham</label>
              <select
                value={filters.priceRange}
                onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
              >
                <option value="all">Semua Harga</option>
                <option value="low">Rendah (&lt; 1.000)</option>
                <option value="medium">Sedang (1.000-5.000)</option>
                <option value="high">Tinggi (&gt; 5.000)</option>
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="text-xs font-bold text-[var(--text-primary)] mb-2 block">Urutkan</label>
              <div className="flex gap-2">
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="flex-1 px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
                >
                  <option value="ticker">Kode</option>
                  <option value="price">Harga</option>
                  <option value="changePercent">Perubahan %</option>
                  <option value="volume">Volume</option>
                  <option value="marketCap">Market Cap</option>
                </select>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc' }))}
                  className="px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-colors"
                >
                  {filters.sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Summary */}
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Menampilkan {filteredAndSortedStocks.length} dari {stocks.length} saham</span>
        {searchTerm && (
          <span>Hasil pencarian: "{searchTerm}"</span>
        )}
      </div>

      {/* Stock Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAndSortedStocks.map((stock) => (
          <StockCard 
            key={stock.ticker} 
            stock={stock}
            onClick={() => {
              // Handle stock selection - could navigate to detail page or open modal
              console.log('Selected stock:', stock.ticker);
            }}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredAndSortedStocks.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-[var(--text-muted)]" />
          </div>
          <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">Tidak Ada Saham Ditemukan</h3>
          <p className="text-sm text-[var(--text-muted)]">
            Coba ubah filter atau kata kunci pencarian Anda
          </p>
        </div>
      )}
    </div>
  );
};

export default EnhancedStockScreener;
