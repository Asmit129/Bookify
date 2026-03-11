# 🚀 Bookify Deployment Guide

Complete guide to deploying your Bookify e-commerce platform to production.

---

## 📋 Pre-Deployment Checklist

### Backend Preparation
```bash
# 1. Create production .env
cd backend
nano .env  # or use your editor

# 2. Content for production .env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookify-prod
JWT_SECRET=generate-a-long-random-string-here-at-least-32-chars
PORT=5000
NODE_ENV=production

# 3. Install production dependencies
npm ci  # Clean install (instead of npm install)

# 4. Test production build
npm run build  # If you have build script
npm start      # Test it works

# 5. Verify all endpoints work:
# GET /api/health
# GET /api/products
# POST /api/orders (with test data)
```

### Frontend Preparation
```bash
# 1. Create production .env
cd Bookify
nano .env

# 2. Content for production .env:
# Update this to your deployed backend URL
VITE_API_URL=https://your-backend-domain.com/api

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview

# 5. Test all features work properly
# - Browse products
# - Search/filter
# - Add to cart
# - Checkout
# - Order confirmation
```

---

## 🔧 Deployment Option 1: Heroku (Recommended for Beginners)

### Deploy Backend to Heroku

```bash
# 1. Install Heroku CLI
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# 2. Login to Heroku
heroku login

# 3. Create Heroku app
cd backend
heroku create your-app-name-backend

# 4. Set environment variables
heroku config:set MONGODB_URI=your-mongodb-url
heroku config:set JWT_SECRET=your-secret
heroku config:set NODE_ENV=production

# 5. Deploy
git push heroku main

# 6. View logs
heroku logs --tail

# 7. Get backend URL
heroku open  # Note the URL
```

### Deploy Frontend to Netlify

```bash
# 1. Build frontend
cd Bookify
npm run build

# 2. Install Netlify CLI
npm install -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=dist

# 4. In Netlify dashboard, set environment variable:
# VITE_API_URL=your-heroku-backend-url

# 5. Redeploy with updated env
netlify deploy --prod --dir=dist
```

---

## 🚀 Deployment Option 2: Vercel + Railway

### Deploy Backend to Railway

```bash
# 1. Go to railway.app and sign up
# 2. Create new project → Deploy from GitHub → Select backend folder
# 3. Add environment variables in Railway dashboard:
#    - MONGODB_URI=your-url
#    - JWT_SECRET=your-secret
#    - NODE_ENV=production
# 4. Railway auto-deploys on push
# 5. Get your Railway backend URL
```

### Deploy Frontend to Vercel

```bash
# 1. Go to vercel.com and sign up
# 2. Import GitHub repository
# 3. Select Bookify folder as root
# 4. Add environment variable:
#    - VITE_API_URL=your-railway-backend-url
# 5. Deploy and it's live!
```

---

## 🚀 Deployment Option 3: AWS + MongoDB Atlas

### Setup MongoDB Atlas (Cloud Database)

```
1. Go to mongodb.com/cloud/atlas
2. Create account
3. Create free cluster
4. Create database user with password
5. Whitelist your IP address
6. Get connection string: mongodb+srv://user:pass@cluster.mongodb.net/bookify
```

### Deploy Backend to AWS EC2

```bash
# 1. Create EC2 instance (Ubuntu 20.04)
# 2. SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install PM2 (process manager)
sudo npm install -g pm2

# 5. Clone your repo
git clone https://github.com/your-username/bookify.git
cd bookify/backend

# 6. Install dependencies
npm install

# 7. Create .env with production variables
nano .env

# 8. Start with PM2
pm2 start server.js --name bookify-backend
pm2 startup
pm2 save

# 9. Setup Nginx reverse proxy
sudo apt-get install nginx
# Configure Nginx to forward requests to localhost:5000

# 10. Get SSL certificate
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com

# Your backend is now live!
```

### Deploy Frontend to AWS S3 + CloudFront

```bash
# 1. Build frontend
cd Bookify
npm run build

# 2. Create S3 bucket in AWS Console
# 3. Enable static website hosting
# 4. Upload dist folder contents to S3
# 5. Create CloudFront distribution pointing to S3
# 6. Your frontend is now live on CloudFront URL!
```

---

## 🌐 Custom Domain Setup

### Add Your Domain

```bash
# For most platforms:
# 1. Buy domain from Namecheap, GoDaddy, etc.
# 2. Point DNS to your hosting provider
# 3. Update VITE_API_URL in frontend env variables
# 4. Redeploy frontend

# Example DNS records:
A Record: your-domain.com    → your-hosting-ip
CNAME:    www.your-domain.com → your-domain.com
```

---

## 🔐 Production Security Setup

### Essential Security Measures

```bash
# 1. Update CORS in backend
# server.js:
app.use(cors({
  origin: 'https://your-domain.com',  // Only your frontend
  credentials: true
}));

# 2. Add helmet for security headers
npm install helmet
// In server.js
import helmet from 'helmet';
app.use(helmet());

# 3. Add rate limiting
npm install express-rate-limit
// Prevent abuse

# 4. Update API URL in frontend
# .env: VITE_API_URL=https://your-api-domain.com/api

# 5. Enable HTTPS everywhere
# Use Let's Encrypt (free) or AWS Certificate Manager

# 6. Set secure environment variables
# Never commit .env files
```

### .env Security Checklist
```
✅ Never commit .env to git
✅ Use .env.example with fake values
✅ Rotate JWT_SECRET regularly
✅ Use strong random passwords
✅ Change MongoDB password for production
✅ Use IP whitelist if possible
✅ Monitor access logs
```

---

## 📊 Post-Deployment Testing

### Verify Everything Works

```
1. **Website Access**
   - [ ] Frontend loads on custom domain
   - [ ] No CORS errors in console
   - [ ] API requests succeed

2. **Core Functionality**
   - [ ] Browse products
   - [ ] Search works
   - [ ] Filters work
   - [ ] Add to cart works
   - [ ] Checkout works
   - [ ] Order created successfully
   - [ ] Order confirmation displays

3. **Database**
   - [ ] Products saved correctly
   - [ ] Orders saved correctly
   - [ ] Can query all endpoints

4. **Performance**
   - [ ] Page loads within 3 seconds
   - [ ] API responses < 500ms
   - [ ] No console errors
   - [ ] Mobile responsive

5. **Error Handling**
   - [ ] 404 pages work
   - [ ] Error messages display
   - [ ] Invalid inputs rejected
```

---

## 📈 Scaling & Monitoring

### Add Monitoring

```bash
# 1. Backend monitoring
npm install @sentry/node  # Error tracking
npm install winston        # Logging

# 2. Frontend monitoring
npm install @sentry/react  # Frontend errors

# 3. Database monitoring
# MongoDB Atlas has built-in monitoring
# Check in Atlas dashboard

# 4. Uptime monitoring
# Use services like:
# - UptimeRobot.com (free)
# - Pingdom.com
# - StatusCake.com
```

### Scaling Tips

```
Frontend:
- Use CDN (CloudFront, Cloudflare)
- Enable caching headers
- Compress assets
- Lazy load images

Backend:
- Add database indexing
- Implement Redis caching
- Use load balancers
- Monitor database performance

Database:
- Regular backups
- Index frequently queried fields
- Monitor disk usage
- Clean old orders periodically
```

---

## 🐛 Troubleshooting Production Issues

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| CORS errors | Check origin in server.js matches frontend URL |
| API not accessible | Check security groups/firewall rules |
| Products not loading | Verify MongoDB connection string |
| Cart data lost | Check if localStorage working in production |
| Slow performance | Enable caching, optimize queries |
| Crashes after deploy | Check logs with `heroku logs --tail` or platform logs |
| SSL certificate issues | Use certbot or platform's free SSL (Heroku, Vercel have it) |

### Debug Commands

```bash
# Check backend logs
heroku logs --tail              # Heroku
railway logs                    # Railway
pm2 logs bookify-backend        # PM2

# Test API directly
curl https://your-api.com/api/health
curl https://your-api.com/api/products

# Check MongoDB connection
# In MongoDB Atlas → Network Access → Check IP whitelist
```

---

## 💾 Backup Strategy

### Daily Backups

```bash
# MongoDB automatic backups
# - Atlas provides free backup snapshots
# - Dashboard → Backup → Configure backup

# Frontend backups
# - GitHub is your backup (always push code)
# - Vercel/Netlify store deployments

# Database backup script
# Add to cron job (runs daily):
#!/bin/bash
mongodump --uri "mongodb+srv://..." --out /backups/$(date +%Y%m%d)
# Upload to S3 or cloud storage
```

---

## 📱 Monitoring URLs

Save these for quick access:

```
Frontend: https://your-domain.com
Backend API: https://api.your-domain.com/api/health
MongoDB Atlas: https://www.mongodb.com/cloud/atlas → your-cluster

Analytics/Monitoring:
- Sentry: https://sentry.io
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Heroku: https://www.heroku.com
- Vercel: https://vercel.com
- Railway: https://railway.app
```

---

## ✅ Final Checklist Before Going Live

- [ ] Backend deployed and tested
- [ ] Frontend deployed and tested
- [ ] Custom domain configured
- [ ] SSL certificate installed
- [ ] Environment variables set correctly
- [ ] Database backups configured
- [ ] Monitoring set up
- [ ] Error tracking enabled
- [ ] Performance metrics visible
- [ ] Security headers added
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] API endpoints documented
- [ ] Team trained on deployment
- [ ] Rollback plan documented

---

## 🎉 You're Live!

Your Bookify e-commerce platform is now live and ready to serve customers!

### Next Steps:
1. Monitor performance and errors
2. Gather user feedback
3. Plan new features
4. Scale infrastructure as needed
5. Add payment gateway (Stripe/PayPal)
6. Implement user accounts
7. Optimize content and marketing

---

## 📞 Support & Resources

- **Heroku Docs**: devcenter.heroku.com
- **Vercel Docs**: vercel.com/docs
- **Railway Docs**: railway.app/docs
- **AWS Docs**: aws.amazon.com/documentation
- **MongoDB Docs**: mongodb.com/docs
- **Express Docs**: expressjs.com
- **React Docs**: react.dev

---

**Congratulations on your deployment! 🚀 Now grow your bookstore! 📚**
