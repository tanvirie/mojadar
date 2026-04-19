# 🚀 Mojadar - Full Stack Implementation Guide

This guide helps you set up and run the complete মজাদার (Mojadar) premium organic food e-commerce platform.

## 📋 Prerequisites

- **Node.js**: 16.x or higher
- **npm**: 8.x or higher
- **MongoDB**: Local or cloud instance
- **Anthropic API Key**: For AI product categorization

## ⚙️ Installation Steps

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your values:
# MONGODB_URI=mongodb://localhost:27017/mojadar
# ANTHROPIC_API_KEY=your-api-key
# JWT_SECRET=mojadar-secret-key
# PORT=5000
```

### Step 2: Start MongoDB

```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
# or
mongod
```

### Step 3: Create Admin Account

```bash
# In a new terminal, send setup request
curl -X POST http://localhost:5000/api/admin/setup \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mojadar.com","password":"SecurePassword123"}'

# Response:
# {"success":true,"message":"Admin created successfully","admin":{"id":"...","email":"admin@mojadar.com"}}
```

### Step 4: Start Backend Server

```bash
# From backend directory
npm run dev

# Output: Mojadar Backend Server running on port 5000
```

### Step 5: Frontend Setup

```bash
# In a new terminal
cd frontend

# Install dependencies
npm install

# Create .env.local file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local
```

### Step 6: Start Frontend

```bash
# From frontend directory
npm start

# App opens at http://localhost:3000
```

## 🎯 Initial Data Setup

### 1. Create Products

Go to http://localhost:3000/admin/login

**Login Credentials:**
- Email: `admin@mojadar.com`
- Password: `SecurePassword123`

**Create Sample Products:**

**Product 1: Lichu Flower Honey**
- Name (Bangla): লিচু ফুলের মধু
- Name (English): Lichu Flower Honey
- Category: Honey
- Weight: 250g
- Price: 350
- Upload image: (any honey jar image)

**Product 2: Mustard Flower Honey**
- Name (Bangla): সরিষা ফুলের মধু
- Name (English): Mustard Flower Honey
- Category: Honey
- Weight: 500g
- Price: 600
- Upload image: (any honey jar image)

**Product 3: Date Palm Gur**
- Name (Bangla): খেজুরের গুড়
- Name (English): Date Palm Gur
- Category: Gur
- Weight: 1kg
- Price: 550
- Upload image: (any gur image)

## 🧪 Testing the Application

### Customer Flow

1. Visit http://localhost:3000
2. Click "Order Pure Honey Now" or go to /products
3. Browse products
4. Click "Add to Cart"
5. Go to cart (/cart)
6. Proceed to checkout
7. Fill details:
   - Name: John Doe
   - Phone: 01700000000
   - Address: Dhaka, Bangladesh
   - bKash Transaction ID: 123456789
8. Click "Place Order"
9. See success page

### Admin Flow

1. Go to http://localhost:3000/admin/login
2. Login with admin credentials
3. Dashboard shows:
   - 📦 Orders tab: View/update orders
   - 🍯 Products tab: Create/edit/delete products
4. Try updating order status from PENDING to VERIFYING

## 📡 API Testing with cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Get featured products
curl http://localhost:5000/api/products/featured

# Get honey category products
curl http://localhost:5000/api/products/category/Honey

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName":"Ahmed Khan",
    "phone":"01700000000",
    "address":"Jashore, Bangladesh",
    "productId":"product-id-here",
    "productName":"লিচু ফুলের মধু",
    "category":"Honey",
    "weight":"250g",
    "price":350,
    "transactionId":"123456789"
  }'

# Admin login
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mojadar.com","password":"SecurePassword123"}'

# Get all orders (with token)
curl http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB server first

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: 
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 PROCESS_ID
```

### CORS Error
**Solution**: Make sure backend is running on http://localhost:5000

### AI Categorization Not Working
**Solution**: Check ANTHROPIC_API_KEY in .env file

### Image Upload Issues
**Solution**: Ensure backend has write permission to `/uploads` directory

## 📁 File Structure Reference

```
mojadar/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Admin.js
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── admin.js
│   ├── services/
│   │   ├── aiCategorization.js
│   │   └── deliveryService.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/          # Product images stored here
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/   # Navigation, Hero, ProductCard, etc.
    │   ├── pages/        # Home, Products, Cart, Checkout, etc.
    │   ├── admin/        # AdminPanel, AdminLogin, etc.
    │   ├── services/     # api.js, index.js (API calls)
    │   ├── store/        # Zustand stores
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── public/index.html
    ├── .env.local
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## 🔐 Security Considerations

1. **JWT Tokens**: Stored in localStorage (consider using httpOnly cookies for production)
2. **Password**: Always use strong passwords
3. **API Keys**: Never commit .env files, use .env.example
4. **CORS**: Configure for production domain
5. **HTTPS**: Use in production

## 🌐 Deployment Checklist

- [ ] Set NODE_ENV=production
- [ ] Use production MongoDB URI
- [ ] Configure CORS for production domain
- [ ] Use environment variables for sensitive data
- [ ] Build frontend: `npm run build`
- [ ] Deploy to Heroku, Vercel, or cloud platform
- [ ] Set up HTTPS certificate
- [ ] Configure domain DNS records
- [ ] Test payment flow with real bKash
- [ ] Set up monitoring and logging

## 📞 Support Commands

```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check MongoDB connection
mongosh

# View backend logs
pm2 logs mojadar-backend

# View frontend build output
npm run build
```

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js` and `backend/models/Product.js`

### Change bKash Number
1. Backend: `backend/services/deliveryService.js` (also add to checkout UI)
2. Frontend: Update in `components/Checkout.jsx`

### Change Delivery Logic
Edit `backend/services/deliveryService.js`

### Add New Product Categories
1. Update enum in `backend/models/Product.js`
2. Update categories array in `backend/services/aiCategorization.js`
3. Update frontend category filters

## 📊 Monitoring

```bash
# Install PM2 for production management
npm install -g pm2

# Start backend with PM2
pm2 start backend/server.js --name "mojadar-backend"

# View logs
pm2 logs mojadar-backend

# Monitor
pm2 monit
```

---

**Congratulations! 🎉 Your মজাদার platform is ready!**

For questions or issues, contact: WhatsApp 01703344341
