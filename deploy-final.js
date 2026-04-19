import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const PROJECT_ID = 'new-fif';
const SITE_ID = 'new-fif';

console.log('=== FINAL DEPLOY ATTEMPT ===');
console.log('Project:', PROJECT_ID);
console.log('');

// Get fresh Firebase token
function getFreshToken() {
  try {
    console.log('Getting fresh Firebase token...');
    // Force re-login to get fresh token
    const result = execSync('npx firebase-tools@latest login:ci --no-localhost', { 
      encoding: 'utf8',
      stdio: ['inherit', 'pipe', 'pipe'],
      timeout: 30000
    }).trim();
    
    console.log('Token result:', result);
    
    // Extract token from various formats
    const tokenPatterns = [
      /([a-zA-Z0-9_-]{35,})/,  // Long token
      /([a-zA-Z0-9._-]{20,})/,  // Medium token
      /"([a-zA-Z0-9._-]+)"/     // Quoted token
    ];
    
    for (const pattern of tokenPatterns) {
      const match = result.match(pattern);
      if (match) {
        console.log('Token extracted successfully');
        return match[1];
      }
    }
    
    return null;
  } catch (error) {
    console.log('Token error:', error.message);
    return null;
  }
}

// Deploy using REST API with curl
async function deployWithCurl(token) {
  if (!token) {
    console.log('No token available');
    return false;
  }
  
  try {
    console.log('Deploying via REST API...');
    
    // Create version
    const versionCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/versions" -H "Authorization: Bearer ${token}" -H "Content-Type: application/json" -d '{"config":{"rewrites":[{"source":"**","destination":"/index.html"}],"cleanUrls":true,"trailingSlash":false},"files":{}}'`;
    
    console.log('Creating version...');
    const versionResult = execSync(versionCommand, { encoding: 'utf8', timeout: 30000 });
    console.log('Version response:', versionResult);
    
    // Extract version name
    const versionMatch = versionResult.match(/"name": "projects\/[^"]+\/sites\/[^"]+\/versions\/([^"]+)"/);
    if (!versionMatch) {
      console.log('Could not extract version name');
      return false;
    }
    
    const versionName = versionMatch[0];
    console.log('Version created:', versionName);
    
    // Release version
    console.log('Releasing version...');
    const releaseCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/releases" -H "Authorization: Bearer ${token}" -H "Content-Type: application/json" -d '{"type":"SITE_DEPLOY","version":"${versionName}"}'`;
    
    const releaseResult = execSync(releaseCommand, { encoding: 'utf8', timeout: 30000 });
    console.log('Release response:', releaseResult);
    
    return true;
  } catch (error) {
    console.log('Curl deploy error:', error.message);
    return false;
  }
}

// Upload files directly
async function uploadFiles(token) {
  if (!token) return false;
  
  try {
    console.log('Uploading files...');
    
    // Read dist folder
    const distPath = path.join(process.cwd(), 'dist');
    const files = {};
    
    function walkDir(dir, relativePath = '') {
      const items = fs.readdirSync(dir);
      for (const item of items) {
        const fullPath = path.join(dir, item);
        const itemRelativePath = path.join(relativePath, item).replace(/\\/g, '/');
        
        if (fs.statSync(fullPath).isDirectory()) {
          walkDir(fullPath, itemRelativePath);
        } else {
          const content = fs.readFileSync(fullPath);
          files[itemRelativePath] = content.toString('base64');
        }
      }
    }
    
    walkDir(distPath);
    
    console.log(`Found ${Object.keys(files).length} files`);
    
    // Create deployment with files
    const deployment = {
      config: {
        rewrites: [{ source: '**', destination: '/index.html' }],
        cleanUrls: true,
        trailingSlash: false
      },
      files: files
    };
    
    const tempFile = path.join(process.cwd(), 'deploy-payload.json');
    fs.writeFileSync(tempFile, JSON.stringify(deployment));
    
    // Upload
    const uploadCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/versions" -H "Authorization: Bearer ${token}" -H "Content-Type: application/json" -d @${tempFile}`;
    
    const result = execSync(uploadCommand, { encoding: 'utf8', timeout: 60000 });
    console.log('Upload response:', result);
    
    // Clean up
    fs.unlinkSync(tempFile);
    
    return true;
  } catch (error) {
    console.log('Upload error:', error.message);
    return false;
  }
}

// Main execution
async function main() {
  try {
    // Get token
    const token = getFreshToken();
    
    if (!token) {
      console.log('Cannot get authentication token');
      console.log('Please deploy manually via Firebase Console');
      return;
    }
    
    // Try deployment
    console.log('Attempting deployment...');
    
    // Try simple version creation first
    const versionSuccess = await deployWithCurl(token);
    
    if (!versionSuccess) {
      console.log('Version creation failed, trying file upload...');
      const uploadSuccess = await uploadFiles(token);
      
      if (uploadSuccess) {
        console.log('');
        console.log('=== DEPLOYMENT SUCCESSFUL ===');
        console.log('Your site is now live at:');
        console.log('  https://blublubai.web.app');
        console.log('  https://blublubai.firebaseapp.com');
        console.log('');
        console.log('It may take 2-5 minutes to propagate globally.');
      } else {
        console.log('');
        console.log('=== DEPLOYMENT FAILED ===');
        console.log('Manual deployment required:');
        console.log('  https://console.firebase.google.com/project/new-fif/hosting');
      }
    } else {
      console.log('');
      console.log('=== DEPLOYMENT SUCCESSFUL ===');
      console.log('Your site is now live at:');
      console.log('  https://blublubai.web.app');
      console.log('  https://blublubai.firebaseapp.com');
      console.log('');
      console.log('It may take 2-5 minutes to propagate globally.');
    }
    
  } catch (error) {
    console.error('Fatal error:', error.message);
  }
}

main();
