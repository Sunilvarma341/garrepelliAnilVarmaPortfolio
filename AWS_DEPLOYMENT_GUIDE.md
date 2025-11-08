# AWS Deployment Guide for React Portfolio

This guide will walk you through deploying your React portfolio to AWS using multiple deployment options.

## 🚀 Quick Decision Guide

### **Automated Deployment (Recommended) - NO Manual Work After Setup**

After initial setup, these options deploy automatically when you push code to GitHub:
- ✅ **AWS Amplify** - Easiest, fully automated
- ✅ **GitHub Actions + S3** - CI/CD pipeline (already configured in this project)

**Your Workflow:** Just push code → Deployment happens automatically!

### **Manual Deployment - You Must Build & Upload Each Time**

These require you to manually build and upload for every update:
- ❌ **Manual S3 Upload** - Build locally, upload manually
- ❌ **EC2** - SSH into server, build, deploy manually

---

## Prerequisites

- AWS Account (free tier eligible)
- AWS CLI installed and configured (for manual options)
- Node.js and npm installed
- Git (required for automated deployment options)

## Option 1: AWS S3 + CloudFront (Recommended - Static Hosting)

This is the most cost-effective and scalable solution for static React applications.

### Step 1: Build Your React Application

```bash
npm install
npm run build
```

This creates a `build` folder with optimized production files.

### Step 2: Create S3 Bucket

1. Go to AWS Console → S3
2. Click "Create bucket"
3. Configure:
   - **Bucket name**: `anilavarma-portfolio` (must be globally unique)
   - **Region**: Choose closest to your users (e.g., `ap-south-1` for India)
   - **Block Public Access**: Uncheck "Block all public access" (enable for static hosting)
   - **Bucket Versioning**: Optional (enable for rollback capability)
4. Click "Create bucket"

### Step 3: Enable Static Website Hosting

1. Select your bucket → Go to "Properties" tab
2. Scroll to "Static website hosting" → Click "Edit"
3. Configure:
   - **Static website hosting**: Enable
   - **Hosting type**: Host a static website
   - **Index document**: `index.html`
   - **Error document**: `index.html` (for React Router support)
4. Save changes

### Step 4: Update Bucket Policy

1. Go to "Permissions" tab → "Bucket policy"
2. Add this policy (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

3. Save changes

### Step 5: Upload Build Files

**Using AWS Console:**
1. Go to your bucket
2. Click "Upload" → "Add files"
3. Select all files from `build` folder
4. Click "Upload"

**Using AWS CLI:**
```bash
aws s3 sync build/ s3://YOUR-BUCKET-NAME --delete
```

### Step 6: Access Your Website

Your site is now live at:
```
http://YOUR-BUCKET-NAME.s3-website-REGION.amazonaws.com
```

### Step 7: Set Up CloudFront (Optional - Recommended)

CloudFront provides:
- HTTPS/SSL certificate
- Custom domain
- Global CDN
- Better performance

1. Go to AWS Console → CloudFront
2. Click "Create Distribution"
3. Configure:
   - **Origin Domain**: Select your S3 bucket (website endpoint)
   - **Origin Path**: Leave empty
   - **Viewer Protocol Policy**: Redirect HTTP to HTTPS
   - **Allowed HTTP Methods**: GET, HEAD, OPTIONS
   - **Default Root Object**: `index.html`
   - **Error Pages**: 
     - HTTP Error Code: 403
     - Response Page Path: `/index.html`
     - HTTP Response Code: 200
   - **Error Pages**:
     - HTTP Error Code: 404
     - Response Page Path: `/index.html`
     - HTTP Response Code: 200
4. Create Distribution (takes 5-15 minutes to deploy)
5. Once deployed, access via CloudFront URL

---

## Option 2: AWS Amplify (FULLY AUTOMATED - Recommended) ⭐

**After one-time setup, NO manual work needed!** AWS Amplify handles building and deploying automatically on every git push.

### ✅ What You Do ONCE (Initial Setup):

### Step 1: Push Code to Git Repository

Push your code to GitHub, GitLab, or Bitbucket.

### Step 2: Connect Repository to Amplify

1. Go to AWS Console → AWS Amplify
2. Click "New app" → "Host web app"
3. Choose your Git provider and authorize
4. Select your repository and branch
5. Configure build settings (Amplify auto-detects React apps)

### Step 3: Review Build Settings

Amplify will auto-detect:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: build
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### Step 4: Deploy

1. Review settings and click "Save and deploy"
2. Amplify will build and deploy automatically
3. Access your site via Amplify URL

### ✅ What Happens AUTOMATICALLY After Setup:

- **Every time you push code to GitHub** → Amplify automatically:
  - Builds your React app
  - Deploys to production
  - Updates your live site
  - Sets up HTTPS/SSL
  - Creates preview deployments for branches/PRs

**Your Workflow Going Forward:**
```bash
# Make changes to your code
git add .
git commit -m "Update portfolio"
git push

# That's it! Amplify handles everything else automatically!
```

### Step 5: Custom Domain (Optional)

1. In Amplify Console → Domain management
2. Add your custom domain
3. Follow DNS configuration steps

---

## Option 3: AWS EC2 with Nginx (For Full Control)

This gives you complete control over the server.

### Step 1: Launch EC2 Instance

1. Go to AWS Console → EC2
2. Click "Launch Instance"
3. Configure:
   - **AMI**: Ubuntu Server 22.04 LTS (Free tier eligible)
   - **Instance Type**: t2.micro (Free tier)
   - **Key Pair**: Create/download a new key pair
   - **Security Group**: 
     - Allow SSH (port 22) from your IP
     - Allow HTTP (port 80) from anywhere
     - Allow HTTPS (port 443) from anywhere
4. Launch instance

### Step 2: Connect to EC2 Instance

```bash
ssh -i your-key.pem ubuntu@YOUR-EC2-IP
```

### Step 3: Install Node.js and Nginx

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Nginx
sudo apt install -y nginx

# Install Git
sudo apt install -y git
```

### Step 4: Deploy Application

```bash
# Clone your repository (or upload files)
git clone YOUR-REPO-URL
cd anilavarma-portfolio

# Install dependencies
npm install

# Build the application
npm run build

# Copy build files to Nginx directory
sudo cp -r build/* /var/www/html/
```

### Step 5: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/default
```

Replace content with:
```nginx
server {
    listen 80;
    server_name YOUR-EC2-IP-OR-DOMAIN;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### Step 6: Set Up SSL with Let's Encrypt (Optional)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Option 4: AWS Elastic Beanstalk (Container-based)

### Step 1: Install EB CLI

```bash
pip install awsebcli --upgrade --user
```

### Step 2: Initialize EB

```bash
eb init -p node.js anilavarma-portfolio
```

### Step 3: Create Environment

```bash
eb create anilavarma-portfolio-env
```

### Step 4: Deploy

```bash
npm run build
eb deploy
```

---

## Automated Deployment with GitHub Actions (ALREADY CONFIGURED) ✅

**This project already includes GitHub Actions workflow!** After setup, deployments are automatic on every push to `main` branch.

The workflow file `.github/workflows/deploy.yml` is already created in this project.

### Setup Steps:

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Set up AWS credentials in GitHub Secrets:**
   - Go to your GitHub repository
   - Settings → Secrets and variables → Actions
   - Add these secrets:
     - `AWS_S3_BUCKET`: Your S3 bucket name
     - `AWS_ACCESS_KEY_ID`: Your AWS access key
     - `AWS_SECRET_ACCESS_KEY`: Your AWS secret key
     - `CLOUDFRONT_DISTRIBUTION_ID`: (Optional) Your CloudFront distribution ID

3. **That's it!** Every push to `main` branch will automatically:
   - Build your React app
   - Deploy to S3
   - Invalidate CloudFront cache

**Your Workflow:**
```bash
# Make changes
git add .
git commit -m "Update portfolio"
git push

# GitHub Actions automatically builds and deploys!
```

---

### The Workflow File (Already Created):

The `.github/workflows/deploy.yml` file contains:

```yaml
name: Deploy to AWS S3

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to S3
        uses: jakejarvis/s3-sync-action@master
        with:
          args: --delete
        env:
          AWS_S3_BUCKET: ${{ secrets.AWS_S3_BUCKET }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          AWS_REGION: 'ap-south-1'
          SOURCE_DIR: 'build'
      
      - name: Invalidate CloudFront
        uses: chetan/invalidate-cloudfront-action@v2
        env:
          DISTRIBUTION_ID: ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }}
          PATHS: '/*'
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

---

## Cost Estimation

### S3 + CloudFront:
- S3 Storage: ~$0.023/GB/month (first 50GB free)
- Data Transfer: ~$0.09/GB (first 1GB free)
- CloudFront: ~$0.085/GB (first 1TB free)
- **Estimated Monthly Cost**: $0-5 (within free tier)

### EC2 (t2.micro):
- Free tier: 750 hours/month for first 12 months
- After free tier: ~$8-10/month

### AWS Amplify:
- Free tier: 5 GB storage, 15 GB/month transfer
- Pay-as-you-go after free tier

---

## Best Practices

1. **Enable Versioning** on S3 bucket for easy rollbacks
2. **Set up CloudFront** for better performance and HTTPS
3. **Use Route 53** for custom domain management
4. **Enable S3 bucket logging** for monitoring
5. **Set up CloudWatch alarms** for monitoring
6. **Use IAM roles** instead of access keys when possible
7. **Enable AWS WAF** for security (optional)
8. **Set up automated backups** for EC2 instances

---

## Troubleshooting

### React Router 404 Errors
- Ensure S3/CloudFront error document is set to `index.html`
- Add error handling for 403/404 → 200 with `index.html`

### Build Failures
- Check Node.js version compatibility
- Verify all dependencies are in package.json
- Check build logs for specific errors

### CORS Issues
- Configure CORS headers in S3 bucket settings
- Update CloudFront response headers policy

---

## Next Steps

1. Set up a custom domain (optional)
2. Configure CI/CD pipeline
3. Set up monitoring and alerts
4. Implement automated testing
5. Add analytics (Google Analytics, AWS CloudWatch)

---

## Support Resources

- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [AWS CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [AWS Amplify Documentation](https://docs.aws.amazon.com/amplify/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

**Author**: Anilvarma Garrepelli  
**Last Updated**: 2024


