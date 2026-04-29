// Enhanced Yahoo Finance API untuk React/Vite
// Real integration with Yahoo Finance API for Indonesian market data

// Real Yahoo Finance API integration
const YAHOO_FINANCE_BASE_URL = 'https://query1.finance.yahoo.com/v8/finance/chart';
const YAHOO_FINANCE_QUOTE_URL = 'https://query1.finance.yahoo.com/v7/finance/quote';

interface ChartData {
  timestamp: number[];
  open: number[];
  high: number[];
  low: number[];
  close: number[];
  volume: number[];
}

interface TechnicalIndicators {
  rsi: number[];
  macd: {
    macd: number[];
    signal: number[];
    histogram: number[];
  };
  sma: {
    sma20: number[];
    sma50: number[];
    sma200: number[];
  };
}

interface MarketSentiment {
  fearGreedIndex: number;
  marketMood: 'Extreme Fear' | 'Fear' | 'Neutral' | 'Greed' | 'Extreme Greed';
  volatilityIndex: number;
}

interface StockPrice {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  logo?: string;
  dayHigh: number;
  dayLow: number;
  week52High: number;
  week52Low: number;
  eps?: number;
  pe?: number;
  bid?: number;
  ask?: number;
  previousClose?: number;
  open?: number;
  beta?: number;
  dividend?: number;
  dividendYield?: number;
}

interface CompanyInfo {
  name: string;
  sector: string;
  pe: number;
  eps: number;
  marketCap: string;
  logo?: string;
  website?: string;
  industry?: string;
  description?: string;
}

interface SukukData {
  symbol: string;
  name: string;
  price: number;
  yield: number;
  coupon: number;
  maturity: string;
  rating: string;
}

interface ReksadanaData {
  symbol: string;
  name: string;
  nav: number;
  return1d: number;
  return1w: number;
  return1m: number;
  returnYtd: number;
  return1y: number;
  category: string;
  riskLevel: 'Low' | 'Medium' | 'High';
}

interface GoldData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  unit: string;
}

// Real Yahoo Finance API functions
export async function fetchRealTimeQuote(symbol: string): Promise<StockPrice | null> {
  try {
    const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
    const url = `${YAHOO_FINANCE_QUOTE_URL}?symbols=${fullSymbol}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch quote');
    
    const data = await response.json();
    const quote = data.quoteResponse.result[0];
    
    if (!quote) return null;
    
    return {
      symbol: quote.symbol,
      price: quote.regularMarketPrice || 0,
      change: quote.regularMarketChange || 0,
      changePercent: quote.regularMarketChangePercent || 0,
      volume: formatVolume(quote.regularMarketVolume || 0),
      marketCap: formatMarketCap(quote.marketCap || 0),
      dayHigh: quote.regularMarketDayHigh || 0,
      dayLow: quote.regularMarketDayLow || 0,
      week52High: quote.fiftyTwoWeekHigh || 0,
      week52Low: quote.fiftyTwoWeekLow || 0,
      eps: quote.epsTrailingTwelveMonths,
      pe: quote.trailingPE,
      bid: quote.bid,
      ask: quote.ask,
      previousClose: quote.regularMarketPreviousClose,
      open: quote.regularMarketOpen,
      beta: quote.beta,
      dividend: quote.dividendRate,
      dividendYield: quote.dividendYield,
      logo: `https://logo.clearbit.com/${quote.symbol.replace('.JK', '').toLowerCase()}.co.id`
    };
  } catch (error) {
    console.error(`Error fetching real-time quote for ${symbol}:`, error);
    return getMockStockData(symbol);
  }
}

export async function fetchChartData(symbol: string, interval: string = '1d', range: string = '1mo'): Promise<ChartData | null> {
  try {
    const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
    const url = `${YAHOO_FINANCE_BASE_URL}/${fullSymbol}?interval=${interval}&range=${range}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch chart data');
    
    const data = await response.json();
    const chart = data.chart.result[0];
    
    if (!chart) return null;
    
    return {
      timestamp: chart.timestamp,
      open: chart.indicators.quote[0].open,
      high: chart.indicators.quote[0].high,
      low: chart.indicators.quote[0].low,
      close: chart.indicators.quote[0].close,
      volume: chart.indicators.quote[0].volume
    };
  } catch (error) {
    console.error(`Error fetching chart data for ${symbol}:`, error);
    return getMockChartData();
  }
}

export async function fetchTechnicalIndicators(symbol: string): Promise<TechnicalIndicators | null> {
  try {
    // For now, return mock technical indicators
    // In production, this would integrate with a technical analysis API
    return getMockTechnicalIndicators();
  } catch (error) {
    console.error(`Error fetching technical indicators for ${symbol}:`, error);
    return null;
  }
}

export async function fetchMarketSentiment(): Promise<MarketSentiment | null> {
  try {
    // Mock market sentiment data
    return {
      fearGreedIndex: 45,
      marketMood: 'Neutral',
      volatilityIndex: 18.5
    };
  } catch (error) {
    console.error('Error fetching market sentiment:', error);
    return null;
  }
}

// Helper functions
function formatVolume(volume: number): string {
  if (volume >= 1000000000) return `${(volume / 1000000000).toFixed(1)}B`;
  if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
  if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
  return volume.toString();
}

function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1000000000000) return `${(marketCap / 1000000000000).toFixed(1)}T`;
  if (marketCap >= 1000000000) return `${(marketCap / 1000000000).toFixed(1)}B`;
  if (marketCap >= 1000000) return `${(marketCap / 1000000).toFixed(1)}M`;
  return marketCap.toString();
}

// Mock data fallback functions
function getMockStockData(symbol: string): StockPrice {
  const mockData: Record<string, StockPrice> = {
    'BRIS.JK': { 
      symbol: 'BRIS.JK', 
      price: 2450, 
      change: 40, 
      changePercent: 1.66, 
      volume: '45.2M', 
      marketCap: '145B',
      logo: 'https://logo.clearbit.com/bsi.id',
      dayHigh: 2480,
      dayLow: 2420,
      week52High: 2850,
      week52Low: 1950,
      eps: 161.18,
      pe: 15.2,
      bid: 2445,
      ask: 2455,
      previousClose: 2410,
      open: 2425,
      beta: 0.85,
      dividend: 0,
      dividendYield: 0
    },
    'BBRI.JK': { 
      symbol: 'BBRI.JK', 
      price: 4520, 
      change: -30, 
      changePercent: -0.66, 
      volume: '18.2M', 
      marketCap: '580B',
      logo: 'https://logo.clearbit.com/bankbri.co.id',
      dayHigh: 4560,
      dayLow: 4500,
      week52High: 5250,
      week52Low: 3850,
      eps: 367.48,
      pe: 12.3,
      bid: 4515,
      ask: 4525,
      previousClose: 4550,
      open: 4540,
      beta: 1.2,
      dividend: 285,
      dividendYield: 6.3
    },
    'BTPS.JK': { 
      symbol: 'BTPS.JK', 
      price: 3280, 
      change: 25, 
      changePercent: 0.77, 
      volume: '8.5M', 
      marketCap: '85B',
      logo: 'https://logo.clearbit.com/btpnsyariah.co.id',
      dayHigh: 3300,
      dayLow: 3250,
      week52High: 3650,
      week52Low: 2850,
      eps: 145.21,
      pe: 22.6,
      bid: 3275,
      ask: 3285,
      previousClose: 3255,
      open: 3260,
      beta: 0.95,
      dividend: 0,
      dividendYield: 0
    },
    'BBCA.JK': { 
      symbol: 'BBCA.JK', 
      price: 9750, 
      change: 50, 
      changePercent: 0.52, 
      volume: '12.5M', 
      marketCap: '1.1T',
      logo: 'https://logo.clearbit.com/bca.co.id',
      dayHigh: 9800,
      dayLow: 9700,
      week52High: 10500,
      week52Low: 7500,
      eps: 527.03,
      pe: 18.5,
      bid: 9745,
      ask: 9755,
      previousClose: 9700,
      open: 9720,
      beta: 0.75,
      dividend: 580,
      dividendYield: 5.95
    },
  'TLKM.JK': { 
    symbol: 'TLKM.JK', 
    price: 3820, 
    change: -20, 
    changePercent: -0.52, 
    volume: '82.1M', 
    marketCap: '350B',
    logo: 'https://logo.clearbit.com/telkom.co.id',
    dayHigh: 3850,
    dayLow: 3800,
    week52High: 4200,
    week52Low: 3200,
      eps: 241.77,
      pe: 15.8,
      bid: 3815,
      ask: 3825,
      previousClose: 3840,
      open: 3830,
      beta: 0.65,
      dividend: 228,
      dividendYield: 5.97
    },
    'GOTO.JK': { 
      symbol: 'GOTO.JK', 
      price: 68, 
      change: -2, 
      changePercent: -2.86, 
      volume: '2450.1M', 
      marketCap: '95B',
      logo: 'https://logo.clearbit.com/gojek.com',
      dayHigh: 72,
      dayLow: 67,
      week52High: 156,
      week52Low: 58,
      eps: -1.51,
      pe: -45.2,
      bid: 67,
      ask: 69,
      previousClose: 70,
      open: 71,
      beta: 2.1,
      dividend: 0,
      dividendYield: 0
    },
  'INDF.JK': { 
    symbol: 'INDF.JK', 
    price: 6450, 
    change: 50, 
    changePercent: 0.78, 
    volume: '9.5M', 
    marketCap: '85B',
    logo: 'https://logo.clearbit.com/indfood.com',
    dayHigh: 6480,
    dayLow: 6400,
    week52High: 7250,
    week52Low: 5800,
      eps: 289.35,
      pe: 22.3,
      bid: 6445,
      ask: 6455,
      previousClose: 6400,
      open: 6410,
      beta: 0.85,
      dividend: 386,
      dividendYield: 5.98
    },
  'ICBP.JK': { 
    symbol: 'ICBP.JK', 
    price: 11250, 
    change: 150, 
    changePercent: 1.35, 
    volume: '12.1M', 
    marketCap: '220B',
    logo: 'https://logo.clearbit.com/indfoodcbp.com',
    dayHigh: 11300,
    dayLow: 11100,
    week52High: 12800,
    week52Low: 9800,
    eps: 456.78,
      pe: 24.6,
      bid: 11245,
      ask: 11255,
      previousClose: 11100,
      open: 11150,
      beta: 0.95,
      dividend: 675,
      dividendYield: 6.0
    }
  };
  
  return mockData[fullSymbol] || {
    symbol: fullSymbol,
    price: Math.floor(Math.random() * 10000) + 1000,
    change: Math.floor(Math.random() * 200) - 100,
    changePercent: (Math.random() * 4) - 2,
    volume: `${Math.floor(Math.random() * 100)}M`,
    marketCap: `${Math.floor(Math.random() * 500)}B`,
    logo: `https://logo.clearbit.com/${fullSymbol.replace('.JK', '').toLowerCase()}.co.id`,
    dayHigh: 0,
    dayLow: 0,
    week52High: 0,
    week52Low: 0,
    eps: 0,
    pe: 0,
    bid: 0,
    ask: 0,
    previousClose: 0,
    open: 0,
    beta: 1,
    dividend: 0,
    dividendYield: 0
  };
}

function getMockChartData(): ChartData {
  const now = Date.now();
  const timestamps = [];
  const opens = [];
  const highs = [];
  const lows = [];
  const closes = [];
  const volumes = [];
  
  // Generate 30 days of mock data
  for (let i = 29; i >= 0; i--) {
    const timestamp = now - (i * 24 * 60 * 60 * 1000);
    const basePrice = 2000 + Math.random() * 3000;
    const volatility = 50 + Math.random() * 100;
    
    timestamps.push(timestamp);
    opens.push(basePrice);
    highs.push(basePrice + volatility);
    lows.push(basePrice - volatility);
    closes.push(basePrice + (Math.random() - 0.5) * volatility);
    volumes.push(Math.floor(Math.random() * 10000000));
  }
  
  return { timestamp: timestamps, open: opens, high: highs, low: lows, close: closes, volume: volumes };
}

function getMockTechnicalIndicators(): TechnicalIndicators {
  const length = 30;
  return {
    rsi: Array.from({ length }, () => 30 + Math.random() * 40),
    macd: {
      macd: Array.from({ length }, () => (Math.random() - 0.5) * 10),
      signal: Array.from({ length }, () => (Math.random() - 0.5) * 8),
      histogram: Array.from({ length }, () => (Math.random() - 0.5) * 5)
    },
    sma: {
      sma20: Array.from({ length }, () => 2000 + Math.random() * 2000),
      sma50: Array.from({ length }, () => 2000 + Math.random() * 2000),
      sma200: Array.from({ length }, () => 2000 + Math.random() * 2000)
    }
  };
}

export async function getRealtimePrice(symbol: string): Promise<number> {
  // Use real API first, fallback to mock
  const quote = await fetchRealTimeQuote(symbol);
  return quote?.price || 0;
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
  // Use real API first, fallback to mock
  return await fetchRealTimeQuote(symbol);
}

export async function getCompanyInfo(symbol: string): Promise<CompanyInfo | null> {
  const fullSymbol = symbol.includes('.JK') ? symbol : `${symbol}.JK`;
  
  try {
    // Simulasi API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Mock company info dengan logo dan data lengkap
    const companyInfo: Record<string, CompanyInfo> = {
      'BRIS.JK': { 
        name: 'Bank Syariah Indonesia', 
        sector: 'Banking Syariah', 
        pe: 15.2, 
        eps: 161.18, 
        marketCap: '145B',
        logo: 'https://logo.clearbit.com/bsi.id',
        website: 'https://www.bsi.id',
        industry: 'Islamic Banking',
        description: 'Largest Islamic bank in Indonesia providing Shariah-compliant financial services'
      },
      'BBRI.JK': { 
        name: 'Bank Rakyat Indonesia', 
        sector: 'Banking', 
        pe: 12.3, 
        eps: 367.48, 
        marketCap: '580B',
        logo: 'https://logo.clearbit.com/bankbri.co.id',
        website: 'https://www.bankbri.co.id',
        industry: 'Conventional Banking',
        description: 'One of the largest state-owned banks in Indonesia'
      },
      'BBCA.JK': { 
        name: 'Bank Central Asia', 
        sector: 'Banking', 
        pe: 18.5, 
        eps: 527.03, 
        marketCap: '1.1T',
        logo: 'https://logo.clearbit.com/bca.co.id',
        website: 'https://www.bca.co.id',
        industry: 'Private Banking',
        description: 'Largest private bank in Indonesia by market capitalization'
      },
      'TLKM.JK': { 
        name: 'Telkom Indonesia', 
        sector: 'Telecommunication', 
        pe: 15.8, 
        eps: 241.77, 
        marketCap: '350B',
        logo: 'https://logo.clearbit.com/telkom.co.id',
        website: 'https://www.telkom.co.id',
        industry: 'Telecommunications',
        description: 'Largest telecommunications company in Indonesia'
      },
      'GOTO.JK': { 
        name: 'GoTo Gojek Tokopedia', 
        sector: 'Technology', 
        pe: -45.2, 
        eps: -1.51, 
        marketCap: '95B',
        logo: 'https://logo.clearbit.com/gojek.com',
        website: 'https://www.goto.com',
        industry: 'Technology & E-commerce',
        description: 'Largest digital ecosystem in Indonesia combining ride-hailing and e-commerce'
      },
    };
    
    return companyInfo[fullSymbol] || {
      name: `Company ${fullSymbol}`,
      sector: 'Unknown',
      pe: 15.0,
      eps: 100.0,
      marketCap: '100B',
      logo: `https://logo.clearbit.com/${fullSymbol.replace('.JK', '').toLowerCase()}.co.id`,
      website: `https://www.${fullSymbol.replace('.JK', '').toLowerCase()}.co.id`,
      industry: 'General',
      description: `Company information for ${fullSymbol}`
    };
  } catch (error) {
    console.error(`Error fetching company info for ${fullSymbol}:`, error);
    return null;
  }
}

// Cache sederhana untuk menghindari terlalu banyak API calls
const priceCache = new Map<string, { price: number; timestamp: number }>();
const CACHE_DURATION = 5000; // 5 detik

// Sukuk Data Functions
export async function getSukukData(symbol?: string): Promise<SukukData[]> {
  try {
    // Simulasi API call delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Mock sukuk data
    const mockSukuk: SukukData[] = [
      {
        symbol: 'SR018',
        name: 'Sukuk Negara Ritel SR018',
        price: 100.5,
        yield: 6.25,
        coupon: 6.25,
        maturity: '2028-06-15',
        rating: 'AAA'
      },
      {
        symbol: 'SBSN001',
        name: 'Sukuk BSI SBN001',
        price: 99.8,
        yield: 5.85,
        coupon: 5.75,
        maturity: '2027-12-20',
        rating: 'AA+'
      },
      {
        symbol: 'SBSN002',
        name: 'Sukuk BTPN Syariah',
        price: 101.2,
        yield: 6.45,
        coupon: 6.30,
        maturity: '2029-03-10',
        rating: 'AA'
      }
    ];
    
    if (symbol) {
      return mockSukuk.filter(sukuk => sukuk.symbol === symbol);
    }
    
    return mockSukuk;
  } catch (error) {
    console.error('Error fetching sukuk data:', error);
    return [];
  }
}

// Reksadana Data Functions
export async function getReksadanaData(category?: string): Promise<ReksadanaData[]> {
  try {
    // Simulasi API call delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Mock reksadana data
    const mockReksadana: ReksadanaData[] = [
      {
        symbol: 'SUCORINF',
        name: 'Sucorinvest Shariah Money Market',
        nav: 1250.75,
        return1d: 0.02,
        return1w: 0.12,
        return1m: 0.48,
        returnYtd: 2.85,
        return1y: 5.42,
        category: 'Pasar Uang Syariah',
        riskLevel: 'Low'
      },
      {
        symbol: 'MANDIRID',
        name: 'Mandiri Investa Dana Syariah',
        nav: 1450.25,
        return1d: 0.01,
        return1w: 0.08,
        return1m: 0.35,
        returnYtd: 2.45,
        return1y: 4.85,
        category: 'Pendapatan Tetap Syariah',
        riskLevel: 'Low'
      },
      {
        symbol: 'SCHRODER',
        name: 'Schroder Syariah Balanced',
        nav: 1850.50,
        return1d: 0.15,
        return1w: 0.85,
        return1m: 2.45,
        returnYtd: 6.25,
        return1y: 8.12,
        category: 'Campuran Syariah',
        riskLevel: 'Medium'
      },
      {
        symbol: 'DANAREKS',
        name: 'Danareksa Mawar Syariah',
        nav: 2250.00,
        return1d: 0.25,
        return1w: 1.25,
        return1m: 3.85,
        returnYtd: 8.45,
        return1y: 9.23,
        category: 'Saham Syariah',
        riskLevel: 'High'
      }
    ];
    
    if (category) {
      return mockReksadana.filter(rd => rd.category.toLowerCase().includes(category.toLowerCase()));
    }
    
    return mockReksadana;
  } catch (error) {
    console.error('Error fetching reksadana data:', error);
    return [];
  }
}

// Gold/Emas Data Functions
export async function getGoldData(): Promise<GoldData[]> {
  try {
    // Simulasi API call delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Mock gold data
    const mockGold: GoldData[] = [
      {
        symbol: 'GOLDID',
        name: 'Emas Antam 1 Gram',
        price: 1050000,
        change: 5000,
        changePercent: 0.48,
        currency: 'IDR',
        unit: 'gram'
      },
      {
        symbol: 'GOLDAU',
        name: 'Gold Spot Price',
        price: 2345.60,
        change: 15.20,
        changePercent: 0.65,
        currency: 'USD',
        unit: 'ounce'
      },
      {
        symbol: 'XAUUSD',
        name: 'Gold Futures',
        price: 2350.80,
        change: 18.40,
        changePercent: 0.79,
        currency: 'USD',
        unit: 'ounce'
      }
    ];
    
    return mockGold;
  } catch (error) {
    console.error('Error fetching gold data:', error);
    return [];
  }
}

// Comprehensive Market Data Function
export async function getAllMarketData(): Promise<{
  stocks: StockPrice[];
  sukuk: SukukData[];
  reksadana: ReksadanaData[];
  gold: GoldData[];
}> {
  try {
    const [stocks, sukuk, reksadana, gold] = await Promise.all([
      Promise.all(Object.keys(mockPrices).map(symbol => getStockData(symbol))),
      getSukukData(),
      getReksadanaData(),
      getGoldData()
    ]);
    
    return {
      stocks: stocks.filter(Boolean) as StockPrice[],
      sukuk,
      reksadana,
      gold
    };
  } catch (error) {
    console.error('Error fetching all market data:', error);
    return {
      stocks: [],
      sukuk: [],
      reksadana: [],
      gold: []
    };
  }
}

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
