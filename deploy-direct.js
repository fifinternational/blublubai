import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Configuration
const PROJECT_ID = 'new-fif';
const SITE_ID = 'new-fif';
const DIST_PATH = path.join(process.cwd(), 'dist');

console.log('🚀 DEPLOYING BLUBLUBAI TO FIREBASE HOSTING');
console.log('🎯 Target: https://blublubai.web.app');

// Get Firebase token
function getFirebaseToken() {
  try {
    // Try to get existing token
    const token = execSync('npx firebase login:ci', { encoding: 'utf8' }).trim();
    return token;
  } catch (error) {
    console.log('❌ Cannot get Firebase token automatically');
    console.log('📋 Manual deployment required');
    return null;
  }
}

// Read all files and create deployment
async function createDeployment() {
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
        files[itemRelativePath] = {
          content: content.toString('base64')
        };
      }
    }
  }
  
  walkDir(DIST_PATH);
  
  console.log(`📦 Found ${Object.keys(files).length} files to deploy`);
  
  const deployment = {
    config: {
      rewrites: [
        {
          source: '**',
          destination: '/index.html'
        }
      ]
    },
    files: files
  };
  
  return deployment;
}

// Deploy using curl (more reliable than fetch in Node.js)
async function deployWithCurl(deployment) {
  const deployData = JSON.stringify(deployment);
  const tempFile = path.join(process.cwd(), 'deploy-data.json');
  
  // Write deployment data to temp file
  fs.writeFileSync(tempFile, deployData);
  
  console.log('🌐 Creating deployment via REST API...');
  
  try {
    // Get auth token
    const token = getFirebaseToken();
    if (!token) {
      throw new Error('No auth token available');
    }
    
    // Use curl to deploy
    const curlCommand = `curl -X POST "https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT_ID}/sites/${SITE_ID}/versions" \\
      -H "Authorization: Bearer ${token}" \\
      -H "Content-Type: application/json" \\
      -d @${tempFile}`;
    
    console.log('🔄 Executing deployment...');
    const result = execSync(curlCommand, { encoding: 'utf8' });
    
    console.log('✅ Deployment created successfully!');
    console.log('📊 Response:', result);
    
    // Clean up
    fs.unlinkSync(tempFile);
    
    return JSON.parse(result);
  } catch (error) {
    console.log('❌ API deployment failed:', error.message);
    
    // Clean up
    if (fs.existsSync(tempFile)) {
      fs.unlinkSync(tempFile);
    }
    
    return null;
  }
}

// Manual deployment instructions
function showManualInstructions() {
  console.log('\n📋 MANUAL DEPLOYMENT INSTRUCTIONS');
  console.log('=====================================');
  console.log('');
  console.log('🔥 Step 1: Open Firebase Console');
  console.log('   https://console.firebase.google.com/project/new-fif/hosting');
  console.log('');
  console.log('📤 Step 2: Upload Files');
  console.log('   1. Click "Deploy files" or "Upload files"');
  console.log('   2. Select all files from the dist/ folder');
  console.log('   3. Click "Deploy"');
  console.log('');
  console.log('📁 Files to upload:');
  
  const files = [];
  function walkDir(dir, relativePath = '') {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const itemRelativePath = path.join(relativePath, item).replace(/\\/g, '/');
      
      if (fs.statSync(fullPath).isDirectory()) {
        walkDir(fullPath, itemRelativePath);
      } else {
        files.push(`dist/${itemRelativePath}`);
      }
    }
  }
  
  walkDir(DIST_PATH);
  files.forEach(file => console.log(`   - ${file}`));
  
  console.log('');
  console.log('⏳ Step 3: Wait 2-5 minutes');
  console.log('');
  console.log('🎯 Step 4: Verify deployment');
  console.log('   https://blublubai.web.app');
  console.log('   https://blublubai.firebaseapp.com');
  console.log('');
}

// Main execution
async function main() {
  try {
    // Create deployment
    const deployment = await createDeployment();
    
    // Try API deployment
    const result = await deployWithCurl(deployment);
    
    if (result) {
      console.log('\n🎉 DEPLOYMENT SUCCESSFUL!');
      console.log('🌍 Your site is now live at:');
      console.log('   https://blublubai.web.app');
      console.log('   https://blublubai.firebaseapp.com');
    } else {
      showManualInstructions();
    }
  } catch (error) {
    console.error('❌ Deployment failed:', error.message);
    showManualInstructions();
  }
}

main();
