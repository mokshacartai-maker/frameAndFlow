# Deployment Guide

This guide covers deploying the Frame & Flow portfolio website to various platforms.

## 🚀 Vercel (Recommended)

Vercel is the recommended platform for Next.js applications, offering seamless deployment and excellent performance.

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/frame-flow-portfolio)

### Manual Deploy

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Set Environment Variables:**
   In the Vercel dashboard, add these environment variables:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_SITE_URL`

### Vercel Configuration

Create a `vercel.json` file for custom configuration:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"],
  "functions": {
    "app/**/*.tsx": {
      "maxDuration": 30
    }
  }
}
```

## 🌐 Netlify

### Deploy to Netlify

1. **Connect Repository:**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository

2. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18`

3. **Environment Variables:**
   Add in Site settings > Environment variables:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_SITE_URL`

### Netlify Configuration

Create a `netlify.toml` file:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## ☁️ AWS Amplify

### Deploy to AWS Amplify

1. **Connect Repository:**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
   - Click "New app" > "Host web app"
   - Connect your GitHub repository

2. **Build Settings:**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables:**
   Add in App settings > Environment variables:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_SITE_URL`

## 🚂 Railway

### Deploy to Railway

1. **Connect Repository:**
   - Go to [Railway](https://railway.app)
   - Click "New Project" > "Deploy from GitHub repo"
   - Select your repository

2. **Configure:**
   - Railway will auto-detect Next.js
   - Add environment variables in the dashboard

3. **Environment Variables:**
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_SITE_URL`

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Docker Compose

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SITE_URL=http://localhost:3000
    volumes:
      - ./.env.local:/app/.env.local
```

## 🔧 Environment Variables

### Required Variables

```env
# Formspree Contact Form
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=Frame & Flow
```

### Optional Variables

```env
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Google Site Verification
GOOGLE_SITE_VERIFICATION=your_verification_code

# Formspree (if using custom domain)
FORMSPREE_PROJECT_ID=your_project_id
```

## 📊 Performance Optimization

### Image Optimization

1. **Replace Placeholder Images:**
   - Replace Unsplash URLs with your actual images
   - Use WebP format for better compression
   - Optimize images before uploading

2. **Image CDN:**
   Consider using a CDN like:
   - Cloudinary
   - ImageKit
   - Vercel Image Optimization

### Content Delivery Network (CDN)

For better global performance:
- Vercel Edge Network (automatic with Vercel)
- Cloudflare
- AWS CloudFront

## 🔒 Security

### HTTPS
- All platforms provide HTTPS by default
- Ensure SSL certificates are properly configured

### Environment Variables
- Never commit sensitive data to version control
- Use platform-specific secret management
- Rotate API keys regularly

### Headers
Add security headers in `next.config.js`:

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
]

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}
```

## 📈 Monitoring

### Analytics
- Google Analytics 4
- Vercel Analytics (if using Vercel)
- Hotjar for user behavior

### Error Tracking
- Sentry
- LogRocket
- Bugsnag

### Performance Monitoring
- Vercel Speed Insights
- Google PageSpeed Insights
- WebPageTest

## 🔄 CI/CD Pipeline

The repository includes GitHub Actions for:
- Automated testing
- Code quality checks
- Lighthouse performance audits
- Automatic deployment

### GitHub Secrets Required
- `VERCEL_TOKEN`
- `ORG_ID`
- `PROJECT_ID`
- `LHCI_GITHUB_APP_TOKEN`

## 🆘 Troubleshooting

### Common Issues

1. **Build Failures:**
   - Check Node.js version (18+)
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **Environment Variables:**
   - Ensure all required variables are set
   - Check variable names match exactly
   - Verify no trailing spaces

3. **Image Loading:**
   - Check image URLs are accessible
   - Verify image domains in `next.config.js`
   - Ensure proper image formats

4. **Form Submission:**
   - Verify Formspree endpoint URL
   - Check form validation
   - Test with different browsers

### Support
- Check the [Issues](https://github.com/your-username/frame-flow-portfolio/issues) page
- Create a new issue with detailed information
- Contact support at hello@frameflow.com

---

For more detailed information, refer to the [README.md](README.md) file.