# Railway Deployment Instructions

This guide will help you deploy the Research Opportunities website to Railway.

## Prerequisites

1. A Railway account (sign up at https://railway.app)
2. GitHub account (if deploying from a repository)
3. Node.js installed locally (for testing)

## Deployment Steps

### Option 1: Deploy from GitHub Repository

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Railway**
   - Go to https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Authorize Railway to access your GitHub account
   - Select your repository

3. **Configure Build Settings**
   Railway should auto-detect the project, but verify these settings:
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npx serve -s dist -l $PORT --single`
   - **Root Directory**: `.` (project root)

4. **Add Environment Variables** (if needed)
   - Currently, no environment variables are required
   - If you add API keys or other secrets later, add them in Railway's Variables tab

5. **Deploy**
   - Railway will automatically build and deploy your app
   - You'll get a URL like `https://your-app-name.up.railway.app`

### Option 2: Deploy using Railway CLI

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Initialize Railway Project**
   ```bash
   railway init
   ```

4. **Deploy**
   ```bash
   railway up
   ```

## Build Configuration

The project uses the following build configuration:

- **Framework**: Vite + React + TypeScript
- **Build Output**: `dist/` directory
- **Static Server**: `serve` package
- **Port**: Uses Railway's `$PORT` environment variable

## Railway Configuration File

You can create a `railway.json` file (optional) for custom configuration:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build"
  },
  "deploy": {
    "startCommand": "npx serve -s dist -l $PORT --single",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

## Post-Deployment

1. **Verify Deployment**
   - Visit your Railway URL
   - Test the search and filter functionality
   - Check that images load correctly (or show placeholders)

2. **Custom Domain** (Optional)
   - Go to your project settings in Railway
   - Add a custom domain
   - Update DNS records as instructed

3. **Monitor Logs**
   - Use Railway's dashboard to view application logs
   - Monitor for any errors or issues

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify Node.js version (Railway uses Node 18+ by default)
- Check build logs in Railway dashboard

### App Doesn't Start
- Verify the start command: `npx serve -s dist -l $PORT --single`
- Check that `dist/` folder exists after build
- Review Railway logs for errors

### Images Not Loading
- Ensure images are in `public/images/` folder
- Check image file names match opportunity IDs
- Verify image paths in browser console

### Static Files Not Serving
- Ensure `serve` package is installed (it's in devDependencies)
- Check that `dist/` contains all static assets
- Verify `serve -s dist --single` command is correct (--single flag enables SPA routing)

## Local Testing

Before deploying, test the production build locally:

```bash
# Build the project
npm run build

# Test the production build
npx serve -s dist -l 3000 --single
```

Visit `http://localhost:3000` to verify everything works.

## Updating the Excel Data

When you update `student_research_opportunities.xlsx`:

1. Run the Excel processor locally:
   ```bash
   npm run process-excel
   ```

2. Commit the updated `src/data/opportunities.json` file

3. Push to GitHub (Railway will auto-deploy)

## Notes

- Railway provides free tier with generous limits
- The app is statically served, so it's very fast and cost-effective
- No database required - all data is in JSON files
- Images should be optimized before adding to `public/images/`

