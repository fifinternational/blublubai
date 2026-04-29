// Automatic upload to Firebase Hosting
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('Starting automatic upload to blub-ai.web.app...');

// Get Firebase token for authentication
function getAuthToken() {
  try {
    // Try to get existing token
    const tokenPath = path.join(process.env.USERPROFILE || '', '.config', 'firebase', 'token');
    if (fs.existsSync(tokenPath)) {
      return fs.readFileSync(tokenPath, 'utf8').trim();
    }
  } catch (error) {
    console.log('Could not get existing token');
  }
  return null;
}

// Upload using curl and Firebase Hosting API
async function uploadWithAPI() {
  const distPath = path.join(process.cwd(), 'dist');
  const projectId = 'aiblub-1e87b';
  const siteId = 'blub-ai';
  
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
          relative: itemRelativePath,
          content: fs.readFileSync(fullPath)
        });
      }
    }
  }
  
  walkDir(distPath);
  
  console.log(`Found ${files.length} files to upload:`);
  files.forEach(file => {
    console.log(`  - ${file.relative} (${file.content.length} bytes)`);
  });
  
  // Try different upload methods
  console.log('\nTrying upload methods...');
  
  // Method 1: Firebase CLI with different approach
  try {
    console.log('Method 1: Firebase CLI with force...');
    execSync('npx firebase-tools@latest deploy --only hosting --force', { 
      stdio: 'pipe',
      timeout: 120000
    });
    console.log('Upload successful with Firebase CLI!');
    return true;
  } catch (error1) {
    console.log('Method 1 failed:', error1.message);
  }
  
  // Method 2: Using gsutil if available
  try {
    console.log('Method 2: Using gsutil...');
    const bucketName = `${projectId}.appspot.com`;
    
    // Upload each file
    for (const file of files) {
      const destPath = `web/${file.relative}`;
      console.log(`Uploading ${file.relative} to gs://${bucketName}/${destPath}`);
      
      const command = `gsutil -h "Cache-Control:no-cache" cp "${file.path}" "gs://${bucketName}/${destPath}"`;
      execSync(command, { stdio: 'pipe', timeout: 30000 });
    }
    
    console.log('Upload successful with gsutil!');
    return true;
  } catch (error2) {
    console.log('Method 2 failed:', error2.message);
  }
  
  // Method 3: Direct HTTP upload
  try {
    console.log('Method 3: Direct HTTP upload...');
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token available');
    }
    
    // This would require implementing the full Firebase Hosting API
    console.log('Direct HTTP upload requires more implementation...');
    return false;
  } catch (error3) {
    console.log('Method 3 failed:', error3.message);
  }
  
  return false;
}

// Alternative: Create a simple batch upload script
function createBatchUpload() {
  console.log('\nCreating batch upload script...');
  
  const distPath = path.join(process.cwd(), 'dist');
  const batchScript = `@echo off
echo Starting batch upload to blub-ai.web.app...
echo.

echo Please make sure you are logged into Firebase:
echo firebase login
echo.

echo Then run:
echo firebase deploy --only hosting:blub-ai
echo.

echo Or upload manually to:
echo https://console.firebase.google.com/project/aiblub-1e87b/hosting
echo.

pause
`;
  
  fs.writeFileSync('upload.bat', batchScript);
  console.log('Created upload.bat - double click to run');
  
  // Run it
  try {
    execSync('upload.bat', { stdio: 'inherit' });
  } catch (error) {
    console.log('Batch script execution completed');
  }
}

// Main execution
uploadWithAPI().then(success => {
  if (success) {
    console.log('\n Upload completed! Check https://blub-ai.web.app');
  } else {
    console.log('\n Automatic upload failed. Creating manual upload instructions...');
    createBatchUpload();
    
    console.log('\n=== MANUAL UPLOAD REQUIRED ===');
    console.log('1. Open: https://console.firebase.google.com/project/aiblub-1e87b/hosting');
    console.log('2. Select site: blub-ai');
    console.log('3. Upload all files from dist/ folder');
    console.log('4. Check: https://blub-ai.web.app');
  }
}).catch(console.error);
