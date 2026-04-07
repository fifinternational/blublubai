# BLUBLUB - Supabase Setup Guide

## 🚀 Supabase Configuration

### 1. Buat Project Supabase
1. Buka [https://supabase.com](https://supabase.com)
2. Sign up/Login dengan akun Google
3. Klik "New Project"
4. Beri nama project: `blublub-ais`
5. Pilih region terdekat (Singapore/Indonesia)
6. Klik "Create Project"

### 2. Setup Authentication
1. Di dashboard Supabase, buka menu **Authentication**
2. Klik **Providers**
3. Enable **Google Provider**
4. Konfigurasi:
   - **Client ID**: Akan otomatis terisi
   - **Client Secret**: Akan otomatis terisi
   - **Redirect URL**: `https://blublub-ais.web.app/auth/callback`
   - **Site URL**: `https://blublub-ais.web.app`

### 3. Setup Database Tables
1. Buka menu **SQL Editor**
2. Jalankan query ini untuk membuat tabel:

```sql
-- Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Watchlists Table
CREATE TABLE IF NOT EXISTS watchlists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stocks JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlists ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own watchlist" ON watchlists
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own watchlist" ON watchlists
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own watchlist" ON watchlists
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### 4. Environment Variables
Buat file `.env` di root project:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Firebase Configuration (backup)
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=blublub-ais.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=blublub-ais
VITE_FIREBASE_STORAGE_BUCKET=blublub-ais.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here

# AI Configuration
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Application Configuration
VITE_APP_NAME=BLUBLUB
VITE_APP_VERSION=2.0.0
VITE_APP_URL=https://blublub-ais.web.app
```

### 5. Testing Setup
1. Restart development server: `npm run dev`
2. Test Google login
3. Test profile saving
4. Test watchlist functionality

### 6. Production Deployment
```bash
# Deploy dengan Supabase
npm run build
firebase deploy --only hosting --project blublub-ais
```

## 📋 Features yang Aktif

✅ **Google Authentication** - Login dengan akun Google
✅ **User Profiles** - Simpan data user di Supabase
✅ **Watchlist Management** - Simpan watchlist user
✅ **Real-time Sync** - Auto sync data
✅ **SEO Optimization** - Meta tags, structured data
✅ **Rich Snippets** - Rating bintang di Google Search
✅ **Sitemap & Robots** - SEO files untuk search engines

## 🔗 Links

- **Dashboard**: https://supabase.com/dashboard/project/blublub-ais
- **Authentication**: https://supabase.com/dashboard/project/blublub-ais/auth
- **Database**: https://supabase.com/dashboard/project/blublub-ais/sql
- **Live App**: https://blublub-ais.web.app
