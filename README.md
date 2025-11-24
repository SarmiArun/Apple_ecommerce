# Apple Store

# How to Run the Project

1. Clone the repository:  
   bash
   git clone (https://github.com/SarmiArun/Apple_ecommerce.git)
   cd apple_ecommerce

2.Install dependencies:
   npm install(node>20)

3.Start development server:
   npm run dev
4.Open the browser at:
   http://localhost:5173

# Short Design Explanation

Vite: Used for faster bundling and hot-reloading.

React Context API: Handles cart state globally.

React Router DOM: Provides page routing (/, /product/:id, /cart).

Styled-Components: For modular, reusable, and responsive UI.

Features:

Home Page: Product listing with search, filters, and sorting.

Product Details Page: Displays product info and Add to Cart button (disabled if out-of-stock).

Cart Page: Update quantities, remove items, and calculate total price.

Responsive Layout: Works on mobile, tablet, and desktop.

# Assumptions

Product data is stored in a local JSON file (no backend).

Out-of-stock products cannot be added to the cart.

All prices are in Indian Rupees.
