# Firebase API Deployment Script
Write-Host "🚀 DEPLOY BLUBLUBAI VIA API" -ForegroundColor Green

# Configuration
$projectId = "new-fif"
$siteId = "blublubai"
$distPath = ".\dist"

# Get Firebase auth token
Write-Host "🔐 Getting Firebase auth token..." -ForegroundColor Yellow
try {
    $token = firebase login:ci
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to get token"
    }
    $token = $token.Trim()
    Write-Host "✅ Token obtained" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to get auth token" -ForegroundColor Red
    Write-Host "Please run: firebase login:ci" -ForegroundColor Yellow
    exit 1
}

# Prepare files for upload
Write-Host "📦 Preparing files..." -ForegroundColor Yellow
$files = Get-ChildItem -Path $distPath -Recurse -File
Write-Host "Found $($files.Count) files to upload" -ForegroundColor Cyan

# Create deployment manifest
$manifest = @{
    files = @{}
}

foreach ($file in $files) {
    $relativePath = $file.FullName.Replace((Get-Location).Path, "").Replace("\dist", "").Replace("\", "/").TrimStart("/")
    $content = [Convert]::ToBase64String([IO.File]::ReadAllBytes($file.FullName))
    $manifest.files[$relativePath] = @{
        content = $content
    }
}

# Create deployment
Write-Host "🌐 Creating deployment..." -ForegroundColor Yellow
$deployUrl = "https://firebasehosting.googleapis.com/v1beta1/projects/$projectId/sites/$siteId/versions"
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

$deployBody = @{
    config = @{
        rewrites = @(
            @{
                source = "**"
                destination = "/index.html"
            }
        )
    }
    files = $manifest.files
} | ConvertTo-Json -Depth 10

try {
    $response = Invoke-RestMethod -Uri $deployUrl -Method POST -Headers $headers -Body $deployBody
    Write-Host "✅ Deployment created: $($response.name)" -ForegroundColor Green
    Write-Host "⏳ Waiting for deployment to complete..." -ForegroundColor Yellow
    
    # Check deployment status
    $statusUrl = "https://firebasehosting.googleapis.com/v1beta1/$($response.name)"
    $maxWait = 300 # 5 minutes
    $waited = 0
    
    while ($waited -lt $maxWait) {
        Start-Sleep 10
        $waited += 10
        
        $status = Invoke-RestMethod -Uri $statusUrl -Method GET -Headers $headers
        Write-Host "Status: $($status.status) ($($waited)s)" -ForegroundColor Cyan
        
        if ($status.status -eq "READY") {
            Write-Host "🎉 Deployment complete!" -ForegroundColor Green
            Write-Host "🌍 Live at: https://$siteId.web.app" -ForegroundColor Cyan
            Write-Host "🌍 Also at: https://$siteId.firebaseapp.com" -ForegroundColor Cyan
            break
        } elseif ($status.status -eq "FAILED") {
            Write-Host "❌ Deployment failed: $($status.error.message)" -ForegroundColor Red
            exit 1
        }
    }
    
    if ($waited -ge $maxWait) {
        Write-Host "⏰ Deployment timeout" -ForegroundColor Yellow
        Write-Host "Check status at: https://console.firebase.google.com/project/$projectId/hosting" -ForegroundColor Cyan
    }
    
} catch {
    Write-Host "❌ Deployment failed: $_" -ForegroundColor Red
    exit 1
}

Write-Host "🎉 Process completed!" -ForegroundColor Green
