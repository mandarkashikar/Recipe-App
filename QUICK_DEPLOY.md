# Quick Deployment Guide

## Fastest Option: Render (Free Tier)

### Step 1: Prepare Your Code
```bash
# Make sure you're in the project directory
cd /Users/mandar/Documents/Beginner

# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create a GitHub repository and push
# (Go to github.com, create a new repo, then:)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Render

1. **Go to https://render.com** and sign up (free)

2. **Click "New +" → "Web Service"**

3. **Connect your GitHub repository**

4. **Configure:**
   - **Name:** recipe-app (or your choice)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

5. **Click "Create Web Service"** - Render will deploy automatically

### Step 3: Add Your Custom Domain

1. In your Render service dashboard, go to **Settings** → **Custom Domains**

2. Click **Add Custom Domain**

3. Enter your domain (e.g., `yourdomain.com`)

4. Render will show you DNS records to add:
   - **Type:** CNAME
   - **Name:** `www` (or `@` if your DNS provider supports it)
   - **Value:** `your-app-name.onrender.com`

5. **Add the DNS record** in your domain registrar (GoDaddy, Namecheap, etc.)

6. Wait 5-60 minutes for DNS to propagate

7. Render will automatically provision an SSL certificate (HTTPS)

### That's it! Your app will be live at your domain.

---

## Alternative: Railway (Even Simpler)

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects everything - no configuration needed!
6. Add your domain in project settings → Domains
7. Configure DNS as shown

---

## Need More Details?

See `DEPLOYMENT.md` for:
- Detailed instructions for all platforms
- VPS deployment guide
- Troubleshooting tips
- DNS configuration details

