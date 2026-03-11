# 🚀 Bookify - Quick Reference Guide

**Quick access to essential commands, URLs, and configurations**

---

## 🔥 Essential Commands

### Backend
```bash
cd backend
npm install              # Install dependencies
npm run dev             # Start development server (port 5000)
npm run seed            # Populate database with sample data
npm start               # Start production server
```

### Frontend
```bash
cd Bookify
npm install             # Install dependencies
npm run dev             # Start development server (port 5173)
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run ESLint
```

---

## 📍 Access Points

### Development URLs
```
Frontend:       http://localhost:5173
Backend:        http://localhost:5000
Backend API:    http://localhost:5000/api
MongoDB:        mongodb://localhost:27017
```

### Production URLs (After Deployment)
```
Frontend:       https://your-domain.com
Backend:        https://api.your-domain.com
```

---

## 🔧 Configuration Files

### Backend .env
```
MONGODB_URI=mongodb://localhost:27017/bookify
JWT_SECRET=your-secret-key-here
PORT=5000
NODE_ENV=development
```

### Frontend .env
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📊 API Quick Reference

### Products
```
GET /api/products
  params: page, limit, category, search, sort

GET /api/products/featured

GET /api/products/:id

GET /api/products/categories
```

### Orders
```
POST /api/orders
  body: customer, address, items, subtotal, tax, shipping, total

GET /api/orders/:id

GET /api/orders/order-number/:orderNumber
```

---

## 🗂️ Project Structure at a Glance

```
Bookify/
├── backend/                 # Node.js Express API
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/            # API routes
│   ├── server.js          # Express setup
│   ├── seed.js            # Sample data
│   └── package.json
│
└── Bookify/               # React Frontend
    ├── src/
    │   ├── pages/        # All page components
    │   ├── components/   # UI components
    │   ├── contexts/     # CartContext
    │   ├── services/     # API client
    │   └── App.jsx       # Router setup
    └── package.json
```

---

## 🛒 Shopping Flow

```
1. User browses /shop
   ↓
2. User filters/searches for products
   ↓
3. User clicks product → /product/:id
   ↓
4. User clicks "Add to Cart"
   ↓
5. User clicks cart icon → /cart
   ↓
6. User clicks "Checkout" → /checkout
   ↓
7. User fills form & submits
   ↓
8. API creates order
   ↓
9. Redirect to /order-confirmation/:orderId
   ↓
10. Order confirmation page displays
```

---

## 🔑 Key Features Checklist

### Must Have (All Implemented ✅)
- [x] Home page with featured products
- [x] Product listing with pagination
- [x] Search by product name
- [x] Filter by category
- [x] Product detail page
- [x] Add to cart button
- [x] Shopping cart
- [x] Checkout form
- [x] Order confirmation

### Nice to Have (Partially Prepared)
- [ ] User authentication
- [ ] Payment gateway
- [ ] Order tracking
- [ ] Email notifications
- [ ] Wishlist
- [ ] Product reviews

---

## 📂 Important Files

### Critical Files to Know

**Frontend Routes:**
- `src/App.jsx` - All routes defined here
- `src/contexts/CartContext.jsx` - Cart state logic
- `src/services/api.js` - API calls

**Backend Routes:**
- `routes/products.js` - Product endpoints
- `routes/orders.js` - Order endpoints
- `server.js` - Express configuration

**Models:**
- `models/Product.js` - Product interface
- `models/Order.js` - Order interface

---

## 🎨 Customization Quick Tips

### Change Colors
```jsx
// In component files, change Tailwind classes:
<div className="bg-blue-600">  -->  <div className="bg-purple-600">
```

### Add New Product Fields
```javascript
// In backend/models/Product.js, add to schema:
yourNewField: {
  type: String,
  required: true
}
```

### Add Product to Home Page
```jsx
// In src/pages/Home.jsx, add component:
<YourNewComponent />
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check MongoDB is running |
| API not working | Verify backend running on 5000 |
| No products | Run `npm run seed` |
| Cart not saving | Check localStorage enabled |
| CORS error | Check VITE_API_URL in .env |
| Can't connect to DB | Verify MONGODB_URI in .env |

---

## 📚 Documentation Index

| Document | Use Case |
|----------|----------|
| `README.md` | Start here for overview |
| `QUICKSTART.md` | Get running in 5 mins |
| `SETUP.md` | Detailed setup instructions |
| `FEATURES_CHECKLIST.md` | Complete feature list |
| `DEPLOYMENT_GUIDE.md` | Deploy to production |
| `PROJECT_SUMMARY.md` | Complete project overview |
| `QUICK_REFERENCE.md` | This file - quick lookup |

---

## 🚀 Deployment Quick Links

### Popular Platforms
- **Vercel** (Frontend): vercel.com
- **Railway** (Backend): railway.app
- **MongoDB Atlas** (Database): mongodb.com/cloud/atlas
- **Heroku** (Both): heroku.com
- **AWS** (Both): aws.amazon.com

See `DEPLOYMENT_GUIDE.md` for detailed steps

---

## 💾 Database Seed Data

15 sample books automatically loaded via:
```bash
npm run seed
```

Includes:
- Various genres (Fiction, Non-Fiction, Mystery, etc.)
- Different price ranges ($10-$18)
- Featured products
- Limited offers
- Ratings and reviews

---

## 🎯 Development Workflow

```
1. Start MongoDB (if local)
2. cd backend && npm run dev
3. In new terminal: cd Bookify && npm run dev
4. Open http://localhost:5173
5. Start coding!
6. Changes auto-reload (HMR)
```

---

## ✅ Pre-Deployment Checklist

Before going to production:
- [ ] Update .env files with production URLs
- [ ] Build frontend: `npm run build`
- [ ] Test with `npm run preview`
- [ ] Update VITE_API_URL to backend URL
- [ ] Enable HTTPS
- [ ] Configure CORS for your domain
- [ ] Setup database backups
- [ ] Test all checkout flow
- [ ] Add error monitoring (Sentry)

---

## 📞 Quick Support

**Common Questions:**

**Q: How do I add more products?**
A: Edit `backend/seed.js` and run `npm run seed`

**Q: How do I change the homepage?**
A: Edit `src/pages/Home.jsx`

**Q: Where's the shopping cart logic?**
A: In `src/contexts/CartContext.jsx`

**Q: How do I deploy?**
A: Follow `DEPLOYMENT_GUIDE.md`

---

## 🔒 Security Reminders

- ✅ Don't commit `.env` files
- ✅ Use `.env.example` with fake values  
- ✅ Change JWT_SECRET for production
- ✅ Use strong MongoDB password
- ✅ Enable HTTPS in production
- ✅ Add rate limiting before launch

---

**Bookmark this page for quick reference!** 🔖

Need more details? Check the full documentation files mentioned above.
