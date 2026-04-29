# Blublub Finance - Deployment Guide

## 🎯 Overview
Blublub Finance is a comprehensive Indonesian investment platform with enhanced Yahoo Finance integration, featuring real-time data, advanced charts, and market sentiment analysis.

## 🚀 Quick Deployment

### Option 1: Netlify (Recommended)
1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Visit https://app.netlify.com/drop
   - Drag the `dist` folder into the deployment area
   - Your site will be live instantly!

### Option 2: Vercel
1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

### Option 3: GitHub Pages
1. **Build and deploy to gh-pages:**
   ```bash
   npm run build
   npm install -g gh-pages
   gh-pages -d dist
   ```

2. **Enable GitHub Pages:**
   - Go to your repository settings
   - Enable GitHub Pages from the gh-pages branch

### Option 4: Firebase Hosting
1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Deploy:**
   ```bash
   firebase deploy
   ```

## 🔧 Build Requirements

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git (for version control)

### Build Commands
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview build locally
npm run preview

# Run development server
npm run dev
```

## 📁 Build Output

After running `npm run build`, you'll get:
```
dist/
├── index.html          (5.6 kB)
├── assets/
│   ├── index-*.css     (82 kB)
│   └── index-*.js      (600 kB)
```

## 🌐 Environment Configuration

### Environment Variables
Create a `.env.production` file:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Firebase Configuration
Update `firebase.json` if needed:
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ]
  }
}
```

## 🔥 Yahoo Finance Integration Features

### Real-Time Data
- **Update Frequency:** 3-30 seconds
- **Data Sources:** Yahoo Finance API
- **Coverage:** Indonesian stocks, sukuk, reksadana, gold
- **Fallback:** Mock data for offline functionality

### Supported Instruments
- **Stocks:** BRIS.JK, BBCA.JK, BBRI.JK, TLKM.JK, BTPS.JK, GOTO.JK, INDF.JK, ICBP.JK
- **Sukuk:** Government and corporate Islamic bonds
- **Reksadana:** Shariah mutual funds with NAV returns
- **Gold:** Emas Antam (IDR) and international spot prices

### Technical Features
- **Charts:** Interactive with RSI, MACD, SMA indicators
- **Sentiment:** Fear & Greed Index analysis
- **Ticker:** Live streaming with company logos
- **Dashboard:** Comprehensive overview with multiple views

## 📊 Performance Metrics

### Bundle Size
- **Total:** ~687 kB (gzipped: ~193 kB)
- **HTML:** 5.6 kB
- **CSS:** 82 kB
- **JavaScript:** 600 kB

### Optimization Features
- Smart caching for API calls
- Page visibility detection
- Automatic retry logic
- Batch processing for multiple symbols

## 🔒 Security Considerations

### API Keys
- Store API keys in environment variables
- Never commit `.env` files to version control
- Use read-only API keys where possible

### CORS Configuration
The application uses Yahoo Finance public APIs with proper CORS handling.

## 🚨 Troubleshooting

### Common Issues

#### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

#### API Connection Issues
- Check network connectivity
- Verify API endpoints are accessible
- Monitor browser console for errors

#### Performance Issues
- Enable data caching
- Reduce update intervals
- Optimize symbol subscriptions

### Error Messages
- **"Cannot resolve entry module"**: Check vite.config.ts root configuration
- **"API timeout"**: Network connectivity issues
- **"Missing data"**: Fallback to mock data automatically

## 📱 Mobile Optimization

The application is fully responsive and optimized for:
- **Desktop:** Full dashboard experience
- **Tablet:** Optimized chart viewing
- **Mobile:** Simplified ticker and overview

## 🔄 Continuous Deployment

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Netlify
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: --dir=dist --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 📞 Support

### Deployment Help
- Check the build logs for specific errors
- Verify all dependencies are installed
- Ensure environment variables are set correctly

### Feature Requests
The application includes comprehensive Yahoo Finance integration with:
- Real-time stock data streaming
- Advanced technical analysis
- Market sentiment indicators
- Professional dashboard interface

## 🎉 Deployment Success!

Once deployed, your Blublub Finance application will provide:
- **Real-time market data** for Indonesian investments
- **Advanced charting** with technical indicators  
- **Market sentiment analysis** with AI insights
- **Professional interface** optimized for all devices

Your application is now ready for production use with enterprise-grade Yahoo Finance integration!
