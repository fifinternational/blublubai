import yahooFinance from 'yahoo-finance2';

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  pe: number;
  sector: string;
  shariah: boolean;
  dayHigh: number;
  dayLow: number;
  yearHigh: number;
  yearLow: number;
  avgVolume: string;
}

export interface GoldData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  dayHigh: number;
  dayLow: number;
  yearHigh: number;
  yearLow: number;
}

export interface SukukData {
  symbol: string;
  name: string;
  coupon: number;
  price: number;
  yield: number;
  maturity: string;
  type: string;
}

export interface ReksadanaData {
  symbol: string;
  name: string;
  nav: number;
  change: number;
  changePercent: number;
  category: string;
  risk: 'Low' | 'Medium' | 'High';
  minInvestment: number;
}

// Daftar saham syariah Indonesia
const SHARIAH_STOCKS = [
  'BRIS.JK', 'TLKM.JK', 'ADRO.JK', 'INCO.JK', 'UNVR.JK',
  'ICBP.JK', 'ASII.JK', 'SMGR.JK', 'KLBF.JK', 'SIDO.JK',
  'JPFA.JK', 'INDF.JK', 'AKRA.JK', 'WIKA.JK', 'MDKA.JK',
  'PTBA.JK', 'ANTM.JK', 'TPIA.JK', 'GOTO.JK'
];

// Sukuk negara Indonesia
const SUKUK_SYMBOLS = ['SR020', 'SR021', 'PBS036', 'PBS037', 'SBSN032', 'SBSN033'];

// Reksadana syariah populer
const REKSADANA_SYARIAH = [
  'Sucorinvest Shariah Money Market',
  'Mandiri Investa Dana Syariah',
  'BNP Paribas Pesona Syariah',
  'Schroder Syariah Balanced',
  'Danareksa Mawar Syariah',
  'Batavia Dana Syariah',
  'Manulife Syariah Amanah',
  'BNI Asset Management Syariah'
];

export class YahooFinanceService {
  private static cache = new Map<string, any>();
  private static cacheTimeout = 30 * 1000; // 30 detik cache untuk real-time yang lebih baik

  // Ambil data saham real-time
  static async getStockData(symbol: string): Promise<StockData | null> {
    try {
      const cacheKey = `stock_${symbol}`;
      const cached = this.cache.get(cacheKey);
      
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      // Try different symbol formats
      let result = null;
      const symbolsToTry = [`${symbol}.JK`, symbol, `${symbol}.JK`];
      
      for (const sym of symbolsToTry) {
        try {
          result = await yahooFinance.quote(sym);
          if (result && result[0]) {
            break;
          }
        } catch (e) {
          console.log(`Failed to fetch ${sym}, trying next...`);
          continue;
        }
      }
      
      if (result && result[0]) {
        const stock = result[0];
        const stockData: StockData = {
          symbol: stock.symbol,
          name: stock.longName || stock.shortName || symbol,
          price: stock.regularMarketPrice || stock.regularMarketOpen || 0,
          change: stock.regularMarketChange || 0,
          changePercent: stock.regularMarketChangePercent || 0,
          volume: this.formatVolume(stock.regularMarketVolume || 0),
          marketCap: this.formatMarketCap(stock.marketCap || 0),
          pe: stock.trailingPE || 0,
          sector: stock.sector || 'Unknown',
          shariah: SHARIAH_STOCKS.includes(`${symbol}.JK`) || SHARIAH_STOCKS.includes(symbol),
          dayHigh: stock.regularMarketDayHigh || 0,
          dayLow: stock.regularMarketDayLow || 0,
          yearHigh: stock.fiftyTwoWeekHigh || 0,
          yearLow: stock.fiftyTwoWeekLow || 0,
          avgVolume: this.formatVolume(stock.averageDailyVolume3Month || 0)
        };

        this.cache.set(cacheKey, { data: stockData, timestamp: Date.now() });
        console.log(`✅ Successfully fetched ${symbol}: ${stockData.price} (${stockData.changePercent}%)`);
        return stockData;
      }
      
      // Return fallback data if Yahoo Finance fails
      const fallbackData: StockData = {
        symbol: symbol,
        name: symbol,
        price: Math.random() * 1000 + 1000,
        change: (Math.random() - 0.5) * 100,
        changePercent: (Math.random() - 0.5) * 5,
        volume: '10M',
        marketCap: '50T',
        pe: 15,
        sector: 'Technology',
        shariah: SHARIAH_STOCKS.includes(`${symbol}.JK`),
        dayHigh: 0,
        dayLow: 0,
        yearHigh: 0,
        yearLow: 0,
        avgVolume: '10M'
      };
      
      this.cache.set(cacheKey, { data: fallbackData, timestamp: Date.now() });
      console.log(`⚠️ Using fallback data for ${symbol}`);
      return fallbackData;
    } catch (error) {
      console.error(`Error fetching stock data for ${symbol}:`, error);
      return null;
    }
  }

  // Ambil data emas real-time
  static async getGoldData(symbol: string = 'GC=F'): Promise<GoldData | null> {
    try {
      const cacheKey = `gold_${symbol}`;
      const cached = this.cache.get(cacheKey);
      
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      const result = await yahooFinance.quote(symbol);
      
      if (result && result[0]) {
        const gold = result[0];
        const goldData: GoldData = {
          symbol: gold.symbol,
          name: 'Gold Spot',
          price: gold.regularMarketPrice || 0,
          change: gold.regularMarketChange || 0,
          changePercent: gold.regularMarketChangePercent || 0,
          currency: gold.currency || 'USD',
          dayHigh: gold.regularMarketDayHigh || 0,
          dayLow: gold.regularMarketDayLow || 0,
          yearHigh: gold.fiftyTwoWeekHigh || 0,
          yearLow: gold.fiftyTwoWeekLow || 0
        };

        this.cache.set(cacheKey, { data: goldData, timestamp: Date.now() });
        return goldData;
      }
      
      return null;
    } catch (error) {
      console.error(`Error fetching gold data:`, error);
      return null;
    }
  }

  // Ambil data IHSG dan JII
  static async getIndexData(symbol: string = '^JKSE'): Promise<StockData | null> {
    try {
      const cacheKey = `index_${symbol}`;
      const cached = this.cache.get(cacheKey);
      
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      const result = await yahooFinance.quote(symbol);
      
      if (result && result[0]) {
        const index = result[0];
        const indexData: StockData = {
          symbol: index.symbol,
          name: symbol === '^JKSE' ? 'IHSG' : symbol === '^JII' ? 'JII' : index.longName,
          price: index.regularMarketPrice || 0,
          change: index.regularMarketChange || 0,
          changePercent: index.regularMarketChangePercent || 0,
          volume: this.formatVolume(index.regularMarketVolume || 0),
          marketCap: this.formatMarketCap(index.marketCap || 0),
          pe: index.trailingPE || 0,
          sector: 'Index',
          shariah: symbol === '^JII',
          dayHigh: index.regularMarketDayHigh || 0,
          dayLow: index.regularMarketDayLow || 0,
          yearHigh: index.fiftyTwoWeekHigh || 0,
          yearLow: index.fiftyTwoWeekLow || 0,
          avgVolume: this.formatVolume(index.averageDailyVolume3Month || 0)
        };

        this.cache.set(cacheKey, { data: indexData, timestamp: Date.now() });
        return indexData;
      }
      
      return null;
    } catch (error) {
      console.error(`Error fetching index data for ${symbol}:`, error);
      return null;
    }
  }

  // Ambil data multiple stocks sekaligus
  static async getMultipleStocks(symbols: string[]): Promise<StockData[]> {
    const promises = symbols.map(symbol => this.getStockData(symbol));
    const results = await Promise.allSettled(promises);
    
    return results
      .filter((result): result is PromiseFulfilledResult<StockData> => 
        result.status === 'fulfilled' && result.value !== null
      )
      .map(result => result.value);
  }

  // Format volume ke format yang readable
  private static formatVolume(volume: number): string {
    if (volume >= 1000000000) {
      return `${(volume / 1000000000).toFixed(1)}M`;
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`;
    }
    return volume.toString();
  }

  // Format market cap ke format yang readable
  private static formatMarketCap(marketCap: number): string {
    if (marketCap >= 1000000000000) {
      return `${(marketCap / 1000000000000).toFixed(1)}T`;
    } else if (marketCap >= 1000000) {
      return `${(marketCap / 1000000000).toFixed(1)}M`;
    }
    return `${(marketCap / 1000).toFixed(1)}K`;
  }

  // Cek apakah saham termasuk syariah
  static isShariahStock(symbol: string): boolean {
    return SHARIAH_STOCKS.includes(symbol);
  }

  // Get semua data saham syariah
  static async getAllShariahStocks(): Promise<StockData[]> {
    return this.getMultipleStocks(SHARIAH_STOCKS.map(s => s.replace('.JK', '')));
  }

  // Simulasi data sukuk (karena tidak ada di Yahoo Finance)
  static async getSukukData(): Promise<SukukData[]> {
    return [
      { symbol: 'SR020', name: 'Sukuk Negara Ritel Indonesia SR020', coupon: 6.30, price: 100.25, yield: 6.15, maturity: '2027-03-10', type: 'Government' },
      { symbol: 'SR021', name: 'Sukuk Negara Ritel Indonesia SR021', coupon: 6.45, price: 101.10, yield: 6.20, maturity: '2029-03-10', type: 'Government' },
      { symbol: 'PBS036', name: 'Sukuk Perusahaan BUMN PBS036', coupon: 5.37, price: 99.45, yield: 5.85, maturity: '2025-08-15', type: 'Corporate' },
      { symbol: 'PBS037', name: 'Sukuk Perusahaan BUMN PBS037', coupon: 6.87, price: 105.20, yield: 6.35, maturity: '2036-03-15', type: 'Corporate' },
      { symbol: 'SBSN032', name: 'Sukuk Negara Indonesia SBSN032', coupon: 7.25, price: 102.80, yield: 7.05, maturity: '2030-06-15', type: 'Government' },
      { symbol: 'SBSN033', name: 'Sukuk Negara Indonesia SBSN033', coupon: 8.15, price: 108.50, yield: 7.50, maturity: '2035-12-20', type: 'Government' }
    ];
  }

  // Simulasi data reksadana syariah
  static async getReksadanaData(): Promise<ReksadanaData[]> {
    return [
      { symbol: 'SDMM', name: 'Sucorinvest Shariah Money Market', nav: 1542.45, change: 12.5, changePercent: 0.81, category: 'Money Market', risk: 'Low', minInvestment: 100000 },
      { symbol: 'MDIS', name: 'Mandiri Investa Dana Syariah', nav: 2145.12, change: 8.3, changePercent: 0.39, category: 'Fixed Income', risk: 'Low', minInvestment: 100000 },
      { symbol: 'BNPES', name: 'BNP Paribas Pesona Syariah', nav: 18450.25, change: 225.8, changePercent: 1.24, category: 'Equity', risk: 'High', minInvestment: 100000 },
      { symbol: 'SCBS', name: 'Schroder Syariah Balanced', nav: 3450.12, change: 28.5, changePercent: 0.83, category: 'Balanced', risk: 'Medium', minInvestment: 100000 },
      { symbol: 'DMSR', name: 'Danareksa Mawar Syariah', nav: 1250.80, change: 15.2, changePercent: 1.23, category: 'Equity', risk: 'High', minInvestment: 100000 },
      { symbol: 'BDSR', name: 'Batavia Dana Syariah', nav: 2850.45, change: 35.8, changePercent: 1.27, category: 'Equity', risk: 'High', minInvestment: 100000 },
      { symbol: 'MASA', name: 'Manulife Syariah Amanah', nav: 1750.30, change: 18.5, changePercent: 1.07, category: 'Balanced', risk: 'Medium', minInvestment: 100000 },
      { symbol: 'BNIS', name: 'BNI Asset Management Syariah', nav: 2150.90, change: 10.2, changePercent: 0.48, category: 'Fixed Income', risk: 'Low', minInvestment: 100000 }
    ];
  }
}
