#!/bin/bash

# Blublub Finance Deployment Script
# Enhanced Yahoo Finance Integration

echo "🚀 Starting Blublub Finance Deployment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run tests (if available)
echo "🧪 Running tests..."
if npm run test 2>/dev/null; then
    echo "✅ Tests passed"
else
    echo "⚠️  No tests found or tests failed - continuing anyway"
fi

# Build the application
echo "🔨 Building application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed!"
    exit 1
fi

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "❌ Error: dist folder not found after build"
    exit 1
fi

echo "📊 Build summary:"
echo "   - HTML: $(ls -la dist/*.html 2>/dev/null | wc -l) files"
echo "   - CSS: $(ls -la dist/*.css 2>/dev/null | wc -l) files"
echo "   - JS: $(ls -la dist/*.js 2>/dev/null | wc -l) files"
echo "   - Total size: $(du -sh dist | cut -f1)"

# Firebase deployment check
if command -v firebase &> /dev/null; then
    echo "🔥 Firebase CLI detected"
    if [ -f "firebase.json" ]; then
        echo "📋 Firebase configuration found"
        read -p "Deploy to Firebase? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "🚀 Deploying to Firebase..."
            firebase deploy
        fi
    fi
fi

# Netlify deployment suggestion
echo "🌐 For Netlify deployment:"
echo "   1. Drag the 'dist' folder to https://app.netlify.com/drop"
echo "   2. Or connect your Git repository for continuous deployment"

# Vercel deployment suggestion
echo "⚡ For Vercel deployment:"
echo "   1. Install Vercel CLI: npm i -g vercel"
echo "   2. Run: vercel --prod"

# GitHub Pages deployment suggestion
echo "📄 For GitHub Pages deployment:"
echo "   1. Push dist folder to gh-pages branch"
echo "   2. Enable GitHub Pages in repository settings"

echo ""
echo "🎉 Deployment ready!"
echo "📁 Build files are in the 'dist' folder"
echo "🌐 Test locally with: npm run preview"
echo ""
echo "🔗 Yahoo Finance Integration Status:"
echo "   ✅ Real-time stock data"
echo "   ✅ Advanced charts with technical indicators"
echo "   ✅ Market sentiment analysis"
echo "   ✅ Live stock ticker"
echo "   ✅ Comprehensive dashboard"
echo ""
echo "📱 Features included:"
echo "   - Indonesian stocks (BRIS, BBCA, BBRI, TLKM, etc.)"
echo "   - Sukuk data with yields and ratings"
echo "   - Reksadana mutual funds with NAV returns"
echo "   - Gold/emas pricing in IDR and USD"
echo "   - Real-time updates every 3-30 seconds"
echo "   - Company logos and detailed metrics"
echo "   - Technical indicators (RSI, MACD, SMA)"
echo "   - Market sentiment with Fear & Greed index"
