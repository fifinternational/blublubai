// Real-time Stock Data Service
import yahooFinance from 'yahoo-finance2';
import { supabase } from '../lib/supabase';

// List of Indonesian stocks to track
const INDONESIAN_STOCKS = [
  'BRIS.JK', 'TLKM.JK', 'ADRO.JK', 'BBCA.JK', 'BBRI.JK',
  'UNVR.JK', 'INDF.JK', 'KLBF.JK', 'ASII.JK', 'BMRI.JK'
];

// Update stock prices every minute
export const updateStockPrices = async () => {
  try {
    console.log('🔄 Updating stock prices...');
    
    for (const symbol of INDONESIAN_STOCKS) {
      try {
        const quote = await yahooFinance.quote(symbol) as any;
        
        // Update to Supabase
        await supabase
          .from('stock_prices')
          .upsert({
            stock_code: symbol.replace('.JK', ''),
            price: Math.round(quote.regularMarketPrice || 0),
            change_amount: Math.round((quote.regularMarketPrice || 0) - (quote.previousClose || 0)),
            change_percent: ((quote.regularMarketPrice || 0) - (quote.previousClose || 0)) / (quote.previousClose || 1) * 100,
            volume: quote.regularMarketVolume || 0,
            updated_at: new Date()
          });
        
        console.log(`✅ Updated ${symbol.replace('.JK', '')}: ${quote.regularMarketPrice || 0}`);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (error) {
        console.error(`❌ Error updating ${symbol}:`, error.message);
      }
    }
    
    console.log('✅ Stock prices update complete!');
    
  } catch (error) {
    console.error('❌ Error in stock update:', error);
  }
};

// Update mutual funds NAV (simulated - real data would need API)
export const updateMutualFunds = async () => {
  const funds = [
    { name: 'Sucorinvest Shariah Money Market', base_nav: 1542.45 },
    { name: 'Mandiri Investa Dana Syariah', base_nav: 2145.12 },
    { name: 'BNP Paribas Pesona Syariah', base_nav: 18450.25 },
    { name: 'Danareksa Syariah Sedaya', base_nav: 1234.56 },
    { name: 'Schroder Dana Syariah', base_nav: 2345.67 }
  ];

  // Simulate daily NAV changes (real app would use fund API)
  for (const fund of funds) {
    const changePercent = (Math.random() - 0.5) * 2; // -1% to +1%
    const newNav = fund.base_nav * (1 + changePercent / 100);
    
    await supabase
      .from('mutual_funds')
      .upsert({
        name: fund.name,
        nav: Math.round(newNav * 100) / 100,
        return_1d: changePercent,
        updated_at: new Date()
      });
  }
};

// Update Sukuk yields (simulated - real data would need Bond API)
export const updateSukukYields = async () => {
  const sukuk = [
    { name: 'SR020', base_yield: 6.30 },
    { name: 'SR021', base_yield: 6.45 },
    { name: 'PBS036', base_yield: 5.37 },
    { name: 'SBSN033', base_yield: 8.15 }
  ];

  // Simulate yield changes (real app would use bond API)
  for (const item of sukuk) {
    const yieldChange = (Math.random() - 0.5) * 0.1; // -0.05% to +0.05%
    const newYield = item.base_yield + yieldChange;
    
    await supabase
      .from('sukuk_yields')
      .upsert({
        name: item.name,
        yield: Math.round(newYield * 100) / 100,
        price: 100 + (Math.random() - 0.5) * 2, // 99-101
        updated_at: new Date()
      });
  }
};

// Main update function
export const runDataUpdates = async () => {
  await updateStockPrices();
  await updateMutualFunds();
  await updateSukukYields();
};

// Schedule updates (run every minute during market hours)
export const scheduleDataUpdates = () => {
  const updateInterval = setInterval(async () => {
    const now = new Date();
    const jakartaTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Jakarta"}));
    const hour = jakartaTime.getHours();
    const day = jakartaTime.getDay();
    
    // Only update during market hours (9 AM - 4 PM, Monday-Friday)
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 16) {
      await runDataUpdates();
    }
  }, 60000); // Every minute
  
  console.log('📅 Scheduled data updates started (market hours only)');
  
  return updateInterval;
};
