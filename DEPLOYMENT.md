# Deployment Guide

This guide covers deploying your Recipe Recommendation App to various hosting platforms.

## Prerequisites

- A domain name (you mentioned you have one)
- Git repository (initialize with `git init` if not already done)
- Node.js installed locally

---

## Option 1: Render (Recommended - Free Tier Available)

Render is beginner-friendly and offers a free tier.

### Steps:

1. **Create a Render Account**
   - Go to https://render.com
   - Sign up for a free account

2. **Connect Your Repository**
   - Push your code to GitHub/GitLab/Bitbucket
   - In Render dashboard, click "New +" → "Web Service"
   - Connect your repository

3. **Configure the Service**
   - **Name:** recipe-recommendation-app (or your choice)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or paid if you prefer)

4. **Add Custom Domain**
   - Go to your service settings
   - Click "Custom Domains"
   - Add your domain
   - Follow DNS configuration instructions (add CNAME record)

5. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy your app

**Note:** The database file (`recipes.db`) will be recreated on first deployment.

---

## Option 2: Railway

Railway is another excellent option with a simple deployment process.

### Steps:

1. **Create a Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure**
   - Railway auto-detects Node.js
   - It will run `npm install` and `npm start` automatically
   - No additional configuration needed

4. **Add Custom Domain**
   - Go to project settings
   - Click "Domains"
   - Add your custom domain
   - Configure DNS as instructed

5. **Deploy**
   - Railway automatically deploys on every git push

---

## Option 3: Heroku

Heroku is a popular platform with a free tier (limited hours).

### Steps:

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Or download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

4. **Deploy**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

5. **Add Custom Domain**
   ```bash
   heroku domains:add www.yourdomain.com
   heroku domains:add yourdomain.com
   ```
   Then configure your DNS:
   - Add CNAME record: `www` → `your-app-name.herokuapp.com`
   - Add ALIAS/ANAME record for root domain (or use DNS provider's domain forwarding)

---

## Option 4: DigitalOcean App Platform

DigitalOcean offers a simple deployment platform.

### Steps:

1. **Create DigitalOcean Account**
   - Go to https://www.digitalocean.com
   - Sign up

2. **Create App**
   - Go to App Platform
   - Click "Create App"
   - Connect your GitHub repository

3. **Configure**
   - **Type:** Web Service
   - **Build Command:** `npm install`
   - **Run Command:** `npm start`
   - **Environment Variables:** None needed (PORT is auto-set)

4. **Add Custom Domain**
   - In app settings, go to "Domains"
   - Add your domain
   - Configure DNS records as shown

5. **Deploy**
   - Click "Create Resources"
   - DigitalOcean will build and deploy

---

## Option 5: VPS (Virtual Private Server)

If you prefer more control, deploy to a VPS like DigitalOcean Droplet, Linode, or Vultr.

### Steps:

1. **Create a VPS**
   - Choose a provider (DigitalOcean, Linode, Vultr, etc.)
   - Create an Ubuntu 22.04 droplet/server
   - Note your server's IP address

2. **SSH into Your Server**
   ```bash
   ssh root@your-server-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   ```

5. **Clone Your Repository**
   ```bash
   git clone https://github.com/yourusername/your-repo.git
   cd your-repo
   npm install
   ```

6. **Start with PM2**
   ```bash
   pm2 start server.js --name recipe-app
   pm2 save
   pm2 startup  # Follow instructions to enable auto-start
   ```

7. **Install Nginx (Reverse Proxy)**
   ```bash
   sudo apt update
   sudo apt install nginx
   ```

8. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/yourdomain.com
   ```
   
   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

9. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/yourdomain.com /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

10. **Configure DNS**
    - Point your domain's A record to your server's IP address
    - Add CNAME for www subdomain

11. **Setup SSL with Let's Encrypt**
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
    ```

---

## DNS Configuration

Regardless of which platform you choose, you'll need to configure DNS:

### For CNAME-based platforms (Render, Railway, Heroku):
- Add a **CNAME** record:
  - **Name:** `www` (or `@` for root domain if supported)
  - **Value:** `your-app-name.onrender.com` (or platform's provided domain)

### For A record (VPS):
- Add an **A** record:
  - **Name:** `@` (or blank)
  - **Value:** Your server's IP address
- Add **CNAME** for www:
  - **Name:** `www`
  - **Value:** `yourdomain.com`

---

## Post-Deployment Checklist

- [ ] App is accessible via your custom domain
- [ ] HTTPS/SSL is enabled (most platforms do this automatically)
- [ ] Database is initialized (should happen on first start)
- [ ] All recipes are loading correctly
- [ ] Test all modes (Quick, Comfort, Healthy, Dessert)

---

## Troubleshooting

### Database Issues
- The database file is created automatically on first run
- If recipes don't appear, check server logs for database errors

### Port Issues
- The app uses `process.env.PORT` which is automatically set by hosting platforms
- For VPS, ensure your reverse proxy (Nginx) is configured correctly

### Static Files Not Loading
- Ensure `public` folder is in the correct location
- Check that Express static middleware is configured

### Domain Not Working
- Wait 24-48 hours for DNS propagation
- Use `dig yourdomain.com` or online DNS checker to verify DNS records
- Ensure SSL certificate is properly configured

---

## Environment Variables

The app currently uses:
- `PORT` - Automatically set by hosting platforms (defaults to 3000 locally)

You can add more environment variables if needed in the future.

---

## Need Help?

- Check your hosting platform's documentation
- Review server logs in your platform's dashboard
- Ensure all dependencies are in `package.json`

