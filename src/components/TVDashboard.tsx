import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RefreshCw, Monitor, TrendingUp, DollarSign, Globe, BarChart3 } from 'lucide-react';

interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  time: string;
}

interface TVScreen {
  id: string;
  name: string;
  icon: React.ReactNode;
  component: React.ReactNode;
}

const TVDashboard: React.FC = () => {
  const [isLive, setIsLive] = useState(true);
  const [activeScreen, setActiveScreen] = useState('idx');
  const [stockData, setStockData] = useState<StockData[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Mock IDX data
  const mockIDXData: StockData[] = [
    { symbol: 'IHSG', price: 7250.34, change: 45.67, changePercent: 0.63, volume: '2.3B', time: '15:49:30' },
    { symbol: 'BBCA', price: 9850, change: 150, changePercent: 1.55, volume: '45.2M', time: '15:49:28' },
    { symbol: 'TLKM', price: 3250, change: -25, changePercent: -0.76, volume: '28.7M', time: '15:49:25' },
    { symbol: 'BBRI', price: 5175, change: 75, changePercent: 1.47, volume: '67.3M', time: '15:49:22' },
    { symbol: 'UNVR', price: 4875, change: -50, changePercent: -1.02, volume: '12.1M', time: '15:49:20' },
    { symbol: 'BMRI', price: 6425, change: 100, changePercent: 1.58, volume: '34.8M', time: '15:49:18' },
    { symbol: 'ASII', price: 6875, change: 125, changePercent: 1.85, volume: '23.5M', time: '15:49:15' },
    { symbol: 'INDF', price: 7450, change: 0, changePercent: 0, volume: '18.9M', time: '15:49:12' }
  ];

  // Auto refresh IDX data
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate real-time data update
      const updatedData = mockIDXData.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 10,
        change: stock.change + (Math.random() - 0.5) * 5,
        changePercent: stock.changePercent + (Math.random() - 0.5) * 0.1,
        time: new Date().toLocaleTimeString('id-ID')
      }));
      setStockData(updatedData);
      setLastUpdate(new Date());
    }, 3000); // Update every 3 seconds

    setStockData(mockIDXData);
    return () => clearInterval(interval);
  }, [isLive]);

  const IDXScreen = () => (
    <div className="h-full bg-gradient-to-br from-green-50 to-emerald-100 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-green-800">IDX Live Data</h2>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`} />
          <span className="text-sm text-gray-600">
            {isLive ? 'LIVE' : 'PAUSED'}
          </span>
          <span className="text-xs text-gray-500 ml-2">
            {lastUpdate.toLocaleTimeString('id-ID')}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 h-full overflow-hidden">
        {stockData.slice(0, 8).map((stock, index) => (
          <motion.div
            key={stock.symbol}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-4 shadow-sm border border-green-200"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{stock.symbol}</h3>
                <p className="text-2xl font-bold text-gray-900">
                  Rp {stock.price.toLocaleString('id-ID')}
                </p>
              </div>
              <div className={`text-right ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <p className="font-semibold">
                  {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                </p>
                <p className="text-sm">
                  ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                </p>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Vol: {stock.volume}</span>
              <span>{stock.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const GlobalMarketScreen = () => (
    <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Global Markets</h2>
      <div className="grid grid-cols-2 gap-6">
        {[
          { name: 'DOW JONES', value: '38,654.42', change: '+245.67 (+0.64%)', positive: true },
          { name: 'S&P 500', value: '5,234.18', change: '+12.45 (+0.24%)', positive: true },
          { name: 'NASDAQ', value: '16,789.23', change: '-89.34 (-0.53%)', positive: false },
          { name: 'FTSE 100', value: '7,845.12', change: '+23.45 (+0.30%)', positive: true },
          { name: 'NIKKEI 225', value: '38,234.56', change: '+156.78 (+0.41%)', positive: true },
          { name: 'HANG SENG', value: '18,456.78', change: '-67.89 (-0.37%)', positive: false }
        ].map((market, index) => (
          <motion.div
            key={market.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-blue-200"
          >
            <h3 className="font-bold text-lg text-gray-800 mb-2">{market.name}</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{market.value}</p>
            <p className={`font-semibold ${market.positive ? 'text-green-600' : 'text-red-600'}`}>
              {market.change}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const CommoditiesScreen = () => (
    <div className="h-full bg-gradient-to-br from-yellow-50 to-amber-100 p-6">
      <h2 className="text-2xl font-bold text-amber-800 mb-6">Komoditas</h2>
      <div className="grid grid-cols-2 gap-6">
        {[
          { name: 'Emas (USD/oz)', value: '2,345.67', change: '+12.34 (+0.53%)', positive: true },
          { name: 'Minyak Brent', value: '85.23', change: '-1.45 (-1.67%)', positive: false },
          { name: 'Minyak WTI', value: '82.45', change: '-1.23 (-1.47%)', positive: false },
          { name: 'Perak (USD/oz)', value: '28.45', change: '+0.23 (+0.81%)', positive: true },
          { name: 'Tembaga (USD/lb)', value: '4.23', change: '+0.05 (+1.19%)', positive: true },
          { name: 'Aluminium (USD/t)', value: '2,234.56', change: '+34.56 (+1.57%)', positive: true }
        ].map((commodity, index) => (
          <motion.div
            key={commodity.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-amber-200"
          >
            <h3 className="font-bold text-lg text-gray-800 mb-2">{commodity.name}</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{commodity.value}</p>
            <p className={`font-semibold ${commodity.positive ? 'text-green-600' : 'text-red-600'}`}>
              {commodity.change}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const CryptoScreen = () => (
    <div className="h-full bg-gradient-to-br from-purple-50 to-pink-100 p-6">
      <h2 className="text-2xl font-bold text-purple-800 mb-6">Cryptocurrency</h2>
      <div className="grid grid-cols-2 gap-6">
        {[
          { name: 'Bitcoin', value: '$67,234.56', change: '+1,234.56 (+1.87%)', positive: true, icon: '₿' },
          { name: 'Ethereum', value: '$3,456.78', change: '+123.45 (+3.69%)', positive: true, icon: 'Ξ' },
          { name: 'Binance Coin', value: '$567.89', change: '-23.45 (-3.97%)', positive: false, icon: 'BNB' },
          { name: 'Cardano', value: '$0.4567', change: '+0.0234 (+5.41%)', positive: true, icon: 'ADA' },
          { name: 'Solana', value: '$145.67', change: '+8.90 (+6.50%)', positive: true, icon: 'SOL' },
          { name: 'Ripple', value: '$0.6234', change: '+0.0123 (+2.01%)', positive: true, icon: 'XRP' }
        ].map((crypto, index) => (
          <motion.div
            key={crypto.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-purple-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-purple-600">{crypto.icon}</span>
              <h3 className="font-bold text-lg text-gray-800">{crypto.name}</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{crypto.value}</p>
            <p className={`font-semibold ${crypto.positive ? 'text-green-600' : 'text-red-600'}`}>
              {crypto.change}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const screens: TVScreen[] = [
    {
      id: 'idx',
      name: 'IDX Live',
      icon: <TrendingUp className="w-5 h-5" />,
      component: <IDXScreen />
    },
    {
      id: 'global',
      name: 'Global Market',
      icon: <Globe className="w-5 h-5" />,
      component: <GlobalMarketScreen />
    },
    {
      id: 'commodities',
      name: 'Komoditas',
      icon: <BarChart3 className="w-5 h-5" />,
      component: <CommoditiesScreen />
    },
    {
      id: 'crypto',
      name: 'Crypto',
      icon: <DollarSign className="w-5 h-5" />,
      component: <CryptoScreen />
    }
  ];

  const currentScreen = screens.find(s => s.id === activeScreen);

  return (
    <div className="h-screen bg-gray-900 flex">
      {/* Main TV Screen */}
      <div className="flex-1 bg-black relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {currentScreen?.component}
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* TV Frame */}
        <div className="absolute inset-0 border-8 border-gray-800 rounded-lg pointer-events-none" />
        <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded text-sm font-bold flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full bg-white ${isLive ? 'animate-pulse' : ''}`} />
          {isLive ? 'LIVE' : 'PAUSED'}
        </div>
      </div>

      {/* Side Control Panel */}
      <div className="w-80 bg-gray-800 p-6 flex flex-col">
        <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Monitor className="w-6 h-6" />
          TV Dashboard
        </h1>

        {/* Live Control */}
        <div className="mb-8">
          <h3 className="text-white font-semibold mb-4">Kontrol Live</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setIsLive(!isLive)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                isLive 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isLive ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={() => setLastUpdate(new Date())}
              className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Screen Selection */}
        <div className="flex-1">
          <h3 className="text-white font-semibold mb-4">Pilih Layar</h3>
          <div className="space-y-2">
            {screens.map((screen) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(screen.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeScreen === screen.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                }`}
              >
                {screen.icon}
                <span className="font-medium">{screen.name}</span>
                {screen.id === 'idx' && (
                  <span className="ml-auto text-xs bg-red-600 px-2 py-1 rounded">AUTO</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Status Info */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="text-sm text-gray-400">
            <p>Screen: {currentScreen?.name}</p>
            <p>Last Update: {lastUpdate.toLocaleTimeString('id-ID')}</p>
            <p>Status: {isLive ? 'Auto-refresh ON' : 'Auto-refresh OFF'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TVDashboard;
