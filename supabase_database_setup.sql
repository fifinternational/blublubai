-- ===================================
-- BLUBLUB DATABASE SETUP
-- Copy-paste ini ke Supabase SQL Editor
-- ===================================

-- 1. Master Data Saham
CREATE TABLE IF NOT EXISTS stocks (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sector TEXT,
  market_cap BIGINT,
  pe_ratio REAL,
  is_shariah BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Harga Saham Real-Time
CREATE TABLE IF NOT EXISTS stock_prices (
  id SERIAL PRIMARY KEY,
  stock_code TEXT REFERENCES stocks(code) ON DELETE CASCADE,
  price INTEGER NOT NULL,
  change_amount INTEGER DEFAULT 0,
  change_percent REAL DEFAULT 0,
  volume BIGINT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Portfolio User
CREATE TABLE IF NOT EXISTS portfolios (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stock_code TEXT REFERENCES stocks(code) ON DELETE CASCADE,
  shares INTEGER NOT NULL,
  avg_price INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, stock_code)
);

-- 4. AI Analysis History
CREATE TABLE IF NOT EXISTS ai_analysis (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stock_code TEXT,
  question TEXT NOT NULL,
  analysis TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. Community Chat
CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  room TEXT DEFAULT 'general',
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  message TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ===================================
-- INSERT INITIAL DATA
-- ===================================

-- Insert master stocks data
INSERT INTO stocks (code, name, sector, market_cap, pe_ratio, is_shariah) VALUES
('BRIS', 'Bank Syariah Indonesia', 'Financials', 113100000000000, 18.5, true),
('TLKM', 'Telkom Indonesia', 'Communication', 378400000000000, 15.2, true),
('ADRO', 'Adaro Energy', 'Energy', 87900000000000, 4.8, true),
('BBCA', 'Bank Central Asia', 'Financials', 950000000000000, 22.1, false),
('BBRI', 'Bank BRI', 'Financials', 850000000000000, 19.3, true),
('UNVR', 'Unilever Indonesia', 'Consumer Staples', 450000000000000, 35.2, false),
('INDF', 'Indofood Sukses Makmur', 'Consumer Staples', 280000000000000, 28.7, true),
('KLBF', 'Kalbe Farma', 'Healthcare', 95000000000000, 31.4, true),
('ASII', 'Astra International', 'Cyclicals', 320000000000000, 16.8, false),
('BMRI', 'Bank Mandiri', 'Financials', 780000000000000, 17.9, false)
ON CONFLICT (code) DO NOTHING;

-- Insert current stock prices
INSERT INTO stock_prices (stock_code, price, change_amount, change_percent, volume) VALUES
('BRIS', 2450, 40, 1.66, 45200000),
('TLKM', 3820, -20, -0.52, 82100000),
('ADRO', 2750, 110, 4.17, 120500000),
('BBCA', 8500, 150, 1.80, 25600000),
('BBRI', 4750, 75, 1.61, 89000000),
('UNVR', 4200, -50, -1.18, 12300000),
('INDF', 6800, 120, 1.80, 34500000),
('KLBF', 1650, 25, 1.54, 28700000),
('ASII', 6200, -100, -1.59, 45600000),
('BMRI', 5200, 80, 1.56, 67800000)
ON CONFLICT DO NOTHING;

-- ===================================
-- ENABLE REALTIME
-- ===================================

ALTER PUBLICATION supabase_realtime ADD TABLE stock_prices;
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE portfolios;

-- ===================================
-- SETUP ROW LEVEL SECURITY (RLS)
-- ===================================

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Portfolio policies
CREATE POLICY "Users can view own portfolio" ON portfolios
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own portfolio" ON portfolios
  FOR ALL USING (auth.uid() = user_id);

-- Chat policies
CREATE POLICY "Anyone can read chat messages" ON chat_messages
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can write chat messages" ON chat_messages
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
