# Mojadar Backend

Premium organic food e-commerce backend API

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create .env file:
```env
MONGODB_URI=mongodb://localhost:27017/mojadar
JWT_SECRET=mojadar-secret-key
NODE_ENV=development
PORT=5000
ANTHROPIC_API_KEY=your-api-key
```

3. Create first admin:
```bash
POST /api/admin/setup
{
  "email": "admin@mojadar.com",
  "password": "your-password"
}
```

4. Start server:
```bash
npm run dev
```

## API Endpoints

### Products
- GET /api/products - All products
- GET /api/products/featured - Featured products
- GET /api/products/category/:category - By category
- POST /api/products - Create (admin)
- PUT /api/products/:id - Update (admin)
- DELETE /api/products/:id - Delete (admin)

### Orders
- POST /api/orders - Create order
- GET /api/orders/:id - Get order
- GET /api/orders - All orders (admin)
- PUT /api/orders/:id/status - Update status (admin)

### Admin
- POST /api/admin/setup - Create first admin
- POST /api/admin/login - Login
- GET /api/admin/verify - Verify token
