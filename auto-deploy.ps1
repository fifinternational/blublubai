# Auto Deploy Script for blublubai.com
Write-Host "🚀 AUTO DEPLOY BLUBLUBAI.COM" -ForegroundColor Green

# Step 1: Build aplikasi
Write-Host "📦 Building application..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

# Step 2: Login ke Firebase (jika perlu)
Write-Host "🔐 Checking Firebase login..." -ForegroundColor Yellow
try {
    firebase projects:list | Out-Null
} catch {
    Write-Host "🔑 Login ke Firebase..." -ForegroundColor Yellow
    firebase login
}

# Step 3: Deploy ke Firebase
Write-Host "🌐 Deploying to Firebase..." -ForegroundColor Yellow
try {
    firebase deploy --only hosting --project atlana-25c27
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Deploy successful!" -ForegroundColor Green
        Write-Host "🌍 Website live at: https://atlana-25c27.web.app" -ForegroundColor Cyan
        Write-Host "🎯 Next: Connect blublubai.com domain" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Deploy failed!" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Deploy error: $_" -ForegroundColor Red
    Write-Host "🔄 Trying alternative deployment..." -ForegroundColor Yellow
    
    # Alternative: Manual upload instructions
    Write-Host "📋 Manual deployment required:" -ForegroundColor Cyan
    Write-Host "1. Open: https://console.firebase.google.com/" -ForegroundColor White
    Write-Host "2. Select project: Atlana" -ForegroundColor White
    Write-Host "3. Go to Hosting → Deploy files" -ForegroundColor White
    Write-Host "4. Upload all files from dist/ folder" -ForegroundColor White
}

Write-Host "🎉 Deployment process completed!" -ForegroundColor Green
