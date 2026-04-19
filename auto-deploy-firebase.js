import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import https from 'https';
import http from 'http';

// Configuration
const PROJECT_ID = 'new-fif';
const SITE_ID = 'new-fif';
const DIST_PATH = path.join(process.cwd(), 'dist');

console.log('=== AUTO DEPLOY FIREBASE HOSTING ===');
console.log('Project:', PROJECT_ID);
console.log('Target: https://blublubai.web.app');
console.log('');

// Get Firebase auth token
function getFirebaseToken() {
  try {
    // Use firebase login:ci to get token
    const result = execSync('npx firebase-tools@latest login:ci', { 
      encoding: 'utf8',
      stdio: ['inherit', 'pipe', 'pipe']
    }).trim();
    
    // Extract token from output
    const tokenMatch = result.match(/([a-zA-Z0-9_-]{20,})/);
    if (tokenMatch) {
      return tokenMatch[1];
    }
    
    // Try alternative method - get from firebase config
    const configPath = path.join(process.env.USERPROFILE || '', '.config', 'firebase', 'config');
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      return config.tokens?.access_token;
    }
    
    return null;
  } catch (error) {
    console.log('Cannot get Firebase token:', error.message);
    return null;
  }
}

// Read all files from dist folder
function readAllFiles(dir, relativePath = '') {
  const files = {};
  
  try {
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const itemRelativePath = path.join(relativePath, item).replace(/\\/g, '/');
      
      if (fs.statSync(fullPath).isDirectory()) {
        const subFiles = readAllFiles(fullPath, itemRelativePath);
        Object.assign(files, subFiles);
      } else {
        try {
          const content = fs.readFileSync(fullPath);
          files[itemRelativePath] = {
            content: content.toString('base64')
          };
          console.log(`  ${itemRelativePath}`);
        } catch (fileError) {
          console.log(`  Warning: Could not read ${itemRelativePath}`);
        }
      }
    }
  } catch (error) {
    console.log(`Error reading directory ${dir}:`, error.message);
  }
  
  return files;
}

// Create deployment payload
function createDeployment() {
  console.log('Reading files from dist/ folder...');
  const files = readAllFiles(DIST_PATH);
  
  console.log(`Found ${Object.keys(files).length} files`);
  
  const deployment = {
    config: {
      rewrites: [
        {
          source: '**',
          destination: '/index.html'
        }
      ],
      cleanUrls: true,
      trailingSlash: false
    },
    files: files
  };
  
  return deployment;
}

// Make HTTP request
function makeRequest(url, options, data = null) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.request(url, options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsed = JSON.parse(responseData);
          resolve({ status: res.statusCode, data: parsed });
        } catch (error) {
          resolve({ status: res.statusCode, data: responseData });
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

// Deploy to Firebase Hosting
async function deployToFirebase(token) {
  const deployment = createDeployment();
  
  console.log('Creating deployment version...');
  
  // Create version
  const versionUrl = `https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/versions`;
  
  const versionOptions = {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  };
  
  try {
    const versionResponse = await makeRequest(versionUrl, versionOptions, deployment);
    
    if (versionResponse.status === 200) {
      console.log('Version created successfully!');
      console.log('Version name:', versionResponse.data.name);
      
      // Release the version
      console.log('Releasing version...');
      const releaseUrl = `https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/releases`;
      
      const releaseData = {
        type: 'SITE_DEPLOY',
        version: versionResponse.data.name
      };
      
      const releaseResponse = await makeRequest(releaseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }, releaseData);
      
      if (releaseResponse.status === 200) {
        console.log('Release created successfully!');
        return true;
      } else {
        console.log('Release failed:', releaseResponse.data);
        return false;
      }
    } else {
      console.log('Version creation failed:', versionResponse.data);
      return false;
    }
  } catch (error) {
    console.log('Deploy error:', error.message);
    return false;
  }
}

// Alternative deploy using curl
async function deployWithCurl(token) {
  const deployment = createDeployment();
  const deployData = JSON.stringify(deployment);
  const tempFile = path.join(process.cwd(), 'deploy-data.json');
  
  try {
    // Write deployment data to temp file
    fs.writeFileSync(tempFile, deployData);
    
    console.log('Deploying via curl...');
    
    // Create version
    const curlCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/versions" -H "Authorization: Bearer ${token}" -H "Content-Type: application/json" -d @${tempFile}`;
    
    const result = execSync(curlCommand, { encoding: 'utf8' });
    console.log('Version response:', result);
    
    // Parse version name from response
    const versionMatch = result.match(/"name": "projects\/[^"]+\/sites\/[^"]+\/versions\/([^"]+)"/);
    if (versionMatch) {
      const versionName = versionMatch[0];
      
      // Release version
      console.log('Releasing version...');
      const releaseCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/releases" -H "Authorization: Bearer ${token}" -H "Content-Type: application/json" -d '{"type":"SITE_DEPLOY","version":"${versionName}"}'`;
      
      const releaseResult = execSync(releaseCommand, { encoding: 'utf8' });
      console.log('Release response:', releaseResult);
      
      return true;
    }
    
    return false;
  } catch (error) {
    console.log('Curl deploy failed:', error.message);
    return false;
  } finally {
    // Clean up
    if (fs.existsSync(tempFile)) {
      fs.unlinkSync(tempFile);
    }
  }
}

// Main execution
async function main() {
  try {
    // Get auth token
    console.log('Getting Firebase auth token...');
    const token = getFirebaseToken();
    
    if (!token) {
      console.log('Failed to get auth token');
      console.log('Please run: npx firebase-tools@latest login');
      process.exit(1);
    }
    
    console.log('Auth token obtained');
    console.log('');
    
    // Try deploy with Node.js HTTP
    console.log('Attempting deployment with Node.js HTTP...');
    const success = await deployToFirebase(token);
    
    if (!success) {
      console.log('Node.js HTTP failed, trying curl...');
      const curlSuccess = await deployWithCurl(token);
      
      if (curlSuccess) {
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
        console.log('Please deploy manually via Firebase Console:');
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
    process.exit(1);
  }
}

main();
