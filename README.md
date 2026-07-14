# Meridian — MERN Stack E-Commerce Store

A full-stack e-commerce application built with MongoDB, Express, React, and Node.js.

## Features

- Product catalogue with category filters and search
- Shopping cart (persisted in localStorage)
- Checkout flow that creates a real order in the database (Cash on Delivery)
- JWT authentication (register/login) with hashed passwords
- Role-based access: customer vs admin
- Customer: view personal order history
- Admin dashboard: full CRUD on products, view all orders, update order status
- Stock automatically decreases when an order is placed

## Tech Stack

- **Frontend:** React 18, React Router, Tailwind CSS, Axios, Vite
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt

## Project Structure

```
mern-ecommerce/
├── backend/
│   ├── config/db.js
│   ├── models/         (User, Product, Order)
│   ├── controllers/    (auth, product, order)
│   ├── routes/
│   ├── middleware/     (auth, error handling)
│   ├── seed.js          sample data + admin account
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/     (Auth, Cart)
        ├── components/  (Navbar, ProductCard, route guards)
        └── pages/       (Home, Product, Cart, Checkout, Orders, Auth, Admin)
```

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI (local MongoDB or MongoDB Atlas connection string)
npm run seed   # creates sample products + admin account
npm run dev    # starts server on http://localhost:5000
```

Admin login created by the seed script:
- Email: `admin@meridian.com`
- Password: `admin123`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev    # starts app on http://localhost:5173
```

Make sure the backend is running first — the frontend expects the API at `http://localhost:5000/api`.

## API Overview

| Method | Endpoint                  | Access        | Description               |
|--------|----------------------------|---------------|----------------------------|
| POST   | /api/auth/register         | Public        | Create account             |
| POST   | /api/auth/login            | Public        | Login                      |
| GET    | /api/products               | Public        | List products (filters)    |
| GET    | /api/products/:id           | Public        | Single product              |
| POST   | /api/products               | Admin         | Create product              |
| PUT    | /api/products/:id           | Admin         | Update product              |
| DELETE | /api/products/:id           | Admin         | Delete product              |
| POST   | /api/orders                 | Logged in     | Place an order              |
| GET    | /api/orders/my-orders       | Logged in     | View own orders             |
| GET    | /api/orders                  | Admin         | View all orders             |
| PUT    | /api/orders/:id/status       | Admin         | Update order status         |

## Notes for the viva / CV

- Passwords are hashed with bcrypt before saving — never stored in plain text.
- JWT tokens are issued on login/register and sent as a Bearer token on every protected request.
- Role-based middleware (`protect`, `admin`) restricts admin-only routes at the API level, not just the UI.
- Checkout uses Cash on Delivery so the project runs with zero external services. A payment gateway
  (e.g. Stripe test mode) can be added by extending `orderController.js` and the checkout form.
