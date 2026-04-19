// YouTube API integration for Blublub Financial TV

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  channelTitle: string;
  channelId: string;
  publishedAt: string;
  viewCount: string;
  likeCount: string;
  duration: string;
  thumbnailUrl: string;
}

export interface YouTubeChannel {
  id: string;
  title: string;
  description: string;
  subscriberCount: string;
  videoCount: string;
  thumbnailUrl: string;
}

export interface YouTubeApiResponse {
  items: any[];
  nextPageToken?: string;
  prevPageToken?: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
}

class YouTubeAPI {
  private apiKey: string;
  private baseUrl = 'https://www.googleapis.com/youtube/v3';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  // Get videos from specific channels
  async getChannelVideos(channelIds: string[], maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      const videoIds: string[] = [];
      
      // Get latest videos from each channel
      for (const channelId of channelIds) {
        const uploadsResponse = await fetch(
          `${this.baseUrl}/search?part=snippet&channelId=${channelId}&maxResults=${maxResults}&order=date&type=video&key=${this.apiKey}`
        );
        
        if (!uploadsResponse.ok) {
          console.error(`Failed to fetch videos for channel ${channelId}`);
          continue;
        }
        
        const uploadsData: YouTubeApiResponse = await uploadsResponse.json();
        const videos = uploadsData.items.map(item => item.id.videoId);
        videoIds.push(...videos);
      }

      // Get detailed video information
      if (videoIds.length === 0) return [];

      const videoResponse = await fetch(
        `${this.baseUrl}/videos?part=snippet,contentDetails,statistics&id=${videoIds.join(',')}&key=${this.apiKey}`
      );

      if (!videoResponse.ok) {
        throw new Error('Failed to fetch video details');
      }

      const videoData: YouTubeApiResponse = await videoResponse.json();

      return videoData.items.map(item => ({
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        channelTitle: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        publishedAt: item.snippet.publishedAt,
        viewCount: item.statistics?.viewCount || '0',
        likeCount: item.statistics?.likeCount || '0',
        duration: item.contentDetails?.duration || '',
        thumbnailUrl: item.snippet.thumbnails?.medium?.url || ''
      }));
    } catch (error) {
      console.error('Error fetching channel videos:', error);
      return [];
    }
  }

  // Search for videos by keywords
  async searchVideos(query: string, maxResults: number = 25): Promise<YouTubeVideo[]> {
    try {
      const searchResponse = await fetch(
        `${this.baseUrl}/search?part=snippet&q=${encodeURIComponent(query)}&maxResults=${maxResults}&type=video&order=relevance&key=${this.apiKey}`
      );

      if (!searchResponse.ok) {
        throw new Error('Failed to search videos');
      }

      const searchData: YouTubeApiResponse = await searchResponse.json();
      const videoIds = searchData.items.map(item => item.id.videoId);

      if (videoIds.length === 0) return [];

      // Get detailed video information
      const videoResponse = await fetch(
        `${this.baseUrl}/videos?part=snippet,contentDetails,statistics&id=${videoIds.join(',')}&key=${this.apiKey}`
      );

      if (!videoResponse.ok) {
        throw new Error('Failed to fetch video details');
      }

      const videoData: YouTubeApiResponse = await videoResponse.json();

      return videoData.items.map(item => ({
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        channelTitle: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        publishedAt: item.snippet.publishedAt,
        viewCount: item.statistics?.viewCount || '0',
        likeCount: item.statistics?.likeCount || '0',
        duration: item.contentDetails?.duration || '',
        thumbnailUrl: item.snippet.thumbnails?.medium?.url || ''
      }));
    } catch (error) {
      console.error('Error searching videos:', error);
      return [];
    }
  }

  // Get channel information
  async getChannelInfo(channelId: string): Promise<YouTubeChannel | null> {
    try {
      const response = await fetch(
        `${this.baseUrl}/channels?part=snippet,statistics&id=${channelId}&key=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch channel info');
      }

      const data: YouTubeApiResponse = await response.json();
      
      if (data.items.length === 0) return null;

      const channel = data.items[0];
      return {
        id: channel.id,
        title: channel.snippet.title,
        description: channel.snippet.description,
        subscriberCount: channel.statistics?.subscriberCount || '0',
        videoCount: channel.statistics?.videoCount || '0',
        thumbnailUrl: channel.snippet.thumbnails?.medium?.url || ''
      };
    } catch (error) {
      console.error('Error fetching channel info:', error);
      return null;
    }
  }

  // Get trending videos in Indonesia
  async getTrendingVideos(categoryId: string = '0', maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=ID&videoCategoryId=${categoryId}&maxResults=${maxResults}&key=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch trending videos');
      }

      const data: YouTubeApiResponse = await response.json();

      return data.items.map(item => ({
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        channelTitle: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        publishedAt: item.snippet.publishedAt,
        viewCount: item.statistics?.viewCount || '0',
        likeCount: item.statistics?.likeCount || '0',
        duration: item.contentDetails?.duration || '',
        thumbnailUrl: item.snippet.thumbnails?.medium?.url || ''
      }));
    } catch (error) {
      console.error('Error fetching trending videos:', error);
      return [];
    }
  }
}

// Indonesian Financial News YouTube Channels
export const INDONESIAN_FINANCIAL_CHANNELS = [
  {
    id: 'UCnWtQKqjzI6h7_8aXZ0Q_QA',
    name: 'CNBC Indonesia',
    category: 'news',
    description: 'Berita ekonomi dan pasar keuangan terkini'
  },
  {
    id: 'UCqMjK5vJL5X5X5X5X5X5X5Q',
    name: 'Kontan TV',
    category: 'finance',
    description: 'Analisis investasi dan rekomendasi saham'
  },
  {
    id: 'UCrTmRz7v7rTmRz7v7rTmRzQ',
    name: 'Bisnis.com',
    category: 'economy',
    description: 'Berita bisnis dan ekonomi Indonesia'
  },
  {
    id: 'UCyTmRz7v7rTmRz7v7rTmRzQ',
    name: 'Investasi Syariah',
    category: 'analysis',
    description: 'Edukasi investasi syariah dan reksadana'
  },
  {
    id: 'UCzTmRz7v7rTmRz7v7rTmRzQ',
    name: 'OJK Official',
    category: 'news',
    description: 'Informasi resmi Otoritas Jasa Keuangan'
  },
  {
    id: 'UCxTmRz7v7rTmRz7v7rTmRzQ',
    name: 'Bank Indonesia',
    category: 'economy',
    description: 'Informasi kebijakan moneter dan sistem pembayaran'
  }
];

// Financial search queries
export const FINANCIAL_SEARCH_QUERIES = [
  'saham syariah indonesia',
  'investasi emas antam',
  'reksadana syariah',
  'sukuk negara indonesia',
  'IHSG hari ini',
  'analisis teknikal saham',
  'fundamental saham indonesia',
  'tips investasi pemula',
  'portofolio investasi syariah',
  'prediksi harga emas'
];

// Create singleton instance
let youtubeAPI: YouTubeAPI | null = null;

export function getYouTubeAPI(): YouTubeAPI {
  if (!youtubeAPI) {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY || process.env.REACT_APP_YOUTUBE_API_KEY;
    if (!apiKey) {
      console.warn('YouTube API key not found. Please set VITE_YOUTUBE_API_KEY or REACT_APP_YOUTUBE_API_KEY');
      // Return mock API for development
      return new MockYouTubeAPI();
    }
    youtubeAPI = new YouTubeAPI(apiKey);
  }
  return youtubeAPI;
}

// Mock API for development/testing
class MockYouTubeAPI extends YouTubeAPI {
  constructor() {
    super('mock-key');
  }

  async getChannelVideos(channelIds: string[], maxResults: number = 10): Promise<YouTubeVideo[]> {
    // Return mock data
    return [
      {
        id: 'mock-video-1',
        title: 'Market Update: Saham Syariah Naik Tipis',
        description: 'Analisis pergerakan saham syariah hari ini dengan fokus pada sektor perbankan dan consumer goods.',
        channelTitle: 'CNBC Indonesia',
        channelId: channelIds[0] || 'mock-channel',
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        viewCount: '12500',
        likeCount: '892',
        duration: 'PT10M30S',
        thumbnailUrl: 'https://via.placeholder.com/320x180?text=CNBC+Indonesia'
      },
      {
        id: 'mock-video-2',
        title: 'Analisis Teknikal IHSG Hari Ini',
        description: 'Grafik IHSG menunjukkan pola bullish dengan support level di 7200.',
        channelTitle: 'Kontan TV',
        channelId: channelIds[1] || 'mock-channel',
        publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        viewCount: '8300',
        likeCount: '567',
        duration: 'PT15M45S',
        thumbnailUrl: 'https://via.placeholder.com/320x180?text=Kontan+TV'
      }
    ];
  }

  async searchVideos(query: string, maxResults: number = 25): Promise<YouTubeVideo[]> {
    return this.getChannelVideos(['mock-channel'], maxResults);
  }

  async getChannelInfo(channelId: string): Promise<YouTubeChannel | null> {
    return {
      id: channelId,
      title: 'Mock Channel',
      description: 'Mock channel for testing',
      subscriberCount: '100000',
      videoCount: '500',
      thumbnailUrl: 'https://via.placeholder.com/240x240?text=Mock+Channel'
    };
  }

  async getTrendingVideos(categoryId: string = '0', maxResults: number = 10): Promise<YouTubeVideo[]> {
    return this.getChannelVideos(['mock-channel'], maxResults);
  }
}

export default YouTubeAPI;
