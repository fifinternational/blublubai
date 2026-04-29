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
        analysis: lang === 'id' ? 'BRIS lagi gokil parah! Bank syariah ini terus naik, fundamentalnya super solid. Digital banking adoption lagi peak, jadi prospeknya masih cerah. Tapi ingat, kalau market koreksi, banking sector biasanya ikut kena dampak.' : 'BRIS is on fire! This shariah bank continues to rise with super solid fundamentals. Digital banking adoption is at its peak, so prospects remain bright. But remember, if the market corrects, banking sector usually gets affected.',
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

  return null;
};

export default AIAnalysisSection;
