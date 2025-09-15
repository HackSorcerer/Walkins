# Deployment Guide

This guide covers multiple deployment options for the Walk-ins Form application.

## 🚀 Deployment Options

### 1. GitHub Pages (Recommended)

**Automatic Deployment:**
- Push to `main` branch triggers automatic deployment
- Live at: `https://hacksorcerer.github.io/Walkins`

**Manual Deployment:**
```bash
npm install
npm run deploy
```

**Setup GitHub Pages:**
1. Go to repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: `gh-pages` / `(root)`
4. Save

### 2. Vercel

**One-Click Deploy:**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/HackSorcerer/Walkins)

**Manual Deployment:**
```bash
npm install -g vercel
npm run deploy:vercel
```

### 3. Netlify

**One-Click Deploy:**
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/HackSorcerer/Walkins)

**Manual Deployment:**
```bash
npm install -g netlify-cli
npm run deploy:netlify
```

### 4. Custom Server

**Build for Production:**
```bash
npm run build
```

**Serve with nginx/Apache:**
- Upload `build/` folder contents to your server
- Configure server to serve `index.html` for all routes

## 🔧 Environment Variables

Create `.env.local` file for local development:
```env
REACT_APP_API_BASE_URL=https://your-api-url.com
REACT_APP_ENABLE_DEBUG_MODE=true
```

## 📱 Mobile Optimization

The app is already optimized for mobile devices:
- Responsive design with Material-UI
- Touch-friendly interface
- QR code scanning support
- Progressive Web App ready

## 🔒 Security Considerations

- Form validation is client-side only
- Implement server-side validation for production
- Use HTTPS in production
- Consider rate limiting for form submissions

## 📊 Performance

- Optimized build with code splitting
- Compressed assets
- CDN-ready static files
- Lighthouse score optimized

## 🚨 Troubleshooting

**Build Issues:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Deployment Issues:**
- Check GitHub Actions logs
- Verify repository permissions
- Ensure build completes successfully

## 📈 Monitoring

Consider adding:
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring
- Uptime monitoring

## 🔄 CI/CD

GitHub Actions workflow automatically:
- Runs tests
- Builds the application
- Deploys to GitHub Pages
- Runs on every push to main branch
