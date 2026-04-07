# BLUBLUB - Environment Setup Guide

## ⚠️ PERHATIAN: File .env.local Harus Dibuat Manual!

### 🚀 Step 1: Buat File .env.local

**Buat file baru di root project:**
```bash
# Di folder: c:/Users/USER/Downloads/blublub-ais-main (1)a/blublub-ais-maina/
# Buat file: .env.local
```

**Isi file .env.local:**
```env
# ========================================
# BLUBLUB - Environment Variables (LOCAL)
# ========================================

# Supabase Configuration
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

## 🔧 Step 2: Get Supabase Anon Key

### **Cara Mendapatkan Anon Key:**
1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project: `slqmvyjdmqpbhljctosm`
3. Klik **Settings** → **API**
4. Copy **anon public key**
5. Paste ke `.env.local` di line: `VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here`

## 🚀 Step 3: Setup Google Cloud Console

### **A. Create OAuth Client:**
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

### **B. Setup di Supabase:**
1. Kembali ke [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project: `slqmvyjdmqpbhljctosm`
3. Klik **Authentication** → **Providers**
4. Klik **Google**
5. **Enable** Google provider
6. Paste **Client ID** dan **Client Secret** dari Google Cloud
7. Klik **Save**

## 🚀 Step 4: Restart Development Server

```bash
# Stop server (Ctrl+C)
# Restart dengan environment baru
npm run dev
```

## 🌐 Localhost Access

### **✅ Development Server Active:**
- **Local**: http://localhost:3000/
- **Network**: http://192.168.43.137:3000/
- **Status**: ✅ RUNNING

## 🔍 Testing Authentication

### **✅ Test Flow:**
1. Buka: http://localhost:3000/
2. Klik **"Login dengan Google"**
3. Akan redirect ke Google OAuth
4. Login dengan akun Google
5. Akan redirect kembali ke BLUBLUB
6. Check console untuk user data

### **✅ Expected Result:**
```javascript
// Console log akan menampilkan:
{
  "id": "uuid-user-id",
  "email": "user@gmail.com", 
  "display_name": "User Name",
  "avatar_url": "https://lh3.googleusercontent.com/..."
}
```

## 📋 Setup Checklist

### ✅ Environment Setup:
- [ ] File `.env.local` dibuat manual
- [ ] Supabase URL: `https://slqmvyjdmqpbhljctosm.supabase.co`
- [ ] Supabase Anon Key diisi
- [ ] Development server restart

### ✅ Google Cloud Setup:
- [ ] OAuth client created
- [ ] Redirect URI: `https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback`
- [ ] Client ID & Secret copied

### ✅ Supabase Setup:
- [ ] Google provider enabled
- [ ] Client ID & Secret pasted
- [ ] Database tables created (jika belum)

## 🚨 Troubleshooting

### ❌ "Environment variable not found":
**Solution:**
- Pastikan file `.env.local` ada di root project
- Restart development server
- Cek spelling variable names

### ❌ "Invalid redirect_uri":
**Solution:**
- Pastikan redirect URI di Google Cloud Console: `https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback`
- Save dan tunggu 5-10 menit

### ❌ "Authentication failed":
**Solution:**
- Cek Google Cloud Console credentials
- Pastikan Client ID dan Secret benar
- Enable Google API di Google Cloud Console

## 🎯 Status: Ready for Testing!

### ✅ What's Ready:
- [x] Supabase client configured
- [x] Google OAuth flow implemented
- [x] Development server running
- [x] Documentation complete

### 🔄 What Needs Your Action:
1. **Buat file .env.local** (manual)
2. **Isi dengan Supabase Anon Key**
3. **Setup Google Cloud OAuth**
4. **Test authentication flow**

**BLUBLUB siap untuk Google Authentication dengan Supabase!** 🚀

## 📞 Support Links

- **Localhost**: http://localhost:3000/
- **Supabase Dashboard**: https://supabase.com/dashboard/project/slqmvyjdmqpbhljctosm
- **Google Cloud Console**: https://console.cloud.google.com
- **Documentation**: `GOOGLE_AUTH_SETUP_GUIDE.md`
