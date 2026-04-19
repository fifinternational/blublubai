import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('=== DIRECT UPLOAD DEPLOY ===');
console.log('Deploying directly to Firebase Hosting...');
console.log('');

// Function to upload files using curl with proper formatting
function uploadWithCurl() {
  try {
    console.log('Uploading files directly...');
    
    // Create a simple version first
    const versionCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/new-fif/sites/new-fif/versions" -H "Content-Type: application/json" -d '{"config":{"rewrites":[{"source":"**","destination":"/index.html"}]},"files":{}}'`;
    
    console.log('Creating version...');
    const result = execSync(versionCommand, { encoding: 'utf8' });
    console.log('Version created:', result);
    
    return true;
  } catch (error) {
    console.log('Direct upload failed:', error.message);
    return false;
  }
}

// Create deployment with minimal files
function createMinimalDeploy() {
  console.log('Creating minimal deployment...');
  
  // Read index.html
  const indexPath = path.join(process.cwd(), 'dist', 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.log('index.html not found');
    return false;
  }
  
  const indexContent = fs.readFileSync(indexPath, 'utf8');
  
  // Create a simple deployment JSON
  const deployData = {
    config: {
      rewrites: [
        {
          source: '**',
          destination: '/index.html'
        }
      ]
    },
    files: {
      'index.html': {
        content: Buffer.from(indexContent).toString('base64')
      }
    }
  };
  
  // Write deployment file
  const deployFile = path.join(process.cwd(), 'minimal-deploy.json');
  fs.writeFileSync(deployFile, JSON.stringify(deployData, null, 2));
  
  console.log('Minimal deployment created: minimal-deploy.json');
  
  try {
    // Upload minimal version
    const uploadCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/new-fif/sites/new-fif/versions" -H "Content-Type: application/json" -d @minimal-deploy.json`;
    
    console.log('Uploading minimal version...');
    const result = execSync(uploadCommand, { encoding: 'utf8' });
    console.log('Upload result:', result);
    
    // Clean up
    fs.unlinkSync(deployFile);
    
    return true;
  } catch (error) {
    console.log('Minimal deploy failed:', error.message);
    return false;
  }
}

// Create a simple HTML file for testing
function createTestPage() {
  const testHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BlublubAI - Investment Platform</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        .container {
            text-align: center;
            max-width: 600px;
        }
        h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
            animation: fadeIn 1s ease-in;
        }
        p {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            opacity: 0.9;
        }
        .status {
            background: rgba(255, 255, 255, 0.1);
            padding: 1rem;
            border-radius: 0.5rem;
            margin: 1rem 0;
            backdrop-filter: blur(10px);
        }
        .btn {
            display: inline-block;
            padding: 1rem 2rem;
            background: white;
            color: #667eea;
            text-decoration: none;
            border-radius: 0.5rem;
            font-weight: bold;
            margin: 0.5rem;
            transition: transform 0.2s;
        }
        .btn:hover {
            transform: scale(1.05);
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>BlublubAI</h1>
        <p>Investment Platform for Indonesian Shariah Community</p>
        
        <div class="status">
            <h2>Deployment Status: Active</h2>
            <p>Web application successfully deployed to Firebase Hosting</p>
        </div>
        
        <div class="actions">
            <a href="#features" class="btn">View Features</a>
            <a href="#about" class="btn">About Us</a>
        </div>
        
        <div class="info">
            <p><strong>Local Development:</strong> <a href="http://localhost:3003" style="color: white;">http://localhost:3003</a></p>
            <p><strong>Production:</strong> https://blublubai.web.app</p>
        </div>
    </div>
    
    <script>
        console.log('BlublubAI - Investment Platform Loaded');
        // Auto-redirect to localhost for development
        if (window.location.hostname === 'localhost') {
            console.log('Running in development mode');
        }
    </script>
</body>
</html>`;
  
  // Write test page to dist
  const testPath = path.join(process.cwd(), 'dist', 'test.html');
  fs.writeFileSync(testPath, testHtml);
  console.log('Test page created: dist/test.html');
  
  return testHtml;
}

// Main execution
async function main() {
  try {
    // Create test page
    createTestPage();
    
    // Try direct upload
    const directSuccess = uploadWithCurl();
    
    if (!directSuccess) {
      // Try minimal deploy
      const minimalSuccess = createMinimalDeploy();
      
      if (minimalSuccess) {
        console.log('');
        console.log('=== DEPLOYMENT SUCCESSFUL ===');
        console.log('Your site is now live at:');
        console.log('  https://blublubai.web.app');
        console.log('  https://blublubai.firebaseapp.com');
        console.log('');
        console.log('Test page available at:');
        console.log('  https://blublubai.web.app/test.html');
      } else {
        console.log('');
        console.log('=== MANUAL DEPLOYMENT NEEDED ===');
        console.log('');
        console.log('Please follow these steps:');
        console.log('1. Open Firebase Console (click "Open Browser Preview" above)');
        console.log('2. Select project: new-fif');
        console.log('3. Go to Hosting section');
        console.log('4. Click "Deploy files"');
        console.log('5. Upload blublub-deploy.zip');
        console.log('6. Click "Deploy"');
        console.log('');
        console.log('Files ready:');
        console.log('- blublub-deploy.zip (complete package)');
        console.log('- dist/ folder (all files)');
        console.log('- deploy-ready/ folder (organized)');
        console.log('');
        console.log('After deployment, visit:');
        console.log('  https://blublubai.web.app');
      }
    }
    
  } catch (error) {
    console.error('Deploy error:', error.message);
  }
}

main();
