# 🚀 Deployment Guide

This guide covers multiple ways to deploy your career roadmap application.

## Quick Deploy Options (No Code Setup Required)

### 1. Vercel (Recommended - Easiest)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects React - just click "Deploy"
6. Your app will be live in minutes!

### 2. Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up and click "Add new site"
3. Choose "Deploy manually" 
4. Build locally: `npm run build`
5. Drag and drop the `dist` folder
6. Your site is live!

### 3. GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Set source to "GitHub Actions"
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: actions/deploy-pages@v2
        with:
          artifact_path: ./dist
```

## Advanced Deployment Options

### 4. Railway
1. Go to [railway.app](https://railway.app)
2. Connect GitHub repo
3. Railway auto-deploys on push
4. Free tier available

### 5. Render
1. Go to [render.com](https://render.com) 
2. Connect GitHub
3. Choose "Static Site"
4. Build command: `npm run build`
5. Publish directory: `dist`

### 6. Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run: `firebase login`
3. Run: `firebase init hosting`
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## Custom Domain Setup

After deployment, you can add a custom domain:

1. **Buy a domain** from Namecheap, GoDaddy, etc.
2. **Add DNS records** in your hosting provider:
   - For Vercel: Add CNAME record pointing to `cname.vercel-dns.com`
   - For Netlify: Add CNAME record pointing to your Netlify subdomain
3. **Update hosting settings** to use your custom domain
4. **Enable HTTPS** (usually automatic)

## Environment Variables

If you add any API keys later, set them in your hosting provider:

- **Vercel**: Project Settings > Environment Variables
- **Netlify**: Site Settings > Environment Variables  
- **GitHub Pages**: Repository Settings > Secrets

## Monitoring & Analytics

Consider adding:
- **Google Analytics** for user tracking
- **Sentry** for error monitoring
- **Vercel Analytics** for performance insights

## Domain Suggestions

For Liba's career roadmap:
- `liba-roadmap.com`
- `libacareer.dev`
- `liba-tech-journey.com`
- `roadmap-liba.netlify.app` (free subdomain)

## SSL & Security

All recommended platforms provide:
- ✅ Free SSL certificates
- ✅ CDN for fast loading
- ✅ DDoS protection
- ✅ Automatic backups