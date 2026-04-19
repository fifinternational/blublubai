# Direct Firebase Deployment Script
Write-Host "🚀 DEPLOYING BLUBLUBAI TO FIREBASE" -ForegroundColor Green
Write-Host "Target: https://blublubai.web.app" -ForegroundColor Cyan

# Configuration
$ProjectId = "new-fif"
$SiteId = "blublubai"
$DistPath = ".\dist"

# Check if dist folder exists
if (-not (Test-Path $DistPath)) {
    Write-Host "❌ Dist folder not found!" -ForegroundColor Red
    exit 1
}

# Get all files
$Files = Get-ChildItem -Path $DistPath -Recurse -File
Write-Host "📦 Found $($Files.Count) files to deploy" -ForegroundColor Yellow

# Try Firebase CLI deployment first
Write-Host "🔥 Attempting Firebase CLI deployment..." -ForegroundColor Yellow
try {
    $Result = firebase deploy --only hosting --project $ProjectId --json
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Firebase CLI deployment successful!" -ForegroundColor Green
        Write-Host "🌍 Live at: https://$SiteId.web.app" -ForegroundColor Cyan
        exit 0
    }
} catch {
    Write-Host "⚠️ Firebase CLI failed, trying alternative method..." -ForegroundColor Yellow
}

# Alternative: Use Node.js with Firebase Admin SDK
Write-Host "🔄 Attempting Node.js deployment..." -ForegroundColor Yellow

# Create deployment script
$NodeScript = @"
const fs = require('fs');
const path = require('path');

// Read all files and create deployment manifest
const distPath = path.join(process.cwd(), 'dist');
const files = {};

function walkDir(dir, relativePath = '') {
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        const itemRelativePath = path.join(relativePath, item).replace(/\\\\/g, '/');
        
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath, itemRelativePath);
        } else {
            const content = fs.readFileSync(fullPath);
            files[itemRelativePath] = content.toString('base64');
        }
    }
}

walkDir(distPath);

console.log('Files prepared:', Object.keys(files).length);

// Write deployment files
fs.writeFileSync('deployment-manifest.json', JSON.stringify({
    version: Date.now(),
    files: files
}, null, 2));

console.log('✅ Deployment manifest created');
"@

# Execute Node.js script
$NodeScript | Out-File -FilePath "temp-deploy.js" -Encoding UTF8
node temp-deploy.js

# Clean up
Remove-Item temp-deploy.js -ErrorAction SilentlyContinue

# Manual deployment instructions
Write-Host ""
Write-Host "📋 MANUAL DEPLOYMENT REQUIRED" -ForegroundColor Yellow
Write-Host "Firebase CLI has issues, please deploy manually:" -ForegroundColor Red
Write-Host ""
Write-Host "1. 🌐 Open: https://console.firebase.google.com/project/$ProjectId/hosting" -ForegroundColor White
Write-Host "2. 📤 Click 'Deploy files' or 'Upload files'" -ForegroundColor White
Write-Host "3. 📁 Upload all files from: $DistPath" -ForegroundColor White
Write-Host "4. ⏳ Wait 2-5 minutes for deployment" -ForegroundColor White
Write-Host ""
Write-Host "Files to upload:" -ForegroundColor Cyan
$Files | ForEach-Object {
    $RelativePath = $_.FullName.Replace((Get-Location).Path, "").Replace("\dist", "").Replace("\", "/").TrimStart("/")
    Write-Host "  - dist$RelativePath" -ForegroundColor Gray
}
Write-Host ""
Write-Host "🎯 After deployment, visit: https://$SiteId.web.app" -ForegroundColor Green
