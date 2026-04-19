import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Get Firebase auth token
function getFirebaseToken() {
  try {
    const token = execSync('firebase login:ci', { encoding: 'utf8' }).trim();
    return token;
  } catch (error) {
    console.log('Please get Firebase auth token manually:');
    console.log('1. Run: firebase login:ci');
    console.log('2. Copy the token');
    console.log('3. Set as environment variable: FIREBASE_TOKEN');
    return null;
  }
}

// Upload files to Firebase Hosting
async function deployToFirebase() {
  const distPath = path.join(process.cwd(), 'dist');
  const projectId = 'new-fif';
  const siteId = 'blublubai';
  
  // List all files in dist
  const files = [];
  function walkDir(dir, relativePath = '') {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const itemRelativePath = path.join(relativePath, item);
      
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
  
  console.log(`Found ${files.length} files to deploy:`);
  files.forEach(file => {
    console.log(`  - ${file.relative}`);
  });
  
  // Instructions for manual upload
  console.log('\n=== MANUAL DEPLOYMENT INSTRUCTIONS ===');
  console.log('Since Firebase CLI has issues, please upload manually:');
  console.log('1. Go to: https://console.firebase.google.com/project/new-fif/hosting');
  console.log('2. Click "Deploy files" or "Upload files"');
  console.log('3. Upload all files from the dist/ folder');
  console.log('\nFiles to upload:');
  files.forEach(file => {
    console.log(`  - dist/${file.relative}`);
  });
  
  console.log('\nAfter upload, your site will be live at:');
  console.log('  - https://blublubai.web.app');
  console.log('  - https://blublubai.firebaseapp.com');
}

deployToFirebase().catch(console.error);
