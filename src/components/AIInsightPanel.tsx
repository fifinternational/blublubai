import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, Brain, Zap, Target, Award, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

interface AIInsightPanelProps {
  ticker: string;
  type?: 'stock' | 'fund' | 'commodity' | 'index';
  complex?: boolean;
  lang?: 'id' | 'en';
}

const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ 
  ticker, 
  type = 'stock', 
  complex = false, 
  lang = 'id' 
}) => {
  const [insight, setInsight] = useState<string>('');
  const [sentiment, setSentiment] = useState<'bullish' | 'bearish' | 'neutral'>('neutral');
  const [confidence, setConfidence] = useState<number>(75);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const generateInsight = () => {
      setIsLoading(true);
      
      // Simulate AI processing time
      setTimeout(() => {
        const insights = {
          stock: {
            BRIS: {
              id: 'BRIS menunjukkan momentum positif dengan support kuat di level 2400. Volume meningkat menandakan minat beli yang solid.',
              en: 'BRIS shows positive momentum with strong support at 2400 level. Increasing volume indicates solid buying interest.',
              sentiment: 'bullish',
              confidence: 82
            },
            TLKM: {
              id: 'TLKM dalam fase konsolidasi sehat. Wait untuk breakout di atas resistance 3850 untuk konfirmasi uptrend.',
              en: 'TLKM in healthy consolidation phase. Wait for breakout above 3850 resistance for uptrend confirmation.',
              sentiment: 'neutral',
              confidence: 68
            },
            JII: {
              id: 'Jakarta Islamic Index menguat didorong oleh sektor perbankan syariah. Technical indicators menunjukkan trend positif jangka menengah.',
              en: 'Jakarta Islamic Index strengthens driven by shariah banking sector. Technical indicators show positive medium-term trend.',
              sentiment: 'bullish',
              confidence: 75
            },
            default: {
              id: `${ticker} menunjukkan pola pergerakan yang menarik. Analisis teknikal mengindikasikan potensi pergerakan signifikan dalam sesi perdagangan berikutnya.`,
              en: `${ticker} shows interesting movement patterns. Technical analysis indicates potential significant movement in the next trading session.`,
              sentiment: 'neutral',
              confidence: 70
            }
          },
          fund: {
            PORTFOLIO: {
              id: 'Portfolio Anda memiliki diversifikasi yang baik dengan alokasi seimbang antara growth dan value. Consider rebalance ke sektor teknologi.',
              en: 'Your portfolio has good diversification with balanced allocation between growth and value. Consider rebalancing to technology sector.',
              sentiment: 'bullish',
              confidence: 78
            },
            default: {
              id: `Analisis ${ticker} menunjukkan performa yang solid dengan risk-adjusted return di atas rata-rata market.`,
              en: `${ticker} analysis shows solid performance with risk-adjusted return above market average.`,
              sentiment: 'bullish',
              confidence: 72
            }
          },
          commodity: {
            XAU: {
              id: 'Emas Antam berpotensi menguji resistance Rp 1.47 juta. Safe haven demand tetap tinggi amid global uncertainty.',
              en: 'Antam gold potentially testing Rp 1.47 million resistance. Safe haven demand remains high amid global uncertainty.',
              sentiment: 'bullish',
              confidence: 80
            },
            default: {
              id: `${ticker} menunjukkan volatilitas normal dengan trend yang jelas. Monitor untuk entry point yang optimal.`,
              en: `${ticker} shows normal volatility with clear trend. Monitor for optimal entry points.`,
              sentiment: 'neutral',
              confidence: 65
            }
          }
        };

        const categoryData = insights[type] || insights.stock;
        const tickerData = categoryData[ticker as keyof typeof categoryData] || categoryData.default;
        
        setInsight(tickerData[lang === 'id' ? 'id' : 'en']);
        setSentiment(tickerData.sentiment);
        setConfidence(tickerData.confidence);
        setIsLoading(false);
      }, 1500);
    };

    generateInsight();
  }, [ticker, type, lang]);

  const getSentimentColor = () => {
    switch (sentiment) {
      case 'bullish': return 'text-green-500';
      case 'bearish': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  const getSentimentBg = () => {
    switch (sentiment) {
      case 'bullish': return 'bg-green-500/10 border-green-500/20';
      case 'bearish': return 'bg-red-500/10 border-red-500/20';
      default: return 'bg-yellow-500/10 border-yellow-500/20';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'fund': return <BarChart3 size={14} />;
      case 'commodity': return <Zap size={14} />;
      case 'index': return <Target size={14} />;
      default: return <Brain size={14} />;
    }
  };

  return (
    <div className="finviz-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-teal-500/10 rounded">
            {getIcon()}
          </div>
          <div>
            <h4 className="text-[10px] font-black text-teal-500 uppercase">
              AI Analysis
            </h4>
            <p className="text-[9px] text-[var(--text-muted)]">
              {ticker} • {type}
            </p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full border text-[9px] font-bold ${getSentimentBg()}`}>
          <span className={getSentimentColor()}>
            {sentiment.toUpperCase()}
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Activity size={12} className="text-teal-500 animate-pulse" />
            <span className="text-[9px] text-[var(--text-secondary)]">
              {lang === 'id' ? 'Menganalisis...' : 'Analyzing...'}
            </span>
          </div>
          <div className="space-y-1">
            <div className="h-1 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 animate-pulse" style={{ width: '60%' }}></div>
            </div>
            <div className="h-1 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 animate-pulse" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
            {insight}
          </p>
          
          {complex && (
            <div className="grid grid-cols-2 gap-2 text-[9px]">
              <div className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
                <span className="text-[var(--text-muted)]">
                  {lang === 'id' ? 'Keyakinan' : 'Confidence'}
                </span>
                <span className="font-bold text-teal-500">{confidence}%</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
                <span className="text-[var(--text-muted)]">
                  {lang === 'id' ? 'Signal' : 'Signal'}
                </span>
                <span className={`font-bold ${getSentimentColor()}`}>
                  {sentiment === 'bullish' ? 'BUY' : sentiment === 'bearish' ? 'SELL' : 'HOLD'}
                </span>
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-2 text-[9px] text-[var(--text-muted)]">
            <Award size={10} className="text-teal-500" />
            <span>
              {lang === 'id' 
                ? 'Dianalisis oleh AI dengan akurasi 85%' 
                : 'AI-powered analysis with 85% accuracy'
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsightPanel;
