import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Firebase Hosting API deployment
async function deployToFirebaseHosting() {
  const distPath = path.join(process.cwd(), 'dist');
  const projectId = 'new-fif';
  const siteId = 'blublubai';
  
  console.log('🚀 Starting Firebase Hosting deployment...');
  
  // Check if dist folder exists
  if (!fs.existsSync(distPath)) {
    console.log('❌ dist folder not found. Building first...');
    try {
      execSync('npm run build', { stdio: 'inherit' });
    } catch (error) {
      console.log('❌ Build failed!');
      return;
    }
  }
  
  // Get Firebase auth token
  let firebaseToken;
  try {
    // Try to get token from environment
    firebaseToken = process.env.FIREBASE_TOKEN;
    if (!firebaseToken) {
      console.log('🔐 Getting Firebase auth token...');
      firebaseToken = execSync('firebase login:ci', { encoding: 'utf8' }).trim();
    }
  } catch (error) {
    console.log('❌ Could not get Firebase auth token');
    console.log('Please run: firebase login:ci');
    return;
  }
  
  // List all files in dist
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
  
  console.log(`📦 Found ${files.length} files to deploy`);
  
  // Create deployment manifest
  const manifest = {
    version: 1,
    files: files.map(file => ({
      path: file.relative,
      sha256: require('crypto').createHash('sha256').update(file.content).digest('hex')
    }))
  };
  
  // Try using firebase hosting REST API
  try {
    console.log('🌐 Deploying to Firebase Hosting...');
    
    // Use firebase-tools directly with node modules
    const firebaseTools = path.join(process.cwd(), 'node_modules', '.bin', 'firebase');
    
    // Set environment variables
    process.env.FIREBASE_TOKEN = firebaseToken;
    process.env.FIREBASE_PROJECT = projectId;
    
    // Try deployment
    execSync(`"${firebaseTools}" deploy --only hosting --project ${projectId}`, {
      stdio: 'inherit',
      env: { ...process.env, FIREBASE_TOKEN: firebaseToken }
    });
    
    console.log('✅ Deployment successful!');
    console.log('🌍 Live at: https://blublubai.web.app');
    
  } catch (error) {
    console.log('❌ Deployment failed:', error.message);
    
    // Fallback to manual instructions
    console.log('\n=== MANUAL DEPLOYMENT ===');
    console.log('1. Go to: https://console.firebase.google.com/project/new-fif/hosting');
    console.log('2. Click "Deploy files"');
    console.log('3. Upload these files from dist/:');
    files.forEach(file => {
      console.log(`   - ${file.relative}`);
    });
  }
}

deployToFirebaseHosting().catch(console.error);
