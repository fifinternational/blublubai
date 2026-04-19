import React, { useState, useEffect } from 'react';

type Language = 'id' | 'en';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  Newspaper, 
  Clock, 
  ExternalLink,
  RefreshCw,
  AlertCircle,
  DollarSign,
  Building,
  Globe,
  Zap
} from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: 'market' | 'economy' | 'corporate' | 'commodities' | 'regulation';
  timestamp: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  impact: 'high' | 'medium' | 'low';
  url?: string;
}

interface MarketData {
  index: string;
  value: number;
  change: number;
  changePercent: number;
  volume: string;
}

const NewsFeed = ({ lang = 'id' }: { lang?: Language }) => {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Sample news data
  const sampleNews: NewsItem[] = [
    {
      id: '1',
      title: 'BI Pertahankan Suku Bunga Acuan 5.75%',
      summary: 'Bank Indonesia memutuskan untuk mempertahankan suku bunga acuan BI 7-Day Reverse Repo Rate pada level 5.75% dalam rapat dewan gubernur bulan ini.',
      source: 'Bank Indonesia',
      category: 'economy',
      timestamp: '2 jam lalu',
      sentiment: 'neutral',
      impact: 'high',
      url: '#'
    },
    {
      id: '2',
      title: 'Harga Emas Antam Naik Rp 5.000 per Gram',
      summary: 'Harga emas Antam hari ini naik Rp 5.000 menjadi Rp 1.463.000 per gram, seiring dengan penguatan harga emas global.',
      source: 'Antam',
      category: 'commodities',
      timestamp: '1 jam lalu',
      sentiment: 'positive',
      impact: 'medium',
      url: '#'
    },
    {
      id: '3',
      title: 'IHSG Ditutup Naik 0.3% di Level 7.245',
      summary: 'Indeks Harga Saham Gabungan (IHSG) hari ini ditutup naik 0.3% ke level 7.245, didorong oleh sektor perbankan dan consumer goods.',
      source: 'BEI',
      category: 'market',
      timestamp: '4 jam lalu',
      sentiment: 'positive',
      impact: 'high',
      url: '#'
    },
    {
      id: '4',
      title: 'Pemerintah Rilis Sukuk Baru Seri ST008',
      summary: 'Pemerintah akan menerbitkan Sukuk Tabungan seri ST008 dengan imbal hasil 6.5% dan tenor 3 tahun untuk membiayai defisit anggaran.',
      source: 'Kemenkeu',
      category: 'regulation',
      timestamp: '3 jam lalu',
      sentiment: 'neutral',
      impact: 'medium',
      url: '#'
    },
    {
      id: '5',
      title: 'Reksadana Syariah Catatkan Aliran Dana Positif',
      summary: 'Industri reksadana syariah mencatatkan aliran dana masuk sebesar Rp 2.5 triliun sepanjang kuartal I 2024.',
      source: 'OJK',
      category: 'market',
      timestamp: '5 jam lalu',
      sentiment: 'positive',
      impact: 'medium',
      url: '#'
    },
    {
      id: '6',
      title: 'OJK Perketat Aturan Pinjaman Online Syariah',
      summary: 'Otoritas Jasa Keuangan akan memperketat aturan pinjaman online syariah untuk melindungi konsumen dan mencegah praktik predatory lending.',
      source: 'OJK',
      category: 'regulation',
      timestamp: '6 jam lalu',
      sentiment: 'neutral',
      impact: 'high',
      url: '#'
    },
    {
      id: '7',
      title: 'Bank Syariah Indonesia Laporan Laba Q1 2024',
      summary: 'BSI mencatatkan laba bersih Q1 2024 sebesar Rp 1.2 triliun, naik 15% YoY, didorong oleh pertumbuhan pembiayaan dan fee based income.',
      source: 'BSI',
      category: 'corporate',
      timestamp: '7 jam lalu',
      sentiment: 'positive',
      impact: 'high',
      url: '#'
    },
    {
      id: '8',
      title: 'Harga Minyak Mentah Stabil di $85 per Barrel',
      summary: 'Harga minyak mentah Brent stabil di level $85 per barrel setelah OPEC+ memutuskan untuk mempertahankan kuota produksi.',
      source: 'Reuters',
      category: 'commodities',
      timestamp: '8 jam lalu',
      sentiment: 'neutral',
      impact: 'medium',
      url: '#'
    }
  ];

  const sampleMarketData: MarketData[] = [
    { index: 'IHSG', value: 7245.67, change: 21.45, changePercent: 0.30, volume: '12.5T' },
    { index: 'JII', value: 523.89, change: 3.21, changePercent: 0.62, volume: '2.1T' },
    { index: 'LQ45', value: 945.23, change: -2.87, changePercent: -0.30, volume: '8.7T' },
    { index: 'IDX30', value: 456.78, change: 1.23, changePercent: 0.27, volume: '6.3T' }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setNewsItems(sampleNews);
      setMarketData(sampleMarketData);
      setIsLoading(false);
      setLastUpdate(new Date());
    }, 1000);
  }, []);

  const refreshNews = () => {
    setIsLoading(true);
    setTimeout(() => {
      setNewsItems(sampleNews);
      setMarketData(sampleMarketData);
      setIsLoading(false);
      setLastUpdate(new Date());
    }, 1000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'market': return <TrendingUp className="w-4 h-4" />;
      case 'economy': return <Globe className="w-4 h-4" />;
      case 'corporate': return <Building className="w-4 h-4" />;
      case 'commodities': return <DollarSign className="w-4 h-4" />;
      case 'regulation': return <AlertCircle className="w-4 h-4" />;
      default: return <Newspaper className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'market': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'economy': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'corporate': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'commodities': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'regulation': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="w-3 h-3 text-green-500" />;
      case 'negative': return <TrendingDown className="w-3 h-3 text-red-500" />;
      default: return <div className="w-3 h-3 bg-gray-400 rounded-full" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'border-l-4 border-l-red-500';
      case 'medium': return 'border-l-4 border-l-yellow-500';
      case 'low': return 'border-l-4 border-l-green-500';
      default: return '';
    }
  };

  const filteredNews = selectedCategory === 'all' 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory);

  const categories = [
    { id: 'all', name: 'Semua', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'market', name: 'Pasar', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'economy', name: 'Ekonomi', icon: <Globe className="w-4 h-4" /> },
    { id: 'corporate', name: 'Korporasi', icon: <Building className="w-4 h-4" /> },
    { id: 'commodities', name: 'Komoditas', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'regulation', name: 'Regulasi', icon: <AlertCircle className="w-4 h-4" /> }
  ];

  return (
    <div className="bg-[var(--bg-primary)] p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-teal-500 flex items-center gap-2">
            <Newspaper className="w-5 h-5" />
            Financial News Feed
          </h2>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            Berita terkini pasar keuangan dan investasi syariah
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--text-muted)]">
            Update: {lastUpdate.toLocaleTimeString('id-ID')}
          </span>
          <button
            onClick={refreshNews}
            className="p-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg hover:border-teal-500 transition-colors"
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Market Overview */}
      <div className="mb-6">
        <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-teal-500" />
          Market Overview
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {marketData.map((market, index) => (
            <motion.div
              key={market.index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  {market.index}
                </span>
                {getSentimentIcon(market.change >= 0 ? 'positive' : 'negative')}
              </div>
              <div className="mb-1">
                <span className="text-lg font-bold text-[var(--text-primary]">
                  {market.value.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${
                  market.change >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {market.change >= 0 ? '+' : ''}{market.change.toFixed(2)} ({market.changePercent >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%)
                </span>
                <span className="text-[9px] text-[var(--text-muted]">
                  Vol: {market.volume}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-teal-500 text-black border-teal-500'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-teal-500'
              }`}
            >
              {category.icon}
              <span className="text-xs font-bold">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* News List */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <AnimatePresence>
            {filteredNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-4 hover:border-teal-500/50 transition-all ${getImpactColor(news.impact)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold border ${getCategoryColor(news.category)}`}>
                      {news.category.toUpperCase()}
                    </span>
                    {getSentimentIcon(news.sentiment)}
                  </div>
                  <div className="flex items-center gap-2 text-[9px] text-[var(--text-muted)]">
                    <Clock className="w-3 h-3" />
                    {news.timestamp}
                  </div>
                </div>
                
                <h4 className="text-sm font-bold text-[var(--text-primary] mb-2 line-clamp-2">
                  {news.title}
                </h4>
                
                <p className="text-xs text-[var(--text-secondary] line-clamp-3 mb-2">
                  {news.summary}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[var(--text-muted]">
                    Sumber: {news.source}
                  </span>
                  {news.url && (
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] text-teal-500 hover:text-teal-400 transition-colors"
                    >
                      Baca selengkapnya
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;
