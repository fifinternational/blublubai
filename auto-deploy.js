// Auto-deploy script untuk blub-ai.web.app
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

async function autoDeploy() {
  console.log('deploying current localhost version to blub-ai.web.app...');
  
  const distPath = path.join(process.cwd(), 'dist');
  const projectId = 'aiblub-1e87b';
  const siteId = 'blub-ai';
  
  // Check if dist folder exists and has files
  if (!fs.existsSync(distPath)) {
    console.log('dist folder not found!');
    return;
  }
  
  // List files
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
          size: fs.statSync(fullPath).size
        });
      }
    }
  }
  
  walkDir(distPath);
  
  console.log(`Found ${files.length} files to deploy:`);
  files.forEach(file => {
    console.log(`  - ${file.relative} (${file.size} bytes)`);
  });
  
  // Try multiple deployment methods
  console.log('\nAttempting deployment...');
  
  try {
    // Method 1: Standard Firebase CLI
    console.log('Trying standard Firebase CLI...');
    execSync('npx firebase-tools@latest deploy --only hosting:blub-ai', { 
      stdio: 'pipe',
      timeout: 60000
    });
    console.log('Deployment successful!');
  } catch (error1) {
    console.log('Standard deployment failed, trying alternative...');
    
    try {
      // Method 2: With config file
      console.log('Trying with config file...');
      const tempConfig = {
        hosting: {
          site: siteId,
          public: "dist",
          ignore: ["firebase.json", "**/.*", "**/node_modules/**"],
          rewrites: [{ source: "**", destination: "/index.html" }]
        }
      };
      
      fs.writeFileSync('firebase-deploy.json', JSON.stringify(tempConfig, null, 2));
      execSync('npx firebase-tools@latest deploy --config firebase-deploy.json --only hosting', { 
        stdio: 'pipe',
        timeout: 60000
      });
      
      fs.unlinkSync('firebase-deploy.json');
      console.log('Deployment successful with config file!');
      
    } catch (error2) {
      console.log('All automatic methods failed. Manual deployment required.');
      console.log('\n=== MANUAL DEPLOYMENT STEPS ===');
      console.log('1. Open: https://console.firebase.google.com/project/' + projectId + '/hosting');
      console.log('2. Select site: ' + siteId);
      console.log('3. Upload all files from dist/ folder');
      console.log('\nFiles to upload:');
      files.forEach(file => {
        console.log(`  - dist/${file.relative}`);
      });
      console.log('\nAfter upload: https://' + siteId + '.web.app');
    }
  }
}

autoDeploy().catch(console.error);
