// Deploy now - upload localhost version to blub-ai.web.app
import fs from 'fs';
import path from 'path';
import { createReadStream } from 'fs';
import https from 'https';

console.log('deploying localhost version to blub-ai.web.app...');

// Create deployment package
const distPath = path.join(process.cwd(), 'dist');
const deployPath = path.join(process.cwd(), 'deploy-package');

// Create deploy folder
if (!fs.existsSync(deployPath)) {
  fs.mkdirSync(deployPath);
}

// Copy all files to deploy folder
function copyFolderSync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest);
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyFolderSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyFolderSync(distPath, deployPath);

console.log('Files copied to deploy-package folder');
console.log('\n=== DEPLOYMENT INSTRUCTIONS ===');
console.log('1. Open Firebase Console:');
console.log('   https://console.firebase.google.com/project/aiblub-1e87b/hosting');
console.log('\n2. Select site: blub-ai');
console.log('\n3. Upload files from: deploy-package folder');
console.log('\n4. Or use this direct link to upload:');
console.log('   https://console.firebase.google.com/project/aiblub-1e87b/hosting/sites/blub-ai/deploy');

// Open Firebase Console automatically
const { execSync } = require('child_process');
try {
  execSync('start https://console.firebase.google.com/project/aiblub-1e87b/hosting');
  console.log('\nFirebase Console opened in your browser!');
} catch (error) {
  console.log('\nPlease manually open: https://console.firebase.google.com/project/aiblub-1e87b/hosting');
}

console.log('\n=== FILES READY FOR DEPLOYMENT ===');
const files = fs.readdirSync(deployPath, { recursive: true });
files.forEach(file => {
  if (typeof file === 'string' && !file.includes('deploy-package')) {
    console.log(`  - ${file}`);
  }
});

console.log('\nAfter upload: https://blub-ai.web.app');
console.log('\nYour localhost version is ready for deployment!');
