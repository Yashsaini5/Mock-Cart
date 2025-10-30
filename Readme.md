# 🛍️ Mock E-Com Cart App  

> A full-stack mock e-commerce shopping cart built for the **Vibe Commerce Screening Assignment**.  
> Demonstrates complete cart management, total calculation, and mock checkout flow using a modern MERN stack setup.  

---

## ⚡ Tech Stack

| Layer | Technologies Used |
|-------|-------------------|
| **Frontend** | React.js • Vite • Material UI (MUI) • Context API |
| **Backend** | Node.js • Express.js |
| **Database** | MongoDB |
| **Tools** | Git • GitHub • VS Code • Postman |

---

## ✨ Features Overview

- 🛒 Product listing (5–10 mock products)  
- ➕ Add / ➖ Remove products from cart  
- 🔁 Update item quantities dynamically  
- 💰 Auto-calculated cart total  
- 💳 Mock checkout (no real payments)  
- 🧾 Receipt with order details (customer name, email, total, timestamp)  
- 📦 Backend-persisted cart items via REST APIs  
- 📱 Responsive, clean UI built with **MUI**  

---

## 🗂️ Folder Structure

Mock Cart/
│
├── backend/
│   ├── server.js
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   └── models/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── assets/ 
│   ├── home.png
│   ├── cart.png
│   ├── checkout.png
│   └── receipt.png
│
└── README.md


---

## ⚙️ Setup & Run Instructions

### 1️⃣ Clone the Repository

git clone https://github.com/Yashsaini5/mock-cart.git
cd mock-cart

### 🧩 2. Setup Backend

cd backend
npm install

Create a .env file:
    MONGO_URI=mongodb://127.0.0.1:27017/mockcart
    PORT=5000

Start the backend:
    npm start

### 🧩 1. Setup Frontend

cd ../frontend
npm install
npm run dev

## 🌐 API Endpoints Summary
| **Method** | **Endpoint**       | **Description**                                        |
| ---------- | ------------------ | ------------------------------------------------------ |
| **GET**    | `/api/products`    | Fetch all products                                     |
| **POST**   | `/api/cart/add`    | Add an item to the cart                                |
| **PUT**    | `/api/cart/update` | Update item quantity or remove an item                 |
| **GET**    | `/api/cart`        | Retrieve all cart items for the user                   |
| **POST**   | `/api/checkout`    | Perform mock checkout and generate a simulated receipt |


## 🧾 Screenshots
### 🏠 Home Page  
![Home Page](./assets/Home%20Page.png)

### 🛒 Cart Drawer  
![Cart Drawer](./assets/Cart%20Page.png)

### 💳 Checkout  
![Checkout](./assets/Checkout%20Page.png)

### ✅ Receipt Dialog  
![Receipt Dialog](./assets/Receipt%20Page.png)


## 🧠 Explanation

This project was designed as a screening assignment to evaluate full-stack development skills.

### 🎯 Frontend Goals

Build an intuitive shopping cart UI using MUI components

Manage global cart state using Context API

Implement real-time total calculation

Create a mock checkout with form + dialog

Deliver a responsive, modern UI

### ⚙️ Backend Goals

Implement RESTful APIs for:

Products

Cart management

Checkout simulation

Handle CRUD operations (Add / Update / Remove)

Integrate MongoDB with Mongoose for persistent storage

### 🗄️ Database Goal

Use MongoDB for storing product and cart data

Maintain data relationships in a simple and scalable structure

### 🔗 Integration Goal

Ensure seamless communication between React frontend and Express backend

Keep consistent API response structures for easy frontend integration

### 🧩 The Project Demonstrates

API fetching & state management via Context

CRUD operations between frontend & backend

MUI-based UI design (Dialogs, Buttons, Cards, Typography)

Environment setup for local & production

End-to-end understanding of an e-commerce workflow