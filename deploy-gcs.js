import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Configuration
const projectId = 'new-fif';
const siteId = 'blublubai';
const distPath = path.join(process.cwd(), 'dist');

// Get Firebase auth token
async function getAuthToken() {
  try {
    const token = execSync('gcloud auth print-access-token', { encoding: 'utf8' }).trim();
    return token;
  } catch (error) {
    console.log('❌ Please install gcloud CLI first:');
    console.log('1. Download: https://cloud.google.com/sdk/docs/install');
    console.log('2. Run: gcloud auth login');
    console.log('3. Run: gcloud config set project new-fif');
    return null;
  }
}

// Upload file to Firebase Hosting
async function uploadFile(token, filePath, relativePath) {
  const url = `https://firebasehosting.googleapis.com/v1beta1/projects/${projectId}/sites/${siteId}/versions`;
  
  const fileContent = fs.readFileSync(filePath);
  const base64Content = fileContent.toString('base64');
  
  const manifest = {
    files: {
      [relativePath]: {
        content: base64Content
      }
    }
  };
  
  const deployBody = {
    config: {
      rewrites: [
        {
          source: '**',
          destination: '/index.html'
        }
      ]
    },
    files: manifest.files
  };
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(deployBody)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log(`✅ Uploaded ${relativePath}`);
    return result;
  } catch (error) {
    console.error(`❌ Failed to upload ${relativePath}:`, error.message);
    throw error;
  }
}

// Main deployment function
async function deploy() {
  console.log('🚀 DEPLOYING BLUBLUBAI TO FIREBASE HOSTING');
  
  // Get auth token
  const token = await getAuthToken();
  if (!token) {
    console.log('\n📋 ALTERNATIVE: MANUAL DEPLOYMENT');
    console.log('1. Go to: https://console.firebase.google.com/project/new-fif/hosting');
    console.log('2. Click "Deploy files"');
    console.log('3. Upload all files from dist/ folder');
    return;
  }
  
  // List all files
  const files = [];
  function walkDir(dir, relativePath = '') {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const itemRelativePath = path.join(relativePath, item).replace(/\\/g, '/');
      
      if (fs.statSync(fullPath).isDirectory()) {
        walkDir(fullPath, itemRelativePath);
      } else {
        files.push({
          path: fullPath,
          relative: itemRelativePath
        });
      }
    }
  }
  
  walkDir(distPath);
  
  console.log(`\n📦 Found ${files.length} files to deploy:`);
  files.forEach(file => {
    console.log(`  - ${file.relative}`);
  });
  
  // Create deployment with all files
  console.log('\n🌐 Creating deployment...');
  const url = `https://firebasehosting.googleapis.com/v1beta1/projects/${projectId}/sites/${siteId}/versions`;
  
  const manifest = {
    files: {}
  };
  
  // Add all files to manifest
  for (const file of files) {
    const fileContent = fs.readFileSync(file.path);
    const base64Content = fileContent.toString('base64');
    manifest.files[file.relative] = {
      content: base64Content
    };
  }
  
  const deployBody = {
    config: {
      rewrites: [
        {
          source: '**',
          destination: '/index.html'
        }
      ]
    },
    files: manifest.files
  };
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(deployBody)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Deployment created:', result.name);
    
    // Wait for deployment to complete
    console.log('⏳ Waiting for deployment to complete...');
    const statusUrl = `https://firebasehosting.googleapis.com/v1beta1/${result.name}`;
    
    let attempts = 0;
    const maxAttempts = 30; // 5 minutes with 10-second intervals
    
    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      attempts++;
      
      const statusResponse = await fetch(statusUrl, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const status = await statusResponse.json();
      console.log(`Status: ${status.status} (${attempts * 10}s)`);
      
      if (status.status === 'READY') {
        console.log('\n🎉 DEPLOYMENT COMPLETE!');
        console.log(`🌍 Live at: https://${siteId}.web.app`);
        console.log(`🌍 Also at: https://${siteId}.firebaseapp.com`);
        break;
      } else if (status.status === 'FAILED') {
        console.log('\n❌ DEPLOYMENT FAILED');
        if (status.error) {
          console.log('Error:', status.error.message);
        }
        break;
      }
    }
    
    if (attempts >= maxAttempts) {
      console.log('\n⏰ DEPLOYMENT TIMEOUT');
      console.log('Check status in Firebase Console');
    }
    
  } catch (error) {
    console.error('\n❌ DEPLOYMENT FAILED:', error.message);
    console.log('\n📋 MANUAL DEPLOYMENT INSTRUCTIONS:');
    console.log('1. Go to: https://console.firebase.google.com/project/new-fif/hosting');
    console.log('2. Click "Deploy files"');
    console.log('3. Upload all files from dist/ folder');
  }
}

deploy().catch(console.error);
