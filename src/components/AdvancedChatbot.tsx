import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Send, 
  X, 
  Minimize2, 
  Maximize2,
  Bot,
  User,
  TrendingUp,
  DollarSign,
  PieChart,
  BarChart3,
  Search,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Globe
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'stock' | 'analysis' | 'recommendation' | 'chart';
  data?: any;
  liked?: boolean;
  disliked?: boolean;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: string;
  color: string;
}

const AdvancedChatbot: React.FC<{ language?: 'id' | 'en' }> = ({ language = 'id' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const translations = {
    id: {
      title: 'BLUBLUB AI Assistant',
      placeholder: 'Tanyakan tentang saham, emas, sukuk, reksadana...',
      quickActions: [
        { id: '1', label: 'Analisis Saham', action: 'analisis_saham', color: 'bg-blue-500' },
        { id: '2', label: 'Harga Emas', action: 'harga_emas', color: 'bg-yellow-500' },
        { id: '3', label: 'Rekomendasi', action: 'rekomendasi', color: 'bg-green-500' },
        { id: '4', label: 'Market Update', action: 'market_update', color: 'bg-purple-500' }
      ],
      welcome: 'Halo! Saya BLUBLUB AI Assistant. Saya siap membantu Anda dengan analisis investasi syariah. Apa yang ingin Anda ketahui hari ini?',
      typing: 'AI sedang mengetik...',
      copy: 'Salin',
      copied: 'Tersalin!'
    },
    en: {
      title: 'BLUBLUB AI Assistant',
      placeholder: 'Ask about stocks, gold, sukuk, mutual funds...',
      quickActions: [
        { id: '1', label: 'Stock Analysis', action: 'stock_analysis', color: 'bg-blue-500' },
        { id: '2', label: 'Gold Price', action: 'gold_price', color: 'bg-yellow-500' },
        { id: '3', label: 'Recommendations', action: 'recommendations', color: 'bg-green-500' },
        { id: '4', label: 'Market Update', action: 'market_update', color: 'bg-purple-500' }
      ],
      welcome: 'Hello! I\'m BLUBLUB AI Assistant. I\'m here to help you with sharia investment analysis. What would you like to know today?',
      typing: 'AI is typing...',
      copy: 'Copy',
      copied: 'Copied!'
    }
  };

  const t = translations[language];

  const quickActions: QuickAction[] = t.quickActions.map(action => ({
    id: action.id,
    label: action.label,
    icon: action.id === '1' ? <BarChart3 size={16} /> :
           action.id === '2' ? <DollarSign size={16} /> :
           action.id === '3' ? <TrendingUp size={16} /> :
           <PieChart size={16} />,
    action: action.action,
    color: action.color
  }));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = async (userMessage: string): Promise<string> => {
    const message = userMessage.toLowerCase();
    
    // Analisis saham
    if (message.includes('saham') || message.includes('stock')) {
      if (message.includes('bris')) {
        return language === 'id' 
          ? '📊 **Analisis BRIS (Bank Syariah Indonesia)**\n\n**Harga Terkini**: Rp 2,450\n**Perubahan**: +1.66% 📈\n**Volume**: 45.2M\n**Market Cap**: 113.1T\n\n**Analisis Teknikal**:\n- RSI(14): 58.2 (Netral)\n- SMA(20): Di atas harga (Bullish)\n- Volume: Meningkat\n\n**Rekomendasi**: **HOLD** - Saham BRIS menunjukkan tren positif dengan volume yang baik. Cocok untuk investasi jangka menengah.\n\n**Risiko**: Medium\n**Target Price**: Rp 2,600-2,800'
          : '📊 **BRIS (Bank Syariah Indonesia) Analysis**\n\n**Current Price**: Rp 2,450\n**Change**: +1.66% 📈\n**Volume**: 45.2M\n**Market Cap**: 113.1T\n\n**Technical Analysis**:\n- RSI(14): 58.2 (Neutral)\n- SMA(20): Above price (Bullish)\n- Volume: Increasing\n\n**Recommendation**: **HOLD** - BRIS shows positive trend with good volume. Suitable for medium-term investment.\n\n**Risk**: Medium\n**Target Price**: Rp 2,600-2,800';
      }
      
      return language === 'id'
        ? '📈 **Analisis Saham Syariah**\n\nSaya bisa menganalisis saham syariah Indonesia seperti:\n- BRIS, TLKM, ADRO, INCO, UNVR\n- ICBP, ASII, SMGR, KLBF, SIDO\n- JPFA, INDF, AKRA, WIKA, MDKA\n\n**Data yang tersedia**:\n✅ Harga real-time\n✅ Analisis teknikal\n✅ Volume trading\n✅ Market cap & PE ratio\n✅ Rekomendasi investasi\n\nSilakan sebutkan kode saham yang ingin Anda analisis!'
        : '📈 **Sharia Stock Analysis**\n\nI can analyze Indonesian sharia stocks such as:\n- BRIS, TLKM, ADRO, INCO, UNVR\n- ICBP, ASII, SMGR, KLBF, SIDO\n- JPFA, INDF, AKRA, WIKA, MDKA\n\n**Available data**:\n✅ Real-time prices\n✅ Technical analysis\n✅ Trading volume\n✅ Market cap & PE ratio\n✅ Investment recommendations\n\nPlease mention the stock code you want to analyze!';
    }
    
    // Harga emas
    if (message.includes('emas') || message.includes('gold')) {
      return language === 'id'
        ? '🥇 **Harga Emas Terkini**\n\n**Emas Antam (per gram)**: Rp 1,450,000\n**Emas Spot**: $2,045.30\n**Perubahan**: +0.8% 📈\n\n**Analisis Emas**:\n- Trend: Bullish jangka pendek\n- Support: $2,020\n- Resistance: $2,080\n- Volume: Meningkat\n\n**Rekomendasi**: \n- **Investor Jangka Panjang**: BELI\n- **Trader**: HOLD di atas $2,030\n\n**Faktor Pengaruh**:\n- Inflasi global\n- Kebijakan Fed\n- Geopolitik\n\nApakah Anda ingin analisis teknikal lebih detail?'
        : '🥇 **Current Gold Price**\n\n**Antam Gold (per gram)**: Rp 1,450,000\n**Gold Spot**: $2,045.30\n**Change**: +0.8% 📈\n\n**Gold Analysis**:\n- Trend: Short-term bullish\n- Support: $2,020\n- Resistance: $2,080\n- Volume: Increasing\n\n**Recommendation**: \n- **Long-term Investors**: BUY\n- **Traders**: HOLD above $2,030\n\n**Influencing Factors**:\n- Global inflation\n- Fed policy\n- Geopolitics\n\nWould you like more detailed technical analysis?';
    }
    
    // Rekomendasi
    if (message.includes('rekomendasi') || message.includes('recommend')) {
      return language === 'id'
        ? '🎯 **Rekomendasi Investasi Syariah**\n\n**🔥 HOT PICKS Hari Ini**:\n\n**1. BRIS** - Bank Syariah Indonesia\n   📈 +1.66% | Rp 2,450\n   💡 HOLD - Fundamental kuat\n\n**2. ADRO** - Adaro Energy\n   📈 +4.17% | Rp 2,750\n   💡 BUY - Sektor energi prospektif\n\n**3. TLKM** - Telkom Indonesia\n   📉 -0.52% | Rp 3,820\n   💡 BUY - Harga wajar, dividend tinggi\n\n**📊 Portofolio Disarankan**:\n- 40% Saham (BRIS, ADRO, TLKM)\n- 30% Sukuk Negara\n- 20% Emas\n- 10% Reksadana Syariah\n\n**⚠️ Risk Management**:\n- Stop loss: 8-10%\n- Diversifikasi minimal 5 saham\n- Review bulanan\n\nApakah Anda ingin rekomendasi untuk profil risiko tertentu?'
        : '🎯 **Sharia Investment Recommendations**\n\n**🔥 HOT PICKS Today**:\n\n**1. BRIS** - Bank Syariah Indonesia\n   📈 +1.66% | Rp 2,450\n   💡 HOLD - Strong fundamentals\n\n**2. ADRO** - Adaro Energy\n   📈 +4.17% | Rp 2,750\n   💡 BUY - Prospective energy sector\n\n**3. TLKM** - Telkom Indonesia\n   📉 -0.52% | Rp 3,820\n   💡 BUY - Fair price, high dividend\n\n**📊 Recommended Portfolio**:\n- 40% Stocks (BRIS, ADRO, TLKM)\n- 30% Government Sukuk\n- 20% Gold\n- 10% Sharia Mutual Funds\n\n**⚠️ Risk Management**:\n- Stop loss: 8-10%\n- Minimum 5 stock diversification\n- Monthly review\n\nWould you like recommendations for specific risk profile?';
    }
    
    // Market update
    if (message.includes('market') || message.includes('pasar')) {
      return language === 'id'
        ? '📊 **Market Update Hari Ini**\n\n**🇮🇩 Indeks Indonesia**:\n- **IHSG**: 7,245.32 (+0.85%) 📈\n- **JII**: 682.45 (+1.2%) 📈\n\n**🔥 Top Gainers**:\n1. TPIA +5.77% | Rp 8,250\n2. MDKA +2.63% | Rp 2,340\n3. BBCA +1.28% | Rp 9,850\n\n**📉 Top Losers**:\n1. WIKA -3.67% | Rp 210\n2. GOTO -2.86% | Rp 68\n3. ANTM -1.25% | Rp 1,580\n\n**💰 Komoditas**:\n- Emas: $2,045.30 (+0.8%)\n- Minyak: $78.45 (+1.2%)\n\n**📰 Sentimen Market**:\n- Regional: Positif\n- Sektor Energi: Kuat\n- Banking: Stabil\n\n**🎯 Outlook**: Bullish short-term dengan support yang kuat di level IHSG 7,100.'
        : '📊 **Today\'s Market Update**\n\n**🇮🇩 Indonesian Indices**:\n- **IHSG**: 7,245.32 (+0.85%) 📈\n- **JII**: 682.45 (+1.2%) 📈\n\n**🔥 Top Gainers**:\n1. TPIA +5.77% | Rp 8,250\n2. MDKA +2.63% | Rp 2,340\n3. BBCA +1.28% | Rp 9,850\n\n**📉 Top Losers**:\n1. WIKA -3.67% | Rp 210\n2. GOTO -2.86% | Rp 68\n3. ANTM -1.25% | Rp 1,580\n\n**💰 Commodities**:\n- Gold: $2,045.30 (+0.8%)\n- Oil: $78.45 (+1.2%)\n\n**📰 Market Sentiment**:\n- Regional: Positive\n- Energy Sector: Strong\n- Banking: Stable\n\n**🎯 Outlook**: Short-term bullish with strong support at IHSG 7,100 level.';
    }
    
    // Default response
    return language === 'id'
      ? '🤖 **BLUBLUB AI Assistant**\n\nSaya siap membantu Anda dengan:\n\n📈 **Analisis Investasi**\n- Saham syariah Indonesia\n- Emas dan komoditas\n- Sukuk negara\n- Reksadana syariah\n\n🔍 **Fitur Lengkap**:\n- Harga real-time\n- Analisis teknikal\n- Rekomendasi AI\n- Market update\n\n💡 **Coba tanyakan**:\n- "Analisis BRIS"\n- "Harga emas hari ini"\n- "Rekomendasi saham"\n- "Market update"\n\nApa yang ingin Anda ketahui?'
      : '🤖 **BLUBLUB AI Assistant**\n\nI\'m ready to help you with:\n\n📈 **Investment Analysis**\n- Indonesian sharia stocks\n- Gold and commodities\n- Government sukuk\n- Sharia mutual funds\n\n🔍 **Complete Features**:\n- Real-time prices\n- Technical analysis\n- AI recommendations\n- Market updates\n\n💡 **Try asking**:\n- "Analyze BRIS"\n- "Gold price today"\n- "Stock recommendations"\n- "Market update"\n\nWhat would you like to know?';
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    setShowQuickActions(false);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: await generateBotResponse(inputText),
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, botResponse]);
    setIsTyping(false);
  };

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      'analisis_saham': language === 'id' ? 'Berikan analisis saham syariah terbaik hari ini' : 'Give me the best sharia stock analysis today',
      'stock_analysis': language === 'id' ? 'Berikan analisis saham syariah terbaik hari ini' : 'Give me the best sharia stock analysis today',
      'harga_emas': language === 'id' ? 'Berikan harga emas terkini dan analisisnya' : 'Give me current gold price and analysis',
      'gold_price': language === 'id' ? 'Berikan harga emas terkini dan analisisnya' : 'Give me current gold price and analysis',
      'rekomendasi': language === 'id' ? 'Berikan rekomendasi investasi syariah untuk pemula' : 'Give me sharia investment recommendations for beginners',
      'recommendations': language === 'id' ? 'Berikan rekomendasi investasi syariah untuk pemula' : 'Give me sharia investment recommendations for beginners',
      'market_update': language === 'id' ? 'Berikan update market hari ini' : 'Give me today\'s market update'
    };

    setInputText(actionMessages[action as keyof typeof actionMessages] || '');
    setShowQuickActions(false);
  };

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleLikeMessage = (messageId: string, liked: boolean) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, liked, disliked: false } : msg
    ));
  };

  const handleDislikeMessage = (messageId: string, disliked: boolean) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, disliked, liked: false } : msg
    ));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) {
    return (
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 group"
        >
          <div className="relative">
            <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 w-96 h-[600px]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
    >
      <div className="h-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bot size={24} />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h3 className="font-bold text-sm">{t.title}</h3>
              <div className="flex items-center gap-2 text-xs opacity-90">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bot size={32} className="text-white" />
                  </div>
                  <p className="text-[var(--text-secondary)] text-sm">{t.welcome}</p>
                </div>
              )}

              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`flex items-end gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'user' 
                          ? 'bg-teal-500 text-white ml-2' 
                          : 'bg-gradient-to-r from-teal-500 to-blue-600 text-white'
                      }`}>
                        {message.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                      </div>
                      <div className={`p-3 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-teal-500 text-white'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)]'
                      }`}>
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">{formatTime(message.timestamp)}</span>
                          {message.sender === 'bot' && (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleCopyMessage(message.text)}
                                className="p-1 hover:bg-black/10 rounded transition-colors"
                                title={t.copy}
                              >
                                <Copy size={12} />
                              </button>
                              <button
                                onClick={() => handleLikeMessage(message.id, !message.liked)}
                                className={`p-1 hover:bg-black/10 rounded transition-colors ${
                                  message.liked ? 'text-green-500' : ''
                                }`}
                              >
                                <ThumbsUp size={12} />
                              </button>
                              <button
                                onClick={() => handleDislikeMessage(message.id, !message.disliked)}
                                className={`p-1 hover:bg-black/10 rounded transition-colors ${
                                  message.disliked ? 'text-red-500' : ''
                                }`}
                              >
                                <ThumbsDown size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-end gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-white flex items-center justify-center">
                      <Bot size={16} />
                    </div>
                    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-3 rounded-2xl">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-xs text-[var(--text-muted)] mt-1">{t.typing}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {showQuickActions && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 py-2 border-t border-[var(--border-color)]"
              >
                <div className="flex gap-2 overflow-x-auto">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleQuickAction(action.action)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-white text-xs whitespace-nowrap transition-all hover:scale-105 ${action.color}`}
                    >
                      {action.icon}
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-[var(--border-color)]">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t.placeholder}
                  className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-2 rounded-full hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default AdvancedChatbot;
