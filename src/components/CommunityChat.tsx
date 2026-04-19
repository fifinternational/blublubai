import React, { useState, useEffect, useRef } from 'react';
import { Send, Users, MessageCircle, TrendingUp, Award, Star, Heart, Share2, Bookmark } from 'lucide-react';

interface Message {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: Date;
  likes: number;
  replies: number;
  isLiked: boolean;
  isBookmarked: boolean;
}

interface CommunityStats {
  totalMembers: number;
  onlineNow: number;
  activeToday: number;
  topContributors: Array<{ name: string; points: number; avatar: string }>;
}

const CommunityChat = ({ lang = 'id' }: { lang?: string }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      user: 'Ahmad Investor',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad',
      message: 'BRIS lagi bagus banget ya hari ini! Potential upside masih besar untuk bank syariah.',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      likes: 24,
      replies: 8,
      isLiked: false,
      isBookmarked: false
    },
    {
      id: '2',
      user: 'Siti Traders',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=siti',
      message: 'ICBP dan INDF masih solid untuk long term. Consumer goods syariah yang paling stabil.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      likes: 18,
      replies: 5,
      isLiked: true,
      isBookmarked: false
    },
    {
      id: '3',
      user: 'Budi Analyst',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=budi',
      message: 'TLKM mulai rebound setelah beberapa hari turun. Good entry point untuk telecommunication syariah.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      likes: 32,
      replies: 12,
      isLiked: false,
      isBookmarked: true
    },
    {
      id: '4',
      user: 'Rina Shariah',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rina',
      message: 'Sukuk Negara SR018 yield nya lumayan bagus untuk risk-free investment. Alternatif bagus untuk diversifikasi.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      likes: 15,
      replies: 3,
      isLiked: true,
      isBookmarked: false
    },
    {
      id: '5',
      user: 'Fajar Tech',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fajar',
      message: 'GOTO dan BUKA masih recovery phase. Tech stocks syariah butuh waktu lebih lama untuk kembali ke level normal.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      likes: 21,
      replies: 7,
      isLiked: false,
      isBookmarked: false
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'stats' | 'leaders'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState<string[]>([]);

  const communityStats: CommunityStats = {
    totalMembers: 15420,
    onlineNow: 342,
    activeToday: 1285,
    topContributors: [
      { name: 'Ahmad Investor', points: 2450, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad' },
      { name: 'Siti Traders', points: 2180, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=siti' },
      { name: 'Budi Analyst', points: 1920, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=budi' },
      { name: 'Rina Shariah', points: 1750, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rina' }
    ]
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        user: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you',
        message: newMessage,
        timestamp: new Date(),
        likes: 0,
        replies: 0,
        isLiked: false,
        isBookmarked: false
      };
      setMessages([...messages, message]);
      setNewMessage('');
      
      // Simulate typing indicator
      setIsTyping(['Ahmad Investor']);
      setTimeout(() => {
        setIsTyping([]);
        const reply: Message = {
          id: (Date.now() + 1).toString(),
          user: 'Ahmad Investor',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad',
          message: 'Good point! Saya setuju dengan analisis Anda.',
          timestamp: new Date(),
          likes: 0,
          replies: 0,
          isLiked: false,
          isBookmarked: false
        };
        setMessages(prev => [...prev, reply]);
      }, 2000);
    }
  };

  const handleLike = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId 
        ? { ...msg, isLiked: !msg.isLiked, likes: msg.isLiked ? msg.likes - 1 : msg.likes + 1 }
        : msg
    ));
  };

  const handleBookmark = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId 
        ? { ...msg, isBookmarked: !msg.isBookmarked }
        : msg
    ));
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  return (
    <div className="finviz-card p-4 h-[calc(100vh-200px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <MessageCircle className="w-5 h-5 text-teal-500" />
          <div>
            <h3 className="text-sm font-black uppercase">Community Chat</h3>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>{communityStats.onlineNow} online</span>
              <span>·</span>
              <span>{communityStats.totalMembers.toLocaleString()} members</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'chat' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'stats' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Stats
          </button>
          <button
            onClick={() => setActiveTab('leaders')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'leaders' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Leaders
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' && (
          <div className="h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((message) => (
                <div key={message.id} className="bg-[var(--bg-secondary)] rounded-lg p-3">
                  <div className="flex items-start gap-3">
                    <img 
                      src={message.avatar} 
                      alt={message.user}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[var(--text-primary)]">{message.user}</span>
                          <span className="text-[9px] text-[var(--text-muted)]">{formatTime(message.timestamp)}</span>
                        </div>
                        <button
                          onClick={() => handleBookmark(message.id)}
                          className={`p-1 rounded transition-colors ${
                            message.isBookmarked 
                              ? 'text-yellow-500 hover:text-yellow-600' 
                              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <Bookmark size={12} fill={message.isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <p className="text-sm text-[var(--text-primary)] mb-2">{message.message}</p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleLike(message.id)}
                          className={`flex items-center gap-1 text-xs transition-colors ${
                            message.isLiked 
                              ? 'text-red-500 hover:text-red-600' 
                              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <Heart size={12} fill={message.isLiked ? 'currentColor' : 'none'} />
                          <span>{message.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                          <MessageCircle size={12} />
                          <span>{message.replies}</span>
                        </button>
                        <button className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                          <Share2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping.length > 0 && (
                <div className="bg-[var(--bg-secondary)] rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {isTyping.join(', ')} is typing...
                    </span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Share your thoughts about shariah investments..."
                className="flex-1 px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50 focus:border-[var(--accent)]"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-[var(--accent)] text-black font-bold rounded-lg hover:bg-[var(--accent)]/90 transition-colors flex items-center gap-2"
              >
                <Send size={14} />
                Send
              </button>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <Users className="w-6 h-6 text-teal-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">{communityStats.totalMembers.toLocaleString()}</div>
                <div className="text-xs text-[var(--text-muted)]">Total Members</div>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <div className="w-6 h-6 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
                <div className="text-lg font-bold text-[var(--text-primary)]">{communityStats.onlineNow}</div>
                <div className="text-xs text-[var(--text-muted)]">Online Now</div>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <TrendingUp className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">{communityStats.activeToday}</div>
                <div className="text-xs text-[var(--text-muted)]">Active Today</div>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <MessageCircle className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">{messages.length}</div>
                <div className="text-xs text-[var(--text-muted)]">Messages Today</div>
              </div>
            </div>

            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Popular Topics</h4>
              <div className="flex flex-wrap gap-2">
                {['#BankSyariah', '#BRIS', '#SukukNegara', '#ReksadanaSyariah', '#ICBP', '#TLKM', '#InvestasiHalal', '#ShariahCompliant'].map(tag => (
                  <span key={tag} className="px-2 py-1 bg-[var(--bg-tertiary)] text-xs rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leaders' && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold mb-3">Top Contributors</h4>
            {communityStats.topContributors.map((contributor, index) => (
              <div key={contributor.name} className="bg-[var(--bg-secondary)] rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-[var(--accent)]/20 rounded-full">
                    {index === 0 && <Award className="w-4 h-4 text-yellow-500" />}
                    {index === 1 && <Award className="w-4 h-4 text-gray-400" />}
                    {index === 2 && <Award className="w-4 h-4 text-orange-600" />}
                    {index > 2 && <Star className="w-4 h-4 text-[var(--text-muted)]" />}
                  </div>
                  <img 
                    src={contributor.avatar} 
                    alt={contributor.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{contributor.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{contributor.points.toLocaleString()} points</div>
                  </div>
                </div>
                <button className="px-3 py-1 bg-[var(--accent)] text-black text-xs font-bold rounded-lg hover:bg-[var(--accent)]/90 transition-colors">
                  Follow
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityChat;
