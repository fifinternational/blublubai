# PowerShell script untuk direct upload ke Firebase Hosting
Write-Host "Starting direct upload to blub-ai.web.app..." -ForegroundColor Green

# Path ke dist folder
$distPath = ".\dist"

# Cek apakah folder dist ada
if (-not (Test-Path $distPath)) {
    Write-Host "ERROR: dist folder not found!" -ForegroundColor Red
    exit 1
}

# Get all files
$files = Get-ChildItem -Path $distPath -Recurse -File
Write-Host "Found $($files.Count) files to upload:" -ForegroundColor Yellow

foreach ($file in $files) {
    $relativePath = $file.FullName.Replace((Get-Location).Path + "\dist\", "").Replace("\", "/")
    Write-Host "  - $relativePath ($($file.Length) bytes)" -ForegroundColor Cyan
}

# Try to use Firebase CLI one more time with different parameters
Write-Host "`nTrying Firebase CLI with different approach..." -ForegroundColor Magenta

try {
    # Set environment variable to avoid path issues
    $env:FIREBASE_DEPLOY_AGENT = "powershell-direct"
    
    # Try deploying with specific configuration
    $result = & npx firebase-tools@latest deploy --only hosting --project aiblub-1e87b --non-interactive 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "SUCCESS: Upload completed!" -ForegroundColor Green
        Write-Host "Check: https://blub-ai.web.app" -ForegroundColor Green
        exit 0
    } else {
        Write-Host "Firebase CLI failed: $result" -ForegroundColor Yellow
    }
} catch {
    Write-Host "Firebase CLI error: $($_.Exception.Message)" -ForegroundColor Yellow
}

# If CLI fails, create a simple drag-and-drop solution
Write-Host "`nCreating drag-and-drop upload solution..." -ForegroundColor Magenta

# Create a temporary HTML file for upload
$htmlContent = @"
<!DOCTYPE html>
<html>
<head>
    <title>Upload to blub-ai.web.app</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; background: #f0f0f0; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; }
        .drop-zone { border: 3px dashed #007bff; padding: 40px; text-align: center; margin: 20px 0; border-radius: 10px; }
        .drop-zone:hover { background: #f8f9fa; }
        .file-list { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
        button { background: #007bff; color: white; padding: 15px 30px; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
        button:hover { background: #0056b3; }
        .success { color: #28a745; font-weight: bold; }
        .error { color: #dc3545; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Upload Files to blub-ai.web.app</h1>
        
        <div class="drop-zone" id="dropZone">
            <h2>Drag & Drop Files Here</h2>
            <p>Or click to select files from dist folder</p>
            <input type="file" id="fileInput" multiple style="display: none;">
        </div>
        
        <div class="file-list">
            <h3>Files to Upload (15 total):</h3>
            <ul>
                <li>index.html (5,642 bytes)</li>
                <li>assets/index-B-9iPe5M.js (798,383 bytes)</li>
                <li>assets/index-D0soHv2I.css (70,839 bytes)</li>
                <li>9Oy66.jpg (238,658 bytes)</li>
                <li>GvgeY.jpg (265,277 bytes)</li>
                <li>OXy3U.jpg (216,250 bytes)</li>
                <li>ZAQWD.jpg (465,510 bytes)</li>
                <li>gI5DP.jpg (518,237 bytes)</li>
                <li>apple-touch-icon.png (185,327 bytes)</li>
                <li>favicon.png (185,327 bytes)</li>
                <li>polar-bear-bubble.png (185,327 bytes)</li>
                <li>google-site-verification.txt (69 bytes)</li>
                <li>google0f2813099871a224.html (54 bytes)</li>
                <li>robots.txt (326 bytes)</li>
                <li>sitemap2.xml (1,291 bytes)</li>
            </ul>
        </div>
        
        <button onclick="openFirebaseConsole()">Open Firebase Console</button>
        <button onclick="openDistFolder()">Open Dist Folder</button>
        
        <div id="status"></div>
    </div>

    <script>
        function openFirebaseConsole() {
            window.open('https://console.firebase.google.com/project/aiblub-1e87b/hosting', '_blank');
        }
        
        function openDistFolder() {
            // This will open the local folder
            alert('Please manually open: C:\\Users\\USER\\OneDrive - Universitas Negeri Malang\\Dokumen\\Zoom\\blublub-aisi\\dist');
        }
        
        const dropZone = document.getElementById('dropZone');
        const fileInput = document.getElementById('fileInput');
        
        dropZone.addEventListener('click', () => fileInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.background = '#e3f2fd';
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.style.background = '#f8f9fa';
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.background = '#f8f9fa';
            handleFiles(e.dataTransfer.files);
        });
        
        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
        
        function handleFiles(files) {
            const status = document.getElementById('status');
            status.innerHTML = '<div class="success">Files selected! Now go to Firebase Console and upload them.</div>';
        }
        
        // Auto-check site status
        setInterval(() => {
            fetch('https://blub-ai.web.app')
                .then(response => {
                    if (response.ok) {
                        document.getElementById('status').innerHTML = 
                            '<div class="success">SITE IS LIVE! <a href="https://blub-ai.web.app" target="_blank">Open blub-ai.web.app</a></div>';
                    }
                })
                .catch(() => {
                    // Site not ready yet
                });
        }, 5000);
    </script>
</body>
</html>
"@

$htmlContent | Out-File -FilePath "upload-helper.html" -Encoding UTF8
Write-Host "Created upload-helper.html - opening..." -ForegroundColor Green
Start-Process "upload-helper.html"

Write-Host "`n=== INSTRUCTIONS ===" -ForegroundColor Magenta
Write-Host "1. Firebase Console should open automatically" -ForegroundColor White
Write-Host "2. Upload helper page opened for reference" -ForegroundColor White
Write-Host "3. Select ALL files from dist folder and upload" -ForegroundColor White
Write-Host "4. After upload: https://blub-ai.web.app" -ForegroundColor Green

# Open Firebase Console
Start-Process "https://console.firebase.google.com/project/aiblub-1e87b/hosting"

# Open dist folder
Start-Process "dist"
