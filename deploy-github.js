import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('=== GITHUB PAGES DEPLOY ===');
console.log('Deploying to GitHub Pages as alternative...');
console.log('');

// Check if git repo exists
function checkGitRepo() {
  try {
    execSync('git status', { stdio: 'pipe' });
    return true;
  } catch (error) {
    return false;
  }
}

// Deploy to GitHub Pages
async function deployToGitHubPages() {
  try {
    if (!checkGitRepo()) {
      console.log('Initializing git repository...');
      execSync('git init', { stdio: 'inherit' });
      execSync('git add .', { stdio: 'inherit' });
      execSync('git commit -m "Initial commit"', { stdio: 'inherit' });
    }
    
    // Create gh-pages branch
    console.log('Creating gh-pages branch...');
    try {
      execSync('git checkout gh-pages', { stdio: 'pipe' });
    } catch (error) {
      execSync('git checkout -b gh-pages', { stdio: 'inherit' });
    }
    
    // Copy dist files to root
    console.log('Copying files to root...');
    execSync('xcopy dist\\*.* . /Y /E', { stdio: 'inherit' });
    
    // Add and commit
    execSync('git add .', { stdio: 'inherit' });
    execSync('git commit -m "Deploy to GitHub Pages"', { stdio: 'inherit' });
    
    // Check if remote exists
    try {
      execSync('git remote -v', { stdio: 'pipe' });
    } catch (error) {
      console.log('No remote repository found');
      console.log('Please create a GitHub repository and run:');
      console.log('git remote add origin <your-repo-url>');
      console.log('git push -u origin main');
      console.log('git push -u origin gh-pages');
      return false;
    }
    
    // Push to GitHub
    console.log('Pushing to GitHub...');
    execSync('git push origin gh-pages --force', { stdio: 'inherit' });
    
    return true;
  } catch (error) {
    console.log('GitHub deploy failed:', error.message);
    return false;
  }
}

// Create simple HTML redirect
function createRedirectPage() {
  const redirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BlublubAI - Investment Platform</title>
    <meta http-equiv="refresh" content="0; url=https://console.firebase.google.com/project/new-fif/hosting">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            text-align: center;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 1rem;
            backdrop-filter: blur(10px);
        }
        h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }
        p {
            font-size: 1.2rem;
            margin-bottom: 2rem;
        }
        .btn {
            display: inline-block;
            padding: 1rem 2rem;
            background: white;
            color: #667eea;
            text-decoration: none;
            border-radius: 0.5rem;
            font-weight: bold;
            transition: transform 0.2s;
        }
        .btn:hover {
            transform: scale(1.05);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>BlublubAI</h1>
        <p>Investment Platform for Indonesian Shariah Community</p>
        <p>Redirecting to deployment console...</p>
        <a href="https://console.firebase.google.com/project/new-fif/hosting" class="btn">
            Complete Deployment
        </a>
    </div>
    
    <script>
        setTimeout(() => {
            window.location.href = 'https://console.firebase.google.com/project/new-fif/hosting';
        }, 3000);
    </script>
</body>
</html>`;
  
  fs.writeFileSync(path.join(process.cwd(), 'deploy.html'), redirectHtml);
  console.log('Redirect page created: deploy.html');
}

// Main execution
async function main() {
  try {
    // Create redirect page
    createRedirectPage();
    
    // Try GitHub Pages deploy
    const githubSuccess = await deployToGitHubPages();
    
    if (githubSuccess) {
      console.log('');
      console.log('=== GITHUB PAGES DEPLOY SUCCESSFUL ===');
      console.log('Your site is available at:');
      console.log('  https://<username>.github.io/<repository>');
      console.log('');
      console.log('Note: This is temporary. For production deployment:');
      console.log('1. Go to Firebase Console');
      console.log('2. Upload files from dist/ folder');
      console.log('3. Your site will be at https://blublubai.web.app');
    } else {
      console.log('');
      console.log('=== DEPLOYMENT OPTIONS ===');
      console.log('');
      console.log('1. Firebase Console (Recommended):');
      console.log('   https://console.firebase.google.com/project/new-fif/hosting');
      console.log('');
      console.log('2. Files ready in dist/ folder:');
      console.log('   - blublub-deploy.zip (ready to upload)');
      console.log('   - Individual files in dist/ folder');
      console.log('');
      console.log('3. Temporary redirect page:');
      console.log('   Open deploy.html in browser');
      console.log('');
    }
    
  } catch (error) {
    console.error('Deploy error:', error.message);
  }
}

main();
