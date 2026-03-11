# 📚 Bookify - Modern E-Commerce Bookstore

A full-stack e-commerce platform for buying and selling books with a modern, functional frontend and robust backend.

## 🎯 Features Implemented

### Frontend Features
✅ **Home Page** - Display featured products with hero banner
✅ **Product Listing Page** - View all products with:
  - Pagination (12 products per page)
  - Filter by category
  - Search by product name
  - Sort by price and rating
  - Product cards with ratings and discounts

✅ **Product Detail Page** - Show:
  - Detailed product information
  - Product images and ratings
  - Price with discount display
  - Stock information
  - Quantity selector
  - "Add to Cart" button

✅ **Shopping Cart** - Complete cart management with:
  - Add/remove products
  - Update quantities
  - Persistent storage (localStorage)
  - Order summary with tax and shipping
  - Cart count badge in header

✅ **Search & Filter** - Advanced filtering:
  - Search by product name and description
  - Filter by category
  - Sort by newest, price, and rating
  - Real-time filtering

✅ **Checkout Page** - Streamlined checkout with:
  - Customer information form
  - Shipping address form
  - Payment method selection
  - Order summary
  - Form validation

✅ **Order Confirmation** - Post-purchase features:
  - Order number display
  - Complete order details
  - Customer information
  - Order items summary
  - Print receipt functionality
  - Order status tracking

### Backend Features
✅ **RESTful API** - Express.js server with:
  - Product management endpoints
  - Order management endpoints
  - Pagination support
  - Search and filtering

✅ **Database** - MongoDB with:
  - Product schema with all fields
  - Order schema with customer info
  - Timestamps and automatic order numbering

## 📁 Project Structure

```
Bookify/
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── ... (other components)
│   │   ├── contexts/
│   │   │   └── CartContext.jsx    # Cart state management
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx           # Product listing with filters
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── OrderConfirmation.jsx
│   │   ├── services/
│   │   │   └── api.js             # API service
│   │   └── App.jsx
│   ├── .env                       # Frontend environment variables
│   └── package.json
│
└── backend/                     # Node.js/Express backend
    ├── config/
    │   └── database.js
    ├── controllers/
    │   ├── productController.js
    │   └── orderController.js
    ├── models/
    │   ├── Product.js
    │   └── Order.js
    ├── routes/
    │   ├── products.js
    │   └── orders.js
    ├── server.js
    ├── seed.js                    # Database seeding
    ├── .env                       # Backend environment variables
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 16 or higher)
- **MongoDB** (local or MongoDB Atlas cloud)
- **npm** or **yarn** package manager

### 1. MongoDB Setup

#### Option A: Local MongoDB Installation
1. Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start the MongoDB service:
   - **Windows**: `mongod.exe`
   - **Mac/Linux**: `mongod`
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas Cloud (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/bookify`)
5. Copy this to your backend `.env` file

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (configure your MongoDB URI)
# Copy from .env.example or create new:
# MONGODB_URI=mongodb://localhost:27017/bookify
# JWT_SECRET=your_jwt_secret_key_change_this_in_production
# PORT=5000
# NODE_ENV=development

# Seed the database with sample products
npm run seed

# Start the backend server
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend folder
cd Bookify

# Install dependencies
npm install

# Create .env file
# VITE_API_URL=http://localhost:5000/api

# Start the development server
npm run dev
```

**Frontend will run on:** `http://localhost:5173` (or another port)

### 4. Open in Browser
- Go to `http://localhost:5173` (or the URL shown in your terminal)
- Browse products, add to cart, and checkout!

---

## 🛠️ API Endpoints

### Products
- `GET /api/products` - Get all products with pagination, filtering, and sorting
  - Query params: `page`, `limit`, `category`, `search`, `sort`
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product details
- `GET /api/products/categories` - Get all categories

### Orders
- `POST /api/orders` - Create a new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/order-number/:orderNumber` - Get order by order number

---

## 💡 Usage Guide

### Browsing Products
1. Go to the **Shop** page
2. Use filters on the left sidebar:
   - Search by product name
   - Filter by category
   - Sort by price or rating
3. Products display in a grid with pagination
4. Click on a product to see details

### Adding to Cart
1. On Shop page: Click "Add to Cart" button on any product
2. On Product Detail page: Select quantity and click "Add to Cart"
3. Cart count appears as a badge on the cart icon in header

### Checkout Process
1. Click the cart icon → "Go to checkout" (or go to `/cart` then click "Proceed to Checkout")
2. Fill in your information:
   - Name, email, phone
   - Shipping address
   - Payment method
3. Review order summary
4. Click "Place Order"
5. See order confirmation page with order number

### View Order Details
- Order confirmation page shows:
  - Order number (for tracking)
  - Customer information
  - Shipping address
  - All ordered items with prices
  - Total amount paid
  - Order status
  - Print receipt option

---

## 🔧 Customization

### Change API URL
Edit `frontend/.env`:
```
VITE_API_URL=http://your-backend-url/api
```

### Modify Categories
Edit `backend/seed.js` and update the `category` enum in `Product.js` model

### Add More Products
1. Edit `backend/seed.js` to add more products to `sampleProducts` array
2. Run `npm run seed` again

### Customize Styling
All components use **Tailwind CSS**. Modify styles directly in component classes.

---

## 📦 Key Technologies

**Frontend:**
- React 19
- React Router v7
- Tailwind CSS 4
- Axios (HTTP client)
- Context API (state management)
- Vite (build tool)

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- CORS enabled
- RESTful API architecture

---

## 🚨 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
# On Windows: Check Services for MongoDB
# On Mac: brew services list
# If using Atlas, verify connection string in .env
```

### Cannot connect to MongoDB
```bash
# Verify MongoDB URI in .env
# Test connection with: mongosh "your-connection-string"
# Update MONGODB_URI if using Atlas
```

### Frontend can't access backend API
```bash
# Ensure backend is running on port 5000
# Check frontend .env VITE_API_URL setting
# Verify CORS is enabled in backend (it is by default)
```

### Products not showing
```bash
# Seed the database: npm run seed (in backend folder)
# Check browser console for API errors
# Verify backend is running
```

---

## 📝 Next Steps (Future Enhancements)

- [ ] User authentication and accounts
- [ ] Order history per user
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Admin dashboard for product management
- [ ] Email notifications for orders
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Advanced search with filters
- [ ] Mobile app version
- [ ] Analytics dashboard

---

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all services are running (MongoDB, backend, frontend)
3. Check browser console (F12) and backend logs for errors
4. Ensure environment variables are properly configured

---

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Coding! 🚀 Build something amazing with Bookify!**
