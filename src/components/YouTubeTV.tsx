import React, { useState, useEffect, useRef } from 'react';

type Language = 'id' | 'en';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Tv, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  RefreshCw,
  TrendingUp,
  Newspaper,
  Globe,
  Clock,
  Eye,
  ThumbsUp
} from 'lucide-react';

interface YouTubeChannel {
  id: string;
  name: string;
  description: string;
  category: 'news' | 'finance' | 'economy' | 'analysis';
  videoId: string;
  title: string;
  views: string;
  timestamp: string;
  likes: string;
}

const YouTubeTV = ({ lang = 'id' }: { lang?: Language }) => {
  const [channels, setChannels] = useState<YouTubeChannel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean[]>([true, false, false, false]);
  const [volume, setVolume] = useState<number[]>([50, 50, 50, 50]);
  const [isMuted, setIsMuted] = useState<boolean[]>([false, false, false, false]);
  const [isLoading, setIsLoading] = useState<boolean[]>([true, true, true, true]);
  const playerRefs = useRef<(HTMLIFrameElement | null)[]>([]);
  const [newsFeed, setNewsFeed] = useState<string[]>([]);

  // Sample YouTube channels for Indonesian finance/news
  const defaultChannels: YouTubeChannel[] = [
    {
      id: '1',
      name: 'CNBC Indonesia',
      description: 'Berita ekonomi dan pasar keuangan terkini',
      category: 'news',
      videoId: 'Lx4zd1zT8RM',
      title: 'Market Update: Saham Syariah Naik Tipis',
      views: '12.5K',
      timestamp: '2 jam lalu',
      likes: '892'
    },
    {
      id: '2',
      name: 'Kontan TV',
      description: 'Analisis investasi dan rekomendasi saham',
      category: 'finance',
      videoId: 'dQw4w9WgXcQ',
      title: 'Analisis Teknikal IHSG Hari Ini',
      views: '8.3K',
      timestamp: '4 jam lalu',
      likes: '567'
    },
    {
      id: '3',
      name: 'Bisnis.com',
      description: 'Berita bisnis dan ekonomi Indonesia',
      category: 'economy',
      videoId: 'abc123def456',
      title: 'Update Harga Emas Antam Hari Ini',
      views: '15.7K',
      timestamp: '1 jam lalu',
      likes: '1.2K'
    },
    {
      id: '4',
      name: 'Investasi Syariah',
      description: 'Edukasi investasi syariah dan reksadana',
      category: 'analysis',
      videoId: 'xyz789uvw456',
      title: 'Panduan Pemula Investasi Sukuk',
      views: '6.8K',
      timestamp: '3 jam lalu',
      likes: '423'
    }
  ];

  const newsItems = [
    'Bank Indonesia pertahankan suku bunga acuan 5.75%',
    'Harga emas Antam naik Rp 5.000 per gram',
    'IHSG ditutup naik 0.3% di level 7.245',
    'Pemerintah rilis sukuk baru seri ST008',
    'Reksadana syariah catatkan aliran dana positif',
    'OJK perketat aturan pinjaman online syariah'
  ];

  useEffect(() => {
    setChannels(defaultChannels);
    setNewsFeed(newsItems);
    
    // Simulate loading completion
    const timers = [1000, 1500, 2000, 2500];
    timers.forEach((time, index) => {
      setTimeout(() => {
        setIsLoading(prev => {
          const newLoading = [...prev];
          newLoading[index] = false;
          return newLoading;
        });
      }, time);
    });
  }, []);

  const togglePlay = (channelIndex: number) => {
    setIsPlaying(prev => {
      const newPlaying = [...prev];
      newPlaying[channelIndex] = !newPlaying[channelIndex];
      return newPlaying;
    });
  };

  const toggleMute = (channelIndex: number) => {
    setIsMuted(prev => {
      const newMuted = [...prev];
      newMuted[channelIndex] = !newMuted[channelIndex];
      return newMuted;
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'news': return <Newspaper className="w-3 h-3" />;
      case 'finance': return <TrendingUp className="w-3 h-3" />;
      case 'economy': return <Globe className="w-3 h-3" />;
      case 'analysis': return <Clock className="w-3 h-3" />;
      default: return <Tv className="w-3 h-3" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'news': return 'text-red-500';
      case 'finance': return 'text-green-500';
      case 'economy': return 'text-blue-500';
      case 'analysis': return 'text-purple-500';
      default: return 'text-gray-500';
    }
  };

  const refreshChannel = (channelIndex: number) => {
    setIsLoading(prev => {
      const newLoading = [...prev];
      newLoading[channelIndex] = true;
      return newLoading;
    });
    
    setTimeout(() => {
      setIsLoading(prev => {
        const newLoading = [...prev];
        newLoading[channelIndex] = false;
        return newLoading;
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-teal-500 flex items-center gap-2 mb-2">
          <Tv className="w-6 h-6" />
          YouTube TV - Financial News
        </h1>
        <p className="text-[var(--text-secondary)] text-sm">
          Monitor 4 channel YouTube untuk berita dan analisis keuangan terkini
        </p>
      </div>

      {/* News Ticker */}
      <div className="mb-6 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <Newspaper className="w-4 h-4 text-teal-500 flex-shrink-0" />
          <div className="flex-1 overflow-hidden">
            <div className="animate-marquee whitespace-nowrap">
              {newsFeed.map((news, index) => (
                <span key={index} className="text-[var(--text-secondary)] text-sm mx-4">
                  {news}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Channel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg overflow-hidden"
          >
            {/* Channel Header */}
            <div className="p-3 border-b border-[var(--border-color)]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(channel.category)}
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {channel.name}
                  </h3>
                </div>
                <button
                  onClick={() => refreshChannel(index)}
                  className="p-1 hover:bg-[var(--bg-tertiary)] rounded transition-colors"
                >
                  <RefreshCw className="w-3 h-3 text-[var(--text-secondary)]" />
                </button>
              </div>
              <p className="text-[10px] text-[var(--text-muted)] line-clamp-2">
                {channel.description}
              </p>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video bg-black">
              {isLoading[index] ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full" />
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <iframe
                    ref={(el) => playerRefs.current[index] = el}
                    src={`https://www.youtube.com/embed/${channel.videoId}?autoplay=${isPlaying[index] ? 1 : 0}&mute=${isMuted[index] ? 1 : 0}&controls=0&modestbranding=1&rel=0`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  
                  {/* Overlay Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => togglePlay(index)}
                        className="p-1 bg-white/20 rounded hover:bg-white/30 transition-colors"
                      >
                        {isPlaying[index] ? (
                          <Pause className="w-3 h-3 text-white" />
                        ) : (
                          <Play className="w-3 h-3 text-white" />
                        )}
                      </button>
                      
                      <button
                        onClick={() => toggleMute(index)}
                        className="p-1 bg-white/20 rounded hover:bg-white/30 transition-colors"
                      >
                        {isMuted[index] ? (
                          <VolumeX className="w-3 h-3 text-white" />
                        ) : (
                          <Volume2 className="w-3 h-3 text-white" />
                        )}
                      </button>
                      
                      <button className="p-1 bg-white/20 rounded hover:bg-white/30 transition-colors">
                        <Maximize2 className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="p-3">
              <h4 className="text-xs font-bold text-[var(--text-primary)] line-clamp-2 mb-2">
                {channel.title}
              </h4>
              
              <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {channel.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" />
                    {channel.likes}
                  </span>
                </div>
                <span>{channel.timestamp}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Channel Categories */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
        {['news', 'finance', 'economy', 'analysis'].map((category) => (
          <button
            key={category}
            className="p-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg hover:border-teal-500 transition-colors"
          >
            <div className="flex items-center gap-2">
              {getCategoryIcon(category)}
              <span className={`text-xs font-bold capitalize ${getCategoryColor(category)}`}>
                {category}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default YouTubeTV;
