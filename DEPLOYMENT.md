# Vercel Deployment Guide

## 🚀 Deploy Your Portfolio to Vercel

Your portfolio is now ready for deployment on Vercel! Follow these steps to get it live.

### Prerequisites
- [Vercel account](https://vercel.com) (free tier available)
- Git repository (GitHub, GitLab, or Bitbucket)
- Node.js installed locally (for testing)

### Step 1: Push to Git Repository

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Portfolio ready for deployment"
```

2. Create a repository on GitHub/GitLab/Bitbucket and push:
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Vercel CLI (Recommended)
1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from your project directory:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? **Your account**
   - Link to existing project? **No**
   - Project name: **bemnet-portfolio** (or your preferred name)
   - Directory: **./** (current directory)
   - Override settings? **No**

#### Option B: Vercel Dashboard
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Vercel will auto-detect it's a Vite project
5. Click "Deploy"

### Step 3: Configure Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `bemnet.dev`)

### Step 4: Environment Variables (If Needed)

If you add environment variables later:
1. Go to project settings in Vercel
2. Add variables in "Environment Variables" section
3. Redeploy the project

## 🔧 Build Configuration

Your project is configured with:

### `vercel.json`
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### `vite.config.ts`
- Optimized for production builds
- Code splitting enabled
- Terser minification
- Asset optimization

### Build Commands
- `npm run build` - Production build
- `npm run preview` - Preview production build locally
- `npm run dev` - Development server

## 🧪 Test Locally Before Deployment

1. Install dependencies:
```bash
npm install
```

2. Build for production:
```bash
npm run build
```

3. Preview production build:
```bash
npm run preview
```

4. Open http://localhost:8080 to test

## 📱 Features Ready for Production

✅ **Responsive Design** - Works on all devices
✅ **SEO Optimized** - Meta tags and favicon configured
✅ **Performance Optimized** - Code splitting and minification
✅ **Live Project Links** - All demo buttons functional
✅ **Contact Forms** - Ready for backend integration
✅ **Smooth Animations** - Optimized for production
✅ **Professional Content** - Real projects and experience

## 🎯 Post-Deployment Checklist

- [ ] Test all navigation links
- [ ] Verify all Live Demo buttons work
- [ ] Check contact form functionality
- [ ] Test on mobile devices
- [ ] Verify favicon displays correctly
- [ ] Check page load speed
- [ ] Test social media links

## 🔄 Continuous Deployment

Once connected to Git:
- Every push to `main` branch = automatic deployment
- Preview deployments for pull requests
- Easy rollback to previous versions

## 📊 Analytics (Optional)

Add Vercel Analytics:
1. Go to project settings
2. Enable Vercel Analytics
3. Add tracking code to your app

## 🆘 Troubleshooting

### Build Fails
- Check `package.json` scripts
- Verify all dependencies are installed
- Check for TypeScript errors: `npm run lint`

### 404 Errors
- Ensure `vercel.json` has proper rewrites
- Check that all routes are handled by React Router

### Performance Issues
- Check Vite build output for warnings
- Optimize images and assets
- Review bundle size in Vercel dashboard

## 🎉 Success!

Your portfolio will be live at: `https://your-project-name.vercel.app`

Share your portfolio and start getting clients! 🚀
