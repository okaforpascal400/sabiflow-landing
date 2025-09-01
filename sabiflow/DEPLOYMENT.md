
# Complete Deployment Guide

This guide provides step-by-step instructions for deploying the SabiFlow landing page to production using Vercel and Cloudflare.

## Prerequisites

- GitHub account
- Vercel account (free)
- Domain `sabiflow.com.ng` registered and managed through Cloudflare
- Basic understanding of DNS settings

## Step 1: Prepare Your Code

1. **Final Code Review**
   ```bash
   npm start
   # Test all pages and functionality locally
   npm run build
   # Ensure build completes without errors
   ```

2. **Environment Variables** (if needed)
   Create `.env` file for any environment-specific variables:
   ```
   REACT_APP_GOOGLE_SHEETS_URL=your_google_apps_script_url
   ```

## Step 2: Git Repository Setup

1. **Initialize Git Repository**
   ```bash
   cd /path/to/sabiflow
   git init
   git add .
   git commit -m "Initial commit: SabiFlow landing page"
   ```

2. **Create GitHub Repository**
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name: `sabiflow-landing`
   - Description: "SabiFlow Payment Automation Landing Page"
   - Set as Private (recommended for client projects)
   - Click "Create repository"

3. **Push to GitHub**
   ```bash
   git branch -M main
   git remote add origin https://github.com/yourusername/sabiflow-landing.git
   git push -u origin main
   ```

## Step 3: Vercel Deployment

1. **Connect Vercel to GitHub**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import the `sabiflow-landing` repository

2. **Configure Build Settings**
   Vercel should auto-detect the React app, but verify:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

3. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete (2-3 minutes)
   - You'll get a URL like `https://sabiflow-landing.vercel.app`

## Step 4: Custom Domain Setup

1. **Add Domain in Vercel**
   - In your Vercel project dashboard
   - Go to "Settings" → "Domains"
   - Click "Add"
   - Enter `sabiflow.com.ng`
   - Also add `www.sabiflow.com.ng`

2. **Get DNS Configuration Details**
   Vercel will provide you with:
   - CNAME record for apex domain (@)
   - CNAME record for www subdomain

## Step 5: Cloudflare DNS Configuration

1. **Login to Cloudflare Dashboard**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Select your domain `sabiflow.com.ng`

2. **Configure DNS Records**
   - Go to "DNS" → "Records"
   - Delete any existing A or CNAME records for @ and www
   - Add new records:

   **For Apex Domain:**
   ```
   Type: CNAME
   Name: @
   Target: cname.vercel-dns.com
   Proxy status: DNS Only (gray cloud)
   ```

   **For WWW Subdomain:**
   ```
   Type: CNAME
   Name: www
   Target: cname.vercel-dns.com
   Proxy status: DNS Only (gray cloud)
   ```

3. **Wait for Propagation**
   - DNS propagation can take 5-24 hours
   - Check status with: `nslookup sabiflow.com.ng`

## Step 6: SSL/TLS Configuration

1. **Cloudflare SSL Settings**
   - Go to "SSL/TLS" → "Overview"
   - Set encryption mode to "Full (strict)"
   - Enable "Always Use HTTPS"

2. **Verify SSL Certificate**
   - Check that `https://sabiflow.com.ng` loads with a valid certificate
   - Both apex and www versions should work

## Step 7: Final Optimizations

1. **Cloudflare Page Rules**
   Create rule to redirect www to apex domain:
   ```
   URL Pattern: www.sabiflow.com.ng/*
   Setting: Forwarding URL
   Status Code: 301
   Destination: https://sabiflow.com.ng/$1
   ```

2. **Performance Settings**
   In Cloudflare:
   - Enable "Auto Minify" for HTML, CSS, JS
   - Enable "Rocket Loader" for faster loading
   - Set Browser Cache TTL to "8 days"

3. **Security Headers**
   Already configured in `vercel.json`:
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - X-XSS-Protection: 1; mode=block

## Step 8: Google Sheets Integration

1. **Create Google Apps Script**
   - Go to [script.google.com](https://script.google.com)
   - Create new project: "SabiFlow Contact Form"
   - Replace default code with:

   ```javascript
   function doPost(e) {
     try {
       const data = JSON.parse(e.postData.contents);
       
       // Open or create spreadsheet
       const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getActiveSheet();
       
       // Add headers if first row
       if (sheet.getLastRow() === 0) {
         sheet.getRange(1, 1, 1, 7).setValues([
           ['Timestamp', 'Name', 'Email', 'Company', 'Phone', 'Package', 'Message']
         ]);
       }
       
       // Add form data
       sheet.appendRow([
         new Date(),
         data.name,
         data.email,
         data.company,
         data.phone,
         data.package,
         data.message
       ]);
       
       return ContentService
         .createTextOutput(JSON.stringify({result: 'success'}))
         .setMimeType(ContentService.MimeType.JSON);
       
     } catch (error) {
       return ContentService
         .createTextOutput(JSON.stringify({result: 'error', error: error.toString()}))
         .setMimeType(ContentService.MimeType.JSON);
     }
   }
   ```

2. **Deploy the Script**
   - Click "Deploy" → "New deployment"
   - Type: "Web app"
   - Execute as: "Me"
   - Access: "Anyone"
   - Copy the web app URL

3. **Update Contact Form**
   - In `src/sections/Contact.js`
   - Replace `YOUR_SCRIPT_ID` with your actual script URL
   - Test the form submission

## Step 9: Analytics Setup (Optional)

1. **Google Analytics**
   - Create GA4 property for sabiflow.com.ng
   - Add tracking code to `public/index.html`

2. **Vercel Analytics**
   - Enable in Vercel dashboard under "Analytics"
   - Provides performance insights

## Step 10: Testing & Verification

1. **Functionality Testing**
   ```bash
   # Test all pages load correctly
   curl -I https://sabiflow.com.ng
   curl -I https://sabiflow.com.ng/blog
   curl -I https://sabiflow.com.ng/blog/paystack-automation-guide
   ```

2. **Mobile Responsiveness**
   - Test on various devices
   - Use browser dev tools for responsive testing

3. **Performance Testing**
   - Use Google PageSpeed Insights
   - Aim for scores above 90

4. **Contact Form Testing**
   - Submit a test form
   - Verify data appears in Google Sheets

## Troubleshooting

### Common Issues

1. **DNS Not Propagating**
   ```bash
   # Check DNS status
   nslookup sabiflow.com.ng
   dig sabiflow.com.ng
   ```

2. **SSL Certificate Issues**
   - Ensure Cloudflare SSL is set to "Full (strict)"
   - Wait 24 hours for certificate provisioning

3. **Form Not Submitting**
   - Check Google Apps Script permissions
   - Verify CORS settings in script

4. **Images Not Loading**
   - Check file paths in `public/images/`
   - Ensure case-sensitive naming

### Performance Optimization

1. **If Load Times Are Slow**
   - Enable Cloudflare caching
   - Optimize images (use WebP format)
   - Consider lazy loading for images

2. **If Mobile Performance Is Poor**
   - Test with slower 3G connections
   - Reduce JavaScript bundle size
   - Optimize CSS delivery

## Maintenance

### Regular Tasks

1. **Monthly Checks**
   - Verify all links work
   - Test contact form
   - Check analytics for errors

2. **Quarterly Updates**
   - Update dependencies: `npm update`
   - Review and update blog content
   - Check for security updates

3. **Annual Tasks**
   - Review and renew domain registration
   - Update business information
   - Performance audit and optimization

## Support Contacts

For deployment issues:
- **Technical Support**: hello@sabiflow.com.ng
- **Emergency**: +234 803 387 8681 (WhatsApp)

---

**Deployment Complete! 🚀**

Your SabiFlow landing page should now be live at https://sabiflow.com.ng with full functionality, SSL security, and optimized performance.
