import React, { useState, useEffect } from 'react';
import { fetchMarketSentiment, MarketSentiment } from '../../lib/stock/yahooFinance';
import { Brain, TrendingUp, TrendingDown, Activity, AlertTriangle } from 'lucide-react';

const MarketSentiment: React.FC = () => {
  const [sentiment, setSentiment] = useState<MarketSentiment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMarketSentiment();
    const interval = setInterval(loadMarketSentiment, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const loadMarketSentiment = async () => {
    try {
      const data = await fetchMarketSentiment();
      setSentiment(data);
    } catch (error) {
      console.error('Error fetching market sentiment:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'Extreme Fear': return 'text-red-600 bg-red-100';
      case 'Fear': return 'text-orange-600 bg-orange-100';
      case 'Neutral': return 'text-yellow-600 bg-yellow-100';
      case 'Greed': return 'text-green-600 bg-green-100';
      case 'Extreme Greed': return 'text-green-700 bg-green-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'Extreme Fear':
      case 'Fear':
        return <TrendingDown className="w-5 h-5" />;
      case 'Neutral':
        return <Activity className="w-5 h-5" />;
      case 'Greed':
      case 'Extreme Greed':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  const getFearGreedColor = (index: number) => {
    if (index < 25) return 'bg-red-500';
    if (index < 45) return 'bg-orange-500';
    if (index < 55) return 'bg-yellow-500';
    if (index < 75) return 'bg-green-400';
    return 'bg-green-600';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-20 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!sentiment) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="text-center text-gray-500">
          <Brain className="w-12 h-12 mx-auto mb-2" />
          <p>Market sentiment data unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Market Sentiment</h3>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-500">Live</span>
          </div>
        </div>
      </div>

      {/* Main Sentiment Display */}
      <div className="p-6">
        <div className="text-center mb-6">
          <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full ${getMoodColor(sentiment.marketMood)}`}>
            {getMoodIcon(sentiment.marketMood)}
            <span className="font-semibold">{sentiment.marketMood}</span>
          </div>
        </div>

        {/* Fear & Greed Index */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Fear & Greed Index</span>
            <span className="text-2xl font-bold text-gray-900">{sentiment.fearGreedIndex}</span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${getFearGreedColor(sentiment.fearGreedIndex)}`}
              style={{ width: `${sentiment.fearGreedIndex}%` }}
            ></div>
          </div>
          
          {/* Scale Labels */}
          <div className="flex justify-between text-xs text-gray-500">
            <span>Extreme Fear</span>
            <span>Fear</span>
            <span>Neutral</span>
            <span>Greed</span>
            <span>Extreme Greed</span>
          </div>
        </div>

        {/* Volatility Index */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">VIX (Volatility Index)</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">{sentiment.volatilityIndex.toFixed(1)}</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                sentiment.volatilityIndex > 30 ? 'bg-red-500' : 
                sentiment.volatilityIndex > 20 ? 'bg-yellow-500' : 
                'bg-green-500'
              }`}
              style={{ width: `${Math.min((sentiment.volatilityIndex / 50) * 100, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low (0-20)</span>
            <span>Medium (20-30)</span>
            <span>High (30+)</span>
          </div>
        </div>

        {/* Market Insights */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium text-gray-700">Fear Signals</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• High volatility detected</li>
              <li>• Market uncertainty</li>
              <li>• Risk-off sentiment</li>
            </ul>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-gray-700">Greed Signals</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Low volatility present</li>
              <li>• Market confidence</li>
              <li>• Risk-on sentiment</li>
            </ul>
          </div>
        </div>

        {/* Recommendation based on sentiment */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">AI Analysis</span>
          </div>
          <p className="text-sm text-blue-800">
            {sentiment.marketMood === 'Extreme Fear' && 'Market shows extreme fear. This often presents buying opportunities for long-term investors, but be prepared for continued volatility.'}
            {sentiment.marketMood === 'Fear' && 'Market sentiment is fearful. Consider defensive positions and gradual accumulation of quality assets at attractive prices.'}
            {sentiment.marketMood === 'Neutral' && 'Market sentiment is balanced. Maintain diversified portfolio and avoid making emotional decisions.'}
            {sentiment.marketMood === 'Greed' && 'Market shows greed. Be cautious with new investments and consider taking some profits on overvalued assets.'}
            {sentiment.marketMood === 'Extreme Greed' && 'Extreme greed detected. This often precedes market corrections. Consider reducing risk exposure.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketSentiment;
