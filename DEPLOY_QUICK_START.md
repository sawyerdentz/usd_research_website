# Quick Start: Deploy to Railway

## Step-by-Step Guide

### 1. Push Your Code to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for Railway deployment"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Railway

**Option A: Using Railway Website (Easiest)**

1. Go to https://railway.app
2. Sign up or log in (you can use GitHub to sign in)
3. Click **"New Project"**
4. Select **"Deploy from GitHub repo"**
5. Authorize Railway to access your GitHub account
6. Select your repository
7. Railway will automatically detect it's a Node.js project

**Option B: Using Railway CLI**

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

### 3. Configure Build Settings

Railway should auto-detect, but verify these settings in your project settings:

- **Build Command**: `npm install && npm run build`
- **Start Command**: `npx serve -s dist -l $PORT --single`
- **Root Directory**: `.` (leave as default)

### 4. Your Site is Live!

Railway will give you a URL like:
- `https://your-app-name.up.railway.app`

## Important Notes

✅ **The `--single` flag is crucial** - it enables single-page app routing so your detail pages work correctly

✅ **All your images** in `public/images/` will be automatically included

✅ **Railway auto-deploys** when you push to GitHub

## Test Locally First (Optional)

Before deploying, test the production build:

```bash
npm run build
npx serve -s dist -l 3000 --single
```

Visit http://localhost:3000 to make sure everything works.

## Troubleshooting

**If the site doesn't load:**
- Check Railway logs in the dashboard
- Verify the start command includes `--single`
- Make sure `serve` is in your `package.json` (it should be in devDependencies)

**If images don't show:**
- Images must be in `public/images/` folder
- File names must match opportunity IDs exactly

**If routing doesn't work:**
- Make sure start command has `--single` flag
- This enables client-side routing for React Router

## That's It!

Your website should now be live on Railway! 🚀

