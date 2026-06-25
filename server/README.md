# 📦 Inventory Management System

A full-stack Inventory Management System built with **Node.js**, **Express.js**, **MySQL**, and **Next.js**. The application helps businesses manage products, inventory, stock movements, and customer orders with secure authentication and role-based access control.

---

## 🚀 Features

### Authentication

* JWT Authentication
* Login & Logout
* Role-Based Authorization (Admin, Manager, Staff)

### Product Management

* Create Product
* Update Product
* Delete Product
* View Products
* Unique SKU Validation

### Order Management

* Create Customer Orders
* View Orders
* Cancel Orders
* Automatic Inventory Updates

### Inventory Management

* Stock Adjustment
* Automatic Stock Deduction
* Stock Restoration on Order Cancellation
* Stock Movement History
* Low Stock Monitoring

### Dashboard

* Total Products
* Total Orders
* Inventory Value
* Low Stock Products
* Recent Stock Movements

---

# 🛠 Tech Stack

## Backend

* Node.js
* Express.js
* MySQL
* JWT
* bcryptjs

## Frontend

* Next.js
* React
* Tailwind CSS
* Zustand
* Axios

---

# 📁 Project Structure

```text
inventory-management/

client/
    app/
    components/
    services/
    store/

server/
    src/
        config/
        controllers/
        middleware/
        repositories/
        routes/
        services/
        utils/
        validators/

database/
    schema.sql

docs/
    api-docs.md

postman/
    inventory.postman_collection.json
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone <repository-url>
cd inventory-management
```

---

## Backend Setup

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=inventory_management

JWT_SECRET=your_secret_key
```

Run database:

```sql
SOURCE database/schema.sql;
```

Start backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:5000
```

---

# 🔐 User Roles

| Role    | Permissions               |
| ------- | ------------------------- |
| Admin   | Full Access               |
| Manager | Products, Orders, Stock   |
| Staff   | Orders & Stock Operations |

---

# 📚 API Documentation

See:

```text
docs/api-docs.md
```

---

# 📮 Postman Collection

Import:

```text
postman/inventory.postman_collection.json
```

---

# 🗄 Database

Database schema:

```text
database/schema.sql
```

---

# 🏗 Architecture

The backend follows a layered architecture:

```text
Routes
   │
Controllers
   │
Services
   │
Repositories
   │
MySQL Database
```

---

# 🔄 Business Flow

### Product Creation

* Product is created.
* Initial stock is stored.
* A `STOCK_IN` movement is recorded.

### Order Creation

* Product availability is verified.
* Order and order items are created.
* Product stock is reduced.
* An `ORDER_PLACED` stock movement is recorded.
* All operations are executed inside a database transaction.

### Order Cancellation

* Order status changes to `cancelled`.
* Product stock is restored.
* An `ORDER_CANCELLED` stock movement is recorded.

### Manual Stock Adjustment

* Stock quantity is updated.
* A stock movement entry is created.
* Changes are committed using a transaction.

---

# ✨ Future Improvements

* Pagination
* Search & Filters
* Image Uploads
* Reports & Analytics
* Email Notifications
* Barcode / QR Code Support

---

# 👨‍💻 Author

**Rohit Juyal**

Built as a Full Stack Inventory Management System using Node.js, Express.js, MySQL, and Next.js.
