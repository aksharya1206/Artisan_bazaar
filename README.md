🛍️ Bazaar App – Handmade Artisan Marketplace

An end-to-end full-stack e-commerce platform that connects Indian artisans with customers, enabling discovery, purchase, and management of handmade products with a smooth modern UI and powerful backend system.

🚀 Live Features
🧑‍💻 Customer Features
Browse handmade products
Search by artisan, category, or tradition
Filter by category & price range
Add to cart / remove from cart
Wishlist products
Place orders
Track order status
View purchase history
🧑‍🎨 Artisan Features
Add / edit / delete products (CRUD)
Manage product listings
View orders for their products
🛠️ Admin / System Features
MongoDB Atlas integration
Product management system
Cart system (MongoDB-based)
Order tracking system
Reviews & ratings system
Dashboard analytics
⚙️ Tech Stack
Frontend
React.js
React Router
Tailwind CSS
Lucide Icons
Hooks (useState, useMemo, useEffect)
Backend
Node.js
Express.js
MongoDB Atlas
Mongoose
Other Tools
REST API
Git & GitHub
VS Code
📂 Project Structure
/frontend
  ├── components
  ├── pages
  ├── data
  ├── lib
  └── CustomerDashboard.jsx

/backend
  ├── models
  ├── routes
  ├── controllers
  └── server.js
🔌 API Endpoints
Products
GET    /api/products
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
Cart
GET    /api/cart/:customerId
POST   /api/cart
DELETE /api/cart/:id
Orders
GET    /api/orders/:customerId
POST   /api/orders
🧠 Key Learnings
Full-stack integration (React + Node + MongoDB)
REST API design
State management in React
Filtering & search optimization
Real-world e-commerce logic
Backend–frontend debugging
⚡ Setup Instructions
1. Clone repository
git clone https://github.com/your-username/bazaar-app.git
2. Install dependencies
Frontend
cd frontend
npm install
npm run dev
Backend
cd backend
npm install
npm start
🔐 Environment Variables

Create .env in backend:

MONGO_URI=your_mongodb_connection
PORT=4000
JWT_SECRET=your_secret
📌 Future Improvements
Payment gateway integration (Razorpay/Stripe)
AI-based product recommendations
Live order tracking
Image-based product search
Mobile app (React Native)
👨‍💻 Author

Aksh
Built as a full-stack learning + portfolio project

⭐ If you like this project

Give it a ⭐ on GitHub and contribute improvements!# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
