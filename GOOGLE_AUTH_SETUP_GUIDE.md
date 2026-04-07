# BLUBLUB - Google Authentication Setup Guide

## ✅ Supabase Project Configuration

### 🚀 Project Information:
- **Supabase URL**: https://slqmvyjdmqpbhljctosm.supabase.co
- **Callback URL**: https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
- **Project ID**: slqmvyjdmqpbhljctosm

## 🔧 Step-by-Step Setup

### ✅ Step 1: Create .env.local File

Buat file `.env.local` di root project:

```bash
# Copy dari template
cp .env.example .env.local

# Edit dengan credentials yang benar
```

**Edit .env.local:**
```env
# Supabase Configuration (GANTI dengan ANON KEY dari Supabase dashboard)
VITE_SUPABASE_URL=https://slqmvyjdmqpbhljctosm.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here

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

### ✅ Step 2: Setup Supabase Authentication

#### **A. Enable Google Provider:**
1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project: `slqmvyjdmqpbhljctosm`
3. Klik menu **Authentication**
4. Klik **Providers**
5. Klik **Google**
6. **Enable** Google provider
7. **Save** tanpa mengubah default settings

#### **B. Get Anon Key:**
1. Klik **Settings** → **API**
2. Copy **Project URL**: `https://slqmvyjdmqpbhljctosm.supabase.co`
3. Copy **anon public key**
4. Paste ke `.env.local`

### ✅ Step 3: Setup Google Cloud Console

#### **A. Create OAuth Client:**
1. Buka [Google Cloud Console](https://console.cloud.google.com)
2. Pilih project atau buat baru
3. Klik **APIs & Services** → **Credentials**
4. Klik **+ CREATE CREDENTIALS** → **OAuth client ID**
5. **Application type**: Web application
6. **Name**: `BLUBLUB Web App`
7. **Authorized redirect URIs**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
   ```
8. Klik **Create**

#### **B. Get Client ID & Secret:**
1. Copy **Client ID** dan **Client Secret**
2. Kembali ke Supabase dashboard
3. Di Authentication → Providers → Google
4. Paste Client ID dan Secret
5. Klik **Save**

### ✅ Step 4: Setup Database Tables

Jalankan SQL query di Supabase SQL Editor:

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create watchlists table
CREATE TABLE IF NOT EXISTS watchlists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stocks JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlists ENABLE ROW LEVEL SECURITY;

-- Create policies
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

### ✅ Step 5: Test Authentication

#### **A. Restart Development Server:**
```bash
# Stop server (Ctrl+C)
# Restart dengan environment baru
npm run dev
```

#### **B. Test Login Flow:**
1. Buka: http://localhost:3001/
2. Klik **"Login dengan Google"**
3. Akan redirect ke Google OAuth
4. Login dengan akun Google
5. Akan redirect kembali ke BLUBLUB
6. User profile akan tersimpan di Supabase

## 🔍 Troubleshooting

### ❌ Common Issues & Solutions:

#### **Issue 1: "Invalid redirect_uri"**
**Solution:**
- Pastikan redirect URI di Google Cloud Console: `https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback`
- Save dan tunggu 5-10 menit

#### **Issue 2: "Environment variable not found"**
**Solution:**
- Pastikan file `.env.local` ada di root project
- Restart development server
- Cek Vite environment variables

#### **Issue 3: "CORS error"**
**Solution:**
- Tambahkan domain ke Supabase CORS settings
- Settings → API → CORS

#### **Issue 4: "Authentication failed"**
**Solution:**
- Cek Google Cloud Console credentials
- Pastikan Client ID dan Secret benar
- Enable Google API di Google Cloud Console

## 📱 Testing Checklist

### ✅ Pre-deployment Testing:
- [ ] Environment variables loaded correctly
- [ ] Google OAuth redirect works
- [ ] User profile saved to database
- [ ] Watchlist functionality works
- [ ] Logout flow works
- [ ] Session persistence works

### ✅ Production Testing:
- [ ] Deploy to Firebase Hosting
- [ ] Test authentication in production
- [ ] Verify redirect URLs
- [ ] Test on mobile devices

## 🚀 Deployment

### ✅ Deploy to Production:
```bash
# Build dengan environment variables
npm run build

# Deploy ke Firebase
firebase deploy --only hosting --project blublub-ais
```

### ✅ Production URLs:
- **Website**: https://blublub-ais.web.app
- **Supabase**: https://slqmvyjdmqpbhljctosm.supabase.co
- **Google Cloud**: https://console.cloud.google.com

## 📞 Support

### 🔗 Important Links:
- **Supabase Dashboard**: https://supabase.com/dashboard/project/slqmvyjdmqpbhljctosm
- **Google Cloud Console**: https://console.cloud.google.com
- **Development Server**: http://localhost:3001/
- **Production**: https://blublub-ais.web.app

### 🎯 Status: Ready for Authentication Setup!

**Ikuti semua step di atas untuk mengaktifkan Google Authentication dengan Supabase!** 🚀
