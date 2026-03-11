# 🚀 Bookify Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites
- [Node.js](https://nodejs.org/) (version 16+)
- [MongoDB](https://www.mongodb.com/) (free cloud option available)

---

## ⚡ 5-Minute Setup

### Step 1: MongoDB Setup (Choose One)

**Option A: Cloud (Easiest)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up → Create cluster → Get connection string
3. Copy: `mongodb+srv://username:password@cluster.mongodb.net/bookify`

**Option B: Local Database**
1. [Download & Install MongoDB](https://www.mongodb.com/try/download/community)
2. Start service: `mongod`
3. Use: `mongodb://localhost:27017/bookify`

### Step 2: Backend (2 minutes)

```bash
cd backend
npm install
echo "MONGODB_URI=your_connection_string_here
PORT=5000
JWT_SECRET=secret123
NODE_ENV=development" > .env
npm run seed
npm run dev
```

✅ Backend running on: `http://localhost:5000`

### Step 3: Frontend (2 minutes)

```bash
cd Bookify
npm install
echo "VITE_API_URL=http://localhost:5000/api" > .env
npm run dev
```

✅ Frontend running on: `http://localhost:5173`

### Step 4: Test It!
Open browser → `http://localhost:5173` → Start shopping! 🎉

---

## 🎯 What to Test First

1. **Browse Products** → Click "Shop" menu
2. **Search** → Use search bar at top
3. **Filter** → Select category on left
4. **View Product** → Click on any product card
5. **Add to Cart** → Click "Add to Cart" button
6. **Checkout** → Click cart icon → "Go to checkout"
7. **Complete Order** → Fill form and submit
8. **See Confirmation** → View order details

---

## 🔧 Troubleshooting

### Backend won't start?
```bash
# Check MongoDB is running
# Windows: Services → MongoDB
# Mac: brew services list

# Or use cloud MongoDB (Atlas)
```

### Frontend shows API errors?
1. Check backend is running on port 5000
2. Verify VITE_API_URL in frontend/.env
3. Open browser console (F12) for error details

### No products showing?
```bash
cd backend
npm run seed
```

---

## 📁 Key Files to Know

```
Frontend:
- src/contexts/CartContext.jsx    → Cart state
- src/pages/Shop.jsx              → Product listing
- src/pages/ProductDetail.jsx     → Product info
- src/services/api.js             → API calls

Backend:
- models/Product.js               → Product schema
- models/Order.js                 → Order schema
- controllers/productController.js → Product logic
- controllers/orderController.js  → Order logic
```

---

## 🎨 Quick Customizations

**Change colors/styles:**
- Edit Tailwind classes in React components
- Example: `bg-blue-600` → `bg-purple-600`

**Add more products:**
- Edit `backend/seed.js`
- Run `npm run seed`

**Modify categories:**
- Edit `backend/models/Product.js` (enum)
- Edit `backend/seed.js` (sample data)

---

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed docs
- Check [API Endpoints](#api-endpoints) in README
- Customize products and styling
- Deploy to production

---

## ✅ Checklist

- [ ] MongoDB setup done
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can see products on /shop
- [ ] Can add product to cart
- [ ] Can complete checkout
- [ ] Can see order confirmation

**All checked? You're ready to build! 🚀**

---

## 🆘 Still Stuck?

1. Check MongoDB is accessible
2. Check both .env files are created
3. Check node_modules are installed (`npm install`)
4. Check ports 5000 and 5173 are not in use
5. Read detailed [SETUP.md](./SETUP.md)

**Happy coding! 💻**
