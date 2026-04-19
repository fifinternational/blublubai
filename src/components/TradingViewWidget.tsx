import React, { useEffect, useRef } from 'react';
import { TrendingUp } from 'lucide-react';

const TradingViewWidget = ({ symbol = 'FX_IDC:XAUUSD', lang = 'id' }: { symbol?: string, lang?: 'id' | 'en' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": symbol,
      "interval": "D",
      "timezone": "Asia/Jakarta",
      "theme": "dark",
      "style": "1",
      "locale": "en",
      "enable_publishing": false,
      "allow_symbol_change": true,
      "calendar": false,
      "support_host": "https://www.tradingview.com",
      "details": true,
      "hotlist": false,
      "width": "100%",
      "height": "400"
    });
    
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [symbol]);

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={16} className="text-teal-500" />
        <h3 className="text-[11px] font-black uppercase text-teal-500">
          {lang === 'id' ? 'Grafik Trading' : 'Trading Chart'}
        </h3>
      </div>
      
      <div className="mb-4">
        <div className="flex gap-2 mb-3">
          <button 
            onClick={() => window.location.reload()}
            className="px-3 py-1 bg-teal-500 text-black text-xs font-bold rounded hover:bg-teal-400 transition-colors"
          >
            {lang === 'id' ? 'Perbarui' : 'Refresh'}
          </button>
          <select 
            className="px-3 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs rounded"
            onChange={(e) => {
              // In a real app, this would update the symbol
              console.log('Symbol changed to:', e.target.value);
            }}
          >
            <option value="FX_IDC:XAUUSD">XAU/USD</option>
            <option value="FX_IDC:EURUSD">EUR/USD</option>
            <option value="FX_IDC:GBPUSD">GBP/USD</option>
            <option value="FX_IDC:USDJPY">USD/JPY</option>
            <option value="IDX:IHSG">IHSG</option>
            <option value="IDX:JII">JII</option>
          </select>
        </div>
        
        <div 
          ref={containerRef} 
          className="w-full h-[400px] bg-[var(--bg-tertiary)] rounded-lg overflow-hidden"
        />
      </div>

      <div className="p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg">
        <p className="text-xs text-[var(--text-secondary)]">
          {lang === 'id' 
            ? 'Chart interaktif real-time dengan teknologi TradingView. Gunakan untuk analisis teknikal mendalam.'
            : 'Real-time interactive chart with TradingView technology. Use for in-depth technical analysis.'
          }
        </p>
      </div>
    </div>
  );
};

export default TradingViewWidget;
