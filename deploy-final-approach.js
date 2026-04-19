import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('=== FINAL DEPLOY APPROACH ===');
console.log('Deploying to https://blublubai.web.app');
console.log('');

// Read and prepare files for manual upload
function prepareDeployFiles() {
  const distPath = path.join(process.cwd(), 'dist');
  const deployPath = path.join(process.cwd(), 'deploy-ready');
  
  // Create deploy-ready folder
  if (!fs.existsSync(deployPath)) {
    fs.mkdirSync(deployPath, { recursive: true });
  }
  
  // Copy all files from dist to deploy-ready
  function copyFiles(src, dest) {
    const items = fs.readdirSync(src);
    
    for (const item of items) {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      
      if (fs.statSync(srcPath).isDirectory()) {
        if (!fs.existsSync(destPath)) {
          fs.mkdirSync(destPath, { recursive: true });
        }
        copyFiles(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
        console.log(`  Copied: ${item}`);
      }
    }
  }
  
  console.log('Preparing deployment files...');
  copyFiles(distPath, deployPath);
  
  // Create deployment instructions
  const instructions = `
# BLUBLUBAI DEPLOYMENT INSTRUCTIONS

## Files to Upload to Firebase Hosting:
${fs.readdirSync(deployPath, { recursive: true }).map(f => `- ${f}`).join('\n')}

## Steps:
1. Go to: https://console.firebase.google.com/project/new-fif/hosting
2. Click "Deploy files" or "Upload files"
3. Select ALL files from the deploy-ready folder
4. Click "Deploy"
5. Wait 2-5 minutes
6. Visit: https://blublubai.web.app

## Alternative: Upload blublub-deploy.zip
If you prefer, upload the zip file instead of individual files.
`;
  
  fs.writeFileSync(path.join(deployPath, 'README.md'), instructions);
  console.log(`Deployment files ready in: ${deployPath}`);
  
  return deployPath;
}

// Create simple HTML with direct Firebase hosting embed
function createFirebaseReadyHTML() {
  const distPath = path.join(process.cwd(), 'dist');
  const indexPath = path.join(distPath, 'index.html');
  
  if (!fs.existsSync(indexPath)) {
    console.log('index.html not found in dist folder');
    return false;
  }
  
  let indexContent = fs.readFileSync(indexPath, 'utf8');
  
  // Add Firebase hosting meta tags
  const firebaseMeta = `
  <!-- Firebase Hosting -->
  <meta name="firebase-hosting-url" content="https://blublubai.web.app">
  <meta name="generator" content="BlublubAI Platform">
`;
  
  // Insert meta tags
  indexContent = indexContent.replace('<head>', '<head>' + firebaseMeta);
  
  // Write back
  fs.writeFileSync(indexPath, indexContent);
  console.log('Firebase hosting meta tags added to index.html');
  
  return true;
}

// Try deployment using different approach
async function tryDeployApproaches() {
  console.log('Trying deployment approaches...');
  
  // Approach 1: Use existing firebase-tools with different flags
  try {
    console.log('Approach 1: Simple firebase deploy...');
    execSync('npx firebase-tools@latest deploy --only hosting --project new-fif --public dist', { 
      stdio: 'inherit',
      timeout: 60000 
    });
    console.log('SUCCESS: Deploy completed!');
    return true;
  } catch (error) {
    console.log('Approach 1 failed:', error.message);
  }
  
  // Approach 2: Use firebase hosting deploy directly
  try {
    console.log('Approach 2: Firebase hosting deploy...');
    execSync('npx firebase-tools@latest hosting deploy --project new-fif', { 
      stdio: 'inherit',
      timeout: 60000 
    });
    console.log('SUCCESS: Hosting deploy completed!');
    return true;
  } catch (error) {
    console.log('Approach 2 failed:', error.message);
  }
  
  // Approach 3: Use local firebase-tools
  try {
    console.log('Approach 3: Local firebase-tools...');
    execSync('./node_modules/.bin/firebase deploy --only hosting --project new-fif', { 
      stdio: 'inherit',
      timeout: 60000 
    });
    console.log('SUCCESS: Local deploy completed!');
    return true;
  } catch (error) {
    console.log('Approach 3 failed:', error.message);
  }
  
  return false;
}

// Create manual deployment guide
function createManualGuide() {
  const guide = `
# BLUBLUBAI MANUAL DEPLOYMENT GUIDE

## QUICK DEPLOY (RECOMMENDED):

1. **Open Firebase Console:**
   https://console.firebase.google.com/project/new-fif/hosting

2. **Click "Deploy files" button**

3. **Upload files:**
   - Option A: Upload "blublub-deploy.zip" (easiest)
   - Option B: Upload all files from "dist/" folder

4. **Click "Deploy"**

5. **Wait 2-5 minutes**

6. **Visit your site:**
   https://blublubai.web.app

## FILES READY:
- blublub-deploy.zip (complete package)
- dist/ folder (individual files)
- deploy-ready/ folder (organized files)

## TROUBLESHOOTING:
- If upload fails, try individual files instead of zip
- Make sure all 15 files are uploaded
- Check Firebase Console for deployment status

## SUPPORT:
Your localhost is running at: http://localhost:3003
Compare with production after deployment.
`;
  
  fs.writeFileSync(path.join(process.cwd(), 'DEPLOYMENT_GUIDE.md'), guide);
  console.log('Deployment guide created: DEPLOYMENT_GUIDE.md');
}

// Main execution
async function main() {
  try {
    // Prepare files
    const deployPath = prepareDeployFiles();
    
    // Update HTML
    createFirebaseReadyHTML();
    
    // Try automatic deploy
    const autoSuccess = await tryDeployApproaches();
    
    if (autoSuccess) {
      console.log('');
      console.log('=== AUTOMATIC DEPLOYMENT SUCCESS ===');
      console.log('Your site is now live at:');
      console.log('  https://blublubai.web.app');
      console.log('  https://blublubai.firebaseapp.com');
      console.log('');
      console.log('It may take 2-5 minutes to propagate globally.');
    } else {
      console.log('');
      console.log('=== MANUAL DEPLOYMENT REQUIRED ===');
      console.log('');
      console.log('Files are ready for manual upload:');
      console.log(`- Package: blublub-deploy.zip`);
      console.log(`- Folder: ${deployPath}`);
      console.log(`- Original: dist/`);
      console.log('');
      
      // Create manual guide
      createManualGuide();
      
      console.log('Next steps:');
      console.log('1. Open: https://console.firebase.google.com/project/new-fif/hosting');
      console.log('2. Click "Deploy files"');
      console.log('3. Upload blublub-deploy.zip');
      console.log('4. Click "Deploy"');
      console.log('5. Visit: https://blublubai.web.app');
      console.log('');
      console.log('Detailed guide: DEPLOYMENT_GUIDE.md');
    }
    
  } catch (error) {
    console.error('Fatal error:', error.message);
  }
}

main();
