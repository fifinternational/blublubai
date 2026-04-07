// Supabase Client Configuration
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://slqmvyjdmqpbhljctosm.supabase.co'
const supabaseAnonKey = 'sb_publishable_IFj-RUw6xg6mMUUXMu0WqQ_364-hFLZ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})

// Database functions
export const db = {
  // Stock data
  async getStocksWithPrices() {
    const { data, error } = await supabase
      .from('stocks')
      .select(`
        *,
        stock_prices (
          price,
          change_percent,
          volume,
          updated_at
        )
      `)
      .order('code')
    
    return { data, error }
  },

  async getStockByCode(code: string) {
    const { data, error } = await supabase
      .from('stocks')
      .select(`
        *,
        stock_prices (
          price,
          change_percent,
          volume,
          updated_at
        )
      `)
      .eq('code', code)
      .single()
    
    return { data, error }
  },

  async updateStockPrice(code: string, price: number, changePercent: number, volume: number) {
    const { data, error } = await supabase
      .from('stock_prices')
      .upsert({
        stock_code: code,
        price,
        change_percent: changePercent,
        volume,
        updated_at: new Date()
      })
    
    return { data, error }
  },

  // Portfolio
  async getUserPortfolio(userId: string) {
    const { data, error } = await supabase
      .from('portfolios')
      .select(`
        *,
        stocks (
          code,
          name,
          sector
        )
      `)
      .eq('user_id', userId)
    
    return { data, error }
  },

  async addToPortfolio(userId: string, stockCode: string, shares: number, avgPrice: number) {
    const { data, error } = await supabase
      .from('portfolios')
      .upsert({
        user_id: userId,
        stock_code: stockCode,
        shares,
        avg_price: avgPrice
      })
    
    return { data, error }
  },

  // AI Analysis
  async saveAIAnalysis(userId: string, stockCode: string, question: string, analysis: string) {
    const { data, error } = await supabase
      .from('ai_analysis')
      .insert({
        user_id: userId,
        stock_code: stockCode,
        question,
        analysis
      })
    
    return { data, error }
  },

  async getAIAnalysisHistory(userId: string, limit = 10) {
    const { data, error } = await supabase
      .from('ai_analysis')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
    
    return { data, error }
  },

  // Chat
  async getChatMessages(room = 'general', limit = 50) {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('room', room)
      .order('created_at', { ascending: false })
      .limit(limit)
    
    return { data, error }
  },

  async sendMessage(userId: string, username: string, message: string, room = 'general') {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        user_id: userId,
        username,
        message,
        room
      })
    
    return { data, error }
  }
}

// Real-time subscriptions
export const subscribeToStockPrices = (callback: (payload: any) => void) => {
  return supabase
    .channel('stock-prices')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'stock_prices' 
      }, 
      callback
    )
    .subscribe()
}

export const subscribeToChat = (callback: (payload: any) => void, room = 'general') => {
  return supabase
    .channel(`chat-${room}`)
    .on('postgres_changes', 
      { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'chat_messages',
        filter: `room=eq.${room}`
      }, 
      callback
    )
    .subscribe()
}

export default supabase
