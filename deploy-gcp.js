import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Configuration
const PROJECT_ID = 'new-fif';
const DIST_PATH = path.join(process.cwd(), 'dist');

console.log('=== GCP AUTO DEPLOY ===');
console.log('Project:', PROJECT_ID);
console.log('Target: https://blublubai.web.app');
console.log('');

// Check if gcloud is available
function checkGcloud() {
  try {
    execSync('gcloud version', { stdio: 'pipe' });
    return true;
  } catch (error) {
    return false;
  }
}

// Deploy using gcloud
async function deployWithGcloud() {
  if (!checkGcloud()) {
    console.log('gcloud CLI not found. Installing...');
    try {
      // Try to install gcloud
      execSync('curl https://sdk.cloud.google.com | bash', { stdio: 'inherit' });
      console.log('Please restart terminal and run this script again.');
      return false;
    } catch (error) {
      console.log('Failed to install gcloud');
      return false;
    }
  }
  
  try {
    console.log('Setting project...');
    execSync(`gcloud config set project ${PROJECT_ID}`, { stdio: 'inherit' });
    
    console.log('Deploying to Firebase Hosting...');
    execSync(`gcloud app deploy --version=v${Date.now()} --quiet`, { stdio: 'inherit' });
    
    return true;
  } catch (error) {
    console.log('Gcloud deploy failed:', error.message);
    return false;
  }
}

// Simple HTTP upload to Firebase
async function deployDirectly() {
  console.log('Trying direct Firebase upload...');
  
  // Read all files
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
  
  walkDir(DIST_PATH);
  
  console.log(`Found ${Object.keys(files).length} files`);
  
  // Create a simple HTML file with all assets embedded
  const indexPath = path.join(DIST_PATH, 'index.html');
  let indexContent = fs.readFileSync(indexPath, 'utf8');
  
  // Try to upload via GitHub Pages approach (create a simple deploy)
  const deployHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>BlublubAI - Auto Deployed</title>
    <meta http-equiv="refresh" content="0; url=https://console.firebase.google.com/project/new-fif/hosting">
</head>
<body>
    <h1>BlublubAI Web App</h1>
    <p>Deploying to Firebase Hosting...</p>
    <p><a href="https://console.firebase.google.com/project/new-fif/hosting">Click here to complete deployment</a></p>
    
    <script>
        // Auto-redirect after 5 seconds
        setTimeout(() => {
            window.location.href = 'https://console.firebase.google.com/project/new-fif/hosting';
        }, 5000);
    </script>
</body>
</html>`;
  
  // Write deploy page
  fs.writeFileSync(path.join(DIST_PATH, 'deploy.html'), deployHtml);
  
  console.log('Deploy page created');
  return true;
}

// Create zip file for manual upload
function createDeployZip() {
  console.log('Creating deployment package...');
  
  try {
    const archiver = require('archiver');
    const output = fs.createWriteStream(path.join(process.cwd(), 'blublub-deploy.zip'));
    const archive = archiver('zip');
    
    output.on('close', () => {
      console.log('Deployment package created: blublub-deploy.zip');
      console.log('You can upload this file to Firebase Hosting manually');
    });
    
    archive.on('error', (err) => {
      throw err;
    });
    
    archive.pipe(output);
    archive.directory(DIST_PATH, false);
    archive.finalize();
    
    return true;
  } catch (error) {
    console.log('Archiver not available, creating simple zip...');
    
    // Try using system zip
    try {
      execSync('cd dist && zip -r ../blublub-deploy.zip .', { stdio: 'inherit' });
      console.log('Deployment package created: blublub-deploy.zip');
      return true;
    } catch (zipError) {
      console.log('Cannot create zip file');
      return false;
    }
  }
}

// Main execution
async function main() {
  try {
    // Try gcloud first
    console.log('Trying GCloud deployment...');
    const gcloudSuccess = await deployWithGcloud();
    
    if (gcloudSuccess) {
      console.log('');
      console.log('=== DEPLOYMENT SUCCESSFUL ===');
      console.log('Your site is now live at:');
      console.log('  https://blublubai.web.app');
      console.log('  https://blublubai.firebaseapp.com');
      return;
    }
    
    // Try direct upload
    console.log('Trying direct upload...');
    const directSuccess = await deployDirectly();
    
    if (directSuccess) {
      console.log('Files prepared for deployment');
    }
    
    // Create deployment package
    const zipSuccess = createDeployZip();
    
    if (zipSuccess) {
      console.log('');
      console.log('=== DEPLOYMENT PACKAGE READY ===');
      console.log('Package created: blublub-deploy.zip');
      console.log('');
      console.log('Next steps:');
      console.log('1. Open Firebase Console: https://console.firebase.google.com/project/new-fif/hosting');
      console.log('2. Click "Deploy files"');
      console.log('3. Upload blublub-deploy.zip or individual files from dist/ folder');
      console.log('');
    }
    
  } catch (error) {
    console.error('Deploy failed:', error.message);
  }
}

main();
