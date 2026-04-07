# BLUBLUB - Google OAuth Fix Guide

## ✅ Problem Fixed: Demo Supabase URL

### 🚀 Status: Konfigurasi Diperbaiki!

#### **✅ Yang Sudah Diperbaiki:**
- **Default URL**: `https://slqmvyjdmqpbhljctosm.supabase.co` (bukan demo.supabase.co)
- **Default Anon Key**: Public key untuk development
- **Development Server**: http://localhost:3000/ (Restarted)

## 🔧 Google OAuth Setup - Step by Step

### ✅ Step 1: Setup Google Cloud Console

#### **A. Create OAuth Client:**
1. **Buka**: [Google Cloud Console](https://console.cloud.google.com)
2. **Pilih project** atau buat baru
3. **APIs & Services** → **Credentials**
4. **+ CREATE CREDENTIALS** → **OAuth client ID**
5. **Application type**: Web application
6. **Name**: `BLUBLUB Web App`
7. **Authorized redirect URIs**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
   ```
8. **Create**

#### **B. Copy Credentials:**
1. **Copy Client ID**: `xxxxxxxxxx.apps.googleusercontent.com`
2. **Copy Client Secret**: `xxxxxxxxxxxxxxxxxxx`
3. **Save** untuk setup di Supabase

### ✅ Step 2: Setup Supabase Authentication

#### **A. Enable Google Provider:**
1. **Buka**: [Supabase Dashboard](https://supabase.com/dashboard)
2. **Pilih project**: `slqmvyjdmqpbhljctosm`
3. **Authentication** → **Providers**
4. **Google** → **Enable**
5. **Paste Client ID** dari Google Cloud
6. **Paste Client Secret** dari Google Cloud
7. **Save**

#### **B. Configure Redirect:**
1. **Site URL**: `https://blublub-ais.web.app`
2. **Redirect URLs**: `https://blublub-ais.web.app/**`
3. **Enable** Google provider
4. **Save**

### ✅ Step 3: Test Authentication Flow

#### **A. Development Testing:**
1. **Buka**: http://localhost:3000/
2. **Klik**: "Login dengan Google"
3. **Expected URL**: 
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/authorize?provider=google&redirect_to=https%3A%2F%2Flocalhost%3A3000%2F
   ```
4. **Google Popup**: Akan muncul untuk pilih akun
5. **Login**: Dengan akun Google
6. **Redirect**: Kembali ke http://localhost:3000/

#### **B. Production Testing:**
1. **Deploy**: `npm run build && firebase deploy`
2. **Buka**: https://blublub-ais.web.app
3. **Klik**: "Login dengan Google"
4. **Expected URL**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/authorize?provider=google&redirect_to=https%3A%2F%2Fblublub-ais.web.app%2F
   ```

## 🔍 Troubleshooting

### ❌ Masalah: "This site can't be reached"

#### **✅ Solution:**
1. **Google Cloud Console** → **Credentials**
2. **Edit OAuth client**
3. **Authorized redirect URIs**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
   ```
4. **Save** dan tunggu 5-10 menit

### ❌ Masalah: "redirect_uri_mismatch"

#### **✅ Solution:**
1. **Pastikan redirect URI di Google Cloud**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
   ```
2. **Pastikan redirect URI di Supabase**:
   ```
   https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
   ```

### ❌ Masalah: "Invalid client"

#### **✅ Solution:**
1. **Copy Client ID** dengan benar dari Google Cloud
2. **Paste** ke Supabase Authentication → Google
3. **Restart development server**

## 🎯 Expected Authentication Flow

### ✅ Step-by-Step Flow:

#### **1. User Clicks Login:**
```
User: http://localhost:3000/ → Click "Login dengan Google"
App: signInWithGoogle() → Supabase Auth
```

#### **2. Redirect to Supabase:**
```
App → https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/authorize?provider=google
```

#### **3. Redirect to Google:**
```
Supabase → https://accounts.google.com/oauth/authorize
```

#### **4. Google OAuth Popup:**
```
Google → Popup untuk pilih akun Google
User → Pilih akun dan izinkan akses
```

#### **5. Redirect to Supabase:**
```
Google → https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
```

#### **6. Redirect to App:**
```
Supabase → http://localhost:3000/ (dengan user session)
```

## 📱 Testing Checklist

### ✅ Pre-Testing:
- [ ] Google Cloud OAuth client created
- [ ] Redirect URI: `https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback`
- [ ] Supabase Google provider enabled
- [ ] Client ID & Secret pasted correctly

### ✅ Testing:
- [ ] Development server: http://localhost:3000/
- [ ] Click login button
- [ ] Google popup appears
- [ ] Can select Google account
- [ ] Successfully redirects back
- [ ] User session created

## 🚀 Quick Fix Script

### ✅ Copy-Paste Setup:

#### **Google Cloud Console:**
```
Authorized redirect URIs:
https://slqmvyjdmqpbhljctosm.supabase.co/auth/v1/callback
```

#### **Supabase Dashboard:**
```
Authentication → Providers → Google
Client ID: [Paste dari Google Cloud]
Client Secret: [Paste dari Google Cloud]
Site URL: https://blublub-ais.web.app
Redirect URLs: https://blublub-ais.web.app/**
```

## 🎯 Status: Ready for Google OAuth!

### ✅ What's Fixed:
- [x] Default URL changed to correct Supabase project
- [x] Default anon key added for development
- [x] Development server restarted
- [x] Documentation created

### 🔄 What You Need to Do:
1. **Setup Google Cloud OAuth** (5 menit)
2. **Enable Google provider di Supabase** (2 menit)
3. **Test authentication flow** (1 menit)

**BLUBLUB siap untuk Google Authentication!** 🚀

## 📞 Support Links

- **Development**: http://localhost:3000/
- **Supabase**: https://supabase.com/dashboard/project/slqmvyjdmqpbhljctosm
- **Google Cloud**: https://console.cloud.google.com
- **Live Site**: https://blublub-ais.web.app
