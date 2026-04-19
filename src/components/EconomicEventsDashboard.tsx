import React from 'react';
import { Calendar, TrendingUp, Globe } from 'lucide-react';

interface EconomicEvent {
  date: string;
  time: string;
  country: string;
  event: string;
  impact: 'High' | 'Medium' | 'Low';
  actual?: string;
  forecast?: string;
  previous?: string;
}

const EconomicEventsDashboard = ({ lang = 'id' }: { lang?: 'id' | 'en' }) => {
  const events: EconomicEvent[] = [
    {
      date: '2024-04-17',
      time: '08:00',
      country: 'ID',
      event: 'Bank Indonesia Rate Decision',
      impact: 'High',
      actual: '5.75%',
      forecast: '5.75%',
      previous: '5.75%'
    },
    {
      date: '2024-04-17',
      time: '10:00',
      country: 'US',
      event: 'Retail Sales MoM',
      impact: 'High',
      actual: '0.7%',
      forecast: '0.4%',
      previous: '0.6%'
    },
    {
      date: '2024-04-17',
      time: '14:00',
      country: 'ID',
      event: 'Consumer Confidence',
      impact: 'Medium',
      forecast: '125.0',
      previous: '124.5'
    },
    {
      date: '2024-04-18',
      time: '09:00',
      country: 'JP',
      event: 'GDP QoQ',
      impact: 'High',
      forecast: '0.2%',
      previous: '0.1%'
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-500 bg-red-500/10';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/10';
      case 'Low': return 'text-green-500 bg-green-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  const getCountryFlag = (country: string) => {
    switch (country) {
      case 'ID': return '🇮🇩';
      case 'US': return '🇺🇸';
      case 'JP': return '🇯🇵';
      case 'CN': return '🇨🇳';
      case 'EU': return '🇪🇺';
      default: return '🌍';
    }
  };

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Calendar size={16} className="text-teal-500" />
        <h3 className="text-[11px] font-black uppercase text-teal-500">
          {lang === 'id' ? 'Kalender Ekonomi' : 'Economic Calendar'}
        </h3>
      </div>

      <div className="space-y-3">
        {events.map((event, index) => (
          <div key={index} className="border-b border-[var(--border-color)] pb-3 last:border-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getCountryFlag(event.country)}</span>
                <span className="text-xs font-bold text-[var(--text-primary)]">{event.event}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded font-bold ${getImpactColor(event.impact)}`}>
                {event.impact}
              </span>
            </div>
            
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div>
                <span className="text-[var(--text-muted)]">{lang === 'id' ? 'Tanggal' : 'Date'}</span>
                <p className="font-bold text-[var(--text-primary)]">{event.date}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">{lang === 'id' ? 'Waktu' : 'Time'}</span>
                <p className="font-bold text-[var(--text-primary)]">{event.time}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">{lang === 'id' ? 'Aktual' : 'Actual'}</span>
                <p className="font-bold text-green-500">{event.actual || '-'}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">{lang === 'id' ? 'Prakiraan' : 'Forecast'}</span>
                <p className="font-bold text-blue-500">{event.forecast || '-'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Globe size={12} className="text-teal-500" />
          <span className="text-xs font-bold text-teal-500">
            {lang === 'id' ? 'Fokus Pasar' : 'Market Focus'}
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          {lang === 'id' 
            ? 'Perhatikan keputusan suku bunga Bank Indonesia dan data retail sales AS untuk dampak signifikan pada pasar saham domestik.'
            : 'Watch Bank Indonesia rate decision and US retail sales for significant impact on domestic equity markets.'
          }
        </p>
      </div>
    </div>
  );
};

export default EconomicEventsDashboard;
