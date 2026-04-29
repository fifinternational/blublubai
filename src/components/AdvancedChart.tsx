import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { fetchChartData, fetchTechnicalIndicators, ChartData, TechnicalIndicators } from '../../lib/stock/yahooFinance';
import { TrendingUp, TrendingDown, Activity, BarChart3 } from 'lucide-react';

interface AdvancedChartProps {
  symbol: string;
  interval?: '1d' | '1w' | '1m';
  range?: '1d' | '5d' | '1mo' | '3mo' | '6mo' | '1y' | '2y' | '5y' | '10y' | 'ytd' | 'max';
}

const AdvancedChart: React.FC<AdvancedChartProps> = ({ 
  symbol, 
  interval = '1d', 
  range = '1mo' 
}) => {
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [technicalIndicators, setTechnicalIndicators] = useState<TechnicalIndicators | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPrice, setCurrentPrice] = useState<number>(0);
  const [priceChange, setPriceChange] = useState<number>(0);
  const [priceChangePercent, setPriceChangePercent] = useState<number>(0);

  useEffect(() => {
    loadChartData();
  }, [symbol, interval, range]);

  const loadChartData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [data, indicators] = await Promise.all([
        fetchChartData(symbol, interval, range),
        fetchTechnicalIndicators(symbol)
      ]);
      
      if (data) {
        setChartData(data);
        // Calculate current price and change from chart data
        const prices = data.close || [];
        if (prices.length > 0) {
          const current = prices[prices.length - 1];
          const previous = prices[prices.length - 2] || prices[0];
          setCurrentPrice(current);
          setPriceChange(current - previous);
          setPriceChangePercent(((current - previous) / previous) * 100);
        }
      }
      
      setTechnicalIndicators(indicators);
    } catch (err) {
      setError('Failed to load chart data');
      console.error('Chart data error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatChartData = () => {
    if (!chartData) return [];
    
    return chartData.timestamp.map((timestamp, index) => ({
      time: new Date(timestamp).toLocaleDateString('id-ID', { 
        month: 'short', 
        day: 'numeric' 
      }),
      price: chartData.close[index] || 0,
      high: chartData.high[index] || 0,
      low: chartData.low[index] || 0,
      volume: chartData.volume[index] || 0,
      rsi: technicalIndicators?.rsi[index] || 0,
      sma20: technicalIndicators?.sma.sma20[index] || 0,
      sma50: technicalIndicators?.sma.sma50[index] || 0
    }));
  };

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
    return volume.toString();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="animate-pulse">
          <div className="h-64 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error || !chartData) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="text-center text-red-500">
          <BarChart3 className="w-12 h-12 mx-auto mb-2" />
          <p>{error || 'No chart data available'}</p>
        </div>
      </div>
    );
  }

  const chartDataFormatted = formatChartData();
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{symbol}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(currentPrice)}
              </span>
              <div className={`flex items-center gap-1 px-2 py-1 rounded ${
                isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span className="text-sm font-medium">
                  {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <select 
              value={range} 
              onChange={(e) => {/* Handle range change */}}
              className="px-3 py-1 border border-gray-300 rounded text-sm"
            >
              <option value="1d">1D</option>
              <option value="5d">5D</option>
              <option value="1mo">1M</option>
              <option value="3mo">3M</option>
              <option value="6mo">6M</option>
              <option value="1y">1Y</option>
              <option value="5y">5Y</option>
            </select>
            <select 
              value={interval}
              onChange={(e) => {/* Handle interval change */}}
              className="px-3 py-1 border border-gray-300 rounded text-sm"
            >
              <option value="1d">Daily</option>
              <option value="1w">Weekly</option>
              <option value="1m">Monthly</option>
            </select>
          </div>
        </div>

        {/* Technical Indicators Summary */}
        {technicalIndicators && (
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">RSI (14)</p>
              <p className="font-semibold">{technicalIndicators.rsi[technicalIndicators.rsi.length - 1]?.toFixed(2) || 'N/A'}</p>
            </div>
            <div>
              <p className="text-gray-500">SMA (20)</p>
              <p className="font-semibold">{formatPrice(technicalIndicators.sma.sma20[technicalIndicators.sma.sma20.length - 1] || 0)}</p>
            </div>
            <div>
              <p className="text-gray-500">SMA (50)</p>
              <p className="font-semibold">{formatPrice(technicalIndicators.sma.sma50[technicalIndicators.sma.sma50.length - 1] || 0)}</p>
            </div>
            <div>
              <p className="text-gray-500">Volume</p>
              <p className="font-semibold">{formatVolume(chartData.volume[chartData.volume.length - 1] || 0)}</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Chart */}
      <div className="p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartDataFormatted}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
                tickFormatter={(value) => `Rp ${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip 
                formatter={(value: number) => [formatPrice(value), 'Price']}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={isPositive ? '#10b981' : '#ef4444'}
                fill={isPositive ? '#10b981' : '#ef4444'}
                fillOpacity={0.1}
                strokeWidth={2}
              />
              {/* Moving Averages */}
              {technicalIndicators && (
                <>
                  <Line
                    type="monotone"
                    dataKey="sma20"
                    stroke="#3b82f6"
                    strokeWidth={1}
                    dot={false}
                    strokeDasharray="5 5"
                  />
                  <Line
                    type="monotone"
                    dataKey="sma50"
                    stroke="#f59e0b"
                    strokeWidth={1}
                    dot={false}
                    strokeDasharray="5 5"
                  />
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Volume Chart */}
      <div className="p-6 pt-0">
        <div className="h-20">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartDataFormatted}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 10 }}
                stroke="#6b7280"
              />
              <YAxis 
                tick={{ fontSize: 10 }}
                stroke="#6b7280"
                tickFormatter={formatVolume}
              />
              <Tooltip 
                formatter={(value: number) => [formatVolume(value), 'Volume']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#6b7280"
                fill="#6b7280"
                fillOpacity={0.3}
                strokeWidth={1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>Price</span>
          </div>
          {technicalIndicators && (
            <>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>SMA 20</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-amber-500 rounded"></div>
                <span>SMA 50</span>
              </div>
            </>
          )}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-500 rounded"></div>
            <span>Volume</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedChart;
