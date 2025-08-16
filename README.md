# E-Commerce Website with Authentication

A modern, full-featured e-commerce web application built with React, featuring user authentication, product browsing, and shopping cart functionality.

## Project Overview

This project was developed as an assignment for **CodeYogi** and showcases a complete e-commerce solution with real API integration and modern UI/UX design principles.

**Developer:** Abhishek Kumar  
**Status:** Assignments Completed  
**Future Plans:** Will be updated with additional features and uploaded to a separate GitHub repository for continued development.

## Features

### Authentication System

- **User Registration** with full name, email, and password
- **Secure Login** with email and password validation
- **Protected Routes** - automatic redirection based on authentication status
- **Persistent Sessions** - users stay logged in across browser sessions
- **Elegant UI** - modern styled welcome text and logout button
- **Form Validation** - comprehensive client-side validation with error handling

### E-Commerce Functionality

- **Product Catalog** - browse products with real-time data
- **Product Search** - search products by name or category
- **Product Sorting** - sort by title, price (low to high, high to low)
- **Product Details** - detailed product pages with navigation
- **Shopping Cart** - add, remove, and update product quantities
- **Cart Persistence** - cart data saved in localStorage
- **Responsive Design** - works seamlessly on desktop, tablet, and mobile

### Modern UI/UX

- **Professional Design** - Amazon-inspired layout and styling
- **Smooth Animations** - hover effects and transitions
- **Loading States** - user-friendly loading indicators
- **Error Handling** - comprehensive error messages and validation
- **Mobile Responsive** - optimized for all device sizes

## Tech Stack

### Frontend

- **React 18** - Modern React with hooks
- **React Router v6** - Client-side routing with protected routes
- **Formik** - Advanced form handling and validation
- **Axios** - HTTP client for API calls
- **React Icons** - Icon library for UI elements
- **CSS3** - Modern CSS with flexbox and grid

### APIs & Services

- **Product Data:** DummyJSON API for product information
- **Authentication:** Custom CodeYogi API endpoints
  - Login: `https://myeasykart.codeyogi.io/login`
  - Signup: `https://myeasykart.codeyogi.io/signup`

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd assignment-74.1
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## Usage

### Authentication Flow

1. **First Visit:** Users are automatically redirected to the login page
2. **Registration:** New users can create an account with full name, email, and password
3. **Login:** Existing users can log in with email and password
4. **Protected Access:** Only authenticated users can access the main application
5. **Session Persistence:** Users remain logged in even after browser refresh

### Shopping Experience

1. **Browse Products:** View all available products with images, prices, and ratings
2. **Search & Filter:** Find specific products using the search functionality
3. **Product Details:** Click on any product to view detailed information
4. **Add to Cart:** Add products to cart with desired quantities
5. **Manage Cart:** Update quantities or remove items from the cart
6. **Checkout Ready:** Cart totals calculated and ready for checkout integration

## Project Structure

```
src/
├── components/
│   ├── App.jsx                 # Main application component
│   ├── Layout.jsx              # Header, footer, and navigation
│   ├── Login.jsx               # Login form with validation
│   ├── SignUp.jsx              # Registration form
│   ├── ForgotPassword.jsx      # Password reset form
│   ├── ProductList.jsx         # Product catalog display
│   ├── ProductDetails.jsx      # Individual product page
│   ├── ProductDetailPage.jsx   # Product detail wrapper
│   ├── CartPage.jsx            # Shopping cart page
│   ├── CartList.jsx            # Cart items display
│   ├── CartRow.jsx             # Individual cart item
│   ├── Loading.jsx             # Loading spinner component
│   └── ProtectedRoute.jsx      # Route protection logic
├── context/
│   ├── AuthContext.jsx         # Authentication state management
│   └── CartContext.jsx         # Shopping cart state management
├── api/
│   └── api.js                  # API service functions
├── styles/
│   ├── App.css                 # Main application styles
│   ├── Auth.css                # Authentication page styles
│   ├── ProductDetails.css      # Product detail page styles
│   └── index.css               # Global styles
└── assets/
    └── [images and icons]
```

## Key Components

### Authentication System

- **AuthContext:** Global authentication state management
- **ProtectedRoute:** Route guard for authenticated pages
- **PublicRoute:** Redirect authenticated users from auth pages

### Shopping Features

- **CartContext:** Global cart state with localStorage persistence
- **Product Components:** Modular product display and interaction
- **API Integration:** Real-time data fetching with error handling

## Features Implemented

- User Registration and Login
- Protected Route System
- Product Catalog with Search
- Shopping Cart Functionality
- Responsive Design
- Form Validation
- Error Handling
- Loading States
- Local Storage Persistence
- Modern UI/UX Design

## Future Enhancements

This project will be continued in a separate repository with additional features:

- Payment Integration
- Order History
- User Profile Management
- Product Reviews and Ratings
- Advanced Filtering and Sorting
- Wishlist Functionality
- Admin Dashboard
- Real-time Notifications

## Contact

**Developer:** Abhishek Kumar  
**Project:** CodeYogi Assignment  
**Completion:** August 2025
**Email:** Ak2952001@gmail.com

## 🙏 Acknowledgments

- **CodeYogi** for providing the assignment and API endpoints
- **DummyJSON** for product data
- **React Team** for the excellent framework
- **Open Source Community** for the various libraries used

---
