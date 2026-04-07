@echo off
echo 🚀 Deploy BLUBLUB ke Firebase Hosting...

REM Build aplikasi untuk production
echo 📦 Building application...
call npm run build

REM Deploy ke Firebase Hosting
echo 🌐 Deploying to Firebase...
call firebase deploy --only hosting --project blublub-ais

echo ✅ Deploy complete!
echo 🌍 Live at: https://blublub-ais.web.app
echo 🔧 Firebase Console: https://console.firebase.google.com/project/blublub-ais/overview
pause
