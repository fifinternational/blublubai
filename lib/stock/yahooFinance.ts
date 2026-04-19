// Mock Yahoo Finance API untuk React/Vite
// Dalam implementasi nyata, ini akan memanggil API Yahoo Finance

interface StockPrice {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
}

interface CompanyInfo {
  name: string;
  sector: string;
  pe: number;
  eps: number;
  marketCap: string;
}

// Mock data untuk simulasi
const mockPrices: Record<string, StockPrice> = {
  'BRIS.JK': { symbol: 'BRIS.JK', price: 2450, change: 40, changePercent: 1.66, volume: '45.2M', marketCap: '145B' },
  'BBRI.JK': { symbol: 'BBRI.JK', price: 4520, change: -30, changePercent: -0.66, volume: '18.2M', marketCap: '580B' },
  'BTPS.JK': { symbol: 'BTPS.JK', price: 3280, change: 25, changePercent: 0.77, volume: '8.5M', marketCap: '85B' },
  'BBCA.JK': { symbol: 'BBCA.JK', price: 9750, change: 50, changePercent: 0.52, volume: '12.5M', marketCap: '1.1T' },
  'TLKM.JK': { symbol: 'TLKM.JK', price: 3820, change: -20, changePercent: -0.52, volume: '82.1M', marketCap: '350B' },
  'GOTO.JK': { symbol: 'GOTO.JK', price: 68, change: -2, changePercent: -2.86, volume: '2450.1M', marketCap: '95B' },
  'INDF.JK': { symbol: 'INDF.JK', price: 6450, change: 50, changePercent: 0.78, volume: '9.5M', marketCap: '85B' },
  'ICBP.JK': { symbol: 'ICBP.JK', price: 11250, change: 150, changePercent: 1.35, volume: '12.1M', marketCap: '220B' },
};

export async function getRealtimePrice(symbol: string): Promise<number> {
  // Pastikan symbol pakai .JK untuk Indonesia
  const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
  
  try {
    // Simulasi API call delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Return mock data
    const mockPrice = mockPrices[fullSymbol];
    return mockPrice?.price || Math.floor(Math.random() * 10000) + 1000;
  } catch (error) {
    console.error(`Error fetching ${fullSymbol}:`, error);
    return 0;
  }
}

export async function getMultipleRealtimePrices(symbols: string[]): Promise<Record<string, number>> {
  const prices: Record<string, number> = {};
  
  for (const symbol of symbols) {
    const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
    prices[fullSymbol] = await getRealtimePrice(fullSymbol);
    
    // Delay untuk menghindari rate limit
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  return prices;
}

export async function getStockData(symbol: string): Promise<StockPrice | null> {
  const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
  
  try {
    // Simulasi API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Return mock data atau generate random
    const mockData = mockPrices[fullSymbol];
    if (mockData) {
      return mockData;
    }
    
    // Generate random data untuk symbol lain
    return {
      symbol: fullSymbol,
      price: Math.floor(Math.random() * 10000) + 1000,
      change: Math.floor(Math.random() * 200) - 100,
      changePercent: (Math.random() * 4) - 2,
      volume: `${Math.floor(Math.random() * 100)}M`,
      marketCap: `${Math.floor(Math.random() * 500)}B`
    };
  } catch (error) {
    console.error(`Error fetching stock data for ${fullSymbol}:`, error);
    return null;
  }
}

export async function getCompanyInfo(symbol: string): Promise<CompanyInfo | null> {
  const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
  
  try {
    // Simulasi API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Mock company info
    const companyInfo: Record<string, CompanyInfo> = {
      'BRIS.JK': { name: 'Bank Syariah Indonesia', sector: 'Banking Syariah', pe: 15.2, eps: 161.18, marketCap: '145B' },
      'BBRI.JK': { name: 'Bank Rakyat Indonesia', sector: 'Banking', pe: 12.3, eps: 367.48, marketCap: '580B' },
      'BBCA.JK': { name: 'Bank Central Asia', sector: 'Banking', pe: 18.5, eps: 527.03, marketCap: '1.1T' },
      'TLKM.JK': { name: 'Telkom Indonesia', sector: 'Telecommunication', pe: 15.8, eps: 241.77, marketCap: '350B' },
      'GOTO.JK': { name: 'GoTo Gojek Tokopedia', sector: 'Technology', pe: -45.2, eps: -1.51, marketCap: '95B' },
    };
    
    return companyInfo[fullSymbol] || {
      name: `Company ${fullSymbol}`,
      sector: 'Unknown',
      pe: 15.0,
      eps: 100.0,
      marketCap: '100B'
    };
  } catch (error) {
    console.error(`Error fetching company info for ${fullSymbol}:`, error);
    return null;
  }
}

// Cache sederhana untuk menghindari terlalu banyak API calls
const priceCache = new Map<string, { price: number; timestamp: number }>();
const CACHE_DURATION = 5000; // 5 detik

export async function getCachedPrice(symbol: string): Promise<number> {
  const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
  const cached = priceCache.get(fullSymbol);
  
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.price;
  }
  
  const price = await getRealtimePrice(fullSymbol);
  priceCache.set(fullSymbol, { price, timestamp: Date.now() });
  
  return price;
}
