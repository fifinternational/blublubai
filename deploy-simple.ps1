# PowerShell deployment script for Firebase Hosting
Write-Host "=== DEPLOY BLUBLUBAI ==="

# Build aplikasi untuk production
Write-Host "Building application..."
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!"
    exit 1
}

# Create deployment package
Write-Host "Creating deployment package..."
if (Test-Path "blublub-deploy.zip") {
    Remove-Item "blublub-deploy.zip"
}

Compress-Archive -Path "dist\*" -DestinationPath "blublub-deploy.zip"
Write-Host "Package created: blublub-deploy.zip"

# Try Firebase deploy
Write-Host "Attempting Firebase deploy..."
try {
    firebase deploy --only hosting --project new-fif
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Deploy complete!"
        Write-Host "Live at: https://blublubai.web.app"
        Write-Host "Firebase Console: https://console.firebase.google.com/project/new-fif/overview"
        exit 0
    }
} catch {
    Write-Host "Firebase deploy failed"
}

# Manual deployment instructions
Write-Host ""
Write-Host "=== MANUAL DEPLOYMENT REQUIRED ==="
Write-Host "1. Open Firebase Console:"
Write-Host "   https://console.firebase.google.com/project/new-fif/hosting"
Write-Host ""
Write-Host "2. Click 'Deploy files' or 'Upload files'"
Write-Host "3. Upload blublub-deploy.zip OR individual files from dist/ folder"
Write-Host ""
Write-Host "Files ready in dist/ folder:"
Get-ChildItem "dist" -Recurse | ForEach-Object { Write-Host "   dist\$($_.FullName.Replace((Get-Location).Path + '\dist\', ''))" }
Write-Host ""
Write-Host "After deployment, your site will be available at:"
Write-Host "   https://blublubai.web.app"
Write-Host "   https://blublubai.firebaseapp.com"
