import React, { useState, useEffect } from 'react';
import { useRealtimeMultipleStocks } from '../../hooks/useRealtimeDataStream';
import { TrendingUp, TrendingDown, Activity, Wifi, WifiOff } from 'lucide-react';

interface RealTimeStockTickerProps {
  symbols: string[];
  maxItems?: number;
  showVolume?: boolean;
  showChangePercent?: boolean;
  autoScroll?: boolean;
}

const RealTimeStockTicker: React.FC<RealTimeStockTickerProps> = ({
  symbols,
  maxItems = 10,
  showVolume = true,
  showChangePercent = true,
  autoScroll = true
}) => {
  const { stocksData, isConnected, lastUpdate, error } = useRealtimeMultipleStocks(symbols, 3000); // 3 second updates
  
  const stockList = Object.values(stocksData).slice(0, maxItems);

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  const formatChange = (change: number, changePercent: number) => {
    const isPositive = change >= 0;
    return (
      <div className={`flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        <span className="font-medium">
          {isPositive ? '+' : ''}{change.toFixed(0)}
        </span>
        {showChangePercent && (
          <span className="text-xs">
            ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
          </span>
        )}
      </div>
    );
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center gap-2 text-red-600">
          <WifiOff size={16} />
          <span className="text-sm font-medium">Connection Error</span>
        </div>
        <p className="text-xs text-red-500 mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-900">Live Market Data</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
              isConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {isConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
              <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
            {lastUpdate && (
              <span className="text-xs text-gray-500">
                {lastUpdate.toLocaleTimeString('id-ID')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stock Ticker */}
      <div className={`overflow-x-auto ${autoScroll ? 'scrollbar-hide' : ''}`}>
        <div className={`${autoScroll ? 'animate-scroll' : ''}`}>
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Change
                </th>
                {showVolume && (
                  <th className="px-4 py-2 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Volume
                  </th>
                )}
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Day Range
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {stockList.map((stock, index) => (
                <tr 
                  key={stock.symbol} 
                  className={`hover:bg-gray-50 transition-colors ${
                    index === 0 ? 'animate-pulse bg-blue-50' : ''
                  }`}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {stock.logo && (
                        <img 
                          src={stock.logo} 
                          alt={stock.symbol}
                          className="w-6 h-6 rounded-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {stock.symbol}
                        </div>
                        <div className="text-xs text-gray-500">
                          {stock.symbol.replace('.JK', '')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      {formatPrice(stock.price)}
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {formatChange(stock.change, stock.changePercent)}
                  </td>
                  {showVolume && (
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <div className="text-sm text-gray-900">
                        {stock.volume}
                      </div>
                    </td>
                  )}
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="text-xs text-gray-600">
                      {stock.dayLow && stock.dayHigh ? (
                        <>
                          {formatPrice(stock.dayLow)} - {formatPrice(stock.dayHigh)}
                        </>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {stockList.length} of {symbols.length} symbols
          </span>
          <span>
            Updates every 3 seconds
          </span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `
      }} />
    </div>
  );
};

export default RealTimeStockTicker;
