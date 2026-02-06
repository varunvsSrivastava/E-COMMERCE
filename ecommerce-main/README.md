# E-Commerce Platform - Complete Documentation

## 📋 Abstract

This is a **full-stack e-commerce application** built with the **MERN stack** (MongoDB, Express.js, React, Node.js). The platform enables users to browse products, manage shopping carts, place orders, and sellers to manage their products and orders. It includes role-based access control with three user roles: **User**, **Seller**, and **Admin**. The system features email verification for user registration, password reset functionality, and a comprehensive notification system for users and administrators.

---

## 🎯 Objectives

1. **User Management** - Secure user registration, email verification, login, and password reset functionality
2. **Product Catalog** - Allow sellers to list, edit, and delete products; enable users to browse and search products
3. **Shopping Cart & Orders** - Implement cart functionality with local storage and order placement system
4. **Role-Based Access Control** - Enforce three distinct roles with specific permissions:
   - **User**: Browse products, place orders, apply for seller status, manage notifications
   - **Seller**: Add/edit/delete products, view seller-specific orders, manage product inventory
   - **Admin**: Manage sellers, users, products, and approve seller applications
5. **Notification System** - Real-time notifications for users and admins about seller applications, account approvals, and system events
6. **Email Communication** - Automated emails for verification, password reset, and account status updates

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND (React.js)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Pages: Home, Login, Register, Cart, UserOrders, etc.    │   │
│  │ Components: Navbar, Layout, ProtectedRoutes             │   │
│  │ Redux Store: User state, Alert state                    │   │
│  │ Styling: Tailwind CSS, Flowbite Components              │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────┬──────────────────────────────────────────────┘
                 │ HTTP/REST API (Axios)
                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Express.js)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Routes: /api/v1/user, /api/v1/seller, /api/v1/admin    │   │
│  │ Middleware: Authentication (JWT), Role-based Auth       │   │
│  │ Controllers: Business logic for all operations          │   │
│  │ Services: Email service, Password hashing, Token gen    │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────┬──────────────────────────────────────────────┘
                 │ Mongoose ODM
                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE (MongoDB)                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Collections: Users, Products, Orders, Sellers            │   │
│  │            VerificationTokens                            │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

EMAIL SERVICE (Nodemailer)
    ↓
├─ Verification Emails
├─ Password Reset Emails
└─ Notification Emails
```

---

## 💾 Technology Stack

### Backend Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | - | JavaScript runtime environment for server-side execution |
| **Express.js** | ^4.18.2 | Web framework for building REST API endpoints and handling HTTP requests/responses |
| **MongoDB** | ^8.0.3 | NoSQL database for storing users, products, orders, and seller information with flexible schema |
| **Mongoose** | ^8.0.3 | Object Document Mapper (ODM) for MongoDB to define schemas and manage database operations |
| **JWT (jsonwebtoken)** | ^9.0.2 | Creates and verifies JSON Web Tokens for stateless authentication and authorization |
| **Bcrypt** | ^5.1.1 | Cryptographic library for securely hashing passwords and comparing password hashes |
| **Nodemailer** | ^6.9.7 | Email sending service for verification links, password reset, and notifications |
| **Razorpay** | ^2.9.2 | Payment gateway SDK for processing online payments (configured but not fully implemented) |
| **CORS** | ^2.8.5 | Cross-Origin Resource Sharing middleware to allow frontend requests from different domains |
| **dotenv** | ^16.3.1 | Environment variables management for secure configuration storage |
| **Morgan** | ^1.10.0 | HTTP request logger middleware for development debugging and logging |
| **Colors** | ^1.4.0 | Terminal color formatting for better console output visibility |
| **Concurrently** | ^8.2.2 | Runs multiple commands simultaneously (backend server and frontend client in development) |
| **UUID** | ^9.0.1 | Generates universally unique identifiers for creating unique tokens and identifiers |
| **Crypto** | ^1.0.1 | Node.js built-in module for cryptographic operations like generating random tokens |
| **Nodemon** | (dev) | Automatically restarts server when files change during development |

### Frontend Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | ^18.2.0 | JavaScript library for building interactive user interfaces with component-based architecture |
| **React Router DOM** | ^6.21.1 | Client-side routing for single-page application navigation without page refreshes |
| **Redux & Redux Toolkit** | ^2.0.1 | State management library for centralized application state (user data, loading status) |
| **Axios** | ^1.6.2 | Promise-based HTTP client for making API requests to the backend server |
| **Tailwind CSS** | ^3.4.0 | Utility-first CSS framework for rapid responsive UI development with predefined classes |
| **Flowbite** | ^2.2.1 | Pre-built component library built on Tailwind CSS for faster UI development |
| **Flowbite React** | ^0.7.2 | React components library built on Flowbite and Tailwind CSS |
| **React Toastify** | ^9.1.3 | Toast notification library for displaying temporary user feedback messages |
| **React Icons** | ^4.12.0 | Icon library providing popular icons as React components |
| **React Scripts** | ^5.0.1 | Build scripts and configuration for React applications (Create React App) |

### Development & Testing Tools

| Tool | Purpose |
|------|---------|
| **Jest** | JavaScript testing framework (included with React Scripts) |
| **React Testing Library** | Testing utilities for React components |
| **ESLint** | JavaScript linter for code quality and style consistency |

---

## 📦 Packages and Libraries - Detailed Usage

### Backend Packages

#### Core Server & Routing
- **express** - Framework for building REST API endpoints, handling middleware, and HTTP methods
- **cors** - Enables cross-origin requests, allowing frontend at different origin to access backend API
- **morgan** - Logs HTTP requests in development showing method, URL, status code, and response time

#### Authentication & Security
- **jsonwebtoken** - Creates JWT tokens on login (expires in 2 hours), verified in protected routes via middleware
- **bcrypt** - Hashes passwords with 10 salt rounds before storing in database; compares during login
- **crypto** - Generates random tokens for email verification and password reset functionality

#### Database
- **mongoose** - Defines schemas for User, Product, Seller, Order, VerificationToken collections with validation
- **mongodb** - NoSQL database storing application data with flexible document structure

#### Email & Communication
- **nodemailer** - Sends verification emails after registration, password reset links, and notification emails
- **uuid** - Could be used for generating unique identifiers (imported but minimal usage in current code)

#### Payment Processing
- **razorpay** - SDK for payment gateway integration (imported but not fully implemented in checkout)

#### Development & Configuration
- **dotenv** - Loads environment variables from .env file (database URL, JWT secret, email credentials)
- **colors** - Colorizes console logs (e.g., green for success, red for errors)
- **concurrently** - Runs server and client simultaneously with `npm run dev`
- **nodemon** - Auto-restarts server on file changes (dev dependency)

### Frontend Packages

#### Core Framework
- **react** - JavaScript library for building component-based user interfaces with state management
- **react-dom** - Renders React components to the DOM and manages component lifecycle

#### State Management
- **@reduxjs/toolkit** - Modern Redux setup with reducers (userSlice for user data, alertSlice for loading state)
- **react-redux** - Connects Redux store to React components via `useSelector` and `useDispatch` hooks

#### Routing & Navigation
- **react-router-dom** - Client-side routing with Route, Routes, Link components for SPA navigation

#### API Communication
- **axios** - HTTP client for making API requests to backend (GET for products, POST for orders/login)

#### Styling & UI Components
- **tailwindcss** - Utility CSS classes for responsive design and styling components
- **flowbite** - Pre-styled components and templates built on Tailwind
- **flowbite-react** - React component library for Flowbite (buttons, cards, navigation, modals)
- **react-icons** - Icon library with FA, FI, AiO, Bi, CgO, Di, FcO icons as React components

#### User Feedback
- **react-toastify** - Toast notifications (success, error, info) for user feedback on actions
- **react-scripts** - Build tool and development server configuration (Create React App)

#### Testing
- **@testing-library/react** - Utilities for testing React components
- **@testing-library/jest-dom** - Jest matchers for DOM assertions
- **web-vitals** - Metrics for measuring web performance (LCP, FID, CLS)

---

## 🔐 Authentication & Authorization Flow

### User Authentication
```
Registration → Email Verification (Token) → Login → JWT Token Generation
    ↓              ↓                            ↓           ↓
Validate input   Random token via crypto    Check password  2-hour expiry
Hash password    Email link sent            bcrypt compare  Stored in localStorage
Create user      User clicks link           Generate JWT    Used in API headers
```

### Role-Based Access Control (Middleware)
- **verifyUser**: Extracts JWT from Authorization header, verifies signature with JWT_SECRET
- **verifySeller**: Checks if user role is "seller" in database after JWT verification
- **verifyAdmin**: Checks if user role is "admin" in database after JWT verification

### Protected Routes (Frontend)
- **PublicRoute**: Accessible to all users
- **NonUserRoute**: Only for non-logged-in users (register, login pages)
- **UserRoute**: Protected route requiring user login (notifications, apply for seller)
- **SellerRoute**: Protected route requiring seller role (add product, manage orders)
- **AdminRoute**: Protected route requiring admin role (manage sellers, users, products)

---

## 🗄️ Database Schema

### User Collection
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  role: String (default: "user", enum: ["user", "seller", "admin"]),
  isVerified: Boolean (default: false),
  notification: Array (stores system notifications),
  seenNotification: Array (stores viewed notifications),
  timestamps: true
}
```

### Product Collection
```javascript
{
  sellerId: String (reference to user creating product),
  name: String (required),
  description: String (required),
  category: String (required),
  imageUrl: String (required),
  price: String (required),
  count: Number (inventory quantity, required),
  rating: Number (default: 3),
  productLink: String (optional external link),
  timestamps: true
}
```

### Order Collection
```javascript
{
  userId: String (reference to user placing order),
  items: Array [
    { productId, name, price, qty }
  ],
  totalAmount: Number (required),
  status: String (default: "pending", enum: ["pending", "shipped", "delivered"]),
  timestamps: true
}
```

### Seller Collection
```javascript
{
  userId: String (reference to user applying for seller),
  firstName: String (required),
  lastName: String (required),
  phone: String (required),
  email: String (required),
  website: String (required),
  address: String (required),
  status: String (default: "pending", enum: ["pending", "approved", "rejected"]),
  timestamps: true
}
```

### VerificationToken Collection
```javascript
{
  userId: ObjectId (unique, reference to user),
  token: String (random crypto token),
  createdAt: Date (expires automatically after 1 hour via TTL index)
}
```

---

## 🚀 API Endpoints

### User Routes (`/api/v1/user`)

#### Authentication
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| POST | `/register` | None | Create new user with email validation |
| POST | `/login` | None | Authenticate user, return JWT token |
| GET | `/:userId/verify/:verificationToken` | None | Verify email with token link |

#### Password Management
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| POST | `/reset-password` | None | Send password reset link to email |
| GET | `/reset-password/:userId/:verificationToken` | None | Verify reset link validity |
| POST | `/reset-password/:userId/:verificationToken` | None | Update password with valid token |

#### User Operations
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| GET | `/get-user-info` | verifyUser | Retrieve authenticated user data |
| POST | `/apply-for-seller` | verifyUser | Submit seller application |

#### Notifications
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| GET | `/get-all-notifications` | verifyUser | Fetch all notifications |
| GET | `/mark-all-read` | verifyUser | Mark notifications as read |
| GET | `/delete-all-notifications` | verifyUser | Delete all notifications |

#### Products
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| GET | `/get-all-products` | None | Fetch all available products |
| GET | `/products/:productId` | None | Fetch single product with seller info |

#### Orders
| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| POST | `/order` | verifyUser | Create new order from cart |
| GET | `/get-user-orders` | verifyUser | Fetch user's order history |

### Seller Routes (`/api/v1/seller`)

| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| POST | `/add-product` | verifySeller | Add new product to catalog |
| GET | `/get-all-seller-products` | verifySeller | Fetch seller's products |
| POST | `/edit-product` | verifySeller | Update product details |
| POST | `/delete-product` | verifySeller | Remove product from catalog |
| GET | `/get-seller-orders` | verifySeller | View orders containing seller's products |
| POST | `/update-order-status` | verifySeller | Update order status (pending/shipped/delivered) |

### Admin Routes (`/api/v1/admin`)

| Method | Endpoint | Protection | Purpose |
|--------|----------|-----------|---------|
| GET | `/get-all-sellers` | verifyAdmin | Fetch all seller applications |
| GET | `/get-all-users` | verifyAdmin | Fetch all registered users |
| POST | `/change-account-status` | verifyAdmin | Approve/reject seller applications |
| POST | `/delete-product` | verifyAdmin | Delete inappropriate products |
| GET | `/ping` | verifyAdmin | Health check for admin route |

---

## 📂 Project File Structure

```
ecommerce-main/
├── api-methods.txt                  # API documentation with curl examples
├── README.md                        # This documentation file
│
├── backend/
│   ├── server.js                    # Express server initialization
│   ├── package.json                 # Backend dependencies
│   ├── seeder.js                    # Database seeding script
│   │
│   ├── config/
│   │   └── db.js                    # MongoDB connection setup
│   │
│   ├── models/                      # Mongoose schemas
│   │   ├── user.js                  # User schema with auth fields
│   │   ├── product.js               # Product schema with seller relation
│   │   ├── order.js                 # Order schema with items array
│   │   ├── seller.js                # Seller application schema
│   │   └── verificationToken.js     # Email/password reset tokens
│   │
│   ├── controllers/                 # Business logic handlers
│   │   ├── userController.js        # User registration, auth, orders
│   │   ├── sellerController.js      # Seller product & order management
│   │   └── adminController.js       # Admin user & seller management
│   │
│   ├── middlewares/                 # Authentication & authorization
│   │   ├── userMiddleware.js        # JWT verification for users
│   │   ├── sellerMiddleware.js      # JWT + role verification for sellers
│   │   └── adminMiddleware.js       # JWT + role verification for admins
│   │
│   ├── routes/                      # API endpoint definitions
│   │   ├── userRoutes.js            # User endpoint routes
│   │   ├── sellerRoutes.js          # Seller endpoint routes
│   │   └── adminRoutes.js           # Admin endpoint routes
│   │
│   ├── helpers/
│   │   └── userHelper.js            # Password hashing & JWT generation
│   │
│   └── utils/
│       └── sendEmail.js             # Nodemailer email sending function
│
└── frontend/
    ├── package.json                 # Frontend dependencies
    ├── tailwind.config.js           # Tailwind CSS configuration
    │
    ├── public/
    │   ├── index.html               # HTML entry point
    │   ├── manifest.json            # PWA manifest
    │   └── robots.txt               # SEO robots directives
    │
    └── src/
        ├── index.js                 # React DOM render entry
        ├── App.js                   # Main app component with routing
        ├── App.css                  # Custom app styles
        ├── index.css                # Global styles
        │
        ├── components/              # Reusable React components
        │   ├── Layout.js            # Main layout wrapper
        │   ├── Navbar.js            # Navigation bar with menu
        │   ├── Spinner.js           # Loading spinner component
        │   ├── AdminRoute.js        # Protected route for admins
        │   ├── SellerRoute.js       # Protected route for sellers
        │   ├── UserRoute.js         # Protected route for users
        │   ├── PublicRoute.js       # Public accessible route
        │   └── NonUserRoute.js      # Route for non-authenticated users
        │
        ├── pages/                   # Page components
        │   ├── Home.js              # Product listing page
        │   ├── Cart.js              # Shopping cart page
        │   ├── Product.js           # Product detail page
        │   ├── Login.js             # User login page
        │   ├── Register.js          # User registration page
        │   ├── VerifyEmail.js       # Email verification page
        │   ├── ForgotPassword.js    # Password reset request page
        │   ├── ResetPassword.js     # Password reset form page
        │   ├── ApplyForSeller.js    # Seller application form
        │   ├── Notifications.js     # Notification center page
        │   ├── UserOrders.js        # User's order history
        │   │
        │   ├── admin/               # Admin panel pages
        │   │   ├── Sellers.js       # Manage seller applications
        │   │   ├── Users.js         # View all users
        │   │   └── Products.js      # Manage all products
        │   │
        │   └── seller/              # Seller dashboard pages
        │       ├── AddProduct.js    # Add new product form
        │       ├── MyProducts.js    # View seller's products
        │       └── MyOrders.js      # View seller's orders
        │
        ├── redux/                   # State management
        │   ├── store.js             # Redux store configuration
        │   └── features/
        │       ├── userSlice.js     # User state reducer (login/logout)
        │       └── alertSlice.js    # Loading & alert state reducer
        │
        └── Data/
            └── Data.js              # Menu data and configuration
```

---

## 🔧 Environment Variables

### Backend (.env)
```
# Server
PORT=8081
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce

# JWT Authentication
JWT_SECRET=your_jwt_secret_key_here

# Email Configuration (for Nodemailer)
HOST=smtp.gmail.com
SERVICE=gmail
EMAIL_PORT=587
SECURE=false
USER_EMAIL=your_email@gmail.com
USER_PASS=your_app_password_here

# Frontend
BASE_URL=http://localhost:3000

# Auto-verify (dev mode)
AUTO_VERIFY=true
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:8081
```

---

## 🔄 Data Flow Example: User Registration to Order Placement

```
1. User Registration Flow:
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend                                                    │
   │ User enters name, email, password                           │
   └────────────┬────────────────────────────────────────────────┘
                │ POST /api/v1/user/register
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Backend - userController.registerController                │
   │ 1. Validate input (name length, email format, password)    │
   │ 2. Check if email already exists                           │
   │ 3. Hash password with bcrypt                               │
   │ 4. Create user in MongoDB                                  │
   │ 5. Generate verification token (crypto.randomBytes)        │
   └────────────┬────────────────────────────────────────────────┘
                │
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Email Service (Nodemailer)                                 │
   │ Send verification link with token to user email            │
   └────────────┬────────────────────────────────────────────────┘
                │
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend                                                    │
   │ User receives email and clicks verification link           │
   │ Link navigates to /user/:userId/verify/:verificationToken  │
   └────────────┬────────────────────────────────────────────────┘
                │ GET /api/v1/user/:userId/verify/:verificationToken
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Backend - userController.verifyEmailController             │
   │ 1. Find user by ID                                         │
   │ 2. Find and validate verification token                    │
   │ 3. Set user.isVerified = true                              │
   │ 4. Delete verification token from DB                       │
   │ 5. Return success message                                  │
   └─────────────────────────────────────────────────────────────┘

2. Login & Token Generation:
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend                                                    │
   │ User enters email and password                             │
   └────────────┬────────────────────────────────────────────────┘
                │ POST /api/v1/user/login
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Backend - userController.loginController                   │
   │ 1. Validate email format and password                      │
   │ 2. Find user by email                                      │
   │ 3. Compare password with hashed password (bcrypt)          │
   │ 4. Check if email is verified                              │
   │ 5. Generate JWT token (2-hour expiry)                      │
   │ 6. Return token and user data                              │
   └────────────┬────────────────────────────────────────────────┘
                │ Response: { success: true, token: "jwt...", user: {...} }
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend (Redux & localStorage)                            │
   │ 1. Store JWT token in localStorage                         │
   │ 2. Store user data in Redux userSlice                      │
   │ 3. Redirect to homepage                                    │
   │ 4. Token sent in Authorization header for future requests  │
   └─────────────────────────────────────────────────────────────┘

3. Order Placement Flow:
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend - Cart Component                                  │
   │ User adds items to cart (stored in localStorage)           │
   │ User clicks checkout button                                │
   └────────────┬────────────────────────────────────────────────┘
                │ POST /api/v1/user/order
                │ Header: Authorization: Bearer <token>
                │ Body: { items: [...], totalAmount: 1500 }
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Backend - userController.checkoutController                │
   │ Middleware: verifyUser (validates JWT token)               │
   │ 1. Extract userId from JWT                                 │
   │ 2. Validate cart items array                               │
   │ 3. Create order document in MongoDB                        │
   │ 4. Save order with status "pending"                        │
   └────────────┬────────────────────────────────────────────────┘
                │ Response: { success: true, order: {...} }
                ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend                                                    │
   │ 1. Clear cart from localStorage                            │
   │ 2. Display success toast notification                      │
   │ 3. Redirect to user orders page                            │
   │ 4. Fetch orders to update order history                    │
   └─────────────────────────────────────────────────────────────┘
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
# Create .env file with variables above
npm run server
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Run Both Simultaneously
```bash
cd backend
npm run dev  # Runs both server and client concurrently
```

---

## 🎨 Frontend Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **Dark Mode Support**: Toggle between light and dark themes
- **Real-time Cart**: Updates persist in localStorage
- **Search Functionality**: Filter products by name
- **Role-based UI**: Different interfaces for users, sellers, and admins
- **Toast Notifications**: User feedback for all actions
- **Protected Routes**: Prevents unauthorized access to pages
- **Loading States**: Redux-managed loading spinner

---

## 🔐 Security Features

1. **Password Hashing**: bcrypt with 10 salt rounds
2. **JWT Authentication**: 2-hour token expiry
3. **Email Verification**: Required for account activation
4. **CORS Protection**: Restricts API access to frontend origin
5. **Role-Based Access Control**: Middleware enforces permissions
6. **Input Validation**: Server-side validation for all inputs
7. **Secure Password Reset**: Time-limited tokens (1-hour expiry)

---

## 📝 Future Enhancements

1. Complete Razorpay payment integration
2. Product reviews and ratings system
3. Wishlist functionality
4. Advanced search and filtering
5. Real-time notifications using WebSockets
6. Order tracking with real-time updates
7. Seller performance analytics dashboard
8. Two-factor authentication
9. Inventory management and low-stock alerts
10. Email newsletter subscription

---

## 👨‍💻 Author

**Jaseem** - Full Stack Developer

---

## 📄 License

MIT License - Feel free to use this project for learning and development purposes.

---

## 🤝 Contributing

Contributions are welcome! Please follow the existing code structure and style when adding new features.

---

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository or contact the developer.

---

**Last Updated**: February 5, 2026
**Project Version**: 1.0.0
