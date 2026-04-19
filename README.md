# Mojadar - Premium Organic Food E-Commerce

A stunning, modern e-commerce website for premium organic food products, with Honey as the hero product. Features AI-assisted product categorization, manual bKash payment system, and a comprehensive admin panel.

## 🎯 Features

- **Premium UI/UX**: Glassmorphism, honey glow effects, smooth animations (Framer Motion)
- **Bilingual Support**: Bangla and English for all products
- **AI Product Categorization**: Upload image → AI suggests category
- **Product Management**: Create, edit, delete products with AI analysis
- **Shopping Cart**: Add products, manage quantity, real-time updates
- **Checkout System**: Multi-step checkout with bKash payment
- **Order Management**: Admin panel to track orders (PENDING, VERIFYING, CONFIRMED)
- **Delivery Logic**: Smart delivery charge calculation (Jashore: ৳50/24h, Others: ৳130/48h)
- **Admin Dashboard**: Complete order and product management
- **Mobile Responsive**: Works perfectly on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB
- Anthropic API Key (for AI categorization)

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/mojadar
JWT_SECRET=mojadar-secret-key
NODE_ENV=development
PORT=5000
ANTHROPIC_API_KEY=your-api-key
```

Create first admin:
```bash
curl -X POST http://localhost:5000/api/admin/setup \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@mojadar.com\",\"password\":\"your-password\"}"
```

Start backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm start
```

## 📱 Project Structure

```
mojadar/
├── backend/
│   ├── models/           # Database schemas
│   ├── controllers/       # Business logic
│   ├── routes/           # API endpoints
│   ├── services/         # Utilities (AI, delivery)
│   ├── middleware/       # Auth, upload
│   ├── uploads/          # Product images
│   └── server.js         # Main server
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── admin/        # Admin panel
    │   ├── services/     # API calls
    │   ├── store/        # Zustand stores
    │   └── App.jsx       # Main app
    ├── public/           # Static files
    └── tailwind.config.js
```

## 🔑 Key Technologies

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React 18, Framer Motion, Tailwind CSS, Zustand
- **AI**: Anthropic Claude Vision API
- **Payment**: bKash (manual)
- **Authentication**: JWT

## 📦 API Endpoints

### Products
- `GET /api/products` - All products
- `GET /api/products/featured` - Featured products
- `GET /api/products/category/:category` - By category
- `POST /api/products` - Create (admin, requires image upload)
- `PUT /api/products/:id` - Update (admin)
- `DELETE /api/products/:id` - Delete (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get single order
- `GET /api/orders` - All orders (admin only)
- `GET /api/orders/status/:status` - Filter by status (admin only)
- `PUT /api/orders/:id/status` - Update status (admin only)

### Admin
- `POST /api/admin/setup` - Create first admin
- `POST /api/admin/login` - Login
- `GET /api/admin/verify` - Verify token

## 🎨 Design System

### Colors
- **Primary**: Honey Gold (#d97706)
- **Secondary**: Dark Brown (#78350f)
- **Accent**: Cream White (#fffbeb)
- **Highlight**: Natural Green

### Typography
- Hero: Bold 5-6xl
- Headings: Bold 2-4xl
- Body: Regular/Medium 16px

### Effects
- Glassmorphism panels
- Soft shadows (hover states)
- Smooth animations (Framer Motion)
- Honey glow on key elements

## 🛒 Product Categories

### Hero Category
- লিচু ফুলের মধু | Lichu Flower Honey
- সরিষা ফুলের মধু | Mustard Flower Honey
- কালোজিরা মধু | Black Seed Honey

### Secondary
- গুড় | Gur (Date Palm, Patali, Liquid)
- খেজুর | Dates
- ফল | Fruits

### Other
- চিয়া বীজ | Chia Seed
- মধু বাদাম | Honey Nuts
- বীজ মিশ্রণ | Seed Mix
- ছুই ঝাল | Chui Jhal

## 💳 Payment System

Currently: **Manual bKash**
- bKash Number: 01703344341
- Steps: Customer sends money → input Transaction ID → Admin verifies

Future: Nagad, Rocket, SSLCommerz

## 📊 Order Flow

1. Customer adds products to cart
2. Proceeds to checkout
3. Enters delivery info and bKash Transaction ID
4. Order created with status: **PENDING**
5. Admin verifies payment → **VERIFYING**
6. Admin confirms → **CONFIRMED**
7. Product shipped with estimated delivery time

## 🚚 Delivery Logic

```javascript
if (address.includes('Jashore') || address.includes('যশোর')) {
  deliveryCharge = ৳50
  estimatedTime = 24 hours
} else {
  deliveryCharge = ৳130
  estimatedTime = 48 hours
}
```

## 🔐 Security

- JWT authentication for admin
- Password hashing (bcryptjs)
- CORS enabled
- Input validation on all endpoints
- Image upload restrictions (5MB max, JPEG/PNG/WebP only)

## 📞 Contact Integration

- **WhatsApp**: 01703344341 (click-to-chat button)
- **Facebook**: https://www.facebook.com/share/1ArpSoipiT/

## 🎯 Admin Features

### Products
- Upload image with AI analysis
- Manual category adjustment
- Set name (Bangla & English), weight, price
- Edit/delete products
- View all products

### Orders
- View orders by status (PENDING, VERIFYING, CONFIRMED)
- See order statistics
- Update order status
- Filter and search
- Track payment (Transaction ID)

## 🌟 Premium Features

- ✨ Honey glow UI effects
- 🎬 Smooth hover animations
- ⚡ Loading skeletons
- 📌 Sticky navbar
- 🎨 Premium typography
- 📱 Mobile-first responsive
- 🚀 Fast performance with optimization

## 🔄 Future Enhancements

- Multiple payment gateways integration
- Order tracking with SMS/WhatsApp updates
- Email notifications
- Wishlist feature
- Product reviews and ratings
- Discount codes and promotions
- Inventory management
- Analytics dashboard
- Multi-admin support
- Advanced search and filtering

## 📄 License

All rights reserved © 2026 মজাদার - Mojadar

## 👥 Support

- WhatsApp: 01703344341
- Facebook: https://www.facebook.com/share/1ArpSoipiT/

---

**Website**: [mojadar.com](https://mojadar.com) (Coming Soon)
**Tagline**: "Purity You Can Trust. Taste You'll Remember."
