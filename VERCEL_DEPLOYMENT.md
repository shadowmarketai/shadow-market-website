# Deploy to Vercel (Recommended - FREE!)

## Why Vercel Instead of Hostinger?

**Vercel is PERFECT for Next.js websites** (it's made by the Next.js team!)

**Benefits**:
- ✅ 100% FREE for hobby projects
- ✅ Zero configuration needed
- ✅ Auto-deploys on every Git push
- ✅ Global CDN (super fast)
- ✅ Free SSL certificate
- ✅ Free custom domain
- ✅ Built specifically for Next.js

**Your Hostinger plan**: Keep it for other projects or cancel to save Rs449/month!

---

## Deploy in 10 Minutes (Super Easy!)

### Step 1: Sign Up for Vercel (2 minutes)

1. Go to: https://vercel.com/signup
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub account
4. Done! You're signed up.

### Step 2: Import Your Repository (3 minutes)

1. Click **"Add New..."** → **"Project"**
2. Find your repository: `shadowmarketai/shadow-market-website`
3. Click **"Import"**

### Step 3: Configure (3 minutes)

**Framework Preset**: Next.js (auto-detected) ✅

**Root Directory**: `./` (leave as is)

**Build Settings**: 
- Build Command: `npm run build` ✅ (auto-detected)
- Output Directory: `.next` ✅ (auto-detected)
- Install Command: `npm install` ✅ (auto-detected)

**Environment Variables**: Click "Add" for each:

```
NEXT_PUBLIC_SITE_URL = https://your-site.vercel.app
NEXT_PUBLIC_WHATSAPP_NUMBER = 919952779992
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = your_maps_key
NEXT_PUBLIC_GOOGLE_PLACE_ID = ChIJxZW49LPxqDsRi3L3gvmxrz8
NEXT_PUBLIC_CAL_LINK = your-username/consultation
NEXT_PUBLIC_TAWK_PROPERTY_ID = your_tawk_property_id
NEXT_PUBLIC_TAWK_WIDGET_ID = your_tawk_widget_id
NEXT_PUBLIC_GA_MEASUREMENT_ID = G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID = your_pixel_id
NEXT_PUBLIC_CLARITY_PROJECT_ID = your_clarity_id
RESEND_API_KEY = re_your_resend_key
CONTACT_EMAIL = sales@shadowmarket.ai
NODE_ENV = production
```

Click **"Deploy"**

### Step 4: Wait for Deployment (2 minutes)

Vercel will:
1. Clone your repository
2. Install dependencies
3. Build your Next.js app
4. Deploy to global CDN

You'll see a progress bar. Wait for "Congratulations!"

### Step 5: Visit Your Site! (Immediately)

Your site is now live at: `https://your-project-name.vercel.app`

**Click "Visit"** to see it!

---

## Add Your Custom Domain (shadowmarket.ai)

### Step 1: Add Domain in Vercel

1. Go to your project in Vercel
2. Click **"Settings"** → **"Domains"**
3. Enter: `shadowmarket.ai`
4. Click **"Add"**

### Step 2: Configure DNS

Vercel will show you DNS records to add. Go to your domain registrar:

**Add these records**:

**For shadowmarket.ai** (root domain):
```
Type: A
Name: @
Value: 76.76.21.21
TTL: Auto
```

**For www.shadowmarket.ai**:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Auto
```

### Step 3: Verify (5-10 minutes)

1. Wait for DNS propagation (5-10 minutes)
2. Vercel will auto-detect and configure SSL
3. Your site will be live at `https://shadowmarket.ai`!

---

## Auto-Deploy on Every Push

**Future updates are automatic!**

1. Make changes locally
2. Commit: `git commit -m "Update"`
3. Push: `git push origin main`
4. **Vercel auto-deploys in 2 minutes!** ✅

You'll get an email when deployment completes.

---

## Free Features You Get

✅ **Unlimited bandwidth**
✅ **Global CDN** (100+ locations)
✅ **Automatic HTTPS/SSL**
✅ **DDoS protection**
✅ **Automatic image optimization**
✅ **Preview deployments** (test before going live)
✅ **Rollback to any version** (instant!)
✅ **Build logs and analytics**
✅ **99.99% uptime SLA**

**Cost**: Rs0 forever! (No credit card needed)

---

## Vercel vs Hostinger Comparison

| Feature | Vercel (Free) | Hostinger Premium (Rs449/mo) |
|---------|---------------|------------------------------|
| **Next.js Support** | ✅ Perfect | ❌ Not included in Premium |
| **Auto-deploy** | ✅ Yes | ❌ Manual |
| **Global CDN** | ✅ 100+ locations | ✅ Basic CDN |
| **SSL Certificate** | ✅ Free auto-renew | ✅ Free |
| **Build time** | ⚡ 1-2 min | ⏱️ 3-5 min |
| **Setup time** | ⚡ 10 min | ⏱️ 30 min |
| **Cost** | **Rs0** | **Rs449/month** |

**Recommendation**: Use Vercel for this Next.js site!

---

## What About Your Hostinger Plan?

**Option 1**: Keep it for other projects (WordPress, PHP sites, etc.)

**Option 2**: Cancel and save Rs449/month
- You can cancel anytime
- Vercel is completely free
- No need for Hostinger for this Next.js site

**Option 3**: Upgrade to Business/Cloud plan (if you need Node.js)
- But Vercel is still better for Next.js!

---

## Troubleshooting

### Build Failed?

**Check build logs in Vercel**:
1. Click on the failed deployment
2. View "Build Logs"
3. Look for errors

**Common issues**:
- Missing environment variables → Add them in Settings
- Node version mismatch → Use Node 20.x (set in package.json)

### Domain Not Working?

**DNS takes time**:
- Wait 10-30 minutes for propagation
- Use https://dnschecker.org to verify

**Wrong DNS records?**:
- Double-check Type, Name, Value
- Remove old A records pointing to other IPs

### Environment Variables Not Working?

**After adding variables**:
1. Go to "Deployments"
2. Click "..." on latest deployment
3. Click "Redeploy"
4. Variables will be applied

---

## Preview Deployments (Amazing Feature!)

**Every push to a branch creates a preview**:

1. Create branch: `git checkout -b test-changes`
2. Make changes
3. Push: `git push origin test-changes`
4. **Vercel creates preview URL**: `https://shadow-market-git-test-changes.vercel.app`
5. Test changes before merging!

**Perfect for testing!**

---

## Vercel Analytics (Optional - Paid)

Vercel offers premium analytics:
- Real user monitoring
- Core Web Vitals
- Page performance
- **Cost**: Rs800/month

**But you already have**:
- ✅ Google Analytics 4 (free)
- ✅ Microsoft Clarity (free)
- ✅ Meta Pixel (free)

So you don't need Vercel Analytics!

---

## Getting API Keys (If You Don't Have Them)

### Google Maps API Key
1. Go to: https://console.cloud.google.com/apis/credentials
2. Create new key (restrict it!)
3. Enable: Maps JavaScript API, Places API

### Cal.com Link
1. Sign up: https://cal.com/signup (free)
2. Create event type: "Free Consultation"
3. Your link: `your-username/consultation`

### Tawk.to IDs
1. Sign up: https://www.tawk.to/sign-up/ (free)
2. Add website
3. Get Property ID and Widget ID from setup code

### Resend API Key
1. Sign up: https://resend.com/signup (free)
2. API Keys → Create
3. Copy key (starts with `re_`)

### Meta Pixel ID
1. Go to: https://business.facebook.com/events_manager
2. Create Pixel
3. Copy Pixel ID

### Microsoft Clarity
1. Sign up: https://clarity.microsoft.com
2. Create project
3. Copy Project ID

---

## Support

**Vercel Documentation**: https://vercel.com/docs
**Next.js on Vercel**: https://nextjs.org/docs/deployment
**Vercel Support**: https://vercel.com/support

---

## Summary

**Time to deploy**: 10 minutes
**Cost**: Rs0 (free forever)
**Difficulty**: Super easy!

**Steps**:
1. Sign up with GitHub
2. Import repository
3. Add environment variables
4. Click deploy
5. Add custom domain (optional)

**Result**: Professional deployment with auto-deploy, global CDN, and free SSL!

---

## Next Steps

1. **Deploy now**: https://vercel.com/new
2. **Add environment variables** from the list above
3. **Configure custom domain** (shadowmarket.ai)
4. **Test your site**
5. **Celebrate!** 🎉

Your website will be faster, easier to manage, and completely free!

---

**Ready to deploy?** Go to: https://vercel.com/new

Select: `shadowmarketai/shadow-market-website`

Click: **Import** → Add env vars → **Deploy**

Done! 🚀
