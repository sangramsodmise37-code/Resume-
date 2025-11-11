# 🚀 Deployment Guide

This guide covers various deployment options for your Portfolio Template. Choose the method that best fits your needs.

## 📋 Table of Contents

- [GitHub Pages (Recommended)](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [Surge.sh](#surgesh)
- [Traditional Web Hosting](#traditional-web-hosting)
- [Firebase Hosting](#firebase-hosting)
- [AWS S3 + CloudFront](#aws-s3--cloudfront)

---

## GitHub Pages

**Best for:** Free hosting, automatic deployment from GitHub

### Automatic Deployment (Recommended)

1. **Fork/Clone this repository**
2. **Push to GitHub**
3. **Enable GitHub Pages:**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: "Deploy from a branch"
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
4. **Your site will be available at:**
   ```
   https://yourusername.github.io/portfolio-template/
   ```

### Custom Domain (Optional)
1. **Add CNAME file:**
   ```bash
   echo "yourdomain.com" > CNAME
   ```
2. **Configure DNS:**
   - Add CNAME record pointing to `yourusername.github.io`
3. **Enable HTTPS in GitHub Pages settings**

### GitHub Actions (Automatic)
The repository includes a GitHub Actions workflow that:
- ✅ Validates HTML, CSS, and JavaScript
- ✅ Automatically deploys on push to main branch
- ✅ Sets up custom domain (if configured)

---

## Netlify

**Best for:** Advanced features, form handling, edge functions

### Option 1: Git Integration (Recommended)
1. **Create Netlify account**
2. **Connect GitHub repository:**
   - Click "New site from Git"
   - Choose GitHub and select your repository
   - Build command: (leave empty)
   - Publish directory: (leave empty or set to `/`)
3. **Deploy automatically on every push**

### Option 2: Drag & Drop
1. **Download your portfolio files**
2. **Visit [Netlify Drop](https://app.netlify.com/drop)**
3. **Drag and drop your folder**
4. **Get instant deployment**

### Netlify Configuration
Create `netlify.toml` for advanced configuration:

```toml
[build]
  publish = "."

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/portfolio.html"
  status = 200
  condition = "Role=visitor"

[build.processing]
  skip_processing = false

[build.processing.css]
  bundle = false
  minify = true

[build.processing.js]
  bundle = false
  minify = true

[build.processing.html]
  pretty_urls = true

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Custom Domain on Netlify
1. **Go to Site Settings > Domain management**
2. **Add custom domain**
3. **Configure DNS records**
4. **Enable HTTPS (automatic)**

---

## Vercel

**Best for:** Fast deployment, excellent performance, serverless functions

### Option 1: Git Integration
1. **Create Vercel account**
2. **Import project:**
   - Click "New Project"
   - Import from GitHub
   - Select your repository
3. **Deploy automatically**

### Option 2: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
vercel

# Follow the prompts
# Your site will be live instantly
```

### Vercel Configuration
Create `vercel.json`:

```json
{
  "version": 2,
  "name": "portfolio-template",
  "builds": [
    {
      "src": "portfolio.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/",
      "dest": "/portfolio.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## Surge.sh

**Best for:** Quick deployment, simple static hosting

### Deployment Steps
```bash
# Install Surge globally
npm install -g surge

# Navigate to your project directory
cd portfolio-template

# Deploy (first time will prompt for account creation)
surge

# Choose domain (or use generated one)
# Your site is now live!
```

### Custom Domain with Surge
```bash
# Deploy to custom domain
surge . yourdomain.com

# Add CNAME record in DNS:
# CNAME yourdomain.com -> na-west1.surge.sh
```

---

## Traditional Web Hosting

**Best for:** Shared hosting, cPanel, FTP access

### Via FTP
1. **Download all portfolio files**
2. **Connect to your hosting via FTP client (FileZilla, etc.)**
3. **Upload files to public_html or www directory**
4. **Access via your domain**

### Via File Manager
1. **Login to your hosting control panel**
2. **Open File Manager**
3. **Navigate to public_html**
4. **Upload and extract portfolio files**
5. **Set proper permissions (755 for folders, 644 for files)**

### .htaccess Configuration (Apache)
Create `.htaccess` file:

```apache
# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Set expiration headers
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
</IfModule>
```

---

## Firebase Hosting

**Best for:** Google integration, fast global CDN

### Setup
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init hosting

# Select or create a Firebase project
# Set public directory to current directory (.)
# Configure as single-page app: No
# Set up automatic builds: No

# Deploy
firebase deploy
```

### Firebase Configuration
Edit `firebase.json`:

```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/portfolio.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      },
      {
        "source": "**/*.@(css|js)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

---

## AWS S3 + CloudFront

**Best for:** Enterprise hosting, full AWS integration

### S3 Setup
1. **Create S3 bucket**
2. **Enable static website hosting**
3. **Upload portfolio files**
4. **Set public read permissions**
5. **Configure bucket policy:**

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

### CloudFront Setup
1. **Create CloudFront distribution**
2. **Origin: Your S3 bucket**
3. **Default root object: `portfolio.html`**
4. **Configure custom error pages**
5. **Enable compression**
6. **Add custom domain (optional)**

### AWS CLI Deployment
```bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Sync files to S3
aws s3 sync . s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

---

## 📊 Comparison Table

| Platform | Cost | Ease of Use | Custom Domain | SSL | Build Time | Features |
|----------|------|-------------|---------------|-----|------------|----------|
| **GitHub Pages** | Free | ⭐⭐⭐⭐⭐ | ✅ | ✅ | Fast | CI/CD, Git integration |
| **Netlify** | Free/Paid | ⭐⭐⭐⭐⭐ | ✅ | ✅ | Fast | Forms, Functions, Analytics |
| **Vercel** | Free/Paid | ⭐⭐⭐⭐⭐ | ✅ | ✅ | Fastest | Serverless, Analytics |
| **Surge.sh** | Free/Paid | ⭐⭐⭐⭐ | ✅ | ✅ | Fast | Simple, CLI-focused |
| **Traditional** | Paid | ⭐⭐⭐ | ✅ | ✅ | Manual | Full control |
| **Firebase** | Free/Paid | ⭐⭐⭐⭐ | ✅ | ✅ | Fast | Google services |
| **AWS** | Paid | ⭐⭐ | ✅ | ✅ | Fast | Enterprise features |

---

## 🔧 Post-Deployment Checklist

After deploying, verify:

- [ ] **Site loads correctly**
- [ ] **All pages are accessible**
- [ ] **Download feature works**
- [ ] **Contact form functions**
- [ ] **Mobile responsiveness**
- [ ] **Loading speed is optimal**
- [ ] **SSL certificate is active**
- [ ] **Custom domain resolves**
- [ ] **SEO meta tags are present**
- [ ] **Analytics are tracking (if configured)**

---

## 🛠️ Troubleshooting

### Common Issues

**Site not loading:**
- Check DNS propagation
- Verify build settings
- Check for JavaScript errors

**Download feature not working:**
- Ensure HTTPS is enabled
- Check browser console for errors
- Verify CDN links are accessible

**Form not submitting:**
- Configure form handling service
- Check network requests
- Verify endpoint URLs

**Slow loading:**
- Optimize images
- Enable compression
- Use CDN for assets
- Minify CSS/JS

---

## 📞 Need Help?

- **GitHub Issues**: Report deployment issues
- **Documentation**: Check platform-specific docs
- **Community**: Join our discussions
- **Support**: Contact platform support teams

---

**Happy Deploying! 🚀**

Choose the platform that best fits your needs and get your portfolio live in minutes!
