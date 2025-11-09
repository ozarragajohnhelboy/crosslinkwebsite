# Vercel Deployment Guide

## Step 1: Install Vercel CLI (Optional but Recommended)

```bash
npm install -g vercel
```

## Step 2: Deploy via GitHub (Recommended)

### Option A: Deploy via Vercel Dashboard

1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com/
   - Sign up/Login with your GitHub account

3. **Import Project:**
   - Click **"Add New Project"**
   - Select your GitHub repository: `ozarragajohnhelboy/CrossLink-Website`
   - Click **"Import"**

4. **Configure Project:**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `./` (leave as is)
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

5. **Add Environment Variables:**
   - Click **"Environment Variables"**
   - Add these three variables:
     ```
     VITE_EMAILJS_SERVICE_ID = your_service_id
     VITE_EMAILJS_TEMPLATE_ID = your_template_id
     VITE_EMAILJS_PUBLIC_KEY = your_public_key
     ```
   - Make sure to add them for **Production**, **Preview**, and **Development**

6. **Deploy:**
   - Click **"Deploy"**
   - Wait for build to complete (2-3 minutes)
   - Your site will be live at: `https://crosslink-website.vercel.app`

### Option B: Deploy via CLI

1. **Login to Vercel:**
   ```bash
   vercel login
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - When asked about environment variables, add them:
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`

3. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

## Step 3: Configure Custom Domain (Optional)

1. Go to your project in Vercel Dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `crosslink.com`)
4. Follow DNS configuration instructions

## Step 4: Environment Variables Setup

**IMPORTANT:** Make sure to add your EmailJS credentials in Vercel:

1. Go to **Project Settings** → **Environment Variables**
2. Add these variables:
   - `VITE_EMAILJS_SERVICE_ID` = `your_service_id`
   - `VITE_EMAILJS_TEMPLATE_ID` = `your_template_id`
   - `VITE_EMAILJS_PUBLIC_KEY` = `your_public_key`
3. Select **Production**, **Preview**, and **Development**
4. Click **"Save"**
5. **Redeploy** your project for changes to take effect

## Step 5: Verify Deployment

1. Visit your deployed URL
2. Test the contact form
3. Check if emails are being sent correctly

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Make sure all dependencies are in `package.json`
- Verify `vite.config.js` is correct

### Environment Variables Not Working
- Make sure variable names start with `VITE_`
- Redeploy after adding environment variables
- Check Vercel logs for errors

### 404 Errors on Routes
- The `vercel.json` file handles this with rewrites
- Make sure `vercel.json` is in the root directory

## Notes

- Vercel automatically deploys on every push to `main` branch
- Preview deployments are created for pull requests
- Free tier includes:
  - Unlimited deployments
  - 100GB bandwidth/month
  - Automatic SSL certificates
  - Global CDN

