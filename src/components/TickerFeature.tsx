import React from 'react';
import { Activity, TrendingUp, Clock } from 'lucide-react';
import TickerBar from './TickerBar';

interface TickerFeatureProps {
  isDark?: boolean;
  lang?: 'id' | 'en';
}

const TickerFeature: React.FC<TickerFeatureProps> = ({ isDark = false, lang = 'id' }) => {
  const translations = {
    id: {
      title: 'Ticker Pasar Real-Time',
      subtitle: 'Data pasar keuangan syariah langsung dari Indonesia',
      features: [
        'Saham Syariah IDX',
        'Harga Emas Antam',
        'Suku Bunga BI',
        'Reksadana Syariah',
        'Obligasi Sukuk',
        'Kurs Mata Uang'
      ]
    },
    en: {
      title: 'Real-Time Market Ticker',
      subtitle: 'Live Shariah financial market data from Indonesia',
      features: [
        'IDX Shariah Stocks',
        'Antam Gold Prices',
        'BI Interest Rates',
        'Shariah Mutual Funds',
        'Sukuk Bonds',
        'Currency Rates'
      ]
    }
  };

  const t = translations[lang];

  return (
    <div className="w-full space-y-4">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Activity className="text-teal-500" size={24} />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            {t.title}
          </h1>
          <TrendingUp className="text-green-500" size={24} />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t.subtitle}
        </p>
        
        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {t.features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-1 px-3 py-1 bg-teal-500/10 dark:bg-teal-500/20 border border-teal-500/30 rounded-full"
            >
              <Clock size={10} className="text-teal-500" />
              <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticker Bar */}
      <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
        <TickerBar isDark={isDark} />
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-green-600 dark:text-green-400 text-xs font-medium">Market Open</div>
          <div className="text-green-700 dark:text-green-300 text-lg font-bold">09:00</div>
        </div>
        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <div className="text-red-600 dark:text-red-400 text-xs font-medium">Market Close</div>
          <div className="text-red-700 dark:text-red-300 text-lg font-bold">15:50</div>
        </div>
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="text-blue-600 dark:text-blue-400 text-xs font-medium">Time Zone</div>
          <div className="text-blue-700 dark:text-blue-300 text-lg font-bold">WIB</div>
        </div>
        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="text-purple-600 dark:text-purple-400 text-xs font-medium">Update</div>
          <div className="text-purple-700 dark:text-purple-300 text-lg font-bold">Live</div>
        </div>
      </div>
    </div>
  );
};

export default TickerFeature;
