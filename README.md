# Ecart – Full Stack E-Commerce Application

Ecart is a full-stack e-commerce web application developed using React.js, Node.js, Express.js, and MongoDB. It provides shopping functionality for customers and product and order management features for administrators.

## Live Demo

- **Frontend:** [Ecart Live Application](https://ecommercelatest-tau.vercel.app)
- **Backend API Base URL:** https://fullstackbackend-b1ww.onrender.com/api/v1

## Features

### Customer
- User registration and login
- JWT-based authentication
- Browse and search products
- View product details
- Add products to cart
- Place orders
- View personal order history

### Admin
- Admin dashboard
- Role-based access control
- View total products
- Add, edit, and delete products
- View all customer orders
- Update order status

## 📸 Application Screenshots

### Home Page
![Home Page](screenshots/HomePage.png)

### Product Details
![Product Details](screenshots/ProductDetails.png)

### Login
![Login](screenshots/Login.png)

### Register
![Register](screenshots/Register.png)

### Shopping Cart
![Shopping Cart](screenshots/Cart.png)

### Admin Dashboard
![Admin Dashboard](screenshots/AdminDashboard.png)

### Admin Orders Management
![Admin Orders Management](screenshots/AdminOrdersManagement.png)

## Technologies Used

### Frontend
- React.js 19
- JavaScript
- React Router
- Vite
- Bootstrap
- CSS
- Fetch API
- React Toastify

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JWT
- bcryptjs
- REST APIs

### Deployment
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## Project Structure

```text
Ecart-Full-Stack/
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── data/
│   └── app.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/
│       ├── components/
│       ├── context/
│       └── pages/
├── templates/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB database

### 1. Clone the repository

```bash
git clone https://github.com/KowsalyaGit/Ecart-Full-Stack.git
cd Ecart-Full-Stack
```


### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

Create a `config.env` file inside the `backend/config/` folder and configure your required environment variables.

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=https://fullstackbackend-b1ww.onrender.com/api/v1
```

Start the frontend:

```bash
npm run dev
```

## Authentication and Authorization

- JWT-based user authentication.
- Role-based access for customers and administrators.
- Protected frontend routes.
- Backend middleware for authentication and admin authorization.

## Author

**Kowsalya**

- GitHub: https://github.com/KowsalyaGit
- Project: https://github.com/KowsalyaGit/Ecart-Full-Stack
