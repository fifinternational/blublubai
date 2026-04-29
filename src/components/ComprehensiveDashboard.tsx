import React, { useState } from 'react';
import AdvancedChart from './AdvancedChart';
import MarketSentiment from './MarketSentiment';
import RealTimeStockTicker from './RealTimeStockTicker';
import { TrendingUp, BarChart3, Brain, Activity, Settings } from 'lucide-react';

const ComprehensiveDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'charts' | 'sentiment' | 'ticker'>('overview');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BRIS.JK');

  const popularSymbols = [
    'BRIS.JK', 'BBCA.JK', 'BBRI.JK', 'TLKM.JK', 
    'BTPS.JK', 'GOTO.JK', 'INDF.JK', 'ICBP.JK'
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'charts':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Advanced Charts</h2>
              <select 
                value={selectedSymbol}
                onChange={(e) => setSelectedSymbol(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {popularSymbols.map(symbol => (
                  <option key={symbol} value={symbol}>{symbol}</option>
                ))}
              </select>
            </div>
            <AdvancedChart symbol={selectedSymbol} />
          </div>
        );
      
      case 'sentiment':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Market Sentiment Analysis</h2>
            <MarketSentiment />
          </div>
        );
      
      case 'ticker':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Real-Time Stock Ticker</h2>
            <RealTimeStockTicker 
              symbols={popularSymbols} 
              maxItems={15}
              showVolume={true}
              showChangePercent={true}
              autoScroll={true}
            />
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Market Overview</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Chart</h3>
                <AdvancedChart symbol={selectedSymbol} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Market Sentiment</h3>
                <MarketSentiment />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Live Market Data</h3>
              <RealTimeStockTicker 
                symbols={popularSymbols.slice(0, 6)} 
                maxItems={6}
                showVolume={true}
                showChangePercent={true}
                autoScroll={false}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">Blublub Finance</h1>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                Yahoo Finance Integrated
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Activity className="w-4 h-4" />
                <span>Live Data</span>
              </div>
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Overview
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('charts')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'charts'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Advanced Charts
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('sentiment')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'sentiment'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Market Sentiment
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('ticker')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'ticker'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Live Ticker
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              <p>© 2024 Blublub Finance - Enhanced with Yahoo Finance API</p>
              <p className="mt-1">Real-time market data for Indonesian Shariah investments</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Data refresh: 3-30 seconds</span>
              <span>•</span>
              <span>API: Yahoo Finance</span>
              <span>•</span>
              <span>Coverage: Stocks, Sukuk, Reksadana, Gold</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ComprehensiveDashboard;
