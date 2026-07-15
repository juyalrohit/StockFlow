# 📦 Inventory Management System

A Full Stack Inventory Management System built using **Next.js, Node.js, Express.js, and MySQL** to help businesses manage products, inventory, customer orders, and stock history.

---

# 🚀 Features

## Authentication

- JWT Authentication
- Employee Login
- Role-Based Authorization
- Admin / Manager / Staff

---

## Product Management

- Add Products
- Update Products
- Delete Products
- SKU Validation
- Active/Inactive Products

---

## Inventory Management

- Current Stock Tracking
- Manual Stock Adjustment
- Low Stock Monitoring
- Reorder Level
- Inventory History

---

## Order Management

- Create Orders
- Multiple Products per Order
- Automatic Stock Deduction
- Order Cancellation
- Automatic Stock Restoration

---

## Stock Movement History

Tracks every inventory change.

- Product Creation
- Customer Orders
- Order Cancellation
- Manual Adjustments

Provides a complete audit trail.

---

## Dashboard

- Total Products
- Inventory Value
- Low Stock Products
- Recent Orders
- Stock Activity

---

# 🛠 Tech Stack

## Frontend

- Next.js
- React
- Tailwind CSS
- Zustand
- Axios

## Backend

- Node.js
- Express.js
- MySQL
- JWT
- bcryptjs

---

# 🏗 Backend Architecture

```
Routes
   │
Controllers
   │
Services
   │
Repositories
   │
MySQL
```

---

# 📂 Project Structure

```
inventory-management/

client/
├── app/
├── components/
├── services/
├── store/

server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── validators/

database/
├── schema.sql

docs/
├── api-docs.md

postman/
├── inventory.postman_collection.json
```

---

# 🗄 Database

Tables

- Users
- Products
- Orders
- Order Items
- Stock Movements

---

# 🔄 Business Flow

## Product Creation

```
Create Product
      │
      ▼
Products Table
      │
      ▼
Record STOCK_IN Movement
```

---

## Order Creation

```
Validate Stock
      │
      ▼
Begin Transaction
      │
      ▼
Create Order
      │
      ▼
Create Order Items
      │
      ▼
Update Product Stock
      │
      ▼
Insert Stock Movement
      │
      ▼
Commit Transaction
```

---

## Order Cancellation

```
Cancel Order
      │
      ▼
Restore Product Stock
      │
      ▼
Insert ORDER_CANCELLED Movement
```

---

# 🔐 Authentication Flow

```
Login
   │
   ▼
Verify Password
   │
   ▼
Generate JWT
   │
   ▼
Store Cookie
   │
   ▼
Protected Routes
```

---

# 📈 Key Concepts

- Layered Architecture
- Repository Pattern
- JWT Authentication
- Role-Based Access Control
- MySQL Transactions
- Foreign Keys
- Database Indexing
- Inventory Audit Trail

---

# 🚀 Future Improvements

- Product Images
- Barcode Support
- Reports & Analytics
- Email Notifications
- Supplier Management
- Purchase Orders
- Pagination & Advanced Filters

---

# 👨‍💻 Author

**Rohit Juyal**

Full Stack Developer

Built using Node.js, Express.js, Next.js, MySQL, and Tailwind CSS.
