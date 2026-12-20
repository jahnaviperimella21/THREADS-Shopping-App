# THREADS – Fashion E-Commerce Website

## About the Project

THREADS is a responsive fashion e-commerce web application developed using React.js. It provides a simple online shopping experience where users can browse fashion products, add items to their shopping bag, apply discount coupons, enter delivery details, select payment methods, and complete the checkout process.

The project focuses on creating a smooth shopping experience with a clean user interface and functional shopping flow.

## Features

### 1. Product Listing
- Browse fashion products.
- View product information and prices.
- Select product variants.
- Add products to the shopping bag.
- Sort and filter products.

### 2. Shopping Bag
- View selected products.
- Increase or decrease product quantities.
- Remove products from the bag.
- View complete price breakdown.
- Automatically calculate the final payable amount.
- Shopping bag data persists using LocalStorage, including after a page refresh.

### 3. Coupons
- View available discount coupons.
- Apply eligible coupons.
- Validate coupon codes.
- Display applied coupon details.
- Remove an applied coupon.
- Apply one coupon at a time.

### 4. Checkout
- Enter delivery address details.
- Select a preferred payment method.
- Supported payment methods:
  - UPI
  - Credit/Debit Card
  - Net Banking
  - Cash on Delivery
- Basic checkout validation.
- Cash on Delivery is available only for orders below ₹5,000.

### 5. Order Success
- Display order confirmation.
- Generate and display an order ID.
- Show payment and purchased item details.
- Display estimated delivery information.
- Provide a Continue Shopping option.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building UI components |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Vite | Development and build tool |
| LocalStorage | Browser-side data persistence |
| Lucide React | Icons |

## Project Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd YOUR_PROJECT_FOLDER
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data and Payment Information

- Product information is managed using mock data.
- Shopping bag information is stored in browser LocalStorage.
- Order information is stored in browser LocalStorage.
- Payment processing is simulated for demonstration purposes.
- No real payment gateway or backend integration is used.

## Project Flow

Product Listing → Shopping Bag → Coupons → Checkout → Order Success

## Future Enhancements

- Backend and database integration.
- User authentication.
- Real payment gateway integration.
- Order tracking functionality.
- Product search and advanced filtering.

## Author

Developed as part of the Quickeee Engineering Assignment.

**Project Name:** THREADS  
**Technology:** React.js, JavaScript, CSS, Vite






# THREADS – Thought Process

## 1. Project Overview

THREADS is a fashion e-commerce web application developed to provide users with a simple and smooth online shopping experience. Users can browse products, select product variants, add items to their shopping bag, apply discount coupons, complete checkout, and view their order confirmation.

The main goal was to build a user-friendly and responsive shopping application with a complete purchase flow.

## 2. Design Direction

I chose a clean and minimal design for the application to make product browsing easy and comfortable.

- Used a cream/off-white background for a clean appearance.
- Used black typography for readability.
- Added orange accents to highlight important actions.
- Focused on product images and clear pricing information.
- Maintained a consistent design across all five screens.
- Designed the layout to work on both mobile and desktop screens.

## 3. Key Design and Development Decisions

**Product Listing**

Created a product listing page where users can browse available fashion products. Users can explore product details, select available variants, and add products to their shopping bag.

**Shopping Bag**

Implemented shopping bag functionality where users can increase or decrease product quantities and remove unwanted items. The price details section displays the MRP total, product discount, delivery fee, coupon discount, and final amount.

Used browser LocalStorage to preserve the shopping bag data even after refreshing the page.

**Coupons**

Implemented coupon functionality with multiple available discount offers. Users can select a coupon and apply it to their order. The applied coupon is displayed in the price summary, and users can remove it when required.

**Checkout**

Developed a checkout page where users can enter delivery address details and select a payment method. Supported payment options include UPI, Card, Net Banking, and Cash on Delivery.

Implemented basic mock validation for the checkout process.

**Order Success**

Created an order confirmation screen that displays successful order details, including the order ID, payment information, purchased items, and delivery estimate.

## 4. Technical Decisions

I used React.js to build reusable UI components and manage application state.

- React.js: Building the user interface and components.
- JavaScript: Implementing application functionality.
- CSS: Styling and responsive layouts.
- LocalStorage: Maintaining shopping bag and order data.
- Vite: Development environment and build tool.

The application uses mock product data and simulated payment validation. It does not use a real payment gateway or backend server.

## 5. Challenges and Solutions

- **Shopping bag management:** Implemented quantity updates and item removal while keeping price calculations synchronized.
- **Data persistence:** Used LocalStorage so that shopping bag items remain available after refreshing the browser.
- **Coupon calculation:** Updated the final payable amount based on the selected coupon.
- **Checkout flow:** Connected the shopping bag, checkout, and success screens to create a complete purchase journey.
- **Responsive design:** Adjusted layouts to provide a consistent experience across different screen sizes.

## 6. Future Improvements

With more development time, I would improve the application by:

- Integrating a backend and database.
- Adding user registration and login.
- Connecting a real payment gateway.
- Implementing order tracking.
- Adding product search and more advanced filtering.
- Improving product recommendations.

## 7. Conclusion

Building THREADS helped me understand how a real-world shopping application works. I gained practical experience in React components, state management, LocalStorage, event handling, price calculations, and connecting multiple screens into one complete shopping flow.
