# Marketplace (Express + MongoDB + React)

A full-stack eBay-style marketplace where users can register, login, and buy/sell products.

## Stack
- **Backend**: Node.js, Express 5, MongoDB (Mongoose), JWT auth
- **Frontend**: React 18, Vite, React Router, Tailwind CSS, DaisyUI

## Quick Start

### Backend
```bash
# 1. Setup backend env
cp .env.example .env
# Edit .env: set MONGODB_URI and JWT_SECRET

# 2. Install backend deps
npm install

# 3. Run backend dev server (port 3000)
npm run dev
```

### Frontend
```bash
# 1. Navigate to frontend
cd web

# 2. Install frontend deps
npm install

# 3. Run frontend dev server (port 5173)
npm run dev
```

### Access
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Production Build

```bash
# Build frontend
cd web
npm run build

# Start backend (serves frontend at /)
cd ..
npm start
```

The backend serves the built frontend from `web/dist/` in production.

## Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string (e.g., mongodb://localhost:27017/marketplace)
- `JWT_SECRET` - Secret for JWT signing
- `PORT` - Server port (default: 3000)

### Frontend (web/.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:3000)

## API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in
- `GET /api/auth/me` - Get current user (auth required)

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product detail
- `POST /api/products` - Create product (auth required)
- `PATCH /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)
- `HEAD /api/products` - Get product count
- `OPTIONS /api/products` - Get allowed methods
