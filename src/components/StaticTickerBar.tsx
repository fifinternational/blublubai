import React, { useState, useEffect } from 'react';

const StaticTickerBar = ({ isDark }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState('CLOSED');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      // Market status logic
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      if (day === 0 || day === 6) {
        setMarketStatus('CLOSED');
      } else if (hours >= 9 && hours < 10) {
        setMarketStatus('PRE_OPEN');
      } else if (hours >= 10 && hours < 12) {
        setMarketStatus('OPEN');
      } else if (hours === 12 && minutes < 30) {
        setMarketStatus('BREAK');
      } else if (hours >= 12 && hours < 15) {
        setMarketStatus('OPEN');
      } else if (hours >= 15 && hours < 16) {
        setMarketStatus('PRE_CLOSE');
      } else {
        setMarketStatus('CLOSED');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ 
      backgroundColor: '#000000', 
      borderTop: '2px solid #dc2626', 
      padding: '16px 24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
    }}>
      <div style={{ 
        maxWidth: '1280px', 
        margin: '0 auto', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        {/* Kiri - Jam dan Market Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Jam & WIB */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            backgroundColor: '#1f2937', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            border: '1px solid #374151',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
          }}>
            <div style={{ 
              color: '#ffffff', 
              fontWeight: '900', 
              fontSize: '18px', 
              fontFamily: 'monospace',
              letterSpacing: '1px'
            }}>
              {currentTime.toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: false 
              })}
            </div>
            <span style={{ 
              color: '#ef4444', 
              fontWeight: '700', 
              fontSize: '14px', 
              backgroundColor: '#7f1d1d', 
              padding: '6px 12px', 
              borderRadius: '6px', 
              border: '1px solid #dc2626',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
            }}>
              WIB
            </span>
          </div>
          
          <div style={{ width: '2px', height: '30px', backgroundColor: '#4b5563' }}></div>
          
          {/* IDX MARKET Status */}
          <div style={{ textAlign: 'center', minWidth: '120px' }}>
            <div style={{ 
              color: '#9ca3af', 
              fontSize: '11px', 
              fontWeight: '700', 
              textTransform: 'uppercase', 
              marginBottom: '4px',
              letterSpacing: '0.5px'
            }}>
              IDX Market
            </div>
            <div style={{ 
              fontSize: '16px', 
              fontWeight: '900', 
              textTransform: 'uppercase',
              color: marketStatus === 'OPEN' ? '#10b981' : 
                     marketStatus === 'BREAK' ? '#f59e0b' : 
                     marketStatus === 'PRE_OPEN' ? '#3b82f6' :
                     marketStatus === 'PRE_CLOSE' ? '#8b5cf6' :
                     '#ef4444',
              textShadow: marketStatus === 'OPEN' ? '0 0 10px rgba(16, 185, 129, 0.5)' : 'none',
              letterSpacing: '1px'
            }}>
              {marketStatus === 'OPEN' ? 'Trading' : 
               marketStatus === 'BREAK' ? 'Break' : 
               marketStatus === 'PRE_OPEN' ? 'Pre-Open' :
               marketStatus === 'PRE_CLOSE' ? 'Pre-Close' :
               'Closed'}
            </div>
          </div>
          
          <div style={{ width: '2px', height: '30px', backgroundColor: '#4b5563' }}></div>
          
          {/* Tanggal & Next Session */}
          <div>
            <div style={{ 
              color: '#d1d5db', 
              fontSize: '13px', 
              fontWeight: '500', 
              marginBottom: '4px',
              letterSpacing: '0.3px'
            }}>
              {currentTime.toLocaleDateString('id-ID', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </div>
            <div style={{ 
              color: '#06b6d4', 
              fontSize: '12px', 
              fontWeight: '700',
              letterSpacing: '0.3px'
            }}>
              Next: {marketStatus === 'OPEN' ? 'Pre-Close (15:30)' : 
                     marketStatus === 'BREAK' ? 'Trading (13:30)' : 
                     marketStatus === 'PRE_OPEN' ? 'Open (09:00)' :
                     marketStatus === 'PRE_CLOSE' ? 'Close (16:00)' :
                     'Pre-Open (09:00)'}
            </div>
          </div>
        </div>
        
        {/* Kanan - Market Data Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            backgroundColor: '#14b8a620', 
            padding: '8px 16px', 
            borderRadius: '6px', 
            border: '1px solid #14b8a650',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)'
          }}>
            <span style={{ 
              color: '#14b8a6', 
              fontSize: '11px', 
              fontWeight: '700', 
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Market Data
            </span>
          </div>
          <div style={{ width: '1px', height: '20px', backgroundColor: '#4b5563' }}></div>
          <span style={{ 
            color: '#6b7280', 
            fontSize: '10px',
            letterSpacing: '0.3px'
          }}>
            Real-time Financial Information
          </span>
        </div>
      </div>
    </div>
  );
};

export default StaticTickerBar;
