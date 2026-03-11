# 📚 Bookify - Modern E-Commerce Bookstore

A complete, modern, and fully functional e-commerce platform for buying and selling books. This is a full-stack application with a professional frontend and a robust backend API.

## ✨ Features

### Core E-Commerce Features
- 🏠 **Featured Products Display** on Home Page
- 📖 **Product Listing** with pagination (12 items per page)
- 🔍 **Search & Filter** - Search by name, filter by category
- ⭐ **Product Details** - Full product information with ratings
- 🛒 **Shopping Cart** - Add, remove, update quantities
- 💳 **Checkout Process** - Complete order form with validation
- ✅ **Order Confirmation** - Detailed confirmation with order tracking
- 📱 **Responsive Design** - Mobile-friendly interface

### Technical Features
- **Modern Stack**: React 19, Tailwind CSS 4, Vite
- **State Management**: React Context API
- **Backend**: Node.js/Express with MongoDB
- **Real-time**: Cart updates and synchronization
- **Persistent Storage**: LocalStorage for cart persistence

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
# Create .env file with MongoDB URI
npm run seed  # Populate database with sample products
npm run dev   # Start server on port 5000
```

2. **Frontend Setup**
```bash
cd Bookify
npm install
# Create .env with: VITE_API_URL=http://localhost:5000/api
npm run dev   # Start on http://localhost:5173
```

3. **Open Browser**
```
http://localhost:5173
```

---

## 📚 Full Documentation

For detailed setup instructions, environment configuration, API documentation, troubleshooting, and customization options, see **[SETUP.md](../SETUP.md)**

---

## 🏗️ Project Structure

```
Bookify/
├── Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/         # Home, Shop, ProductDetail, Cart, Checkout, OrderConfirmation
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # CartContext for state management
│   │   ├── services/      # API service
│   │   └── App.jsx        # Main app with routing
│   └── package.json
│
└── Backend (Node.js/Express)
    ├── models/            # MongoDB schemas
    ├── controllers/       # Business logic
    ├── routes/            # API endpoints
    ├── server.js          # Express server
    ├── seed.js            # Database seeding
    └── package.json
```

---

## 🛣️ Available Routes

### Frontend Routes
- `/` - Home page
- `/shop` - Product listing with filters
- `/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout form
- `/order-confirmation/:orderId` - Order confirmation
- `/about` - About page
- `/blogs` - Blog page
- `/contact` - Contact page

### Backend API Routes
- `GET /api/products` - All products (with pagination, filters, search, sort)
- `GET /api/products/featured` - Featured products
- `GET /api/products/:id` - Single product
- `GET /api/products/categories` - All categories
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/order-number/:orderNumber` - Get order by number

---

## 🎨 Tech Stack

**Frontend:**
- React 19
- React Router v7
- Tailwind CSS 4
- Axios
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS

---

## 🔐 Environment Variables

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:5000/api
```

**Backend** (`.env`):
```
MONGODB_URI=mongodb://localhost:27017/bookify
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=development
```

---

## 💡 Usage Examples

### Add Product to Cart
```javascript
import { useCart } from '../contexts/CartContext.jsx';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  return (
    <button onClick={() => addToCart(product, 1)}>
      Add to Cart
    </button>
  );
}
```

### Get Cart Data
```javascript
const { cartItems, getTotalPrice, getTotalItems } = useCart();

console.log(cartItems);        // Array of products in cart
console.log(getTotalItems());  // Total number of items
console.log(getTotalPrice());  // Total price
```

---

## 📦 Sample Data

The database comes pre-populated with 15 sample books across different categories:
- Fiction
- Non-Fiction
- Mystery
- Romance
- Science
- History
- Self-Help

Run `npm run seed` in the backend folder to populate/reset sample data.

---

## 🚨 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend not running | Ensure Node.js and MongoDB are installed and running |
| Can't connect to MongoDB | Verify MONGODB_URI in .env, or check MongoDB is running |
| API not connecting from frontend | Ensure VITE_API_URL is correct and backend is running on port 5000 |
| Products not showing | Run `npm run seed` in backend folder |
| Cart not persisting | Check browser localStorage is enabled |

---

## 🎯 Next Steps

1. ✅ Setup and run the project
2. ✅ Explore the product listing and filtering
3. ✅ Test the shopping cart and checkout
4. ✅ View order confirmations
5. 🔮 Customize products and styling
6. 🔮 Add authentication
7. 🔮 Integrate payment gateway

---

## 📞 Support & Troubleshooting

Refer to **[SETUP.md](../SETUP.md)** for:
- Detailed MongoDB setup instructions
- Troubleshooting guide
- API documentation
- Customization options
- Future enhancement ideas

---

## 📄 License

MIT License - Feel free to use this project for learning and production!

---

**Created with ❤️ for modern e-commerce**

[View Full Documentation →](../SETUP.md)

