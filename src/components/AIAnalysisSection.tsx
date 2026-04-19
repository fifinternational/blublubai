import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Brain, AlertCircle, DollarSign, Shield, Building2 } from 'lucide-react';
import { useTranslation } from '../lib/translations';

interface AIAnalysis {
  type: 'saham' | 'reksadana' | 'sukuk' | 'emas';
  title: string;
  symbol: string;
  recommendation: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
  analysis: string;
  lastUpdate: string;
  price?: number;
  change?: number;
}

interface AIAnalysisSectionProps {
  lang: 'id' | 'en';
}

const AIAnalysisSection: React.FC<AIAnalysisSectionProps> = ({ lang }) => {
  const { t } = useTranslation(lang);
  
  const [analyses, setAnalyses] = useState<AIAnalysis[]>([]);

  useEffect(() => {
    setAnalyses([
      {
        type: 'saham',
        title: 'Bank Syariah Indonesia',
        symbol: 'BRIS',
        recommendation: 'bullish',
        confidence: 88,
        analysis: lang === 'id' ? 'BRIS lagi gokil parah! Bank syariah ini terus naik, fundamentalnya super solid. Digital banking adoption lagi peak, jadi prospeknya masih cerah. Tapi ingat, kalau market koreksi, banking sector biasanya ikut kena dampak.' : 'BRIS is on fire! This shariah bank continues to rise with super solid fundamentals. Digital banking adoption is at its peak, so prospects remain bright. But remember, if the market corrects, the banking sector usually gets affected.',
        lastUpdate: `3 ${t('time.minutesAgo')}`,
        price: 2120,
        change: 3.45
      },
      {
        type: 'saham',
        title: 'Telkom Indonesia',
        symbol: 'TLKM',
        recommendation: 'neutral',
        confidence: 75,
        analysis: lang === 'id' ? 'TLKM lagi stabil banget, telco giant ini masih jadi blue chip favorite. Dividend yield nya juga lumayan buat long term. 5G rollout masih jadi katalis positif, tapi competition di digital space makin ketat.' : 'TLKM is very stable, this telco giant remains a favorite blue chip. The dividend yield is also quite good for long term. 5G rollout is still a positive catalyst, but competition in digital space is getting tighter.',
        lastUpdate: `5 ${t('time.minutesAgo')}`,
        price: 3325,
        change: 0.25
      },
      {
        type: 'reksadana',
        title: t('product.reksadana.title'),
        symbol: 'RD-SYR',
        recommendation: 'bullish',
        confidence: 78,
        analysis: t('product.reksadana.analysis'),
        lastUpdate: `8 ${t('time.minutesAgo')}`,
        price: 1450.75,
        change: 1.25
      },
      {
        type: 'emas',
        title: t('product.emas.title'),
        symbol: 'GOLD',
        recommendation: 'bearish',
        confidence: 72,
        analysis: t('product.emas.analysis'),
        lastUpdate: `12 ${t('time.minutesAgo')}`,
        price: 1050000,
        change: -0.85
      }
    ]);
  }, [lang, t]);

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case 'bullish':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'bearish':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'bullish':
        return 'border-green-500 bg-green-50';
      case 'bearish':
        return 'border-red-500 bg-red-50';
      default:
        return 'border-yellow-500 bg-yellow-50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'saham':
        return <Building2 className="w-4 h-4" />;
      case 'reksadana':
        return <DollarSign className="w-4 h-4" />;
      case 'sukuk':
        return <Shield className="w-4 h-4" />;
      case 'emas':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Brain className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'saham':
        return t('product.saham');
      case 'reksadana':
        return t('product.reksadana');
      case 'sukuk':
        return t('product.sukuk');
      case 'emas':
        return t('product.emas');
      default:
        return type;
    }
  };

  const formatPrice = (price: number, type: string) => {
    if (type === 'emas') {
      return `Rp ${price.toLocaleString('id-ID')}/gram`;
    }
    return price?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 mb-6 text-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{t('ai.title')}</h2>
            <p className="text-blue-100 text-sm">{t('ai.subtitle')}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-blue-100">{t('ai.lastUpdate')}</div>
          <div className="text-sm font-medium">{new Date().toLocaleTimeString(lang === 'id' ? 'id-ID' : 'en-US')}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyses.map((analysis, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg p-4 text-gray-800 border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${getRecommendationColor(
              analysis.recommendation
            )}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="text-gray-600">
                  {getTypeIcon(analysis.type)}
                </div>
                <span className="text-xs font-medium text-gray-500 uppercase">
                  {getTypeLabel(analysis.type)}
                </span>
              </div>
              {getRecommendationIcon(analysis.recommendation)}
            </div>

            <div className="mb-3">
              <h3 className="font-bold text-sm mb-1">{analysis.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">{analysis.symbol}</span>
                {analysis.price !== undefined && (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-600">
                      {formatPrice(analysis.price, analysis.type)}
                    </span>
                    {analysis.change !== undefined && (
                      <span
                        className={`text-xs font-medium ${
                          analysis.change >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {analysis.change >= 0 ? '+' : ''}{analysis.change}%
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">{t('ai.confidence')}</span>
                <span className="text-xs font-bold">{analysis.confidence}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    analysis.confidence >= 80
                      ? 'bg-green-500'
                      : analysis.confidence >= 60
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${analysis.confidence}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-gray-600 mb-3 line-clamp-2">
              {analysis.analysis}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">{analysis.lastUpdate}</span>
              <button className="text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white px-2 py-1 rounded-full hover:shadow-md transition-all duration-300">
                {t('ai.detail')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-blue-100">
          <AlertCircle className="w-3 h-3 inline mr-1" />
          {t('ai.disclaimer')}
        </p>
      </div>
    </div>
  );
};

export default AIAnalysisSection;
