import fs from 'fs';
import path from 'path';
import https from 'https';

// Simple Firebase Hosting deployment using REST API
async function quickDeploy() {
  const distPath = path.join(process.cwd(), 'dist');
  
  console.log('🚀 Quick Deploy to Firebase Hosting');
  console.log('=====================================');
  
  // Check if dist folder exists
  if (!fs.existsSync(distPath)) {
    console.log('❌ dist folder not found. Building first...');
    const { execSync } = await import('child_process');
    try {
      execSync('npm run build', { stdio: 'inherit' });
    } catch (error) {
      console.log('❌ Build failed!');
      return;
    }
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
        const stats = fs.statSync(fullPath);
        files.push({
          path: itemRelativePath,
          fullPath: fullPath,
          size: stats.size
        });
      }
    }
  }
  
  walkDir(distPath);
  
  console.log(`📦 Found ${files.length} files to deploy:`);
  files.forEach(file => {
    console.log(`   - ${file.path} (${file.size} bytes)`);
  });
  
  console.log('\n🔗 Deployment URLs:');
  console.log('   - https://blublubai.web.app');
  console.log('   - https://blublubai.firebaseapp.com');
  
  console.log('\n📋 Manual Deployment Steps:');
  console.log('1. Open: https://console.firebase.google.com/project/new-fif/hosting');
  console.log('2. Click "Deploy files" or "Upload files"');
  console.log('3. Select and upload all files from the dist/ folder');
  console.log('4. Wait for deployment to complete');
  
  console.log('\n✅ Your application is ready for deployment!');
  console.log('📁 Files are located in: ' + distPath);
}

quickDeploy().catch(console.error);
