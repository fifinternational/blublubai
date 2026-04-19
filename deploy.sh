#!/bin/bash

echo "🚀 Deploy BLUBLUB ke Firebase Hosting..."

# Build aplikasi untuk production
echo "📦 Building application..."
npm run build

# Deploy ke Firebase Hosting
echo "🌐 Deploying to Firebase..."
firebase deploy --only hosting --project atlana-25c27

echo "✅ Deploy complete!"
echo "🌍 Live at: https://blublub-ais.web.app"
echo "🔧 Firebase Console: https://console.firebase.google.com/project/blublub-ais/overview"
