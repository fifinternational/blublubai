export const translations = {
  id: {
    // Navigation
    'nav.home': 'Beranda',
    'nav.charts': 'Grafik',
    'nav.community': 'Komunitas',
    'nav.portfolio': 'Portofolio',
    'nav.ai': 'AI',
    
    // AI Analysis Section
    'ai.title': 'Analisis Keuangan Syariah AI',
    'ai.subtitle': 'Analisis mendalam saham dan produk syariah dengan kecerdasan buatan',
    'ai.lastUpdate': 'Update Terakhir',
    'ai.confidence': 'Confidence',
    'ai.detail': 'Detail',
    'ai.disclaimer': 'Analisis AI bersifat informatif, bukan rekomendasi investasi. Lakukan riset mandiri sebelum berinvestasi.',
    
    // Product Types
    'product.saham': 'Saham',
    'product.reksadana': 'Reksa Dana',
    'product.sukuk': 'Sukuk',
    'product.emas': 'Emas',
    
    // Product Names
    'product.jii.title': 'JII Saham Syariah',
    'product.jii.analysis': 'Berdasarkan analisis teknikal dan fundamental, indeks JII menunjukkan tren positif dengan support level yang kuat.',
    'product.reksadana.title': 'Reksa Dana Syariah',
    'product.reksadana.analysis': 'Performa reksa dana syariah menunjukkan pertumbuhan stabil dengan alokasi aset yang optimal.',
    'product.sukuk.title': 'Sukuk Negara Ritel',
    'product.sukuk.analysis': 'Sukuk ritel menunjukkan stabilitas dengan imbal hasil yang kompetitif untuk investasi jangka menengah.',
    'product.emas.title': 'Emas Antam',
    'product.emas.analysis': 'Harga emas mengalami koreksi teknikal setelah rally sebelumnya, namun tetap menjadi safe haven.',
    
    // Time
    'time.minutesAgo': 'menit lalu',
    'time.now': 'Sekarang',
    
    // Market
    'market.trending': 'Trending',
    'market.overview': 'Market Overview',
    'market.indonesia': 'Indonesia Trading View - Live Market Indices',
    'market.indonesiaIndices': 'Indonesia Market Indices',
    'market.realtime': 'Real-time',
    
    // Common
    'common.loading': 'Memuat...',
    'common.error': 'Terjadi kesalahan',
    'common.retry': 'Coba Lagi',
    'common.close': 'Tutup',
    'common.save': 'Simpan',
    'common.cancel': 'Batal',
    'common.search': 'Cari',
    'common.filter': 'Filter',
    'common.sort': 'Urutkan',
    'common.more': 'Lebih Banyak',
    'common.less': 'Lebih Sedikit',
    
    // App
    'tagline': 'Shariah Investment Platform',
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.charts': 'Charts',
    'nav.community': 'Community',
    'nav.portfolio': 'Portfolio',
    'nav.ai': 'AI',
    
    // AI Analysis Section
    'ai.title': 'AI Shariah Financial Analysis',
    'ai.subtitle': 'In-depth analysis of shariah stocks and products with artificial intelligence',
    'ai.lastUpdate': 'Last Update',
    'ai.confidence': 'Confidence',
    'ai.detail': 'Detail',
    'ai.disclaimer': 'AI analysis is for informational purposes only, not investment recommendations. Do your own research before investing.',
    
    // Product Types
    'product.saham': 'Stocks',
    'product.reksadana': 'Mutual Funds',
    'product.sukuk': 'Bonds',
    'product.emas': 'Gold',
    
    // Product Names
    'product.jii.title': 'JII Shariah Stocks',
    'product.jii.analysis': 'Based on technical and fundamental analysis, JII index shows positive trend with strong support levels.',
    'product.reksadana.title': 'Shariah Mutual Funds',
    'product.reksadana.analysis': 'Shariah mutual funds performance shows stable growth with optimal asset allocation.',
    'product.sukuk.title': 'Retail Government Bonds',
    'product.sukuk.analysis': 'Retail bonds show stability with competitive yields for medium-term investment.',
    'product.emas.title': 'Antam Gold',
    'product.emas.analysis': 'Gold price is experiencing technical correction after previous rally, but remains a safe haven.',
    
    // Time
    'time.minutesAgo': 'minutes ago',
    'time.now': 'Now',
    
    // Market
    'market.trending': 'Trending',
    'market.overview': 'Market Overview',
    'market.indonesia': 'Indonesia Trading View - Live Market Indices',
    'market.indonesiaIndices': 'Indonesia Market Indices',
    'market.realtime': 'Real-time',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.retry': 'Retry',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.more': 'More',
    'common.less': 'Less',
    
    // App
    'tagline': 'Shariah Investment Platform',
  }
};

export type TranslationKey = keyof typeof translations.id;

export const useTranslation = (lang: 'id' | 'en') => {
  const t = (key: string, fallback?: string) => {
    const keys = key.split('.');
    let value: any = translations[lang];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || fallback || key;
  };
  
  return { t };
};
