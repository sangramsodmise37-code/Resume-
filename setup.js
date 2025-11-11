#!/usr/bin/env node

/**
 * Portfolio Template Setup Script
 * 
 * This script helps set up the development environment
 * and validates that everything is working correctly.
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Portfolio Template Setup');
console.log('============================\n');

// Check if all required files exist
const requiredFiles = [
    'portfolio.html',
    'portfolio-style.css',
    'portfolio-script.js',
    'download-manager.js',
    'download-styles.css',
    'README.md',
    'package.json',
    '.gitignore',
    'LICENSE',
    'CONTRIBUTING.md'
];

console.log('📋 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

if (!allFilesExist) {
    console.log('\n❌ Some required files are missing!');
    process.exit(1);
}

console.log('\n✅ All required files are present!');

// Check directory structure
console.log('\n📁 Checking directory structure...');

const requiredDirs = [
    'assets',
    'assets/images',
    'templates',
    'public',
    '.github',
    '.github/workflows',
    '.github/ISSUE_TEMPLATE'
];

requiredDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
        console.log(`✅ ${dir}/`);
    } else {
        console.log(`⚠️  ${dir}/ - Missing (will be created)`);
        fs.mkdirSync(dir, { recursive: true });
        console.log(`✅ Created ${dir}/`);
    }
});

// Validate package.json
console.log('\n📦 Validating package.json...');
try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    if (packageJson.name && packageJson.version && packageJson.description) {
        console.log('✅ Package.json is valid');
    } else {
        console.log('⚠️  Package.json is missing required fields');
    }
    
    if (packageJson.scripts && packageJson.scripts.start) {
        console.log('✅ Start script is configured');
    } else {
        console.log('⚠️  Start script is missing');
    }
    
} catch (error) {
    console.log('❌ Package.json is invalid:', error.message);
}

// Check if git is initialized
console.log('\n🔧 Checking git status...');
if (fs.existsSync('.git')) {
    console.log('✅ Git repository is initialized');
} else {
    console.log('⚠️  Git repository not initialized');
    console.log('   Run: git init');
}

// Performance check
console.log('\n⚡ Running basic checks...');

// Check HTML validation
if (fs.existsSync('portfolio.html')) {
    const html = fs.readFileSync('portfolio.html', 'utf8');
    
    if (html.includes('<!DOCTYPE html>')) {
        console.log('✅ HTML has DOCTYPE declaration');
    } else {
        console.log('⚠️  HTML missing DOCTYPE declaration');
    }
    
    if (html.includes('<meta name="viewport"')) {
        console.log('✅ HTML has viewport meta tag');
    } else {
        console.log('⚠️  HTML missing viewport meta tag');
    }
    
    if (html.includes('download-manager.js')) {
        console.log('✅ Download feature is included');
    } else {
        console.log('⚠️  Download feature script not found');
    }
}

console.log('\n🎉 Setup completed!');
console.log('\n📋 Next steps:');
console.log('1. Run: npm install (to install development dependencies)');
console.log('2. Run: npm start (to start development server)');
console.log('3. Open: http://localhost:3000');
console.log('4. Customize your portfolio content');
console.log('5. Test the download feature');
console.log('6. Deploy to your preferred platform');

console.log('\n🌟 Quick commands:');
console.log('• npm start          - Start development server');
console.log('• npm run dev        - Start with live reload');
console.log('• npm run validate   - Run all linting checks');
console.log('• npm run format     - Format code');

console.log('\n📚 Documentation:');
console.log('• README.md         - Full documentation');
console.log('• CONTRIBUTING.md   - Contribution guidelines'); 
console.log('• DEPLOYMENT.md     - Deployment instructions');

console.log('\n🤝 Need help?');
console.log('• GitHub Issues: https://github.com/yourusername/portfolio-template/issues');
console.log('• Documentation: Check the README.md file');

console.log('\n✨ Happy coding! ✨\n');
