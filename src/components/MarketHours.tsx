import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp, Calendar, Info } from 'lucide-react';

interface MarketSession {
  name: string;
  startTime: string;
  endTime: string;
  status: 'open' | 'closed' | 'break' | 'pre-closing' | 'post-closing';
  day?: 'mon-thu' | 'fri';
}

const MarketHours: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentSession, setCurrentSession] = useState<MarketSession | null>(null);
  const [isMarketOpen, setIsMarketOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkMarketSession = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTimeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      
      // Weekend check
      if (day === 0 || day === 6) {
        setIsMarketOpen(false);
        setCurrentSession({
          name: 'Market Closed',
          startTime: '00:00',
          endTime: '23:59',
          status: 'closed'
        });
        return;
      }

      // Friday schedule
      if (day === 5) {
        if (hours >= 9 && hours < 11 && (hours < 11 || (hours === 11 && minutes <= 30))) {
          setIsMarketOpen(true);
          setCurrentSession({
            name: 'Sesi I - Jumat',
            startTime: '09:00',
            endTime: '11:30',
            status: 'open',
            day: 'fri'
          });
        } else if (hours >= 14 && hours < 15 || (hours === 15 && minutes <= 49)) {
          setIsMarketOpen(true);
          setCurrentSession({
            name: 'Sesi II - Jumat',
            startTime: '14:00',
            endTime: '15:49',
            status: 'open',
            day: 'fri'
          });
        } else if (hours === 15 && minutes >= 50 && minutes <= 59) {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Pra-Penutupan',
            startTime: '15:50',
            endTime: '16:00',
            status: 'pre-closing'
          });
        } else if (hours === 16 && minutes >= 5 && minutes <= 15) {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Pasca-Penutupan',
            startTime: '16:05',
            endTime: '16:15',
            status: 'post-closing'
          });
        } else {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Market Closed - Jumat',
            startTime: '00:00',
            endTime: '23:59',
            status: 'closed',
            day: 'fri'
          });
        }
      } 
      // Monday-Thursday schedule
      else {
        if (hours >= 9 && hours < 12) {
          setIsMarketOpen(true);
          setCurrentSession({
            name: 'Sesi I',
            startTime: '09:00',
            endTime: '12:00',
            status: 'open',
            day: 'mon-thu'
          });
        } else if (hours >= 13 && hours < 15 || (hours === 15 && minutes <= 49)) {
          setIsMarketOpen(true);
          setCurrentSession({
            name: 'Sesi II',
            startTime: '13:30',
            endTime: '15:49',
            status: 'open',
            day: 'mon-thu'
          });
        } else if (hours === 15 && minutes >= 50 && minutes <= 59) {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Pra-Penutupan',
            startTime: '15:50',
            endTime: '16:00',
            status: 'pre-closing'
          });
        } else if (hours === 16 && minutes >= 5 && minutes <= 15) {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Pasca-Penutupan',
            startTime: '16:05',
            endTime: '16:15',
            status: 'post-closing'
          });
        } else {
          setIsMarketOpen(false);
          setCurrentSession({
            name: 'Market Closed',
            startTime: '00:00',
            endTime: '23:59',
            status: 'closed',
            day: 'mon-thu'
          });
        }
      }
    };

    checkMarketSession();
  }, [currentTime]);

  const sessions: MarketSession[] = [
    { name: 'Sesi I', startTime: '09:00', endTime: '12:00', status: 'open', day: 'mon-thu' },
    { name: 'Sesi II', startTime: '13:30', endTime: '15:49', status: 'open', day: 'mon-thu' },
    { name: 'Sesi I', startTime: '09:00', endTime: '11:30', status: 'open', day: 'fri' },
    { name: 'Sesi II', startTime: '14:00', endTime: '15:49', status: 'open', day: 'fri' },
    { name: 'Pra-Penutupan', startTime: '15:50', endTime: '16:00', status: 'pre-closing' },
    { name: 'Pasca-Penutupan', startTime: '16:05', endTime: '16:15', status: 'post-closing' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-green-500 bg-green-500/10 border-green-500/30';
      case 'break': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
      case 'pre-closing': return 'text-orange-500 bg-orange-500/10 border-orange-500/30';
      case 'post-closing': return 'text-purple-500 bg-purple-500/10 border-purple-500/30';
      default: return 'text-red-500 bg-red-500/10 border-red-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Market Open';
      case 'break': return 'Market Break';
      case 'pre-closing': return 'Pre-Closing';
      case 'post-closing': return 'Post-Closing';
      default: return 'Market Closed';
    }
  };

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[11px] font-black uppercase text-teal-500 flex items-center gap-2">
          <Clock size={14} />
          Jam Perdagangan BEI
        </h3>
        <div className={`px-3 py-1 rounded-full border text-[9px] font-bold ${getStatusColor(currentSession?.status || 'closed')}`}>
          {getStatusText(currentSession?.status || 'closed')}
        </div>
      </div>

      {/* Current Time Display */}
      <div className="mb-4 p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg text-center">
        <div className="text-2xl font-black text-teal-500 mb-1">
          {currentTime.toLocaleTimeString('id-ID', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: false 
          })}
        </div>
        <div className="text-xs text-[var(--text-secondary)]">
          {currentTime.toLocaleDateString('id-ID', { 
            weekday: 'long', 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}
        </div>
      </div>

      {/* Current Session Info */}
      {currentSession && (
        <div className="mb-4 p-3 bg-[var(--bg-tertiary)] rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold">{currentSession.name}</span>
            <span className="text-xs text-[var(--text-secondary)]">
              {currentSession.startTime} - {currentSession.endTime} WIB
            </span>
          </div>
          {isMarketOpen && (
            <div className="flex items-center gap-2 text-green-500 text-xs">
              <TrendingUp size={12} />
              <span>Sedang Berlangsung</span>
            </div>
          )}
        </div>
      )}

      {/* Trading Schedule */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-black uppercase text-teal-500 flex items-center gap-2">
          <Calendar size={12} />
          Jadwal Reguler
        </h4>
        
        <div className="space-y-2">
          <div className="p-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)]">
            <div className="text-xs font-bold mb-1">Senin - Kamis</div>
            <div className="space-y-1 text-[9px] text-[var(--text-secondary)]">
              <div>Sesi I: 09.00 - 12.00 WIB</div>
              <div>Sesi II: 13.30 - 15.49 WIB</div>
            </div>
          </div>
          
          <div className="p-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)]">
            <div className="text-xs font-bold mb-1">Jumat</div>
            <div className="space-y-1 text-[9px] text-[var(--text-secondary)]">
              <div>Sesi I: 09.00 - 11.30 WIB</div>
              <div>Sesi II: 14.00 - 15.49 WIB</div>
            </div>
          </div>
          
          <div className="p-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)]">
            <div className="text-xs font-bold mb-1">Pra & Pasca Penutupan</div>
            <div className="space-y-1 text-[9px] text-[var(--text-secondary)]">
              <div>Pra-Penutupan: 15.50 - 16.00 WIB</div>
              <div>Pasca-Penutupan: 16.05 - 16.15 WIB</div>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="mt-4 p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
        <div className="flex items-start gap-2">
          <Info size={12} className="text-blue-500 mt-0.5" />
          <div className="text-[9px] text-[var(--text-secondary)]">
            <div className="font-bold text-blue-500 mb-1">Catatan Penting:</div>
            <div>• Bursa tutup Sabtu, Minggu, dan libur nasional</div>
            <div>• Pasar Negosiasi: 09.00 - 16.00 WIB (Senin-Kamis)</div>
            <div>• Waktu yang ditampilkan adalah WIB (GMT+7)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketHours;
