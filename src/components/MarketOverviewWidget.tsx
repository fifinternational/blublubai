import React from 'react';

const MarketOverviewWidget = ({ lang }: { lang?: string }) => {
  return (
    <div className="finviz-card p-4">
      <h3 className="text-sm font-black uppercase mb-4">Market Overview</h3>
      <p className="text-[var(--text-secondary)] text-sm">
        Market overview feature coming soon...
      </p>
    </div>
  );
};

export default MarketOverviewWidget;
