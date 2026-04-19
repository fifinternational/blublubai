# Deploy script untuk blublubai.com
Write-Host "=== DEPLOY BLUBLUBAI.COM ==="

# Step 1: Login ke Firebase (jika belum)
Write-Host "Step 1: Firebase login..."
firebase login

# Step 2: Inisialisasi hosting untuk site blublubai
Write-Host "Step 2: Initialize Firebase hosting..."
firebase init hosting

# Step 3: Apply target untuk site blublubai
Write-Host "Step 3: Apply hosting target..."
firebase target:apply hosting blublubai-site blublubai

# Step 4: Deploy
Write-Host "Step 4: Deploy to blublubai.com..."
firebase deploy --only hosting:blublubai-site

Write-Host "=== DEPLOY COMPLETE ==="
Write-Host "Website: https://blublubai.com"
