# Top-10 E-Commerce Website

## 1. Project Overview

**Description:**

Top-10 is a responsive e-commerce web application that allows users to browse products, search and filter products, add items to their cart or wishlist, manage delivery addresses, and place orders online.

## 2. Features Implemented

### 1. Home Page
- Users can visit the home page to explore the website.
- Users can view the website logo and navigation menu.
- Users can explore different product categories.
- Users can view featured products.
- Users can access important website links through the footer.

### 2. Products Page
- Users can view all available products.
- Users can search for products by entering keywords.
- Users can see search results while typing.
- Users can filter products by category.
- Users can filter products by subcategory.
- Users can filter products based on their ratings.
- Users can filter products based on their price range.
- Users can clear all applied filters using the **Clear All** button.
- Users can view products in responsive product cards.
- Users can directly **Add to Cart** or **Add to Wishlist** from product cards without opening the product details page.

### 3. Product Details Page
- Users can view detailed information about a product.
- Users can view product images, prices, descriptions, and ratings.
- Users can select the quantity of a product.
- Users can add products to their shopping cart.
- Users can add products to their wishlist.
- Users can select a quantity between 1 and 10.
- Users receive a success alert whenever they increase or decrease the product quantity.
- Users receive validation alerts when they try to increase the quantity beyond 10 or decrease it below 1.

### 4. Shopping Cart
- Users can view products added to their shopping cart.
- Users can increase or decrease product quantities.
- Users can remove products from their cart.
- Users can move products from their cart to their wishlist.
- Users can view the total price of items in their cart.
- Users can view the total number of items in their cart.
- Users receive a success alert whenever they increase or decrease the product quantity.
- Users receive validation alerts when they try to increase the quantity beyond 10 or decrease it below 1.

### 5. Wishlist
- Users can view their favourite saved products.
- Users can add products to their wishlist.
- Users can remove products from their wishlist.
- Users can move products from their wishlist to their shopping cart.
- If a product already exists in the cart, adding the same product from the wishlist increases its existing quantity instead of creating a duplicate cart item.

### 6. Address Management
- Users can add, edit, and view delivery addresses.
- Users can update their contact and address information.
- Users receive validation messages for incorrect information.
- Users must enter a 10-digit mobile number and a 6-digit pincode.

### 7. Checkout and Order Management
- Users can proceed to checkout from their cart.
- Users can select a saved delivery address.
- Users can place orders.
- Users are redirected to a separate **Order Placed Successfully** confirmation page after successfully placing an order.
- Users can view their order details and status.

### 8. Profile Page
- Users can view their profile and contact details.
- Users can access saved addresses.
- Users can view order history.

### 9. Navigation Bar
- Users can access Home and Products pages.
- Users can search for products.
- Users can access wishlist, cart, and profile.
- Users can view the cart item count.
- Users can navigate through the menu.

### 10. Data Persistence and Backend
- Users can retain cart and wishlist items.
- Users can access saved addresses.
- Users can place orders and retrieve saved order details.

## 3. Technology Stack

**Frontend:**
- React.js
- JavaScript
- Bootstrap
- React Router DOM
- React Toastify

**Backend:**
- Node.js
- Express.js
- MongoDB Atlas

**Tools and Deployment:**
- VS Code
- Git and GitHub
- Vercel

## 4. What I Learned
- Building responsive UI using React and Bootstrap.
- Managing global state using Context API.
- Implementing routing.
- Managing data using LocalStorage.
- Creating REST APIs.
- Integrating frontend with backend.
- Working with MongoDB Atlas.
- Implementing form validation.
- Using Git and GitHub for version control.
- Deploying applications using Vercel.

## 5. Project Links

**Live Website:**
https://top-10-ecommerce.vercel.app/

**GitHub Repository:**
https://github.com/rohit-bhise9372/top-10-ecommerce

**Backend API:**
https://top-10-ecommerce-backend.vercel.app/

**Orders API:**
https://top-10-ecommerce-backend.vercel.app/orders

**Addresses API:**
https://top-10-ecommerce-backend.vercel.app/addresses

**Video Explanation:**
https://drive.google.com/file/d/1m2EeLz4N78vWpBFSIE8jPZzSZp1N5YHq/view?usp=sharing