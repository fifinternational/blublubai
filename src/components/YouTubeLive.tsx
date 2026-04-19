import React, { useState, useEffect } from 'react';
import { Youtube, Play, Pause, Volume2, VolumeX, Maximize2, ExternalLink } from 'lucide-react';

interface YouTubeChannel {
  id: string;
  name: string;
  channelUrl: string;
  videoId: string;
  thumbnail: string;
  isActive: boolean;
  category: 'investasi' | 'saham' | 'reksadana' | 'emas';
}

const YouTubeLive = ({ lang }: { lang?: string }) => {
  const [selectedChannel, setSelectedChannel] = useState<string>('investasi');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const channels: YouTubeChannel[] = [
    {
      id: 'investasi',
      name: 'Investasi Syariah Indonesia',
      channelUrl: 'https://www.youtube.com/@investasysariah',
      videoId: 'ftuihGt1zuw',
      thumbnail: '/investasi-syariah-thumb.jpg',
      isActive: true,
      category: 'investasi'
    },
    {
      id: 'saham',
      name: 'Saham Pemula Indonesia',
      channelUrl: 'https://www.youtube.com/@sahampemula',
      videoId: 'AUE5iHINUIw',
      thumbnail: '/saham-pemula-thumb.jpg',
      isActive: true,
      category: 'saham'
    },
    {
      id: 'reksadana',
      name: 'Reksa Dana Talk',
      channelUrl: 'https://www.youtube.com/@reksadanatalk',
      videoId: 'iEpJwprxDdk',
      thumbnail: '/reksadana-talk-thumb.jpg',
      isActive: true,
      category: 'reksadana'
    },
    {
      id: 'emas',
      name: 'Emas Digital Indonesia',
      channelUrl: 'https://www.youtube.com/@emasdigital',
      videoId: 'q0-iMK7HzF8',
      thumbnail: '/emas-digital-thumb.jpg',
      isActive: true,
      category: 'emas'
    }
  ];

  const currentChannel = channels.find(ch => ch.id === selectedChannel);

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Youtube className="text-red-500" />
            YouTube Live Streaming
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded bg-gray-700 hover:bg-gray-600 text-white transition-colors"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded bg-gray-700 hover:bg-gray-600 text-white transition-colors"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Channel Selector */}
      <div className="bg-gray-800 p-3 border-b border-gray-700">
        <div className="grid grid-cols-4 gap-2">
          {channels.map((channel) => (
            <button
              key={channel.id}
              onClick={() => setSelectedChannel(channel.id)}
              className={`p-2 rounded text-xs font-bold transition-all ${
                selectedChannel === channel.id
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {channel.name}
            </button>
          ))}
        </div>
      </div>

      {/* Video Player */}
      <div className={`relative bg-black ${isFullscreen ? 'h-screen' : 'h-96'}`}>
        {currentChannel && (
          <div className="w-full h-full relative">
            {/* YouTube Embed with Auto Play */}
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${currentChannel.videoId}?autoplay=1&mute=0&playsinline=1&rel=0&modestbranding=1`}
              title={currentChannel.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            
            {/* Channel Info Overlay */}
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <p className="text-white text-sm font-bold">{currentChannel.name}</p>
              <p className="text-red-400 text-xs font-semibold flex items-center gap-1">
                <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                YOUTUBE LIVE
              </p>
            </div>
            
            {/* YouTube Badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <Youtube size={12} />
                {currentChannel.category.toUpperCase()}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Channel Info & Actions */}
      <div className="bg-gray-800 p-4 border-t border-gray-700">
        <div className="grid grid-cols-2 gap-4 text-xs mb-3">
          <div>
            <p className="text-gray-400 mb-1">Current Channel</p>
            <p className="text-white font-bold">{currentChannel?.name}</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Status</p>
            <p className="text-green-400 font-bold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              {isPlaying ? 'Playing' : 'Paused'}
            </p>
          </div>
        </div>
        
        {/* Channel Actions */}
        <div className="flex gap-2">
          <a
            href={currentChannel?.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded text-xs font-bold transition-colors flex items-center justify-center gap-1"
          >
            <ExternalLink size={12} />
            Visit Channel
          </a>
          <button
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded text-xs font-bold transition-colors"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default YouTubeLive;
